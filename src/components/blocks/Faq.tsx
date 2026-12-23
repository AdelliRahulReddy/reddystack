import Link from 'next/link';
import { cn } from '@/lib/utils';

export type FaqItem = { id?: string | number; question: string; answer: string };

// Number colours that pass 4.5:1 on white (design B dark accent variants).
export function FaqList({ items, openFirst = true, className }: { items: FaqItem[]; openFirst?: boolean; className?: string }) {
  return (
    <div className={cn('bento-surface relative rounded-[26px] border border-white/[0.09] bg-surface px-5 py-1 shadow-card sm:px-8', className)}>
      {items.map((f, i) => (
        <details key={f.id ?? f.question} open={openFirst && i === 0} className="border-b border-dashed border-white/[0.09] last:border-b-0">
          <summary className="flex min-h-11 cursor-pointer list-none items-center gap-4 py-4 [&::-webkit-details-marker]:hidden">
            <span aria-hidden="true" className="w-7 flex-none font-mono text-xs text-muted">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="flex-1 text-base font-semibold leading-snug text-text sm:text-lg">{f.question}</span>
            <span aria-hidden="true" className="faq-plus grid size-8 flex-none place-items-center rounded-full border border-white/15 text-base leading-none text-muted">+</span>
          </summary>
          <p className="-mt-1 mb-5 max-w-[62ch] pl-11 text-sm leading-relaxed text-muted">{f.answer}</p>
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

/** FAQ section: minimal monochrome heading and bento accordion list. */
export default function Faq({
  items,
  title = 'Questions people ask first',
  id = 'faq-title',
  intro,
  whatsappHref,
  openFirst = true,
  moreHref,
  className,
}: { items: FaqItem[]; title?: string; id?: string; intro?: string; whatsappHref?: string; openFirst?: boolean; moreHref?: string; className?: string }) {
  return (
    <section aria-labelledby={id} className={cn('section', className)}>
      <div className="site-wrap grid gap-6 md:gap-10 lg:gap-12 min-[900px]:grid-cols-[minmax(0,.75fr)_minmax(0,1.25fr)]">
        <div className="min-[900px]:sticky min-[900px]:top-24 min-[900px]:self-start">
          <span className="pill-label">Quick answers</span>
          <h2 id={id} tabIndex={-1} className="mt-3 max-w-[14ch] heading-2">{title}</h2>
          {intro && <p className="mt-4 max-w-[36ch] text-lead text-muted">{intro}</p>}
          {whatsappHref && items.length > 0 && (
            <div className="bento-surface mt-5 max-w-[320px] rounded-2xl border border-dashed border-white/15 bg-surface p-5 max-[899px]:hidden">
              <p className="text-sm leading-relaxed text-muted">Still curious? Ask Rahul directly on WhatsApp.</p>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-9 items-center gap-2 rounded-full border border-dashed border-white/25 bg-[#18181c] px-4 text-xs font-medium text-text hover:border-white/50">
                Ask a question <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </div>
        <div className="min-w-0">
          {items.length > 0 ? <FaqList items={items} openFirst={openFirst} /> : <FaqEmpty whatsappHref={whatsappHref} />}
          {moreHref && items.length > 0 && (
            <p className="mt-4 text-right"><Link href={moreHref} className="inline-flex min-h-10 items-center text-sm font-medium text-muted hover:text-text">See all FAQs ↗</Link></p>
          )}
        </div>
      </div>
    </section>
  );
}
