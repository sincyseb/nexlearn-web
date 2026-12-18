import { requireAdminAuth } from '@/lib/auth';
import { exportEnquiriesToCsv } from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { response } = requireAdminAuth(request);
  if (response) return response;

  const query = new URL(request.url).searchParams;
  const csv = exportEnquiriesToCsv({
    search: query.get('search') || '',
    courseId: query.get('courseId') || 'all',
    status: query.get('status') || 'all',
    dateFrom: query.get('dateFrom') || '',
    dateTo: query.get('dateTo') || '',
  });

  return new Response(csv, {
    headers: {
      'Content-Type': 'text/csv; charset=utf-8',
      'Content-Disposition': `attachment; filename="nexlearn-enquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
