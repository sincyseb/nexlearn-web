import crypto from 'crypto';
import { timingSafeEquals } from './password';

const SESSION_COOKIE_NAME = 'nexlearn_admin_session';
const SESSION_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

// Read signing secret from env or generate an ephemeral runtime secret.
// The fallback lives on globalThis so every route signs and verifies with the same key.
const SESSION_SIGNING_SECRET = process.env.SESSION_SECRET ||
  (globalThis.nexlearnSessionSecret ??= crypto.randomBytes(32).toString('hex'));

function signSessionToken(payload) {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf-8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SIGNING_SECRET)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifySessionToken(token) {
  const parts = token.split('.');
  if (parts.length !== 2)
    return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig)
    return null;

  const expectedSig = crypto
    .createHmac('sha256', SESSION_SIGNING_SECRET)
    .update(encoded)
    .digest('base64url');

  if (!timingSafeEquals(sig, expectedSig)) {
    return null;
  }

  try {
    const decoded = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf-8'));
    if (!decoded || !decoded.email || typeof decoded.exp !== 'number') {
      return null;
    }
    if (Date.now() > decoded.exp) {
      return null;
    }
    return decoded;
  }
  catch {
    return null;
  }
}

function parseCookies(cookieHeader) {
  const result = {};
  if (!cookieHeader)
    return result;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1)
      continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    if (key) {
      result[key] = decodeURIComponent(val);
    }
  }
  return result;
}

export function createSessionCookie(admin) {
  const now = Date.now();
  const token = signSessionToken({
    email: admin.email,
    fullName: admin.fullName,
    iat: now,
    exp: now + SESSION_TTL_MS,
  });

  return `${SESSION_COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; Secure; SameSite=None; Partitioned; Path=/; Max-Age=${Math.floor(SESSION_TTL_MS / 1000)}`;
}

export function createClearedSessionCookie() {
  return `${SESSION_COOKIE_NAME}=; HttpOnly; Secure; SameSite=None; Partitioned; Path=/; Max-Age=0`;
}

export function getAuthenticatedAdmin(request) {
  const cookies = parseCookies(request.headers.get('cookie'));
  const token = cookies[SESSION_COOKIE_NAME];
  if (!token)
    return null;
  return verifySessionToken(token);
}
