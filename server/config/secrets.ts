import { GoogleGenAI } from '@google/genai';

const PLACEHOLDER_VALUES = new Set([
  '',
  'MY_GEMINI_API_KEY',
  'REPLACE_ME',
  'YOUR_API_KEY',
]);

function isUsableSecret(value: string | undefined): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  return trimmed.length >= 12 && !PLACEHOLDER_VALUES.has(trimmed);
}

/**
 * Loads active Gemini API keys exclusively from server-side environment variables.
 * Supports zero-downtime key rotation via comma-separated GEMINI_API_KEYS
 * (primary key first, followed by fallback/previous keys) alongside GEMINI_API_KEY.
 */
export function getGeminiApiKeys(): string[] {
  const keys: string[] = [];

  if (isUsableSecret(process.env.GEMINI_API_KEY)) {
    keys.push(process.env.GEMINI_API_KEY.trim());
  }

  if (process.env.GEMINI_API_KEYS) {
    for (const part of process.env.GEMINI_API_KEYS.split(',')) {
      if (isUsableSecret(part) && !keys.includes(part.trim())) {
        keys.push(part.trim());
      }
    }
  }

  return keys;
}

export function createGeminiClient(apiKey: string): GoogleGenAI {
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function isRotatableAuthOrQuotaError(error: unknown): boolean {
  if (!error || typeof error !== 'object') return false;
  const maybeStatus = (error as { status?: number }).status;
  if (maybeStatus === 401 || maybeStatus === 403 || maybeStatus === 429) {
    return true;
  }
  const msg = String((error as { message?: string }).message ?? '').toUpperCase();
  return (
    msg.includes('API_KEY_INVALID') ||
    msg.includes('PERMISSION_DENIED') ||
    msg.includes('RESOURCE_EXHAUSTED')
  );
}

/**
 * Executes a Gemini SDK operation using rotated server-side API keys.
 * Fails over to the next configured key only on key/quota errors.
 */
export async function withRotatedGeminiClient<T>(
  operation: (ai: GoogleGenAI) => Promise<T>,
): Promise<T> {
  const keys = getGeminiApiKeys();
  if (keys.length === 0) {
    const err = new Error('Server AI key is not configured.') as Error & { status?: number };
    err.status = 503;
    throw err;
  }

  let lastError: unknown;
  for (let i = 0; i < keys.length; i++) {
    const client = createGeminiClient(keys[i]);
    try {
      return await operation(client);
    } catch (error) {
      lastError = error;
      const hasNextKey = i < keys.length - 1;
      if (hasNextKey && isRotatableAuthOrQuotaError(error)) {
        continue;
      }
      throw error;
    }
  }

  throw lastError;
}
