import type { StaticImageData } from "next/image";
import type { Metadata } from "next";

export const siteSeo = {
  siteName: "ReddyStack",
  siteNameAlternates: ["Reddystack", "reddystack.com"],
  defaultTitle: "ReddyStack Studio | SEO, Websites and Meta Ads",
  defaultDescription:
    "Rahul Reddy Adelli runs ReddyStack Studio from Hyderabad. He builds landing pages and business websites, improves local SEO and manages Meta ads.",
  creatorHandle: "@reddystack",
  logoPath: "/assets/img/logo/reddystack-symbol.png",
  ogImagePath: "/assets/img/social/reddystack-studio.png",
  ogImageAlt: "ReddyStack Studio — Websites, SEO and Meta ads for businesses that want more enquiries.",
} as const;

export const siteConfig = {
  brandName: siteSeo.siteName,
  ownerName: "Rahul Reddy Adelli",
  titleSuffix: siteSeo.siteName,
  description: siteSeo.defaultDescription,
  keywords: [
  "ReddyStack",
  "ReddyStack Studio",
  "website and landing page development",
  "SEO and search visibility",
  "Meta ads management",
  "conversion tracking",
  "WhatsApp auto-replies",
  "Rahul Reddy",
  "Hyderabad"
],
  email: "rahul@reddystack.com",
  phoneDisplay: "+91 70327 84208",
  phoneHref: "+917032784208",
  location: "Hyderabad, India",
  mapUrl: "https://www.google.com/maps/search/Hyderabad%2C%20India",
  businessStructure: "Web design and marketing studio run by Rahul Reddy Adelli",
  registrationStatus: "Not registered as a private limited company, LLP, or OPC",
  taxStatus: "GST details will be provided when applicable",
  siteUrl: "https://www.reddystack.com",
  serviceAreas: ["Hyderabad", "India", "Worldwide"],
  serviceTypes: [
  "Digital growth diagnostics",
  "Landing page development",
  "Business website development",
  "Local SEO",
  "Meta ads management",
  "Tracking and analytics",
  "WhatsApp auto-replies and automation"
],
  // Profiles emitted as schema `sameAs`. Only a profile confirmed to exist and belong to ReddyStack
  // (instagram: found and linked from the site, 2026-12-14 research). Add x, telegram, linkedin and
  // github here only after the founder confirms each one (docs/STUDIO-PHASE-4-INDEXING.md).
  verifiedProfiles: { organization: ["https://www.instagram.com/reddy.stack/"], founder: [] as string[] },
  socialLinks: {
    email: "mailto:rahul@reddystack.com",
    whatsapp: "https://wa.me/917032784208",
    google: "https://www.google.com/search?q=reddystack",
    instagram: "https://www.instagram.com/reddy.stack/",
    x: "https://x.com/reddystack",
    telegram: "https://t.me/reddy_stack",
    youtube: "https://www.youtube.com/results?search_query=reddystack",
    linkedin: "https://www.linkedin.com/in/rahulreddyadelli",
    github: "https://github.com/AdelliRahulReddy",
  },
} as const;

type PageSeoConfig = {
  title: string;
  description: string;
  path: string;
  canonicalPath?: string;
  ogType?: "website" | "article";
  robots?: Metadata["robots"];
};

export const pageSeo = {
  home: {
    title: "ReddyStack | SEO, Websites and Meta Ads That Bring Enquiries",
    description:
      "ReddyStack runs SEO, builds websites and manages Meta ads that bring enquiries, and sends every one to your phone. Run by one founder for businesses in India and abroad.",
    path: "/",
  },
  india: {
    title: "SEO, Websites and Meta Ads for Indian Businesses | ReddyStack",
    description:
      "Website prices in rupees for Indian businesses: landing page {price:landing-page-basic}, business website {price:website}, SEO {price:seo} a month. WhatsApp and form enquiries.",
    path: "/in",
  },
  about: {
    title: "About ReddyStack and Founder Rahul Reddy Adelli | ReddyStack",
    description:
      "ReddyStack is a Hyderabad studio run by founder Rahul Reddy Adelli: landing pages, business websites, monthly SEO and Meta ads at public prices, for businesses in India and abroad.",
    path: "/about",
  },
  services: {
    title: "Local SEO, Websites and Meta Ads Services | ReddyStack",
    description:
      "Public prices for small businesses: local SEO, landing pages, business websites and Meta ads, with every enquiry sent straight to your phone.",
    path: "/service",
  },
  portfolio: {
    title: "Portfolio: Websites and Tools Built by Rahul Reddy | ReddyStack",
    description:
      "Websites, landing pages and tools built by Rahul Reddy Adelli, each labelled personal or demo work with what was built and its limits. Client work is on Works.",
    path: "/portfolio",
  },
  blog: {
    title: "Website, SEO and Meta Ads Guides | ReddyStack",
    description:
      "Practical ReddyStack guides about web, search, paid acquisition, creative testing, measurement, and automation.",
    path: "/blog",
  },
  contact: {
    title: "Get a Quote from Rahul Reddy | ReddyStack Contact",
    description: `Ask Rahul Reddy Adelli for a written quote on a website, local SEO or Meta ads. Use the form, email or WhatsApp ${siteConfig.phoneDisplay}. Works remotely from Hyderabad.`,
    path: "/contact",
  },
  pricing: {
    title: "Pricing: Websites, SEO and Meta Ads in Rupees | ReddyStack",
    description:
      "Public prices: landing page {price:landing-page-basic}, business website {price:website}, SEO {price:seo} a month and Meta ads {price:meta-ads} a month. Ad spend is paid to Meta.",
    path: "/pricing",
  },
  industries: {
    title: "Websites and SEO by Industry | ReddyStack",
    description:
      "How our websites, SEO and Meta ads work for dentists, contractors and tradesmen: the same four services and public prices, explained for each trade.",
    path: "/industries",
  },
  calculator: {
    title: "Website Cost Calculator for India, in Rupees | ReddyStack",
    description:
      "Website price calculator for India: pick a landing page, business website, SEO or Meta ads to see one-time and monthly totals in rupees. Ad spend is paid directly to Meta.",
    path: "/calculator",
  },
  works: {
    title: "Client Work & Selected Projects | ReddyStack",
    description:
      "The ReelsXpress booking platform and admin tools Rahul Reddy built as a freelancer, kept apart from his personal and demo projects. Each is labelled; no invented results.",
    path: "/works",
  },
  process: {
    title: "How We Work, From First Message to Launch | ReddyStack",
    description:
      "How a ReddyStack project runs: pick, pay a percentage advance, we build, and report. Written updates, no daily calls needed.",
    path: "/process",
  },
  faq: {
    title: "Questions & Answers | ReddyStack",
    description:
      "Plain answers to common ReddyStack questions about cost, timelines, guarantees, ad spend, and what happens after you pay.",
    path: "/faq",
  },
  privacyPolicy: {
    title: "Privacy Policy | ReddyStack",
    description:
      "Read how ReddyStack handles website inquiries, contact form details, analytics, cookies, and communication data.",
    path: "/privacy-policy",
  },
  terms: {
    title: "Terms of Service | ReddyStack",
    description:
      "Read the terms for using ReddyStack and commissioning proof sprints, connected digital builds, ongoing optimisation, and related services.",
    path: "/terms",
  },
  revisionPolicy: {
    title: "Revision and Refund Policy | ReddyStack",
    description:
      "Review ReddyStack project revision, cancellation, and refund guidance for scoped digital service work.",
    path: "/revision-policy",
  },
  blogDetail: {
    title: "Insight Details | ReddyStack",
    description:
      "Read practical guides to websites, search visibility, Meta ads and tracking enquiries.",
    path: "/blog-details",
    ogType: "article",
  },
  portfolioDetail: {
    title: "Project Details | ReddyStack",
    description:
      "Review a detailed ReddyStack build breakdown, including the problem, scope, implementation decisions, evidence, and stated limitations.",
    path: "/portfolio-details",
  },
  blogSidebar: {
    title: "Website, SEO and Meta Ads Guides | ReddyStack",
    description:
      "Practical guides about web, search, paid acquisition, creative testing, measurement, and automation.",
    path: "/blog-sidebar",
    canonicalPath: "/blog",
    robots: {
      index: false,
      follow: false,
    },
  },
  homeThree: {
    title: "Home Preview | ReddyStack",
    description: siteSeo.defaultDescription,
    path: "/home-3",
    canonicalPath: "/",
    robots: {
      index: false,
      follow: false,
    },
  },
  notFound: {
    title: "Page Not Found | ReddyStack",
    description:
      "The page could not be found. Explore the ReddyStack method, connected capabilities, work, and practical growth insights.",
    path: "/404",
    robots: {
      index: false,
      follow: false,
    },
  },
} satisfies Record<string, PageSeoConfig>;

export type PageSeoKey = keyof typeof pageSeo;

export const buildCanonicalUrl = (path: string = "/") =>
  path === "/" ? `${siteConfig.siteUrl}/` : `${siteConfig.siteUrl}${path}`;

export type SeoImageInput = StaticImageData | string;

type SeoImageMeta = {
  url: string;
  width: number;
  height: number;
  alt: string;
};

export const buildAssetUrl = (asset: SeoImageInput) => {
  const assetPath = typeof asset === "string" ? asset : asset.src;

  if (assetPath.startsWith("http://") || assetPath.startsWith("https://")) {
    return assetPath;
  }

  return assetPath.startsWith("/")
    ? `${siteConfig.siteUrl}${assetPath}`
    : `${siteConfig.siteUrl}/${assetPath}`;
};

export const buildSeoImage = (
  image: SeoImageInput,
  alt: string,
  fallbackDimensions: { width: number; height: number } = { width: 1200, height: 630 },
): SeoImageMeta => ({
  url: buildAssetUrl(image),
  width: typeof image === "string" ? fallbackDimensions.width : image.width,
  height: typeof image === "string" ? fallbackDimensions.height : image.height,
  alt,
});

export const buildOpenGraph = (options: {
  title?: string;
  description?: string;
  type?: "website" | "article";
  url?: string;
  images?: SeoImageMeta[];
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
}) => ({
  type: options.type || "website",
  locale: "en_US",
  url: options.url || siteConfig.siteUrl,
  title: options.title || siteSeo.defaultTitle,
  description: options.description || siteSeo.defaultDescription,
  siteName: siteSeo.siteName,
  images: options.images || [
    buildSeoImage(
      siteSeo.ogImagePath,
      siteSeo.ogImageAlt,
    ),
  ],
  publishedTime: options.publishedTime,
  modifiedTime: options.modifiedTime,
  authors: options.authors,
});

export const buildTwitterCard = (options: {
  title?: string;
  description?: string;
  images?: SeoImageMeta[];
}) => ({
  card: "summary_large_image" as const,
  title: options.title || siteSeo.defaultTitle,
  description: options.description || siteSeo.defaultDescription,
  creator: siteSeo.creatorHandle,
  images: options.images || [buildSeoImage(siteSeo.ogImagePath, siteSeo.ogImageAlt)],
});

export const buildPageMetadata = (pageKey: PageSeoKey): Metadata => {
  const page: PageSeoConfig = pageSeo[pageKey];
  const canonicalUrl = buildCanonicalUrl(page.canonicalPath || page.path);

  return {
    title: page.title,
    description: page.description,
    ...(page.robots ? { robots: page.robots } : {}),
    openGraph: buildOpenGraph({
      title: page.title,
      description: page.description,
      type: page.ogType,
      url: canonicalUrl,
    }),
    twitter: buildTwitterCard({
      title: page.title,
      description: page.description,
    }),
    alternates: {
      canonical: canonicalUrl,
    },
  };
};
