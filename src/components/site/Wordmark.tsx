import { cn } from '@/lib/utils';

/** "Reddy" plus an italic "Stack" on a yellow band, in Fraunces (design B). */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn('font-display font-bold tracking-[-0.03em]', className)}>
      Reddy<span className="stack-mark">Stack</span>
    </span>
  );
}

/** The big wordmark in an orange frame with square corner handles. */
export function FramedWordmark({ className, handles = 4 }: { className?: string; handles?: 2 | 4 }) {
  const corners = handles === 4 ? ['-left-[7px] -top-[7px]', '-right-[7px] -top-[7px]', '-left-[7px] -bottom-[7px]', '-right-[7px] -bottom-[7px]'] : ['-left-[7px] -top-[7px]', '-right-[7px] -bottom-[7px]'];
  return (
    <span className={cn('relative inline-block border-[3px] border-orange bg-surface px-[0.35em] py-[0.18em] leading-none', className)}>
      <Wordmark />
      {corners.map((c) => (
        <span key={c} aria-hidden="true" className={cn('absolute size-[11px] border-2 border-orange bg-surface', c)} />
      ))}
    </span>
  );
}
