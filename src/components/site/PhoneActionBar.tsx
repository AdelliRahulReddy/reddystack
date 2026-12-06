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

  const cell = 'flex min-h-12 flex-1 items-center justify-center gap-2 border-2 border-text mono-label text-[11px]';
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-[95] border-t-2 border-text bg-surface pb-[env(safe-area-inset-bottom,0px)] min-[961px]:hidden"
    >
      <div className="site-wrap flex gap-2 py-3">
        <a
          href={buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.')}
          target="_blank"
          rel="noreferrer"
          className={`${cell} bg-[#25d366] text-text`}
        >
          <LineIcon name="whatsapp" className="size-[18px]" /> WhatsApp
        </a>
        <a href={`tel:+${settings.whatsapp_number}`} className={`${cell} bg-surface text-text`}>
          <LineIcon name="phone" className="size-[18px]" /> Call
        </a>
        <Link href={quote ? `/contact?source=/${market}` : '/calculator'} className={`${cell} bg-yellow text-text`}>
          {quote ? 'Get a quote' : 'Free plan'}
        </Link>
      </div>
    </nav>
  );
}
