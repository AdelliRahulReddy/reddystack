import type { ReactNode } from 'react';

import AttributionCapture from './AttributionCapture';
import PhoneActionBar from './PhoneActionBar';
import RevealObserver from './RevealObserver';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import WhatsAppButton from './WhatsAppButton';

/** Site frame for every public page: the paper sheet (header, page, footer) on the desk, and the contact bar or button. */
export default function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div className="site-theme">
      <a
        href="#main"
        className="fixed left-4 -top-16 z-[120] bg-action px-4 py-3 mono-label text-xs text-action-ink focus:top-4"
      >
        Skip to content
      </a>
      {/* Design B: every page is one paper sheet on the grid desk. */}
      <div className="sheet">
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </div>
      {/* Room for the phone bottom bar so it never covers the footer. */}
      <div aria-hidden="true" className="h-[76px] min-[961px]:hidden" />
      <WhatsAppButton />
      <PhoneActionBar />
      <RevealObserver />
      <AttributionCapture />
    </div>
  );
}
