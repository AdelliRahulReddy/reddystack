'use client';

import { useEffect, useState } from 'react';

import { useSettings } from '@/lib/useSettings';
import { buildWhatsAppLink } from '@/lib/whatsapp';

const SEEN_KEY = 'rs-wa-hello';

/**
 * Floating WhatsApp button for wide screens (from 961px), where it sits in the
 * page margin. Phones get PhoneActionBar instead, so it never covers text.
 * On a visitor's first visit a handwritten hello from Rahul appears beside it
 * after a few seconds; it shows once (remembered in localStorage) and closes.
 */
export default function WhatsAppButton() {
  const settings = useSettings();
  const [hello, setHello] = useState(false);
  const href = buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.');

  useEffect(() => {
    try {
      if (localStorage.getItem(SEEN_KEY)) return;
    } catch {
      return;
    }
    const t = setTimeout(() => {
      setHello(true);
      try { localStorage.setItem(SEEN_KEY, '1'); } catch {}
    }, 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-[90] hidden items-end gap-3 min-[961px]:flex">
      {hello && (
        <div role="dialog" aria-label="Message from Rahul" className="wa-hello mb-16 w-[290px] overflow-hidden border-2 border-text bg-surface shadow-[0_16px_34px_rgb(0_0_0/0.22)]">
          <div className="flex items-center gap-3 bg-[#25d366] px-3 py-2.5 text-text">
            <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-full border-2 border-text bg-surface font-display text-sm font-bold">R</span>
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold leading-tight">Rahul Reddy</span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.06em]">ReddyStack on WhatsApp</span>
            </span>
            <button type="button" onClick={() => setHello(false)} aria-label="Close message" className="grid size-9 place-items-center text-xl leading-none">×</button>
          </div>
          <div className="bg-[#efe7dd] px-3 py-4">
            <p className="relative max-w-[230px] rounded-lg rounded-tl-none bg-surface px-3 py-2 text-sm leading-snug shadow-[0_1px_1px_rgb(0_0_0/0.12)]">
              Hi! I&apos;m Rahul. Want more enquiries from your website or ads? Ask me anything.
            </p>
          </div>
          <a href={href} target="_blank" rel="noreferrer" onClick={() => setHello(false)} className="flex min-h-12 items-center justify-center gap-2 border-t-2 border-text bg-[#25d366] mono-label text-xs text-text hover:bg-[#3ee07c]">
            Start chat <span aria-hidden="true">↗</span>
          </a>
        </div>
      )}
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid size-14 flex-none place-items-center rounded-full border-[3px] border-text bg-[#25d366] text-text shadow-[0_10px_22px_rgb(0_0_0/0.25)] transition-transform duration-300 ease-studio hover:scale-105 focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-7" fill="currentColor">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.87 9.87 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23Zm4.52-6.16c-.25-.13-1.47-.72-1.7-.8-.22-.09-.39-.13-.55.12-.16.25-.63.8-.77.97-.14.16-.29.18-.53.06-.25-.13-1.05-.39-2-1.23-.73-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.13-.55-1.34-.76-1.84-.2-.48-.4-.42-.55-.43h-.47c-.16 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.16 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29Z" />
        </svg>
      </a>
    </div>
  );
}
