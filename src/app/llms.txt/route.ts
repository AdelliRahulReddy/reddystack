import { fillPrices, intentLandingPages } from "@/data/IntentLandingPagesData";
import { getDb } from "@/lib/db";
import { listActiveServices } from "@/lib/services";
import { blogPosts } from "@/data/BlogPostsData";
import { seoPages } from "@/data/SeoPagesData";
import { portfolioProjects } from "@/data/PortfolioProjectsData";
import { serviceDetailData } from "@/data/ServiceDetailData";
import { marketHref, publishedHubs } from "@/data/MarketConfig";
import { engagementOffers, siteConfig } from "@/data/siteConfig";

const line = (title: string, path: string, description: string) =>
  `- [${title}](${siteConfig.siteUrl}${path}): ${description}`;

export async function GET() {
  const services = await listActiveServices(await getDb());
  const sections = [
    "# ReddyStack",
    "",
    `> ${siteConfig.description}`,
    "",
    "Studio is for businesses hiring Rahul. Builders is a free learning community for developers and designers.",
    "",
    "## Core Pages",
    line("Home", "/", "Studio services, selected projects and links to local prices."),
    line("About", "/about", "Rahul Reddy, operating principles and the ReddyStack accountability model."),
    line("Services", "/service", "Landing pages, business websites, SEO and Meta ads management."),
    line("Pricing", "/pricing", "Public prices in Indian rupees: every service, one time and monthly labelled."),
    ...publishedHubs().map(hub => line(hub.countryName, marketHref(hub.code), "Packages and prices in local currency.")),
    line("Client work", "/works", "Client projects and a separate selection of our own builds."),
    line("Portfolio", "/portfolio", "Clearly labelled personal and demo builds with context, implementation decisions, and stated limitations."),
    line("Insights", "/blog", "Practical guides about web, search, paid acquisition, creative testing, measurement, and automation."),
    line("Founder", "/about/rahul-reddy-adelli", "Rahul Reddy Adelli and the ReddyStack delivery approach."),
    line("Contact", "/contact", "Start with one digital growth problem; no service selection is required before enquiry."),
    "",
    "## ReddyStack Builders",
    line("Discover", "/community", "Developer news, lessons and challenges."),
    line("Learn", "/community?view=learn", "Lessons, learning paths, practice projects and Build Notes."),
    line("Tools", "/community?view=stack", "Free developer tools and a design playground."),
    "",
    "## Studio packages",
    ...engagementOffers.map(offer => line(offer.name, offer.path, offer.description)),
    "",
    "## Service guides and custom work",
    ...serviceDetailData.filter(service => !engagementOffers.some(offer => offer.path === service.path))
      .map(service => line(service.title, service.path, service.metaDescription)),
    ...intentLandingPages.filter(page => !engagementOffers.some(offer => offer.path === page.path)).map((page) => fillPrices(page, services)).map((page) =>
      line(page.navLabel, page.path, page.metaDescription),
    ),
    "",
    "## Articles",
    ...blogPosts.map((post) => line(post.title, post.path, post.metaDescription)),
    ...seoPages.filter((page) => page.kind === 'guide' || page.kind === 'hub').map((page) => line(page.title, page.path, page.description)),
    "",
    "## Projects",
    ...portfolioProjects.map((project) =>
      line(project.title, project.path, project.metaDescription),
    ),
    "",
    "## Trust Pages",
    line("Privacy Policy", "/privacy-policy", "How ReddyStack handles inquiry, analytics, and contact data."),
    line("Terms of Service", "/terms", "Basic website and scoped service terms."),
    line("Revision and Refund Policy", "/revision-policy", "Guidance for revisions, cancellations, and refunds on scoped service work."),
    "",
    "## Contact",
    `- Email: ${siteConfig.email}`,
    `- Phone: ${siteConfig.phoneDisplay}`,
    `- Location: ${siteConfig.location}`,
  ];

  return new Response(`${sections.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
