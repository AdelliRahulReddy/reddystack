import assert from 'node:assert/strict';
import { test } from 'node:test';

import { verifyAccessJwt } from './access.ts';

const config = { teamDomain: 'team.cloudflareaccess.com', aud: 'aud-123', email: 'rahul@reddystack.com' };
const b64url = (bytes: Uint8Array) => Buffer.from(bytes).toString('base64url');
const enc = (obj: object) => b64url(new TextEncoder().encode(JSON.stringify(obj)));

async function setup() {
  const pair = await crypto.subtle.generateKey(
    { name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' },
    true,
    ['sign', 'verify'],
  );
  const jwk = { ...(await crypto.subtle.exportKey('jwk', pair.publicKey)), kid: 'k1' };
  const sign = async (claims: object, kid = 'k1') => {
    const head = `${enc({ alg: 'RS256', kid })}.${enc(claims)}`;
    const sig = await crypto.subtle.sign('RSASSA-PKCS1-v1_5', pair.privateKey, new TextEncoder().encode(head));
    return `${head}.${b64url(new Uint8Array(sig))}`;
  };
  return { sign, keys: async () => [jwk] };
}

const good = () => ({ aud: ['aud-123'], iss: 'https://team.cloudflareaccess.com', exp: Math.floor(Date.now() / 1000) + 600, email: 'Rahul@ReddyStack.com' });

test('accepts a valid token for the admin email', async () => {
  const { sign, keys } = await setup();
  assert.equal(await verifyAccessJwt(await sign(good()), config, keys), 'Rahul@ReddyStack.com');
});

test('refuses missing, forged, expired, wrong audience and wrong email tokens', async () => {
  const { sign, keys } = await setup();
  const other = await setup();
  assert.equal(await verifyAccessJwt(null, config, keys), null);
  assert.equal(await verifyAccessJwt('a.b.c', config, keys), null);
  assert.equal(await verifyAccessJwt(await other.sign(good()), config, keys), null);
  assert.equal(await verifyAccessJwt(await sign({ ...good(), exp: 1 }), config, keys), null);
  assert.equal(await verifyAccessJwt(await sign({ ...good(), aud: ['other'] }), config, keys), null);
  assert.equal(await verifyAccessJwt(await sign({ ...good(), iss: 'https://evil.cloudflareaccess.com' }), config, keys), null);
  assert.equal(await verifyAccessJwt(await sign({ ...good(), email: 'someone@else.com' }), config, keys), null);
  assert.equal(await verifyAccessJwt(await sign(good()), { ...config, aud: 'REPLACE_ACCESS_AUD' }, keys), null);
});
