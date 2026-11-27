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
  'Medical Clinic',
  'Dental Clinic',
  'Eye Clinic',
  'Physio Clinic',
  'Diagnostic / Lab',
  'Other Clinic',
] as const;

export const PLAN_TIERS = ['Starter', 'Growth', 'Premium'] as const;

export const inquirySchema = z
  .object({
    name: sanitizedString(2, 80, 'Name'),
    clinicName: sanitizedString(2, 100, 'Clinic Name'),
    clinicType: z.enum(CLINIC_TYPES, {
      error: 'Please choose a valid clinic type.',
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

const DEMO_STAGES = ['intro', 'q1', 'q2', 'q3'] as const;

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
        name: sanitizedString(1, 80, 'Client Name').optional(),
        initialNeed: sanitizedString(1, 160, 'Initial Need').optional(),
        serviceAndUrgency: sanitizedString(1, 200, 'Service & Urgency').optional(),
        paymentMethod: sanitizedString(1, 120, 'Payment Method').optional(),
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
