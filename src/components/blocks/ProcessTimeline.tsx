import { cn } from '@/lib/utils';

export type TimelineStep = { label: string; text: string };

const cols: Record<number, string> = { 2: 'min-[760px]:grid-cols-2', 3: 'min-[860px]:grid-cols-3', 4: 'min-[760px]:grid-cols-2 min-[1100px]:grid-cols-4' };

/** Ordered steps for a service as soft cards: a numbered icon tile, a short title and one plain paragraph each. */
export default function ProcessTimeline({ steps, className }: { steps: TimelineStep[]; className?: string }) {
  return (
    <ol className={cn('grid gap-4', cols[steps.length] ?? 'min-[760px]:grid-cols-2', className)}>
      {steps.map((st, i) => (
        <li key={st.label} className="card-soft p-6 lg:p-8">
          <span aria-hidden="true" className="icon-tile font-display text-xl font-semibold tabular-nums">{i + 1}</span>
          <h3 className="mt-6 heading-6">{st.label.replace(/^\d+\.\s*/, '')}</h3>
          <p className="mt-3 max-w-[48ch] text-muted">{st.text}</p>
        </li>
      ))}
    </ol>
  );
}
