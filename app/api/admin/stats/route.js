import { requireAdminAuth } from '@/lib/auth';
import { getEnquiryStats } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { response } = requireAdminAuth(request);
  if (response) return response;

  return Response.json(getEnquiryStats());
}
