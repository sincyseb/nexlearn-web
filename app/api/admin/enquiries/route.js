import { requireAdminAuth } from '@/lib/auth';
import { queryEnquiries } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { response } = requireAdminAuth(request);
  if (response) return response;

  const query = new URL(request.url).searchParams;
  return Response.json(queryEnquiries({
    search: query.get('search') || '',
    courseId: query.get('courseId') || 'all',
    status: query.get('status') || 'all',
    dateFrom: query.get('dateFrom') || '',
    dateTo: query.get('dateTo') || '',
    page: Number(query.get('page') || 1),
    pageSize: Number(query.get('pageSize') || 10),
  }));
}
