import type { PortfolioProject } from '../PortfolioProjectsData';
import kalyamRamImage from '@/assets/img/portfolio/port-inner-up-1.jpg';
import multiFormatConverterImage from '@/assets/img/portfolio/port-inner-up-4.jpg';
import telegramBotImage from '@/assets/img/portfolio/port-inner-up-5.jpg';

export const utilityProjects: PortfolioProject[] = [
  {
    id: 1,
    slug: 'kalyamram',
    path: '/portfolio/kalyamram',
    title: 'KalyamRam',
    category: 'Portfolio Website',
    year: 2025,
    client: "Personal / demo project",
    role: 'Strategy, UI/UX, Frontend Build',
    services: ['Website Development', 'Portfolio Website', 'Responsive Website Development'],
    summary:
      "A personal portfolio demo exploring how to introduce a person, present work and guide a visitor to contact.",
    heroDescription:
      "A personal/demo website project focused on the order of information: introduction, capabilities, selected work and contact. This is not a paid client case study.",
    heroStats: [
      {
        "value": "01",
        "label": "Introduce the person"
      },
      {
        "value": "02",
        "label": "Explain the work"
      },
      {
        "value": "03",
        "label": "Make contact clear"
      }
    ],
    aboutTitle: "A portfolio should answer more than who built it.",
    aboutDescription: [
      "KalyamRam explores a familiar portfolio problem: a visitor sees a name and visual work but has to work out what the person offers or why a project matters. The design direction groups the introduction, capabilities and selected work into an understandable sequence.",
      "The central content decision is to give the work context. A project title or image alone does not explain the problem, the person's role or what was produced. Short descriptions can provide that context without turning the opening page into a lengthy biography.",
      "Contact belongs near the decision to enquire. A visitor who has understood the work should be able to find the next step without returning to the top or choosing among several unrelated actions. On a smaller screen, readable descriptions and an obvious link matter more than preserving a desktop composition exactly.",
      "This is personal/demo work. The page describes the intended structure and design focus; it does not report client enquiries, usability-study results or commercial improvements. Those outcomes would require evidence from a real deployment and its users.",
      "For a similar portfolio, prepare an introduction, a short capability list and a factual note for each project. Identify personal, demo and client work accurately. The useful review question is whether a new visitor can explain what you do and where to contact you after reading the page."
    ],
    overviewLead:
      "The project can be reviewed through three practical questions. They describe the design priorities, rather than measured performance results.",
    overviewPoints: [
      "Introduction: can a visitor identify the person, focus and type of work without interpreting vague claims?",
      "Project context: does each example explain its purpose and the role involved?",
      "Contact: is the next action easy to find after the visitor has reviewed the work, including on a phone?"
    ],
    results: [
      {
        "value": "01",
        "label": "Clear introduction and capabilities"
      },
      {
        "value": "02",
        "label": "Project descriptions with context"
      },
      {
        "value": "03",
        "label": "A visible contact path"
      }
    ],
    ctaLabel: 'Start Similar Project',
    ctaHref: '/contact',
    metaTitle: "KalyamRam Portfolio Website Demo | ReddyStack",
    metaDescription:
      "Explore a personal portfolio demo focused on introduction, project context and contact flow. Personal work, with no paid client or performance claims.",
    listingImage: kalyamRamImage,
    listingBackgroundImage: '/assets/img/portfolio/port-inner-up-1.jpg',
    thumbVariant: 4,
    featuredOnHome: true,
  },
  {
    id: 2,
    slug: 'multi-format-converter',
    path: '/portfolio/multi-format-converter',
    title: 'Multi-Format Converter',
    category: 'File Tool',
    year: 2025,
    client: "Personal / demo project",
    role: 'Product Planning, UI Flow, App Build',
    services: ['Custom Web Application', 'Tool UX', 'Workflow Application'],
    summary:
      "A file-conversion tool concept organised around selecting a file, choosing an output and understanding the result.",
    heroDescription:
      "A personal/demo utility project exploring a short, understandable conversion journey. The focus is the interface and workflow described here, not a claim about production usage or supported formats.",
    heroStats: [
      {
        "value": "01",
        "label": "Select the input"
      },
      {
        "value": "02",
        "label": "Choose the output"
      },
      {
        "value": "03",
        "label": "Understand the result"
      }
    ],
    aboutTitle: "Make the next step clear in a small utility.",
    aboutDescription: [
      "Multi-Format Converter explores how a single-purpose tool can explain its operation without making a user learn a complex interface. The core sequence is file selection, format choice and an output state. Each step should make the next decision apparent.",
      "A converter's interface needs more than an upload button. People need to understand which input they selected and what the requested output means. A concise description beside the choice can be more useful than several decorative controls competing for attention.",
      "The design direction keeps the utility's action central. First-time users need orientation, while repeat users need a short route through familiar steps. Clear state changes help both groups understand whether the tool is waiting, processing or ready to present a result.",
      "This is a personal/demo product concept. No conversion-success rate, customer count, processing-speed benchmark or production availability is reported. The portfolio description should not be used as a specification of supported file types, limits or data retention.",
      "For a production brief, those missing operational details would need explicit decisions. Define supported formats, size limits, failed-file handling, output naming and where files are processed or retained. Review an unsupported input and an interrupted operation alongside the successful journey before inviting users to depend on it."
    ],
    overviewLead:
      "The concept provides a way to discuss the user journey. Production capabilities would need their own implementation and verification.",
    overviewPoints: [
      "Input clarity: show the selected file and communicate accepted formats and limits for the actual implementation.",
      "Choice clarity: describe the output format so users understand what they are requesting.",
      "Outcome clarity: distinguish a successful output from a failed or incomplete conversion without implying that a button click finished the job."
    ],
    results: [
      {
        "value": "01",
        "label": "Visible file selection"
      },
      {
        "value": "02",
        "label": "An understandable format choice"
      },
      {
        "value": "03",
        "label": "A distinct output state"
      }
    ],
    ctaLabel: 'Discuss Utility Build',
    ctaHref: '/contact',
    metaTitle: "Multi-Format Converter Demo Project | ReddyStack",
    metaDescription:
      "A personal file-tool concept exploring upload, format selection and output states. Read the workflow decisions and the limits of the demo.",
    listingImage: multiFormatConverterImage,
    listingBackgroundImage: '/assets/img/portfolio/port-inner-up-4.jpg',
    thumbVariant: 4,
  },
  {
    id: 3,
    slug: 'telegram-auto-reply-bot',
    path: '/portfolio/telegram-auto-reply-bot',
    title: 'Telegram Auto-Reply Bot',
    category: 'Automation',
    year: 2025,
    client: "Personal / demo project",
    role: 'Workflow Design, Prompt Logic, Bot Setup',
    services: ['Auto-Reply Bot', 'Telegram Automation', 'Lead Handling Flow'],
    summary:
      "An internal automation experiment exploring common reply paths and when a conversation needs a person.",
    heroDescription:
      "A personal/demo Telegram automation project focused on repeated questions, response paths and handoff. No live customer-service results or response-time improvement is claimed.",
    heroStats: [
      {
        "value": "01",
        "label": "Recognise a supported request"
      },
      {
        "value": "02",
        "label": "Provide a useful response"
      },
      {
        "value": "03",
        "label": "Hand off when needed"
      }
    ],
    aboutTitle: "Keep a first reply useful and its limits visible.",
    aboutDescription: [
      "Telegram Auto-Reply Bot explores a narrow operational task: handling common incoming messages and directing the conversation toward a useful next step. The aim of the concept is to organise repeatable reply paths rather than pretend every message can be resolved automatically.",
      "The important planning question is what the automation is allowed to answer. A supported request can receive an approved response or a request for missing information. An unclear or unsupported question needs a fallback that does not trap the person in a loop.",
      "A handoff needs context. When a conversation requires a person, the useful information is the original request, any details already supplied and the reason the automated path stopped. Asking the user to start over can remove much of the convenience of an immediate reply.",
      "This is personal/demo work and an internal experiment. The page does not establish production reliability, a reduction in workload or any paid client deployment. The scope described here is a basis for discussing reply logic and boundaries.",
      "Before using a similar workflow for a real business, define account ownership, allowed actions, duplicate-message handling and who monitors failures. Test unknown requests and repeated events. Any action that sends messages or changes records needs explicit authorisation and a way to pause the process."
    ],
    overviewLead:
      "The useful review is whether each supported path has an understandable response and each unsupported path has an honest exit.",
    overviewPoints: [
      "Map common requests to approved responses instead of relying on vague all-purpose replies.",
      "Keep clarification and human handoff available when the request falls outside the supported scope.",
      "For a live implementation, verify duplicate handling, permissions and monitoring before relying on automated responses."
    ],
    results: [
      {
        "value": "01",
        "label": "Defined reply boundaries"
      },
      {
        "value": "02",
        "label": "Clear next steps"
      },
      {
        "value": "03",
        "label": "A human handoff plan"
      }
    ],
    ctaLabel: 'Discuss Automation Build',
    ctaHref: '/contact',
    metaTitle: "Telegram Auto-Reply Bot Demo | ReddyStack",
    metaDescription:
      "A personal Telegram automation experiment exploring common replies, fallback paths and human handoff, without client or performance claims.",
    listingImage: telegramBotImage,
    listingBackgroundImage: '/assets/img/portfolio/port-inner-up-5.jpg',
    thumbVariant: 4,
    featuredOnHome: true,
  },
];
