import { getCloudflareContext } from '@opennextjs/cloudflare';
import { createHash } from 'node:crypto';

import type { Db } from './db';

const subject = 'Thank you for contacting ReddyStack';
const whatsapp = 'https://wa.me/917032784208';
const number = '+91 70327 84208';
const simpleName = new RegExp("^[\\p{L}\\p{M}’'-]{1,35}$", 'u');
const intro = "Thanks for reaching out. I run ReddyStack independently, and I’ll read your enquiry myself. Once I’ve looked through what you shared, I’ll reply with the next step.";
const details = "Have a deadline or something to add? Reply here. If it’s time-sensitive, message me on";

export function enquiryReceipt(name: string, email: string, replyTo: string) {
  const word = name.trim().split(/\s+/, 1)[0];
  const greeting = simpleName.test(word) ? `Hi ${word},` : 'Hi there,';
  return {
    from: { email: 'hello@reddystack.com', name: 'ReddyStack' },
    to: email,
    replyTo,
    subject,
    headers: { 'Auto-Submitted': 'auto-replied' },
    text: ['Enquiry received', 'Your note is on my desk', greeting, intro, `${details} WhatsApp at ${number}.`, 'Thanks,\nRahul Reddy\nFounder, ReddyStack\nhttps://www.reddystack.com'].join('\n\n'),
    // Decorative only: clients that omit background images still show cream.
    attachments: [{
      filename: 'paper-rule.png',
      type: 'image/png',
      disposition: 'inline' as const,
      contentId: 'rs-paper-rule',
      content: 'iVBORw0KGgoAAAANSUhEUgAAAAIAAAAeCAYAAAAGos/EAAAAFUlEQVR4nGNgGAUMjFW5oUoMDAwMAAqKAWC6myGEAAAAAElFTkSuQmCC',
    }],
    html: `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#EDEAE3" style="background-color:#EDEAE3;width:100%">
  <tr><td align="center" style="padding:16px 8px">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" bgcolor="#F7F6F2" style="background-color:#F7F6F2;background-image:url('cid:rs-paper-rule');background-repeat:repeat;color:#141414;width:100%;max-width:560px;border:1px solid #141414;border-top:4px solid #F06A3A">
      <tr><td style="padding:18px 22px 14px;border-bottom:1px solid #D8D3C9">
        <p style="margin:0;color:#141414;font-family:Fraunces,Georgia,serif;font-size:29px;font-weight:bold;line-height:1.15">Reddy<em style="border-bottom:4px solid #F2C230">Stack</em></p>
      </td></tr>
      <tr><td style="padding:20px 22px 18px;font-family:Inter,Arial,sans-serif;font-size:16px;line-height:1.55;color:#141414">
        <p style="margin:0 0 8px;color:#4A4640;font-family:Courier New,monospace;font-size:12px;font-weight:bold;letter-spacing:1.2px"><span aria-hidden="true" style="color:#2D5BE3">●</span>&nbsp; ENQUIRY RECEIVED</p><h1 style="margin:0 0 14px;font-family:Fraunces,Georgia,serif;font-size:30px;line-height:1.14;font-weight:bold;color:#141414">Your note is on&nbsp;my&nbsp;desk</h1>
        <p style="margin:0 0 8px">${greeting}</p>
        <p style="margin:0 0 15px">${intro}</p>
        <p style="margin:0 0 16px">${details} <a href="${whatsapp}" style="color:#137A4C;font-weight:bold;text-decoration:underline">WhatsApp at <span style="white-space:nowrap">${number}</span></a>.</p>
        <p style="margin:0;padding:16px 0 0;border-top:1px dashed #A8A296">Thanks,<br><strong>Rahul Reddy</strong><br><span style="color:#4A4640">Founder, ReddyStack</span></p>
      </td></tr>
      <tr><td bgcolor="#FFF6B8" style="padding:12px 22px;border-top:1px solid #141414;background-color:#FFF6B8">
        <a href="https://www.reddystack.com" style="font-family:'Space Mono','Courier New',monospace;font-size:13px;font-weight:bold;letter-spacing:1px;text-decoration:underline;color:#141414">REDDYSTACK.COM</a>
      </td></tr>
    </table>
  </td></tr>
</table>`,
  };
}

export async function sendEnquiryReceipt(db: Db, name: string, email: string, replyTo: string): Promise<void> {
  const { env } = await getCloudflareContext({ async: true });
  if (!env.ENQUIRY_EMAIL) return;

  const day = new Date().toISOString().slice(0, 10);
  const recipient = email.trim().toLowerCase();
  const hash = createHash('sha256').update(recipient).digest('hex');
  // One reservation per mailbox per UTC day and at most 40 receipts/day across
  // all visitors. The single SQLite write also covers concurrent submissions.
  await db.prepare('DELETE FROM enquiry_receipt_quota WHERE day < ?').bind(day).run();
  const claim = await db.prepare(`
    INSERT OR IGNORE INTO enquiry_receipt_quota (day, recipient_hash)
    SELECT ?, ? WHERE (SELECT COUNT(*) FROM enquiry_receipt_quota WHERE day = ?) < 40
  `).bind(day, hash, day).run();
  if (claim.meta.changes !== 1) return;

  // Never retry an ambiguous provider failure: it may already have sent.
  await env.ENQUIRY_EMAIL.send(enquiryReceipt(name, email, replyTo));
}
