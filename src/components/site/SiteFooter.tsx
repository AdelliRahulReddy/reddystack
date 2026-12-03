'use client';

import Link from 'next/link';

import { marketHref, markets, publishedHubs } from '@/data/MarketConfig';
import { useSettings } from '@/lib/useSettings';
import { buildWhatsAppLink, formatPhone } from '@/lib/whatsapp';
import { BrandSymbol } from './BrandSymbol';
import CurrentYear from './CurrentYear';
import { legalNav, moreNav, primaryNav } from './navigation';

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-sans text-small font-medium tracking-normal text-muted">{title}</h2>
      <ul className="mt-4 grid gap-3 text-sm [&_a]:text-text [&_a]:underline-offset-4 [&_a]:transition-colors [&_a:hover]:text-action-text [&_a:hover]:underline">{children}</ul>
    </div>
  );
}

/**
 * One footer for every public page, as the charcoal band: contact first, then
 * every page group (country pages included), and the name returning at full
 * width as the close.
 */
export default function SiteFooter() {
  const settings = useSettings();
  const phone = `+${settings.whatsapp_number}`;

  return (
    <footer className="band-dark overflow-hidden">
      <div className="site-wrap grid gap-16 pb-16 pt-16 lg:pt-24 min-[960px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div>
          <Link href="/" className="inline-flex items-center gap-3 heading-5 text-text">
            <BrandSymbol className="size-9" />ReddyStack
          </Link>
          <p className="mt-6 max-w-[34ch] text-text">
            Websites, SEO, Meta ads and automation that bring you enquiries, for businesses in India and clinics abroad. Run by Rahul Reddy from Hyderabad.
          </p>
          <ul className="mt-8 grid gap-2 text-sm">
            <li>
              <a href={buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.')} target="_blank" rel="noreferrer" className="font-semibold text-action-text underline-offset-4 hover:underline">
                Chat on WhatsApp
              </a>
            </li>
            <li><a href={`tel:${phone}`} className="text-text underline-offset-4 hover:underline">Call {formatPhone(phone)}</a></li>
            <li><a href={`mailto:${settings.email}`} className="break-all text-text underline-offset-4 hover:underline">{settings.email}</a></li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 min-[640px]:grid-cols-4">
          <Column title="Website">
            {primaryNav.map((l) => <li key={l.href}><Link href={l.href}>{l.title}</Link></li>)}
          </Column>
          <Column title="More">
            {moreNav.map((l) => <li key={l.href}><Link href={l.href}>{l.title}</Link></li>)}
          </Column>
          <Column title="Countries">
            <li><Link href="/">Global</Link></li>
            {publishedHubs().map((m) => <li key={m.code}><Link href={marketHref(m.code)} hrefLang={m.hreflang}>{m.countryName}</Link></li>)}
            {markets.map((m) => <li key={m.code}><Link href={m.href} hrefLang={m.hreflang}>{m.name} clinics</Link></li>)}
          </Column>
          <Column title="Policies">
            {legalNav.map((l) => <li key={l.href}><Link href={l.href}>{l.title}</Link></li>)}
          </Column>
        </div>
      </div>
      <div className="site-wrap flex flex-wrap justify-between gap-3 pb-8 text-small text-muted">
        <p>© <CurrentYear /> ReddyStack. Prices in Indian rupees on India pages and US dollars on country pages. Ad spend is paid directly to Meta.</p>
        <p>Hyderabad, India</p>
      </div>
      <p aria-hidden="true" className="site-wrap select-none whitespace-nowrap text-6xl lg:text-9xl font-semibold leading-none tracking-tight text-surface-2">
        ReddyStack
      </p>
    </footer>
  );
}
