// Cloudflare Zero Trust Access check. Access sits in front of /admin and
// /api/admin/* and adds a signed token (Cf-Access-Jwt-Assertion) to every
// request it lets through. We verify that token ourselves on every admin
// request, so a direct call that skips Access is still refused.

export type AccessConfig = {
  teamDomain: string; // e.g. "reddystack.cloudflareaccess.com"
  aud: string; // Application Audience tag of the Access app
  email: string; // the one allowed admin email
};

type Jwk = JsonWebKey & { kid?: string };
type KeyLoader = (teamDomain: string) => Promise<Jwk[]>;

const b64urlToBytes = (s: string) => {
  const bin = atob(s.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(s.length / 4) * 4, '='));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
};
const b64urlJson = (s: string) => JSON.parse(new TextDecoder().decode(b64urlToBytes(s)));

// shortcut: keys cached per Worker isolate for 1 hour; Access rotates them every ~6 weeks with overlap.
let cache: { teamDomain: string; keys: Jwk[]; at: number } | null = null;
const loadKeys: KeyLoader = async (teamDomain) => {
  if (cache && cache.teamDomain === teamDomain && Date.now() - cache.at < 3_600_000) return cache.keys;
  const res = await fetch(`https://${teamDomain}/cdn-cgi/access/certs`);
  if (!res.ok) throw new Error(`access certs ${res.status}`);
  const keys = ((await res.json()) as { keys: Jwk[] }).keys;
  cache = { teamDomain, keys, at: Date.now() };
  return keys;
};

/** Returns the verified admin email, or null if the token is missing, forged, expired or for someone else. */
export async function verifyAccessJwt(
  token: string | null | undefined,
  config: AccessConfig,
  getKeys: KeyLoader = loadKeys,
): Promise<string | null> {
  if (!token || !config.teamDomain || !config.aud || config.aud.startsWith('REPLACE_')) return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const header = b64urlJson(parts[0]) as { alg?: string; kid?: string };
    const claims = b64urlJson(parts[1]) as { aud?: string | string[]; iss?: string; exp?: number; nbf?: number; email?: string };
    if (header.alg !== 'RS256') return null;

    const jwk = (await getKeys(config.teamDomain)).find((k) => k.kid === header.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
    const signed = new TextEncoder().encode(`${parts[0]}.${parts[1]}`);
    if (!(await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64urlToBytes(parts[2]), signed))) return null;

    const now = Math.floor(Date.now() / 1000);
    const auds = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!auds.includes(config.aud)) return null;
    if (claims.iss !== `https://${config.teamDomain}`) return null;
    if (!claims.exp || claims.exp < now) return null;
    if (claims.nbf && claims.nbf > now + 60) return null;
    if (!claims.email || claims.email.toLowerCase() !== config.email.toLowerCase()) return null;
    return claims.email;
  } catch {
    return null;
  }
}

export function accessConfigFromEnv(env: Partial<Record<'ACCESS_TEAM_DOMAIN' | 'ACCESS_AUD' | 'ADMIN_EMAIL', string>>): AccessConfig {
  return { teamDomain: env.ACCESS_TEAM_DOMAIN ?? '', aud: env.ACCESS_AUD ?? '', email: env.ADMIN_EMAIL ?? '' };
}
