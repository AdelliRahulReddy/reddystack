import { utilityProjects } from './portfolioProjects/utilityProjects';
import { webProjects } from './portfolioProjects/webProjects';
import type { StaticImageData } from 'next/image';

export type PortfolioProject = {
  id: number;
  slug: string;
  path: string;
  title: string;
  category: string;
  year: number;
  client: string;
  role: string;
  services: string[];
  summary: string;
  heroDescription: string;
  heroStats: {
    value: string;
    label: string;
  }[];
  aboutTitle: string;
  aboutDescription: string[];
  overviewLead: string;
  overviewPoints: string[];
  results: {
    value: string;
    label: string;
  }[];
  ctaLabel: string;
  ctaHref: string;
  metaTitle: string;
  metaDescription: string;
  listingImage: StaticImageData;
  listingBackgroundImage: string;
  thumbVariant: 1 | 2 | 3 | 4;
  featuredOnHome?: boolean;
};

export const portfolioProjects: PortfolioProject[] = [
  ...utilityProjects,
  ...webProjects,
];

/** The ReddyStack service each build relates to. Only the website and landing page are priced packages; the rest are custom quotes. */
export const relatedService: Record<string, { href: string; label: string; priced: boolean }> = {
  kalyamram: { href: '/website-development', label: 'Business website', priced: true },
  'bachelor-brother': { href: '/website-development', label: 'Business website', priced: true },
  reelsxpress: { href: '/landing-page-development-for-lead-generation', label: 'Landing page', priced: true },
  'gitwall-app': { href: '/service/mvp-builds', label: 'MVP and web app builds', priced: false },
  'multi-format-converter': { href: '/service/mvp-builds', label: 'MVP and web app builds', priced: false },
  'telegram-auto-reply-bot': { href: '/service/business-automation', label: 'Business automation', priced: false },
};

export function getPortfolioProject(slug: string) {
  return portfolioProjects.find((project) => project.slug === slug);
}

export function getAdjacentPortfolioProjects(slug: string) {
  const currentIndex = portfolioProjects.findIndex((project) => project.slug === slug);

  if (currentIndex === -1) {
    return {
      previousProject: null,
      nextProject: null,
    };
  }

  return {
    previousProject:
      portfolioProjects[(currentIndex - 1 + portfolioProjects.length) % portfolioProjects.length],
    nextProject: portfolioProjects[(currentIndex + 1) % portfolioProjects.length],
  };
}

export function getFeaturedPortfolioProjects(limit?: number) {
  const featuredProjects = portfolioProjects.filter((project) => project.featuredOnHome);
  return typeof limit === 'number' ? featuredProjects.slice(0, limit) : featuredProjects;
}
