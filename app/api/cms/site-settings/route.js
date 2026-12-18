import { getSiteSettings } from '@/lib/sanity';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return Response.json(await getSiteSettings());
  } catch (error) {
    console.error('[API] site-settings error:', error);
    return Response.json({ error: 'Failed to load site settings.' }, { status: 500 });
  }
}
