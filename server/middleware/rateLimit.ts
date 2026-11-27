import type { NextFunction, Request, Response } from 'express';

export interface RateLimitRule {
  name: string;
  windowMs: number;
  ipMax: number;
  userMax?: number;
  getUserKey?: (req: Request) => string | undefined;
  message?: string;
}

interface CounterBucket {
  count: number;
  resetAt: number;
}

const CLIENT_ID_RE = /^[a-zA-Z0-9_-]{8,64}$/;

export function resolveClientIp(req: Request): string {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';
  return ip.slice(0, 64);
}

export function resolveHeaderClientId(req: Request): string | undefined {
  const raw = req.header('x-client-id');
  if (!raw) return undefined;
  const trimmed = raw.trim();
  return CLIENT_ID_RE.test(trimmed) ? trimmed : undefined;
}

function checkBucket(
  store: Map<string, CounterBucket>,
  key: string,
  max: number,
  windowMs: number,
  now: number,
): { allowed: boolean; remaining: number; resetAt: number } {
  const existing = store.get(key);
  if (!existing || existing.resetAt <= now) {
    const resetAt = now + windowMs;
    store.set(key, { count: 1, resetAt });
    return { allowed: true, remaining: Math.max(0, max - 1), resetAt };
  }

  if (existing.count >= max) {
    return { allowed: false, remaining: 0, resetAt: existing.resetAt };
  }

  existing.count += 1;
  return {
    allowed: true,
    remaining: Math.max(0, max - existing.count),
    resetAt: existing.resetAt,
  };
}

export function createRateLimiter(rule: RateLimitRule) {
  const ipStore = new Map<string, CounterBucket>();
  const userStore = new Map<string, CounterBucket>();

  // Periodically prune expired rate-limit windows so memory stays bounded.
  const pruneTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, bucket] of ipStore.entries()) {
      if (bucket.resetAt <= now) ipStore.delete(key);
    }
    for (const [key, bucket] of userStore.entries()) {
      if (bucket.resetAt <= now) userStore.delete(key);
    }
  }, Math.min(rule.windowMs, 5 * 60_000));
  pruneTimer.unref();

  return function rateLimitMiddleware(req: Request, res: Response, next: NextFunction): void {
    const now = Date.now();
    const ipKey = `${rule.name}:ip:${resolveClientIp(req)}`;
    const ipResult = checkBucket(ipStore, ipKey, rule.ipMax, rule.windowMs, now);

    let effectiveAllowed = ipResult.allowed;
    let effectiveRemaining = ipResult.remaining;
    let effectiveResetAt = ipResult.resetAt;
    let effectiveLimit = rule.ipMax;

    const rawUserId = rule.getUserKey ? rule.getUserKey(req) : resolveHeaderClientId(req);
    if (effectiveAllowed && rule.userMax && rawUserId) {
      const userKey = `${rule.name}:user:${rawUserId.slice(0, 80)}`;
      const userResult = checkBucket(userStore, userKey, rule.userMax, rule.windowMs, now);
      if (!userResult.allowed || userResult.remaining < effectiveRemaining) {
        effectiveAllowed = userResult.allowed;
        effectiveRemaining = userResult.remaining;
        effectiveResetAt = userResult.resetAt;
        effectiveLimit = rule.userMax;
      }
    }

    const retryAfterSeconds = Math.max(1, Math.ceil((effectiveResetAt - now) / 1000));
    res.setHeader('RateLimit-Limit', String(effectiveLimit));
    res.setHeader('RateLimit-Remaining', String(effectiveRemaining));
    res.setHeader('RateLimit-Reset', String(retryAfterSeconds));

    if (!effectiveAllowed) {
      res.setHeader('Retry-After', String(retryAfterSeconds));
      res.status(429).json({
        error: 'RATE_LIMITED',
        message:
          rule.message ??
          `Too many requests. Please wait ${retryAfterSeconds} seconds and try again.`,
        retryAfterSeconds,
      });
      return;
    }

    next();
  };
}
