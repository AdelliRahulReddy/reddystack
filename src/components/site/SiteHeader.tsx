'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type MouseEvent } from 'react';

import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useSettings } from '@/lib/useSettings';
import { cn } from '@/lib/utils';
import { revealAbove, revealBeforeHashJump } from '@/lib/revealAbove';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { buildersLink, enquireAction, hubHref, isActivePath, primaryNav } from './navigation';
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
  buildersLink,
  { title: 'Contact', href: '/contact' },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const settings = useSettings();
  const [open, setOpen] = useState(false);
  // Every in-page link, not only the menu, must not land short of a deferred section.
  useEffect(() => {
    document.addEventListener('click', revealBeforeHashJump, true);
    return () => document.removeEventListener('click', revealBeforeHashJump, true);
  }, []);
  const sectionLink = useRef('');
  const [paused, setPaused] = useState(false);
  const step = 35;
  const whatsapp = buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.');

  return (
    <header className="studio-header sticky top-0 z-50 border-b border-white/[0.06] bg-[#0a0a0b]/90 backdrop-blur-md">
      <div className="site-wrap flex min-h-16 lg:min-h-20 items-center justify-between gap-4">
        <Mark />
        {pathname !== '/community' && <nav aria-label="Main" className="hidden items-center gap-7 xl:gap-12 min-[1024px]:flex">
          {primaryNav.filter((l) => l.href !== enquireAction.href).map((l) => {
            const active = isActivePath(pathname, l.href);
            return (
              <Link
                key={l.href}
                href={hubHref(pathname, l.href)}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'inline-flex min-h-10 items-center text-sm xl:text-base transition-colors',
                  active ? 'font-semibold text-white' : 'font-medium text-white/55 hover:text-white',
                )}
              >
                {l.title}
              </Link>
            );
          })}
        </nav>}
        <div className="flex items-center gap-2">
          <button type="button" className="motion-toggle grid size-11 cursor-pointer place-items-center rounded-full border border-white/15 text-white/75 hover:text-white motion-reduce:hidden"
            aria-label={paused ? 'Resume animations' : 'Pause animations'} title={paused ? 'Resume animations' : 'Pause animations'}
            data-paused={paused} onClick={() => setPaused(value => !value)}>
            <svg aria-hidden="true" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
              <path d={paused ? 'M4 2L14 8L4 14Z' : 'M4 2H6.5V14H4ZM9.5 2H12V14H9.5Z'} />
            </svg>
          </button>
          {pathname === '/community' ? <Link href="/" className="inline-flex min-h-11 items-center text-sm text-muted hover:text-text">&larr; Visit Studio</Link> : <Link href={hubHref(pathname, enquireAction.href)} className={freePlan}>
            Free plan
          </Link>}
          {pathname !== '/community' && <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger aria-label="Open menu" className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-surface text-text min-[1024px]:hidden">
              <ToggleLines />
            </SheetTrigger>
            <SheetContent side="top" showCloseButton={false} className="site-theme inset-0 h-dvh max-h-dvh gap-0 overflow-y-auto border-0 bg-[#0a0a0b]" style={{ padding: 0 }}
              onCloseAutoFocus={(event) => {
                // In-page links scroll once, here, after the sheet and its scroll lock are gone.
                // A native hash jump started under the open sheet raced a second scroll and landed unpredictably.
                const hash = sectionLink.current;
                sectionLink.current = '';
                const target = hash && document.getElementById(hash.slice(1));
                if (!target) return;
                event.preventDefault();
                if (location.hash !== hash) history.pushState(null, '', hash);
                if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
                target.focus({ preventScroll: true });
                revealAbove(target);
                // 'auto' follows the CSS scroll-behavior: smooth, or instant with reduced motion or paused animations.
                target.scrollIntoView({ behavior: 'auto', block: 'start' });
              }}>
              <div className="flex h-full w-full flex-col bg-[#0a0a0b]">
                <div className="site-wrap flex min-h-[68px] w-full items-center justify-between border-b border-white/[0.08]">
                  <SheetClose asChild><Mark /></SheetClose>
                  <SheetClose aria-label="Close menu" className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 bg-surface text-text">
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
                    const href = hubHref(pathname, l.href);
                    // In-page anchors stay real links; the jump itself waits for the sheet to close.
                    const MenuLink = href.startsWith('#') ? 'a' : Link;
                    return (
                      <SheetClose asChild key={l.href}>
                        <MenuLink
                          href={href}
                          onClick={(event: MouseEvent) => {
                            const inPage = href.startsWith('#') && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
                            sectionLink.current = inPage ? href : '';
                            if (!inPage) return;
                            // Preventing default also skips SheetClose's own close, so close here.
                            event.preventDefault();
                            setOpen(false);
                          }}
                          aria-current={active ? 'page' : undefined}
                          style={{ animationDelay: `${i * step}ms` }}
                          className={cn(
                            'menu-link flex min-h-12 items-center justify-center rounded-full border px-4 py-2.5 text-sm font-medium transition-colors active:scale-[0.98]',
                            active
                              ? 'border-white/40 bg-white/12 text-white'
                              : 'border-white/12 bg-surface text-text hover:border-white/30',
                          )}
                        >
                          {l.href === '/calculator' && pathname === '/' ? 'India calculator' : l.title}
                        </MenuLink>
                      </SheetClose>
                    );
                  })}
                </nav>
                <div className="mx-auto mt-auto grid w-full max-w-[420px] gap-3 px-5 pb-28 min-[961px]:pb-8">
                  <SheetClose asChild>
                    <Link href={hubHref(pathname, enquireAction.href)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-action px-6 text-sm font-semibold text-action-ink">
                      Get my free plan <span aria-hidden="true">↗</span>
                    </Link>
                  </SheetClose>
                  <a href={whatsapp} target="_blank" rel="noreferrer" className="text-center text-sm text-muted underline underline-offset-4 hover:text-white">
                    Or chat on WhatsApp
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>}
        </div>
      </div>
    </header>
  );
}
