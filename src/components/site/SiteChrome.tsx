import type { ReactNode } from 'react';

import AttributionCapture from './AttributionCapture';
import PhoneActionBar from './PhoneActionBar';
import RevealObserver from './RevealObserver';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import WhatsAppButton from './WhatsAppButton';

/** Shared public navigation, content, motion and contact controls. */
export default function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <div className="site-theme">
      <a
        href="#main"
        className="fixed left-4 -top-16 z-[120] bg-action px-4 py-3 mono-label text-xs text-action-ink focus:top-4"
      >
        Skip to content
      </a>
      <div className="sheet">
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </div>
      <WhatsAppButton />
      <PhoneActionBar />
      <RevealObserver />
      <AttributionCapture />
    </div>
  );
}
