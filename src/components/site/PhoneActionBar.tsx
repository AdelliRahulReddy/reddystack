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
 * Phone-only bottom bar: WhatsApp and Free plan (Get a quote on USD market pages), in thumb reach. It takes
 * the floating button's job below 961px so nothing covers page text (SiteChrome
 * adds a matching spacer after the footer). The calculator has its own total bar.
 */
const noop = () => () => {};

export default function PhoneActionBar() {
  const pathname = usePathname();
  const settings = useSettings();
  // The calculator is in rupees; for a market quoted in US dollars the plan button asks for a quote instead.
  // Intended market, as on the contact form: this page, else ?source=, else the page the visit started on.
  const market = useSyncExternalStore(
    noop,
    () => marketFromPath(pathname) || marketFromPath(new URLSearchParams(window.location.search).get('source') ?? '') || marketFromPath(readAttribution().landing_page ?? ''),
    () => marketFromPath(pathname),
  );
  if (pathname === '/calculator' || pathname === '/' || pathname === '/in') return null;
  const quote = marketCurrency(market) === 'USD';
  const actionHref = market === 'in' ? '/calculator' : quote ? `/contact?source=/${market}` : '/contact';
  const actionLabel = market === 'in' ? 'Price calculator' : quote ? 'Get a quote' : 'Free plan';

  const cell = 'flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full text-xs font-semibold transition-transform duration-150 active:scale-[0.98]';
  return (
    <>
      <div aria-hidden="true" className="h-[76px] min-[961px]:hidden" />
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-[95] border-t border-white/10 bg-[#0a0a0b]/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-md min-[961px]:hidden"
      >
        <div className="site-wrap flex gap-2.5 py-2.5">
          <a
            href={buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.')}
            target="_blank"
            rel="noreferrer"
            className={`${cell} border border-white/15 bg-surface text-text`}
          >
            <LineIcon name="whatsapp" className="size-4" /> WhatsApp
          </a>
          <Link href={actionHref} className={`${cell} bg-action text-action-ink`}>
            {actionLabel}
          </Link>
        </div>
      </nav>
    </>
  );
}
