'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useSettings } from '@/lib/useSettings';
import { cn } from '@/lib/utils';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { enquireAction, isActivePath, primaryNav } from './navigation';
import { BrandSymbol } from './BrandSymbol';
import { Wordmark } from './Wordmark';

function Mark({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label="ReddyStack home" className={cn('inline-flex min-h-11 items-center gap-2.5 pr-2', className)}>
      <BrandSymbol className="size-7" pieceClasses={['fill-white', 'fill-white/55', 'fill-white/85']} />
      <Wordmark className="hidden text-base sm:inline sm:text-lg" />
    </Link>
  );
}

function ToggleLines({ open }: { open?: boolean }) {
  return (
    <span aria-hidden="true" className={cn('menu-lines relative block h-3 w-4', open && 'is-open')}>
      <span className="absolute inset-x-0 top-0 h-0.5 bg-current" />
      <span className="absolute inset-x-0 bottom-0 h-0.5 bg-current" />
    </span>
  );
}

const freePlan = 'border-sweep hidden min-[1024px]:inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-4 text-xs font-medium text-text transition-transform duration-150 hover:scale-[1.02] active:scale-[0.97]';

const mobileMenuLinks = [
  { title: 'Home', href: '/' },
  { title: 'About', href: '/about' },
  { title: 'Works', href: '/works' },
  { title: 'Services', href: '/service' },
  { title: 'Pricing', href: '/pricing' },
  { title: 'Calculator', href: '/calculator' },
  { title: 'Process', href: '/process' },
  { title: 'FAQ', href: '/faq' },
  { title: 'Contact', href: '/contact' },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const settings = useSettings();
  const [open, setOpen] = useState(false);
  const step = 35;
  const whatsapp = buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.');

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0a0a0b]/90 backdrop-blur-md">
      <div className="site-wrap flex min-h-[64px] items-center justify-between gap-4">
        <Mark />
        <nav aria-label="Main" className="hidden items-center gap-6 min-[1024px]:flex">
          {primaryNav.filter((l) => l.href !== enquireAction.href).map((l) => {
            const active = isActivePath(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-10 items-center text-sm transition-colors',
                  active ? 'font-semibold text-white' : 'font-medium text-white/55 hover:text-white',
                )}
              >
                {l.title}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <Link href={enquireAction.href} className={freePlan}>
            Free plan
          </Link>
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger aria-label="Open menu" className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-surface text-text min-[1024px]:hidden">
              <ToggleLines />
            </SheetTrigger>
            <SheetContent side="top" showCloseButton={false} className="site-theme inset-0 h-dvh max-h-dvh gap-0 overflow-y-auto border-0 bg-[#0a0a0b]" style={{ padding: 0 }}>
              <div className="flex h-full w-full flex-col bg-[#0a0a0b]">
                <div className="site-wrap flex min-h-[68px] w-full items-center justify-between border-b border-white/[0.08]">
                  <SheetClose asChild><Mark /></SheetClose>
                  <SheetClose aria-label="Close menu" className="inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-surface text-text">
                    <ToggleLines open />
                  </SheetClose>
                </div>
                <SheetTitle className="sr-only">Menu</SheetTitle>
                <SheetDescription className="sr-only">Pages on the ReddyStack website</SheetDescription>
                <div className="mt-6 flex justify-center px-5">
                  <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-white/20 bg-surface px-4 py-1.5 text-xs text-muted">
                    Hyderabad, India · Fixed prices
                  </span>
                </div>
                <nav aria-label="Main" className="mx-auto mt-6 grid w-full max-w-[420px] grid-cols-2 gap-3 px-5">
                  {mobileMenuLinks.map((l, i) => {
                    const active = isActivePath(pathname, l.href);
                    return (
                      <SheetClose asChild key={l.href}>
                        <Link
                          href={l.href}
                          aria-current={active ? 'page' : undefined}
                          style={{ animationDelay: `${i * step}ms` }}
                          className={cn(
                            'menu-link flex min-h-12 items-center justify-center rounded-full border px-4 py-2.5 text-sm font-medium transition-colors active:scale-[0.98]',
                            active
                              ? 'border-white/40 bg-white/12 text-white'
                              : 'border-white/12 bg-surface text-text hover:border-white/30',
                          )}
                        >
                          {l.title}
                        </Link>
                      </SheetClose>
                    );
                  })}
                </nav>
                <div className="mx-auto mt-auto grid w-full max-w-[420px] gap-3 px-5 pb-28 min-[961px]:pb-8">
                  <SheetClose asChild>
                    <Link href={enquireAction.href} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-action px-6 text-sm font-semibold text-action-ink">
                      Get my free plan <span aria-hidden="true">↗</span>
                    </Link>
                  </SheetClose>
                  <a href={whatsapp} target="_blank" rel="noreferrer" className="text-center text-sm text-muted underline underline-offset-4 hover:text-white">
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
