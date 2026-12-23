import '@/styles/mobile-textures.css';
import Image from 'next/image';
import Link from 'next/link';

import portrait from '@/assets/img/hero/rahul-profile.webp';
import avatar from '@/assets/img/hero/rahul-avatar.webp';
import LineIcon from '@/components/blocks/LineIcon';
import { EnquiryTicker, RoleMorph } from '@/components/home/HeroMotion';
import { BrandSymbol } from '@/components/site/BrandSymbol';
import SiteOpening from '@/components/site/SiteOpening';

// Native fragments move both the viewport and keyboard focus to the named section.
function HeroLink({ href, ...props }: React.ComponentPropsWithoutRef<'a'> & { href: string }) {
  return href.includes('#') ? <a href={href} {...props} /> : <Link prefetch={false} href={href} {...props} />;
}

type FeaturedLink = { title: string; href: string; label: string };

function ScriptTitle({ text }: { text: string }) {
  return (
    <p aria-hidden="true" className="script-title my-auto text-center hand text-3xl sm:text-5xl text-white/95">
      {text}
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
  seoPrice,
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
  seoPrice?: string;
  featured?: FeaturedLink[];
  whatsappHref: string;
}) {
  const local = countryName && source !== '/in';
  const seoHref = source === '/us' ? '/us/home-services-seo'
    : source === '/ae' ? '/ae/local-seo-dubai'
    : local ? '/service/seo-local-seo' : '/seo-services';
  const cut = heading.lastIndexOf(' ');
  const secondaryText = pricesHref.startsWith('#') ? 'See prices' : 'See work';

  return (
    <section
      aria-labelledby="home-title"
      className="home-intro site-wrap hero-fit pb-9 pt-4 lg:pt-6"
    >
      {source === '/' && <SiteOpening current="Studio" />}
      {countryName && <div className="intro-line mb-4 flex flex-wrap items-center justify-center gap-2 text-center lg:mb-5">
        <nav aria-label="Breadcrumb" className="text-xs text-muted"><HeroLink href="/" className="inline-flex min-h-8 items-center">Home</HeroLink> / <span aria-current="page">{countryName}</span></nav>
      </div>}

      <div className="grid gap-4 lg:flex-1 lg:grid-cols-2 lg:gap-6">
        <div className="profile-card bento-surface flex min-w-0 flex-col justify-between rounded-[26px] border border-white/[0.06] bg-surface p-4 shadow-card min-[375px]:p-5 sm:p-6 xl:p-8">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="profile-picture relative flex-none overflow-hidden rounded-2xl">
            <Image
              src={portrait}
              alt="Rahul Reddy, founder of ReddyStack"
              preload
              sizes="(max-width: 369px) 80px, (max-width: 639px) 96px, 128px"
              className="h-28 w-20 object-cover object-[42%_22%] grayscale contrast-110 min-[370px]:h-32 min-[370px]:w-24 sm:h-40 sm:w-32"
            />
            </div>
            <div className="min-w-0 flex-1 pt-0.5">
              <RoleMorph />
              <HeroLink href="/about/rahul-reddy-adelli" className="inline-flex items-center gap-1.5 py-1 text-sm font-medium text-text sm:text-base">Rahul Reddy <span aria-hidden="true" className="text-sm">✦</span></HeroLink>
              <h1 id="home-title" className="hero-heading text-balance text-text">
                {local ? heading : <>{heading.slice(0, cut)} <span className="sm:whitespace-nowrap">{heading.slice(cut + 1)}</span></>}
              </h1>
              {startingPrice && <HeroLink data-estimate-service="landing-page-basic" href="#prices" className="mt-1.5 inline-flex min-h-8 items-center text-xs font-medium text-white/70 hover:text-white sm:text-sm">Landing pages from {startingPrice} ↘</HeroLink>}
            </div>
          </div>

          <div className="mt-4 rounded-[18px] border border-white/[0.055] bg-white/[0.035] px-3 pt-3 pb-2 sm:p-4">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span aria-hidden="true" className="hidden size-10 flex-none place-items-center rounded-xl border border-white/10 bg-black/25 min-[360px]:grid sm:size-14">
                <BrandSymbol className="size-6 sm:size-8" pieceClasses={['fill-white', 'fill-white/55', 'fill-white/85']} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="mb-1.5 text-sm font-medium tracking-tight text-text sm:text-base">ReddyStack <span className="text-muted">Studio</span></p>
                <div className="flex flex-wrap items-center gap-x-3">
                  <HeroLink
                    href={`/contact?source=${source}`}
                    className="hero-cta inline-flex min-h-11 items-center gap-1.5 rounded-full bg-action px-4 text-sm font-semibold text-action-ink hover:bg-action-hover sm:px-5"
                  >
                    Get a quote <span aria-hidden="true">↗</span>
                  </HeroLink>
                  <HeroLink href={countryName ? '#prices' : '#local-pricing'} className="inline-flex min-h-11 items-center gap-1 text-xs font-medium text-white/85 hover:text-white sm:text-sm">Pricing <span aria-hidden="true">↘</span></HeroLink>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">{intro}</p>

            <div className="mt-2 flex flex-wrap items-center gap-x-3 border-t border-white/[0.08] pt-1.5 sm:mt-3 sm:pt-3">
              <span className="text-xs text-muted">Selected work</span>
              {(featured && featured.length > 0 ? featured : [
                { title: 'ReelsXpress', label: 'Demo', href: '/portfolio/reelsxpress' },
                { title: 'Asli & demos', label: 'Own', href: '/works' },
              ]).map((item) => (
                <HeroLink
                  key={item.title + item.label}
                  href={item.href}
                  className="inline-flex min-h-8 min-w-0 max-w-full items-center gap-1 text-xs text-white/85 transition-colors hover:text-white"
                >
                  <span className="[overflow-wrap:anywhere]">{item.title}</span><span aria-hidden="true" className="text-muted">↗</span>
                </HeroLink>
              ))}
            </div>
          </div>
        </div>

        <div className="grid min-w-0 gap-5 lg:gap-6">
          <div className="bento-surface flex min-w-0 flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.08] bg-surface p-3 shadow-card sm:p-4">
            <div className="flow-grid my-auto grid grid-cols-[clamp(88px,31%,108px)_minmax(0,1fr)] items-center gap-3 sm:grid-cols-[108px_minmax(0,1fr)] sm:gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span aria-hidden="true" className="grid size-10 flex-none sm:size-14 place-items-center rounded-xl border border-white/15 bg-surface-2 text-text">
                    <LineIcon name="bell" className="size-5" />
                  </span>
                  <div className="grid gap-1">
                    <a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="Chat with Rahul on WhatsApp" className="grid size-6 place-items-center rounded-full border border-white/15 bg-surface-2 text-muted hover:text-text">
                      <LineIcon name="whatsapp" className="size-3" />
                    </a>
                    <HeroLink href={local ? "#steps" : "/process"} aria-label="How it works" className="grid size-6 place-items-center rounded-full border border-white/15 bg-surface-2 text-muted hover:text-text">
                      <LineIcon name="arrowRight" className="size-3" />
                    </HeroLink>
                  </div>
                </div>
                <p className="mt-2 text-xs font-semibold text-text sm:text-sm">How it works</p>
                <HeroLink
                  href={pricesHref}
                  className="mt-1.5 inline-flex min-h-9 w-full items-center justify-center gap-1 rounded-full border border-white/15 bg-white/[0.04] whitespace-nowrap px-1 text-xs font-medium text-text transition-colors hover:border-white/50"
                >
                  {secondaryText} {pricesHref.startsWith('#') ? '↘' : '↗'}
                </HeroLink>
              </div>

              <div className="min-w-0 border-l border-white/10 pl-3 sm:pl-5">
                <p className="text-base font-semibold leading-snug tracking-[-0.01em] sm:text-lg">How leads reach you</p>
                <EnquiryTicker india={source === '/in'} />
              </div>
            </div>

            <p className="mt-3 border-t border-white/[0.08] pt-2.5 text-center text-xs text-muted">
              WhatsApp alerts included with every website
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-5 lg:gap-6">
            <HeroLink
              href={seoHref}
              data-hero-seo
              className="bento-surface lift group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.08] bg-surface p-4 shadow-card transition-colors hover:border-white/25 sm:min-h-48 sm:p-6"
            >
              <svg aria-hidden="true" viewBox="0 0 120 80" className="pointer-events-none absolute right-2 top-2 w-24 text-white/[0.07]" fill="none" stroke="currentColor" strokeWidth="1.2">
                <circle cx="82" cy="28" r="18" strokeDasharray="3 3" />
                <path d="M95 41L112 58" />
              </svg>
              <ScriptTitle text="My SEO" />
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="text-xs text-muted">Local SEO</p>
                  <p className="mt-0.5 text-sm font-semibold tracking-[-0.015em] text-text sm:text-lg xl:text-xl">{seoPrice ? `${seoPrice} a month` : 'View SEO services'}</p>
                </div>
                <span aria-hidden="true" className="arrow-wake hidden sm:grid size-8 flex-none place-items-center rounded-full border border-white/15 bg-surface-2 text-xs text-text group-hover:bg-action group-hover:text-action-ink sm:size-9">→</span>
              </div>
            </HeroLink>

            <HeroLink
              href={featured?.find(item => /reels\s*xpress/i.test(item.title))?.href ?? '/portfolio/reelsxpress'}
              className="bento-surface lift group relative flex min-h-44 flex-col justify-between overflow-hidden rounded-[26px] border border-white/[0.08] bg-surface p-4 shadow-card transition-colors hover:border-white/25 sm:min-h-48 sm:p-6"
            >
              <div className="work-sample relative my-auto overflow-hidden rounded-lg border border-white/15">
                <Image src="/assets/img/reelsxpress-desktop.webp" width={1280} height={880} alt="ReelsXpress event booking website" className="absolute inset-0 h-full w-full object-cover object-top" />
              </div>
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="text-xs text-muted">ReelsXpress</p>
                  <p className="mt-0.5 text-sm font-semibold tracking-[-0.015em] text-text sm:text-lg xl:text-xl">View project</p>
                </div>
                <span aria-hidden="true" className="arrow-wake hidden sm:grid size-8 flex-none place-items-center rounded-full border border-white/15 bg-surface-2 text-xs text-text group-hover:bg-action group-hover:text-action-ink sm:size-9">→</span>
              </div>
            </HeroLink>
          </div>
        </div>
      </div>

      {/* Full-width 7-pill action bar with icons matching aashuu.me */}
      <div className="hero-links mt-5 grid grid-cols-3 gap-2 lg:mt-6 lg:flex lg:items-center lg:gap-2.5">
        <HeroLink href={local ? "#services" : "/service"} className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-1 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm lg:min-h-14 lg:flex-1 xl:text-base">
          <LineIcon name="page" className="size-3.5" /> Services
        </HeroLink>
        <HeroLink href="#local-pricing" className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-1 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm lg:min-h-14 lg:flex-1 xl:text-base">
          <LineIcon name="chart" className="size-3.5" /> {countryName ? "Markets" : "Pricing"}
        </HeroLink>
        <HeroLink href={countryName ? "#prices" : "/contact?source=/"} className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-1 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm lg:min-h-14 lg:flex-1 xl:text-base">
          <LineIcon name="form" className="size-3.5" /> {countryName ? "Estimate" : "Get a quote"}
        </HeroLink>

        <a
          href={email ? `mailto:${email}` : whatsappHref}
          target={email ? undefined : "_blank"}
          rel="noreferrer"
          className="col-span-3 flex min-h-12 items-center justify-between gap-2 rounded-full border border-white/20 bg-surface px-3.5 py-2 text-xs sm:text-sm transition-colors hover:border-white/50 lg:flex-none"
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

        <HeroLink href="/works" className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-1 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm lg:min-h-14 lg:flex-1 xl:text-base">
          <LineIcon name="image" className="size-3.5" /> Works
        </HeroLink>
        <HeroLink href={local ? "#steps" : "/process"} className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-1 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm lg:min-h-14 lg:flex-1 xl:text-base">
          <LineIcon name="refresh" className="size-3.5" /> Process
        </HeroLink>
        <HeroLink href={local ? "#home-faq" : "/faq"} className="flex min-h-11 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-surface px-1 text-xs font-medium text-white/80 transition-colors hover:border-white/30 hover:text-white sm:text-sm lg:min-h-14 lg:flex-1 xl:text-base">
          <LineIcon name="message" className="size-3.5" /> FAQ
        </HeroLink>
      </div>
    </section>
  );
}
