import '@/styles/mobile-textures.css';
import Image from 'next/image';
import Link from 'next/link';

import portrait from '@/assets/img/hero/rahul-profile.webp';
import avatar from '@/assets/img/hero/rahul-avatar.webp';
import LineIcon from '@/components/blocks/LineIcon';
import { EnquiryTicker, RoleMorph } from '@/components/home/HeroMotion';
import { BrandSymbol } from '@/components/site/BrandSymbol';
import { Wordmark } from '@/components/site/Wordmark';
import SiteOpening from '@/components/site/SiteOpening';

type FeaturedLink = { title: string; href: string; label: string };

function ScriptTitle({ text }: { text: string }) {
  return (
    <p aria-hidden="true" className="script-title my-auto text-center hand text-5xl text-white/95">
      {Array.from(text, (letter, index) => (
        <span key={index} className="inline-block whitespace-pre" style={{ animationDelay: `${280 + index * 55}ms` }}>{letter}</span>
      ))}
    </p>
  );
}

export default function HomeHero({
  countryName,
  email,
  heading,
  intro,
  source,
  pricesHref,
  startingPrice,
  featured,
  whatsappHref,
}: {
  countryName?: string;
  email?: string;
  heading: string;
  intro: string;
  source: string;
  pricesHref: string;
  startingPrice?: string;
  featured?: FeaturedLink[];
  whatsappHref: string;
}) {
  const local = countryName && source !== '/in';
  const cut = heading.lastIndexOf(' ');
  const secondaryText = pricesHref.startsWith('#') ? 'See prices' : 'See work';

  return (
    <section
      aria-labelledby="home-title"
      className="home-intro site-wrap pb-9 pt-4 lg:pt-6"
    >
      {source === '/' && <SiteOpening current="Studio" />}
      {countryName && <div className="intro-line mb-4 flex flex-wrap items-center justify-center gap-2 text-center lg:mb-5">
        <nav aria-label="Breadcrumb" className="text-xs text-muted"><Link prefetch={false} href="/">Home</Link> / <span aria-current="page">{countryName}</span></nav>
      </div>}

      <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
        {/* Left column: Monochrome portrait beside bio + stealth 2C Labs style card */}
        <div className="profile-card bento-surface flex min-w-0 flex-col justify-between rounded-[26px] border border-white/[0.08] bg-surface p-4 shadow-card min-[375px]:p-5 sm:p-6 xl:p-8">
          <div className="flex items-center gap-3 sm:gap-4">
            <div className="profile-picture relative flex-none">
            <Image
              src={portrait}
              alt="Rahul Reddy, founder of ReddyStack"
              preload
              sizes="(max-width: 639px) 112px, 128px"
              className="size-20 min-[370px]:size-28 flex-none rounded-[18px] border border-white/12 object-cover object-[50%_20%] grayscale contrast-125 sm:size-32"
            />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <RoleMorph />
              <p className="mt-1 text-xl font-semibold tracking-[-0.02em] text-text sm:text-3xl"><Wordmark /> <span aria-hidden="true" className="text-muted">✦</span></p>
              <h1 id="home-title" className="mt-1.5 text-base font-semibold leading-snug tracking-tight text-text sm:text-xl">
                {local ? heading : <>{heading.slice(0, cut)} <span className="font-medium text-white whitespace-nowrap">{heading.slice(cut + 1)}</span></>}
              </h1>
              {startingPrice && <Link prefetch={false} href="#prices" className="mt-1 inline-flex min-h-8 items-center text-xs font-semibold text-white sm:text-sm">Landing pages from {startingPrice} ↘</Link>}
              {/* Global homepage: no single price; each country page has its own prices in local currency. */}
              {!countryName && !startingPrice && <Link prefetch={false} href="#local-pricing" className="mt-1 inline-flex min-h-8 items-center text-xs font-semibold text-white sm:text-sm">Prices for your country, in your currency ↘</Link>}
            </div>
          </div>

          <div className="mt-4 rounded-[18px] border border-white/[0.09] bg-white/[0.035] p-3 transition-colors hover:border-white/20 sm:p-4">
            <div className="flex items-start gap-3">
              <span aria-hidden="true" className="hidden size-12 flex-none sm:grid sm:size-14 place-items-center rounded-xl border border-white/15 bg-[#0f0f11]">
                <BrandSymbol className="size-6" pieceClasses={['fill-white', 'fill-white/55', 'fill-white/85']} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-1.5">
                  <span className="text-sm font-semibold text-text sm:text-base">ReddyStack Studio</span>
                  <span aria-hidden="true" className="text-xs text-muted">✦</span>
                  <span className="hidden text-sm text-muted sm:inline">For businesses</span>
                </div>
                <div className="mt-2 flex flex-wrap items-center gap-1.5">
                  <Link prefetch={false}
                    href={`/contact?source=${source}`}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-action px-4 text-sm font-semibold text-action-ink transition-colors hover:bg-action-hover"
                  >
                    <span>{local ? 'Get a quote' : 'Get a free plan'}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <Link prefetch={false} href={countryName ? '#prices' : '#local-pricing'} className="inline-flex min-h-11 items-center px-2 text-sm font-semibold underline underline-offset-4 hover:text-white">Pricing</Link>
                </div>
              </div>
            </div>

            <p className="mt-3 text-sm leading-snug text-white/70">{intro}</p>

            <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-white/[0.07] pt-3">
              <span className="text-xs font-semibold text-muted">Selected work</span>
              {(featured && featured.length > 0 ? featured : [
                { title: 'ReelsXpress', label: 'Demo', href: '/portfolio/reelsxpress' },
                { title: 'Asli & demos', label: 'Own', href: '/works' },
              ]).map((item) => (
                <Link prefetch={false}
                  key={item.title + item.label}
                  href={item.href}
                  className="inline-flex items-center min-w-0 max-w-full gap-1 rounded-full border border-dashed border-white/25 bg-surface px-2.5 py-1 text-xs transition-colors hover:border-white/50"
                >
                  <span className="shimmer-chip font-medium [overflow-wrap:anywhere]">{item.title}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Spotlight card (matching RepoXray compact 2-col card) + 2 script cards */}
        <div className="grid min-w-0 gap-5 lg:gap-6">
          <div className="bento-surface flex min-w-0 flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.08] bg-surface p-3 shadow-card sm:p-4">
            <div className="flow-grid grid grid-cols-[clamp(88px,31%,108px)_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[108px_minmax(0,1fr)] sm:gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="grid size-10 flex-none sm:size-14 place-items-center rounded-xl border border-white/15 bg-surface-2 text-text">
                    <LineIcon name="bell" className="size-5" />
                  </span>
                  <div className="grid gap-1">
                    <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="WhatsApp updates" className="grid size-6 place-items-center rounded-full border border-white/15 bg-surface-2 text-muted hover:text-text">
                      <LineIcon name="whatsapp" className="size-3" />
                    </a>
                    <Link prefetch={false} href="/process" aria-label="How it works" className="grid size-6 place-items-center rounded-full border border-white/15 bg-surface-2 text-muted hover:text-text">
                      <LineIcon name="arrowRight" className="size-3" />
                    </Link>
                  </div>
                </div>
                <p className="mt-2 text-micro font-bold text-text min-[375px]:text-xs sm:text-sm">Enquiry Stack</p>
                <Link prefetch={false}
                  href={pricesHref}
                  className="mt-1.5 inline-flex min-h-9 w-full items-center justify-center gap-1 rounded-full border border-dashed border-white/25 bg-[#1b1b1f] whitespace-nowrap px-1 text-xs font-medium text-text transition-colors hover:border-white/50"
                >
                  {secondaryText} ↗
                </Link>
              </div>

              <div className="min-w-0 border-l border-white/10 pl-3 sm:pl-5">
                <p className="text-sm font-semibold leading-snug sm:text-base">From a click to your phone</p>
                <EnquiryTicker india={source === '/in'} />
              </div>
            </div>

            <p className="mt-2 border-t border-white/10 pt-1 text-center text-micro text-muted">
              WhatsApp alerts included with every website
            </p>
          </div>

          <div className="grid min-w-0 sm:grid-cols-2 gap-5 lg:gap-6">
            <Link prefetch={false}
              href="/about"
              className="bento-surface lift group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.08] bg-surface p-4 shadow-card transition-colors hover:border-white/25 sm:min-h-48 sm:p-6"
            >
              <svg aria-hidden="true" viewBox="0 0 120 80" className="pointer-events-none absolute right-2 top-2 w-24 text-white/[0.045]" fill="none" stroke="currentColor" strokeWidth="1.2">
                <circle cx="88" cy="24" r="20" strokeDasharray="3 3" />
                <path d="M22 60 Q58 20 88 24 T114 48" />
              </svg>
              <ScriptTitle text="My Story" />
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="mono-label text-micro tracking-[0.1em] text-muted">Founder</p>
                  <p className="mt-0.5 text-lg font-semibold text-text sm:mt-1 sm:text-xl">About Rahul</p>
                </div>
                <span aria-hidden="true" className="arrow-wake grid size-8 flex-none place-items-center rounded-full border border-white/15 bg-surface-2 text-xs text-text group-hover:bg-action group-hover:text-action-ink sm:size-9">→</span>
              </div>
            </Link>

            <Link prefetch={false}
              href="/works"
              className="bento-surface lift group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.08] bg-surface p-4 shadow-card transition-colors hover:border-white/25 sm:min-h-48 sm:p-6"
            >
              <svg aria-hidden="true" viewBox="0 0 120 80" className="pointer-events-none absolute right-2 top-2 w-24 text-white/[0.045]" fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="64" y="10" width="38" height="28" rx="4" />
                <rect x="74" y="20" width="38" height="28" rx="4" strokeDasharray="3 3" />
              </svg>
              <ScriptTitle text="My Work" />
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="mono-label text-micro tracking-[0.1em] text-muted">Creations</p>
                  <p className="mt-0.5 text-lg font-semibold text-text sm:mt-1 sm:text-xl">View projects</p>
                </div>
                <span aria-hidden="true" className="arrow-wake grid size-8 flex-none place-items-center rounded-full border border-white/15 bg-surface-2 text-xs text-text group-hover:bg-action group-hover:text-action-ink sm:size-9">→</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Full-width 7-pill action bar with icons matching aashuu.me */}
      <div className="hero-links mt-5 grid grid-cols-3 gap-2 lg:mt-6 lg:flex lg:items-center lg:gap-2.5">
        <Link prefetch={false} href={local ? "#services" : "/service"} className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-1 text-xs font-semibold text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm lg:min-h-14 lg:flex-1 xl:text-base">
          <LineIcon name="page" className="size-3.5" /> Services
        </Link>
        <Link prefetch={false} href="#local-pricing" className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-1 text-xs font-semibold text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm lg:min-h-14 lg:flex-1 xl:text-base">
          <LineIcon name="chart" className="size-3.5" /> {countryName ? "Markets" : "Pricing"}
        </Link>
        <Link prefetch={false} href={countryName ? "#prices" : "/contact?source=/"} className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-1 text-xs font-semibold text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm lg:min-h-14 lg:flex-1 xl:text-base">
          <LineIcon name="form" className="size-3.5" /> {countryName ? "Estimate" : "Get a quote"}
        </Link>

        <a
          href={email ? `mailto:${email}` : whatsappHref}
          target={email ? undefined : "_blank"}
          rel="noreferrer"
          className="col-span-3 flex min-h-12 items-center justify-between gap-2 rounded-full border border-dashed border-white/25 bg-surface px-3.5 py-2 text-xs sm:text-sm transition-colors hover:border-white/50 lg:flex-none"
        >
          <span className="flex items-center gap-2.5 whitespace-nowrap">
            <Image src={avatar} alt="" sizes="32px" className="size-9 flex-none rounded-full border border-white/15 object-cover grayscale" />
            <span className="text-left leading-tight">
              <span className="block font-semibold text-text">Rahul Reddy ✦</span>
              <span className="block text-xs text-muted">@reddystack</span>
            </span>
          </span>
          <span className="inline-flex flex-none items-center gap-1 whitespace-nowrap rounded-full bg-surface-2 px-3 py-1.5 font-medium text-text">
            {email ? 'Email Rahul' : 'WhatsApp'} <span aria-hidden="true">↗</span>
          </span>
        </a>

        <Link prefetch={false} href="/works" className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-1 text-xs font-semibold text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm lg:min-h-14 lg:flex-1 xl:text-base">
          <LineIcon name="image" className="size-3.5" /> Works
        </Link>
        <Link prefetch={false} href="/process" className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-1 text-xs font-semibold text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm lg:min-h-14 lg:flex-1 xl:text-base">
          <LineIcon name="refresh" className="size-3.5" /> Process
        </Link>
        <Link prefetch={false} href={local ? "#home-faq" : "/faq"} className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-1 text-xs font-semibold text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm lg:min-h-14 lg:flex-1 xl:text-base">
          <LineIcon name="message" className="size-3.5" /> FAQ
        </Link>
      </div>
    </section>
  );
}
