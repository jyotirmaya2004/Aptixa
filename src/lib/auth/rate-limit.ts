import crypto from 'crypto';

interface RateLimitRecord {
  timestamps: number[];
}

const rateLimitStore = new Map<string, RateLimitRecord>();

// Clean up stale entries every 10 minutes to prevent memory leaks
if (typeof setInterval !== 'undefined') {
  setInterval(() => {
    const now = Date.now();
    for (const [key, record] of rateLimitStore.entries()) {
      record.timestamps = record.timestamps.filter((ts) => now - ts < 3600000);
      if (record.timestamps.length === 0) {
        rateLimitStore.delete(key);
      }
    }
  }, 10 * 60 * 1000).unref?.();
}

/**
 * Anonymizes an IP address with SHA-256 for privacy-compliant audit logging.
 */
export function hashIpAddress(ip: string | null | undefined): string {
  if (!ip) return 'anonymous';
  const salt = process.env.RATE_LIMIT_SALT || 'aptixa-privacy-salt-2026';
  return crypto.createHash('sha256').update(`${ip}:${salt}`).digest('hex').substring(0, 16);
}

/**
 * Sliding window rate limit checker.
 *
 * @param key Unique identifier (e.g., action:ip_or_email)
 * @param maxAttempts Maximum allowed requests in the time window
 * @param windowSeconds Window length in seconds
 */
export function checkRateLimit(
  key: string,
  maxAttempts: number,
  windowSeconds: number
): {
  allowed: boolean;
  remaining: number;
  resetInSeconds: number;
} {
  const now = Date.now();
  const windowMs = windowSeconds * 1000;
  const cutoff = now - windowMs;

  let record = rateLimitStore.get(key);
  if (!record) {
    record = { timestamps: [] };
    rateLimitStore.set(key, record);
  }

  // Filter out expired timestamps
  record.timestamps = record.timestamps.filter((ts) => ts > cutoff);

  if (record.timestamps.length >= maxAttempts) {
    const oldestTimestamp = record.timestamps[0] || now;
    const resetInSeconds = Math.ceil((oldestTimestamp + windowMs - now) / 1000);
    return {
      allowed: false,
      remaining: 0,
      resetInSeconds: Math.max(1, resetInSeconds),
    };
  }

  // Record this attempt
  record.timestamps.push(now);

  return {
    allowed: true,
    remaining: maxAttempts - record.timestamps.length,
    resetInSeconds: windowSeconds,
  };
}

/**
 * Rate limit login attempts: 5 per 5 minutes per identifier.
 */
export function checkLoginRateLimit(identifier: string) {
  return checkRateLimit(`login:${identifier}`, 5, 300);
}

/**
 * Rate limit registration attempts: 3 per 10 minutes per IP.
 */
export function checkRegisterRateLimit(identifier: string) {
  return checkRateLimit(`register:${identifier}`, 3, 600);
}

/**
 * Rate limit password reset requests: 3 per 15 minutes per email/IP.
 */
export function checkPasswordResetRateLimit(identifier: string) {
  return checkRateLimit(`password_reset:${identifier}`, 3, 900);
}

/**
 * Clear rate limit for an identifier upon successful authentication.
 */
export function clearRateLimit(key: string): void {
  rateLimitStore.delete(key);
}
