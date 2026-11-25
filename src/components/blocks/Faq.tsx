import { cn } from '@/lib/utils';

export type FaqItem = { id?: string | number; question: string; answer: string };

/**
 * Question list built on native <details>, so answers stay in the HTML for search
 * and FAQ schema, and open without JavaScript.
 */
export function FaqList({ items, openFirst = true, className }: { items: FaqItem[]; openFirst?: boolean; className?: string }) {
  return (
    <div className={cn('grid gap-3', className)}>
      {items.map((f, i) => (
        <details key={f.id ?? f.question} open={openFirst && i === 0} className="card-soft group/qa px-6 sm:px-8">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-6 body-1 text-text [&::-webkit-details-marker]:hidden">
            {f.question}
            <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-full bg-surface-2 text-action-text transition-[rotate,background-color,color] duration-300 ease-studio group-open/qa:rotate-45 group-open/qa:bg-action group-open/qa:text-action-ink">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
            </span>
          </summary>
          <p className="max-w-[62ch] pb-8 body-3 text-muted">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Shown until the owner adds real answers in Admin → Content. Never filled with invented answers. */
function FaqEmpty({ whatsappHref }: { whatsappHref?: string }) {
  return (
    <div role="status" className="card-soft p-6 sm:p-8">
      <p className="heading-5 text-text">Questions coming soon. Ask us on WhatsApp.</p>
      <p className="mt-2 body-3 text-muted">Rahul answers every question personally, in plain words.</p>
      {whatsappHref && (
        <a href={whatsappHref} target="_blank" rel="noreferrer" className="mt-6 inline-flex body-5 text-action-text underline underline-offset-4">
          Ask on WhatsApp
        </a>
      )}
    </div>
  );
}

/** FAQ section: heading left, questions right (or an honest empty state). */
export default function Faq({
  items,
  title = 'Questions people ask first',
  id = 'faq-title',
  intro,
  whatsappHref,
  className,
}: { items: FaqItem[]; title?: string; id?: string; intro?: string; whatsappHref?: string; className?: string }) {
  return (
    <section aria-labelledby={id} className={cn('section', className)}>
      <div className="site-wrap grid gap-6 lg:gap-16 min-[900px]:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
        <div className="min-[900px]:sticky min-[900px]:top-[calc(var(--header-h)+40px)] min-[900px]:self-start">
          <p className="pill-label mb-4">FAQ</p>
          <h2 id={id} className="max-w-[14ch] heading-2">{title}</h2>
          {intro && <p className="mt-6 max-w-[36ch] text-lead text-muted">{intro}</p>}
        </div>
        {items.length > 0 ? <FaqList items={items} /> : <FaqEmpty whatsappHref={whatsappHref} />}
      </div>
    </section>
  );
}
