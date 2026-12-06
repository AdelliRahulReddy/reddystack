import Link from 'next/link';
import { cn } from '@/lib/utils';
import { fillAt } from './Scrap';

type Props = {
  href: string;
  kicker?: string;
  title: string;
  body: string;
  tags?: string[];
  className?: string;
  /** Position in its list: picks the accent colour. */
  index?: number;
};

/** Link card for a service page: what it is, one plain line, and the topics it covers. */
export default function ServiceCard({ href, kicker, title, body, tags, className, index = 0 }: Props) {
  const f = fillAt(index);
  return (
    <Link href={href} className={cn('card-soft lift group/svc flex flex-col gap-3 p-6 sm:p-8', className)} style={{ borderTop: `4px solid ${f.bg}` }}>
      {kicker && <span className="self-start px-2 py-0.5 mono-label text-[10px]" style={{ background: f.tint }}>{kicker}</span>}
      <h3 className="font-display text-[24px] font-bold leading-tight tracking-[-0.02em] group-hover/svc:text-action-text">{title}</h3>
      <p className="text-muted">{body}</p>
      {tags && tags.length > 0 && (
        <p className="mt-auto pt-2 text-small text-muted">{tags.join(', ')}</p>
      )}
      <span aria-hidden="true" className="rule-dash mt-auto pt-3 hand text-lg text-[#C9481A]">read more →</span>
    </Link>
  );
}
