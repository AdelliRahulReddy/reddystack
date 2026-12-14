import { adManagement } from './serviceDetailData/adManagement';
import { creativeServices } from './serviceDetailData/creativeServices';
import { searchServices } from './serviceDetailData/searchServices';
import { softwareServices } from './serviceDetailData/softwareServices';
import type { StaticImageData } from 'next/image';

export type ServiceDetailPresentation = {
  showVisuals?: boolean;
  showSidebar?: boolean;
  faqTitle?: string;
  faqDescription?: string;
  faqHighlights?: string[];
  showFaqShapes?: boolean;
};

export type ServiceAnswerSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
};

export type ServiceProcessStep = {
  label: string;
  text: string;
};

export type ServiceDetail = {
  slug: string;
  path: string;
  updatedAt?: string;
  contactService?: string | null; // null opens a general enquiry without a preselection
  /** Live price-list slugs shown as cards and Offer schema; text may use {price:<slug>}. */
  priceSlugs?: string[];
  subtitle: string;
  title: string;
  /** Breadcrumb parent; defaults to Services. */
  crumbParent?: { name: string; path: string };
  /** Show the "prices in your currency" row linking to the country hubs. */
  currencyLinks?: boolean;
  /** Descriptive H1 for search; falls back to `title`. */
  heading?: string;
  introPrimary: string;
  introSecondary: string;
  overviewPrimary: string;
  overviewSecondary: string;
  features: string[];
  closingSummary: string;
  sideTitle: string;
  categories: string[];
  highlightTitle: [string, string];
  highlightText: string;
  metaTitle: string;
  metaDescription: string;
  heroImage: StaticImageData;
  supportingImages?: [StaticImageData, StaticImageData];
  presentation?: ServiceDetailPresentation;
  answerSections?: ServiceAnswerSection[];
  processTitle?: string;
  processSteps?: ServiceProcessStep[];
  pricingTitle?: string;
  pricingText?: string;
  finalCtaTitle?: string;
  finalCtaText?: string;
  relatedLinks?: { title: string; path: string }[];
  faqItems: {
    question: string;
    answer: string;
    some_features: string[];
  }[];
};

export const serviceDetailData: ServiceDetail[] = [
  ...adManagement,
  ...creativeServices,
  ...searchServices,
  ...softwareServices,
];

export const primaryServiceSlugs = ["meta-ads", "google-ads", "ad-creatives", "ugc-videos", "seo-websites", "seo-local-seo"];
export const primaryServices = primaryServiceSlugs.map((slug) => serviceDetailData.find((service) => service.slug === slug)!);

export function getServiceDetail(slug: string) {
  return serviceDetailData.find((service) => service.slug === slug);
}

export function getAdjacentServices(slug: string) {
  const services = primaryServiceSlugs.includes(slug) ? primaryServices : serviceDetailData.filter((service) => !primaryServiceSlugs.includes(service.slug));
  const currentIndex = services.findIndex((service) => service.slug === slug);

  if (currentIndex === -1) {
    return {
      previousService: null,
      nextService: null,
    };
  }

  const previousService =
    services[(currentIndex - 1 + services.length) % services.length];
  const nextService = services[(currentIndex + 1) % services.length];

  return {
    previousService,
    nextService,
  };
}
