import { cn } from '@/lib/utils';

export type FaqItem = { id?: string | number; question: string; answer: string };

// Number colours that pass 4.5:1 on white (design B dark accent variants).
const NUMBER_COLOURS = ['#C9481A', '#2D5BE3', '#137A4C', '#C2306A', '#8A6A00', '#7B4DF0', '#141414'];

/**
 * Questions on one numbered sheet, built on native <details>, so answers stay
 * in the HTML for search and FAQ schema, and open without JavaScript.
 */
export function FaqList({ items, openFirst = true, className }: { items: FaqItem[]; openFirst?: boolean; className?: string }) {
  return (
    <div className={cn('relative bg-surface px-5 py-2 shadow-card sm:px-10', className)}>
      <span aria-hidden="true" className="tape -top-3 right-12 rotate-[5deg]" />
      {items.map((f, i) => (
        <details key={f.id ?? f.question} open={openFirst && i === 0} className="border-b-[1.5px] border-dashed border-[#c9c4ba] last:border-b-0">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-4 py-5 [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="w-8 flex-none font-display text-xl font-semibold italic" style={{ color: NUMBER_COLOURS[i % NUMBER_COLOURS.length] }}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="flex-1 font-display text-lg font-semibold leading-snug tracking-[-0.01em] sm:text-xl">{f.question}</span>
            <span aria-hidden="true" className="faq-plus grid size-8 flex-none place-items-center rounded-full border-[1.5px] border-text text-lg leading-none">+</span>
          </summary>
          <p className="-mt-2 mb-6 max-w-[62ch] pl-12 body-3 leading-relaxed text-muted">{f.answer}</p>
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

/** FAQ section: heading and a "still curious" note left, the numbered sheet right. */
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
      <div className="site-wrap grid gap-10 lg:gap-12 min-[900px]:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)]">
        <div className="min-[900px]:sticky min-[900px]:top-24 min-[900px]:self-start">
          <p className="tag-box mb-4">quick answers</p>
          <h2 id={id} className="max-w-[14ch] heading-2">{title}</h2>
          {intro && <p className="mt-6 max-w-[36ch] text-lead text-muted">{intro}</p>}
          {whatsappHref && items.length > 0 && (
            <div className="note mt-8 max-w-[320px] -rotate-2 p-5">
              <span aria-hidden="true" className="tape tape-blue -top-2.5 left-1/2 -ml-8 w-16" />
              <p className="hand text-[22px] leading-snug">still curious? ask Rahul on WhatsApp, real answers in plain words.</p>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn mt-4 inline-flex min-h-11 items-center gap-3 border-2 border-text bg-green py-1.5 pl-1.5 pr-4 mono-label text-[11px] text-text">
                <span aria-hidden="true" className="btn-ic size-7 bg-text">↗</span>Ask a question
              </a>
            </div>
          )}
        </div>
        {items.length > 0 ? <FaqList items={items} /> : <FaqEmpty whatsappHref={whatsappHref} />}
      </div>
    </section>
  );
}
