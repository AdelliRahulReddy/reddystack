import type { Metadata } from 'next';

import PageHero from '@/components/blocks/PageHero';
import FaqBlock from '@/components/blocks/Faq';
import ContentUnavailable from '@/components/blocks/ContentUnavailable';
import { buildBreadcrumbSchema, buildFAQPageSchema, buildPageMetadata } from '@/data/siteConfig';
import EnquiryStep from '@/components/blocks/EnquiryStep';
import { listFaqs } from '@/lib/faqs';
import { defaultFaqs } from '@/content/plainOffer';
import { DEFAULT_SETTINGS, getSettings } from '@/lib/settings';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { getDb } from '@/lib/db';
import { listActiveServices } from '@/lib/services';
import { fillPriceText } from '@/lib/priceText';

export const metadata: Metadata = buildPageMetadata('faq');

const FaqPage = async () => {
  const client = await getDb();
  const [faqs, settings, services] = await Promise.all([listFaqs(client), getSettings(client), listActiveServices(client)]);
  const whatsappHref = buildWhatsAppLink((settings ?? DEFAULT_SETTINGS).whatsapp_number, 'Hi, I have a question about ReddyStack.');

  const dbItems = (faqs ?? []).map((faq) => ({ id: faq.id, question: faq.question, answer: faq.answer }));
  const items = dbItems.length > 0 ? dbItems : fillPriceText(defaultFaqs.map((f) => ({ question: f.question, answer: f.answer })), services);

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ]);
  const faqSchema = buildFAQPageSchema(items, '/faq');

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {faqs && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <PageHero
        title="Questions, answered plainly"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'FAQ' }]}
        intro={<>What it costs, how long it takes, what you get, and what happens after you pay.</>}
      />
      {faqs ? (
        <FaqBlock
          items={items}
          title="Before you get in touch"
          id="faq-title"
          whatsappHref={whatsappHref}
          className="pb-16 lg:pb-24 pt-0"
        />
      ) : (
        <ContentUnavailable />
      )}
      <EnquiryStep href="/contact?source=/faq" />
    </>
  );
};

export default FaqPage;
