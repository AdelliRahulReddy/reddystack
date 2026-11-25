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
 * The step every page ends on, as a flat purple panel: one plain line, one
 * lime button to enquire (the same words as every page's top action), WhatsApp as the quiet alternative. Text on
 * purple is white only (the band scope sets it).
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
        <div className="band-brand grid items-end gap-x-10 gap-y-8 rounded-3xl p-6 lg:gap-x-24 lg:p-16 min-[961px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <p className="inline-flex rounded-full bg-highlight px-3 py-1 caption-1 text-[#1f1d24]">Free first reply</p>
            <h2 id={id} className="mt-6 max-w-[16ch] heading-2">{title}</h2>
          </div>
          <div>
            <p className="max-w-[44ch] text-lead">{body}</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <ButtonLink href={href} className="min-h-12 px-4 button-lg">{label}</ButtonLink>
              <TextLink href={buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.')} external>
                Or chat on WhatsApp
              </TextLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
