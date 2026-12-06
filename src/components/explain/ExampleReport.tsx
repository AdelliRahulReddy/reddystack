import ExampleLabel from './ExampleLabel';

// Illustrative figures only, to show the shape of the report. Never a client result.
const rows = [
  ['Ad spend this week (paid to Meta)', '₹3,500'],
  ['WhatsApp chats', '9'],
  ['Phone calls', '4'],
  ['Form fills', '3'],
] as const;

/**
 * The shape of the plain weekly report, drawn like the calculator receipt
 * (design B): Fraunces title, mono labels and figures on dashed rows.
 * Labelled as an example with sample numbers. A small tilt only: on a wide
 * card a bigger one drops the right column visibly below its label.
 */
export default function ExampleReport() {
  return (
    <figure>
      <div className="relative rotate-[0.4deg] bg-surface p-6 pt-8 shadow-card sm:p-7 sm:pt-9">
        <span aria-hidden="true" className="tape -top-2.5 left-1/2 -ml-9 -rotate-2" />
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <p className="font-display text-[24px] font-bold leading-tight tracking-[-0.02em]">Weekly report</p>
          <p className="mono-label text-[10px] text-muted">Every Monday</p>
        </div>
        <dl className="mt-4 border-b-2 border-text">
          {rows.map(([label, value]) => (
            <div key={label} className="rule-soft flex items-baseline justify-between gap-4 py-2.5 first:border-t-2 first:border-solid first:border-text">
              <dt className="text-[15px] text-muted">{label}</dt>
              <dd className="font-mono text-[15px] font-bold tabular-nums text-text">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 bg-note px-4 py-3 text-[15px] leading-relaxed text-text">
          <span className="mono-label text-[11px]">What we changed:</span> paused the weaker ad image and moved its budget to the one getting messages.
        </p>
      </div>
      <figcaption className="mt-4 flex items-center gap-2 text-small text-muted">
        <ExampleLabel /> Sample numbers, not a client result.
      </figcaption>
    </figure>
  );
}
