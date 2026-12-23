import { siteConfig } from "@/data/siteConfig";
import { serviceDetailData } from "@/data/ServiceDetailData";
import { blogPosts } from "@/data/BlogPostsData";
import { intentLandingPages } from "@/data/IntentLandingPagesData";
import { portfolioProjects } from "@/data/PortfolioProjectsData";
import type { MetadataRoute } from "next";
import { seoPages } from "@/data/SeoPagesData";
import { marketHref, marketServiceParams, publishedHubs } from "@/data/MarketConfig";
import { hubLanguageAlternates } from "@/data/MarketSeo";

export default function sitemap(): MetadataRoute.Sitemap {
  // Only publish dates backed by a page edit or its own content record.
  const routeConfig: Array<{
    path: string;
    lastModified?: string;
    changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
    priority: number;
  }> = [
      { path: "", lastModified: "2026-12-15", changeFrequency: "weekly", priority: 1 },
      ...publishedHubs().map((hub) => ({ path: marketHref(hub.code), lastModified: hub.updatedAt, changeFrequency: "weekly" as const, priority: 0.95 })),
      ...publishedHubs().flatMap(hub => marketServiceParams(hub.code).map(({ service }) => ({
        path: `/${hub.code}/${service}`, lastModified: "2026-12-23", changeFrequency: "monthly" as const, priority: 0.85,
      }))),
      { path: "/community", changeFrequency: "daily", priority: 0.65 },
      { path: "/community?view=learn", changeFrequency: "weekly", priority: 0.65 },
      { path: "/community?view=stack", changeFrequency: "monthly", priority: 0.65 },
      { path: "/about", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.8 },
      { path: "/service", changeFrequency: "monthly", priority: 0.85 },
      { path: "/works", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.85 },
      { path: "/portfolio", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.85 },
      { path: "/blog", changeFrequency: "weekly", priority: 0.8 },
      { path: "/contact", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.75 },
      { path: "/industries", lastModified: "2026-12-05", changeFrequency: "monthly", priority: 0.7 },
      { path: "/pricing", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.78 },
      { path: "/calculator", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.7 },
      { path: "/process", changeFrequency: "monthly", priority: 0.65 },
      { path: "/faq", lastModified: "2026-12-15", changeFrequency: "monthly", priority: 0.65 },
      { path: "/privacy-policy", lastModified: "2026-12-13", changeFrequency: "yearly", priority: 0.3 },
      { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
      { path: "/revision-policy", changeFrequency: "yearly", priority: 0.3 },
      ...serviceDetailData.map((service) => ({ path: service.path, lastModified: service.updatedAt, changeFrequency: "monthly" as const, priority: 0.8 })),
      ...intentLandingPages.map((page) => ({
        path: page.path,
        lastModified: page.updatedAt,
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
      lastModified: "2026-12-15", // each project page gained its "what this page shows" panel and related-service link
      changeFrequency: "monthly" as const,
      priority: 0.75,
    }));

  return [...routes, ...articleRoutes, ...portfolioRoutes, ...seoPages.map((page) => ({
    url: `${siteConfig.siteUrl}${page.path}`,
    ...(page.updatedAt || page.publishedAt ? { lastModified: page.updatedAt || page.publishedAt } : {}),
  }))];
}
