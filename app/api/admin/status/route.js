import { isSetupRequired } from '@/lib/auth';
import { getAuthenticatedAdmin } from '@/lib/session';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const admin = getAuthenticatedAdmin(request);
  return Response.json({
    setupRequired: isSetupRequired(),
    authenticated: Boolean(admin),
    admin: admin ? { email: admin.email, fullName: admin.fullName } : null,
  });
}
