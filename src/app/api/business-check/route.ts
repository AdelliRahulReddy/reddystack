import { NextResponse } from 'next/server';

import { findingsFromPageSpeed, homepageFromInput, type PageSpeedResult, type WebsiteCheck } from '@/lib/businessCheck';
import { allowFormPost } from '@/lib/rateLimit';

export const runtime = 'nodejs';
const recent = new Map<string, { time: number; report: WebsiteCheck }>();

async function readDomain(request: Request): Promise<unknown> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const decoder = new TextDecoder();
  let bytes = 0, text = '';
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.length;
      if (bytes > 1024) {
        await reader.cancel();
        return null;
      }
      text += decoder.decode(value, { stream: true });
    }
    return (JSON.parse(text + decoder.decode()) as { domain?: unknown } | null)?.domain;
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return NextResponse.json({ error: 'Open the checker on ReddyStack to continue.' }, { status: 403 });
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json') return NextResponse.json({ error: 'Enter a public website address.' }, { status: 415 });

  const url = homepageFromInput(await readDomain(request));
  if (!url) return NextResponse.json({ error: 'Enter a public domain, like example.com. We only check the homepage.' }, { status: 400 });

  const key = process.env.PAGESPEED_API_KEY;
  if (!key) return NextResponse.json({ error: 'Live website checks are not enabled yet. You can still try the sample or ask for a manual fix plan.' }, { status: 503 });

  if (!(await allowFormPost(request, 'business-check'))) return NextResponse.json({ error: 'Too many checks. Try again in a minute.' }, { status: 429 });
  const cached = recent.get(url.origin);
  if (cached && Date.now() - cached.time < 30 * 60 * 1000) return NextResponse.json(cached.report);

  // Fetch only Google's managed auditor. Never fetch an arbitrary customer URL from this Worker.
  const endpoint = new URL('https://www.googleapis.com/pagespeedonline/v5/runPagespeed');
  endpoint.search = new URLSearchParams([['url', url.href], ['strategy', 'mobile'], ['category', 'performance'], ['category', 'seo'], ['key', key]]).toString();

  try {
    const response = await fetch(endpoint, { redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(35000) });
    if (!response.ok) {
      await response.body?.cancel();
      throw new Error('Audit unavailable');
    }
    const report = findingsFromPageSpeed(url.hostname, (await response.json()) as PageSpeedResult);
    if (!report) throw new Error('No usable audit');
    if (recent.size >= 48) recent.delete(recent.keys().next().value!);
    recent.set(url.origin, { time: Date.now(), report });
    return NextResponse.json(report);
  } catch {
    return NextResponse.json({ error: 'The live check couldn’t finish. The site may block automated checks, or the speed service may be busy. Try again or ask for a manual fix plan.' }, { status: 502 });
  }
}
