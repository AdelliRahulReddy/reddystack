import Link from 'next/link';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

/** Shared look of the primary button (design B): ink, mono caps, a blue arrow square that turns on hover. */
export const buttonInk =
  'btn inline-flex min-h-11 items-center justify-center gap-3 bg-action py-2 pl-2 pr-5 mono-label text-xs text-action-ink transition-[background-color,transform] hover:bg-[#262626] active:scale-[0.98]';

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
      <ButtonArrow />
      {children}
    </Link>
  );
}

/** Secondary button: a 2px ink outline on white. */
export const buttonOutline =
  'inline-flex min-h-11 items-center justify-center border-2 border-text bg-surface px-4 py-2 mono-label text-xs text-text transition-colors hover:bg-sand';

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
