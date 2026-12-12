'use client';

import { ButtonArrow, ButtonLink, buttonInk, buttonOutline } from '@/components/blocks/ButtonLink';
import { useRef, useState, type FormEvent } from 'react';
import {
  businessExamples, businessGoals, businessOutcomes, homepageFromInput, sampleWebsiteCheck, type BusinessGoal, type WebsiteCheck,
} from '@/lib/businessCheck';

const choice = 'flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-xl border border-white/12 px-3.5 py-2.5 text-left text-xs font-medium text-text transition-[border-color,background-color,transform] duration-150 active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring';
const action = buttonInk + ' cursor-pointer disabled:opacity-60';
const field = 'min-h-11 w-full min-w-0 rounded-xl border border-white/14 bg-[#18181c] px-4 py-2 text-sm text-text placeholder:text-[#71717a] focus-visible:border-white focus-visible:outline-none';

export default function BusinessCheck({ compact = false, embedded = false }: { compact?: boolean; embedded?: boolean }) {
  const [mode, setMode] = useState<'new' | 'existing' | null>(embedded ? 'existing' : null);
  const [business, setBusiness] = useState<keyof typeof businessExamples>('detailing');
  const [goal, setGoal] = useState<BusinessGoal | null>(null);
  const [outcome, setOutcome] = useState<keyof typeof businessOutcomes | ''>('');
  const [domain, setDomain] = useState('');
  const [report, setReport] = useState<WebsiteCheck | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const active = useRef<AbortController | null>(null);
  const next = goal ? businessGoals[goal] : null;
  const target = outcome ? businessOutcomes[outcome] : null;
  const type = businessExamples[business];
  const publicWebsite = homepageFromInput(domain);
  const brief = mode === 'new'
    ? 'I don’t have a website yet. Business: ' + type.label + (target ? '. Goal: ' + target.label : '') + (next ? '. Focus: ' + next.label : '') + '.'
    : 'I’d like a fix plan' + (publicWebsite ? ' for ' + publicWebsite.hostname : '') + (next ? '. Focus: ' + next.label : '') + '.'
      + (report && !report.sample && report.host === publicWebsite?.hostname && report.findings.length ? '\nWebsite check: ' + report.findings.map(f => f.label).join('; ') + '.' : '');
  const contact = new URLSearchParams({ source: '/', brief });
  if (next?.service) contact.set('service', next.service);

  function choose(value: typeof mode) {
    active.current?.abort();
    active.current = null;
    setMode(value);
    setReport(null);
    setError('');
    setLoading(false);
  }

  async function run(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setReport(null);
    setError('');
    if (!publicWebsite) {
      setError('Enter a public website address, like example.com.');
      return;
    }
    active.current?.abort();
    const controller = new AbortController();
    active.current = controller;
    setLoading(true);
    try {
      const response = await fetch('/api/business-check', {
        method: 'POST', signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: publicWebsite.origin }),
      });
      const result = await response.json();
      if (!controller.signal.aborted) {
        if (!response.ok) setError(result.error ?? 'The check did not finish.');
        else setReport(result as WebsiteCheck);
      }
    } catch {
      if (!controller.signal.aborted) setError('The check did not finish. Try again or ask for a manual fix plan.');
    } finally {
      if (active.current === controller) {
        active.current = null;
        setLoading(false);
      }
    }
  }

  const card = (
    <div id={embedded ? 'business-check' : undefined} className="bento-surface relative flex min-w-0 flex-col overflow-hidden rounded-[26px] border border-white/[0.09] bg-surface p-6 shadow-card sm:p-7">
      <svg aria-hidden="true" viewBox="0 0 140 140" className="pointer-events-none absolute -right-4 -top-4 w-32 text-white/[0.04]" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="70" cy="70" r="54" strokeDasharray="3 4" />
        <circle cx="70" cy="70" r="34" />
        <path d="M70 70 L108 32" />
      </svg>
      <div>
        <div className="mb-4 flex items-center gap-2 text-muted">
          <span className="h-4 w-px bg-white/20" />
          <span className="text-xs">✦</span>
          <span className="pill-label">Free audit</span>
        </div>
        <h2 id="business-check-title" className="text-2xl font-bold tracking-[-0.02em] text-text sm:text-3xl">
          Find what to <span className="text-muted">improve.</span>
        </h2>
        <p className="mt-2 max-w-[38ch] text-sm text-muted">Check your homepage speed or plan a new website.</p>

        <fieldset className="mt-5">
          <legend className="sr-only">Do you have a website?</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            <button type="button" className={choice + (mode === 'new' ? ' border-white/45 bg-white/10' : ' border-dashed bg-[#18181c] hover:border-white/30')} aria-pressed={mode === 'new'} onClick={() => choose('new')}>
              <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-lg border border-white/15 bg-surface-2 mono-label text-[11px] text-text">01</span>
              <span className="flex-1">{compact ? 'I need a site' : 'New website'}</span>
              {mode === 'new' && <span aria-hidden="true" className="text-xs font-bold">✓</span>}
            </button>
            <button type="button" className={choice + (mode === 'existing' ? ' border-white/45 bg-white/10' : ' border-dashed bg-[#18181c] hover:border-white/30')} aria-pressed={mode === 'existing'} onClick={() => choose('existing')}>
              <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-lg border border-white/15 bg-surface-2 mono-label text-[11px] text-text">02</span>
              <span className="flex-1">{compact ? 'Audit my site' : 'Check my site'}</span>
              {mode === 'existing' && <span aria-hidden="true" className="text-xs font-bold">✓</span>}
            </button>
          </div>
        </fieldset>

        {mode === 'new' && (
          <div className="mt-5 grid gap-3">
            <label htmlFor="business-check-type" className="mono-label text-[10px] text-muted">Business type</label>
            <select id="business-check-type" className={field} value={business} onChange={e => setBusiness(e.target.value as keyof typeof businessExamples)}>
              {Object.entries(businessExamples).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}
            </select>
            <label htmlFor="business-check-outcome" className="mono-label text-[10px] text-muted">Goal</label>
            <select id="business-check-outcome" className={field} value={outcome} onChange={e => setOutcome(e.target.value as typeof outcome)}>
              <option value="">Choose a goal (optional)</option>
              {Object.entries(businessOutcomes).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}
            </select>
            <div aria-live="polite" className="rounded-xl border border-white/12 bg-[#18181c] p-3.5">
              <span className="pill-label">Starter plan</span>
              <p className="mt-2 text-xs leading-relaxed text-text">{type.copy}</p>
              {target && <p className="mt-1.5 text-xs text-muted"><strong className="text-text">{target.label}:</strong> {target.next}</p>}
            </div>
          </div>
        )}

        {mode === 'existing' && (
          <div className="mt-5 grid gap-3">
            <form className="grid gap-2.5" onSubmit={run} aria-busy={loading}>
              <label htmlFor="business-check-domain" className="mono-label text-[10px] text-muted">Your website</label>
              <p id="business-check-hint" className="text-xs text-muted">Checked live via Google PageSpeed Insights.</p>
              <div className="grid gap-2.5 sm:grid-cols-[minmax(0,1fr)_auto]">
                <input id="business-check-domain" type="text" required maxLength={250} placeholder="example.com" className={field} inputMode="url" autoComplete="url" aria-describedby="business-check-hint" value={domain} onChange={e => { setDomain(e.target.value); setReport(null); setError(''); }} disabled={loading} />
                <button type="submit" className={action + ' !min-h-11 !text-xs'} disabled={loading}><ButtonArrow />{loading ? 'Checking…' : 'Run check'}</button>
              </div>
            </form>
            <button type="button" className="justify-self-start text-xs font-medium text-muted underline underline-offset-4 hover:text-text" disabled={loading} onClick={() => { setError(''); setReport(sampleWebsiteCheck); }}>See sample check</button>
            {error && <p role="alert" className="rounded-xl border border-danger/60 bg-danger/10 px-4 py-3 text-xs font-medium text-danger">{error}</p>}
            {report && (
              <div aria-live="polite" className="min-w-0 rounded-xl border border-white/12 bg-[#18181c] p-4">
                <p className="pill-label">{report.sample ? 'Sample result' : 'Homepage results'}</p>
                <p className="mt-2 break-words text-sm font-semibold text-text">{report.host}{report.mobileScore !== null ? ' · Mobile ' + report.mobileScore + '/100' : ''}</p>
                {report.findings.length > 0 ? (
                  <ol className="mt-2.5 grid gap-2.5">
                    {report.findings.map(f => <li key={f.label} className="border-t border-dashed border-white/[0.08] pt-2.5"><p className="text-xs font-semibold text-text">{f.area}: {f.label}</p><p className="mt-0.5 text-xs text-muted">{f.detail}</p></li>)}
                  </ol>
                ) : <p className="mt-2 text-xs text-muted">No basic issues flagged.</p>}
              </div>
            )}
          </div>
        )}

        {mode && (
          <div className="mt-5 grid gap-3">
            <fieldset>
              <legend className="mono-label text-[10px] text-muted">Extra advice (optional)</legend>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {Object.entries(businessGoals).map(([key, item]) => (
                  <button key={key} type="button" className={buttonOutline + ' !min-h-8 !px-3 !text-xs' + (key === goal ? ' !border-white !bg-action !text-action-ink' : '')} aria-pressed={key === goal} onClick={() => setGoal(goal === key ? null : key as BusinessGoal)}>{item.label}</button>
                ))}
              </div>
            </fieldset>
            {next && <p aria-live="polite" className="text-xs text-muted"><strong className="text-text">Start here:</strong> {next.next}</p>}
            <ButtonLink href={'/contact?' + contact.toString()} className="justify-self-start !min-h-10 !text-xs">{mode === 'new' ? 'Get my website plan' : 'Send me a fix plan'}</ButtonLink>
          </div>
        )}
      </div>

      {!mode && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-white/[0.08] pt-4 text-xs text-muted">
          <span>Speed, SEO &amp; conversion check</span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-text">Takes 30 sec</span>
        </div>
      )}
    </div>
  );

  if (embedded) return card;

  return (
    <section id="business-check" className="section scroll-mt-24" aria-labelledby="business-check-title">
      <div className="site-wrap">{card}</div>
    </section>
  );
}
