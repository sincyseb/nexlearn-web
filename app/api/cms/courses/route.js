import { getCourses } from '@/lib/sanity';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return Response.json(await getCourses());
  } catch (error) {
    console.error('[API] courses error:', error);
    return Response.json({ error: 'Failed to load published courses.' }, { status: 500 });
  }
}
