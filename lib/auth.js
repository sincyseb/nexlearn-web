import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { comparePassword, hashPassword, timingSafeEquals } from './password';
import { getAuthenticatedAdmin } from './session';

const DATA_DIR = path.join(process.cwd(), 'data');
const ADMIN_AUTH_FILE = path.join(DATA_DIR, 'admin-auth.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readStoredAdmin() {
  ensureDataDir();
  if (!fs.existsSync(ADMIN_AUTH_FILE)) {
    return null;
  }
  try {
    const raw = fs.readFileSync(ADMIN_AUTH_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (parsed && parsed.email && parsed.passwordHash) {
      return parsed;
    }
    return null;
  }
  catch {
    return null;
  }
}

function writeStoredAdmin(record) {
  ensureDataDir();
  const tempFile = path.join(DATA_DIR, `admin-auth.${crypto.randomBytes(6).toString('hex')}.tmp`);
  fs.writeFileSync(tempFile, JSON.stringify(record, null, 2), 'utf-8');
  fs.renameSync(tempFile, ADMIN_AUTH_FILE);
}

export function isEnvPasscodeConfigured() {
  return Boolean((process.env.ADMIN_PASSCODE || '').trim());
}

export function isSetupRequired() {
  if (isEnvPasscodeConfigured()) {
    return false;
  }
  return readStoredAdmin() === null;
}

export async function claimInitialAdmin(fullName, email, password) {
  if (isEnvPasscodeConfigured() || readStoredAdmin() !== null) {
    return {
      ok: false,
      status: 409,
      message: 'An administrator account is already configured.',
    };
  }

  const cleanName = fullName.trim();
  const cleanEmail = email.trim().toLowerCase();

  if (cleanName.length < 2) {
    return { ok: false, status: 400, message: 'Please enter your full name.' };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
    return { ok: false, status: 400, message: 'Please enter a valid admin email address.' };
  }
  if (password.length < 8) {
    return {
      ok: false,
      status: 400,
      message: 'Password must be at least 8 characters long.',
    };
  }

  const passwordHash = await hashPassword(password);
  writeStoredAdmin({
    email: cleanEmail,
    fullName: cleanName,
    passwordHash,
    createdAt: new Date().toISOString(),
  });

  return { ok: true, admin: { email: cleanEmail, fullName: cleanName } };
}

export async function verifyAdminCredentials(email, password) {
  const normalizedEmail = email.trim().toLowerCase();
  const envPasscode = (process.env.ADMIN_PASSCODE || '').trim();
  const envEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();

  // Configured environment secret overrides any claimed fallback credential
  if (envPasscode) {
    if (envEmail && !timingSafeEquals(normalizedEmail, envEmail)) {
      return { valid: false };
    }
    const matches = envPasscode.startsWith('$2')
      ? await comparePassword(password, envPasscode)
      : timingSafeEquals(password, envPasscode);

    if (!matches) {
      return { valid: false };
    }

    return {
      valid: true,
      admin: {
        email: envEmail || normalizedEmail || 'admin@nexlearn.edu',
        fullName: 'NexLearn Administrator',
      },
    };
  }

  const stored = readStoredAdmin();
  if (!stored) {
    return { valid: false };
  }

  if (!timingSafeEquals(normalizedEmail, stored.email.toLowerCase())) {
    return { valid: false };
  }

  const passwordValid = await comparePassword(password, stored.passwordHash);
  if (!passwordValid) {
    return { valid: false };
  }

  return {
    valid: true,
    admin: {
      email: stored.email,
      fullName: stored.fullName,
    },
  };
}

export function verifyCsrfHeaderOrOrigin(request) {
  const xRequestedWith = request.headers.get('x-requested-with');
  if (xRequestedWith === 'XMLHttpRequest') {
    return true;
  }

  const origin = request.headers.get('origin');
  const host = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '');
  if (origin && host) {
    try {
      const originHost = new URL(origin).host;
      return originHost === host.split(',')[0].trim();
    }
    catch {
      return false;
    }
  }

  return false;
}

// Returns { admin } when allowed, or { response } with the 401/403 to send back.
export function requireAdminAuth(request) {
  const admin = getAuthenticatedAdmin(request);
  if (!admin) {
    return { response: Response.json({ error: 'Unauthorized. Please sign in as administrator.' }, { status: 401 }) };
  }

  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(request.method.toUpperCase())) {
    if (!verifyCsrfHeaderOrOrigin(request)) {
      return { response: Response.json({ error: 'Forbidden: Invalid request origin.' }, { status: 403 }) };
    }
  }

  return { admin };
}
