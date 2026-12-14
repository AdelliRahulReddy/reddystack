import { buildAssetUrl, buildCanonicalUrl, pageSeo, siteConfig, siteSeo, type SeoImageInput } from './siteMetadata';

export * from './siteMetadata';

const founderProfileLinks = [
  siteConfig.socialLinks.linkedin,
  siteConfig.socialLinks.github,
];

const businessProfileLinks = [
  siteConfig.socialLinks.instagram,
  siteConfig.socialLinks.x,
  siteConfig.socialLinks.telegram,
];

export const schemaIds = {
  organization: `${siteConfig.siteUrl}/#organization`,
  website: `${siteConfig.siteUrl}/#website`,
  offerCatalog: `${siteConfig.siteUrl}/#offer-catalog`,
  founder: `${siteConfig.siteUrl}/about/rahul-reddy-adelli#person`,
} as const;

export const engagementOffers = [
  { path: "/landing-page-development-for-lead-generation", billing: "One time", name: "Landing page", description: "One fast page that turns visitors into enquiries, with WhatsApp, call and form buttons." },
  { path: "/website-development", billing: "One time", name: "Business website", description: "A website of up to 5 pages with an enquiry form, WhatsApp and call buttons and basic SEO." },
  { path: "/service/seo-local-seo", billing: "Monthly", name: "SEO", description: "Monthly work to get found on Google: Business Profile, on-page SEO, rank tracking and a monthly report." },
  { path: "/service/meta-ads", billing: "Monthly", name: "Meta ads management", description: "Facebook and Instagram ads run for you every month, with ad images and a weekly written report." },
] as const;

const serviceOfferCatalog = {
  "@type": "OfferCatalog",
  "@id": schemaIds.offerCatalog,
  name: "ReddyStack services",
  url: buildCanonicalUrl("/pricing"),
  itemListElement: engagementOffers.map((offer) => ({
    "@type": "Offer",
    name: offer.name,
    url: buildCanonicalUrl(offer.path),
    description: "See public prices on the pricing page.",
    itemOffered: {
      "@type": "Service",
      name: offer.name,
      serviceType: offer.name,
      description: offer.description,
    },
  })),
} as const;

export const serviceOfferCatalogSchema = {
  "@context": "https://schema.org",
  ...serviceOfferCatalog,
} as const;

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": schemaIds.organization,
  name: siteSeo.siteName,
  slogan: "Websites and ads that bring you enquiries",
  url: siteConfig.siteUrl,
  logo: {
    "@type": "ImageObject",
    url: buildAssetUrl(siteSeo.logoPath),
  },
  description: siteSeo.defaultDescription,
  founder: {
    "@type": "Person",
    "@id": schemaIds.founder,
    name: siteConfig.ownerName,
    jobTitle: "Founder",
    url: buildCanonicalUrl("/about/rahul-reddy-adelli"),
    sameAs: founderProfileLinks,
  },
  email: siteConfig.email,
  telephone: siteConfig.phoneHref,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressCountry: "IN",
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: siteConfig.phoneHref,
    email: siteConfig.email,
    contactType: "sales",
    areaServed: "Worldwide",
    availableLanguage: ["English", "Hindi", "Telugu"],
  },
  areaServed: "Worldwide",
  knowsAbout: [
    ...siteConfig.serviceTypes,
    "WhatsApp auto-replies",
    "Conversion optimization",
    "MVP development",
    "App development",
  ],
  hasOfferCatalog: serviceOfferCatalog,
  sameAs: businessProfileLinks,
} as const;

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": schemaIds.website,
  name: siteSeo.siteName,
  alternateName: [...siteSeo.siteNameAlternates],
  url: siteConfig.siteUrl,
  description: siteSeo.defaultDescription,
  publisher: {
    "@id": schemaIds.organization,
  },
} as const;

/** WebPage schema for the global homepage ("home") and the country hubs ("india"). */
export const buildWebPageSchema = (pageKey: "home" | "india") => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${buildCanonicalUrl(pageSeo[pageKey].path)}#webpage`,
  name: pageSeo[pageKey].title,
  url: buildCanonicalUrl(pageSeo[pageKey].path),
  description: pageSeo[pageKey].description,
  isPartOf: {
    "@id": schemaIds.website,
  },
  about: {
    "@id": schemaIds.organization,
  },
  primaryImageOfPage: `${siteConfig.siteUrl}${siteSeo.ogImagePath}`,
});

export const aboutPageSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": `${buildCanonicalUrl("/about")}#webpage`,
  name: pageSeo.about.title,
  url: buildCanonicalUrl("/about"),
  description: pageSeo.about.description,
  isPartOf: {
    "@id": schemaIds.website,
  },
  about: {
    "@id": schemaIds.organization,
  },
  mainEntity: {
    "@type": "Person",
    "@id": schemaIds.founder,
    name: siteConfig.ownerName,
    jobTitle: "Founder",
    worksFor: {
      "@id": schemaIds.organization,
    },
    url: buildCanonicalUrl("/about/rahul-reddy-adelli"),
    sameAs: founderProfileLinks,
  },
} as const;

export const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${buildCanonicalUrl("/contact")}#webpage`,
  name: pageSeo.contact.title,
  url: buildCanonicalUrl("/contact"),
  description: pageSeo.contact.description,
  isPartOf: {
    "@id": schemaIds.website,
  },
  about: {
    "@id": schemaIds.organization,
  },
  mainEntity: {
    "@type": "ContactPoint",
    telephone: siteConfig.phoneHref,
    email: siteConfig.email,
    contactType: "customer service",
    areaServed: [...siteConfig.serviceAreas],
    availableLanguage: ["English", "Hindi", "Telugu"],
  },
} as const;

export const buildBreadcrumbSchema = (
  items: Array<{ name: string; path: string }>,
) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "@id": `${buildCanonicalUrl(items[items.length - 1]?.path || "/")}#breadcrumb`,
  itemListElement: items.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: item.name,
    item: buildCanonicalUrl(item.path),
  })),
});

export const buildFAQPageSchema = (
  items: Array<{ question: string; answer: string }>,
  path: string = "/",
) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${buildCanonicalUrl(path)}#faq`,
  url: buildCanonicalUrl(path),
  mainEntity: items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
});

export const buildBlogPostingSchema = (article: {
  title: string;
  metaDescription: string;
  path: string;
  publishedAt: string;
  updatedAt?: string;
  categoryLabel: string;
  tags: string[];
  heroImage: SeoImageInput;
  author: {
    name: string;
    role: string;
    bio: string;
  };
}) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "@id": `${buildCanonicalUrl(article.path)}#blogposting`,
  headline: article.title,
  description: article.metaDescription,
  articleSection: article.categoryLabel,
  keywords: article.tags.join(", "),
  datePublished: article.publishedAt,
  dateModified: article.updatedAt || article.publishedAt,
  image: [buildAssetUrl(article.heroImage)],
  mainEntityOfPage: {
    "@id": `${buildCanonicalUrl(article.path)}#webpage`,
  },
  author: {
    "@type": "Person",
    "@id": schemaIds.founder,
    name: siteConfig.ownerName,
    description: article.author.bio,
    jobTitle: article.author.role,
    url: buildCanonicalUrl("/about/rahul-reddy-adelli"),
  },
  publisher: {
    "@id": schemaIds.organization,
  },
});

export const buildServiceSchema = (service: {
  title: string;
  subtitle: string;
  metaDescription: string;
  path: string;
  categories: string[];
  heroImage: SeoImageInput;
}, prices: Array<{ name: string; base_price: number; currency: string; billing_type: string }> = []) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${buildCanonicalUrl(service.path)}#service`,
  name: service.title,
  serviceType: service.title,
  category: service.categories.join(", "),
  description: service.metaDescription,
  url: buildCanonicalUrl(service.path),
  image: buildAssetUrl(service.heroImage),
  areaServed: [...siteConfig.serviceAreas],
  provider: {
    "@id": schemaIds.organization,
  },
  brand: {
    "@type": "Brand",
    name: siteSeo.siteName,
  },
  slogan: service.subtitle,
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
});

export const buildCreativeWorkSchema = (project: {
  title: string;
  category: string;
  summary: string;
  metaDescription: string;
  path: string;
  year: number;
  services: string[];
  listingImage: SeoImageInput;
}) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  "@id": `${buildCanonicalUrl(project.path)}#creative-work`,
  name: project.title,
  description: project.metaDescription || project.summary,
  genre: project.category,
  keywords: project.services.join(", "),
  image: buildAssetUrl(project.listingImage),
  url: buildCanonicalUrl(project.path),
  creator: {
    "@id": schemaIds.organization,
  },
  dateCreated: String(project.year),
});
