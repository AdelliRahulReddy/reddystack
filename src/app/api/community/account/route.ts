import { NextRequest, NextResponse } from 'next/server';
import { siteConfig } from '@/data/siteConfig';
import { getDb } from '@/lib/db';
import { cookieOptions, googleReady, secretToken } from '@/lib/wallIdentity';
import { sha } from '@/lib/wallModeration';

export async function GET(request: NextRequest) {
  const base = process.env.NODE_ENV === 'development' ? request.nextUrl.origin : siteConfig.siteUrl;
  const callback = base + '/api/community/account';
  const wall = base + '/community?view=wall';
  const fail = () => {
    const response = NextResponse.redirect(wall+'&login=failed');
    response.cookies.delete('rs_signin');
    return response;
  };
  const client = process.env.GOOGLE_CLIENT_ID;
  const db = await getDb();
  if (!client || !googleReady || !db) return fail();
  const params = request.nextUrl.searchParams;
  if (params.get('start') === '1') {
    const state = secretToken();
    const query = new URLSearchParams({ client_id:client,redirect_uri:callback,
      response_type:'code',scope:'openid',state,prompt:'select_account' });
    const response = NextResponse.redirect('https://accounts.google.com/o/oauth2/v2/auth?'+query);
    response.cookies.set('rs_signin',state,{...cookieOptions,maxAge:600});
    return response;
  }
  const code = params.get('code');
  if (!code || !params.get('state') || params.get('state') !== request.cookies.get('rs_signin')?.value) return fail();
  try {
    const auth = await fetch('https://oauth2.googleapis.com/token',{
      method:'POST',body:new URLSearchParams({client_id:client,client_secret:process.env.GOOGLE_CLIENT_SECRET!,
        redirect_uri:callback,grant_type:'authorization_code',code}),signal:AbortSignal.timeout(7000),
    });
    if (!auth.ok) return fail();
    const token = (await auth.json()).access_token;
    if (!token) return fail();
    const info = await fetch('https://openidconnect.googleapis.com/v1/userinfo',{
      headers:{Authorization:'Bearer '+token},cache:'no-store',signal:AbortSignal.timeout(7000),
    });
    if (!info.ok) return fail();
    const {sub} = await info.json();
    if (typeof sub !== 'string' || !sub) return fail();
    const session = secretToken();
    const days = 30*86400;
    await db.batch([
      db.prepare('DELETE FROM community_sessions WHERE expires<=?').bind(Date.now()),
      db.prepare('INSERT INTO community_sessions VALUES(?,?,?)').bind(sha(session),sha('google:'+sub),Date.now()+days*1000),
    ]);
    const response = NextResponse.redirect(wall);
    response.cookies.delete('rs_signin');
    response.cookies.set('rs_session',session,{...cookieOptions,maxAge:days});
    return response;
  } catch { return fail(); }
}

export async function POST(request: NextRequest) {
  if (request.headers.get('sec-fetch-site') === 'cross-site') return new Response(null,{status:403});
  const session = request.cookies.get('rs_session')?.value;
  if (session) await (await getDb())?.prepare('DELETE FROM community_sessions WHERE token_hash=?').bind(sha(session)).run();
  const response = NextResponse.redirect(new URL('/community?view=wall',request.url),303);
  response.cookies.delete('rs_session');
  return response;
}
