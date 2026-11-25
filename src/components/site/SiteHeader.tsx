'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useSettings } from '@/lib/useSettings';
import { cn } from '@/lib/utils';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { BrandSymbol } from './BrandSymbol';
import { enquireAction, isActivePath, primaryNav } from './navigation';

function Brand() {
  return (
    <Link href="/" aria-label="ReddyStack home" className="inline-flex items-center gap-2 pl-2 text-lg font-semibold leading-7 tracking-[-0.02em] text-text">
      <BrandSymbol className="size-8" />
      ReddyStack
    </Link>
  );
}

/** Two lines that meet into a cross: the toggle changes shape instead of swapping icons. */
function ToggleLines({ open }: { open?: boolean }) {
  return (
    <span aria-hidden="true" className={cn('menu-lines relative block h-3 w-4', open && 'is-open')}>
      <span className="absolute inset-x-0 top-0 h-0.5 rounded-full bg-current" />
      <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-current" />
    </span>
  );
}

const enquireClass =
  'inline-flex h-11 items-center rounded-full bg-action px-4 button-sm text-action-ink transition-colors hover:bg-action-hover active:scale-[0.98]';

/**
 * Floating top bar (landing-page-design B7): compact, centred, sized to its
 * content, on a translucent surface with a background blur. Wordmark, the one
 * menu, one Enquire action. Below 1100px the menu opens as a full height panel
 * whose links arrive one after another.
 */
export default function SiteHeader() {
  const pathname = usePathname();
  const settings = useSettings();
  const [open, setOpen] = useState(false);
  const step = Math.min(60, Math.floor(400 / primaryNav.length));

  return (
    <header className="sticky top-0 z-50 px-4 pt-[calc(env(safe-area-inset-top,0px)+16px)]">
      <div className="mx-auto flex h-14 w-fit max-w-full items-center gap-6 rounded-full bg-surface/80 p-2 shadow-[0_0_0_1px_rgb(31_29_36/0.06),0_16px_32px_-24px_rgb(31_29_36/0.4)] backdrop-blur-xl max-[1099px]:w-full max-[1099px]:justify-between">
        <Brand />
        <nav aria-label="Main" className="hidden items-center gap-1 min-[1100px]:flex">
          {primaryNav.filter((l) => l.href !== '/' && l.href !== enquireAction.href).map((l) => {
            const active = isActivePath(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'rounded-full px-3 py-2 title-4 transition-colors hover:bg-surface-2 hover:text-text',
                  active ? 'bg-surface-2 text-text' : 'text-muted',
                )}
              >
                {l.title}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={enquireAction.href} className={enquireClass}>{enquireAction.title}</Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger aria-label="Open menu" className="inline-flex size-11 items-center justify-center rounded-full bg-surface-2 text-text min-[1100px]:hidden">
              <ToggleLines />
            </SheetTrigger>
            <SheetContent side="top" showCloseButton={false} className="h-dvh gap-0 border-0 bg-ground/95 p-0 backdrop-blur-2xl">
              <div className="flex h-full w-full flex-col px-4 pt-[calc(env(safe-area-inset-top,0px)+16px)]">
                <div className="flex h-14 items-center justify-between rounded-full bg-surface p-2">
                  <SheetClose asChild><Brand /></SheetClose>
                  <SheetClose aria-label="Close menu" className="inline-flex size-11 items-center justify-center rounded-full bg-surface-2 text-text">
                    <ToggleLines open />
                  </SheetClose>
                </div>
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Pages on the ReddyStack website</SheetDescription>
                <nav aria-label="Main" className="mt-8 grid px-2">
                  {primaryNav.map((l, i) => (
                    <SheetClose asChild key={l.href}>
                      <Link
                        href={l.href}
                        aria-current={isActivePath(pathname, l.href) ? 'page' : undefined}
                        style={{ animationDelay: `${i * step}ms` }}
                        className="menu-link py-2 heading-4 text-text aria-[current=page]:text-action-text"
                      >
                        {l.title}
                      </Link>
                    </SheetClose>
                  ))}
                </nav>
                <div className="mt-auto grid gap-4 px-2 pb-8">
                  <SheetClose asChild>
                    <Link href={enquireAction.href} className={cn(enquireClass, 'h-12 justify-center button-md')}>Get my free plan</Link>
                  </SheetClose>
                  <a
                    href={buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.')}
                    target="_blank"
                    rel="noreferrer"
                    className="text-center body-5 text-muted underline underline-offset-4 hover:text-text"
                  >
                    Or chat on WhatsApp
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
