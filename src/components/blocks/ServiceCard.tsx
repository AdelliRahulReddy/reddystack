import Link from 'next/link';
import { cn } from '@/lib/utils';

type Props = {
  href: string;
  kicker?: string;
  title: string;
  body: string;
  tags?: string[];
  className?: string;
  /** Position in its list (kept for callers). */
  index?: number;
};

/** Link card for a service page: what it is, one plain line, and the topics it covers. */
export default function ServiceCard({ href, kicker, title, body, tags, className }: Props) {
  return (
    <Link href={href} className={cn('card-soft bento-surface lift group/svc flex flex-col gap-3 rounded-2xl p-6 sm:p-8', className)}>
      {kicker && <span className="self-start rounded-full border border-white/15 bg-surface-2 px-3 py-1 mono-label text-micro text-text">{kicker}</span>}
      <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em] text-text group-hover/svc:text-white">{title}</h3>
      <p className="text-muted">{body}</p>
      {tags && tags.length > 0 && (
        <p className="mt-auto pt-2 text-small text-muted">{tags.join(', ')}</p>
      )}
      <span aria-hidden="true" className="rule-dash mt-auto pt-3 mono-label text-xs text-muted group-hover/svc:text-text">read more →</span>
    </Link>
  );
}
