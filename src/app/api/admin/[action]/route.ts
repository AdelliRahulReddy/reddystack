import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';

import { getAdminEmail } from '@/lib/admin';
import { updateBundle } from '@/lib/bundles';
import { getDb, type Db } from '@/lib/db';
import { updateEnquiry } from '@/lib/enquiries';
import { deleteFaq, saveFaq } from '@/lib/faqs';
import { saveService, saveServiceOption, setServiceActive } from '@/lib/services';
import { saveSetting } from '@/lib/settings';
import { saveSiteContent } from '@/lib/siteContent';
import { saveWork, setWorkShown } from '@/lib/works';

// Every admin write. Each one passes the Access token check first.
type Action = (db: Db | null, ...args: never[]) => Promise<boolean>;
const actions: Record<string, Action> = {
  updateBundle,
  updateEnquiry,
  saveFaq,
  deleteFaq,
  saveService,
  setServiceActive,
  saveServiceOption,
  saveSetting,
  saveSiteContent,
  saveWork,
  setWorkShown,
};
// Enquiry notes are private; everything else changes what the public site shows.
const privateOnly = new Set(['updateEnquiry']);

const isPrimitive = (v: unknown) => v === null || ['string', 'number', 'boolean'].includes(typeof v);
const isSafeArg = (v: unknown) =>
  isPrimitive(v) ||
  (typeof v === 'object' && !Array.isArray(v) && Object.values(v as object).every(isPrimitive));

export async function POST(request: Request, { params }: { params: Promise<{ action: string }> }) {
  const email = await getAdminEmail(request.headers);
  if (!email) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });

  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) {
    return NextResponse.json({ error: 'Wrong origin.' }, { status: 403 });
  }

  const { action } = await params;
  const fn = Object.hasOwn(actions, action) ? actions[action] : undefined;
  if (!fn) return NextResponse.json({ error: 'Unknown action.' }, { status: 404 });

  const body = (await request.json().catch(() => null)) as { args?: unknown } | null;
  const args = body?.args;
  if (!Array.isArray(args) || args.length > 3 || !args.every(isSafeArg)) {
    return NextResponse.json({ error: 'Bad request.' }, { status: 400 });
  }

  const ok = await fn(await getDb(), ...(args as never[]));
  if (!ok) return NextResponse.json({ error: 'Save failed.' }, { status: 422 });

  // Mark every prebuilt page stale so the next visit rebuilds it from D1.
  if (!privateOnly.has(action)) revalidatePath('/', 'layout');
  console.info('admin_save', { action, email });
  return NextResponse.json({ ok: true });
}

export async function GET(request: Request) {
  if (!(await getAdminEmail(request.headers))) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  return NextResponse.json({ error: 'Use POST.' }, { status: 405 });
}
