import crypto from 'crypto';
import { cookies } from 'next/headers';
import { env } from '@/lib/env';

export const ADMIN_COOKIE_NAME = 'aptixa_admin_session';
const SESSION_TTL_SECONDS = 7 * 24 * 60 * 60; // 7 days

/**
 * Returns the active configured administrative password.
 */
export function getAdminPassword(): string {
  return env.ADMIN_PASSWORD || process.env.ADMIN_PASSWORD || 'aptixa_admin_2026';
}

/**
 * Verifies a candidate password using constant-time hash comparison
 * to eliminate timing-side-channel attacks.
 */
export function verifyAdminPassword(candidate: string): boolean {
  if (!candidate || typeof candidate !== 'string') {
    return false;
  }

  const expected = getAdminPassword();
  const hashCandidate = crypto.createHash('sha256').update(candidate).digest();
  const hashExpected = crypto.createHash('sha256').update(expected).digest();

  return crypto.timingSafeEqual(hashCandidate, hashExpected);
}

/**
 * Generates an HMAC-SHA256 signature for session token verification.
 */
function createSignature(payload: string): string {
  const secret = getAdminPassword();
  return crypto.createHmac('sha256', secret).update(payload).digest('hex');
}

/**
 * Creates a cryptographically signed session token: `${expiresAt}.${signature}`.
 */
export function generateAdminSessionToken(): string {
  const expiresAt = Date.now() + SESSION_TTL_SECONDS * 1000;
  const payload = `admin:${expiresAt}`;
  const signature = createSignature(payload);
  return `${expiresAt}.${signature}`;
}

/**
 * Validates a signed session token.
 */
export function validateAdminSessionToken(token: string | undefined | null): boolean {
  if (!token || typeof token !== 'string') {
    return false;
  }

  const parts = token.split('.');
  if (parts.length !== 2) {
    return false;
  }

  const [expiresAtStr, signature] = parts;
  if (!expiresAtStr || !signature) {
    return false;
  }

  const expiresAt = parseInt(expiresAtStr, 10);
  if (isNaN(expiresAt) || Date.now() > expiresAt) {
    return false;
  }

  const payload = `admin:${expiresAt}`;
  const expectedSignature = createSignature(payload);

  if (signature.length !== expectedSignature.length) {
    return false;
  }

  try {
    const bufA = Buffer.from(signature, 'hex');
    const bufB = Buffer.from(expectedSignature, 'hex');
    if (bufA.length !== bufB.length) return false;
    return crypto.timingSafeEqual(bufA, bufB);
  } catch {
    return false;
  }
}

/**
 * Sets the administrative session cookie.
 */
export async function setAdminSession(): Promise<void> {
  const token = generateAdminSessionToken();
  const cookieStore = await cookies();

  cookieStore.set(ADMIN_COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  });
}

/**
 * Clears the administrative session cookie.
 */
export async function clearAdminSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(ADMIN_COOKIE_NAME);
}

/**
 * Server-side check if current request has a valid administrative session.
 */
export async function isAdminAuthenticated(): Promise<boolean> {
  try {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(ADMIN_COOKIE_NAME);
    if (!sessionCookie || !sessionCookie.value) {
      return false;
    }
    return validateAdminSessionToken(sessionCookie.value);
  } catch {
    return false;
  }
}

/**
 * Guards administrative server actions. Throws an error if unauthorized.
 */
export async function assertAdminAuthenticated(): Promise<void> {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    throw new Error('Unauthorized: Administrative authorization required to perform this operation.');
  }
}
