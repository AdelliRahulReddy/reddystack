import { StepNotes } from '@/components/blocks/Scrap';
import { processSteps } from '@/content/plainOffer';

/** The four steps of a project as taped sticky notes; the advance percentage comes from settings when the page has it. */
export default function ProcessSteps({ advancePercent }: { advancePercent?: number }) {
  return (
    <StepNotes
      steps={processSteps.map((step, i) => ({ title: i === 1 && advancePercent ? `Pay ${advancePercent}% to start` : step.title, body: step.body }))}
    />
  );
}
