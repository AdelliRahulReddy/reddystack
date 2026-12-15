import Image from 'next/image';

import { ButtonLink, TextLink } from '@/components/blocks/ButtonLink';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import PageHero from '@/components/blocks/PageHero';
import portrait from '@/assets/img/hero/ab-hero-1.webp';
import { fillAt, TapedCard, Tick } from '@/components/blocks/Scrap';

const capabilities = ['Landing pages', 'Business websites', 'Local SEO', 'Google Business Profile', 'Meta ads management', 'Ad images', 'Enquiry tracking'];

const principles = [
  ['Enquiries, not activity', 'The work is judged by whether customers can reach you on WhatsApp, by phone, on Instagram or through a form, not by hours spent.'],
  ['Prices in public', 'Every service has a fixed public price. One time and monthly are always labelled, and ad spend is paid directly to Meta.'],
  ['One person answers', 'Rahul stays responsible for every decision, the quality of the work, and every reply.'],
  ['Yours to keep', "Your domain, hosting, ad accounts, tracking and business assets stay in your name."],
] as const;

const evidence = [
  ['Client work', 'The ReelsXpress booking platform and admin tools, built by Rahul as a freelancer in India. They sit on the Works page, apart from his own projects.', '/works', 'See client work'],
  ['Personal and demo builds', 'Every Portfolio page is labelled personal or demo work and says what was built and what is not claimed. The ReelsXpress landing-page concept is a separate demo.', '/portfolio', 'See the builds'],
  ['Not published yet', 'Client results, testimonials and ratings. They appear only when they are real and the client agrees. To speak to a past client, ask Rahul and he will check they are happy to talk.', '/contact?source=/about', 'Ask Rahul'],
] as const;

const quoteSteps = [
  ['Send a short brief', 'Use the form, email or WhatsApp. Share your website or Instagram link, what you want more of, and any budget or deadline.'],
  ['Get the quote in writing', 'Rahul replies with what you get, the price, what is not included and when you review it. An enquiry never starts paid work.'],
  ['Pay an advance to start', 'The advance books the work and the rest is paid on delivery. Updates are written, and your accounts stay in your name.'],
] as const;

// Owner decision pending on whether to keep the employer history (see the design report). Unchanged here.
const background = [
  ['2022 – 2025', 'Analyst', 'HCLTech · Olin project'],
  ['2025 – Present', 'Senior Analyst', 'HCLTech · Verizon project'],
  ['Apr 2026 – Present', 'Founder', 'ReddyStack'],
] as const;

/** About: who Rahul is, how he works, his background, and an enquiry step. */
export default function AboutView() {
  return (
    <>
      <PageHero
        crumbs={[{ name: 'Home', href: '/' }, { name: 'About' }]}
        title="Built and run by Rahul Reddy"
        intro="ReddyStack is a Hyderabad studio run by its founder, Rahul Reddy Adelli. It builds landing pages and business websites and runs monthly SEO and Meta ads, with every enquiry sent to your phone and public prices. It works remotely with businesses across India and, through country pages, in the UAE, US, UK, Canada and Singapore."
        actions={
          <>
            <ButtonLink href="/contact?source=/about">Talk to Rahul</ButtonLink>
            <TextLink href="/about/rahul-reddy-adelli">Full founder profile</TextLink>
            <TextLink href="/pricing">See the four packages</TextLink>
          </>
        }
        aside={
          <figure className="relative mx-auto max-w-[460px] rotate-2 bg-surface p-3 pb-4 shadow-card">
            <span aria-hidden="true" className="tape -top-3 left-10 -rotate-6" />
            <span aria-hidden="true" className="tape tape-blue -top-3 right-10 rotate-6" />
            <Image src={portrait} alt="Rahul Reddy Adelli, founder of ReddyStack" priority sizes="(max-width: 960px) 92vw, 460px" className="aspect-[7/6] w-full object-cover object-[center_25%]" />
            <figcaption className="hand mt-2 text-center text-xl">Rahul Reddy Adelli, Hyderabad</figcaption>
          </figure>
        }
      />

      <section aria-labelledby="how-title" className="section">
        <div className="site-wrap grid gap-8 lg:gap-20 min-[961px]:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
          <div>
            <p className="tag-box">the rules</p>
            <h2 id="how-title" className="mt-4 heading-2">How I work</h2>
            <div className="mt-6 grid gap-4 text-muted">
              <p>I start with your business, your customers and how they like to get in touch: WhatsApp, calls, Instagram messages or forms. Most businesses start with one package from the price list: a landing page, a business website, monthly SEO or monthly Meta ads management.</p>
              <p>Before work starts, we agree what you get, what it costs, what is not included, and when you review it. Updates are written, so you can catch up in a few minutes. No lead count, revenue or ranking is promised.</p>
              <p>Our own projects are always labelled as personal or demo work. Client results are published only when they are real and the client agrees.</p>
            </div>
            <p className="mt-8 mono-label text-label text-muted">What I do</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {capabilities.map((c, i) => <li key={c} className="zig px-5 py-2 mono-label text-label" style={{ background: fillAt(i).bg, color: fillAt(i).fg }}>{c}</li>)}
            </ul>
          </div>
          <TapedCard className="h-fit -rotate-1 px-6 py-4 sm:px-8">
            <ul>
              {principles.map(([title, body], i) => (
                <li key={title} className={`flex gap-4 py-5 ${i ? 'rule-soft' : ''}`}>
                  <Tick ring={fillAt(i).bg} className="mt-1 size-8" />
                  <div>
                    <h3 className="font-display text-title font-bold leading-tight tracking-[-0.015em]">{title}</h3>
                    <p className="mt-1.5 text-muted">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </TapedCard>
        </div>
      </section>

      <section aria-labelledby="real-title" className="section pt-0">
        <div className="site-wrap">
          <p className="tag-box">what is real</p>
          <h2 id="real-title" className="mt-4 heading-2">Client work, personal builds and demos</h2>
          <ul className="mt-6 grid gap-4 min-[861px]:grid-cols-3">
            {evidence.map(([title, body, href, label], i) => (
              <li key={title} className="flex flex-col border-l-4 bg-surface p-6 shadow-card" style={{ borderColor: fillAt(i).bg }}>
                <h3 className="font-display text-title font-bold leading-tight">{title}</h3>
                <p className="mt-2 flex-1 text-muted">{body}</p>
                <TextLink href={href} className="mt-4">{label}</TextLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="quote-title" className="section pt-0">
        <div className="site-wrap grid gap-8 min-[961px]:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)]">
          <div>
            <p className="tag-box">before you pay</p>
            <h2 id="quote-title" className="mt-4 heading-2">How to get a written quote</h2>
            <p className="mt-4 text-muted">One person answers and does the work, remotely from Hyderabad. There is no customer-facing office.</p>
          </div>
          <ol className="grid gap-3">
            {quoteSteps.map(([title, body], i) => (
              <li key={title} className="grid grid-cols-[auto_1fr] gap-4 bg-surface p-5 shadow-card">
                <span className="mono-label pt-0.5 text-xs font-bold text-muted">{String(i + 1).padStart(2, '0')}</span>
                <span><span className="block font-semibold text-text">{title}</span><span className="text-sm text-muted">{body}</span></span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="background-title" className="section">
        <div className="site-wrap grid gap-10 min-[761px]:grid-cols-2">
          <div>
            <p className="tag-box">work so far</p>
            <h2 id="background-title" className="mt-4 heading-2">Background</h2>
            <ol className="mt-6 grid gap-3">
              {background.map(([time, role, where]) => (
                <li key={time} className="border-l-4 border-yellow bg-surface p-6 shadow-card">
                  <p className="inline-block bg-note px-2 py-0.5 mono-label text-micro">{time}</p>
                  <p className="mt-2 font-display text-xl font-bold text-text">{role}</p>
                  <p className="text-sm text-muted">{where}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <p className="tag-box">still learning</p>
            <h2 className="mt-4 heading-2">Education</h2>
            <div className="mt-6 border-l-4 border-blue bg-surface p-6 shadow-card">
              <p className="inline-block bg-sky px-2 py-0.5 mono-label text-micro">2022 – Present</p>
              <p className="mt-2 font-display text-xl font-bold text-text">B.Sc. Design &amp; Computing (WILP)</p>
              <p className="text-sm text-muted">BITS Pilani</p>
            </div>
          </div>
        </div>
      </section>

      <EnquiryStep href="/contact?source=/about" />
    </>
  );
}
