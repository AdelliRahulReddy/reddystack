import type { ReactNode } from 'react';
import Image, { type StaticImageData } from 'next/image';

import { cn } from '@/lib/utils';
import Breadcrumbs, { type Crumb } from './Breadcrumbs';

export type { Crumb };

type Props = {
  title: string;
  intro?: ReactNode;
  /** One primary action (a ButtonLink), optionally followed by a quiet text link. */
  actions?: ReactNode;
  aside?: ReactNode;
  /** One of the generated 3D scenes, shown on the right (above `aside` when both are given). */
  scene?: { src: StaticImageData; alt: string };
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
export default function PageHero({ title, intro, actions, aside, scene, crumbs, meta, size = 'md', className }: Props) {
  const side = aside || scene;
  return (
    <section className={cn('pb-16 pt-10 lg:pb-24 lg:pt-16', className)}>
      <div className={cn('site-wrap grid items-center gap-8 lg:gap-20', side && 'min-[961px]:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)]')}>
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
        {side && (
          <div className={cn('min-w-0', scene && 'max-[960px]:mx-auto max-[960px]:w-full max-[960px]:max-w-[520px]')}>
            {scene && (
              <figure className="relative rotate-[1.5deg] bg-surface p-3 pb-4 shadow-card">
                <span aria-hidden="true" className="tape -top-3 left-8 -rotate-6" />
                <span aria-hidden="true" className="tape tape-blue -top-3 right-8 rotate-6" />
                <Image src={scene.src} alt={scene.alt} priority sizes="(min-width: 961px) 45vw, 100vw" className="w-full bg-ground" />
              </figure>
            )}
            {aside && <div className={cn(scene && 'relative -mt-10')}>{aside}</div>}
          </div>
        )}
      </div>
    </section>
  );
}
