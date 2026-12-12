import { getDb } from '@/lib/db';
import { allowFormPost } from '@/lib/rateLimit';

async function count(increment: boolean) {
  try {
    const db = await getDb();
    const total = await db?.prepare(increment
      ? 'UPDATE wall_visitors SET total = total + 1 WHERE id = 1 RETURNING total'
      : 'SELECT total FROM wall_visitors WHERE id = 1').first<number>('total');
    if (typeof total === 'number') {
      return Response.json({ total }, { headers: { 'Cache-Control': 'no-store' } });
    }
  } catch {
    // Keep the wall link usable during database outages and migrations.
  }
  return new Response(null, { status: 503 });
}

export function GET() {
  return count(false);
}

export async function POST(request: Request) {
  if (request.headers.get('sec-fetch-site') !== 'same-origin' || request.headers.get('x-visitor') !== 'first') {
    return new Response(null, { status: 403 });
  }
  if (!await allowFormPost(request, 'visitors')) return new Response(null, { status: 429 });
  return count(true);
}
