'use client';

import { ButtonArrow, ButtonLink, buttonInk, buttonOutline } from '@/components/blocks/ButtonLink';
import { useRef, useState, type FormEvent } from 'react';
import { TapedCard } from '@/components/blocks/Scrap';
import {
  businessExamples, businessGoals, businessOutcomes, homepageFromInput, sampleWebsiteCheck, type BusinessGoal, type WebsiteCheck,
} from '@/lib/businessCheck';

const choice = 'flex min-h-12 items-center gap-3 border border-text px-3 py-2 text-left mono-label text-xs text-text transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-action-text';
const action = buttonInk + ' disabled:opacity-60';
const field = 'min-h-12 w-full min-w-0 border-2 border-text bg-surface px-4 py-2 text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action-text';

export default function BusinessCheck() {
  const [mode, setMode] = useState<'new' | 'existing' | null>(null);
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

  return (
    <section id="business-check" className="section scroll-mt-24" aria-labelledby="business-check-title">
      <div className="site-wrap grid items-start gap-8 max-md:gap-5 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="min-w-0">
          <p className="pill-label">Business check</p>
          <h2 id="business-check-title" className="mt-4 max-w-[13ch] heading-2 text-balance max-md:mt-2.5 max-md:max-w-none">
            Find what to <span className="italic shadow-[inset_0_-0.28em_0_#FFF6B8]">improve.</span>
          </h2>
          <p className="mt-4 max-w-[36ch] body-3 text-muted max-md:mt-2.5">See what a website could do for your business, or check the one you already have.</p>
          <p className="hand mt-5 text-title leading-snug max-md:mt-2.5 text-[#C9481A]">start with what you have ↘</p>
        </div>

        <TapedCard className="min-w-0 p-5 pt-8 sm:p-7 sm:pt-9">
          <fieldset>
            <legend className="font-display text-2xl font-bold text-text">Do you have a website?</legend>
            <div className="mt-4 grid gap-2.5">
              <button type="button" className={choice + (mode === 'new' ? ' bg-yellow' : ' bg-surface hover:bg-sand')} aria-pressed={mode === 'new'} onClick={() => choose('new')}>
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center bg-yellow mono-label text-xs text-text">01</span>
                <span>No, show me what a website could do</span>
              </button>
              <button type="button" className={choice + (mode === 'existing' ? ' bg-sky' : ' bg-surface hover:bg-sand')} aria-pressed={mode === 'existing'} onClick={() => choose('existing')}>
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center bg-sky mono-label text-xs text-text">02</span>
                <span>Yes, check my website</span>
              </button>
            </div>
          </fieldset>

          {mode === 'new' && (
            <div className="mt-7 grid gap-4">
              <label htmlFor="business-check-type" className="font-semibold">Business type</label>
              <select id="business-check-type" className={field} value={business} onChange={e => setBusiness(e.target.value as keyof typeof businessExamples)}>
                {Object.entries(businessExamples).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}
              </select>
              <label htmlFor="business-check-outcome" className="font-semibold">What do you want more of?</label>
              <select id="business-check-outcome" className={field} value={outcome} onChange={e => setOutcome(e.target.value as typeof outcome)}>
                <option value="">Choose a goal (optional)</option>
                {Object.entries(businessOutcomes).map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}
              </select>
              <div aria-live="polite" className="border-2 border-text p-4">
                <span className="tag-box">Your starter plan</span>
                <p className="mt-2 body-3">{type.copy}</p>
                {target && <p className="mt-2 body-3"><strong>{target.label}:</strong> {target.next}</p>}
              </div>
            </div>
          )}

          {mode === 'existing' && (
            <div className="mt-7 grid gap-4">
              <form className="grid gap-3" onSubmit={run} aria-busy={loading}>
                <label htmlFor="business-check-domain" className="font-semibold">Your website</label>
                <p id="business-check-hint" className="body-6 text-muted">We send the public homepage address to Google PageSpeed Insights to run the check.</p>
                <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
                  <input id="business-check-domain" type="text" required maxLength={250} placeholder="example.com" className={field} inputMode="url" autoComplete="url" aria-describedby="business-check-hint" value={domain} onChange={e => { setDomain(e.target.value); setReport(null); setError(''); }} disabled={loading} />
                  <button type="submit" className={action} disabled={loading}><ButtonArrow />{loading ? 'Checking your homepage…' : 'Run website check'}</button>
                </div>
              </form>
              <button type="button" className="min-h-11 justify-self-start text-left font-semibold underline underline-offset-4" disabled={loading} onClick={() => { setError(''); setReport(sampleWebsiteCheck); }}>See a sample result</button>
              {error && <p role="alert" className="body-3 text-text">{error}</p>}
              {report && (
                <div aria-live="polite" className="min-w-0 border-2 border-text p-4">
                  <p className="tag-box">{report.sample ? 'Sample result' : 'Homepage results'}</p>
                  <p className="mt-2 break-words font-semibold">{report.host}{report.mobileScore !== null ? ' · Mobile performance ' + report.mobileScore + '/100' : ''}</p>
                  {report.findings.length > 0 ? (
                    <ol className="mt-3 grid gap-3">
                      {report.findings.map(f => <li key={f.label} className="rule-dash pt-3"><p className="font-semibold">{f.area}: {f.label}</p><p className="mt-1 body-6 text-muted">{f.detail}</p></li>)}
                    </ol>
                  ) : <p className="mt-3 body-6 text-muted">No issues flagged in these basic checks. This does not measure rankings, sales or whether your forms work end to end.</p>}
                </div>
              )}
            </div>
          )}

          {mode && (
            <div className="mt-7 grid gap-4">
              <fieldset>
                <legend className="font-semibold">Want advice on anything else? (Optional)</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {Object.entries(businessGoals).map(([key, item]) => (
                    <button key={key} type="button" className={buttonOutline + (key === goal ? ' !bg-yellow' : '')} aria-pressed={key === goal} onClick={() => setGoal(goal === key ? null : key as BusinessGoal)}>{item.label}</button>
                  ))}
                </div>
              </fieldset>
              <div aria-live="polite">{next && <p className="body-3 text-muted"><strong className="text-text">Start here:</strong> {next.next}</p>}</div>
              <ButtonLink href={'/contact?' + contact.toString()} className="justify-self-start">Send me a fix plan</ButtonLink>
            </div>
          )}
        </TapedCard>
      </div>
    </section>
  );
}
