import type { PortfolioProject } from '../PortfolioProjectsData';
import gitWallImage from '@/assets/img/portfolio/port-inner-up-2.jpg';
import reelsXpressImage from '@/assets/img/portfolio/port-inner-up-3.jpg';
import bachelorBrotherImage from '@/assets/img/portfolio/portfolio-2.jpg';

export const webProjects: PortfolioProject[] = [
  {
    id: 4,
    slug: 'gitwall-app',
    path: '/portfolio/gitwall-app',
    title: 'GitWall App',
    category: 'Developer Tool',
    year: 2025,
    client: "Personal / demo project",
    role: 'Product Design, UX Direction, Build Execution',
    services: ['Custom Web App', 'Dashboard UX', 'MVP Development'],
    summary:
      "A developer-tool concept exploring product explanation, first-use orientation and a readable interface.",
    heroDescription:
      "A personal/demo developer-facing product project. The work described focuses on explaining the tool and helping a visitor understand its first-use journey.",
    heroStats: [
      {
        "value": "01",
        "label": "Explain the purpose"
      },
      {
        "value": "02",
        "label": "Orient the user"
      },
      {
        "value": "03",
        "label": "Keep the interface readable"
      }
    ],
    aboutTitle: "Explain a technical idea before adding more interface.",
    aboutDescription: [
      "GitWall App explores the presentation of a developer-facing utility. Technical users still need to understand what a product does, what information it uses and what action to take first. A dense interface cannot supply that explanation on its own.",
      "The design direction gives the product's purpose a place before deeper interaction. Clear labels and an understandable starting point help a visitor assess whether the tool is relevant. The visual language can remain technical without assuming every visitor already knows the workflow.",
      "First-use and repeated-use needs differ. A new user needs context for an empty screen, while a returning user may want direct access to familiar information. Those states should be considered together so guidance does not become a permanent obstacle to routine use.",
      "This page describes a personal/demo concept. It does not claim a production integration, a verified feature inventory, adoption figures or a measured improvement in developer productivity. Those claims would require separate evidence.",
      "For a similar live tool, the brief should identify the source of data, required permissions, refresh behaviour and what happens when access expires. Before adding more interface areas, check whether a user can explain the product's purpose and complete the intended first action with representative information."
    ],
    overviewLead:
      "The project centres on product communication and orientation. It is presented as design and development exploration rather than commercial proof.",
    overviewPoints: [
      "Describe the product's purpose before asking the visitor to interpret technical details.",
      "Make the initial state and first useful action understandable, including when no data is available.",
      "Keep any future capability claims tied to functionality that has actually been implemented and checked."
    ],
    results: [
      {
        "value": "01",
        "label": "A clear product explanation"
      },
      {
        "value": "02",
        "label": "First-use orientation"
      },
      {
        "value": "03",
        "label": "Readable information hierarchy"
      }
    ],
    ctaLabel: 'Build a Product Like This',
    ctaHref: '/contact',
    metaTitle: "GitWall App Developer-Tool Demo | ReddyStack",
    metaDescription:
      "A personal developer-tool concept focused on product explanation and first-use clarity. Explore the design priorities and scope of the demo.",
    listingImage: gitWallImage,
    listingBackgroundImage: '/assets/img/portfolio/port-inner-up-2.jpg',
    thumbVariant: 4,
    featuredOnHome: true,
  },
  {
    id: 5,
    slug: 'reelsxpress',
    path: '/portfolio/reelsxpress',
    title: 'ReelsXpress Landing Page Concept',
    category: 'Social Media',
    year: 2025,
    client: "Personal / demo project",
    role: 'Brand Landing Page, UX Polish, Conversion Direction',
    services: ['Landing Page Development', 'Lead Generation Page', 'Offer Structuring'],
    summary:
      "A service-website demo exploring how offer details, pricing information and contact actions fit into a clear page sequence.",
    heroDescription:
      "A standalone landing-page demo focused on offer presentation, section order and mobile readability. It is separate from the live booking platform and admin tools Rahul built for ReelsXpress as a freelancer. No campaign results are claimed.",
    heroStats: [
      {
        "value": "01",
        "label": "Explain the offer"
      },
      {
        "value": "02",
        "label": "Clarify the scope"
      },
      {
        "value": "03",
        "label": "Guide the enquiry"
      }
    ],
    aboutTitle: "Help a visitor compare the service before asking them to enquire.",
    aboutDescription: [
      "ReelsXpress explores the structure of a website presenting social-media services. The design problem is practical: visitors need to understand what is offered, what a package includes and how to discuss their needs without decoding a long series of promotional claims.",
      "Section order matters because each part should answer the next reasonable question. An introduction establishes the offer, scope information explains what is delivered and the contact action gives the visitor a route to discuss details. Repeating a button does not replace missing information about the service.",
      "Pricing presentation needs context. A figure is difficult to assess without deliverables, exclusions and any conditions. In a real service brief, those details would need approval from the business before publication. Any project examples or testimonials would also need accurate labels and permission.",
      "This is personal/demo work. The portfolio does not claim that the page increased bookings, improved conversion rates or produced customer revenue. The focus is the information structure and the design questions described, rather than an unverified commercial outcome.",
      "For a similar service site, prepare the exact offer, asset requirements, review process and enquiry details before design review. On mobile, check whether a visitor can compare the scope and reach contact without losing their place. Real enquiries can later reveal which questions the page still needs to answer."
    ],
    overviewLead:
      "The demo is useful for discussing how a service offer is explained and how the page supports an informed enquiry.",
    overviewPoints: [
      "Sequence the offer, scope information and contact action so the visitor can follow the decision.",
      "Present pricing only with the inclusions and conditions needed to understand it.",
      "Review smaller screens for readable content and accessible enquiry links; assess actual outcomes separately when evidence exists."
    ],
    results: [
      {
        "value": "01",
        "label": "Offer-led page structure"
      },
      {
        "value": "02",
        "label": "Scope and pricing context"
      },
      {
        "value": "03",
        "label": "A clear enquiry route"
      }
    ],
    ctaLabel: 'Start Similar Landing Page',
    ctaHref: '/contact',
    metaTitle: "ReelsXpress Service Website Demo | ReddyStack",
    metaDescription:
      "A personal service-website demo exploring offer structure, pricing context and mobile enquiry flow. No paid client or conversion results are claimed.",
    listingImage: reelsXpressImage,
    listingBackgroundImage: '/assets/img/portfolio/port-inner-up-3.jpg',
    thumbVariant: 4,
    featuredOnHome: true,
  },
  {
    id: 6,
    slug: 'bachelor-brother',
    path: '/portfolio/bachelor-brother',
    title: 'Bachelor Brother',
    category: 'Restaurant Website',
    year: 2024,
    client: "Personal / demo project",
    role: 'Brand Site Direction, Menu Presentation, Local Business UX',
    services: ['Restaurant Website Development', 'Small Business Website', 'Mobile-First UX'],
    summary:
      "A restaurant-website concept exploring menu discovery, business information and practical contact paths for mobile visitors.",
    heroDescription:
      "A personal/demo restaurant website project. The concept balances brand presentation with the information someone needs before deciding to visit or enquire.",
    heroStats: [
      {
        "value": "01",
        "label": "Find the menu information"
      },
      {
        "value": "02",
        "label": "Understand the business"
      },
      {
        "value": "03",
        "label": "Reach the next step"
      }
    ],
    aboutTitle: "Put the visitor's immediate questions within reach.",
    aboutDescription: [
      "Bachelor Brother explores a restaurant website where atmosphere and practical information need to work together. A visitor may appreciate the visual style, but still needs to understand the food, where the business is and how to contact it.",
      "The content direction keeps menu-related information and contact intent close to the brand presentation. A useful restaurant page should not make a phone user search through decorative sections for basic details. The immediate task may be checking an item, planning a visit or asking a question.",
      "A live version would need accurate hours, menu details, location and the ordering or booking methods actually supported. Those details change, so the business needs a clear way to maintain them. A button should not imply an online booking or ordering service unless the corresponding workflow exists.",
      "This is a personal/demo concept, not a paid restaurant case study. No visit growth, booking count, search ranking or sales result is reported. The page describes design priorities and questions that a real project would need to resolve.",
      "For a similar brief, collect current menu information, approved photographs, business details and the preferred contact action. Test a small screen and a slower connection. Review the text as well as the visual presentation: prices, availability and location details are only useful when the owner confirms they are current."
    ],
    overviewLead:
      "The project frames a restaurant site around the information a prospective visitor needs, with visual mood supporting that task.",
    overviewPoints: [
      "Make menu-related information understandable without relying only on decorative imagery.",
      "Place accurate business and contact details where mobile visitors can find them.",
      "Match every booking, ordering or contact label to the real action available in the intended implementation."
    ],
    results: [
      {
        "value": "01",
        "label": "Menu and offer visibility"
      },
      {
        "value": "02",
        "label": "Practical business information"
      },
      {
        "value": "03",
        "label": "Mobile contact clarity"
      }
    ],
    ctaLabel: 'Plan a Restaurant Website',
    ctaHref: '/contact',
    metaTitle: "Bachelor Brother Restaurant Website Demo | ReddyStack",
    metaDescription:
      "A personal restaurant-website concept covering menu discovery, business details and mobile contact paths. Read the demo's design priorities.",
    listingImage: bachelorBrotherImage,
    listingBackgroundImage: '/assets/img/portfolio/portfolio-2.jpg',
    thumbVariant: 4,
    featuredOnHome: true,
  },
];
