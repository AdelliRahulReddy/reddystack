const sitemapLastModified = siteSeo.contentUpdatedAt;

import { siteConfig, siteSeo } from "@/data/siteConfig";
import { serviceDetailData } from "@/data/ServiceDetailData";
import { blogPosts } from "@/data/BlogPostsData";
import { intentLandingPages } from "@/data/IntentLandingPagesData";
import { portfolioProjects } from "@/data/PortfolioProjectsData";
import type { MetadataRoute } from "next";
import { seoPages } from "@/data/SeoPagesData";
import { marketHref, publishedHubs } from "@/data/MarketConfig";
import { hubLanguageAlternates } from "@/data/MarketSeo";

export default function sitemap(): MetadataRoute.Sitemap {
  const routeConfig: Array<{
    path: string;
    lastModified?: string;
    changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
    priority: number;
  }> = [
      { path: "", lastModified: sitemapLastModified, changeFrequency: "weekly", priority: 1 },
      ...publishedHubs().map((hub) => ({ path: marketHref(hub.code), lastModified: "2026-12-07", changeFrequency: "weekly" as const, priority: 0.95 })),
      { path: "/community", changeFrequency: "daily", priority: 0.65 },
      { path: "/community?view=learn", changeFrequency: "weekly", priority: 0.65 },
      { path: "/community?view=stack", changeFrequency: "monthly", priority: 0.65 },
      { path: "/about", lastModified: sitemapLastModified, changeFrequency: "monthly", priority: 0.8 },
      { path: "/service", lastModified: sitemapLastModified, changeFrequency: "monthly", priority: 0.85 },
      { path: "/works", changeFrequency: "monthly", priority: 0.85 },
      { path: "/portfolio", lastModified: sitemapLastModified, changeFrequency: "monthly", priority: 0.85 },
      { path: "/blog", lastModified: sitemapLastModified, changeFrequency: "weekly", priority: 0.8 },
      { path: "/contact", lastModified: sitemapLastModified, changeFrequency: "monthly", priority: 0.75 },
      { path: "/industries", lastModified: "2026-12-05", changeFrequency: "monthly", priority: 0.7 },
      { path: "/pricing", lastModified: sitemapLastModified, changeFrequency: "monthly", priority: 0.78 },
      { path: "/calculator", lastModified: sitemapLastModified, changeFrequency: "monthly", priority: 0.7 },
      { path: "/process", lastModified: sitemapLastModified, changeFrequency: "monthly", priority: 0.65 },
      { path: "/faq", lastModified: sitemapLastModified, changeFrequency: "monthly", priority: 0.65 },
      { path: "/privacy-policy", lastModified: "2026-12-13", changeFrequency: "yearly", priority: 0.3 },
      { path: "/terms", lastModified: sitemapLastModified, changeFrequency: "yearly", priority: 0.3 },
      { path: "/revision-policy", lastModified: sitemapLastModified, changeFrequency: "yearly", priority: 0.3 },
      ...serviceDetailData.map((service) => ({ path: service.path, lastModified: service.updatedAt || sitemapLastModified, changeFrequency: "monthly" as const, priority: 0.8 })),
      ...intentLandingPages.map((page) => ({
        path: page.path,
        lastModified: page.updatedAt || sitemapLastModified,
        changeFrequency: "monthly" as const,
        priority: page.slug === "website-development-services" ? 0.86 : 0.78,
      })),
    ];

  const buildUrl = (path: string) => (path === "" ? `${siteConfig.siteUrl}/` : `${siteConfig.siteUrl}${path}`);
  const routes = routeConfig.map((route) => ({
      url: buildUrl(route.path),
      ...(route.lastModified ? { lastModified: route.lastModified } : {}),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      ...(Object.values(hubLanguageAlternates).includes(buildUrl(route.path)) ? { alternates: { languages: hubLanguageAlternates } } : {}),
    }));

  const articleRoutes = blogPosts.map((post) => ({
      url: `${siteConfig.siteUrl}${post.path}`,
      lastModified: post.updatedAt || post.publishedAt,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  const portfolioRoutes = portfolioProjects.map((project) => ({
      url: `${siteConfig.siteUrl}${project.path}`,
      lastModified: sitemapLastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  return [...routes, ...articleRoutes, ...portfolioRoutes, ...seoPages.map((page) => ({
    url: `${siteConfig.siteUrl}${page.path}`,
    ...(page.updatedAt || page.publishedAt ? { lastModified: page.updatedAt || page.publishedAt } : {}),
  }))];
}
