import Link from 'next/link';

import { defaultFaqs, globalFaqs, homeServices, howSteps, indiaHero, hero } from '@/content/plainOffer';
import { marketHref, publishedHubs } from '@/data/MarketConfig';
import type { AppSettings, Bundle, Faq, Service, Work } from '@/types/database';
import type { WorkGroups } from '@/lib/works';
import { formatInr } from '@/lib/money';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import FaqBlock from '@/components/blocks/Faq';
import LineIcon from '@/components/blocks/LineIcon';
import BillBuilder, { type BillItem } from '@/components/home/BillBuilder';
import HomeHero from '@/components/home/HomeHero';
import BusinessCheck from '@/components/home/BusinessCheck';
import AudienceDeck from '@/components/home/AudienceDeck';
import { SlideToWhatsApp } from '@/components/home/HeroMotion';
import OfferSection from '@/components/offer/OfferSection';
import WorkPicture, { hasWorkImage } from '@/components/work/WorkPicture';
import HomeEnquiryForm from './HomeEnquiryForm';

type Props = {
  bundle: Bundle | null;
  services: Service[];
  works: WorkGroups;
  faqs: Faq[];
  settings: AppSettings;
  variant: 'global' | 'india';
};

const groups: { tag: string; name: string; icon: string; items: { name: string; href?: string }[]; foot: string }[] = [
  {
    tag: 'Local businesses', name: 'Shops, clinics & services',
    icon: 'M4 9l1-5h14l1 5 M4 9h16v11H4z M9 20v-6h6v6',
    items: [{ name: 'Dentists', href: '/industries/dentists' }, { name: 'Contractors', href: '/industries/contractors' }, { name: 'Clinics' }, { name: 'Salons' }, { name: 'Restaurants' }, { name: 'Gyms' }],
    foot: 'Calls, bookings & visits',
  },
  {
    tag: 'Brands & startups', name: 'Products & online stores',
    icon: 'M6 2l-2 5v13h16V7l-2-5z M4 7h16 M16 11a4 4 0 0 1-8 0',
    items: [{ name: 'D2C brands' }, { name: 'Online stores' }, { name: 'SaaS' }, { name: 'App launches' }, { name: 'Manufacturers' }, { name: 'Exporters' }],
    foot: 'Sales, sign ups & leads',
  },
  {
    tag: 'Professionals', name: 'Portfolios & solo brands',
    icon: 'M12 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M4 21c1-4 4-6 8-6s7 2 8 6',
    items: [{ name: 'Portfolios' }, { name: 'Consultants' }, { name: 'Doctors' }, { name: 'Lawyers' }, { name: 'Architects' }, { name: 'Creators' }],
    foot: 'Trust, enquiries & clients',
  },
];

const promises = [
  { title: 'Price agreed before we start', line: 'Written fixed quote. Ad spend is always separate.' },
  { title: 'You own everything', line: 'Domain, website, and ad accounts stay in your name.' },
  { title: 'Landing page live in 7 days', line: '7 days from advance; full sites in 2 to 3 weeks.' },
];

const marqueeRows = [
  ['Landing Pages', 'Business Websites', 'Local SEO', 'Meta Ads', 'WhatsApp Leads', 'Schema Markup', 'Fixed Prices', 'Zero Retainer Lock-in'],
  ['Dental Clinics', 'Contractors', 'D2C Brands', 'Consultants', 'Restaurants', 'Gyms & Fitness', 'Manufacturers', 'Solo Founders'],
] as const;

const hostOf = (link: string) => {
  try { return new URL(link).host.replace(/^www\./, ''); } catch { return ''; }
};

function ProjectCard({ work, index }: { work: Work; index: number }) {
  const n = String(index + 1).padStart(2, '0');
  const host = work.link ? hostOf(work.link) : '';
  const client = work.work_type === 'client';
  return (
    <article className="bento-surface flex h-full min-w-0 flex-col justify-between rounded-[26px] border border-white/[0.09] bg-surface p-6 shadow-card sm:p-7">
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="h-4 w-px bg-white/20" />
            <span className="text-xs text-muted">✦</span>
            <span className="pill-label">{client ? 'Client work' : 'Our own projects'}</span>
          </div>
          <span className="mono-label text-micro text-muted">{n}</span>
        </div>

        <h3 className="mt-4 text-2xl font-bold tracking-[-0.02em] text-text sm:text-3xl">{work.title}</h3>
        {work.description && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{work.description}</p>}

        {hasWorkImage(work) && (
          <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-ground">
            <div className="flex items-center gap-1.5 border-b border-white/[0.08] bg-surface-2 px-3 py-2">
              <span aria-hidden="true" className="size-2 rounded-full bg-white/25" />
              <span aria-hidden="true" className="size-2 rounded-full bg-white/25" />
              <span aria-hidden="true" className="size-2 rounded-full bg-white/25" />
              {host && <span className="ml-2 truncate font-mono text-micro text-muted">{host}</span>}
            </div>
            <WorkPicture work={work} />
          </div>
        )}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-dashed border-white/[0.08] pt-4">
        {work.link ? (
          <a
            href={work.link}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-dashed border-white/25 bg-[#18181c] px-3 text-xs font-medium text-text transition-colors hover:border-white/50"
          >
            Visit {host || 'live site'} <span aria-hidden="true">↗</span>
          </a>
        ) : <span className="text-xs text-muted">{work.client_name}</span>}
        <Link href="/works" className="inline-flex items-center gap-1 text-xs font-medium text-muted hover:text-text">
          All projects &amp; our own projects ↗
        </Link>
      </div>
    </article>
  );
}

/**
 * Dark monochrome bento homepage (inspired by aashuu.me) across "/" and "/in".
 * All prices, works, and settings still read live from Cloudflare D1.
 */
export default function HomeView({ bundle, services, works, faqs, settings, variant }: Props) {
  const india = variant === 'india';
  const path = india ? marketHref('in') : '/';
  const copy = india ? indiaHero : hero;
  const inr = services.filter((s) => s.currency === 'INR');
  const bySlug = (slug: string) => inr.find((s) => s.slug === slug);
  const lowest = (slugs: readonly string[]) => inr.filter((s) => slugs.includes(s.slug)).sort((a, b) => a.base_price - b.base_price)[0];
  const whatsapp = buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.');
  const faqItems = !india
    ? globalFaqs.map((faq) => ({ question: faq.question, answer: faq.answer }))
    : faqs.length > 0
      ? faqs.map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }))
      : defaultFaqs.map((faq) => ({ question: faq.question, answer: faq.answer }));
  const risks = [
    bundle?.guarantee_text,
    `Pay ${settings.advance_percent}% to start. The rest is paid on delivery.`,
    'Your ad account and your website stay in your name.',
    'Sending an enquiry is free and never starts paid work.',
  ].filter(Boolean) as string[];
  const billItems: BillItem[] = ['landing-page-basic', 'website', 'seo', 'meta-ads']
    .map(bySlug)
    .filter((s): s is Service => !!s)
    .map((s) => ({ id: s.slug, name: s.name, price: s.base_price, monthly: s.billing_type === 'monthly' }));
  const projects = [...works.client, ...works.portfolio].slice(0, 3);
  const featuredProject = projects.find((work) => work.work_type === 'client' && /reels\s*xpress/i.test(`${work.client_name} ${work.title}`)) ?? projects[0];
  const portfolioProject = works.portfolio[0];

  const heroFeatured = [
    featuredProject
      ? { title: featuredProject.client_name || featuredProject.title, label: featuredProject.work_type === 'client' ? 'Client work' : 'Demo', href: '/works' }
      : { title: 'ReelsXpress', label: 'Demo', href: '/portfolio/reelsxpress' },
    { title: portfolioProject ? (portfolioProject.client_name || portfolioProject.title) : 'Asli & demos', label: 'Our own projects', href: '/works' },
  ];

  return (
    <>
      <HomeHero
        heading={copy.heading}
        intro={copy.intro}
        source={path}
        pricesHref={india && billItems.length > 0 ? '#prices' : '/works'}
        crumbs={india ? [{ name: 'Home', href: '/' }, { name: 'India' }] : undefined}
        featured={heroFeatured}
        india={india}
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
            <Link href="/service" className="text-sm font-medium text-muted hover:text-text">All services ↗</Link>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 min-[1024px]:grid-cols-4">
            {homeServices.map((item) => {
              const svc = lowest(item.slugs);
              const price = item.key === 'automation'
                ? 'Included free'
                : india && svc
                  ? `${svc.billing_type === 'monthly' ? '' : 'From '}${formatInr(svc.base_price)}${svc.billing_type === 'monthly' ? '/mo' : ''}`
                  : 'Fixed quote';
              return (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className="bento-surface lift group flex h-full flex-col justify-between rounded-2xl border border-white/[0.09] bg-surface p-4 shadow-card transition-colors hover:border-white/25 sm:p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span aria-hidden="true" className="grid size-9 place-items-center rounded-full border border-white/12 bg-surface-2 text-text">
                          <LineIcon name={item.icon} className="size-4" />
                        </span>
                        <span aria-hidden="true" className="arrow-wake grid size-8 place-items-center rounded-full border border-white/12 text-xs text-muted group-hover:bg-action group-hover:text-action-ink">↗</span>
                      </div>
                      <h3 className="mt-4 text-lg font-bold tracking-[-0.015em] text-text sm:text-xl">{item.title}</h3>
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
                  <span data-copy="" className="contents">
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

      {/* Dual Showcase Bento: Business Audit + Selected Craft (aashuu.me 2-column bento rhythm) */}
      {!india && (
        <section id="work" aria-labelledby="business-check-title" className="section pt-2">
          <div className="site-wrap grid gap-4 lg:grid-cols-2">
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

      {india && billItems.length > 0 && (
        <section id="prices" aria-labelledby="prices-title" className="section">
          <div className="site-wrap">
            <div className="mb-8">
              <span className="pill-label">Calculator</span>
              <h2 id="prices-title" className="mt-3 heading-2">Build your bill. <span className="text-muted">No surprises.</span></h2>
            </div>
            <BillBuilder items={billItems} source={path} />
          </div>
        </section>
      )}

      {india && bundle && <OfferSection bundle={bundle} showPromise={false} source={path} dark risks={risks} examples={false} />}

      {india && projects.length > 0 && (
        <section id="work" aria-labelledby="work-title" className="section">
          <div className="site-wrap">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="pill-label">Selected work</span>
                <h2 id="work-title" className="mt-3 heading-2">Client sites &amp; <span className="text-muted">our own projects.</span></h2>
              </div>
              <Link href="/works" className="text-sm font-medium text-muted hover:text-text">See all work ↗</Link>
            </div>
            <div className="grid gap-4 lg:grid-cols-2">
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
              Three things <span className="text-muted">we never change.</span>
            </h2>
            <ul className="mt-5 divide-y divide-dashed divide-white/[0.09]">
              {promises.map((pr) => (
                <li key={pr.title} className="py-3 first:pt-0 last:pb-0">
                  <p className="text-sm font-semibold text-text">{pr.title}</p>
                  <p className="mt-0.5 text-xs text-muted">{pr.line}</p>
                </li>
              ))}
            </ul>
            <p className="mt-4 [font-family:var(--font-fraunces),Georgia,serif] text-xl italic text-muted">Rahul Reddy</p>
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
                    <p className="mt-0.5 text-xs text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <FaqBlock items={faqItems.slice(0, 4)} id="home-faq" title="Common questions" whatsappHref={whatsapp} openFirst={false} moreHref="/faq" />

      {/* Bottom Contact Bento Dashboard (aashuu.me sponsor/connect panel rhythm) */}
      <section id="contact" aria-labelledby="home-enquiry" className="section">
        <div className="site-wrap">
          <div className="bento-surface grid gap-6 rounded-[28px] border border-white/[0.09] bg-surface p-6 shadow-card sm:p-8 lg:grid-cols-2 lg:items-center">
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
                  Slide to message Rahul directly on WhatsApp or drop a quick note.
                </p>
              </div>

              <div className="grid gap-3">
                <SlideToWhatsApp href={whatsapp} />
                <div className="flex flex-wrap gap-2">
                  <Link href={`/contact?source=${path}`} className="inline-flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded-full bg-action px-4 text-xs font-semibold text-action-ink transition-colors hover:bg-action-hover">
                    Free plan <span aria-hidden="true">↗</span>
                  </Link>
                  <a href={`tel:+${settings.whatsapp_number}`} className="inline-flex min-h-10 flex-1 items-center justify-center rounded-full border border-dashed border-white/25 bg-[#18181c] px-4 text-xs font-medium text-text hover:border-white/50">
                    Call Rahul
                  </a>
                </div>
              </div>

              <div className="border-t border-dashed border-white/[0.08] pt-4">
                <p className="mono-label text-[10px] text-muted">Local pricing</p>
                <ul className="mt-2.5 flex flex-wrap gap-1.5">
                  {publishedHubs().map((hub) => (
                    <li key={hub.code}>
                      <Link
                        href={marketHref(hub.code)}
                        hrefLang={hub.hreflang}
                        className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/20 bg-[#18181c] px-3 py-1 text-[11px] text-muted transition-colors hover:border-white/45 hover:text-text"
                      >
                        <span className="font-mono font-bold uppercase text-text">{hub.code}</span>
                        <span>{hub.countryName}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-white/[0.08] bg-[#161619] p-5 sm:p-6">
              <HomeEnquiryForm whatsappNumber={settings.whatsapp_number} sourcePage={path} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
