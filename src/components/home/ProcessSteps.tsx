import { processSteps } from '@/content/plainOffer';

/** The four steps of a project as numbered cards joined by a dashed line; the advance percentage comes from settings when the page has it. */
export default function ProcessSteps({ advancePercent }: { advancePercent?: number }) {
  return (
    <ol className="relative grid gap-4 min-[700px]:grid-cols-2 min-[1100px]:grid-cols-4">
      <span aria-hidden="true" className="absolute left-[12%] right-[12%] top-[52px] hidden border-t-2 border-dashed border-action/30 min-[1100px]:block" />
      {processSteps.map((step, i) => (
        <li key={step.title} className="card-soft relative p-6 lg:p-8">
          <span aria-hidden="true" className="icon-tile heading-6 tabular-nums">{i + 1}</span>
          <h3 className="mt-6 heading-6">{i === 1 && advancePercent ? `Pay ${advancePercent}% to start` : step.title}</h3>
          <p className="mt-2 text-small text-muted">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
