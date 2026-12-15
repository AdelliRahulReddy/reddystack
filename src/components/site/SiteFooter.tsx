'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { ButtonLink } from '@/components/blocks/ButtonLink';
import LineIcon from '@/components/blocks/LineIcon';
import { marketHref, publishedHubs } from '@/data/MarketConfig';
import { siteConfig } from '@/data/siteConfig';
import { useSettings } from '@/lib/useSettings';
import { buildWhatsAppLink, formatPhone } from '@/lib/whatsapp';
import CurrentYear from './CurrentYear';
import { hubHref, legalNav, moreNav, primaryNav } from './navigation';
import { Wordmark } from './Wordmark';

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="mono-label text-micro text-muted">{title}</h2>
      <ul className="mt-3 grid gap-0.5 text-sm text-text/85 [&_a]:inline-flex [&_a]:min-h-9 [&_a]:items-center [&_a]:transition-colors [&_a:hover]:text-white">{children}</ul>
    </div>
  );
}

export default function SiteFooter() {
  const pathname = usePathname();
  const settings = useSettings();
  if (pathname === '/community') {
    return (
      <footer className="site-wrap pb-8 pt-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6 border-t border-white/15 py-4 text-sm text-muted">
          <Link href="/community" className="inline-flex min-h-11 items-center font-semibold text-text">ReddyStack Builders</Link>
          <nav aria-label="Builders footer" className="flex flex-wrap gap-x-5 [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a:hover]:text-white">
            <Link href="/">Visit Studio</Link>
            <Link href="/about">About Rahul</Link>
            {legalNav.map(l => <Link key={l.href} href={l.href}>{l.title}</Link>)}
          </nav>
        </div>
      </footer>
    );
  }

  const phone = `+${settings.whatsapp_number}`;
  const whatsapp = buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.');

  return (
    <footer className="studio-footer site-wrap pb-8 pt-6">
      <div className="rounded-3xl border border-white/[0.09] bg-surface p-6 shadow-[inset_0_1px_0_rgb(255_255_255/0.07)] sm:p-10">
        <div className="grid gap-10 min-[960px]:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
          <div>
            <Link href="/" aria-label="ReddyStack home page" className="inline-block">
              <Wordmark className="text-2xl" />
            </Link>
            <p className="mt-3 max-w-[30ch] text-sm leading-relaxed text-muted">
              Websites, SEO, and Meta ads that bring real enquiries, built and run by Rahul Reddy Adelli. Based in Hyderabad, India.
            </p>
            <div className="mt-5">
              <ButtonLink href={hubHref(pathname, "/contact")}>Get my free plan</ButtonLink>
            </div>
            <ul className="mt-5 grid gap-0.5 text-sm text-muted">
              <li><a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center font-medium text-text hover:underline">Chat on WhatsApp</a></li>
              <li><a href={`tel:${phone}`} className="inline-flex min-h-9 items-center hover:text-white">Call {formatPhone(phone)}</a></li>
              <li><a href={`mailto:${settings.email}`} className="inline-flex min-h-9 items-center break-all hover:text-white">{settings.email}</a></li>
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 min-[640px]:grid-cols-4">
            <Column title="Studio">
              {primaryNav.map((l) => <li key={l.href}><Link href={hubHref(pathname, l.href)}>{l.title}</Link></li>)}
            </Column>
            <Column title="More">
              {moreNav.map((l) => <li key={l.href}><Link href={hubHref(pathname, l.href)}>{l.href === "/calculator" && pathname === "/" ? "India calculator" : l.title}</Link></li>)}
            </Column>
            <Column title="Countries">
              <li><Link href="/">Global</Link></li>
              {publishedHubs().map((m) => <li key={m.code}><Link href={marketHref(m.code)} hrefLang={m.hreflang}>{m.countryName}</Link></li>)}
            </Column>
            <Column title="Policies">
              {legalNav.map((l) => <li key={l.href}><Link href={hubHref(pathname, l.href)}>{l.title}</Link></li>)}
            </Column>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-dashed border-white/[0.12] pt-6">
          <p className="max-w-[72ch] text-xs leading-relaxed text-muted">
            © <CurrentYear /> ReddyStack, Hyderabad, India. Ad spend is paid directly to Meta.
          </p>
          <span className="flex items-center gap-2">
            <a href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="grid size-9 place-items-center rounded-full border border-white/15 bg-surface-2 text-text hover:border-white/35"><LineIcon name="whatsapp" className="size-4" /></a>
            <a href={siteConfig.socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="ReddyStack on Instagram" className="grid size-9 place-items-center rounded-full border border-white/15 bg-surface-2 text-text hover:border-white/35">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.5" /></svg>
            </a>
            <a href="#main" className="inline-flex min-h-9 items-center rounded-full border border-white/15 bg-surface-2 px-3.5 text-xs font-medium text-text hover:border-white/35">↑ Top</a>
          </span>
        </div>
      </div>

      {/* Rotating monochrome geometric crest at page end (aashuu.me Surya anchor) */}
      <div aria-hidden="true" className="relative mt-6 flex flex-col items-center overflow-hidden pt-2">
        <div className="relative h-28 w-56 overflow-hidden">
          <svg
            viewBox="0 0 160 160"
            className="emblem-spin mx-auto size-44 text-white/20"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
          >
            <circle cx="80" cy="80" r="24" />
            <circle cx="80" cy="80" r="46" strokeDasharray="3 5" />
            <path d="M80 6V34M80 126V154M6 80H34M126 80H154M27 27L47 47M113 113L133 133M133 27L113 47M47 113L27 133" strokeLinecap="round" />
            <rect x="64" y="64" width="32" height="32" rx="6" transform="rotate(45 80 80)" />
          </svg>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0a0a0b] to-transparent" />
        </div>
        <p className="mono-label -mt-2 pb-1 text-[10px] tracking-[0.22em] text-muted/60">
          Hyderabad · India
        </p>
      </div>
    </footer>
  );
}
