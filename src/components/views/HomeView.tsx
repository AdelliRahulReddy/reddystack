import Link from 'next/link';

import { fillPriceText } from '@/lib/priceText';
import { defaultFaqs, globalFaqs, homeServices, howSteps, indiaHero, hero } from '@/content/plainOffer';
import { hubCopy, hubPackages, hubPrices } from '@/content/countryHubs';
import { getMarketPlan, marketHref } from '@/data/MarketConfig';
import type { AppSettings, Bundle, Faq, Service } from '@/types/database';
import type { WorkGroups } from '@/lib/works';
import { formatInr } from '@/lib/money';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import FaqBlock from '@/components/blocks/Faq';
import LineIcon from '@/components/blocks/LineIcon';
import BillBuilder, { type BillItem } from '@/components/home/BillBuilder';
import VisitorWallLink from '@/components/home/VisitorWallLink';
import HomeHero from '@/components/home/HomeHero';
import BusinessCheck from '@/components/home/BusinessCheck';
import AudienceDeck from '@/components/home/AudienceDeck';
import { SlideToWhatsApp } from '@/components/home/HeroMotion';
import OfferSection from '@/components/offer/OfferSection';
import ProjectCard from '@/components/home/ProjectCard';
import LocalPricing from '@/components/home/LocalPricing';
import ServiceArt from '@/components/home/ServiceArt';
import HubLocal from '@/components/country/HubLocal';
import { hubFocus } from '@/content/hubFocus';
import { groups, marqueeRows, promises } from '@/content/homeSections';
import HomeEnquiryForm from './HomeEnquiryForm';

type Props = {
  works: WorkGroups;
  settings: AppSettings;
} & (
  | { variant: 'global' | 'india'; bundle: Bundle | null; services: Service[]; faqs: Faq[] }
  | { variant: 'country'; countryCode: string; services?: Service[] }
);

/** Shared layout for the global homepage and all published country hubs. */
export default function HomeView(props: Props) {
  const { works, settings, variant } = props;
  const { bundle, services, faqs } = props.variant === 'country'
    ? { bundle: null, services: [], faqs: [] } : props;
  const india = variant === 'india';
  const code = props.variant === 'country' ? props.countryCode : india ? 'in' : '';
  const path = code ? marketHref(code) : '/';
  const country = variant === 'country' ? hubCopy[code] : undefined;
  const prices = country ? hubPrices[code] : undefined;
  const currencyPrefix = prices?.landing.split(/\d/)[0];
  const emailFirst = ['us', 'uk', 'ca'].includes(code);
  const copy = india ? indiaHero : hero;
  const inr = services.filter((s) => s.currency === 'INR');
  const bySlug = (slug: string) => inr.find((s) => s.slug === slug);
  const lowest = (slugs: readonly string[]) => inr.filter((s) => slugs.includes(s.slug)).sort((a, b) => a.base_price - b.base_price)[0];
  const whatsapp = buildWhatsAppLink(settings.whatsapp_number, country ? `Hi Rahul, I run a business in ${country.place} and want a quote.` : 'Hi, I want more enquiries for my business.');
  const faqItems = !india
    ? globalFaqs.map((faq) => ({ question: faq.question, answer: faq.answer }))
    : faqs.length > 0
      ? faqs.map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))
      : fillPriceText(defaultFaqs.map((faq) => ({ question: faq.question, answer: faq.answer })), services);
  // Delivery times come from the service records (hubs share the same delivery times as India).
  const shownPromises = fillPriceText(promises.map((p) => ({ ...p })), props.variant === 'country' ? props.services ?? [] : services).filter((p) => p.title);
  const risks = [
    bundle?.guarantee_text,
    `Pay ${settings.advance_percent}% to start. The rest is paid on delivery.`,
    'Your ad account and your website stay in your name.',
    'Sending an enquiry is free and never starts paid work.',
  ].filter(Boolean) as string[];
  const billItems: BillItem[] = prices ? hubPackages.map(p => ({
    id: p.service, name: p.title, monthly: p.monthly, cta: p.cta,
    price: Number(prices[p.key].replace(/[^0-9]/g, '')),
    includes: [p.body, ...p.includes, p.note].filter(Boolean).join('\n'),
  })) : ['seo', 'landing-page-basic', 'website', 'meta-ads']
    .map(bySlug)
    .filter((s): s is Service => !!s)
    .map((s) => ({ id: s.slug, name: s.name, price: s.base_price, includes: s.includes, monthly: s.billing_type === 'monthly' }));
  const landingPage = bySlug('landing-page-basic');
  const indiaPrices = india && ['landing-page-basic', 'website', 'seo', 'meta-ads'].every(bySlug)
    ? { landing: formatInr(bySlug('landing-page-basic')!.base_price), website: formatInr(bySlug('website')!.base_price), seo: formatInr(bySlug('seo')!.base_price), ads: formatInr(bySlug('meta-ads')!.base_price) } : undefined;
  const focus = (prices ?? indiaPrices) && hubFocus(code, (prices ?? indiaPrices)!);
  const projects = [...works.client, ...works.portfolio].slice(0, 3);
  const featuredProject = projects.find((work) => work.work_type === 'client' && /reels\s*xpress/i.test(`${work.client_name} ${work.title}`)) ?? projects[0];
  const portfolioProject = works.portfolio[0];

  const heroFeatured = [
    featuredProject
      ? { title: featuredProject.client_name || featuredProject.title, label: featuredProject.work_type === 'client' ? 'Client work' : 'Demo', href: '#project-' + featuredProject.id }
      : { title: 'ReelsXpress', label: 'Demo', href: '/portfolio/reelsxpress' },
    { title: portfolioProject ? (portfolioProject.client_name || portfolioProject.title) : 'Asli & demos', label: 'Our own projects', href: '/works' },
  ];

  return (
    <>
      <HomeHero
        countryName={code ? getMarketPlan(code)?.countryName : undefined}
        email={emailFirst ? settings.email : undefined}
        heading={country?.h1 ?? copy.heading}
        intro={country?.intro ?? copy.intro}
        source={path}
        startingPrice={prices?.landing ?? (india && landingPage ? formatInr(landingPage.base_price) : undefined)}
        pricesHref={code && billItems.length > 0 ? '#prices' : '/works'}
        featured={heroFeatured}
        whatsappHref={whatsapp}
      />

      {/* Four things we do — 2x2 mobile / 4-col desktop monochrome bento */}
      <section id="services" aria-labelledby="services-title" className="section pt-0">
        <div className="site-wrap">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="pill-label">Services</span>
              <h2 id="services-title" className="mt-3 heading-2">
                Everything that <span className="text-muted">brings enquiries.</span>
              </h2>
            </div>
            <Link href={country ? "#prices" : "/service"} className="text-sm font-medium text-muted hover:text-text">{country ? 'Compare prices' : 'All services'} ↗</Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 min-[1024px]:grid-cols-4">
            {homeServices.map((item) => {
              const svc = lowest(item.slugs);
              const price = item.key === 'automation'
                ? 'Included with websites'
                : prices
                  ? item.key === 'website' ? `From ${prices.landing}` : `${prices[item.key]}/mo`
                : india && svc
                  ? `${svc.billing_type === 'monthly' ? '' : 'From '}${formatInr(svc.base_price)}${svc.billing_type === 'monthly' ? '/mo' : ''}`
                  : variant === 'global' ? 'Priced per country' : 'Fixed quote';
              return (
                <li key={item.key}>
                  <Link
                    href={country ? "#prices" : variant === "global" && item.href === "/pricing" ? "#local-pricing" : item.href}
                    className="bento-surface lift group flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-surface p-3 shadow-card transition-colors hover:border-white/25 min-[380px]:p-4 sm:p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border border-white/12 bg-surface-2 text-text">
                          <LineIcon name={item.icon} className="size-4" />
                        </span>
                        <span aria-hidden="true" className="arrow-wake grid size-8 place-items-center rounded-full border border-white/12 text-xs text-muted group-hover:bg-action group-hover:text-action-ink">↗</span>
                      </div>
                      <ServiceArt service={item.key} />
                      <h3 className="mt-4 text-base min-[380px]:text-lg font-bold tracking-[-0.015em] text-text sm:text-xl">{item.title}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">{item.line}</p>
                    </div>
                    <p className="mt-4 border-t border-white/[0.08] pt-3 mono-label text-micro text-text">{price}</p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Dual-row opposite dashed-tag marquee (aashuu.me below-the-fold kinetic strip) */}
      <div aria-hidden="true" className="site-wrap -mt-2 mb-6">
        <div className="rounded-2xl border border-white/[0.07] bg-surface py-3.5 shadow-card">
          <div className="grid gap-2.5 overflow-hidden">
            {marqueeRows.map((row, r) => (
              <div key={r} className="marq-wrap marq-mask-wide overflow-hidden">
                <div className={`marq gap-2.5 ${r === 1 ? 'marq-rev' : ''}`}>
                  {row.map((tag) => (
                    <span key={tag} className="whitespace-nowrap rounded-full border border-dashed border-white/15 bg-[#18181c] px-3.5 py-1 font-mono text-[11px] text-muted transition-colors hover:border-white/35 hover:text-text">
                      {tag}
                    </span>
                  ))}
                  <span aria-hidden="true" data-copy="" className="contents">
                    {row.map((tag) => (
                      <span key={`${tag}-c`} className="whitespace-nowrap rounded-full border border-dashed border-white/15 bg-[#18181c] px-3.5 py-1 font-mono text-[11px] text-muted">
                        {tag}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {variant === 'global' && (
        <LocalPricing />
      )}

      {/* Dual Showcase Bento: Business Audit + Selected Craft (aashuu.me 2-column bento rhythm) */}
      {variant === 'global' && (
        <section id="work" aria-labelledby="business-check-title" className="section pt-2">
          <div className="site-wrap grid items-start gap-4 lg:grid-cols-2">
            <BusinessCheck embedded compact />
            {featuredProject ? (
              <ProjectCard work={featuredProject} index={0} />
            ) : (
              <div className="bento-surface flex h-full flex-col justify-between rounded-[26px] border border-white/[0.09] bg-surface p-6 shadow-card sm:p-7">
                <div>
                  <span className="pill-label">Our own projects</span>
                  <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-text">Client work &amp; demos</h3>
                  <p className="mt-2 text-sm text-muted">Browse ReelsXpress and our own projects with honest labels.</p>
                </div>
                <Link href="/works" className="mt-6 inline-flex min-h-9 self-start items-center gap-1.5 rounded-full border border-dashed border-white/25 px-4 text-xs font-medium text-text hover:border-white/50">See all work ↗</Link>
              </div>
            )}
          </div>
        </section>
      )}

      {code && billItems.length > 0 && (
        <section id="prices" aria-labelledby="prices-title" className="section">
          <div className="site-wrap">
            <div className="mb-8">
              <span id="hub-prices" className="pill-label">{country ? `Prices in ${country.currencyName}` : 'Calculator'}</span>
              <h2 id="prices-title" className="mt-3 heading-2">Estimate your <span className="text-muted">project cost.</span></h2>
              <p className="mt-3 text-sm text-muted">Select services to update your total. Select again to remove.{country && <> For bookings, dashboards or other work, <Link className="text-text underline underline-offset-4" href={`/contact?source=${path}`}>ask for a custom quote</Link>.</>}</p>
            </div>
            <BillBuilder currencyPrefix={currencyPrefix} whatsappNumber={settings.whatsapp_number} items={billItems} source={path} />
          </div>
        </section>
      )}

      {code && (
        <LocalPricing />
      )}

      {code && <HubLocal code={code} focus={focus} source={path} />}

      {india && bundle && <OfferSection bundle={bundle} showPromise={false} source={path} dark risks={risks} examples={false} />}

      {code && projects.length > 0 && (
        <section id="work" aria-labelledby="work-title" className="section">
          <div className="site-wrap">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="pill-label">Selected work</span>
                <h2 id="work-title" className="mt-3 heading-2">Client sites &amp; <span className="text-muted">our own projects.</span></h2>
              </div>
              <Link href="/works" className="text-sm font-medium text-muted hover:text-text">See all work ↗</Link>
            </div>
            {country && <p className="mb-5 max-w-prose text-sm text-muted">{country.proofIntro}</p>}
            <div className={projects.length > 1 ? "grid gap-4 lg:grid-cols-2" : "grid"}>
              {projects.slice(0, 2).map((work, i) => <ProjectCard key={work.id} work={work} index={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* Who we build for */}
      <section id="who" aria-labelledby="who-title" className="section">
        <div className="site-wrap">
          <span className="pill-label">Who it&apos;s for</span>
          <h2 id="who-title" className="mt-3 heading-2">Built for businesses <span className="text-muted">that need leads.</span></h2>
        </div>
        <AudienceDeck
          cards={groups.map((g) => ({
            key: g.tag,
            name: g.name,
            tilt: '0deg',
            content: (
              <div className="bento-surface rounded-[26px] border border-white/[0.09] bg-surface p-5 shadow-card">
                <div className="flex items-center gap-3">
                  <span aria-hidden="true" className="grid size-10 flex-none place-items-center rounded-full border border-white/12 bg-surface-2 text-text">
                    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={g.icon} /></svg>
                  </span>
                  <div>
                    <p className="mono-label text-micro text-muted">{g.tag}</p>
                    <h3 className="text-lg font-bold text-text">{g.name}</h3>
                  </div>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {g.items.map((it) => (
                    <li key={it.name} className="max-md:[&:nth-child(n+5)]:hidden">
                      {it.href ? (
                        <Link href={it.href} className="inline-flex min-h-8 items-center rounded-full border border-dashed border-white/25 bg-surface-2 px-3 text-xs font-medium text-text hover:border-white/50">
                          {it.name} ↗
                        </Link>
                      ) : (
                        <span className="inline-flex min-h-8 items-center rounded-full border border-white/10 bg-[#18181c] px-3 text-xs text-muted">{it.name}</span>
                      )}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 border-t border-dashed border-white/[0.08] pt-3 mono-label text-micro text-muted">{g.foot}</p>
              </div>
            ),
          }))}
        />

        {/* 2-Column Typographic Bento Pair (aashuu.me hanging star motif): Promises + How it works */}
        <div className="site-wrap mt-6 grid gap-4 md:grid-cols-2">
          <div className="bento-surface relative overflow-hidden rounded-[26px] border border-white/[0.09] bg-surface p-6 shadow-card sm:p-8">
            <svg aria-hidden="true" viewBox="0 0 140 140" className="pointer-events-none absolute -right-4 -top-4 w-32 text-white/[0.04]" fill="none" stroke="currentColor" strokeWidth="1.2">
              <circle cx="70" cy="70" r="52" strokeDasharray="4 4" />
              <circle cx="70" cy="70" r="32" />
              <path d="M70 10V130M10 70H130" />
            </svg>
            <div aria-hidden="true" className="mb-4 flex items-center gap-2 text-muted">
              <span className="h-5 w-px bg-white/20" />
              <span className="text-xs">✦</span>
              <span className="mono-label text-micro">Our promises</span>
            </div>
            <h2 className="text-2xl font-bold tracking-[-0.02em] text-text sm:text-3xl">
              {['One thing', 'Two things', 'Three things'][shownPromises.length - 1]} <span className="text-muted">we never change.</span>
            </h2>
            <ul className="mt-5 divide-y divide-dashed divide-white/[0.09]">
              {shownPromises.map((pr) => (
                <li key={pr.title} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm font-semibold text-text">{pr.title}</p>
                  <p className="mt-0.5 text-xs text-muted">{pr.line}</p>
                </li>
              ))}
            </ul>
            <p className="studio-signature mt-4 text-xl italic text-muted">Rahul Reddy</p>
          </div>

          <div id="steps" className="bento-surface relative overflow-hidden rounded-[26px] border border-white/[0.09] bg-surface p-6 shadow-card sm:p-8">
            <svg aria-hidden="true" viewBox="0 0 140 140" className="pointer-events-none absolute -right-4 -top-4 w-32 text-white/[0.04]" fill="none" stroke="currentColor" strokeWidth="1.2">
              <path d="M24 106 L58 68 L84 82 L120 32" />
              <circle cx="58" cy="68" r="4" />
              <circle cx="84" cy="82" r="4" />
              <circle cx="120" cy="32" r="5" />
            </svg>
            <div aria-hidden="true" className="mb-4 flex items-center gap-2 text-muted">
              <span className="h-5 w-px bg-white/20" />
              <span className="text-xs">✦</span>
              <span className="mono-label text-micro">How it works</span>
            </div>
            <h2 id="how-title" className="text-2xl font-bold tracking-[-0.02em] text-text sm:text-3xl">
              From first chat <span className="text-muted">to first enquiry.</span>
            </h2>
            <ol className="mt-5 divide-y divide-dashed divide-white/[0.09]">
              {howSteps.map((step, i) => (
                <li key={step.title} className="flex gap-3.5 py-3 first:pt-0 last:pb-0">
                  <span aria-hidden="true" className="mono-label text-xs text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h3 className="text-sm font-semibold text-text">{step.title}</h3>
                    <p className="mt-0.5 text-xs text-muted">{emailFirst && i === 0 ? 'Send your brief by email or use the form. Rahul replies with a fixed price.' : step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <FaqBlock items={country?.faqs ?? faqItems.slice(0, 4)} id="home-faq" title={country ? `Questions from businesses in ${country.place}` : "Common questions"} whatsappHref={emailFirst ? undefined : whatsapp} openFirst={false} moreHref="/faq" />

      {/* Bottom Contact Bento Dashboard (aashuu.me sponsor/connect panel rhythm) */}
      <section id="contact" aria-labelledby="home-enquiry" className="section">
        <div className="site-wrap">
          <div className="bento-surface grid grid-cols-1 gap-6 rounded-[28px] border border-white/[0.09] bg-surface p-3 min-[375px]:p-5 shadow-card sm:p-8 lg:grid-cols-2 lg:items-center">
            <div className="flex min-w-0 flex-col justify-between gap-6">
              <div>
                <div aria-hidden="true" className="mb-3 flex items-center gap-2 text-muted">
                  <span className="h-4 w-px bg-white/20" />
                  <span className="text-xs">✦</span>
                  <span className="pill-label">Let&apos;s work together</span>
                </div>
                <h2 id="home-enquiry" className="heading-2">
                  Ready to grow <span className="text-muted">your enquiries?</span>
                </h2>
                <p className="mt-2 max-w-[36ch] text-sm text-muted">
                  {emailFirst ? 'Send Rahul your brief by email or use the form. No phone number needed.' : 'Slide to message Rahul directly on WhatsApp or drop a quick note.'}
                </p>
              </div>

              <div className="grid gap-3">
                {emailFirst ? <a className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 text-sm" href={`mailto:${settings.email}`}>Email Rahul ↗</a> : <SlideToWhatsApp href={whatsapp} />}
                <div className="flex flex-wrap gap-2">
                  <Link href={`/contact?source=${path}`} className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-action px-4 text-xs font-semibold text-action-ink transition-colors hover:bg-action-hover">
                    Free plan <span aria-hidden="true">↗</span>
                  </Link>
                  <a href={`tel:+${settings.whatsapp_number}`} className="inline-flex min-h-10 flex-1 items-center justify-center rounded-full border border-dashed border-white/25 bg-[#18181c] px-4 text-xs font-medium text-text hover:border-white/50">
                    Call Rahul
                  </a>
                </div>
              </div>
            </div>

            <div className="min-w-0 border-t border-white/[0.08] pt-5 sm:rounded-2xl sm:border sm:bg-[#161619] sm:p-6">
              <HomeEnquiryForm emailFirst={emailFirst} whatsappNumber={settings.whatsapp_number} sourcePage={path} />
            </div>
          </div>
        </div>
      </section>

      <aside aria-label="ReddyStack Builders" className="site-wrap flex flex-wrap items-center justify-between gap-4 py-6">
        <div>
          <Link href="/community" prefetch={false} className="inline-flex min-h-11 items-center font-semibold hover:underline">ReddyStack Builders ↗</Link>
          <p className="text-sm text-muted">Learn web design, try free tools and share what you build.</p>
        </div>
        <VisitorWallLink />
      </aside>
    </>
  );
}
