import type { NextFunction, Request, Response } from 'express';
import { z } from 'zod';

const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;
const ANGLE_BRACKETS_RE = /[<>]/g;
const MULTI_SPACE_RE = /\s+/g;

/**
 * Strips ASCII control characters, angle brackets, and excess whitespace
 * to prevent injection and keep persisted/echoed text clean.
 */
export function sanitizePlainText(value: string): string {
  return value
    .replace(CONTROL_CHARS_RE, ' ')
    .replace(ANGLE_BRACKETS_RE, '')
    .replace(MULTI_SPACE_RE, ' ')
    .trim();
}

export function sanitizePhone(value: string): string {
  return value
    .replace(CONTROL_CHARS_RE, '')
    .replace(/[^0-9+\-\s()]/g, '')
    .replace(MULTI_SPACE_RE, ' ')
    .trim();
}

function sanitizedString(min: number, max: number, label: string) {
  return z
    .string({
      error: `${label} must be text.`,
    })
    .transform(sanitizePlainText)
    .refine((val) => val.length >= min, {
      message: `${label} must be at least ${min} characters.`,
    })
    .refine((val) => val.length <= max, {
      message: `${label} must be at most ${max} characters.`,
    });
}

export const CLINIC_TYPES = [
  'Dental Clinic',
  'Medical Clinic',
] as const;

export const PLAN_TIERS = ['Starter', 'Growth', 'Premium'] as const;

export const inquirySchema = z
  .object({
    name: sanitizedString(2, 80, 'Name'),
    clinicName: sanitizedString(2, 100, 'Clinic Name'),
    clinicType: z.enum(CLINIC_TYPES, {
      error: 'Roki Automations serves dental and medical clinics only.',
    }),
    phone: z
      .string({
        error: 'Phone / WhatsApp must be text.',
      })
      .transform(sanitizePhone)
      .refine((val) => val.length >= 9 && val.length <= 24, {
        message: 'Phone / WhatsApp must be between 9 and 24 characters.',
      })
      .refine((val) => {
        const digits = val.replace(/\D/g, '');
        return digits.length >= 9 && digits.length <= 15;
      }, {
        message: 'Please enter a valid Kenyan or international WhatsApp number.',
      }),
    plan: z.enum(PLAN_TIERS, {
      error: 'Please select Starter, Growth, or Premium.',
    }),
  })
  .strict();

export type InquiryInput = z.infer<typeof inquirySchema>;

const DEMO_STAGES = ['intro', 'q1', 'q2', 'q3', 'q4', 'q5'] as const;

export const demoQualifySchema = z
  .object({
    sessionId: z
      .string({
        error: 'Session ID must be text.',
      })
      .trim()
      .regex(/^[a-zA-Z0-9_-]{8,64}$/, 'Invalid session ID format.'),
    stage: z.enum(DEMO_STAGES, {
      error: 'Invalid demo qualification stage.',
    }),
    userInput: sanitizedString(1, 300, 'Message'),
    context: z
      .object({
        name: sanitizedString(1, 80, 'Name').optional(),
        clinicAndLocation: sanitizedString(1, 160, 'Clinic & Location').optional(),
        serviceNeed: sanitizedString(1, 180, 'Automation Need').optional(),
        missedEnquiries: sanitizedString(1, 120, 'Missed Enquiries').optional(),
        paymentMix: sanitizedString(1, 120, 'Payment Method').optional(),
      })
      .strict()
      .optional(),
  })
  .strict();

export type DemoQualifyInput = z.infer<typeof demoQualifySchema>;

export const aiAssistantSchema = z
  .object({
    sessionId: z
      .string({
        error: 'Session ID must be text.',
      })
      .trim()
      .regex(/^[a-zA-Z0-9_-]{8,64}$/, 'Invalid session ID format.'),
    message: sanitizedString(2, 400, 'Question'),
  })
  .strict();

export type AiAssistantInput = z.infer<typeof aiAssistantSchema>;

export const AUTOMATION_TASKS = [
  'Website with AI Agent',
  'WhatsApp AI Assistant',
  'AI Voice Receptionist',
  'Appointment Confirmations and Reminders',
  'Lead Follow-Up',
  'Monthly Reports',
  'WhatsApp booking',
  'Website + AI agent',
  'Missed-call follow-up',
  'Appointment reminders',
  'Lead qualification',
  'Other',
] as const;

const UNSAFE_SCHEME_RE = /^(javascript|data|vbscript):/i;

export const automationRequestSchema = z
  .object({
    email: z
      .string({
        error: 'Email must be text.',
      })
      .transform((v) => sanitizePlainText(v).toLowerCase())
      .refine((v) => v.length >= 5 && v.length <= 120, {
        message: 'Email must be between 5 and 120 characters.',
      })
      .refine((v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), {
        message: 'Please enter a valid email address.',
      }),
    companyWebsite: z
      .string({
        error: 'Company website must be text.',
      })
      .transform(sanitizePlainText)
      .refine((v) => v.length >= 3 && v.length <= 160, {
        message: 'Company website must be between 3 and 160 characters.',
      })
      .refine((v) => !UNSAFE_SCHEME_RE.test(v), {
        message: 'Please enter a valid website URL or domain.',
      }),
    location: sanitizedString(2, 100, 'Location'),
    task: z.enum(AUTOMATION_TASKS, {
      error: 'Please choose a task from the list.',
    }),
    customTask: sanitizedString(3, 200, 'Custom task').optional(),
  })
  .strict()
  .superRefine((data, ctx) => {
    if (data.task === 'Other' && !data.customTask) {
      ctx.addIssue({
        code: 'custom',
        path: ['customTask'],
        message: 'Please type the task you want automated.',
      });
    }
    if (data.task !== 'Other' && data.customTask !== undefined) {
      ctx.addIssue({
        code: 'custom',
        path: ['customTask'],
        message: 'Custom task should only be provided when Other is selected.',
      });
    }
  });

export type AutomationRequestInput = z.infer<typeof automationRequestSchema>;

/**
 * Simple lead form schema aligned with Prompt 1 (Name, Email or WhatsApp number, What they need help with).
 */
export const simpleLeadSchema = z
  .object({
    name: sanitizedString(2, 80, 'Name'),
    contact: z
      .string({
        error: 'Email or WhatsApp number must be text.',
      })
      .transform(sanitizePlainText)
      .refine((v) => v.length >= 5 && v.length <= 120, {
        message: 'Please enter a valid email address or WhatsApp number.',
      })
      .refine(
        (v) => {
          const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
          const digits = v.replace(/\D/g, '');
          const isPhone = /^[0-9+\-\s()]+$/.test(v) && digits.length >= 9 && digits.length <= 15;
          return isEmail || isPhone;
        },
        {
          message: 'Please enter a valid email address or WhatsApp number.',
        },
      ),
    helpWith: sanitizedString(3, 300, 'What you need help with'),
  })
  .strict();

export type SimpleLeadInput = z.infer<typeof simpleLeadSchema>;

/**
 * Express middleware that enforces strict schema validation & sanitization,
 * rejecting malformed payloads and unexpected fields with HTTP 400.
 */
export function validateBody<T extends z.ZodTypeAny>(schema: T) {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
      res.status(400).json({
        error: 'VALIDATION_ERROR',
        message: 'Request body must be a JSON object.',
      });
      return;
    }

    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      const issues = parsed.error.issues.map((issue) => {
        if (issue.code === 'unrecognized_keys') {
          return `Unexpected field(s): ${issue.keys.join(', ')}`;
        }
        const path = issue.path.length > 0 ? `${issue.path.join('.')}: ` : '';
        return `${path}${issue.message}`;
      });

      res.status(400).json({
        error: 'VALIDATION_ERROR',
        message: issues[0] ?? 'Invalid input payload.',
        details: issues,
      });
      return;
    }

    req.body = parsed.data;
    next();
  };
}
