'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useSyncExternalStore } from 'react';
import LineIcon from '@/components/blocks/LineIcon';

import { getMarketService, marketCurrency } from '@/data/MarketConfig';
import { hubHref } from './navigation';
import { intendedMarketFor, marketFromPath } from '@/lib/attribution';
import { useSettings } from '@/lib/useSettings';
import { buildWhatsAppLink } from '@/lib/whatsapp';

/**
 * Phone-only bottom bar: WhatsApp and a market-specific action, in thumb reach. It takes
 * the floating button's job below 961px so nothing covers page text (SiteChrome
 * adds a matching spacer after the footer). The calculator has its own total bar.
 */
const noop = () => () => {};

export default function PhoneActionBar() {
  const pathname = usePathname();
  const settings = useSettings();
  // The calculator is in rupees; for a market quoted in US dollars the plan button asks for a quote instead.
  // Intended market by the same rule as the forms: this page, else a country ?source=, else the last market shown, else the landing page.
  const market = useSyncExternalStore(
    noop,
    () => intendedMarketFor(pathname, new URLSearchParams(window.location.search).get('source') ?? ''),
    () => marketFromPath(pathname),
  );
  const home = pathname === '/' || pathname === '/in';
  const hub = !!market && pathname === '/' + market;
  const servicePage = Boolean(getMarketService(market, pathname.split('/')[2]));
  const dock = useRef<HTMLElement>(null);
  useEffect(() => {
    const bar = dock.current;
    if ((!home && !hub && !servicePage) || !bar || !('IntersectionObserver' in window)) return;
    const visible = new Set<Element>();
    const io = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      bar.hidden = visible.size > 0;
    });
    document.querySelectorAll('.home-intro, .market-hero, #brief-title, #prices, section[aria-labelledby="home-enquiry"], footer').forEach(el => io.observe(el));
    return () => { io.disconnect(); bar.hidden = false; };
  }, [home, hub, pathname, servicePage]);
  if (pathname === '/calculator' || pathname === '/community') return null;
  const quote = marketCurrency(market) === 'USD';
  // The quote link carries the page the visitor is on (the form resolves the market from it); on /contact the form is already here.
  const localContact = hubHref(pathname, '/contact');
  const actionHref = home ? (pathname === '/in' ? '/calculator' : '#local-pricing') : market === 'in' ? '/calculator' : quote ? (localContact === '/contact' ? `/contact?source=${pathname}` : localContact) : '/contact';
  const showAction = !(pathname === '/contact' && actionHref.startsWith('/contact'));
  const actionLabel = home ? 'See prices' : market === 'in' ? 'Price calculator' : 'Get a quote';

  const cell = 'flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full text-xs font-semibold transition-transform duration-150 active:scale-[0.98]';
  return (
    <>
      {!home && <div aria-hidden="true" className="h-[76px] min-[961px]:hidden" />}
      <nav
        ref={dock}
        hidden={home || servicePage}
        aria-label="Quick contact"
        className="phone-dock fixed inset-x-0 bottom-0 z-[95] border-t border-white/10 bg-[#0a0a0b]/95 pb-[env(safe-area-inset-bottom,0px)] backdrop-blur-md min-[961px]:hidden"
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
          {showAction && (
            <Link href={actionHref} className={`${cell} bg-white text-black`}>
              {actionLabel}
            </Link>
          )}
        </div>
      </nav>
    </>
  );
}
