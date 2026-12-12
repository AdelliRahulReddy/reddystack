const SITEVERIFY = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const actions = new Set(['enquiry_home', 'enquiry_contact']);

export async function verifyEnquiryTurnstile(
  token: unknown, action: unknown, hostname: string,
  config: { secret: string; hostnames: string }, send: typeof fetch = fetch,
): Promise<boolean> {
  if (typeof action !== 'string' || !actions.has(action)) return false;
  return verifyChallenge(token, action, hostname, config, send);
}

export async function verifyChallenge(
  token: unknown, action: string, hostname: string,
  config: { secret: string; hostnames: string }, send: typeof fetch = fetch,
): Promise<boolean> {
  if (!config.secret || !hostname || !config.hostnames.split(',').map((host) => host.trim()).includes(hostname)
    || typeof token !== 'string' || !token || token.length > 2048) return false;

  try {
    const response = await send(SITEVERIFY, {
      method: 'POST',
      body: new URLSearchParams({ secret: config.secret, response: token }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) return false;
    const result = await response.json();
    return result?.success === true && result.hostname === hostname && result.action === action;
  } catch {
    return false;
  }
}
