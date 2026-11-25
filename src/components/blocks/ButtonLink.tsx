import Link from 'next/link';
import type { ComponentProps } from 'react';

import { cn } from '@/lib/utils';

/**
 * The site's one button (landing-page-design: Button-md, 8px by 12px padding,
 * at least 44px tall to tap), named for what the visitor gets.
 * Used once per section; anything secondary is a TextLink, never a second button.
 */
export function ButtonLink({ className, ...props }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-action px-3 py-2 button-md text-action-ink transition-[background-color,transform] hover:bg-action-hover active:scale-[0.98]',
        className,
      )}
      {...props}
    />
  );
}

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
