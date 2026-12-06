import { StepNotes } from './Scrap';

export type TimelineStep = { label: string; text: string };

/** Ordered steps for a service, drawn as taped sticky notes (design B). */
export default function ProcessTimeline({ steps, className }: { steps: TimelineStep[]; className?: string }) {
  return <StepNotes className={className} steps={steps.map((st) => ({ title: st.label.replace(/^\d+\.\s*/, ''), body: st.text }))} />;
}
