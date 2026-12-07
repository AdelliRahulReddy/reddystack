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
  { t: 'A clear plan and price', d: 'The main offer, one service from the price list, or an honest "not yet".' },
];

type Props = { choices: EnquiryChoice[]; settings: AppSettings; initialService: string; sourcePage: string; initialMessage?: string };

/** Contact: the enquiry form, with WhatsApp, phone and email as direct alternatives. */
export default function ContactView({ choices, settings, initialService, sourcePage, initialMessage }: Props) {
  const whatsapp = buildWhatsAppLink(settings.whatsapp_number, 'Hi, I want more enquiries for my business.');
  const phone = `+${settings.whatsapp_number}`;

  return (
    <>
      <PageHero
        title="Tell us what you want more of"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Contact' }]}
        intro={<>Fill the short form, or message Rahul on WhatsApp. An enquiry does not start paid work.</>}
      />
      <section className="section pt-0">
        <div className="site-wrap grid gap-8 lg:gap-16 min-[1025px]:grid-cols-[minmax(0,1.35fr)_minmax(300px,.65fr)]">
          <div className="relative bg-surface p-6 pt-12 shadow-card lg:p-12 lg:pt-14">
            <span aria-hidden="true" className="tape -top-3 left-12 -rotate-3" />
            <span aria-hidden="true" className="tape tape-blue -top-3 right-12 rotate-3" />
            <p aria-hidden="true" className="hand absolute right-6 top-4 rotate-3 text-xl text-[#C9481A]">takes 2 minutes ✓</p>
            <ContactForm choices={choices} initialService={initialService} sourcePage={sourcePage} whatsappNumber={settings.whatsapp_number} initialMessage={initialMessage} />
          </div>

          <aside className="grid content-start gap-8" aria-label="Other ways to reach Rahul">
            <div className="rotate-1 bg-surface p-6 shadow-card" style={{ borderTop: '4px solid #1FA76A' }}>
              <div className="flex items-center gap-4">
                <Image src={portrait} alt="Rahul Reddy Adelli" sizes="64px" className="size-16 rounded-full border-2 border-text object-cover object-[center_25%]" />
                <div>
                  <p className="font-display text-xl font-bold text-text">Rahul Reddy</p>
                  <p className="text-small text-muted">Based in Hyderabad, working with clients in India and abroad</p>
                </div>
              </div>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="btn mt-6 inline-flex min-h-12 w-full items-center justify-center gap-3 border-2 border-text bg-[#25d366] px-6 mono-label text-xs text-text hover:bg-[#1fb757]">
                Chat on WhatsApp
              </a>
              <p className="mt-4 grid gap-1 text-sm">
                <TextLink href={`tel:${phone}`}>Call {formatPhone(phone)}</TextLink>
                <TextLink href={`mailto:${settings.email}`} className="break-all">{settings.email}</TextLink>
              </p>
            </div>

            <div className="note relative -rotate-1 p-6">
              <span aria-hidden="true" className="tape tape-clear -top-2.5 left-[40%] h-5 w-[60px]" />
              <h2 className="font-display text-xl font-bold">Worth including</h2>
              <TickList items={include} className="mt-3 gap-2 text-sm" />
              <p className="mt-3 text-small text-text">You do not need to know which service you need first.</p>
            </div>

            <TapedCard className="rotate-1 p-6 pt-7">
              <h2 className="font-display text-xl font-bold">What happens next</h2>
              <ol className="mt-3 grid gap-3">
                {next.map((n, i) => (
                  <li key={n.t} className="grid grid-cols-[auto_1fr] gap-3">
                    <span className="font-display text-2xl font-bold leading-none" style={{ color: ['#C9481A', '#2D5BE3', '#137A4C'][i] }}>{String(i + 1).padStart(2, '0')}</span>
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
