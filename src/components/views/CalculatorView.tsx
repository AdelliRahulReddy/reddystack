'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';

import type { AppSettings, Bundle, Service, ServiceOption } from '@/types/database';
import { formatInr } from '@/lib/money';
import { computeQuoteTotals } from '@/lib/quote';
import { resolveQuoteSelection } from '@/lib/quoteSelection';
import { cn } from '@/lib/utils';
import ServiceCardFacts from '@/components/blocks/ServiceCardFacts';
import CalculatorQuoteForm from '@/components/calculator/CalculatorQuoteForm';
import CalculatorSprintCard from '@/components/calculator/CalculatorSprintCard';
import CalculatorSummaryBar from '@/components/calculator/CalculatorSummaryBar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { buildWhatsAppLink } from '@/lib/whatsapp';


type Props = {
  bundles: Bundle[];
  services: Service[];
  options: ServiceOption[];
  settings: AppSettings;
  /** Slug from ?pick=, e.g. "enquiry-sprint" or a service slug, ticked on arrival. */
  initialPick: string;
};

const AD_SPEND_HINT = 'Paid directly to Meta, not to us.';
const subscribe = () => () => {};

const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export default function CalculatorView({ bundles, services, options, settings, initialPick }: Props) {
  // Keep prices readable before hydration without offering a button that drops the first tap.
  const interactive = useSyncExternalStore(subscribe, () => true, () => false);
  const activeBundles = bundles.filter((b) => b.is_active);
  const [selectedBundles, setSelectedBundles] = useState<string[]>(() => activeBundles.filter((b) => b.slug === initialPick).map((b) => b.id));
  const [selectedServices, setSelectedServices] = useState<string[]>(() => services.filter((s) => s.slug === initialPick).map((s) => s.id));
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [adSpend, setAdSpend] = useState(0);

  const selection = { bundleIds: selectedBundles, serviceIds: selectedServices, optionIds: selectedOptions };
  const { items } = useMemo(
    () => resolveQuoteSelection({ bundleIds: selectedBundles, serviceIds: selectedServices, optionIds: selectedOptions }, { bundles, services, options }),
    [bundles, services, options, selectedBundles, selectedServices, selectedOptions],
  );
  const totals = useMemo(() => computeQuoteTotals(items), [items]);

  const adsId = services.find(service => service.slug === 'meta-ads')?.id;
  const hasAds = adsId && selectedServices.includes(adsId);

  const toggleService = (id: string) => {
    const next = toggle(selectedServices, id);
    setSelectedServices(next);
    if (!next.includes(id)) {
      if (id === adsId) setAdSpend(0);
      const tied = options.filter((o) => o.service_id === id).map((o) => o.id);
      setSelectedOptions((opts) => opts.filter((o) => !tied.includes(o)));
    }
  };

  return (
    <section className="site-wrap pb-12 pt-2 lg:pb-24 max-[960px]:pb-24">
      <div className="grid gap-10 min-[961px]:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="grid content-start gap-4">
          {activeBundles.map((bundle) => (
            <CalculatorSprintCard
              key={bundle.id}
              bundle={bundle}
              on={selectedBundles.includes(bundle.id)}
              onToggle={() => setSelectedBundles((prev) => toggle(prev, bundle.id))}
            />
          ))}
          {services.map((service) => {
            const on = selectedServices.includes(service.id);
            const serviceOptions = options.filter((o) => o.service_id === service.id);
            return (
              <article
                key={service.id}
                id={`pick-${service.slug}`}
                className="bento-surface rounded-3xl border border-white/10 bg-surface scroll-mt-[calc(var(--header-h)+16px)] px-4 sm:px-5"
                style={{ borderColor: on ? '#aaa' : undefined }}
              >
                <button type="button" disabled={!interactive} aria-pressed={on} onClick={() => toggleService(service.id)} className="group flex w-full items-center justify-between gap-3 pt-4 pb-1 text-left disabled:cursor-wait">
                  <span>
                    <span className="block text-base font-semibold sm:text-lg">{service.name}</span>
                    <span className="block text-sm tabular-nums text-muted">{formatInr(service.base_price)} {service.billing_type === 'monthly' ? 'per month' : 'one time'}</span>
                  </span>
                  <span className={cn('shrink-0 rounded-full border border-white/20 px-3 py-2 text-xs font-semibold group-disabled:opacity-60', on && 'bg-white text-black')}>
                    {on ? '✓ Selected' : '+ Add'}
                  </span>
                </button>
                <details className="pb-2 text-sm">
                  <summary className="min-h-11 cursor-pointer py-3 text-muted hover:text-text">Service details</summary>
                  <p className="text-muted">{service.description}</p>
                  <ServiceCardFacts service={service} showPrice={false} />
                </details>
                {serviceOptions.length > 0 && on && (
                  <div className="rule-dash mt-6 grid gap-2 pt-6">
                    {serviceOptions.map((option) => {
                      const optionOn = selectedOptions.includes(option.id);
                      return (
                        <button
                          key={option.id}
                          type="button"
                          aria-pressed={optionOn}
                          onClick={() => setSelectedOptions((prev) => toggle(prev, option.id))}
                          className={cn(
                            'flex min-h-11 items-center justify-between gap-4 border-2 px-4 py-3 text-left text-sm transition-colors',
                            optionOn ? 'border-text bg-surface' : 'border-dashed border-[#c9c4ba] bg-surface/60',
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <span
                              aria-hidden="true"
                              className={cn(
                                'grid size-5 flex-none place-items-center border-2 border-text text-xs font-bold',
                                optionOn ? 'bg-yellow text-text' : 'bg-surface text-transparent',
                              )}
                            >
                              ✓
                            </span>
                            {option.option_name}
                          </span>
                          <span className="mono-label text-xs text-text">+{formatInr(option.extra_price)}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </article>
            );
          })}
        </div>

        <aside id="calc-quote" className="h-fit scroll-mt-[calc(var(--header-h)+16px)] min-[961px]:sticky min-[961px]:top-[calc(var(--header-h)+24px)]">
          <div className="bento-surface rounded-3xl border border-white/10 bg-surface p-4 sm:p-7">
            <h2 className="text-xl font-semibold">Your estimate</h2>
            {items.length === 0 && <p className="mt-3 text-sm text-muted">Choose a service with + Add to see your total here.</p>}
            {items.length > 0 && (
              <>
                <p className="mt-2 text-sm text-muted-foreground">{items.map((i) => i.name).join(', ')}</p>
                <dl aria-live="polite" className="rule-dash mt-5 grid gap-3 pt-5 font-mono text-xs uppercase tracking-[0.04em]">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-muted-foreground">One time</dt>
                    <dd key={totals.total_one_time} className="quote-value text-base font-bold">{formatInr(totals.total_one_time)}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-muted-foreground">Monthly</dt>
                    <dd key={totals.total_monthly} className="quote-value text-base font-bold">{formatInr(totals.total_monthly)}</dd>
                  </div>
                </dl>

                {hasAds && <div className="rule-dash mt-6 pt-6">
                  <Label htmlFor="calc-adspend">Monthly ad budget (optional)</Label>
                  <Input
                    id="calc-adspend"
                    type="number"
                    min={0}
                    step={500}
                    inputMode="numeric"
                    value={adSpend || ''}
                    onChange={(e) => setAdSpend(Number(e.target.value) || 0)}
                  />
                  <p className="pt-2 text-xs text-faint">{AD_SPEND_HINT}</p>
                </div>}

                <a className="mt-4 flex min-h-11 items-center justify-center rounded-full border border-white/20 text-sm"
                  href={buildWhatsAppLink(settings.whatsapp_number, `Please send me a plan for ${items.map(item => item.name).join(', ')}. One time ${formatInr(totals.total_one_time)}, monthly ${formatInr(totals.total_monthly)}. Ad spend separate.`)}
                  target="_blank" rel="noreferrer">Discuss this quote on WhatsApp ↗</a>
                <details className="mt-3">
                  <summary className="cursor-pointer py-3 text-center text-sm text-muted hover:text-text">Save this quote</summary>
                  <CalculatorQuoteForm selection={selection} hasItems adSpend={adSpend} whatsappNumber={settings.whatsapp_number} />
                </details>
              </>
            )}
          </div>
        </aside>
      </div>
      {items.length > 0 && <CalculatorSummaryBar totals={totals} count={items.length} />}
    </section>
  );
}
