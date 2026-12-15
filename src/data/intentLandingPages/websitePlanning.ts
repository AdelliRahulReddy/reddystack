import type { IntentLandingPage } from '../IntentLandingPagesData';
import heroWebsite from "@/assets/img/portfolio/port-inner-up-1.jpg";

export const websitePlanning: IntentLandingPage[] = [
  {
    slug: "how-much-does-a-website-cost-in-india",
    path: "/how-much-does-a-website-cost-in-india",
    navLabel: "Website Design Cost in India",
    metaTitle: "Website Prices in India for 1 to 5 Pages | ReddyStack",
    metaDescription:
      "Compare ReddyStack’s {price:landing-page-basic} landing page and {price:website} business website. See a five-page example, check renewal costs and request a written quote.",
    eyebrow: "Website prices in India",
    shortTitle: "website cost in India",
    headline: "How much does a website cost in India?",
    intro:
      "At ReddyStack, a single landing page costs {price:landing-page-basic}. A business website with up to five pages costs {price:website}. Both are one-time build fees. When comparing website building cost in India, check whether the quote includes the domain and hosting. Here you pay your provider separately. Extra pages, booking systems and online payments can increase website development costs, so we quote them separately.",
    heroHighlights: ["One-time build fees", "Up to five pages", "Separate renewals"],
    fitTitle: "One page or five?",
    fitIntro: "Take a local interior design studio as an example.",
    fitBullets: [
      "One page works for a kitchen design ad. Show the offer, photos of completed kitchens and a form to request a consultation.",
      "Five pages suit a studio with two services. Use Home, Kitchens, Wardrobes, Our Work and Contact. Each service gets a page you can share directly.",
      "If customers need to book a time slot, pay a deposit or sign in to view a project, ask for a custom quote.",
    ],
    includedTitle: "What to check in a website quote",
    includedBullets: [
      "Ask who writes the copy, supplies photos and handles changes before launch.",
      "Check that phone, WhatsApp and form enquiries reach the right person on mobile.",
      "Ask who owns the domain and hosting accounts, what renewals cost and how to request future edits.",
    ],
    processTitle: "What to send for a written quote",
    processSteps: [
      { label: "Your business", text: "Tell Rahul what you sell and where you work." },
      { label: "Your pages", text: "List the services customers need to compare and any photos or copy you have." },
      { label: "Your enquiry", text: "Say whether customers should call, message, fill in a form or book online." },
    ],
    whyTitle: "What will you pay in the first year?",
    whyParagraphs: [
      "Start with the build fee, then add your provider’s domain and hosting charges and any paid tools you choose. Ask for the renewal rates as well as the introductory prices.",
      "Our website development charges are one-time build fees. If you already have a domain and hosting, check when each renews. If you’re replacing an existing site, ask whether the quote covers moving your content and redirecting old links.",
    ],
    costRows: [
      { label: "Landing page, first year", text: "{price:landing-page-basic} once, plus your domain and hosting" },
      { label: "Five-page website, first year", text: "{price:website} once, plus your domain and hosting" },
      { label: "Monthly SEO, optional", text: "{price:seo} a month, only if you choose it" },
      { label: "Meta ads management, optional", text: "{price:meta-ads} a month, plus ad spend paid to Meta" },
      { label: "From the second year", text: "Domain and hosting renewals, paid to your provider" },
    ],
    pricingTitle: "Website price in India: compare the two packages",
    pricingText: "Both packages include basic SEO and ways to reach you by phone, WhatsApp and enquiry form. A landing page is usually ready in {delivery:landing-page-basic}. A business website is usually ready in {delivery:website}. The date is confirmed in your written quote and counts from the advance.",
    compare: {
      title: "Landing page vs five-page website: cost and delivery",
      intro: "Both are one-time build fees in rupees. Your domain, hosting and any paid tools are extra. Anything not listed here is a custom quote.",
      columns: ["Landing page", "Business website"],
      rows: [
        { label: "Build fee, one time", a: "{price:landing-page-basic}", b: "{price:website}" },
        { label: "Pages", a: "One page, one action", b: "Up to five pages" },
        { label: "Best for", a: "One ad, one offer or one service", b: "Two or more services that each need a page to share" },
        { label: "Usually ready in", a: "{delivery:landing-page-basic}", b: "{delivery:website}" },
        { label: "How customers reach you", a: "Form, WhatsApp and call buttons", b: "Form, WhatsApp and call buttons" },
        { label: "Extra pages or features", a: "Ask for a revised quote", b: "Custom quote" },
      ],
    },
    roles: {
      title: "What Rahul handles, and what you provide",
      intro: "A fixed price only works when both sides know the work. This is the split behind the written quote.",
      columns: [
        { title: "Rahul handles", items: ["The page list and the quote, in writing before work starts", "Building the pages for phones first", "The enquiry form, WhatsApp and call buttons", "Basic SEO setup, sitemap and launch checks", "Handover, with the domain and hosting in your name"] },
        { title: "You provide", items: ["Your logo, business details and contact numbers", "Service descriptions and the prices you want shown", "Photos of your own work", "Written approval of each page before launch", "Your domain and hosting, paid to your provider"] },
        { title: "Quoted separately", items: ["More than five pages", "A content dashboard, booking, payments or customer logins", "An online store: products, payment methods and delivery", "Extra copywriting or sourcing photos", "Monthly SEO or Meta ads. Ad spend is paid to Meta"] },
      ],
    },
    finalCtaTitle: "Get your website price in writing",
    finalCtaText: "Share your services, the pages you have in mind and how customers should reach you. Rahul will suggest a package or explain what needs a custom quote.",
    faqItems: [
      {
        question: "How much does a 5-page static website cost in India?",
        answer: "ReddyStack charges {price:website} once for a business website with up to five pages. A static site can show your services, photos and contact details and still accept enquiries. A dashboard for editing pages yourself needs a separate quote.",
        some_features: ["Static website", "Five pages"],
      },
      {
        question: "Can I start with just one page?",
        answer: "Yes. A landing page costs {price:landing-page-basic}. If you later want separate service pages, ask for a revised quote covering what can be reused and what needs to change.",
        some_features: ["Landing page"],
      },
      {
        question: "Do I have to pay for SEO every month?",
        answer: "No. Basic search setup is included in the website build. Ongoing SEO is optional and costs {price:seo} a month. Domain and hosting renewals are separate.",
        some_features: ["Basic SEO"],
      },
      {
        question: "How long does a website take?",
        answer: "The date is confirmed in your written quote and counts from the advance and your business details. A landing page is usually ready in {delivery:landing-page-basic}. A business website is usually ready in {delivery:website}.",
        some_features: ["Timeline"],
      },
      {
        question: "What if I need more than five pages or extra features?",
        answer: "Tell Rahul the pages and features in your enquiry. He replies with a revised written quote that names what can be reused and what is new. Extra pages, a content dashboard, booking and payments are custom quotes, so there is no list price for them.",
        some_features: ["Custom quote"],
      },
      {
        question: "Does the price include an online store?",
        answer: "An online store needs a custom quote. Include the number of products, payment methods and delivery options in your enquiry so Rahul can price the work.",
        some_features: ["Custom quote"],
      },
    ],
    relatedServiceSlug: "seo-websites",
    relatedBlogSlug: "landing-pages-vs-seo-websites-what-should-you-launch-first",
    relatedProjectSlug: "kalyamram",
    links: [
      { title: "Hiring a developer: what the build covers", path: "/website-development" },
      { title: "Planning a website with a budget under Rs. 10,000", path: "/website-development-under-10000" },
      { title: "Choosing a package on a small budget", path: "/affordable-website-development" },
      { title: "Landing page cost in India: what the price covers", path: "/blog/website-development/landing-page-cost-india" },
    ],
    priceSlugs: ["landing-page-basic", "website"],
    areaServed: "India",
    updatedAt: "2026-12-14",
    keywords: [
      "website design cost in India",
      "website cost in India",
      "website price in India",
      "landing page price",
      "business website price",
    ],
    heroImage: heroWebsite,
    accent: {
      primary: "#ffdb59",
      secondary: "#121212",
      glow: "rgba(255, 219, 89, 0.24)",
    },
  },
  {
    slug: "website-redesign-services",
    path: "/website-redesign-services",
    navLabel: "Website Redesign Services",
    metaTitle: "Website Redesign Services for Small Businesses | ReddyStack",
    metaDescription:
      "Website redesign for small businesses: Rahul reviews your current URLs, content and enquiry path, then quotes the relaunch in writing. Not a flat migration price.",
    eyebrow: "Website Redesign Services",
    shortTitle: "website redesign services",
    headline: "Website redesign services for sites that need better clarity, SEO, and lead flow.",
    intro:
      "A redesign improves an existing website's content, navigation and enquiry path while keeping the pages and links that already work. It is quoted after Rahul reviews your current URLs, content and integrations, so the price follows the problems on your site. The {price:website} five-page package is the price for a new site, not a blanket migration price.",
    heroHighlights: [
      "Improve website structure before changing visuals",
      "Repair weak messaging, page hierarchy, and CTAs",
      "Keep redesign scope practical and launch-ready",
    ],
    fitTitle: "Problems a redesign can address",
    fitIntro:
      "This page is for teams that already have a website but need it to communicate better, feel more credible, and support search visibility or inquiries more clearly.",
    fitBullets: [
      "Your current website looks dated or generic",
      "Visitors do not understand your services quickly enough",
      "The site has weak SEO structure, slow pages, or unclear inquiry paths",
    ],
    includedTitle: "What a practical redesign usually includes",
    includedBullets: [
      "Homepage and service-section restructuring around real buyer questions",
      "Updated messaging, CTA flow, and page hierarchy",
      "SEO hygiene, metadata review, internal links, and crawl-friendly structure",
      "Performance cleanup, responsive checks, and launch support",
      "Optional migration from a weak template or older website setup",
    ],
    processTitle: "How the redesign is scoped",
    processSteps: [
      {
        label: "01. Audit",
        text: "Review the current website, page purpose, SEO gaps, content quality, and conversion path.",
      },
      {
        label: "02. Rebuild",
        text: "Restructure the pages and messaging before polishing visuals so the redesign has a business reason.",
      },
      {
        label: "03. Relaunch",
        text: "Ship the improved website with cleaner SEO foundations, analytics, and practical post-launch checks.",
      },
    ],
    whyTitle: "Preserve useful paths while fixing the weak ones",
    whyParagraphs: [
      "Before changing the design, list existing URLs, important downloads, forms and integrations. Review available search and analytics data to understand which pages people actually use. A page with an unattractive layout may still answer an important question or receive relevant links; replacing the site should not erase that value accidentally.",
      "Give each old URL a decision: retain it, improve it, merge it into a relevant page or retire it appropriately. Where an address changes, plan a relevant redirect and update internal links. Sending every old page to the homepage can leave visitors unable to find what they expected.",
      "Review content with the business owner. Remove outdated services, unsupported claims and old contact information. Rewrite pages around current customer questions, including eligibility, process and exclusions. The point is to make the offer more understandable, not merely to place the same vague copy in a newer layout.",
      "Test the release against a checklist of old and new journeys. Confirm the live forms reach the right recipient, important links work and the site behaves on smaller screens. Keep a record of launch changes and agree who will monitor issues afterward. Search positions can change, so a redesign proposal should not promise to preserve every ranking."
    ],
    pricingTitle: "Redesign pricing approach",
    pricingText:
      "A redesign is quoted in writing after the review, not from a page count. Scope depends on the existing site, content condition, integrations, migration and the extent of rebuilding. A visual refresh, a content rewrite and a platform move involve different work. Share the current URL and the problems you want resolved, so the quote can name the affected pages, old-URL redirects and release checks. A brand new five-page site is {price:website}.",
    finalCtaTitle: "Turn an unclear website into a stronger business asset.",
    finalCtaText:
      "If your current website is not explaining the offer clearly or creating enough inquiries, start with a focused redesign review.",
    faqItems: [
      {
        question: "When should a business redesign its website?",
        answer:
          "A redesign is worth considering when the site looks outdated, loads slowly, fails to explain services clearly, has weak SEO structure, or does not generate enough serious inquiries.",
        some_features: ["Outdated Website", "SEO Structure", "Lead Flow"],
      },
      {
        question: "Is website redesign different from building a new website?",
        answer:
          "Yes. A redesign starts from an existing site and decides what should be kept, rewritten, restructured, or rebuilt. A new website usually starts from a blank scope.",
        some_features: ["Existing Site", "Rebuild Scope", "Content Review"],
      },
      {
        question: "Can a redesign improve SEO?",
        answer:
          "Yes, if the redesign fixes headings, metadata, page hierarchy, internal links, speed, content clarity, and crawl issues. Visual changes alone do not guarantee SEO improvement.",
        some_features: ["Metadata", "Internal Links", "Performance"],
      },
      {
        question: "How much does a website redesign cost?",
        answer:
          "It is quoted after Rahul reviews your current site: page count, content changes, old URLs to redirect, SEO repair, design depth and whether the existing setup can be reused. The {price:website} package prices a new site of up to five pages; it is not a flat price for moving or rebuilding an existing one.",
        some_features: ["Redesign Cost", "Page Count", "SEO Repair"],
      },
    ],
    relatedServiceSlug: "seo-websites",
    relatedBlogSlug: "landing-pages-vs-seo-websites-what-should-you-launch-first",
    relatedProjectSlug: "reelsxpress",
    contactService: "website",
    updatedAt: "2026-12-14",
    links: [
      { title: "Checklist before you relaunch a website", path: "/blog/website-development/website-redesign-checklist" },
      { title: "Starting a new site instead: website development", path: "/website-development" },
      { title: "What a new five-page site costs in India", path: "/how-much-does-a-website-cost-in-india" },
      { title: "Website build and delivery details", path: "/service/seo-websites" },
    ],
    heroImage: heroWebsite,
    accent: {
      primary: "#00cc97",
      secondary: "#121212",
      glow: "rgba(0, 204, 151, 0.24)",
    },
  },
  {
    slug: "landing-page-development-for-lead-generation",
    path: "/landing-page-development-for-lead-generation",
    navLabel: "Landing Page Development Services",
    metaTitle: "Landing Page Development Services | ReddyStack",
    metaDescription:
      "Landing page development for lead generation: one focused page, enquiry form, WhatsApp and call buttons and SEO basics, {price:landing-page-basic} one time in India.",
    eyebrow: "Lead Generation Landing Pages",
    shortTitle: "landing page development",
    headline: "Landing page development services for campaigns that need clearer leads.",
    intro:
      "A ReddyStack landing page is one fast page with one job: turn visitors into enquiries. In India it costs {price:landing-page-basic}, one time. It is usually ready in {delivery:landing-page-basic} once the advance is paid and we have your business details. Rahul Reddy Adelli builds it from Hyderabad, with the information a visitor needs and a checked route to your phone.",
    heroHighlights: [
      "Focused page structure for one offer or campaign",
      "Lead forms, analytics, and conversion-aware CTAs",
      "Built for Facebook, Instagram and Google ad campaigns",
    ],
    fitTitle: "One offer and a clear next action",
    fitIntro:
      "This page is for businesses that do not need a full website for a campaign, but do need a focused page that explains one offer clearly and captures serious interest.",
    fitBullets: [
      "You run Facebook, Instagram or Google ads for one service and need a page that matches the ad",
      "You want a lead generation landing page for a small business, a launch or a single offer",
      "You need forms, tracking and clear calls to action live quickly, without a full website",
    ],
    includedTitle: "What a lead-focused landing page includes",
    includedBullets: [
      "One clear offer, audience, and conversion action",
      "Headline, proof you can substantiate, benefits, process, FAQ and an enquiry form",
      "WhatsApp, call and form buttons, with every enquiry sent to your phone",
      "SEO basics, speed optimisation and a responsive layout for mobile and desktop",
      "One round of small text changes within 7 days of launch",
      "Analytics and event tracking for lead actions, where agreed in the scope",
      "Optional payment gateway or lightweight workflow handoff, quoted separately",
    ],
    processTitle: "How the landing page is planned",
    processSteps: [
      {
        label: "01. Offer",
        text: "Define the one thing the page must sell, explain, or validate.",
      },
      {
        label: "02. Message",
        text: "Shape the headline, proof, benefits, and CTA around one visitor intent.",
      },
      {
        label: "03. Track",
        text: "Launch with forms, analytics, and event tracking so leads can be measured.",
      },
    ],
    whyTitle: "Connect the ad promise to the enquiry and follow-up",
    whyParagraphs: [
      "A campaign page should answer the question that brought the visitor there. If the ad promises a particular service, area or starting offer, the page needs to explain those details clearly. A generic homepage can force the visitor to work out whether the offer applies to them.",
      "Use proof you can substantiate. A new business can explain its process, show labelled demo work and describe deliverables without inventing testimonials. Include the practical details that help someone decide: who the service fits, what is excluded, how a quote works and what happens after contact.",
      "Ask for the information needed to respond, without turning the form into a long interview. Decide where submissions go, how the user sees success and what happens after an error. If the next step is WhatsApp or a call, a click records interest; it does not by itself prove a conversation or qualified lead occurred.",
      "The page is only one part of the campaign. Assign someone to respond and record enquiry quality so later changes have a basis. A split test needs a clear question and enough relevant traffic; changing the design every few days on a low-volume campaign may produce little useful evidence."
    ],
    pricingTitle: "Landing page pricing approach",
    pricingText:
      "A landing page is {price:landing-page-basic} one time for one page with one offer and one action. Domain and hosting are paid to your provider separately. A content dashboard or a payment or booking workflow needs a custom quote and should be specified rather than assumed to be a simple button. Ad spend is paid by you directly to Meta, and campaign management is a separate monthly service. Need several pages? A business website with up to five pages is {price:website}.",
    finalCtaTitle: "Launch a landing page built around one clear action.",
    finalCtaText:
      "If you need a landing page for Facebook ads, Google ads or one service, start with the offer and the action you want visitors to take.",
    faqItems: [
      {
        question: "What is a lead generation landing page?",
        answer:
          "It is a focused page built around one offer and one conversion action, such as submitting a form, booking a call, joining a waitlist, or requesting a quote.",
        some_features: ["Lead Form", "Single Offer", "Conversion"],
      },
      {
        question: "How much does a landing page cost?",
        answer:
          "In India, a ReddyStack landing page costs {price:landing-page-basic}, one time. It includes the enquiry form, WhatsApp and call buttons, SEO basics and speed optimisation. Domain and hosting are paid to your provider separately.",
        some_features: ["Landing Page Price", "One Time"],
      },
      {
        question: "When is a landing page enough, and when do I need a website?",
        answer:
          "A landing page is enough for one offer and one action, such as an ad campaign for a single service. Choose the business website ({price:website}, up to five pages) when customers need to compare several services, areas or proof, or find you in search for more than one service.",
        some_features: ["Campaign Page", "Website", "Search Structure"],
      },
      {
        question: "Can a landing page include payment gateway setup?",
        answer:
          "Yes, when the offer needs direct payment or booking flow. The scope depends on the payment provider, checkout flow, and confirmation requirements.",
        some_features: ["Payment Gateway", "Checkout", "Booking"],
      },
      {
        question: "Will a landing page work for Facebook ads?",
        answer:
          "Yes, when the page repeats the ad's promise and asks for one action. Meta ads management is a separate monthly service at {price:meta-ads}, and ad spend is paid by you directly to Meta. A launch, waitlist or app page follows the same one-page structure.",
        some_features: ["Facebook Ads", "Ad Spend", "One Action"],
      },
      {
        question: "How long does a landing page take?",
        answer:
          "Usually {delivery:landing-page-basic} once the advance is paid and you have sent your logo, photos and offer details. The date is confirmed in your written quote.",
        some_features: ["Timeline", "Written Quote"],
      },
    ],
    relatedServiceSlug: "seo-websites",
    relatedBlogSlug: "landing-pages-vs-seo-websites-what-should-you-launch-first",
    relatedProjectSlug: "reelsxpress",
    contactService: "landing-page-basic",
    priceSlugs: ["landing-page-basic"],
    currencyLinks: true,
    updatedAt: "2026-12-14",
    links: [
      { title: "What a landing page costs in India", path: "/blog/website-development/landing-page-cost-india" },
      { title: "Measure landing page enquiries with conversion tracking", path: "/blog/website-development/landing-page-conversion-tracking" },
      { title: "Compare a one-page and a five-page website", path: "/how-much-does-a-website-cost-in-india" },
      { title: "When you need more than one page: business websites", path: "/website-development" },
      { title: "Send ad traffic to the page: Facebook and Instagram ads", path: "/service/meta-ads" },
    ],
    keywords: [
      "landing page development services",
      "landing page development",
      "lead generation landing page",
      "landing page design services",
      "landing page for Facebook ads",
    ],
    heroImage: heroWebsite,
    accent: {
      primary: "#19b3f1",
      secondary: "#121212",
      glow: "rgba(25, 179, 241, 0.24)",
    },
  },
];
