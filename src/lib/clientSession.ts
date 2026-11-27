let inMemoryClientId: string | null = null;

/**
 * Generates an ephemeral in-memory client ID for per-user rate limiting
 * without storing identifiers in localStorage or sessionStorage.
 */
export function getClientSessionId(): string {
  if (!inMemoryClientId) {
    const randomPart =
      typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().replace(/-/g, '')
        : `${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 14)}`;
    inMemoryClientId = `roki_${randomPart}`.slice(0, 48);
  }
  return inMemoryClientId;
}

export function resetClientSessionId(): string {
  inMemoryClientId = null;
  return getClientSessionId();
}

export function sanitizeClientInput(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, ' ')
    .replace(/[<>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
