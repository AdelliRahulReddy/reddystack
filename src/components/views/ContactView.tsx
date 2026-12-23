import Image from 'next/image';

import ContactForm from '@/components/contact/ContactForm';
import PageHero from '@/components/blocks/PageHero';
import { TextLink } from '@/components/blocks/ButtonLink';
import type { EnquiryChoice } from '@/lib/enquiryChoices';
import { buildWhatsAppLink, formatPhone } from '@/lib/whatsapp';
import type { AppSettings } from '@/types/database';
import portrait from '@/assets/img/hero/rahul-avatar.webp';
import { TapedCard, TickList } from '@/components/blocks/Scrap';

const include = [
  'Your business and city',
  'Your website, Instagram or Google profile link',
  'What you want more of: WhatsApp chats, calls, messages or form fills',
  'What you have already tried',
  'Any budget or deadline',
];

const next = [
  { t: 'Rahul reads it', d: 'The person who replies is the person who does the work.' },
  { t: 'A reply by email, WhatsApp or phone', d: 'To understand your business and how your customers like to get in touch.' },
  { t: 'A written quote', d: 'The service from the price list that fits, or an honest "not yet". It states what is included, what is not and when you review it, before you pay anything.' },
];

type Props = { choices: EnquiryChoice[]; settings: AppSettings; initialServices: string[]; estimate: boolean; sourcePage: string; initialMessage?: string };

/** Contact: the enquiry form, with WhatsApp, phone and email as direct alternatives. */
export default function ContactView({ choices, settings, initialServices, estimate, sourcePage, initialMessage }: Props) {
  const whatsapp = buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.');
  const emailFirst = /^\/us(?:\/|$)/.test(sourcePage);
  const phone = `+${settings.whatsapp_number}`;

  return (
    <>
      <PageHero
        title="Tell us what you want more of"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Contact' }]}
        intro={emailFirst ? 'Send the form or email Rahul Reddy directly for a written quote in USD. You can leave your phone number blank. There is no charge to enquire.' : <>Fill the short form, email or message Rahul Reddy on WhatsApp for a written quote. An enquiry is free and does not start paid work.</>}
      />
      <section className="section pt-0">
        <div className="site-wrap grid grid-cols-1 gap-6 lg:gap-10 min-[1025px]:grid-cols-[minmax(0,1.35fr)_minmax(300px,.65fr)]">
          <div className="bento-surface relative rounded-3xl border border-white/[0.09] bg-surface p-5 shadow-card sm:p-8 lg:p-10">
            <ContactForm choices={choices} initialServices={initialServices} estimate={estimate} sourcePage={sourcePage} whatsappNumber={settings.whatsapp_number} initialMessage={initialMessage} />
          </div>

          <aside className="grid grid-cols-1 content-start gap-6" aria-label="Other ways to reach Rahul">
            <div className="bento-surface rounded-2xl border border-white/[0.09] bg-surface p-6 shadow-card">
              <div className="flex items-center gap-4">
                <Image src={portrait} alt="Rahul Reddy Adelli" sizes="64px" className="size-16 rounded-2xl border border-white/15 object-cover object-[center_25%] grayscale contrast-125" />
                <div>
                  <p className="font-display text-xl font-bold text-text">Rahul Reddy</p>
                  <p className="text-small text-muted">Based in Hyderabad, working with clients in India and abroad</p>
                </div>
              </div>
              <a href={emailFirst ? `mailto:${settings.email}` : whatsapp} target={emailFirst ? undefined : '_blank'} rel="noreferrer" className="btn mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-action px-6 mono-label text-xs font-semibold text-action-ink transition-colors hover:bg-action-hover">
                {emailFirst ? 'Email Rahul' : 'Chat on WhatsApp'} <span aria-hidden="true">↗</span>
              </a>
              <p className="mt-4 grid gap-1 text-sm">
                <TextLink href={`tel:${phone}`}>Call {formatPhone(phone)}</TextLink>
                {emailFirst ? <TextLink href={whatsapp}>Chat on WhatsApp</TextLink> : <TextLink href={`mailto:${settings.email}`} className="break-all">{settings.email}</TextLink>}
              </p>
            </div>

            <div className="bento-surface rounded-2xl border border-white/[0.09] bg-surface p-6 shadow-card">
              <h2 className="font-display text-xl font-bold text-text">Worth including</h2>
              <TickList items={include} className="mt-3 gap-2 text-sm" />
              <p className="mt-3 text-small text-muted">You do not need to know which service you need first.</p>
            </div>

            <TapedCard className="p-6">
              <h2 className="font-display text-xl font-bold text-text">What happens next</h2>
              <ol className="mt-3 grid gap-3">
                {next.map((n, i) => (
                  <li key={n.t} className="grid grid-cols-[auto_1fr] gap-3">
                    <span className="mono-label pt-0.5 text-xs font-bold text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <span><span className="block font-semibold text-text">{n.t}</span><span className="text-sm text-muted">{n.d}</span></span>
                  </li>
                ))}
              </ol>
            </TapedCard>
          </aside>
        </div>
      </section>
    </>
  );
}
