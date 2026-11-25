import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  title: string;
  intro?: ReactNode;
  id?: string;
  as?: 'h1' | 'h2';
  /** Small label pill above the title. */
  eyebrow?: string;
  /** Centre the head (homepage and marketing sections). */
  center?: boolean;
  className?: string;
};

/** Section opener: an optional label pill, the heading, and one plain sentence. */
export default function SectionHead({ title, intro, id, as: Tag = 'h2', eyebrow, center, className }: Props) {
  return (
    <div className={cn('mb-8 max-w-[680px] lg:mb-12', center && 'mx-auto text-center', className)}>
      {eyebrow && <p className="pill-label mb-4">{eyebrow}</p>}
      <Tag id={id} className="heading-2">{title}</Tag>
      {intro && <div className={cn('mt-4 max-w-[48ch] text-lead text-muted', center && 'mx-auto')}>{intro}</div>}
    </div>
  );
}
