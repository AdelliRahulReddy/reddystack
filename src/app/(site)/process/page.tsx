import type { Metadata } from 'next';

import EnquiryStep from '@/components/blocks/EnquiryStep';
import PageHero from '@/components/blocks/PageHero';
import automationScene from '@/assets/img/home/automation.webp';
import ProcessView from '@/components/views/ProcessView';
import { buildBreadcrumbSchema, buildPageMetadata } from '@/data/siteConfig';
import { DEFAULT_SETTINGS, getSettings } from '@/lib/settings';
import { getDb } from '@/lib/db';

export const metadata: Metadata = buildPageMetadata('process');

const ProcessPage = async () => {
  const client = await getDb();
  const settings = await getSettings(client);
  const advancePercent = settings?.advance_percent ?? DEFAULT_SETTINGS.advance_percent;

  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Process', path: '/process' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageHero
        title="What happens after you enquire"
        crumbs={[{ name: 'Home', href: '/' }, { name: 'Process' }]}
        intro={<>Four steps, written updates, no daily calls needed. You always know what is done and what comes next.</>}
        scene={{ src: automationScene, alt: 'Forms, chats and calls flowing into one phone' }}
      />
      <ProcessView advancePercent={advancePercent} />
      <EnquiryStep href="/contact?source=/process" />
    </>
  );
};

export default ProcessPage;
