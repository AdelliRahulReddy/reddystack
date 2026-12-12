import 'server-only';
import { cookies } from 'next/headers';
import { randomBytes } from 'node:crypto';
import type { NextResponse } from 'next/server';
import { sha } from './wallModeration';
import type { Db } from './db';

export const googleReady = Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
export const cookieOptions = { httpOnly:true, sameSite:'lax', secure:process.env.NODE_ENV !== 'development', path:'/' } as const;
export const secretToken = () => randomBytes(32).toString('hex');

export async function signedIn(db: Db | null) {
  const token = (await cookies()).get('rs_session')?.value;
  if (!token || !db) return null;
  return db.prepare('SELECT author_key FROM community_sessions WHERE token_hash=? AND expires>?')
    .bind(sha(token),Date.now()).first<string>('author_key');
}

export async function identity(db: Db) {
  const account = await signedIn(db);
  const existing = (await cookies()).get('rs_wall')?.value;
  const key = existing && /^[0-9a-f]{64}$/.test(existing) ? existing : secretToken();
  return {
    author: account || sha(key),
    attach(response: NextResponse) {
      if (!account) response.cookies.set('rs_wall',key,{...cookieOptions,path:'/api/community',maxAge:31536000});
      return response;
    },
  };
}
