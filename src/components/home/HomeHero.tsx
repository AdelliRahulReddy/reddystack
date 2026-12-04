import Image from 'next/image';

import heroScene from '@/assets/img/home/hero.webp';
import { primaryCta } from '@/content/plainOffer';
import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import Breadcrumbs, { type Crumb } from '@/components/blocks/Breadcrumbs';
import LineIcon from '@/components/blocks/LineIcon';

const facts = ['Live in 7 days', 'Fixed price before we start', 'Your site and accounts stay yours'];

/**
 * Homepage first screen (owner's word 2026-12-04, Swift-style reference):
 * headline left with its last word in purple, one sentence, one button, three
 * plain facts (no counters), and one generated 3D scene on the right.
 * Server-rendered; the heading and picture never fade in.
 */
export default function HomeHero({ heading, intro, source, crumbs }: { heading: string; intro: string; source: string; crumbs?: Crumb[] }) {
  const cut = heading.lastIndexOf(' ');
  return (
    <section aria-labelledby="home-title" className="-mt-[calc(env(safe-area-inset-top,0px)+72px)] overflow-hidden">
      <div className="site-wrap grid items-center gap-10 pb-16 pt-[calc(env(safe-area-inset-top,0px)+120px)] min-[1024px]:min-h-[min(92svh,860px)] min-[1024px]:grid-cols-[minmax(0,11fr)_minmax(0,13fr)] min-[1024px]:gap-6 min-[1024px]:pb-20">
        <div>
          {crumbs && <Breadcrumbs crumbs={crumbs} />}
          <h1 id="home-title" className="max-w-[13ch] text-balance heading-1 min-[1024px]:text-7xl min-[1024px]:leading-[0.95]">
            {heading.slice(0, cut)} <span className="text-action">{heading.slice(cut + 1)}</span>
          </h1>
          <p className="mt-6 max-w-[42ch] text-lead text-muted">{intro}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ButtonLink href={`/contact?source=${source}`} className="min-h-12 px-6 button-lg">
              {primaryCta} <LineIcon name="arrowRight" className="size-5" />
            </ButtonLink>
            <TextLink href="/works">See our work</TextLink>
          </div>
          <ul aria-label="How we work" className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-edge pt-6">
            {facts.map((fact) => (
              <li key={fact} className="flex items-center gap-2 body-2">
                <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-surface-2 text-action-text">
                  <LineIcon name="check" className="size-4" />
                </span>
                {fact}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative max-[1023px]:mx-auto max-[1023px]:w-full max-[1023px]:max-w-[560px]">
          <Image
            src={heroScene}
            alt="A small shop with a laptop showing its website and a phone receiving customer messages"
            priority
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="img-fade w-full"
          />
          {/* A sample of what the owner receives; labelled, never presented as a real message. */}
          <figure className="absolute bottom-[6%] left-0 w-[min(272px,72%)] rounded-2xl bg-surface p-4 shadow-float min-[1024px]:left-[2%]">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="grid size-9 flex-none place-items-center rounded-full bg-[#25d366] text-white">
                <LineIcon name="whatsapp" className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="body-4">New enquiry</p>
                <p className="caption-5 text-muted">From your Google listing</p>
              </div>
              <span className="ml-auto rounded-full bg-surface-2 px-2 py-0.5 caption-4 text-action-text">Example</span>
            </div>
            <blockquote className="mt-3 rounded-xl bg-ground px-3 py-2 body-6">Hi, can I get a price for a new website?</blockquote>
          </figure>
        </div>
      </div>
    </section>
  );
}
