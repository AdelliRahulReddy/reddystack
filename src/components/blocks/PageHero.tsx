import type { ReactNode } from 'react';

import { cn } from '@/lib/utils';
import Breadcrumbs, { type Crumb } from './Breadcrumbs';

export type { Crumb };

type Props = {
  title: string;
  intro?: ReactNode;
  /** One primary action (a ButtonLink), optionally followed by a quiet text link. */
  actions?: ReactNode;
  aside?: ReactNode;
  crumbs?: Crumb[];
  meta?: ReactNode;
  size?: 'lg' | 'md';
  className?: string;
};

/**
 * Page opener used by every inner page: breadcrumbs, one headline, one plain
 * sentence, one action. Server-rendered and never animated in, so the heading
 * is visible at once (protects LCP and no-JS reading).
 */
export default function PageHero({ title, intro, actions, aside, crumbs, meta, size = 'md', className }: Props) {
  return (
    <section className={cn('pb-16 pt-8 lg:pb-24 lg:pt-16', className)}>
      <div className={cn('site-wrap grid items-center gap-8 lg:gap-20', aside && 'min-[961px]:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]')}>
        <div className="min-w-0">
          {crumbs && <Breadcrumbs crumbs={crumbs} />}
          <h1 className={cn('max-w-[680px] text-balance', size === 'lg' ? 'heading-1' : 'heading-2')}>
            {title}
          </h1>
          {intro && (
            <div className="mt-6 max-w-[680px] text-lead text-muted [&_strong]:font-semibold [&_strong]:text-text">
              {intro}
            </div>
          )}
          {actions && <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">{actions}</div>}
          {meta && <div className="mt-8 max-w-[680px] caption-2 text-muted">{meta}</div>}
        </div>
        {aside && <div className="min-w-0">{aside}</div>}
      </div>
    </section>
  );
}
