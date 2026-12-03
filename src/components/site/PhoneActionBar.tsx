'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSyncExternalStore } from 'react';
import LineIcon from '@/components/blocks/LineIcon';

import { marketCurrency } from '@/data/MarketConfig';
import { marketFromPath, readAttribution } from '@/lib/attribution';
import { useSettings } from '@/lib/useSettings';
import { buildWhatsAppLink } from '@/lib/whatsapp';

/**
 * Phone-only bottom bar: WhatsApp, Call and Free plan (Get a quote on USD market pages), in thumb reach. It takes
 * the floating button's job below 961px so nothing covers page text (SiteChrome
 * adds a matching spacer after the footer). The calculator has its own total bar.
 */
const noop = () => () => {};

export default function PhoneActionBar() {
  const pathname = usePathname();
  const settings = useSettings();
  // The calculator is in rupees; for a market quoted in US dollars the third button asks for a quote instead.
  // Intended market, as on the contact form: this page, else ?source=, else the page the visit started on.
  const market = useSyncExternalStore(
    noop,
    () => marketFromPath(pathname) || marketFromPath(new URLSearchParams(window.location.search).get('source') ?? '') || marketFromPath(readAttribution().landing_page ?? ''),
    () => marketFromPath(pathname),
  );
  if (pathname === '/calculator') return null;
  const quote = marketCurrency(market) === 'USD';

  const cell = 'flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full text-sm font-semibold';
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-[95] border-t border-edge bg-ground pb-[env(safe-area-inset-bottom,0px)] shadow-[0_-12px_28px_-16px_rgb(31_29_36/0.3)] min-[961px]:hidden"
    >
      <div className="site-wrap flex gap-2 py-3">
        <a
          href={buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.')}
          target="_blank"
          rel="noreferrer"
          className={`${cell} bg-lime text-lime-ink`}
        >
          <LineIcon name="whatsapp" className="size-[18px]" /> WhatsApp
        </a>
        <a href={`tel:+${settings.whatsapp_number}`} className={`${cell} border border-line-strong text-ivory`}>
          <LineIcon name="phone" className="size-[18px]" /> Call
        </a>
        <Link href={quote ? `/contact?source=/${market}` : '/calculator'} className={`${cell} border border-line-strong text-ivory`}>
          {quote ? 'Get a quote' : 'Free plan'}
        </Link>
      </div>
    </nav>
  );
}
