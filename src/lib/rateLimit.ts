import { getCloudflareContext } from '@opennextjs/cloudflare';

/**
 * Form spam guard on Cloudflare's rate limiter (5 posts a minute per visitor
 * IP, set in wrangler.jsonc). Returns true when the post may go ahead. If the
 * limiter is missing (local dev), it allows the post rather than block a real enquiry.
 */
export async function allowFormPost(request: Request, form: string): Promise<boolean> {
  try {
    const { env } = await getCloudflareContext({ async: true });
    if (!env.FORM_LIMITER) return true;
    const ip = request.headers.get('cf-connecting-ip') ?? 'unknown';
    return (await env.FORM_LIMITER.limit({ key: `${form}:${ip}` })).success;
  } catch {
    return true;
  }
}
