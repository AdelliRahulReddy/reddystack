'use client';

import { useSettings } from '@/lib/useSettings';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { primaryCta } from '@/content/plainOffer';
import { ButtonLink, TextLink } from './ButtonLink';

type Props = {
  title?: string;
  body?: string;
  href?: string;
  label?: string;
  id?: string;
};

/**
 * The step every page ends on (design B "let's talk"): a taped white sheet
 * with a FREE stamp, one plain line, the main button (the same words as every
 * page's top action) and WhatsApp as the quiet alternative.
 */
export default function EnquiryStep({
  title = 'Get your free plan in one reply',
  body = 'Tell us about your business. Rahul replies with what fits and the exact price. No paid work starts.',
  href = '/contact',
  label = primaryCta,
  id = 'enquiry-step',
}: Props) {
  const settings = useSettings();
  return (
    <section aria-labelledby={id} className="section">
      <div className="site-wrap">
        <div className="relative mx-auto max-w-[880px] -rotate-[0.6deg] bg-surface px-6 py-12 text-center shadow-card sm:px-14">
          <span aria-hidden="true" className="tape -top-3 left-10 w-[90px] -rotate-6" />
          <span aria-hidden="true" className="tape tape-blue -top-3 right-10 w-[90px] rotate-[4deg]" />
          <div aria-hidden="true" className="absolute -top-6 right-4 hidden size-[86px] rotate-12 place-items-center rounded-full border-[3px] border-double border-orange bg-surface text-center text-[#C9481A] sm:grid">
            <span><span className="block font-display text-xl font-bold leading-none">FREE</span><span className="mt-1 block mono-label text-micro leading-tight tracking-normal">no obligation</span></span>
          </div>
          <p className="tag-box">let&apos;s talk</p>
          <p className="hand mt-3 text-2xl text-[#C9481A]">so, shall we?</p>
          <h2 id={id} className="mx-auto mt-2 max-w-[18ch] heading-2 text-balance">{title}</h2>
          <p className="mx-auto mt-5 max-w-[46ch] text-lead text-muted">{body}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <ButtonLink href={href} className="min-h-12">{label}</ButtonLink>
            <TextLink href={buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.')} external>
              Or chat on WhatsApp
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
