import Image from 'next/image';
import Link from 'next/link';

import portrait from '@/assets/img/hero/ab-hero-1.webp';
import avatar from '@/assets/img/hero/rahul-avatar.webp';
import Breadcrumbs, { type Crumb } from '@/components/blocks/Breadcrumbs';
import LineIcon from '@/components/blocks/LineIcon';
import { EnquiryTicker, RoleMorph } from '@/components/home/HeroMotion';
import { BrandSymbol } from '@/components/site/BrandSymbol';
import { Wordmark } from '@/components/site/Wordmark';

const facts = ['7-day launch', 'Fixed price'];
const stackMarquee: { name: string; icon: 'google' | 'ads' | 'whatsapp' | 'page' | 'refresh' | 'chart' }[] = [
  { name: 'Google', icon: 'google' },
  { name: 'Meta Ads', icon: 'ads' },
  { name: 'WhatsApp', icon: 'whatsapp' },
  { name: 'Next.js', icon: 'page' },
  { name: 'Cloudflare', icon: 'refresh' },
  { name: 'Analytics', icon: 'chart' },
];

type FeaturedLink = { title: string; href: string; label: string };

/**
 * Hero bento matching aashuu.me on both mobile (390px) and laptop (1366px):
 * calm dark monochrome surfaces, dashed capsules, parentheses bio, iconized
 * stack marquee, and single-row bottom action bar.
 */
export default function HomeHero({
  heading,
  intro,
  source,
  crumbs,
  pricesHref,
  featured,
  india = false,
  whatsappHref,
}: {
  heading: string;
  intro: string;
  source: string;
  crumbs?: Crumb[];
  pricesHref: string;
  featured?: FeaturedLink[];
  india?: boolean;
  whatsappHref: string;
}) {
  const cut = heading.lastIndexOf(' ');
  const secondaryText = pricesHref.startsWith('#') ? 'See prices' : 'See work';

  return (
    <section
      aria-labelledby="home-title"
      className="site-wrap pb-8 pt-3 lg:flex lg:min-h-[calc(100svh-64px)] lg:flex-col lg:justify-center lg:py-8"
    >
      {crumbs && <div className="mb-3 flex justify-center"><Breadcrumbs crumbs={crumbs} /></div>}

      <div className="mb-3.5 flex justify-center lg:mb-5">
        <Link
          href={`/contact?source=${source}`}
          className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/15 bg-surface px-3.5 py-1 text-[11px] text-muted transition-colors hover:border-white/35 hover:text-text sm:px-4 sm:py-1.5 sm:text-xs"
        >
          <span>Hyderabad, India · Fixed-price websites, SEO &amp; ads</span>
          <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="grid gap-3.5 lg:grid-cols-[minmax(0,1.06fr)_minmax(0,1fr)] lg:gap-4">
        {/* Left column: Monochrome portrait beside bio + stealth 2C Labs style card */}
        <div className="bento-surface flex min-w-0 flex-col justify-between rounded-[26px] border border-white/[0.08] bg-surface p-4 shadow-card sm:p-6">
          <div className="flex items-start gap-4">
            <Image
              src={portrait}
              alt="Rahul Reddy, founder of ReddyStack"
              priority
              sizes="(max-width: 639px) 104px, 116px"
              className="size-[104px] flex-none rounded-[18px] border border-white/12 object-cover object-[50%_20%] grayscale contrast-125 sm:size-[116px]"
            />
            <div className="min-w-0 flex-1 pt-0.5">
              <RoleMorph />
              <p className="mt-1 text-[21px] font-semibold tracking-[-0.02em] text-text sm:text-[26px]"><Wordmark /> <span aria-hidden="true" className="text-muted">✦</span></p>
              <h1 id="home-title" className="mt-1.5 text-[12.5px] font-normal leading-[1.45] text-white/70 sm:text-[14.5px]">
                {heading.slice(0, cut)} <span className="font-medium text-white whitespace-nowrap">{heading.slice(cut + 1)}</span>
                <span className="mt-0.5 block text-[11.5px] text-white/45 sm:text-[13px]">
                  ( Websites · SEO · Meta Ads · WhatsApp )
                </span>
              </h1>
            </div>
          </div>

          <div className="mt-4 rounded-[18px] border border-white/[0.09] bg-[#17171a] p-4 transition-colors hover:border-white/20 sm:mt-5 sm:p-5">
            <div className="flex items-start gap-3">
              <span aria-hidden="true" className="grid size-11 flex-none place-items-center rounded-xl border border-white/15 bg-[#0f0f11]">
                <BrandSymbol className="size-6" pieceClasses={['fill-white', 'fill-white/55', 'fill-white/85']} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-1.5">
                  <span className="text-sm font-semibold text-text">ReddyStack Studio</span>
                  <span aria-hidden="true" className="text-[11px] text-muted">✦</span>
                  <span className="text-xs text-muted whitespace-nowrap">Agency</span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <Link
                    href={`/contact?source=${source}`}
                    className="inline-flex min-h-7 items-center gap-1.5 rounded-full border border-dashed border-white/25 bg-[#202025] px-3 py-1 text-[11px] font-medium text-text transition-colors hover:border-white/50 hover:bg-[#27272d]"
                  >
                    <span>Free plan</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <Link href="/service" aria-label="Services" className="grid size-7 place-items-center rounded-full border border-white/15 bg-surface text-muted transition-colors hover:border-white/35 hover:text-text">
                    <LineIcon name="page" className="size-3.5" />
                  </Link>
                  <Link href="/works" aria-label="Works" className="grid size-7 place-items-center rounded-full border border-white/15 bg-surface text-muted transition-colors hover:border-white/35 hover:text-text">
                    <LineIcon name="arrowRight" className="size-3.5" />
                  </Link>
                  <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="grid size-7 place-items-center rounded-full border border-white/15 bg-surface text-muted transition-colors hover:border-white/35 hover:text-text">
                    <LineIcon name="whatsapp" className="size-3.5" />
                  </a>
                </div>
              </div>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-white/55 sm:text-[13px]">{intro}</p>

            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-white/[0.07] pt-3">
              <span className="text-[11px] text-muted">Selected:</span>
              {(featured && featured.length > 0 ? featured : [
                { title: 'ReelsXpress', label: 'Demo', href: '/portfolio/reelsxpress' },
                { title: 'Asli & demos', label: 'Own', href: '/works' },
              ]).map((item) => (
                <Link
                  key={item.title + item.label}
                  href={item.href}
                  className="inline-flex items-center gap-1 rounded-full border border-dashed border-white/25 bg-surface px-2.5 py-0.5 text-[11px] transition-colors hover:border-white/50"
                >
                  <span className="shimmer-chip font-medium">{item.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Spotlight card (matching RepoXray compact 2-col card) + 2 script cards */}
        <div className="grid min-w-0 gap-3.5 lg:gap-4">
          <div className="bento-surface flex min-w-0 flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.08] bg-surface p-3.5 shadow-card sm:p-5">
            <div className="grid grid-cols-[104px_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[136px_minmax(0,1fr)] sm:gap-5">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="grid size-12 flex-none place-items-center rounded-xl border border-white/15 bg-surface-2 text-text">
                    <LineIcon name="bell" className="size-5" />
                  </span>
                  <div className="grid gap-1">
                    <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="WhatsApp updates" className="grid size-5.5 place-items-center rounded-full border border-white/15 bg-surface-2 text-muted hover:text-text">
                      <LineIcon name="whatsapp" className="size-2.5" />
                    </a>
                    <Link href="/process" aria-label="How it works" className="grid size-5.5 place-items-center rounded-full border border-white/15 bg-surface-2 text-muted hover:text-text">
                      <LineIcon name="arrowRight" className="size-2.5" />
                    </Link>
                  </div>
                </div>
                <p className="mt-2 text-[13px] font-bold text-text sm:text-sm">Enquiry Stack</p>
                <Link
                  href={pricesHref}
                  className="mt-1.5 inline-flex min-h-7 w-full items-center justify-center gap-1 rounded-full border border-dashed border-white/25 bg-[#1b1b1f] px-2 text-[11px] font-medium text-text transition-colors hover:border-white/50"
                >
                  {secondaryText} ↗
                </Link>
              </div>

              <div className="min-w-0 border-l border-white/[0.08] pl-3 sm:pl-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold leading-snug text-text sm:text-sm">
                      Every enquiry lands on your phone.
                    </p>
                    {india && (
                      <p className="mt-0.5 text-[10px] leading-snug text-muted">
                        PIN code &amp; job sent to WhatsApp.
                      </p>
                    )}
                  </div>
                  <EnquiryTicker />
                </div>

                <ul aria-label="How we work" className="mt-2 flex items-center justify-center gap-x-2 border-t border-white/[0.06] pt-1.5 text-[9.5px] text-white/55 sm:text-[10px]">
                  {facts.map((fact) => (
                    <li key={fact} className="whitespace-nowrap">· {fact}</li>
                  ))}
                </ul>

                <div aria-hidden="true" className="marq-wrap marq-mask mt-2 overflow-hidden">
                  <div className="marq flex items-center gap-4 text-[11px] font-medium text-white/75">
                    {stackMarquee.map((item) => (
                      <span key={item.name} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <LineIcon name={item.icon} className="size-3 text-white/70" />
                        <span>{item.name}</span>
                      </span>
                    ))}
                    <span data-copy="" className="contents">
                      {stackMarquee.map((item) => (
                        <span key={`${item.name}-copy`} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <LineIcon name={item.icon} className="size-3 text-white/70" />
                          <span>{item.name}</span>
                        </span>
                      ))}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <p className="mt-2 text-center text-[10px] text-muted/70">
              Spotlight · Included free
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-3.5 lg:gap-4">
            <Link
              href="/about"
              className="bento-surface lift group relative flex min-h-[138px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.08] bg-surface p-4 shadow-card transition-colors hover:border-white/25 sm:min-h-[164px] sm:p-6"
            >
              <svg aria-hidden="true" viewBox="0 0 120 80" className="pointer-events-none absolute right-2 top-2 w-24 text-white/[0.045]" fill="none" stroke="currentColor" strokeWidth="1.2">
                <circle cx="88" cy="24" r="20" strokeDasharray="3 3" />
                <path d="M22 60 Q58 20 88 24 T114 48" />
              </svg>
              <p aria-hidden="true" className="pt-1 text-center [font-family:var(--font-fraunces),Georgia,serif] text-2xl italic tracking-tight text-white/90 sm:pt-2 sm:text-4xl">My Story</p>
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="mono-label text-[10px] tracking-[0.1em] text-muted">Founder</p>
                  <p className="mt-0.5 text-sm font-bold text-text sm:mt-1 sm:text-lg">About Rahul</p>
                </div>
                <span aria-hidden="true" className="arrow-wake grid size-8 flex-none place-items-center rounded-full border border-white/15 bg-surface-2 text-xs text-text group-hover:bg-action group-hover:text-action-ink sm:size-9">→</span>
              </div>
            </Link>

            <Link
              href="/works"
              className="bento-surface lift group relative flex min-h-[138px] flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.08] bg-surface p-4 shadow-card transition-colors hover:border-white/25 sm:min-h-[164px] sm:p-6"
            >
              <svg aria-hidden="true" viewBox="0 0 120 80" className="pointer-events-none absolute right-2 top-2 w-24 text-white/[0.045]" fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="64" y="10" width="38" height="28" rx="4" />
                <rect x="74" y="20" width="38" height="28" rx="4" strokeDasharray="3 3" />
              </svg>
              <p aria-hidden="true" className="pt-1 text-center [font-family:var(--font-fraunces),Georgia,serif] text-2xl italic tracking-tight text-white/90 sm:pt-2 sm:text-4xl">My Work</p>
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="mono-label text-[10px] tracking-[0.1em] text-muted">Creations</p>
                  <p className="mt-0.5 text-sm font-bold text-text sm:mt-1 sm:text-lg">The Craft</p>
                </div>
                <span aria-hidden="true" className="arrow-wake grid size-8 flex-none place-items-center rounded-full border border-white/15 bg-surface-2 text-xs text-text group-hover:bg-action group-hover:text-action-ink sm:size-9">→</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Full-width 7-pill action bar with icons matching aashuu.me */}
      <div className="mt-4 grid grid-cols-3 gap-2.5 lg:mt-5 lg:flex lg:items-center lg:gap-2.5">
        <Link href="/service" className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-3 text-xs font-medium text-muted transition-colors hover:border-white/30 hover:text-text lg:min-h-12 lg:flex-1">
          <LineIcon name="page" className="size-3.5" /> Services
        </Link>
        <Link href="/pricing" className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-3 text-xs font-medium text-muted transition-colors hover:border-white/30 hover:text-text lg:min-h-12 lg:flex-1">
          <LineIcon name="chart" className="size-3.5" /> Pricing
        </Link>
        <Link href="/calculator" className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-3 text-xs font-medium text-muted transition-colors hover:border-white/30 hover:text-text lg:min-h-12 lg:flex-1">
          <LineIcon name="form" className="size-3.5" /> Calculator
        </Link>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="col-span-3 flex min-h-12 items-center justify-between gap-4 rounded-full border border-dashed border-white/25 bg-surface px-3.5 py-2 text-xs transition-colors hover:border-white/50 lg:flex-none"
        >
          <span className="flex items-center gap-2.5 whitespace-nowrap">
            <Image src={avatar} alt="" sizes="32px" className="size-8 flex-none rounded-full border border-white/15 object-cover grayscale" />
            <span className="text-left leading-tight">
              <span className="block font-semibold text-text">Rahul Reddy ✦</span>
              <span className="block text-[11px] text-muted">@reddystack</span>
            </span>
          </span>
          <span className="inline-flex flex-none items-center gap-1 whitespace-nowrap rounded-full bg-surface-2 px-3 py-1.5 font-medium text-text">
            WhatsApp <span aria-hidden="true">↗</span>
          </span>
        </a>

        <Link href="/works" className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-3 text-xs font-medium text-muted transition-colors hover:border-white/30 hover:text-text lg:min-h-12 lg:flex-1">
          <LineIcon name="image" className="size-3.5" /> Works
        </Link>
        <Link href="/process" className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-3 text-xs font-medium text-muted transition-colors hover:border-white/30 hover:text-text lg:min-h-12 lg:flex-1">
          <LineIcon name="refresh" className="size-3.5" /> Process
        </Link>
        <Link href="/faq" className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-3 text-xs font-medium text-muted transition-colors hover:border-white/30 hover:text-text lg:min-h-12 lg:flex-1">
          <LineIcon name="message" className="size-3.5" /> FAQ
        </Link>
      </div>
    </section>
  );
}
