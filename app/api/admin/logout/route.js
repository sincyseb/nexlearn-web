import { verifyCsrfHeaderOrOrigin } from '@/lib/auth';
import { createClearedSessionCookie } from '@/lib/session';

export async function POST(request) {
  if (!verifyCsrfHeaderOrOrigin(request)) {
    return Response.json({ error: 'Forbidden: Invalid request origin.' }, { status: 403 });
  }

  return Response.json({ success: true }, { headers: { 'Set-Cookie': createClearedSessionCookie() } });
}
