import { NextRequest, NextResponse } from 'next/server';
import { parsePost, reportReasons } from '@/lib/community';
import { localCommunity } from '@/lib/communityStore';
import { getDb, now } from '@/lib/db';
import { verifyChallenge } from '@/lib/enquiryTurnstile';
import { allowFormPost } from '@/lib/rateLimit';
import { identity } from '@/lib/wallIdentity';
import { moderate, normal, screenText, sha, sketchPNG } from '@/lib/wallModeration';

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(request: NextRequest) {
  if (!request.headers.get('content-type')?.startsWith('application/json') ||
      request.headers.get('sec-fetch-site') === 'cross-site') return fail('Use the wall form.', 403);
  if (!await allowFormPost(request,'wall')) return fail('Please wait a minute before trying again.',429);
  const length = Number(request.headers.get('content-length'));
  if (!length || length > 32768) return fail('Please shorten your sketch.',413);
  const body = await request.json().catch(() => null);
  const report = body?.report;
  const post = parsePost(body);
  if (report ? typeof report !== 'string' || !reportReasons.includes(body.reason) : !post)
    return fail('Check the details and try again.',400);

  const hostname = request.nextUrl.hostname;
  const preview = localCommunity && ['localhost','127.0.0.1'].includes(hostname);
  if (!preview && !await verifyChallenge(body.token,report ? 'wall_report' : 'wall_post',hostname,{
    secret:process.env.TURNSTILE_SECRET ?? '',hostnames:process.env.TURNSTILE_HOSTNAMES ?? '',
  })) return fail('Please complete the security check again.',403);

  const db = await getDb();
  if (!db) return fail('The wall is unavailable. Please try later.',503);
  const {author,attach} = await identity(db);
  const blocked = await db.prepare('SELECT blocked FROM community_people WHERE author_key=?').bind(author).first('blocked');
  if (blocked) return fail('Posting is disabled for this contributor.',403);
  if (report) {
    const result = await db.prepare(`INSERT OR IGNORE INTO community_reports(post_id,reporter,reason,created_at)
      SELECT id,?,?,? FROM community_visible WHERE id=? AND author_key<>?`)
      .bind(author,body.reason,now(),report,author).run();
    if (!result.meta.changes) return fail('This post is unavailable, yours or already reported.',409);
    return attach(NextResponse.json({reported:true}));
  }
  if (!post) return fail('Check your post.',400);
  const {name,message,topic,drawing} = post;
  const violation = screenText(name,message);
  if (violation) return fail(violation,422);
  const png = drawing === '[]' ? null : sketchPNG(JSON.parse(drawing));
  const textHash = sha(normal(message) || message);
  const sketchHash = png ? sha(png.toString('base64')) : null;
  const cutoff = new Date(Date.now()-86400000).toISOString();
  const reason = await moderate(name,message,png,process.env.OPENAI_API_KEY);
  const id = crypto.randomUUID();
  const date = now();
  const results = await db.batch([
    db.prepare('INSERT OR IGNORE INTO community_people(author_key) VALUES(?)').bind(author),
    db.prepare(`INSERT INTO community_posts
      (id,author_key,name,topic,message,drawing,status,reason,text_hash,sketch_hash,created_at,approved_at)
      SELECT ?,?,?,?,?,?,?,?,?,?,?,? WHERE
      NOT EXISTS (SELECT 1 FROM community_people WHERE author_key=? AND blocked=1)
      AND NOT EXISTS (SELECT 1 FROM community_posts WHERE created_at>? AND
        ((text_hash=? AND sketch_hash IS NULL AND ? IS NULL AND (author_key=? OR length(message)>48)) OR sketch_hash=?))
      AND (SELECT count(*) FROM community_posts WHERE author_key=? AND created_at>?)<10
      AND (?='approved' OR (SELECT count(*) FROM community_posts WHERE author_key=? AND status='pending')<3)`)
      .bind(id,author,name,topic,message,drawing,reason?'pending':'approved',reason||'Automatic checks passed',
        textHash,sketchHash,date,reason?null:date,author,cutoff,textHash,sketchHash,author,sketchHash,author,cutoff,
        reason?'pending':'approved',author),
  ]);
  if (!results[1].meta.changes) {
    const duplicate = await db.prepare(`SELECT id FROM community_posts WHERE created_at>? AND
      ((text_hash=? AND sketch_hash IS NULL AND ? IS NULL AND (author_key=? OR length(message)>48)) OR sketch_hash=?) LIMIT 1`)
      .bind(cutoff,textHash,sketchHash,author,sketchHash).first();
    return attach(duplicate ? fail('This note or sketch was already sent today. Try a new contribution.',409)
      : fail('Posting limit reached. Please try again later.',429));
  }
  return attach(NextResponse.json({id,pending:!!reason}, {status:201}));
}
