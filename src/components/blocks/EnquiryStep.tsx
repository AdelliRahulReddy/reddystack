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
        <div className="bento-surface relative mx-auto max-w-[880px] overflow-hidden rounded-3xl border border-white/[0.09] bg-surface px-6 py-12 text-center shadow-card sm:px-14">
          <div aria-hidden="true" className="mx-auto mb-3 flex items-center justify-center gap-2 text-muted">
            <span className="text-xs">✦</span>
            <span className="pill-label">Let&apos;s talk</span>
          </div>
          <h2 id={id} className="mx-auto mt-2 max-w-[18ch] heading-2 text-balance">{title}</h2>
          <p className="mx-auto mt-4 max-w-[46ch] text-lead text-muted">{body}</p>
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
