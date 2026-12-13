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
