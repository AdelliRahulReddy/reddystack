import { webAndProductPosts } from './blogPosts/webAndProductPosts';
import { launchAndAutomationPosts } from './blogPosts/launchAndAutomationPosts';
import type { StaticImageData } from 'next/image';

import { siteConfig } from '@/data/siteConfig';

export const blogCategories = [
  { key: 'seo-websites', label: 'SEO Websites' },
  { key: 'applications', label: 'Applications' },
  { key: 'mvp-builds', label: 'MVP Builds' },
  { key: 'automations', label: 'Automation' },
] as const;

export type BlogCategoryKey = (typeof blogCategories)[number]['key'];

export type BlogPost = {
  slug: string;
  path: string;
  categoryKey: BlogCategoryKey;
  categoryLabel: string;
  title: string;
  excerpt: string;
  metaTitle: string;
  metaDescription: string;
  displayDate: string;
  monthShort: string;
  day: string;
  publishedAt: string;
  updatedAt?: string;
  readTime: string;
  commentsCount: number;
  author: {
    name: string;
    role: string;
    avatar: StaticImageData;
    bio: string;
  };
  cardImage: StaticImageData;
  heroImage: StaticImageData;
  detailImage: StaticImageData;
  sidebarImage: StaticImageData;
  leadParagraphs: [string, string];
  sectionTitle: string;
  sectionParagraphsBeforeImage: string[];
  sectionParagraphsAfterImage: string[];
  quote: string;
  closingParagraphs: string[];
  tags: string[];
  /** Specific next steps for this article (package pages, calculator with a package preselected). */
  nextSteps?: { title: string; path: string }[];
  sidebarVariant?: 'image' | 'video' | 'slider';
  sliderImages?: StaticImageData[];
  videoId?: string;
};

export const blogPosts: BlogPost[] = [
  ...webAndProductPosts,
  ...launchAndAutomationPosts,
];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogCategoriesWithPosts() {
  return blogCategories.map((category) => ({
    ...category,
    posts: blogPosts.filter((post) => post.categoryKey === category.key),
  }));
}

export function getRecentBlogPosts(limit = 3) {
  return blogPosts.slice(0, limit);
}

export function getUniqueBlogTags(limit = 8) {
  return Array.from(new Set(blogPosts.flatMap((post) => post.tags))).slice(0, limit);
}

export function getAdjacentBlogPosts(slug: string) {
  const currentIndex = blogPosts.findIndex((post) => post.slug === slug);

  if (currentIndex === -1) {
    return {
      previousPost: null,
      nextPost: null,
    };
  }

  return {
    previousPost: blogPosts[(currentIndex - 1 + blogPosts.length) % blogPosts.length],
    nextPost: blogPosts[(currentIndex + 1) % blogPosts.length],
  };
}

export function getRelatedBlogPosts(slug: string, limit = 1) {
  const currentPost = getBlogPost(slug);

  if (!currentPost) {
    return [];
  }

  const sameCategoryPosts = blogPosts.filter(
    (post) => post.slug !== slug && post.categoryKey === currentPost.categoryKey,
  );

  if (sameCategoryPosts.length >= limit) {
    return sameCategoryPosts.slice(0, limit);
  }

  const fallbackPosts = blogPosts.filter(
    (post) => post.slug !== slug && post.categoryKey !== currentPost.categoryKey,
  );

  return [...sameCategoryPosts, ...fallbackPosts].slice(0, limit);
}

export function getSidebarListingPosts() {
  return blogPosts;
}

export function getBlogCategoryCounts() {
  return blogCategories.map((category) => ({
    key: category.key,
    title: category.label,
    items: blogPosts.filter((post) => post.categoryKey === category.key).length,
  }));
}

export const blogSocialLinks = [
  {
    id: 1,
    title: 'X',
    link: siteConfig.socialLinks.x,
  },
  {
    id: 2,
    title: 'LinkedIn',
    link: siteConfig.socialLinks.linkedin,
  },
  {
    id: 3,
    title: 'Telegram',
    link: siteConfig.socialLinks.telegram,
  },
] as const;
