'use client';

import ProjectDetails, { projectMessage } from '@/components/contact/ProjectDetails';
import { EnquiryTurnstile } from '@/components/contact/EnquiryTurnstile';

import { useRef, useState } from 'react';

import { buildWhatsAppLink } from '@/lib/whatsapp';
import { primaryCta } from '@/content/plainOffer';
import { intendedMarketFor, readAttribution } from '@/lib/attribution';
import { trackFormStart, trackLeadEvent } from '@/components/analytics/gaEvents';

const labelClass = 'block mono-label text-label text-muted';
const fieldClass =
  'mt-1.5 w-full rounded-xl border border-[#707078] bg-[#131315] px-3.5 py-2.5 font-sans text-base sm:text-sm font-medium text-text outline-offset-2 transition-colors placeholder:text-muted focus-visible:border-white focus-visible:outline-none';
const submitClass =
  'btn mt-2 flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-action px-4 py-2 text-sm font-semibold text-action-ink transition-[background-color,transform] duration-200 hover:bg-action-hover active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50';
const needs: [string, string, string][] = [
  ['SEO', '#F5F5F7', '#0A0A0B'],
  ['Websites', '#F5F5F7', '#0A0A0B'],
  ['Meta ads', '#F5F5F7', '#0A0A0B'],
  ['Automation', '#F5F5F7', '#0A0A0B'],
  ['Not sure', '#F5F5F7', '#0A0A0B'],
];

type Props = {
  whatsappNumber: string;
  emailFirst?: boolean;
  sourcePage: string;
};

/**
 * Short homepage enquiry form. Posts to the existing /api/contact endpoint,
 * which validates, rate-limits and records the enquiry (and emails the owner
 * once email sending is configured in production). WhatsApp remains a one-tap option.
 */
export default function HomeEnquiryForm({ whatsappNumber, sourcePage, emailFirst = false }: Props) {
  const projectMarket = sourcePage === '/us' || sourcePage === '/ae' ? sourcePage.slice(1) : '';
  const international = sourcePage !== '/in';
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [phoneTouched, setPhoneTouched] = useState(false);
  const invalidPhone = phoneTouched && (!emailFirst || !!phone) && !/^\+?[0-9][0-9 -]{6,}$/.test(phone);
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [need, setNeed] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [token, setToken] = useState('');
  const [attempt, setAttempt] = useState(0);
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);
  const started = useRef(false);

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    if (!token) {
      setError('Please complete the security check before sending.');
      return;
    }
    const brief = projectMessage(need ? `Interested in: ${need}\n${message}` : message, event.currentTarget);
    if (brief.length > 4000) {
      setError('Please shorten your message or business link by ' + (brief.length - 4000) + ' characters.');
      return;
    }
    setSubmitting(true);
    setError('');
    try {
      // First-touch fields as captured; market is the intended offer market by the shared rule ('' when unknown).
      const attribution = { ...readAttribution(), market: intendedMarketFor(sourcePage) };
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          challengeToken: token,
          formAction: 'enquiry_home',
          name,
          phone: phone || undefined,
          email,
          company,
          message: brief,
          budget: 'Not specified',
          services: [],
          website: '',
          sourcePage,
          attribution,
        }),
      });
      const result = await response.json();
      if (!response.ok || result?.success !== true || typeof result.requestId !== 'string' || !result.requestId.trim()) throw new Error(result?.error || 'Unable to send right now.');
      trackLeadEvent('contact_form_submit', {
        contact_method: 'form',
        form_location: 'home',
        source_page: sourcePage,
        landing_page: attribution.landing_page,
        market: attribution.market,
        lead_id: result.requestId,
      });
      setSent(true);
      setName('');
      setPhone('');
      setPhoneTouched(false);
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
        <h3 className="font-display text-3xl font-bold tracking-[-0.02em] text-text">Thanks!</h3>
        <p className="max-w-[34ch] text-sm text-muted">Rahul reads every enquiry himself and replies {emailFirst ? 'by email' : 'on WhatsApp or by phone'}.</p>
        <button type="button" onClick={() => setSent(false)} className="min-h-11 rounded-full border border-white/15 px-4 text-xs font-medium text-text hover:border-white/35">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} onFocus={() => trackFormStart(started, 'home')} className="mt-1 grid grid-cols-1 gap-4">
      <div className="grid grid-cols-1 gap-4 min-[641px]:grid-cols-2">
        <div>
          <label htmlFor="home-name" className={labelClass}>Your name</label>
          <input id="home-name" className={fieldClass} maxLength={100} required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
        </div>
        <div>
          <label htmlFor="home-company" className={labelClass}>Business name</label>
          <input id="home-company" className={fieldClass} maxLength={200} required value={company} onChange={(e) => setCompany(e.target.value)} autoComplete="organization" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 min-[641px]:grid-cols-2">
        <div>
          <label htmlFor="home-phone" className={labelClass}>Phone {emailFirst ? '(optional)' : '(WhatsApp)'}</label>
          <input id="home-phone" className={fieldClass} placeholder={international ? 'Include country code' : '+91'} type="tel" inputMode="tel" required={!emailFirst} pattern="\+?[0-9][0-9 \-]{6,}" title="Enter your phone number with country code" value={phone} onChange={(e) => setPhone(e.target.value.replace(/[()]/g, ''))} autoComplete="tel"
            onBlur={() => setPhoneTouched(true)} aria-invalid={invalidPhone} aria-describedby={invalidPhone ? 'home-phone-hint' : undefined} />
          {invalidPhone && <p id="home-phone-hint" className="mt-2 text-sm text-danger" role="status">Enter your number including the country code.</p>}
        </div>
        <div>
          <label htmlFor="home-email" className={labelClass}>Email{!emailFirst && ' (optional)'}</label>
          <input id="home-email" className={fieldClass} type="email" required={emailFirst} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </div>
      </div>
      <fieldset className="min-w-0">
        <legend className={labelClass}>What you need</legend>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {needs.map(([name, bg, fg]) => {
            const on = need === name;
            return (
              <button key={name} type="button" aria-pressed={on} onClick={() => setNeed(on ? '' : name)} className="min-h-11 cursor-pointer rounded-full border border-solid px-3.5 py-1 text-xs font-medium transition-colors active:scale-[0.97]" style={{ borderColor: on ? '#f5f5f7' : 'rgb(255 255 255 / 0.18)', background: on ? bg : '#121214', color: on ? fg : '#f5f5f7' }}>
                {on && <span aria-hidden="true">✓ </span>}{name}
              </button>
            );
          })}
        </div>
      </fieldset>
      <ProjectDetails market={projectMarket} />
      <div>
        <label htmlFor="home-message" className={labelClass}>{need ? 'Anything else? (optional)' : projectMarket ? 'What would you like to achieve?' : 'Project details'}</label>
        <textarea
          id="home-message"
          rows={2}
          required={!need}
          maxLength={3900}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={international ? 'We want more bookings from Google.' : 'We want more bookings from Google, in Pune.'}
          className={`${fieldClass} resize-y`}
        />
      </div>

      {error && (
        <p role="alert" className="rounded-xl border border-danger/60 bg-danger/10 px-4 py-3 text-sm text-text">
          {error}{' '}
          <a href={buildWhatsAppLink(whatsappNumber, '')} target="_blank" rel="noreferrer" className="font-medium text-action-text underline underline-offset-4">
            Message us on WhatsApp
          </a>
          .
        </p>
      )}

      <EnquiryTurnstile key={attempt} action="enquiry_home" onToken={setToken} />
      <button type="submit" disabled={submitting} aria-busy={submitting} className={submitClass}>
        <span>{submitting ? 'Sending…' : primaryCta}</span>
        <span aria-hidden="true" className="btn-ic">↗</span>
      </button>
      <p className="-mt-2 text-center text-xs text-muted">
        No payment required.{' '}
        <a href={buildWhatsAppLink(whatsappNumber, '')} target="_blank" rel="noreferrer" className="font-medium text-action-text underline underline-offset-4">WhatsApp instead</a>
      </p>
    </form>
  );
}
