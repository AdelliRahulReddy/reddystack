import { homeServices, primaryCta } from '@/content/plainOffer';
import { ButtonLink } from '@/components/blocks/ButtonLink';
import LineIcon from '@/components/blocks/LineIcon';

/**
 * Homepage first screen (owner's word 2026-12-03: less information, no busy
 * picture): one short headline, one sentence, one button, and the four
 * services named in a quiet row. Server-rendered, nothing fades in.
 */
export default function HomeHero({ heading, intro, source }: { heading: string; intro: string; source: string }) {
  return (
    <section aria-labelledby="home-title" className="-mt-[calc(env(safe-area-inset-top,0px)+72px)] overflow-hidden">
      <div className="site-wrap flex flex-col items-center pb-20 pt-[calc(env(safe-area-inset-top,0px)+144px)] text-center min-[1024px]:min-h-[min(88svh,820px)] min-[1024px]:justify-center min-[1024px]:pb-24 min-[1024px]:pt-[calc(env(safe-area-inset-top,0px)+120px)]">
        <h1 id="home-title" className="max-w-[14ch] pb-[0.12em] text-balance heading-1 text-hero-gradient min-[1024px]:text-7xl min-[1024px]:leading-none">{heading}</h1>
        <p className="mt-6 max-w-[46ch] text-lead text-muted">{intro}</p>
        <ButtonLink href={`/contact?source=${source}`} className="mt-10 min-h-12 px-6 button-lg">
          {primaryCta} <LineIcon name="arrowRight" className="size-5" />
        </ButtonLink>
        <ul aria-label="What we run" className="mt-16 flex flex-wrap justify-center gap-x-8 gap-y-3">
          {homeServices.map((s) => (
            <li key={s.key} className="flex items-center gap-2 body-2 text-muted">
              <LineIcon name={s.icon} className="size-5 text-action-text" />
              {s.title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
