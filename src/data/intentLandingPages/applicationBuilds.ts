import type { IntentLandingPage } from '../IntentLandingPagesData';
import heroMvp from "@/assets/img/portfolio/port-inner-up-2.jpg";

export const applicationBuilds: IntentLandingPage[] = [
  {
    slug: "mobile-app-development-services",
    path: "/app-development",
    navLabel: "App Development Services",
    metaTitle: "App Development Services | ReddyStack",
    metaDescription:
      "Mobile app development services for founders and businesses that need lean product scoping, mobile-first flows, MVP builds, and practical launch support.",
    eyebrow: "Mobile App Development Services",
    shortTitle: "mobile app development services",
    headline: "Mobile app development services for founders who need a usable first release.",
    intro:
      "Plan and build a mobile-first product around the task users need to complete. ReddyStack helps define the first release, screens, data and integrations before committing to a platform or feature list.",
    heroHighlights: [
      "Mobile-first product planning and app flow structure",
      "MVP app development with lean release scope",
      "Founder-led delivery for early-stage and business app ideas",
    ],
    fitTitle: "When a mobile workflow is needed",
    fitIntro:
      "This page is for founders, service businesses, and internal teams that need a mobile-first app, MVP, or product workflow without turning version one into an oversized build.",
    fitBullets: [
      "You need to validate an app idea with a focused first release",
      "You need mobile-first workflows, screens, user journeys, or app planning",
      "You want a practical path from idea to MVP before investing in a larger product",
    ],
    includedTitle: "What mobile app development can include",
    includedBullets: [
      "App idea scoping, feature prioritization, and release planning",
      "Mobile-first user flows, screens, and onboarding structure",
      "MVP implementation support for core journeys and launch-ready demos",
      "Backend or integration planning where the product needs real workflow depth",
      "Post-launch iteration guidance based on user feedback and business goals",
    ],
    processTitle: "How the mobile app build stays lean",
    processSteps: [
      {
        label: "01. Define use case",
        text: "Clarify what the user must do in the first version and what can wait.",
      },
      {
        label: "02. Shape flows",
        text: "Map mobile-first screens, states, and core actions around the main user journey.",
      },
      {
        label: "03. Launch version one",
        text: "Build a usable release, demo, or MVP that can earn feedback before scope expands.",
      },
    ],
    whyTitle: "Choose the delivery format for the actual task",
    whyParagraphs: [
      "A mobile-friendly web application may cover a workflow people open through a link. A native mobile app introduces different distribution, device and maintenance requirements. Discuss offline use, camera or location access, notifications and app-store delivery before assuming one format includes the other.",
      "Map the full journey from first visit to completion. For a hypothetical appointment product, this includes choosing a slot, confirming details, receiving confirmation and cancelling under the agreed rules. A collection of polished screens does not establish that the booking and notification logic work.",
      "Mobile testing needs realistic conditions. Consider a slow connection, a user leaving and returning to the app, denied device permissions and an interrupted submission. Make error messages understandable and avoid asking the user to repeat information that the product has already accepted.",
      "The release scope should name account ownership, backend services, supported devices, distribution requirements and post-launch responsibilities. Store review or third-party approval cannot be promised as a fixed outcome. The useful first version is the one that completes the agreed job and gives the owner a manageable way to support it."
    ],
    pricingTitle: "Mobile app pricing approach",
    pricingText:
      "The estimate depends on the delivery platform, workflows, roles, device features, backend and integrations. A browser-based demo and an app-store release are different projects. Hosting, platform accounts, usage charges and ongoing updates should be visible alongside the implementation quote.",
    finalCtaTitle: "Build the mobile app version that can actually launch.",
    finalCtaText:
      "If you need mobile app development services or an MVP app build, start with the core user journey and ReddyStack will help scope version one.",
    faqItems: [
      {
        question: "Does ReddyStack build full mobile apps or only MVPs?",
        answer:
          "ReddyStack can support MVP app builds, mobile-first product flows, and practical application builds. The recommended scope depends on the product stage and the user journey.",
        some_features: ["MVP App", "Product Flows", "Application Build"],
      },
      {
        question: "Can you help plan app features before development?",
        answer:
          "Yes. Feature planning, user flows, release scope, and screen-level priorities are part of the app development process when the idea needs clearer shape.",
        some_features: ["Feature Planning", "User Flows", "Release Scope"],
      },
      {
        question: "Is mobile app development useful for internal tools?",
        answer:
          "Yes. Some businesses need mobile-first internal tools for field teams, operations, lead handling, or repeated workflows. The build should match the real behavior users need.",
        some_features: ["Internal Tools", "Operations", "Mobile-first UX"],
      },
      {
        question: "How do I know if I need an app instead of a website?",
        answer:
          "An app makes sense when users need repeated actions, saved state, dashboards, account logic, or workflows. A website is usually better when the main need is discovery, trust, and lead generation.",
        some_features: ["Website vs App", "User State", "Workflows"],
      },
    ],
    relatedServiceSlug: "applications",
    relatedBlogSlug: "when-to-build-an-application-instead-of-a-website",
    relatedProjectSlug: "gitwall-app",
    keywords: [
      "mobile app development services",
      "MVP app development",
      "app development services",
      "mobile first application development",
      "startup app development",
    ],
    heroImage: heroMvp,
    accent: {
      primary: "#ff759c",
      secondary: "#121212",
      glow: "rgba(255, 117, 156, 0.24)",
    },
  },
  {
    slug: "custom-web-application-development-services",
    path: "/custom-web-application-development-services",
    navLabel: "Custom Web Application Development Services",
    metaTitle: "Custom Web Application Development Services | ReddyStack",
    metaDescription:
      "Custom web application development services for dashboards, internal tools, portals, workflow systems, and MVP products with practical scope.",
    eyebrow: "Custom Web Application Development",
    shortTitle: "custom web application development",
    headline: "Custom web application development services for workflows that need more than a website.",
    intro:
      "ReddyStack builds custom web applications, dashboards, internal tools, portals, and workflow systems for teams that need users to do something, not just read information. The work starts with process clarity, then turns the core flow into a usable product surface.",
    heroHighlights: [
      "Custom web apps, dashboards, portals, and internal tools",
      "Workflow-first planning for real business actions",
      "Practical development scope for startups and growing teams",
    ],
    fitTitle: "When users need to manage records",
    fitIntro:
      "This page is for businesses that have outgrown manual spreadsheets, static pages, or disconnected tools and need a custom web app that supports real workflows.",
    fitBullets: [
      "You need dashboards, admin panels, portals, or workflow tools",
      "Users need accounts, saved data, repeated actions, or approvals",
      "You want to scope the first useful version before building a larger platform",
    ],
    includedTitle: "What custom web app development can include",
    includedBullets: [
      "Workflow mapping, user roles, screen planning, and release boundaries",
      "Dashboard, portal, admin, or internal-tool interface development",
      "Form-driven processes, data handling, authentication planning, and integrations",
      "MVP-style delivery so the first version launches without unnecessary complexity",
      "Iteration support after real users start exposing gaps and improvements",
    ],
    processTitle: "How the web app is scoped",
    processSteps: [
      {
        label: "01. Map workflow",
        text: "Understand what users need to do, what data moves, and where current manual work breaks.",
      },
      {
        label: "02. Define version one",
        text: "Choose the smallest useful product surface: roles, screens, actions, and essential logic.",
      },
      {
        label: "03. Build usable flow",
        text: "Implement the core web application so the team can use it, test it, and improve from reality.",
      },
    ],
    whyTitle: "Write the workflow rules before building the dashboard",
    whyParagraphs: [
      "List the records the application manages and the people allowed to use them. For a hypothetical approval tool, an employee submits a request, a manager approves it and an administrator corrects account details. Those roles require different actions and visibility, even if they share a similar screen.",
      "Decide how each record changes state. What happens when a request is edited after approval, submitted twice or withdrawn? Which changes need a history? These questions determine the data and permission checks. They are more important to a working application than the number of dashboard widgets.",
      "Use a representative workflow as the first build slice. Include validation, an empty state, a failed operation and the final confirmation. Where another service is involved, decide what a timeout means and how to retry without duplicating the action. Test with more than one role and with records belonging to different users.",
      "Handover should cover access, deployment, backup responsibilities, exports and how errors reach the operator. Any data migration needs a clear source and checks for missing or duplicate records. Extra workflows can follow later, but the first one should already be safe and practical to operate."
    ],
    pricingTitle: "Custom web application pricing approach",
    pricingText:
      "Price depends on rules, roles, data, integrations and operational requirements as well as screens. A limited internal tool is a different scope from a customer-facing subscription product. The proposal should separate implementation from hosting, external services, data migration and maintenance where relevant.",
    finalCtaTitle: "Turn the workflow into a web app people can use.",
    finalCtaText:
      "If your business needs a custom web application, dashboard, portal, or internal tool, start with the workflow and ReddyStack will shape a practical first release.",
    faqItems: [
      {
        question: "What counts as a custom web application?",
        answer:
          "A custom web application is a browser-based product where users perform actions such as logging in, submitting data, managing workflows, viewing dashboards, approving requests, or using internal tools.",
        some_features: ["Dashboards", "Portals", "Internal Tools"],
      },
      {
        question: "Is a web app different from a normal website?",
        answer:
          "Yes. A website mainly explains and converts. A web app supports repeated actions, account logic, workflows, saved data, or operational tasks.",
        some_features: ["Website vs Web App", "User Actions", "Saved Data"],
      },
      {
        question: "Can a custom web app start as an MVP?",
        answer:
          "Yes. Many custom web apps should start as MVPs so the first version validates the workflow before the product expands into more roles, reports, or integrations.",
        some_features: ["MVP", "Workflow Validation", "Version One"],
      },
      {
        question: "Can ReddyStack build internal business tools?",
        answer:
          "Yes. ReddyStack can support internal tools, dashboards, portals, and workflow interfaces when the business needs a cleaner system than spreadsheets or scattered manual steps.",
        some_features: ["Business Tools", "Dashboards", "Workflow Systems"],
      },
    ],
    relatedServiceSlug: "applications",
    relatedBlogSlug: "how-to-plan-application-features-before-development-starts",
    relatedProjectSlug: "multi-format-converter",
    keywords: [
      "custom web application development services",
      "custom web application development",
      "custom web app development",
      "web application development services",
      "internal tool development",
    ],
    heroImage: heroMvp,
    accent: {
      primary: "#19b3f1",
      secondary: "#121212",
      glow: "rgba(25, 179, 241, 0.24)",
    },
  },
];
