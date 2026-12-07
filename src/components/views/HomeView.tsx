import Image from 'next/image';
import Link from 'next/link';

import portrait from '@/assets/img/hero/ab-hero-1.webp';
import { clientResults, defaultFaqs, globalFaqs, hero, homeServices, howSteps, indiaHero } from '@/content/plainOffer';
import { marketHref, publishedHubs } from '@/data/MarketConfig';
import type { AppSettings, Bundle, Faq, Service, Work } from '@/types/database';
import type { WorkGroups } from '@/lib/works';
import { formatInr } from '@/lib/money';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import FaqBlock from '@/components/blocks/Faq';
import LineIcon from '@/components/blocks/LineIcon';
import BillBuilder, { type BillItem } from '@/components/home/BillBuilder';
import HomeHero from '@/components/home/HomeHero';
import BusinessCheck from '@/components/home/BusinessCheck';
import AudienceDeck from '@/components/home/AudienceDeck';
import OfferSection from '@/components/offer/OfferSection';
import WorkPicture, { hasWorkImage } from '@/components/work/WorkPicture';
import HomeEnquiryForm from './HomeEnquiryForm';

type Props = {
  bundle: Bundle | null;
  services: Service[];
  works: WorkGroups;
  faqs: Faq[];
  settings: AppSettings;
  /** "global" is "/" (no single-country prices); "india" is "/in" (rupee prices). */
  variant: 'global' | 'india';
};

/** Fill and the text colour that passes 4.5:1 on it (design B: ink on yellow, green and pink; white on blue). */
const fills = {
  yellow: ['#F2C230', '#141414'],
  blue: ['#2D5BE3', '#FFFFFF'],
  pink: ['#F2508F', '#141414'],
  green: ['#1FA76A', '#141414'],
  orange: ['#F06A3A', '#141414'],
  white: ['#FFFFFF', '#141414'],
} as const;
type Fill = keyof typeof fills;

const serviceLook: Record<(typeof homeServices)[number]['key'], { fill: Fill; tilt: string }> = {
  website: { fill: 'yellow', tilt: '-1.5deg' },
  ads: { fill: 'blue', tilt: '1deg' },
  seo: { fill: 'pink', tilt: '-1deg' },
  automation: { fill: 'green', tilt: '1.5deg' },
};

const promiseStrip = ['fixed price before we start', 'your domain, your accounts', 'weekly plain report', 'one person to message', 'landing page live in 7 days'];

const sources: { label: string; fill: Fill }[] = [
  { label: 'Website form', fill: 'yellow' },
  { label: 'Google call', fill: 'blue' },
  { label: 'Instagram ad', fill: 'pink' },
  { label: 'WhatsApp chat', fill: 'green' },
];

const pings: { letter: string; fill: Fill; src: string; time: string; msg: string }[] = [
  { letter: 'F', fill: 'yellow', src: 'Form, website', time: '2m', msg: 'Need a quote for 3 rooms.' },
  { letter: 'G', fill: 'blue', src: 'Call, Google', time: '14m', msg: 'Missed call. Tap to call back.' },
  { letter: 'I', fill: 'pink', src: 'Instagram, your ad', time: '1h', msg: 'Is this offer still on?' },
  { letter: 'W', fill: 'green', src: 'WhatsApp', time: '2h', msg: 'Can I book for Saturday?' },
];

const groups: { tag: string; name: string; fill: Fill; tape: string; tilt: string; icon: string; line: string; items: { name: string; href?: string }[]; foot: string }[] = [
  {
    tag: 'Local businesses', name: 'Shops, clinics and services', fill: 'yellow', tape: 'tape-blue', tilt: '-1.2deg',
    icon: 'M4 9l1-5h14l1 5 M4 9h16v11H4z M9 20v-6h6v6', line: 'People nearby search, call and walk in.',
    items: [{ name: 'Dentists', href: '/industries/dentists' }, { name: 'Contractors', href: '/industries/contractors' }, { name: 'Clinics' }, { name: 'Salons' }, { name: 'Restaurants' }, { name: 'Gyms' }, { name: 'Real estate' }, { name: 'Coaching centres' }],
    foot: 'Goal: calls, bookings, visits',
  },
  {
    tag: 'Brands and startups', name: 'Products and online stores', fill: 'blue', tape: '', tilt: '1deg',
    icon: 'M6 2l-2 5v13h16V7l-2-5z M4 7h16 M16 11a4 4 0 0 1-8 0', line: 'Launch, sell online and grow with ads.',
    items: [{ name: 'D2C brands' }, { name: 'Online stores' }, { name: 'SaaS' }, { name: 'App launches' }, { name: 'Manufacturers' }, { name: 'Exporters' }, { name: 'Events' }],
    foot: 'Goal: sales, sign ups, leads',
  },
  {
    tag: 'Personal brands', name: 'Portfolios and professionals', fill: 'pink', tape: 'tape-green', tilt: '-0.6deg',
    icon: 'M12 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8z M4 21c1-4 4-6 8-6s7 2 8 6', line: 'Look credible and get hired.',
    items: [{ name: 'Portfolios' }, { name: 'Consultants' }, { name: 'Doctors' }, { name: 'Lawyers' }, { name: 'CAs' }, { name: 'Architects' }, { name: 'Photographers' }, { name: 'Creators' }],
    foot: 'Goal: trust, enquiries, clients',
  },
];

const row1 = ['Hospitals', 'Pharmacies', 'Cafes', 'Bakeries', 'Boutiques', 'Jewellers', 'Interior designers', 'Wedding planners', 'Travel agencies', 'Hotels', 'Car dealers', 'Schools', 'Tuition', 'Pet care', 'Spas', 'Yoga studios'];
const row2 = ['Startups', 'NGOs', 'Freelancers', 'Event venues', 'Furniture stores', 'Opticians', 'Physiotherapists', 'Caterers', 'Builders', 'Solar installers', 'Printing shops', 'Logistics', 'Recruiters', 'Insurance agents', 'Driving schools', '+ yours'];
const rowFills: Fill[] = ['yellow', 'green', 'pink', 'blue', 'white', 'orange'];

const promises = [
  { tag: 'Fixed price', tint: '#FBEBB0', ring: '#F2C230', title: 'Price agreed before we start', line: 'You get the price in writing before any work starts. Ad spend is always shown apart.' },
  { tag: '100% yours', tint: '#D6E0FF', ring: '#2D5BE3', title: 'You own everything', line: 'Your domain, website and ad accounts stay in your name.' },
  { tag: '7 days', tint: '#CDEFD9', ring: '#1FA76A', title: 'Landing page live in a week', line: 'Counted from your advance. A business website takes 2 to 3 weeks.' },
];

const notes = [
  { bg: '#FFF1A8', tilt: '-2deg' },
  { bg: '#CDEFD9', tilt: '1.5deg' },
  { bg: '#FBD3E3', tilt: '-1deg' },
];

const projectLooks: { bg: string; fg: string; tab: string }[] = [
  { bg: '#1B1B1B', fg: '#FFFFFF', tab: '0%' },
  { bg: '#F2C230', fg: '#141414', tab: '33%' },
  { bg: '#2D5BE3', fg: '#FFFFFF', tab: '64%' },
  { bg: '#BFE8D2', fg: '#141414', tab: '18%' },
];

const stamps: Record<string, { name: string; cur: string; col: string; tilt: string }> = {
  in: { name: 'India', cur: 'INR', col: '#C9481A', tilt: '-3deg' },
  ae: { name: 'UAE', cur: 'AED', col: '#137A4C', tilt: '2deg' },
  us: { name: 'USA', cur: 'USD', col: '#2D5BE3', tilt: '-1deg' },
  uk: { name: 'UK', cur: 'GBP', col: '#C2306A', tilt: '3deg' },
  ca: { name: 'Canada', cur: 'CAD', col: '#B42318', tilt: '-2deg' },
  sg: { name: 'Singapore', cur: 'SGD', col: '#7B4DF0', tilt: '1deg' },
};

const hostOf = (link: string) => {
  try { return new URL(link).host.replace(/^www\./, ''); } catch { return ''; }
};

/** Boxed section label (design B). */
function Tag({ children }: { children: React.ReactNode }) {
  return <p className="tag-box">{children}</p>;
}

/** One stacking project card: client work and our own projects are labelled apart. */
function ProjectCard({ work, index, featured }: { work: Work; index: number; featured: boolean }) {
  const look = projectLooks[index % projectLooks.length];
  const n = String(index + 1).padStart(2, '0');
  const host = work.link ? hostOf(work.link) : '';
  const client = work.work_type === 'client';
  return (
    <article className={`stack-card sticky mb-16 ${featured ? "max-md:static max-md:mb-7" : "max-md:hidden"}`} style={{ top: `${72 + index * 40}px` }}>
      <p aria-hidden="true" className="angle inline-block whitespace-nowrap py-3 pl-5 pr-16 mono-label text-label" style={{ background: look.bg, color: look.fg, marginLeft: `min(${look.tab}, calc(100% - 200px))` }}>✦ Project {n}</p>
      <div className="flex flex-wrap items-center gap-10 p-[clamp(24px,4vw,52px)] max-md:gap-6 shadow-[0_-12px_30px_rgb(0_0_0/0.18)]" style={{ background: look.bg, color: look.fg }}>
        <div className="min-w-0 flex-[1_1_320px]">
          <div className="flex flex-wrap items-center gap-3.5">
            <span aria-hidden="true" className="font-display text-5xl font-bold leading-none tracking-[-0.02em]">{n}</span>
            {client ? (
              <span className="zig bg-green px-5 py-2 mono-label text-label text-text">Client work</span>
            ) : (
              <span className="border-2 border-dashed border-current px-3.5 py-1.5 mono-label text-label">Our own project</span>
            )}
          </div>
          <h3 className="mt-4 text-inherit font-display text-display font-bold leading-none tracking-[-0.03em]">{work.title}</h3>
          {work.client_name && <p className="mt-2 mono-label text-label opacity-90">{work.client_name}</p>}
          {work.description && <p className="mt-3.5 max-w-[420px] text-base leading-relaxed opacity-90">{work.description}</p>}
          {work.link && (
            <a href={work.link} target="_blank" rel="noreferrer" className="btn mt-6 inline-flex min-h-11 items-center gap-2.5 py-1.5 pl-1.5 pr-4 mono-label text-label" style={{ background: look.fg, color: look.bg }}>
              <span aria-hidden="true" className="btn-ic bg-orange text-text">↗</span>Visit {host || 'the live site'}
            </a>
          )}
        </div>
        {hasWorkImage(work) && (
          <div className="relative min-w-0 flex-[1.25_1_360px]">
            <div className="rotate-[1.5deg] border-[3px] border-text bg-surface shadow-[0_20px_40px_rgb(0_0_0/0.3)]">
              <div className="flex items-center gap-1.5 border-b-[3px] border-text bg-ground px-3 py-2.5">
                {['#F2508F', '#F2C230', '#1FA76A'].map((c) => <span key={c} aria-hidden="true" className="size-2.5 rounded-full border-[1.5px] border-text" style={{ background: c }} />)}
                {host && <span className="ml-2.5 flex-1 truncate border-[1.5px] border-text bg-surface px-2.5 py-1 font-mono text-micro text-text">{host}</span>}
              </div>
              <WorkPicture work={work} />
            </div>
            <span aria-hidden="true" className="tape -top-3 left-6 w-[76px] -rotate-6" />
            <span aria-hidden="true" className="tape tape-blue -top-3 right-6 w-[76px] rotate-[7deg]" />
          </div>
        )}
      </div>
    </article>
  );
}

/** A moving row of business types; the copy is hidden from screen readers and dropped under reduced motion. */
function TypeRow({ names, reverse }: { names: string[]; reverse?: boolean }) {
  const chip = (name: string, i: number, copy?: boolean) => {
    const [bg, fg] = fills[rowFills[i % rowFills.length]];
    return (
      <li key={`${copy ? 'c' : 'o'}-${name}`} data-copy={copy || undefined} aria-hidden={copy || undefined} className="zig flex-none whitespace-nowrap px-7 py-3 text-base font-bold" style={{ background: bg, color: fg }}>
        {name}
      </li>
    );
  };
  return (
    <div className="overflow-hidden py-2">
      <ul className={`marq gap-3 ${reverse ? 'marq-rev' : ''}`}>
        {names.map((n, i) => chip(n, i))}
        {names.map((n, i) => chip(n, i, true))}
      </ul>
    </div>
  );
}

/**
 * Homepage (design B, owner's word 2026-12-06). Two variants share it: "/" for
 * every country (no single-country prices) and "/in" for India (rupee prices
 * and the bill builder). Each records its own path on enquiries. Every price
 * comes from the database; every sample is labelled "Example".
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
  const projects = [...works.client, ...works.portfolio].slice(0, 4);
  const featuredProject = projects.find((work) => work.work_type === 'client' && /reels\s*xpress/i.test(`${work.client_name} ${work.title}`)) ?? projects[0];

  return (
    <>
      <HomeHero heading={copy.heading} intro={copy.intro} source={path} pricesHref={india && billItems.length > 0 ? '#prices' : '/works'} crumbs={india ? [{ name: 'Home', href: '/' }, { name: 'India' }] : undefined} />

      {/* Tape strip of plain promises (decorative; the same facts are written out below). */}
      <div aria-hidden="true" className="-mx-5 mt-2 -rotate-1 bg-[rgb(242_194_48/0.85)] py-3.5 shadow-[0_4px_0_rgb(0_0_0/0.06)]">
        <div className="overflow-hidden">
          {/* Reduced motion: the strip stops, so it wraps and centres instead of being cut off. */}
          <p className="marq whitespace-nowrap mono-label text-sm motion-reduce:whitespace-normal motion-reduce:px-10 motion-reduce:text-center motion-reduce:leading-relaxed">
            {[0, 1].map((k) => <span key={k} data-copy={k ? true : undefined} className="pr-10 motion-reduce:pr-0">{promiseStrip.join(' ✦ ')} ✦</span>)}
          </p>
        </div>
      </div>

      {!india && <BusinessCheck />}

      <section aria-labelledby="about-title" className="section">
        <div className="site-wrap flex flex-wrap items-center justify-center gap-11 max-md:gap-6">
          <figure className="lift rvt relative w-[200px] flex-none -rotate-3 bg-surface p-2.5 pb-3.5 shadow-[0_12px_26px_rgb(0_0_0/0.15)]">
            <span aria-hidden="true" className="tape tape-blue -left-3.5 -top-2.5 w-[62px] -rotate-[35deg]" />
            <Image src={portrait} alt="Rahul Reddy, founder of ReddyStack" sizes="200px" className="aspect-[10/11] w-full object-cover object-[50%_22%]" />
            <figcaption className="hand mt-1.5 text-center">Rahul, the founder</figcaption>
          </figure>
          <div className="max-w-[600px] flex-[1_1_420px] text-center">
            <Tag>what we do</Tag>
            <h2 id="about-title" className="sr-only">About ReddyStack</h2>
            <p className="hand mt-5 text-h3 leading-normal">
              We&apos;re a small studio that gets a little too excited about turning ad clicks into phone calls. We care about fast pages, honest prices, and every enquiry reaching your phone.
            </p>
            <p className="mt-4"><TextLink href="/about">About Rahul</TextLink></p>
          </div>
        </div>
      </section>

      <section id="services" aria-labelledby="services-title" className="section pt-0 lg:pt-0">
        <div className="site-wrap">
          <div className="text-center">
            <Tag>four things we do</Tag>
            <h2 id="services-title" className="mt-4 heading-2 text-balance">Everything that brings you enquiries</h2>
          </div>
          <ul className="mx-auto mt-11 grid max-w-[1080px] gap-7 max-md:mt-7 max-md:gap-4 min-[640px]:grid-cols-2 min-[1100px]:grid-cols-4">
            {homeServices.map((item) => {
              const svc = lowest(item.slugs);
              const look = serviceLook[item.key];
              const [bg, fg] = fills[look.fill];
              const price = item.key === 'automation' ? 'included free' : india && svc ? `${svc.billing_type === 'monthly' ? '' : 'from '}${formatInr(svc.base_price)}${svc.billing_type === 'monthly' ? ' a month' : ''}` : 'fixed quote';
              return (
                <li key={item.key} className="lift rvt" style={{ rotate: look.tilt }}>
                  <Link href={item.href} className="block h-full">
                    <span aria-hidden="true" className="angle inline-block py-2.5 pl-3.5 pr-11 mono-label text-micro" style={{ background: bg, color: fg }}>✦ {item.title}</span>
                    <span className="flex h-[calc(100%-36px)] flex-col bg-surface px-5 pb-5 pt-6 shadow-card max-md:pb-4 max-md:pt-4" style={{ borderTop: `4px solid ${bg}` }}>
                      <span aria-hidden="true" className="grid size-[52px] place-items-center rounded-full border-2 border-text" style={{ background: bg, color: fg }}>
                        <LineIcon name={item.icon} className="size-6" />
                      </span>
                      <h3 className="mt-4 font-display text-3xl font-bold tracking-[-0.02em]">{item.title}</h3>
                      <span className="mt-2 flex-1 text-base leading-relaxed text-muted">{item.line}</span>
                      <span className="rule-dash mt-4 flex items-baseline justify-between gap-2 pt-3.5">
                        <span className="whitespace-nowrap mono-label text-xs">{price}</span>
                        <span aria-hidden="true" className="hand whitespace-nowrap text-lg text-[#C9481A]">see more →</span>
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section aria-labelledby="enquiries-title" className="section pt-0 lg:pt-0">
        <div className="site-wrap flex flex-wrap items-center justify-center gap-16 max-md:gap-7">
          <div className="min-w-0 max-w-[480px] flex-[1_1_380px]">
            <Tag>automation</Tag>
            <h2 id="enquiries-title" className="mt-4 heading-2">Every enquiry lands on your phone</h2>
            <p className="mt-4 max-w-[440px] text-lg leading-relaxed text-muted">{india ? 'Example: A home services business can ask for the customer’s PIN code and the job details up front, then answer by WhatsApp. Larger automations get a fixed quote.' : 'Forms, calls, WhatsApp chats and Instagram messages arrive in one place, and you see which ad or search brought each one. Free with every website; bigger automations get a fixed quote.'}</p>
            <ul className="mt-6 grid max-w-[440px] grid-cols-2 gap-2.5">
              {sources.map((s) => {
                const [bg, fg] = fills[s.fill];
                return <li key={s.label} className="zig px-5 py-2.5 mono-label text-label" style={{ background: bg, color: fg }}>{s.label}</li>;
              })}
            </ul>
          </div>
          <figure className="relative w-[300px] flex-none">
            <figcaption className="hand absolute -left-24 top-10 -rotate-[8deg] text-xl text-[#C9481A] max-[640px]:static max-[640px]:mb-3 max-[640px]:rotate-0">example ↘</figcaption>
            <span aria-hidden="true" className="tape -top-2.5 right-8 w-[78px] rotate-6" />
            <div className="rounded-[46px] bg-text p-[11px] shadow-[0_26px_50px_rgb(0_0_0/0.22)]">
              <div className="relative overflow-hidden rounded-[36px] bg-ground pb-4">
                <div aria-hidden="true" className="relative flex items-center justify-between px-6 pb-1 pt-3.5">
                  <span className="text-sm font-bold">9:41</span>
                  <span className="absolute left-1/2 top-2 -ml-11 h-[26px] w-[88px] rounded-[20px] bg-text" />
                  <span className="h-2.5 w-9 rounded-sm border-[1.5px] border-text" />
                </div>
                <div className="flex items-center justify-between px-[18px] pb-3 pt-4">
                  <div>
                    <p className="text-2xl font-extrabold tracking-[-0.03em]">Enquiries</p>
                    <p className="mt-0.5 font-mono text-micro uppercase text-muted">Today, example</p>
                  </div>
                  <span className="zig bg-yellow px-4 py-1.5 mono-label text-micro">4 new</span>
                </div>
                <ul className="flex flex-col gap-2 px-3">
                  {pings.map((p) => {
                    const [bg, fg] = fills[p.fill];
                    return (
                      <li key={p.letter} className="flex items-start gap-2.5 rounded-2xl border-[1.5px] border-text bg-surface px-3 py-2.5">
                        <span aria-hidden="true" className="grid size-[34px] flex-none place-items-center rounded-full border-[1.5px] border-text font-display text-sm font-bold" style={{ background: bg, color: fg }}>{p.letter}</span>
                        <span className="min-w-0 flex-1">
                          <span className="flex justify-between gap-1.5 font-mono text-micro uppercase"><span className="font-bold">{p.src}</span><span className="text-muted">{p.time}</span></span>
                          <span className="mt-0.5 block text-sm leading-snug">{p.msg}</span>
                        </span>
                      </li>
                    );
                  })}
                  <li className="flex items-center justify-between gap-2.5 rounded-2xl bg-text px-3.5 py-3 text-ground">
                    <span><span className="block font-mono text-micro uppercase text-yellow">Every Monday</span><span className="mt-0.5 block text-sm font-semibold">Plain weekly report</span></span>
                    <span aria-hidden="true" className="flex h-[26px] items-end gap-[3px]">
                      {[['10px', '#F2C230'], ['18px', '#1FA76A'], ['14px', '#F2508F'], ['24px', '#2D5BE3']].map(([h, c]) => <span key={c} className="w-1.5" style={{ height: h, background: c }} />)}
                    </span>
                  </li>
                </ul>
                <div aria-hidden="true" className="mx-auto mt-4 h-[5px] w-[110px] rounded bg-text" />
              </div>
            </div>
          </figure>
        </div>
      </section>

      {india && billItems.length > 0 && (
        <section id="prices" aria-labelledby="prices-title" className="section">
          <div className="site-wrap">
            <div className="mb-12 text-center">
              <p aria-hidden="true" className="hand text-title text-[#C9481A]">tap what you need ↓</p>
              <h2 id="prices-title" className="mt-1.5 heading-2">Build your bill. No surprises.</h2>
            </div>
            <BillBuilder items={billItems} source={path} />
          </div>
        </section>
      )}

      {india && bundle && <OfferSection bundle={bundle} showPromise={false} source={path} dark risks={risks} examples={false} />}

      {projects.length > 0 && (
        <section id="work" aria-labelledby="work-title" className="section">
          <div className="site-wrap">
            <div className="mb-11 text-center max-md:mb-7">
              <Tag>selected work</Tag>
              <h2 id="work-title" className="mt-4 heading-2">Real sites. Open them yourself.</h2>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
                <span className="zig bg-green px-5 py-2 mono-label text-label">Client work</span>
                <span className="border-2 border-dashed border-text bg-surface px-3.5 py-1.5 mono-label text-label">Our own projects</span>
                <span aria-hidden="true" className="hand text-xl text-[#C9481A] max-md:hidden motion-reduce:hidden">keep scrolling, they stack ↓</span>
              </div>
            </div>
            {clientResults.length > 0 && (
              <ul className="mb-12 grid gap-4 min-[700px]:grid-cols-3">
                {clientResults.map((r) => (
                  <li key={r.client} className="card-soft p-6">
                    <p className="heading-4 text-action-text">{r.result}</p>
                    <p className="mt-2 body-4">{r.client}</p>
                    <p className="mt-1 body-6 text-muted">{r.detail}</p>
                  </li>
                ))}
              </ul>
            )}
            {projects.map((work, i) => <ProjectCard key={work.id} work={work} index={i} featured={work.id === featuredProject?.id} />)}
            <p className="text-center"><ButtonLink href="/works">See all work</ButtonLink></p>
          </div>
        </section>
      )}

      <section id="who" aria-labelledby="who-title" className="section">
        <div className="site-wrap text-center">
          <Tag>who we build for</Tag>
          <h2 id="who-title" className="mx-auto mt-4 max-w-[820px] heading-2 text-balance">Any business that needs <span className="italic shadow-[inset_0_-0.28em_0_#BFE8D2]">more customers</span></h2>
          <p className="mx-auto mt-4 max-w-[560px] text-lg leading-relaxed text-muted">Shop, clinic, startup or one person brand: if people need to find you, trust you and message you, we build it.</p>
        </div>
        <AudienceDeck cards={groups.map((g) => {
          const [bg, fg] = fills[g.fill];
          return { key: g.tag, name: g.name, tilt: g.tilt, content: (
            <>
                <p aria-hidden="true" className="angle inline-block py-2.5 pl-3.5 pr-12 mono-label text-micro" style={{ background: bg, color: fg }}>✦ {g.tag}</p>
                <div className="relative bg-surface px-5 pb-5 pt-6 shadow-[0_14px_30px_rgb(0_0_0/0.12)]" style={{ borderTop: `4px solid ${bg}` }}>
                  <span aria-hidden="true" className={`tape ${g.tape} -top-3 right-5 w-[68px] rotate-6`} />
                  <div className="flex items-center gap-3.5">
                    <span aria-hidden="true" className="grid size-[50px] flex-none place-items-center rounded-full border-2 border-text" style={{ background: bg, color: fg }}>
                      <svg viewBox="0 0 24 24" className="size-[22px]" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={g.icon} /></svg>
                    </span>
                    <h3 className="font-display text-3xl font-bold leading-tight tracking-[-0.02em]">{g.name}</h3>
                  </div>
                  <p className="hand mt-3.5 text-xl leading-snug text-muted">{g.line}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {g.items.map((it) => (
                      <li key={it.name}>
                        {it.href ? (
                          <Link href={it.href} className="inline-flex min-h-8 items-center rounded-full border-[1.5px] border-text bg-yellow px-2.5 text-sm font-semibold hover:bg-sand">{it.name} <span aria-hidden="true" className="ml-1">↗</span></Link>
                        ) : (
                          <span className="inline-flex min-h-8 items-center rounded-full border-[1.5px] border-text bg-ground px-2.5 text-sm font-semibold">{it.name}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                  <p className="rule-dash mt-4 pt-3 mono-label text-micro">{g.foot}</p>
                </div>
            </>
          ) };
        })} />
        <div className="marq-wrap mt-16 max-md:mt-9" role="region" aria-label="More business types we build for">
          <TypeRow names={row1} />
          <TypeRow names={row2} reverse />
        </div>
        <div className="site-wrap mt-7 flex flex-wrap items-center justify-center gap-3.5">
          <p className="hand text-2xl">don&apos;t see yours? it still fits.</p>
          <ButtonLink href={`/contact?source=${path}`}>Tell us what you sell</ButtonLink>
        </div>

        <div className="site-wrap mt-24 max-w-[860px] max-md:mt-18">
          <div className="rvt relative -rotate-[0.6deg] bg-surface bg-[repeating-linear-gradient(transparent_0_35px,#E3EAF6_35px_36px)] bg-[position:0_18px] px-[clamp(24px,5vw,64px)] pb-10 pt-11 shadow-[0_18px_40px_rgb(0_0_0/0.12)]">
            <span aria-hidden="true" className="tape -top-3 left-11 w-[90px] -rotate-[5deg]" />
            <span aria-hidden="true" className="tape tape-blue -top-3 right-11 w-[90px] rotate-[4deg]" />
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="mono-label text-micro text-muted">Our promises</p>
                <h2 className="mt-2 font-display text-h2 font-bold leading-tight tracking-[-0.025em]">Three things we never change</h2>
              </div>
              <div aria-hidden="true" className="grid size-[92px] flex-none rotate-[10deg] place-items-center rounded-full border-2 border-dashed border-orange text-center text-[#C9481A]">
                <div><p className="mono-label text-micro">signed by</p><p className="my-0.5 font-display text-lg font-bold italic">Rahul</p><p className="mono-label text-micro">founder</p></div>
              </div>
            </div>
            <ul className="mt-7">
              {promises.map((pr) => (
                <li key={pr.title} className="rule-soft flex items-start gap-5 py-5">
                  <svg aria-hidden="true" viewBox="0 0 40 40" className="mt-0.5 size-10 flex-none"><path d="M20 3C9 3 3 10 3 20s7 17 17 17 17-6 17-17S30 4 19 4" fill="none" stroke={pr.ring} strokeWidth="2.5" strokeLinecap="round" /><path d="M12 21l6 6 11-14" fill="none" stroke="#141414" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <div className="min-w-0 flex-1 text-left">
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h3 className="font-display text-title font-bold tracking-[-0.015em]">{pr.title}</h3>
                      <span className="rounded-full px-2 py-0.5 mono-label text-micro" style={{ background: pr.tint }}>{pr.tag}</span>
                    </div>
                    <p className="mt-1.5 text-base leading-relaxed text-muted">{pr.line}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="rule-soft flex flex-wrap items-end justify-between gap-4 pt-5">
              <div>
                <p aria-hidden="true" className="hand origin-left -rotate-3 text-4xl leading-none text-blue">Rahul</p>
                <svg aria-hidden="true" viewBox="0 0 140 10" className="draw mt-0.5 block h-2.5 w-[140px]"><path d="M2 6 Q40 1 70 6 T138 4" fill="none" stroke="#2D5BE3" strokeWidth="2" /></svg>
                <p className="mt-1.5 mono-label text-micro">Rahul Reddy, founder</p>
              </div>
              <Link href={`/contact?source=${path}`} className="hand inline-flex min-h-11 items-center text-xl text-[#C9481A]">hold me to it →</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="steps" aria-labelledby="how-title" className="section pt-0 lg:pt-0">
        <div className="site-wrap">
          <div className="text-center">
            <Tag>how it works</Tag>
            <h2 id="how-title" className="mt-4 heading-2">From first message to first enquiry</h2>
          </div>
          <AudienceDeck variant="steps" cards={howSteps.map((step, i) => ({
            key: step.title, name: step.title, background: notes[i % 3].bg, tilt: notes[i % 3].tilt,
            content: (
              <>
                <span aria-hidden="true" className="tape tape-clear -top-2.5 left-[40%] h-5 w-[60px]" />
                <p aria-hidden="true" className="font-display text-5xl font-bold tracking-[-0.02em]">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="mt-2.5 font-display text-title font-bold tracking-[-0.015em]">{step.title}</h3>
                <p className="hand mt-2.5 text-xl leading-snug">{step.body}</p>
              </>
            ),
          }))} />
        </div>
      </section>

      <FaqBlock items={faqItems} id="home-faq" title="What people ask before they start" whatsappHref={whatsapp} />

      <section id="contact" aria-labelledby="home-enquiry" className="section">
        <div className="site-wrap">
          <div className="text-center">
            <Tag>let&apos;s talk</Tag>
            <p aria-hidden="true" className="hand mt-3.5 text-2xl text-[#C9481A]">so, shall we?</p>
            <h2 id="home-enquiry" className="mx-auto mt-2 max-w-[700px] heading-2 text-balance">Tell us what you sell. Get a plan and a fixed price in one reply.</h2>
          </div>
          <div className="mt-12 flex flex-wrap items-start justify-center gap-12 max-md:mt-8 max-md:gap-8">
            <div className="relative max-w-[560px] flex-[1_1_440px] -rotate-[0.8deg]">
              <p aria-hidden="true" className="angle inline-block bg-orange py-2.5 pl-3.5 pr-12 mono-label text-micro">✦ Free plan request</p>
              <div className="relative bg-surface bg-[repeating-linear-gradient(transparent_0_35px,#E3EAF6_35px_36px)] py-7 pl-[60px] pr-6 shadow-[0_16px_34px_rgb(0_0_0/0.14)] max-[480px]:pl-10">
                <span aria-hidden="true" className="absolute inset-y-0 left-[42px] w-0.5 bg-[#F2A3A3] max-[480px]:left-6" />
                {['18%', '50%', '82%'].map((t) => <span key={t} aria-hidden="true" className="absolute left-3.5 size-3.5 rounded-full bg-[#8B8B8B] shadow-[inset_0_2px_3px_rgb(0_0_0/0.4)] max-[480px]:hidden" style={{ top: t }} />)}
                <div aria-hidden="true" className="absolute -top-6 right-4 grid size-[86px] rotate-12 place-items-center rounded-full border-[3px] border-double border-orange bg-surface text-center text-[#C9481A]">
                  <span><span className="block font-display text-xl font-bold leading-none">FREE</span><span className="mt-1 block mono-label text-micro leading-tight tracking-normal">no obligation</span></span>
                </div>
                <p aria-hidden="true" className="hand text-xl text-[#C9481A]">takes 2 minutes ✓</p>
                <HomeEnquiryForm whatsappNumber={settings.whatsapp_number} sourcePage={path} />
              </div>
            </div>
            <div className="flex-[0_1_340px]">
              <p className="hand text-title">where we work ↓</p>
              <ul className="mt-3.5 grid grid-cols-3 gap-3">
                {publishedHubs().map((hub) => {
                  const st = stamps[hub.code];
                  return (
                    <li key={hub.code} style={{ rotate: st?.tilt }}>
                      <Link href={marketHref(hub.code)} hrefLang={hub.hreflang} className="lift block bg-surface px-1.5 py-3.5 text-center outline-[3px] -outline-offset-[6px] outline-dotted outline-text">
                        <span className="block font-display text-xl font-bold uppercase tracking-[-0.02em]" style={{ color: st?.col }}>{hub.code}</span>
                        <span className="mt-0.5 block text-xs font-bold">{st?.name ?? hub.countryName}</span>
                        <span className="mt-0.5 block font-mono text-micro">{st?.cur}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 font-mono text-label leading-relaxed text-muted">Each country page shows the same four services, priced in its own currency. Somewhere else? <Link href={`/contact?source=${path}`} className="underline underline-offset-2">Ask for a quote</Link>.</p>
              <p className="mt-6 body-5">Prefer to talk? <TextLink href={whatsapp} external>Chat on WhatsApp</TextLink></p>
              <p className="body-5 min-[961px]:hidden"><TextLink href={`tel:+${settings.whatsapp_number}`} className="inline-flex min-h-11 items-center">Call Rahul</TextLink></p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
