import Image from 'next/image';
import Link from 'next/link';

import portrait from '@/assets/img/hero/ab-hero-1.webp';
import { primaryCta } from '@/content/plainOffer';
import { ButtonLink, buttonOutline } from '@/components/blocks/ButtonLink';
import Breadcrumbs, { type Crumb } from '@/components/blocks/Breadcrumbs';
import { FramedWordmark } from '@/components/site/Wordmark';

const facts = ['Live in 7 days', 'Fixed price before we start', 'Your site and accounts stay yours'];
const factTints = ['bg-mint', 'bg-sand', 'bg-sky'];

/** Arrow pointing at the wordmark from either side (decorative). */
function Arrow({ flip }: { flip?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 30" className={`draw absolute top-1.5 h-[30px] w-10 max-[860px]:hidden ${flip ? '-right-10' : '-left-10'}`}>
      <path d={flip ? 'M38 2 Q20 4 6 24 M6 24 l9 -2 M6 24 l-1 -9' : 'M2 2 Q20 4 34 24 M34 24 l-9 -2 M34 24 l1 -9'} fill="none" stroke="#141414" strokeWidth="2" />
    </svg>
  );
}

/**
 * Homepage first screen (design B, owner's word 2026-12-06): a handwritten
 * hello, the framed wordmark with notes around it, the H1 (last words on a
 * drawn underline), one sentence, one button, the three plain facts (no
 * counters), a labelled example message and the founder's photo.
 * Server-rendered; the heading and sentence never animate in.
 */
export default function HomeHero({ heading, intro, source, crumbs, pricesHref }: { heading: string; intro: string; source: string; crumbs?: Crumb[]; pricesHref: string }) {
  const cut = heading.lastIndexOf(' ');
  return (
    <section aria-labelledby="home-title" className="relative overflow-hidden px-6 pb-16 pt-10 text-center lg:pb-20 lg:pt-10">
      {crumbs && <div className="flex justify-center"><Breadcrumbs crumbs={crumbs} /></div>}
      <p aria-hidden="true" className="hand text-[22px]">hello, we are</p>
      <svg aria-hidden="true" viewBox="0 0 60 10" className="draw mx-auto mt-0.5 block h-2.5 w-[60px]"><path d="M2 6 Q15 0 30 5 T58 4" fill="none" stroke="#141414" strokeWidth="2" /></svg>

      <div className="relative mt-5 inline-block">
        <span aria-hidden="true" className="bob absolute -left-[150px] -top-7 -rotate-[4deg] whitespace-nowrap rounded-lg bg-mint px-3 py-2 mono-label text-[11px] shadow-[0_3px_0_rgb(0_0_0/0.12)] max-[860px]:hidden">Fixed prices</span>
        <span aria-hidden="true" className="bob bob-slow absolute -right-[160px] -top-7 rotate-3 whitespace-nowrap rounded-lg bg-sand px-3 py-2 mono-label text-[11px] shadow-[0_3px_0_rgb(0_0_0/0.12)] max-[860px]:hidden">SEO + automation</span>
        <Arrow />
        <Arrow flip />
        {/* One line down to 320px phones: 12.5vw there, the 8.6vw desktop scale from 600px. */}
        <FramedWordmark className="whitespace-nowrap text-[clamp(40px,12.5vw,50px)] min-[600px]:text-[clamp(50px,8.6vw,100px)]" />
        <span aria-hidden="true" className="hand bob bob-slow absolute -bottom-12 -left-[110px] -rotate-3 whitespace-nowrap bg-yellow px-3.5 py-1.5 text-[19px] max-[860px]:hidden">websites + ads</span>
        <span aria-hidden="true" className="hand bob absolute -bottom-12 -right-[100px] rotate-2 whitespace-nowrap bg-mint px-3.5 py-1.5 text-[19px] max-[860px]:hidden">Hyderabad, IN</span>
      </div>

      <p className="mt-6 mono-label text-[11px]"><span aria-hidden="true" className="text-blue">● </span>Working with businesses across India and abroad</p>

      <h1 id="home-title" className="mx-auto mt-10 max-w-[18ch] text-balance heading-1 lg:mt-8">
        {heading.slice(0, cut)} <span className="scribble whitespace-nowrap">{heading.slice(cut + 1)}</span>
      </h1>
      <p className="mx-auto mt-5 max-w-[34rem] text-lead text-muted">{intro}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <ButtonLink href={`/contact?source=${source}`} className="min-h-12">{primaryCta}</ButtonLink>
        <Link href={pricesHref} className={buttonOutline}>{pricesHref.startsWith('#') ? 'See prices' : 'See our work'}</Link>
      </div>
      <ul aria-label="How we work" className="mt-8 flex flex-wrap justify-center gap-2">
        {facts.map((fact, i) => (
          <li key={fact} className={`zig px-5 py-2 mono-label text-[11px] ${factTints[i]}`}>{fact}</li>
        ))}
      </ul>

      {/* A sample of what the owner receives; labelled, never presented as a real message. */}
      <figure className="bob bob-slow absolute right-[4%] top-[70%] w-[190px] rotate-[5deg] bg-note p-3.5 text-left shadow-[0_10px_20px_rgb(0_0_0/0.14)] max-[1100px]:hidden">
        <span aria-hidden="true" className="tape tape-blue -top-2.5 left-1/2 -ml-7 h-[18px] w-14" />
        <figcaption className="mono-label text-[10px]">Example: WhatsApp</figcaption>
        <blockquote className="hand mt-1.5 text-lg leading-tight">&ldquo;Hi! Saw your ad, can I get a price?&rdquo;</blockquote>
      </figure>
      <figure className="bob absolute left-[5%] top-[66%] w-[150px] -rotate-6 bg-surface p-2 pb-2.5 shadow-[0_10px_20px_rgb(0_0_0/0.14)] max-[1100px]:hidden">
        <Image src={portrait} alt="Rahul Reddy, founder of ReddyStack" sizes="150px" className="aspect-[4/5] w-full object-cover object-[50%_22%]" />
        <figcaption className="hand mt-1 text-center text-[15px]">your one contact</figcaption>
      </figure>
    </section>
  );
}
