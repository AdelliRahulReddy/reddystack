'use client';

import Link from 'next/link';

import { buttonInk, ButtonArrow } from '@/components/blocks/ButtonLink';
import LineIcon from '@/components/blocks/LineIcon';
import { marketHref, publishedHubs } from '@/data/MarketConfig';
import { siteConfig } from '@/data/siteConfig';
import { useSettings } from '@/lib/useSettings';
import { buildWhatsAppLink, formatPhone } from '@/lib/whatsapp';
import CurrentYear from './CurrentYear';
import { legalNav, moreNav, primaryNav } from './navigation';
import { FramedWordmark } from './Wordmark';

function Column({ title, tint, children }: { title: string; tint: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className={`zig inline-block px-[18px] py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-text ${tint}`}>{title}</h2>
      <ul className="mt-3 grid text-[15px] font-medium [&_a]:inline-flex [&_a]:min-h-9 [&_a]:items-center [&_a]:underline-offset-4 [&_a:hover]:underline">{children}</ul>
    </div>
  );
}

/**
 * Design B footer on the sheet: a "keep this" cut line, the framed wordmark,
 * a handwritten line, the main button, contact, every page group under
 * zigzag labels, and a white strip with the copyright and "Top".
 */
export default function SiteFooter() {
  const settings = useSettings();
  const phone = `+${settings.whatsapp_number}`;
  const whatsapp = buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.');

  return (
    <footer className="pt-6">
      <div aria-hidden="true" className="site-wrap flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
        <span>✂</span><span className="flex-1 border-t-2 border-dashed border-[#9a968e]" /><span>keep this</span>
      </div>
      <div className="site-wrap grid gap-12 pb-14 pt-12 min-[960px]:grid-cols-[minmax(0,4fr)_minmax(0,8fr)]">
        <div>
          <Link href="/" aria-label="ReddyStack home page">
            <FramedWordmark handles={2} className="text-[clamp(32px,4vw,46px)]" />
          </Link>
          <p className="hand mt-4 max-w-[300px] text-[21px] leading-snug">websites, SEO and Meta ads that bring you real enquiries. made in Hyderabad.</p>
          <Link href="/contact" className={`${buttonInk} mt-5`}><ButtonArrow />Get my free plan</Link>
          <ul className="mt-6 grid gap-1 text-sm">
            <li><a href={whatsapp} target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center font-semibold underline underline-offset-4">Chat on WhatsApp</a></li>
            <li><a href={`tel:${phone}`} className="inline-flex min-h-9 items-center underline-offset-4 hover:underline">Call {formatPhone(phone)}</a></li>
            <li><a href={`mailto:${settings.email}`} className="inline-flex min-h-9 items-center break-all underline-offset-4 hover:underline">{settings.email}</a></li>
          </ul>
        </div>
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 min-[640px]:grid-cols-4">
          <Column title="Website" tint="bg-yellow">
            {primaryNav.map((l) => <li key={l.href}><Link href={l.href}>{l.title}</Link></li>)}
          </Column>
          <Column title="More" tint="bg-mint">
            {moreNav.map((l) => <li key={l.href}><Link href={l.href}>{l.title}</Link></li>)}
          </Column>
          <Column title="Countries" tint="bg-sky">
            <li><Link href="/">Global</Link></li>
            {publishedHubs().map((m) => <li key={m.code}><Link href={marketHref(m.code)} hrefLang={m.hreflang}>{m.countryName}</Link></li>)}
          </Column>
          <Column title="Policies" tint="bg-blush">
            {legalNav.map((l) => <li key={l.href}><Link href={l.href}>{l.title}</Link></li>)}
          </Column>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e8e5de] bg-surface px-[var(--gutter)] py-2.5">
        <p className="max-w-[80ch] font-mono text-[11px] font-bold leading-relaxed">
          © <CurrentYear /> ReddyStack, Hyderabad, India. Prices in rupees on India pages and in local currency on each country page. Ad spend is paid directly to Meta.
        </p>
        <span className="flex items-center gap-1.5">
          <a href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="grid size-9 place-items-center rounded-full border-2 border-text bg-green text-text"><LineIcon name="whatsapp" className="size-4" /></a>
          <a href={siteConfig.socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="ReddyStack on Instagram" className="grid size-9 place-items-center rounded-full border-2 border-text bg-pink text-text">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4"><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.5" /></svg>
          </a>
          <a href="#main" className="inline-flex min-h-9 items-center border-2 border-text px-3 font-mono text-[11px] font-bold uppercase tracking-[0.08em]">↑ Top</a>
        </span>
      </div>
    </footer>
  );
}
