import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { ROKI_RECEPTIONIST_SYSTEM_INSTRUCTION } from './server/config/knowledgeBase.ts';
import { withRotatedGeminiClient } from './server/config/secrets.ts';
import { createRateLimiter, resolveHeaderClientId } from './server/middleware/rateLimit.ts';
import {
  aiAssistantSchema,
  automationRequestSchema,
  demoQualifySchema,
  inquirySchema,
  simpleLeadSchema,
  validateBody,
  type AiAssistantInput,
  type AutomationRequestInput,
  type DemoQualifyInput,
  type InquiryInput,
  type SimpleLeadInput,
} from './server/validation/schemas.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface StoredInquiry extends InquiryInput {
  id: string;
  createdAt: string;
}

interface StoredAutomationRequest extends AutomationRequestInput {
  id: string;
  createdAt: string;
}

interface StoredSimpleLead extends SimpleLeadInput {
  id: string;
  createdAt: string;
}

const MAX_STORED_INQUIRIES = 500;
const inquiriesStore: StoredInquiry[] = [];
const automationRequestsStore: StoredAutomationRequest[] = [];
const simpleLeadsStore: StoredSimpleLead[] = [];

const MEDICAL_EMERGENCY_RE =
  /\b(tooth\s*pain|severe\s*pain|bleeding|swelling|abscess|chest\s*pain|fever|emergency|urgent\s*care|can't\s*breathe|cannot\s*breathe|broken\s*tooth|infection)\b/i;

function parseNameAndNeed(input: string): { name: string; need: string } {
  const cleaned = input
    .trim()
    .replace(/^(hi|hello|jambo|habari|i am|i'm|my name is)\s+/i, '')
    .trim();

  const separators = [',', '—', '-', ':', ';', ' from ', ' at ', ' looking for ', ' need ', ' for '];
  for (const sep of separators) {
    const idx = cleaned.toLowerCase().indexOf(sep);
    if (idx > 0) {
      const part1 = cleaned.slice(0, idx).trim();
      const part2 = cleaned.slice(idx + sep.length).trim();
      if (part1 && part2) {
        return {
          name: part1.charAt(0).toUpperCase() + part1.slice(1),
          need: part2,
        };
      }
    }
  }

  return {
    name: cleaned ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1) : 'there',
    need: 'a consultation',
  };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT || 3000);
  const isProd = process.env.NODE_ENV === 'production';

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  // Security headers (preserve iframe compatibility; no X-Frame-Options)
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    next();
  });

  // Strict JSON payload size cap
  app.use('/api', express.json({ limit: '16kb', strict: true }));

  // Malformed JSON handler
  app.use('/api', (err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err instanceof SyntaxError && 'body' in err) {
      res.status(400).json({
        error: 'INVALID_JSON',
        message: 'Request body contains malformed JSON.',
      });
      return;
    }
    if (err && typeof err === 'object' && (err as { type?: string }).type === 'entity.too.large') {
      res.status(413).json({
        error: 'PAYLOAD_TOO_LARGE',
        message: 'Request body exceeds the 16KB limit.',
      });
      return;
    }
    next(err);
  });

  // Global baseline rate limit across all public API endpoints
  const globalApiLimiter = createRateLimiter({
    name: 'api-global',
    windowMs: 15 * 60_000,
    ipMax: 120,
    userMax: 90,
    getUserKey: (req) => resolveHeaderClientId(req),
    message: 'Too many API requests from your network. Please try again shortly.',
  });
  app.use('/api', globalApiLimiter);

  const demoLimiter = createRateLimiter({
    name: 'demo-qualify',
    windowMs: 5 * 60_000,
    ipMax: 40,
    userMax: 25,
    getUserKey: (req) => {
      const body = req.body as Partial<DemoQualifyInput> | undefined;
      return body?.sessionId ?? resolveHeaderClientId(req);
    },
    message: 'You have sent many demo messages quickly. Please wait a minute before continuing.',
  });

  const inquiryLimiter = createRateLimiter({
    name: 'clinic-inquiry',
    windowMs: 15 * 60_000,
    ipMax: 10,
    userMax: 5,
    getUserKey: (req) => {
      const body = req.body as Partial<InquiryInput> | undefined;
      const phoneKey = body?.phone ? body.phone.replace(/\D/g, '') : undefined;
      return phoneKey || resolveHeaderClientId(req);
    },
    message: 'Too many inquiry submissions. Please wait a few minutes or message us directly on WhatsApp (0713260939).',
  });

  const aiLimiter = createRateLimiter({
    name: 'ai-assistant',
    windowMs: 5 * 60_000,
    ipMax: 15,
    userMax: 10,
    getUserKey: (req) => {
      const body = req.body as Partial<AiAssistantInput> | undefined;
      return body?.sessionId ?? resolveHeaderClientId(req);
    },
    message: 'AI assistant rate limit reached. Please wait a moment before asking another question.',
  });

  const automationLimiter = createRateLimiter({
    name: 'automation-request',
    windowMs: 15 * 60_000,
    ipMax: 10,
    userMax: 5,
    getUserKey: (req) => {
      const body = req.body as Partial<AutomationRequestInput> | undefined;
      return body?.email?.trim().toLowerCase() || resolveHeaderClientId(req);
    },
    message:
      'Too many demo requests submitted. Please wait a few minutes or WhatsApp us on 0713260939.',
  });

  const leadsLimiter = createRateLimiter({
    name: 'simple-lead',
    windowMs: 15 * 60_000,
    ipMax: 10,
    userMax: 5,
    getUserKey: (req) => {
      const body = req.body as Partial<SimpleLeadInput> | undefined;
      return body?.contact?.trim().toLowerCase() || resolveHeaderClientId(req);
    },
    message:
      'Too many submissions received. Please wait a few minutes or message David on WhatsApp (0713260939).',
  });

  // 1. Public Health Endpoint
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: 'roki-automations',
    });
  });

  // 2. Public Clinic Qualification Demo Endpoint (Simulated 6-Question KB Flow)
  app.post(
    '/api/demo/qualify',
    demoLimiter,
    validateBody(demoQualifySchema),
    (req, res) => {
      const { stage, userInput, context } = req.body as DemoQualifyInput;
      const isEmergency = MEDICAL_EMERGENCY_RE.test(userInput);
      const safetyNote = isEmergency
        ? 'Important: I cannot provide medical advice or diagnose conditions. If this involves tooth pain or a medical emergency, please contact your clinic directly or seek urgent medical care.\n\n'
        : '';

      if (stage === 'intro') {
        const parsed = parseNameAndNeed(userInput);
        const likelyHasClinic =
          !isEmergency && parsed.need && parsed.need !== 'a consultation';
        res.json({
          nextStage: 'q1',
          emergencyNotice: isEmergency,
          reply: `${safetyNote}Thanks ${parsed.name}. Simulated demo — no real booking is created here.\n\nQuestion 2 of 6: What is your clinic’s name and location?${likelyHasClinic ? ` (Noted: ${parsed.need})` : ''}`,
          bookingUpdate: {
            name: parsed.name,
            clinicAndLocation: likelyHasClinic ? parsed.need : undefined,
          },
          quickReplies: [
            'Greenview Dental, Nairobi',
            'Ridgeway Medical Clinic, Rongai',
            'Clearwater Dental, Austin TX',
          ],
        });
        return;
      }

      if (stage === 'q1') {
        res.json({
          nextStage: 'q2',
          emergencyNotice: isEmergency,
          reply: `${safetyNote}Got it. Question 3 of 6: Are you looking for a website, WhatsApp booking support, missed-call automation, or all of these?`,
          bookingUpdate: {
            clinicAndLocation: userInput,
          },
          quickReplies: [
            'All of these',
            'Website + AI agent',
            'WhatsApp booking support',
            'Missed-call automation',
          ],
        });
        return;
      }

      if (stage === 'q2') {
        res.json({
          nextStage: 'q3',
          emergencyNotice: isEmergency,
          reply: `${safetyNote}Thanks. Question 4 of 6: Approximately how many calls or WhatsApp enquiries do you miss daily?`,
          bookingUpdate: {
            serviceNeed: userInput,
          },
          quickReplies: ['1–3 enquiries daily', '4–10 enquiries daily', 'Not sure yet'],
        });
        return;
      }

      if (stage === 'q3') {
        res.json({
          nextStage: 'q4',
          emergencyNotice: isEmergency,
          reply: `${safetyNote}Helpful to know. Question 5 of 6: Do your patients commonly use SHA, private insurance, or cash?`,
          bookingUpdate: {
            missedEnquiries: userInput,
          },
          quickReplies: ['SHA & cash / M-Pesa', 'Private insurance & cash', 'Mostly cash / self-pay'],
        });
        return;
      }

      if (stage === 'q4') {
        res.json({
          nextStage: 'q5',
          emergencyNotice: isEmergency,
          reply: `${safetyNote}Question 6 of 6: When would you be available for a 15-minute discovery call with David? (Africa/Nairobi time — daytime for Kenya; 5 PM–11 PM Nairobi time for US clinics.)`,
          bookingUpdate: {
            paymentMix: userInput,
          },
          quickReplies: [
            'Weekday 10:00 AM (Kenya)',
            'Weekday 2:30 PM (Kenya)',
            'Weekday 7:00 PM EAT (US)',
          ],
        });
        return;
      }

      const clientName = context?.name || 'there';
      res.json({
        nextStage: 'done',
        emergencyNotice: isEmergency,
        reply: `${safetyNote}Thank you, ${clientName}. This simulated summary is ready — no appointment has been booked yet. To request a real 15-minute discovery call with David (Africa/Nairobi time), use the Book a Discovery Call section or WhatsApp 0713260939.`,
        bookingUpdate: {
          preferredTime: userInput,
        },
        quickReplies: [],
      });
    },
  );

  // 3. Public Clinic Inquiry Submission Endpoint
  app.post(
    '/api/inquiries',
    inquiryLimiter,
    validateBody(inquirySchema),
    (req, res) => {
      const payload = req.body as InquiryInput;
      const record: StoredInquiry = {
        ...payload,
        id: `inq_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
      };

      inquiriesStore.push(record);
      if (inquiriesStore.length > MAX_STORED_INQUIRIES) {
        inquiriesStore.shift();
      }

      res.status(201).json({
        id: record.id,
        createdAt: record.createdAt,
        message:
          'Enquiry received. David will follow up to confirm details for your 15-minute discovery call. You can also reach us on WhatsApp at 0713260939.',
        inquiry: {
          name: record.name,
          clinicName: record.clinicName,
          clinicType: record.clinicType,
          phone: record.phone,
          plan: record.plan,
        },
      });
    },
  );

  // 3b. Public "Get your automation" Lead Form Endpoint
  app.post(
    '/api/automation-requests',
    automationLimiter,
    validateBody(automationRequestSchema),
    (req, res) => {
      const payload = req.body as AutomationRequestInput;
      const record: StoredAutomationRequest = {
        ...payload,
        id: `auto_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
      };

      automationRequestsStore.push(record);
      if (automationRequestsStore.length > MAX_STORED_INQUIRIES) {
        automationRequestsStore.shift();
      }

      res.status(201).json({
        id: record.id,
        createdAt: record.createdAt,
        message:
          "Thanks! We've received your request. David will follow up to arrange a free demo for your clinic.",
        request: {
          email: record.email,
          companyWebsite: record.companyWebsite,
          location: record.location,
          task: record.task === 'Other' ? record.customTask : record.task,
        },
      });
    },
  );

  // 3c. Public Simple Lead Form Endpoint (Name, Email or WhatsApp, What you need help with)
  app.post(
    '/api/leads',
    leadsLimiter,
    validateBody(simpleLeadSchema),
    (req, res) => {
      const payload = req.body as SimpleLeadInput;
      const record: StoredSimpleLead = {
        ...payload,
        id: `lead_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
        createdAt: new Date().toISOString(),
      };

      simpleLeadsStore.push(record);
      if (simpleLeadsStore.length > MAX_STORED_INQUIRIES) {
        simpleLeadsStore.shift();
      }

      res.status(201).json({
        id: record.id,
        createdAt: record.createdAt,
        message:
          'Thanks! Your enquiry has been recorded for this session. For a faster response, please also message David on WhatsApp (0713260939).',
        lead: {
          name: record.name,
          contact: record.contact,
          helpWith: record.helpWith,
        },
      });
    },
  );

  // 4. Server-Side Gemini Clinic Assistant Endpoint (keeps API keys strictly server-side)
  app.post(
    '/api/ai/clinic-assistant',
    aiLimiter,
    validateBody(aiAssistantSchema),
    async (req, res) => {
      const { message } = req.body as AiAssistantInput;

      try {
        const response = await withRotatedGeminiClient((ai) =>
          ai.models.generateContent({
            model: 'gemini-4-hydrogen',
            contents: message,
            config: {
              systemInstruction: ROKI_RECEPTIONIST_SYSTEM_INSTRUCTION,
            },
          }),
        );

        res.json({
          reply: (response.text ?? '').trim(),
        });
      } catch (error) {
        const status =
          error && typeof error === 'object' && typeof (error as { status?: number }).status === 'number'
            ? (error as { status: number }).status
            : 502;

        if (status === 503) {
          res.status(503).json({
            error: 'AI_UNAVAILABLE',
            message: 'AI assistant is currently unavailable. Please use the interactive demo or WhatsApp 0713260939.',
          });
          return;
        }

        res.status(status >= 400 && status < 600 ? status : 502).json({
          error: 'AI_REQUEST_FAILED',
          message: 'Unable to process AI request right now. Please try again shortly.',
        });
      }
    },
  );

  // Unknown API routes return clean JSON 404
  app.all('/api/*', (_req, res) => {
    res.status(404).json({
      error: 'NOT_FOUND',
      message: 'API endpoint not found.',
    });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Roki Automations server listening on port ${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err instanceof Error ? err.message : 'Unknown error');
  process.exit(1);
});
