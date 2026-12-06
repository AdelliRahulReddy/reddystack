'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import LineIcon from '@/components/blocks/LineIcon';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { siteConfig } from '@/data/siteConfig';
import { useSettings } from '@/lib/useSettings';
import { cn } from '@/lib/utils';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { enquireAction, isActivePath, primaryNav } from './navigation';
import { BrandSymbol } from './BrandSymbol';
import { Wordmark } from './Wordmark';

/** The approved three-piece symbol and the wordmark; opens the homepage. */
function Mark({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="ReddyStack home" className={cn('inline-flex min-h-11 items-center gap-2 pr-2', className)}>
      <BrandSymbol className="size-8" />
      <Wordmark className="text-lg max-[420px]:hidden" />
    </Link>
  );
}

/** Two lines that meet into a cross: the toggle changes shape instead of swapping icons. */
function ToggleLines({ open }: { open?: boolean }) {
  return (
    <span aria-hidden="true" className={cn('menu-lines relative block h-3 w-4', open && 'is-open')}>
      <span className="absolute inset-x-0 top-0 h-0.5 bg-current" />
      <span className="absolute inset-x-0 bottom-0 h-0.5 bg-current" />
    </span>
  );
}

const dot = 'grid size-8 place-items-center rounded-full border-2 border-text';
const freePlan = 'inline-flex min-h-11 items-center border-2 border-text bg-surface px-4 mono-label text-[11px] text-text transition-colors hover:bg-sand';

/**
 * Design B top bar across the paper sheet: the R mark and wordmark, mono caps
 * links (current page on yellow), WhatsApp and Instagram dots, and the
 * outlined "Free plan" action. Below 1100px the links move into a full
 * screen menu whose links arrive one after another.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const settings = useSettings();
  const [open, setOpen] = useState(false);
  const step = Math.min(60, Math.floor(400 / primaryNav.length));
  const whatsapp = buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.');

  return (
    <header className="sticky top-0 z-50 border-b border-[#e8e5de] bg-surface">
      <div className="flex items-center gap-0.5 px-3 py-1">
        <Mark />
        <nav aria-label="Main" className="hidden items-stretch min-[1100px]:flex">
          {primaryNav.filter((l) => l.href !== enquireAction.href).map((l) => {
            const active = isActivePath(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={cn('flex min-h-11 items-center px-3.5 mono-label text-[11px] transition-colors hover:bg-sand', active && 'bg-yellow hover:bg-yellow')}
              >
                {l.title}
              </Link>
            );
          })}
        </nav>
        <span className="flex-1" />
        <a href={whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className={cn(dot, 'mx-0.5 bg-green text-text max-[480px]:hidden')}>
          <LineIcon name="whatsapp" className="size-4" />
        </a>
        <a href={siteConfig.socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="ReddyStack on Instagram" className={cn(dot, 'mx-0.5 bg-pink text-text max-[480px]:hidden')}>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.4"><rect x="4" y="4" width="16" height="16" rx="5" /><circle cx="12" cy="12" r="3.5" /></svg>
        </a>
        <Link href={enquireAction.href} className={cn(freePlan, 'ml-2')}>
          <span aria-hidden="true" className="mr-1.5">♥</span>Free plan
        </Link>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger aria-label="Open menu" className="ml-1 inline-flex size-11 items-center justify-center border-2 border-text bg-yellow text-text min-[1100px]:hidden">
            <ToggleLines />
          </SheetTrigger>
          {/* The portal renders outside SiteChrome, so it opts back into the site tokens; inline padding beats the desk padding .site-theme adds. */}
          <SheetContent side="top" showCloseButton={false} className="site-theme sheet h-dvh gap-0 border-0" style={{ padding: 0 }}>
            <div className="flex h-full w-full flex-col">
              <div className="flex items-center justify-between border-b border-[#e8e5de] bg-surface px-3 py-1">
                <SheetClose asChild><Mark /></SheetClose>
                <SheetClose aria-label="Close menu" className="inline-flex size-11 items-center justify-center border-2 border-text bg-yellow text-text">
                  <ToggleLines open />
                </SheetClose>
              </div>
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">Pages on the ReddyStack website</SheetDescription>
              <p aria-hidden="true" className="hand px-6 pt-8 text-xl text-[#C9481A]">where to?</p>
              <nav aria-label="Main" className="grid px-6 pt-2">
                {primaryNav.map((l, i) => (
                  <SheetClose asChild key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={isActivePath(pathname, l.href) ? 'page' : undefined}
                      style={{ animationDelay: `${i * step}ms` }}
                      className="menu-link py-1.5 heading-4 font-bold text-text aria-[current=page]:text-action-text"
                    >
                      {l.title}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
              <div className="mt-auto grid gap-4 px-6 pb-28 min-[961px]:pb-8">
                <SheetClose asChild>
                  <Link href={enquireAction.href} className="btn inline-flex min-h-12 items-center justify-center gap-3 bg-action py-2 pl-2 pr-5 mono-label text-xs text-action-ink">
                    <span aria-hidden="true" className="btn-ic">↗</span>Get my free plan
                  </Link>
                </SheetClose>
                <a href={whatsapp} target="_blank" rel="noreferrer" className="text-center body-5 text-muted underline underline-offset-4 hover:text-text">
                  Or chat on WhatsApp
                </a>
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
