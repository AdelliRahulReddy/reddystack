import { websiteBudgets } from './intentLandingPages/websiteBudgets';
import { applicationBuilds } from './intentLandingPages/applicationBuilds';
import { websitePlanning } from './intentLandingPages/websitePlanning';
import { startupWebsites } from './intentLandingPages/startupWebsites';
import { paidSearchAudits } from './intentLandingPages/paidSearchAudits';
import { localServices } from './intentLandingPages/localServices';
import type { Metadata } from "next";
import type { StaticImageData } from "next/image";

import {
  buildCanonicalUrl,
  buildOpenGraph,
  buildSeoImage,
  buildTwitterCard,
  schemaIds,
} from "@/data/siteConfig";
import type { ServiceDetail } from "@/data/ServiceDetailData";
import { getPortfolioProject } from "@/data/PortfolioProjectsData";
import { getBlogPost } from "@/data/BlogPostsData";
import { SERVICE_ALIASES } from "@/lib/customIntents";
import { fillPriceText, pricedComparison, pricedRows } from "@/lib/priceText";
import type { Service } from "@/types/database";

type IntentFaqItem = {
  question: string;
  answer: string;
  some_features: string[];
};

type IntentProcessStep = {
  label: string;
  text: string;
};

type IntentLandingPage = {
  slug: string;
  path: string;
  navLabel: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  shortTitle: string;
  headline: string;
  intro: string;
  heroHighlights: string[];
  fitTitle: string;
  fitIntro: string;
  fitBullets: string[];
  includedTitle: string;
  includedBullets: string[];
  processTitle: string;
  processSteps: IntentProcessStep[];
  whyTitle: string;
  whyParagraphs: string[];
  pricingTitle: string;
  pricingText: string;
  finalCtaTitle: string;
  finalCtaText: string;
  faqItems: IntentFaqItem[];
  relatedServiceSlug: string;
  relatedBlogSlug: string;
  relatedProjectSlug: string;
  keywords?: string[];
  /** Live price-list slugs shown as cards and as Offer schema; text may use {price:<slug>}. */
  priceSlugs?: string[];
  /** ?service= slug the enquiry buttons preselect; defaults to the related service's canonical slug. */
  contactService?: string | null; // null opens a general enquiry without a preselection
  /** Extra contextual links shown under "Guides and examples". */
  links?: { title: string; path: string }[];
  /** Breadcrumb parent; defaults to Services. */
  parent?: { name: string; path: string };
  /** Show the "prices in your currency" row linking to the country hubs. */
  currencyLinks?: boolean;
  /** Place named in the Service schema; defaults to Worldwide. */
  areaServed?: string;
  /** Optional "first year" cost rows (label, cost) under the why section; text may use {price:<slug>}. */
  costRows?: { label: string; text: string }[];
  /** Two-column comparison table (cost guide); cells may use {price:<slug>} and {delivery:<slug>}, and a row with an empty cell is dropped. */
  compare?: { title: string; intro: string; columns: [string, string]; rows: { label: string; a: string; b: string }[] };
  /** Who does what: titled lists side by side (cost guide). */
  roles?: { title: string; intro: string; columns: { title: string; items: string[] }[] };
  /** Last real content edit (YYYY-MM-DD); used by the sitemap. */
  updatedAt?: string;
  heroImage: StaticImageData;
  accent: {
    primary: string;
    secondary: string;
    glow: string;
  };
};

export const intentLandingPages: IntentLandingPage[] = [
  ...websiteBudgets,
  ...applicationBuilds,
  ...websitePlanning,
  ...startupWebsites,
  ...paidSearchAudits,
  ...localServices,
];

export type IntentLandingPageSlug = (typeof intentLandingPages)[number]["slug"];
export type { IntentLandingPage };

export function getIntentLandingPage(slug: IntentLandingPageSlug) {
  return intentLandingPages.find((page) => page.slug === slug);
}

/** The page with every {price:<slug>} filled from the admin price list. */
export function fillPrices(page: IntentLandingPage, services: Service[] | null): IntentLandingPage {
  // Cost rows are filtered before filling, while their {price:…} tokens can still be checked.
  const costRows = page.costRows && pricedRows(page.costRows, services);
  const compare = pricedComparison(page.compare, services);
  return fillPriceText({ ...page, compare, costRows: costRows?.length ? costRows : undefined }, services);
}

/** The live services a page shows as price cards, in price-list order. */
export function pageServices(page: IntentLandingPage, services: Service[] | null): Service[] {
  // In the page's own order (the SEO page shows SEO first), not the price list's.
  const order = page.priceSlugs ?? [];
  return (services ?? []).filter((s) => order.includes(s.slug)).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
}

function buildHighlightTitle(shortTitle: string): [string, string] {
  const words = shortTitle.split(" ");

  if (words.length === 1) {
    return [words[0], "Launch"];
  }

  return [words[0], words.slice(1).join(" ")];
}

export function buildIntentServiceDetail(page: IntentLandingPage): ServiceDetail {
  const project = getPortfolioProject(page.relatedProjectSlug);
  const relatedBlog = getBlogPost(page.relatedBlogSlug);
  const conciseHighlights = page.faqItems
    .flatMap((item) => item.some_features)
    .slice(0, 5);

  return {
    slug: page.slug,
    path: page.path,
    contactService: page.contactService === null ? null : page.contactService ?? SERVICE_ALIASES[page.relatedServiceSlug] ?? page.relatedServiceSlug,
    subtitle: page.eyebrow,
    title: page.navLabel,
    heading: page.headline,
    updatedAt: page.updatedAt,
    introPrimary: page.intro,
    introSecondary: page.fitIntro,
    overviewPrimary: page.whyParagraphs[0] || page.pricingText,
    overviewSecondary: page.whyParagraphs[1] || page.finalCtaText,
    features: page.includedBullets,
    closingSummary: page.pricingText,
    sideTitle: "Service Scope",
    categories: conciseHighlights.length ? conciseHighlights : page.heroHighlights,
    highlightTitle: buildHighlightTitle(page.shortTitle),
    highlightText: page.finalCtaText,
    metaTitle: page.metaTitle,
    metaDescription: page.metaDescription,
    heroImage: page.heroImage,
    crumbParent: page.parent,
    currencyLinks: page.currencyLinks,
    presentation: {
      faqTitle: `Questions about ${page.shortTitle}`,
      faqDescription: `Clear answers for teams exploring ${page.shortTitle} with ReddyStack.`,
      faqHighlights: conciseHighlights.slice(0, 3),
    },
    answerSections: [
      {
        title: page.fitTitle,
        bullets: page.fitBullets,
      },
      {
        title: page.includedTitle,
        bullets: page.includedBullets,
      },
      {
        title: page.whyTitle,
        paragraphs: page.whyParagraphs,
      },
    ],
    processTitle: page.processTitle,
    processSteps: page.processSteps,
    pricingTitle: page.pricingTitle,
    pricingText: page.pricingText,
    finalCtaTitle: page.finalCtaTitle,
    finalCtaText: page.finalCtaText,
    relatedLinks: [
      ...(page.links ?? []),
      ...(page.relatedServiceSlug === 'seo-websites' ? [{ title: 'Website development guides and checklists', path: '/blog/website-development' }] : []),
      ...(page.relatedServiceSlug === 'seo-local-seo' ? [{ title: 'SEO & Local SEO guides', path: '/blog/seo-local-seo' }] : []),
      ...(page.slug === 'ppc-audit' ? [{ title: 'Google Ads audit checklist', path: '/blog/google-ads/google-ads-audit-checklist' }, { title: 'Facebook Ads audit checklist', path: '/blog/meta-ads/facebook-ads-audit-checklist' }] : []),
      ...(page.areaServed === 'India' ? [{ title: 'Based in Hyderabad? Websites and SEO in Hyderabad', path: '/website-and-seo-services-hyderabad' }] : []),
      ...(relatedBlog ? [{ title: 'Guide: ' + relatedBlog.title, path: relatedBlog.path }] : []),
      ...(project ? [{ title: 'Development example: ' + project.title, path: project.path }] : []),
    ].filter((link, index, links) => links.findIndex(item => item.path === link.path) === index),
    faqItems: page.faqItems,
  };
}

export function getAdjacentIntentServiceDetails(slug: IntentLandingPageSlug) {
  const currentIndex = intentLandingPages.findIndex((page) => page.slug === slug);

  if (currentIndex === -1) {
    return {
      previousPage: null,
      nextPage: null,
    };
  }

  const previousPage =
    intentLandingPages[
      (currentIndex - 1 + intentLandingPages.length) % intentLandingPages.length
    ];
  const nextPage = intentLandingPages[(currentIndex + 1) % intentLandingPages.length];

  return {
    previousPage: buildIntentServiceDetail(previousPage),
    nextPage: buildIntentServiceDetail(nextPage),
  };
}

export function buildIntentLandingPageMetadata(page: IntentLandingPage): Metadata {
  const canonicalUrl = buildCanonicalUrl(page.path);

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    openGraph: buildOpenGraph({
      title: page.metaTitle,
      description: page.metaDescription,
      url: canonicalUrl,
      images: [buildSeoImage(page.heroImage, page.headline)],
    }),
    twitter: buildTwitterCard({
      title: page.metaTitle,
      description: page.metaDescription,
      images: [buildSeoImage(page.heroImage, page.headline)],
    }),
    alternates: {
      canonical: canonicalUrl,
    },
  };
}

export function buildIntentLandingPageSchema(page: IntentLandingPage, prices: Service[] = []) {
  const canonicalUrl = buildCanonicalUrl(page.path);
  const serviceId = `${canonicalUrl}#service`;
  const breadcrumbId = `${canonicalUrl}#breadcrumb`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${canonicalUrl}#webpage`,
        name: page.metaTitle,
        url: canonicalUrl,
        description: page.metaDescription,
        keywords: page.keywords?.join(", "),
        about: {
          "@id": serviceId,
        },
        mainEntity: {
          "@id": serviceId,
        },
        breadcrumb: {
          "@id": breadcrumbId,
        },
        isPartOf: {
          "@id": schemaIds.website,
        },
        primaryImageOfPage: buildSeoImage(page.heroImage, page.headline).url,
      },
      {
        "@type": "Service",
        "@id": serviceId,
        name: page.navLabel,
        serviceType: page.shortTitle,
        description: page.metaDescription,
        url: canonicalUrl,
        areaServed: page.areaServed ?? "Worldwide",
        ...(prices.length
          ? {
              offers: prices.map((p) => ({
                "@type": "Offer",
                name: p.name,
                price: p.base_price,
                priceCurrency: p.currency,
                ...(p.billing_type === "monthly"
                  ? { priceSpecification: { "@type": "UnitPriceSpecification", price: p.base_price, priceCurrency: p.currency, unitText: "MONTH" } }
                  : {}),
              })),
            }
          : {}),
        audience: {
          "@type": "Audience",
          audienceType: "Startups, creators, small businesses, founders, and online-first teams",
        },
        provider: {
          "@id": schemaIds.organization,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": breadcrumbId,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: buildCanonicalUrl("/"),
          },
          {
            "@type": "ListItem",
            position: 2,
            name: page.parent?.name ?? "Services",
            item: buildCanonicalUrl(page.parent?.path ?? "/service"),
          },
          {
            "@type": "ListItem",
            position: 3,
            name: page.navLabel,
            item: canonicalUrl,
          },
        ],
      },
    ],
  };
}
