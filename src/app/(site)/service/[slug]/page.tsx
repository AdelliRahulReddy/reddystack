import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import ServiceDetailView from '@/components/views/ServiceDetailView';
import {
  getAdjacentServices,
  getServiceDetail,
  serviceDetailData,
} from '@/data/ServiceDetailData';
import {
  buildBreadcrumbSchema,
  buildCanonicalUrl,
  buildFAQPageSchema,
  buildOpenGraph,
  buildSeoImage,
  buildServiceSchema,
  buildTwitterCard,
} from '@/data/siteConfig';
import { loadActiveServices } from '@/lib/pricedIntentPage';
import { fillPriceText } from '@/lib/priceText';

/** The service with {price:slug} filled from the price list, plus the price cards it lists. */
async function loadPricedService(slug: string) {
  const base = getServiceDetail(slug);
  if (!base) return null;
  if (!base.priceSlugs) return { service: base, prices: [] };
  const services = await loadActiveServices();
  const order = base.priceSlugs;
  return {
    service: fillPriceText(base, services),
    prices: (services ?? []).filter((s) => order.includes(s.slug)).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug)),
  };
}

type ServiceDetailPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return serviceDetailData.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = (await loadPricedService(slug))?.service;

  if (!service) {
    return {
      title: 'Service | ReddyStack',
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalUrl = buildCanonicalUrl(service.path);

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    openGraph: buildOpenGraph({
      title: service.metaTitle,
      description: service.metaDescription,
      url: canonicalUrl,
      images: [buildSeoImage(service.heroImage, service.title)],
    }),
    twitter: buildTwitterCard({
      title: service.metaTitle,
      description: service.metaDescription,
      images: [buildSeoImage(service.heroImage, service.title)],
    }),
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

const ServiceDetailPage = async ({ params }: ServiceDetailPageProps) => {
  const { slug } = await params;
  const priced = await loadPricedService(slug);

  if (!priced) {
    notFound();
  }
  const { service, prices } = priced;

  const { previousService, nextService } = getAdjacentServices(slug);

  if (!previousService || !nextService) {
    notFound();
  }

  const serviceSchema = buildServiceSchema(service, prices);
  const faqSchema = buildFAQPageSchema(service.faqItems, service.path);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/service' },
    { name: service.title, path: service.path },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <ServiceDetailView service={service} previous={previousService} next={nextService} prices={prices} />
    </>
  );
};

export default ServiceDetailPage;
