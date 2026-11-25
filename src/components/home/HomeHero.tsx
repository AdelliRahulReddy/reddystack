import { heroLines, offerSentence, primaryCta } from '@/content/plainOffer';
import { ButtonLink } from '@/components/blocks/ButtonLink';
import LineIcon from '@/components/blocks/LineIcon';
import HeroCanvas from './HeroCanvas';

const proof = ['Run by Rahul Reddy, Hyderabad', 'Built for ReelsXpress and Manamantha', 'Every price public'];

/**
 * Homepage first screen: the outcome headline, one sentence with the price,
 * one action and three checks, beside the scroll story phone (HeroStory).
 * This column is server-rendered and never animates, so it paints at once.
 */
export default function HomeHero({ price }: { price?: string }) {
  return (
    <HeroCanvas>
      <p className="mb-6 inline-flex rounded-full bg-white/10 px-3 py-1 caption-1 text-white">Websites, ads and SEO for Indian businesses</p>
      <h1 id="home-title" className="max-w-[680px] text-balance heading-1 text-hero-gradient-dark [@media(min-width:1024px)_and_(max-height:760px)]:text-5xl">
        {heroLines[0]} {heroLines[1]}
      </h1>
      <p className="mt-6 max-w-[560px] text-lead text-[#D9D3E4]">
        {offerSentence}{price && <> One fixed price of <span className="font-semibold text-white">{price}</span>.</>}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <ButtonLink href="/contact?source=/" className="min-h-12 px-4 button-lg">
          {primaryCta} <LineIcon name="arrowRight" className="size-5" />
        </ButtonLink>
        <p className="caption-2 text-[#B9B2C6]">Free reply with a plan and a price.<br className="max-[480px]:hidden" /> No paid work starts.</p>
      </div>
      <ul className="mt-8 grid gap-3 min-[480px]:flex min-[480px]:flex-wrap min-[480px]:gap-x-6">
        {proof.map((p) => (
          <li key={p} className="flex items-center gap-2 body-5 text-white">
            <span aria-hidden="true" className="grid size-6 place-items-center rounded-full bg-highlight text-[#1f1d24]">
              <LineIcon name="check" className="size-4" />
            </span>
            {p}
          </li>
        ))}
      </ul>
    </HeroCanvas>
  );
}
