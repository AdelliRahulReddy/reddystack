import Link from 'next/link';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

/** Shared look of the primary button (design B): ink, mono caps, a blue arrow square that turns on hover. */
export const buttonInk =
  'btn inline-flex min-h-11 items-center justify-center gap-2.5 rounded-full bg-action py-1.5 pl-4 pr-1.5 text-sm font-semibold text-action-ink transition-[background-color,transform] duration-200 hover:bg-action-hover active:scale-[0.98]';

/** The arrow square that sits at the start of every primary button. */
export function ButtonArrow() {
  return <span aria-hidden="true" className="btn-ic">↗</span>;
}

/**
 * The site's one button, named for what the visitor gets. At least 44px tall.
 * Used once per section; anything secondary is a TextLink or `buttonOutline`.
 */
export function ButtonLink({ className, children, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link className={cn(buttonInk, className)} {...props}>
      <span>{children}</span>
      <ButtonArrow />
    </Link>
  );
}

/** Secondary button: rounded pill outline on dark surface. */
export const buttonOutline =
  'inline-flex min-h-11 items-center justify-center rounded-full border border-white/15 bg-surface px-5 py-2 text-sm font-medium text-text transition-[border-color,background-color,transform] duration-200 hover:border-white/35 hover:bg-surface-2 active:scale-[0.98]';

/** Quiet secondary action: an underlined link, so a section never shows two competing buttons. */
export function TextLink({ className, external, ...props }: ComponentProps<'a'> & { external?: boolean }) {
  return (
    <a
      className={cn('body-5 text-text underline decoration-text/40 underline-offset-4 transition-colors hover:text-action-text hover:decoration-current', className)}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
      {...props}
    />
  );
}
