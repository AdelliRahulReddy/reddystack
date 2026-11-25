import { getCloudflareContext } from '@opennextjs/cloudflare';
import { headers } from 'next/headers';
import { notFound } from 'next/navigation';

import { accessConfigFromEnv, verifyAccessJwt } from './access';

/**
 * The verified admin email for this request, or null. Cloudflare Access must
 * have signed the request; the token is checked here on every call. Only
 * `next dev` on the owner's own machine skips the check (no Access locally).
 */
export async function getAdminEmail(requestHeaders: Headers): Promise<string | null> {
  const { env } = await getCloudflareContext({ async: true });
  if (process.env.NODE_ENV === 'development') return env.ADMIN_EMAIL ?? null;
  return verifyAccessJwt(requestHeaders.get('cf-access-jwt-assertion'), accessConfigFromEnv(env));
}

/**
 * Call at the top of every admin page. A layout check alone is not enough:
 * client navigation can fetch a page segment without re-running the layout.
 */
export async function requireAdmin(): Promise<string> {
  const email = await getAdminEmail(await headers());
  if (!email) notFound();
  return email;
}
