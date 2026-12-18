import bcrypt from 'bcryptjs';
import crypto from 'crypto';

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILED_ATTEMPTS = 5;

// Sliding window login failure tracker by client IP.
// Kept on globalThis because Next.js may load this module once per route bundle.
const failedLoginMap = (globalThis.nexlearnFailedLogins ??= new Map());

export function hashPassword(password) {
  return bcrypt.hash(password, 12);
}

export function comparePassword(password, hash) {
  return bcrypt.compare(password, hash);
}

export function timingSafeEquals(a, b) {
  const bufA = Buffer.from(a, 'utf-8');
  const bufB = Buffer.from(b, 'utf-8');
  if (bufA.length !== bufB.length)
    return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export function getClientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return 'unknown';
}

export function checkLoginRateLimit(ip) {
  const now = Date.now();
  const attempts = (failedLoginMap.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  failedLoginMap.set(ip, attempts);

  if (attempts.length >= MAX_FAILED_ATTEMPTS) {
    const oldest = attempts[0];
    const retryAfterSeconds = Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000));
    return { allowed: false, retryAfterSeconds };
  }
  return { allowed: true, retryAfterSeconds: 0 };
}

export function recordFailedLogin(ip) {
  const now = Date.now();
  const attempts = (failedLoginMap.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  attempts.push(now);
  failedLoginMap.set(ip, attempts);
}

export function clearFailedLogins(ip) {
  failedLoginMap.delete(ip);
}
