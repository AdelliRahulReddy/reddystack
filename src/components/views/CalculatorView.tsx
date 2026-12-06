'use client';

import { useMemo, useState } from 'react';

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
import { fillAt } from '@/components/blocks/Scrap';
import { Wordmark } from '@/components/site/Wordmark';

type Props = {
  bundles: Bundle[];
  services: Service[];
  options: ServiceOption[];
  settings: AppSettings;
  /** Slug from ?pick=, e.g. "enquiry-sprint" or a service slug, ticked on arrival. */
  initialPick: string;
};

const AD_SPEND_HINT = 'Paid directly to Meta, not to us.';

const toggle = (list: string[], id: string) => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export default function CalculatorView({ bundles, services, options, settings, initialPick }: Props) {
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

  const toggleService = (id: string) => {
    const next = toggle(selectedServices, id);
    setSelectedServices(next);
    if (!next.includes(id)) {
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
            const f = fillAt(services.indexOf(service));
            return (
              <article
                key={service.id}
                id={`pick-${service.slug}`}
                className="scroll-mt-[calc(var(--header-h)+16px)] bg-surface p-6 shadow-card transition-[background-color,border-color] sm:p-8"
                style={{ borderTop: `4px solid ${f.bg}`, background: on ? f.tint : undefined }}
              >
                <button type="button" aria-pressed={on} onClick={() => toggleService(service.id)} className="flex w-full items-start gap-4 text-left">
                  <span
                    aria-hidden="true"
                    className={cn(
                      'grid size-7 flex-none place-items-center border-2 border-text text-sm font-bold leading-none transition-colors',
                      on ? 'bg-yellow text-text' : 'bg-surface text-transparent',
                    )}
                  >
                    ✓
                  </span>
                  <span>
                    <span className="font-display text-[24px] font-bold leading-tight tracking-[-0.02em]">{service.name}</span>
                    <span className="mt-1 block text-muted-foreground">{service.description}</span>
                  </span>
                </button>
                <div className="mt-6">
                  <ServiceCardFacts service={service} />
                </div>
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
          <div className="relative -rotate-1 bg-surface p-6 pt-8 shadow-[0_16px_34px_rgb(0_0_0/0.14)] sm:p-8 sm:pt-9">
            <span aria-hidden="true" className="tape tape-green -top-2.5 left-1/2 -ml-10 w-20" />
            <p className="text-center text-xl"><Wordmark /></p>
            <h2 className="mt-1 text-center mono-label text-[11px] text-muted">Your quote, prices in INR</h2>
            {items.length > 0 && <p className="mt-2 text-sm text-muted-foreground">{items.map((i) => i.name).join(', ')}</p>}
            <dl className="rule-dash mt-5 grid gap-3 pt-5 font-mono text-xs uppercase tracking-[0.04em]">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-muted-foreground">One time</dt>
                <dd className="text-base font-bold">{formatInr(totals.total_one_time)}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-muted-foreground">Monthly</dt>
                <dd className="text-base font-bold">{formatInr(totals.total_monthly)}</dd>
              </div>
            </dl>

            <div className="rule-dash mt-6 pt-6">
              <Label htmlFor="calc-adspend">Monthly ad spend you plan to run (optional)</Label>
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
            </div>

            <CalculatorQuoteForm selection={selection} hasItems={items.length > 0} adSpend={adSpend} whatsappNumber={settings.whatsapp_number} />
          </div>
        </aside>
      </div>
      <CalculatorSummaryBar totals={totals} count={items.length} />
    </section>
  );
}
