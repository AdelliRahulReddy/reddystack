import Link from 'next/link';
import { cn } from '@/lib/utils';

type Props = {
  href: string;
  kicker?: string;
  title: string;
  body: string;
  tags?: string[];
  className?: string;
};

/** Link card for a service page: what it is, one plain line, and the topics it covers. */
export default function ServiceCard({ href, kicker, title, body, tags, className }: Props) {
  return (
    <Link href={href} className={cn('card-soft group/svc flex flex-col gap-3 p-6 transition-[translate] duration-200 hover:-translate-y-1 motion-reduce:hover:translate-y-0 sm:p-8', className)}>
      {kicker && <span className="text-small text-muted">{kicker}</span>}
      <h3 className="heading-6 group-hover/svc:text-action-text">{title}</h3>
      <p className="text-muted">{body}</p>
      {tags && tags.length > 0 && (
        <p className="mt-auto pt-2 text-small text-muted">{tags.join(', ')}</p>
      )}
    </Link>
  );
}
