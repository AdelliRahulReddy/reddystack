import { offerIncludes, planLabel, primaryCta } from '@/content/plainOffer';
import { formatInr } from '@/lib/money';
import type { Bundle } from '@/types/database';
import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import SectionHead from '@/components/blocks/SectionHead';
import ExampleEnquiryPage from '@/components/explain/ExampleEnquiryPage';
import ExampleMessage from '@/components/explain/ExampleMessage';
import ExampleReport from '@/components/explain/ExampleReport';
import ExampleViewer from '@/components/explain/ExampleViewer';
import LineIcon from '@/components/blocks/LineIcon';

const check = <LineIcon name="check" className="size-4" />;

/**
 * The lead offer as a flat purple panel: what is included on the left, a
 * white price card with the one action and the promise on the right, then
 * three tap to open examples. Price and promise come from the bundles row; the plan
 * shows its display label.
 */
export default function OfferSection({ bundle, id = 'offer', showPromise = true, source = '/pricing' }: { bundle: Bundle; id?: string; showPromise?: boolean; source?: string }) {
  const price = formatInr(bundle.fixed_price);
  const promise = showPromise && bundle.guarantee_text;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section scroll-mt-[calc(var(--header-h)+8px)]">
      <div className="site-wrap">
        <div className="band-brand rounded-3xl p-6 lg:p-16">
          <div className="grid items-center gap-10 min-[1025px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
            <div>
              <p className="inline-flex rounded-full bg-highlight px-3 py-1 caption-1 text-[#1f1d24]">The {planLabel}</p>
              <h2 id={`${id}-title`} className="mt-6 max-w-[16ch] heading-2">Everything you need to get enquiries</h2>
              <ul className="mt-8 grid gap-x-8 gap-y-6 min-[600px]:grid-cols-2">
                {offerIncludes.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span aria-hidden="true" className="grid size-6 flex-none place-items-center rounded-full bg-highlight text-[#1f1d24]">{check}</span>
                    <span>
                      <span className="block body-1">{item.title}</span>
                      <span className="mt-1 block body-6">{item.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="band-light card-soft p-6 lg:p-10">
              <p className="caption-1 text-muted">One time price</p>
              <p className="mt-2 heading-2 tabular-nums">{price}</p>
              <p className="mt-3 body-6 text-muted">Ad spend is extra, paid directly to Meta.</p>
              <ButtonLink href={`/contact?source=${source}`} className="mt-6 min-h-12 w-full button-lg">{primaryCta}</ButtonLink>
              <p className="mt-3 text-center body-6 text-muted">Or <TextLink href={`/calculator?pick=${bundle.slug}`} className="body-6">work out your price</TextLink>. No paid work starts.</p>
              {promise && (
                <div className="mt-6 flex gap-3 rounded-2xl bg-surface-2 p-4">
                  <span aria-hidden="true" className="grid size-6 flex-none place-items-center rounded-full bg-action text-white">{check}</span>
                  <div className="body-6">
                    <h3 id={`${id}-promise`} className="font-sans body-4">Our promise</h3>
                    <p className="mt-1">{bundle.guarantee_text}</p>
                    <p className="mt-2"><TextLink href="/process" className="body-6">How a project runs</TextLink></p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 lg:mt-16">
          <SectionHead center eyebrow="Examples" title="See what you get" intro="Tap any example to open it large." className="mb-6 lg:mb-8" />
          <div className="grid gap-4 min-[640px]:grid-cols-3">
            <ExampleViewer title="Your enquiry page"><ExampleEnquiryPage /></ExampleViewer>
            <ExampleViewer title="An enquiry arriving"><ExampleMessage /></ExampleViewer>
            <ExampleViewer title="Your weekly report"><ExampleReport /></ExampleViewer>
          </div>
        </div>
      </div>
    </section>
  );
}
