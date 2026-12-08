'use client';

import { EnquiryTurnstile } from '@/components/contact/EnquiryTurnstile';

import { useState } from 'react';

import { buildWhatsAppLink } from '@/lib/whatsapp';
import { primaryCta } from '@/content/plainOffer';
import { marketFromPath, readAttribution } from '@/lib/attribution';
import { trackLeadEvent } from '@/components/analytics/gaEvents';

// Notebook page (design B): mono labels, handwritten answers on ink lines.
const labelClass = 'block mono-label text-label';
const fieldClass =
  'mt-1 w-full border-0 border-b-2 border-text bg-transparent px-0.5 py-1 font-hand text-title leading-9 text-text outline-offset-4 placeholder:text-[#8a857c]';
const submitClass =
  'btn mt-2 flex min-h-[52px] w-full items-center justify-center gap-3 bg-action p-2.5 mono-label text-xs text-action-ink transition-colors hover:bg-[#262626] disabled:pointer-events-none disabled:opacity-50';
// What the visitor needs, sent as the first line of the message. Fill and text pass 4.5:1.
const needs: [string, string, string][] = [
  ['Websites', '#F2C230', '#141414'],
  ['Meta ads', '#2D5BE3', '#FFFFFF'],
  ['SEO', '#F2508F', '#141414'],
  ['Automation', '#1FA76A', '#141414'],
  ['Not sure', '#141414', '#FFFFFF'],
];

type Props = {
  whatsappNumber: string;
  /** The page the form sits on ("/" or "/in"), so the enquiry records where it came from. */
  sourcePage: string;
};

/**
 * Short homepage enquiry form. Posts to the existing /api/contact endpoint,
 * which validates, rate-limits and records the enquiry (and emails the owner
 * once email sending is configured in production). WhatsApp remains a one-tap option.
 */
export default function HomeEnquiryForm({ whatsappNumber, sourcePage }: Props) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [need, setNeed] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [token, setToken] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    if (!token) {
      setError('Please complete the security check before sending.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      const attribution = readAttribution();
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challengeToken: token,
          formAction: 'enquiry_home',
          name,
          phone,
          email,
          company,
          message: need ? `Interested in: ${need}\n${message}` : message,
          budget: 'Not specified',
          services: [],
          website: '',
          sourcePage,
          attribution,
        }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Unable to send right now.');
      trackLeadEvent('contact_form_submit', {
        contact_method: 'form',
        form_location: 'home',
        source_page: sourcePage,
        landing_page: attribution.landing_page,
        market: marketFromPath(attribution.landing_page ?? '') || marketFromPath(sourcePage),
        lead_id: result.requestId,
      });
      setSent(true);
      setName('');
      setPhone('');
      setEmail('');
      setCompany('');
      setMessage('');
      setNeed('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send right now.');
    } finally {
      setToken('');
      setAttempt((count) => count + 1);
      setSubmitting(false);
    }
  };

  if (sent) {
    return (
      <div role="status" className="grid justify-items-center gap-3 py-9 text-center">
        <h3 className="font-display text-4xl font-bold tracking-[-0.02em]">Thanks!</h3>
        <p className="hand text-title">Rahul reads every enquiry himself and will reply on WhatsApp or by phone.</p>
        <button type="button" onClick={() => setSent(false)} className="min-h-11 text-sm text-action-text underline underline-offset-4">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-3 grid gap-5">
      <div className="grid gap-4 min-[641px]:grid-cols-2">
        <div>
          <label htmlFor="home-name" className={labelClass}>Your name</label>
          <input id="home-name" className={fieldClass} placeholder="Priya" required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="home-company" className={labelClass}>Business name</label>
          <input id="home-company" className={fieldClass} placeholder="Smile Dental" required value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
        </div>
      </div>
      <div className="grid gap-4 min-[641px]:grid-cols-2">
        <div>
          <label htmlFor="home-phone" className={labelClass}>Phone (WhatsApp)</label>
          <input id="home-phone" className={fieldClass} placeholder="+91" type="tel" inputMode="tel" required pattern="\+?[0-9][0-9 \-]{6,}" title="A phone number, e.g. +91 98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
        </div>
        <div>
          <label htmlFor="home-email" className={labelClass}>Email (optional)</label>
          <input id="home-email" className={fieldClass} type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </div>
      </div>
      <fieldset>
        <legend className={labelClass}>What you need</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {needs.map(([name, bg, fg]) => {
            const on = need === name;
            return (
              <button key={name} type="button" aria-pressed={on} onClick={() => setNeed(on ? '' : name)} className="zig min-h-10 px-5 py-2 mono-label text-label" style={{ background: on ? bg : '#EDEAE3', color: on ? fg : '#141414' }}>
                {on && <span aria-hidden="true">✓ </span>}{name}
              </button>
            );
          })}
        </div>
      </fieldset>
      <div>
        <label htmlFor="home-message" className={labelClass}>Anything else?</label>
        <textarea
          id="home-message"
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="We want more bookings from Google, in Pune."
          className={`${fieldClass} resize-y`}
        />
      </div>

      {error && (
        <p role="alert" className="border-2 border-danger bg-surface px-4 py-3 text-sm text-text">
          {error}{' '}
          <a href={buildWhatsAppLink(whatsappNumber, '')} target="_blank" rel="noreferrer" className="font-medium text-action-text underline underline-offset-4">
            Message us on WhatsApp
          </a>
          .
        </p>
      )}

      <EnquiryTurnstile key={attempt} action="enquiry_home" onToken={setToken} />
      <button type="submit" disabled={submitting} aria-busy={submitting} className={submitClass}>
        <span aria-hidden="true" className="btn-ic">↗</span>{submitting ? 'Sending' : primaryCta}
      </button>
      <p className="hand -mt-2 text-center text-lg text-muted">
        no spam. an enquiry never starts paid work.{' '}
        <a href={buildWhatsAppLink(whatsappNumber, '')} target="_blank" rel="noreferrer" className="text-action-text underline underline-offset-4">or WhatsApp us</a>
      </p>
    </form>
  );
}
