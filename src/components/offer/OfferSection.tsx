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
 * shows its display label. The homepage uses the charcoal panel (`dark`) with
 * its risk list (`risks`) inside and no examples, so the page has one dark band.
 */
export default function OfferSection({ bundle, id = 'offer', showPromise = true, source = '/pricing', dark = false, risks, examples = true }: { bundle: Bundle; id?: string; showPromise?: boolean; source?: string; dark?: boolean; risks?: string[]; examples?: boolean }) {
  const price = formatInr(bundle.fixed_price);
  const promise = showPromise && bundle.guarantee_text;
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section scroll-mt-[calc(var(--header-h)+8px)]">
      <div className="site-wrap">
        <div className={`${dark ? 'band-dark' : 'band-brand'} relative p-6 shadow-card lg:p-16`}>
          <span aria-hidden="true" className="tape tape-clear -top-2.5 left-16 -rotate-3" />
          <div className={`grid gap-10 min-[1025px]:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] ${dark ? "items-start" : "items-center"}`}>
            <div>
              <p className="pill-label">The {planLabel}</p>
              <h2 id={`${id}-title`} className="mt-6 max-w-[16ch] heading-2">Everything you need to get enquiries</h2>
              <ul className="mt-8 grid gap-x-8 gap-y-6 min-[600px]:grid-cols-2">
                {offerIncludes.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span aria-hidden="true" className="grid size-6 flex-none place-items-center rounded-full border-2 border-current bg-highlight text-[#141414]">{check}</span>
                    <span>
                      <span className="block body-1">{item.title}</span>
                      <span className="mt-1 block body-6">{item.body}</span>
                    </span>
                  </li>
                ))}
              </ul>
              {risks && risks.length > 0 && (
                <div className="mt-10 border-t border-edge pt-8">
                  <h3 className="heading-6">Your risk is covered</h3>
                  <ul className="mt-4 grid gap-3">
                    {risks.map((r) => (
                      <li key={r} className="flex items-start gap-3 body-3 text-muted">
                        <span aria-hidden="true" className="mt-0.5 grid size-5 flex-none place-items-center rounded-full border border-highlight text-action-text"><LineIcon name="check" className="size-3" /></span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="band-light card-soft rounded-2xl border border-white/[0.09] p-6 lg:p-10">
              <p className="caption-1 text-muted">One time price</p>
              <p className="mt-2 heading-2 tabular-nums">{price}</p>
              <p className="mt-3 body-6 text-muted">Ad spend is extra, paid directly to Meta.</p>
              <ButtonLink href={`/contact?source=${source}`} className="mt-6 min-h-12 w-full">{primaryCta}</ButtonLink>
              <p className="mt-3 text-center body-6 text-muted">Or <TextLink href={`/calculator?pick=${bundle.slug}`} className="body-6">work out your price</TextLink>. No paid work starts.</p>
              {promise && (
                <div className="mt-6 flex gap-3 bg-note p-4">
                  <span aria-hidden="true" className="grid size-6 flex-none place-items-center rounded-full bg-action text-action-ink">{check}</span>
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

        {examples && <div className="mt-10 lg:mt-16">
          <SectionHead center eyebrow="Examples" title="See what you get" intro="Tap any example to open it large." className="mb-6 lg:mb-8" />
          <div className="grid gap-4 min-[640px]:grid-cols-3">
            <ExampleViewer title="Your enquiry page"><ExampleEnquiryPage /></ExampleViewer>
            <ExampleViewer title="An enquiry arriving"><ExampleMessage /></ExampleViewer>
            <ExampleViewer title="Your weekly report"><ExampleReport /></ExampleViewer>
          </div>
        </div>}
      </div>
    </section>
  );
}
