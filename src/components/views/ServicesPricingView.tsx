import Link from 'next/link';

import { AccentCard, tiltAt } from '@/components/blocks/Scrap';

import { ButtonLink } from '@/components/blocks/ButtonLink';
import type { Service } from '@/types/database';
import ServiceCardFacts from '@/components/blocks/ServiceCardFacts';

/**
 * Every active service as a card: price, billing label, what is included and
 * not, and delivery time, all read from the DB. A comparison guide can also
 * link directly to an enquiry with the selected package and source.
 */
export default function ServicesPricingView({ services, enquirySource }: { services: Service[]; enquirySource?: string }) {
  return (
    <div className="site-wrap">
      {/* Two or four cards sit in pairs; three columns only when rows fill evenly enough. */}
      <div className={`grid gap-x-7 gap-y-10 min-[760px]:grid-cols-2 ${services.length === 2 || services.length === 4 ? '' : 'min-[1100px]:grid-cols-3'}`}>
        {services.map((service, i) => (
          <AccentCard key={service.id} as="article" fill={i} tilt={tiltAt(i)} label={service.billing_type === 'monthly' ? 'Monthly' : 'One time'}>
            <h3 className="font-display text-3xl font-bold leading-tight tracking-[-0.02em]">{service.name}</h3>
            <p className="mt-2 text-muted">{service.description}</p>
            <div className="mt-6 flex-1">
              <ServiceCardFacts service={service} />
            </div>
            {enquirySource && (
              <ButtonLink className="mt-6 self-start" href={`/contact?${new URLSearchParams({ service: service.slug, source: enquirySource })}`}>
                Get a {service.name.toLowerCase()} quote
              </ButtonLink>
            )}
            <Link
              href={`/calculator?pick=${service.slug}`}
              className="rule-dash mt-6 flex min-h-11 items-center justify-between gap-3 pt-3 mono-label text-xs text-text hover:text-white"
            >
              <span className="whitespace-nowrap">{enquirySource ? 'See in calculator' : 'Add this to my price'}</span>
              <span aria-hidden="true" className="whitespace-nowrap text-xs text-muted max-[400px]:hidden">{enquirySource ? '→' : 'tick it →'}</span>
            </Link>
          </AccentCard>
        ))}
      </div>
    </div>
  );
}
