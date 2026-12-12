import { createHash } from 'node:crypto';
import { deflateSync } from 'node:zlib';
import type { Stroke } from './community.ts';

export const sha = (value: string) => createHash('sha256').update(value).digest('hex');

export function normal(text: string) {
  return text.normalize('NFKC').toLowerCase().replace(/[\u200b-\u200f\ufeff]/g,'')
    .replace(/[01345@$!]/g, c => ({'0':'o','1':'i','3':'e','4':'a','5':'s','@':'a','$':'s','!':'i'}[c]!))
    .replace(/(.)\1{2,}/gu,'$1$1').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function screenText(name: string, note: string) {
  const raw = name + ' ' + note;
  const clean = normal(raw.replace(/!+(?=\s|$)/g,' '));
  const compact = clean.replaceAll(' ','');
  if (/(fuck|bitch|asshole|motherfucker|chutiya|madarchod|behenchod|bhenchod|bhosdi|kill(yourself|urself)|nigg(er|a)s?)/.test(compact)
    || /\b(shit|cunt|dickhead|bastard|bsdk|gaand|porn|xxx)\b/.test(clean))
    return 'Please remove abusive or explicit language.';
  if (/(buy followers|free crypto|guaranteed profits?|earn money fast|click here to win|casino bonus|cheap backlinks)/.test(clean)
    || /(.)\1{7,}/iu.test(raw) || /\b(\w+)(?:\s+\1){3,}\b/i.test(raw))
    return 'Please remove promotional or repeated text.';
  return '';
}

export function needsReview(name: string, message: string) {
  return /https?:|www\.|[\w-]+\.(com|net|org|me|io|in|xyz|co|ru|ly|app|dev)\b|[\w.]+@[\w.]+|(?:\d[\s()+-]*){9}|[\u202a-\u202e\u2066-\u2069]|\bAI\b/i.test(name+' '+message)
    || /\b(admin|moderator|reddystack|support team)\b/.test(normal(name))
    || /^(.)\1{4,}$/u.test(message) || !/[\p{L}\p{N}]/u.test(name);
}

// Render the validated points on the server. Never trust a separate client thumbnail.
function number(value: number) {
  const buf = Buffer.alloc(4);
  buf.writeUInt32BE(value >>> 0);
  return buf;
}
function chunk(name: string, bytes: Buffer) {
  const data = Buffer.concat([Buffer.from(name),bytes]);
  let crc = -1;
  for (const b of data) {
    crc ^= b;
    for (let i=0;i<8;i++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return Buffer.concat([number(bytes.length),data,number(~crc)]);
}

export function sketchPNG(lines: Stroke[]) {
  const pixels = Buffer.alloc(401 * 240);
  function dot(x: number, y: number) {
    for (let j=Math.max(0,y-1);j<=Math.min(239,y+1);j++)
      pixels.fill(255,j*401+1+Math.max(0,x-1),j*401+1+Math.min(400,x+2));
  }
  for (const {points:p} of lines) {
    dot(p[0],p[1]);
    for (let i=2;i<p.length;i+=2) {
      const dx=p[i]-p[i-2], dy=p[i+1]-p[i-1];
      const n=Math.max(Math.abs(dx),Math.abs(dy));
      for(let k=1;k<=n;k++) dot(Math.round(p[i-2]+dx*k/n),Math.round(p[i-1]+dy*k/n));
    }
  }
  return Buffer.concat([Buffer.from('89504e470d0a1a0a','hex'),
    chunk('IHDR', Buffer.concat([number(400),number(240),Buffer.from([8,0,0,0,0])])),
    chunk('IDAT', deflateSync(pixels)), chunk('IEND',Buffer.alloc(0))]);
}

export async function moderate(name:string, message:string, png:Buffer | null, key?:string, send: typeof fetch = fetch) {
  if (needsReview(name,message)) return 'Check link, contact details or display name';
  if (!key) return png ? 'Image screening unavailable' : '';
  try {
    const input: unknown[] = [{ type:'text', text:name+'\n'+message }];
    if (png) input.push({type:'image_url',image_url:{url:'data:image/png;base64,'+png.toString('base64')}});
    const response = await send('https://api.openai.com/v1/moderations',{
      method:'POST', headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},
      body: JSON.stringify({model:'omni-moderation-latest',input}),signal:AbortSignal.timeout(7000),
    });
    if (response.ok) {
      const result = (await response.json()).results?.[0];
      if (result?.flagged === false) return '';
      if (result?.flagged === true) return 'Safety screening flagged this submission';
    }
  } catch { /* Keep unscanned posts private when the configured provider fails. */ }
  return 'Safety screening unavailable';
}
