import type { ServiceDetail } from '../ServiceDetailData';
import serviceThumbnail from '@/assets/img/social/reddystack-share-v4.png';

const sharedImages = { heroImage: serviceThumbnail };

export const softwareServices: ServiceDetail[] = [
  {
    pricingText: "Applications are quoted by workflows, roles, data, integrations and platform requirements. Payment handling, offline use, migration and app-store delivery can change the scope substantially. The proposal should also separate hosting, usage-based services and ongoing maintenance from implementation.",
    pricingTitle: "What changes the estimate",
    processSteps: [
      {
        "label": "Map the work.",
        "text": "Identify users, records, permissions and the most important complete journey."
      },
      {
        "label": "Review a working slice.",
        "text": "Build the main flow with realistic data and agree feedback before adding more features."
      },
      {
        "label": "Check release readiness.",
        "text": "Verify permissions and failure paths, then agree deployment, handover and support."
      }
    ],
    processTitle: "How an application is scoped",
    answerSections: [
      {
        "title": "When a website is no longer enough",
        "paragraphs": [
          "A website explains an offer and captures interest. An application usually maintains state: who signed in, what they are allowed to see, which record changed and what happens next. Examples include internal dashboards, customer portals and booking workflows.",
          "Describe the work currently done in spreadsheets, messages or separate tools. Include the exceptions: a cancelled booking, a duplicate request or a user who leaves the business. Those details reveal more about the required application than a list of attractive screens."
        ]
      },
      {
        "title": "Define the rules behind each screen",
        "bullets": [
          "User roles, sign-in and permission boundaries for each action.",
          "Data fields, validation, record ownership and how information is corrected.",
          "The main workflow and its empty, loading, error and completion states.",
          "Notifications and integrations, including what happens when a provider is unavailable.",
          "Administration, support, deployment and agreed handover requirements."
        ],
        "paragraphs": [
          "Web, mobile-first web and native mobile delivery are different scopes. Device features, offline needs, distribution and maintenance should guide the choice. A responsive website should not be described as an app-store application unless that delivery is actually included."
        ]
      },
      {
        "title": "Build one complete workflow before adding breadth",
        "paragraphs": [
          "For a hypothetical booking tool, a useful first slice includes availability, a valid booking, confirmation and cancellation rules. A calendar screen alone does not prove the process works. Tests should also cover two people trying to reserve the same resource and a failed notification.",
          "Release review needs representative data and more than the developer's account. A user should not be able to read or change another person's records merely by changing a link. The exact checks depend on the application's data and permissions, but they belong in the build scope."
        ]
      },
      {
        "title": "Plan who operates the application",
        "paragraphs": [
          "Agree who receives error reports, handles user questions, manages account access and pays for hosting or external services. Backups are useful only when restoration and responsibility are understood. Export and handover requirements should be discussed before the data model becomes difficult to change.",
          "Further features, ongoing maintenance and response expectations need a separate agreement where they extend beyond delivery. A clear first release gives you something usable and a better basis for deciding what to build next."
        ]
      }
    ],
    updatedAt: "2026-09-22",
    slug: 'applications',
    path: '/service/applications',
    subtitle: 'Product Builds',
    title: 'Web & Mobile Applications',
    introPrimary:
      "Build a web or mobile application around a job people need to complete: manage a request, update a record, book a resource or use a product account.",
    introSecondary:
      "The first step is to define users, permissions and the complete workflow. Platform choice and features follow that scope.",
    overviewPrimary:
      'The work covers product architecture, screen planning, feature prioritization, and implementation support so the application is easier to build, easier to explain, and easier to operate after launch. Core journeys are shaped first, then the rest of the build follows real use cases instead of speculation.',
    overviewSecondary:
      'This can support web applications, mobile-first application flows, founder dashboards, internal tools, and product systems that need clean execution without bloated scope.',
    features: [
      'Custom web application architecture and screen-by-screen flow planning',
      'Feature prioritization for real product releases',
      'Founder-led build direction for web apps, mobile apps, and internal tools',
      'Launch-ready implementation support and iteration planning',
    ],
    closingSummary:
      'Best for teams that need usable applications shipped with clarity, not endless planning or design-heavy detours.',
    sideTitle: 'Included Capabilities',
    categories: [
      'Custom Web Apps',
      'Mobile Apps',
      'Internal Tools',
      'Application Logic',
      'Launch Support',
    ],
    highlightTitle: ['Launch-ready', 'applications'],
    highlightText:
      'Built for products that need a working application, a cleaner build path, and faster execution.',
    metaTitle: 'Web & Mobile Application Development Services | ReddyStack',
    metaDescription:
      'Custom web and mobile application development services by ReddyStack for dashboards, internal tools, MVP products, and launch-ready workflows.',
    faqItems: [
      {
        question: 'Do you build internal tools and client-facing applications?',
        answer:
          'Yes. The service can support internal tools, customer-facing apps, founder dashboards, and product flows that need clear planning and practical implementation.',
        some_features: ['Internal Tools', 'Client-facing Apps', 'Dashboards'],
      },
      {
        question: 'Can you help plan features before development starts?',
        answer:
          'Yes. Feature planning is part of the service. ReddyStack helps define user flows, release scope, and screen-level priorities before deeper implementation begins.',
        some_features: ['Feature Planning', 'User Flows', 'Release Scope'],
      },
      {
        question: 'Is this only for mobile apps?',
        answer:
          'No. This service supports web applications, mobile-first application flows, and product systems where the user journey matters more than forcing one platform label.',
        some_features: ['Web Apps', 'Mobile-first Flows', 'Product Systems'],
      },
      {
        question: 'What stage should a product idea be in?',
        answer:
          'The service works best when the core problem is clear and the build needs practical direction. It fits early product ideas, internal operations tools, and teams that need cleaner execution without bloated scope.',
        some_features: ['Early Product Ideas', 'Operations Tools', 'Practical Direction'],
      },
    ],
    ...sharedImages,
  },
  {
    pricingText: "The quote depends on the core workflow, permissions, integrations, data and release requirements. A prototype for a presentation and a product handling real user accounts are different deliverables. Hosting, external services and subsequent feature work are identified separately in the proposal.",
    pricingTitle: "Scope determines the first-release cost",
    processSteps: [
      {
        "label": "Choose the test.",
        "text": "Agree the target user, problem, learning goal and essential workflow."
      },
      {
        "label": "Build and check.",
        "text": "Implement the workflow, review it with realistic examples and verify important failure paths."
      },
      {
        "label": "Release and observe.",
        "text": "Agree operating responsibilities, feedback collection and what would justify another iteration."
      }
    ],
    processTitle: "A bounded first release",
    answerSections: [
      {
        "title": "Name the assumption the release should test",
        "paragraphs": [
          "An MVP is useful when it answers a business question. Will a particular customer use this workflow? Can they complete it without explanation? Is the output useful enough to return for? A long list of features can delay those answers without making the test stronger.",
          "Start with one user type and one complete task. For a hypothetical request marketplace, that might be submitting a request and receiving a relevant response. Recommendations, loyalty points and a complex dashboard can wait until the main exchange has a reason to exist."
        ]
      },
      {
        "title": "Separate manual operations from essential safeguards",
        "paragraphs": [
          "Some early work can happen manually, such as reviewing a request or sending an approved update. State those manual steps openly and assign an owner. They let you test demand without building every administrative screen.",
          "Permission checks, valid records, clear payment behaviour and protection against losing user work are different. They are part of making the first version usable. A reduced scope should narrow the product, not leave users guessing whether their submission or payment succeeded."
        ],
        "bullets": [
          "One agreed core journey and a short list of release requirements.",
          "Explicit manual steps, exclusions and follow-up responsibilities.",
          "A way to observe completion and collect useful feedback.",
          "Acceptance checks for the main journey and important failure cases."
        ]
      },
      {
        "title": "Review every build before it ships",
        "paragraphs": [
          "Tools can speed up writing code, but every change still gets a human review. The project is judged by the working behaviour, permissions and maintainability of the release, not by how quickly a screen can be produced.",
          "Keep third-party services and technical choices understandable. A simple implementation that the owner can operate is more valuable than a collection of experimental tools with unclear costs or access. Any material limitations should be visible at handover."
        ]
      },
      {
        "title": "Decide what happens after the first users",
        "paragraphs": [
          "Record what people tried, where they stopped and what help they needed. A small sample can reveal usability problems, but it does not automatically establish demand or product-market fit. Combine observations with conversations and the business's actual acquisition process.",
          "The next release should respond to evidence: a repeated obstacle, a missing operational step or a feature customers actually need. New ideas can stay in a backlog until there is a reason to prioritise them."
        ]
      }
    ],
    updatedAt: "2026-09-22",
    slug: 'mvp-builds',
    path: '/service/mvp-builds',
    subtitle: 'Startup Launches',
    title: 'MVP Builds',
    introPrimary:
      "Turn a product idea into a first release that lets a real user complete the job you want to test.",
    introSecondary:
      "We define the essential workflow, the learning goal and the release boundaries before expanding the feature list.",
    overviewPrimary:
      'The workflow covers lean feature scoping, Vibe Coding-assisted execution, core user journey planning, and release structure that keeps the product understandable to early users. The build stays focused so launch happens faster and iteration stays practical after release.',
    overviewSecondary:
      'This is built for early traction, real user feedback, founder demos, and first-version launches where speed matters but the product still needs to feel coherent.',
    features: [
      'Lean feature scoping for first-release products',
      'Rapid execution with Vibe Coding and reviewed builds',
      'Core onboarding, user journeys, and launch-ready release planning',
      'Iteration-friendly structure for post-launch learning',
    ],
    closingSummary:
      'Best for founders who want to launch fast, validate clearly, and avoid overbuilding before the product has earned it.',
    sideTitle: 'Included Capabilities',
    categories: [
      'Vibe Coding',
      'Rapid Validation',
      'Launch Planning',
      'MVP Scope',
      'Founder-led Delivery',
    ],
    highlightTitle: ['Fast-moving', 'MVP builds'],
    highlightText:
      'Built for validation, early traction, and sharper founder execution without unnecessary complexity.',
    metaTitle: 'MVP Development Services | ReddyStack',
    metaDescription:
      'MVP development services by ReddyStack for startup founders that need lean scoping, faster validation, product flows, and founder-led delivery.',
    faqItems: [
      {
        question: 'What makes an MVP different from a full product build?',
        answer:
          'An MVP is scoped around validation, speed, and the core user journey. The goal is to launch something useful quickly without carrying unnecessary complexity into version one.',
        some_features: ['Validation', 'Core Journey', 'Lean Scope'],
      },
      {
        question: 'Can you help founders avoid overbuilding?',
        answer:
          'Yes. Scope control is a core part of this service. ReddyStack helps reduce unnecessary features so the first release can reach proof, feedback, or traction faster.',
        some_features: ['Scope Control', 'Faster Launch', 'Clear Priorities'],
      },
      {
        question: 'Is this only for startup ideas?',
        answer:
          'No. MVP Builds also fit internal tools, founder experiments, and early product concepts that need a usable first version in market instead of long planning cycles.',
        some_features: ['Startup Ideas', 'Internal Tools', 'Experiments'],
      },
      {
        question: 'What happens after the first version launches?',
        answer:
          'The build is structured for iteration. Once the first version is live, the next step is usually learning from user behavior, tightening the core flow, and deciding what earns a place in the next release.',
        some_features: ['Iteration', 'User Feedback', 'Next Release'],
      },
    ],
    ...sharedImages,
  },
  {
    pricingText: "Cost depends on connected systems, permissions, data complexity, approval steps and failure handling. Model usage, automation subscriptions and other third-party charges are separate where applicable. Share the expected volume and existing tools so recurring costs and operating responsibilities can be discussed before implementation.",
    pricingTitle: "Quote the workflow and its operation",
    processSteps: [
      {
        "label": "Document a real example.",
        "text": "Identify inputs, output requirements, exceptions and the current owner."
      },
      {
        "label": "Build a limited workflow.",
        "text": "Use fixed rules where possible and add automatic replies only for the parts that need them."
      },
      {
        "label": "Check and hand over.",
        "text": "Test failures and duplicates, then document approval, monitoring and recovery steps."
      }
    ],
    processTitle: "From a manual task to a checked workflow",
    answerSections: [
      {
        "title": "Map the process before choosing a tool",
        "paragraphs": [
          "Bring a recent example of the work: where it arrives, who handles it, which systems it touches and what a correct result looks like. Include the awkward cases, such as missing information, duplicate messages and requests that need judgement.",
          "A fixed rule may solve part of the problem more reliably than anything smarter. For example, routing a form by its selected service needs only a rule. A long free-text request may need a person to read it, and the summary should be checked before it drives an important action."
        ]
      },
      {
        "title": "Define the automation's boundary",
        "bullets": [
          "The trigger, accepted inputs and systems the workflow may access.",
          "Validation, duplicate handling and the required output format.",
          "Actions allowed automatically and actions held for human approval.",
          "Logs, failure notifications and a way to pause or recover the process.",
          "Account ownership, data handling and usage-based platform costs."
        ],
        "paragraphs": [
          "An enquiry-drafting workflow, for example, can prepare a suggested response while keeping the actual send under human control. That boundary should be explicit rather than left to a prompt to infer."
        ]
      },
      {
        "title": "Test exceptions before expanding volume",
        "paragraphs": [
          "Use normal examples and deliberate failures: empty fields, contradictory instructions, an unavailable provider and the same event delivered twice. The workflow should not create two records or send two messages because a retry occurred.",
          "Automated output can be incomplete or wrong even when it reads well. Check required fields and source facts before passing the result onward. Customer messages and imported documents are inputs to process, not permission to change the workflow's rules or expose private data."
        ]
      },
      {
        "title": "Measure the work that remains",
        "paragraphs": [
          "Compare the previous handling time with the time spent reviewing, correcting and recovering automated work. A process that generates drafts quickly but requires extensive repairs may not be saving useful effort. Start with a bounded workflow so this is easy to observe.",
          "Agree who monitors failures and updates the process when a form, API or business rule changes. Ongoing operation is separate from a one-time implementation unless the proposal includes it. The business should retain access to the accounts needed to operate or pause the workflow."
        ]
      }
    ],
    slug: 'business-automation',
    updatedAt: '2026-09-26',
    heading: 'WhatsApp auto-replies and lead follow-up for small teams.',
    path: '/service/business-automation',
    subtitle: 'Workflow Systems',
    title: 'Business Automations',
    introPrimary:
      "Automate a repetitive business process with clear inputs, checked outputs and a person responsible when something needs attention.",
    introSecondary:
      "Suitable starting points include automatic WhatsApp replies, enquiry routing, follow-up messages and record updates. Start with the one task that costs you the most time.",
    overviewPrimary:
      'The work covers workflow mapping, automation planning, Prompt Engineering, and implementation across customer handling, content operations, and internal processes. The goal is to make repetitive business actions more consistent, trackable, and easier to scale.',
    overviewSecondary:
      'Automations can also be paired with lightweight interfaces, forms, landing pages, or custom logic when the workflow needs a clearer front end for users, clients, or internal team members.',
    features: [
      'Workflow mapping for repetitive business operations',
      'Message templates and process design',
      'Automation setup for lead handling, ops, and content workflows',
      'Practical systems that reduce follow-up and manual friction',
    ],
    closingSummary:
      'Best for businesses that want to save time, improve consistency, and scale execution with more practical systems.',
    sideTitle: 'Included Capabilities',
    categories: [
      'Prompt Engineering',
      'Workflow Design',
      'Internal Ops',
      'Lead Handling',
      'WhatsApp Auto-Replies',
    ],
    highlightTitle: ['Practical', 'automation systems'],
    highlightText:
      'Built to reduce manual work and help lean teams move faster with better operational flow.',
    metaTitle: 'Business Automation & WhatsApp Auto-Replies | ReddyStack',
    metaDescription:
      'Automation services by ReddyStack for small teams that need WhatsApp auto-replies, enquiry routing, follow-up messages, and practical business workflows.',
    faqItems: [
      {
        question: 'What kinds of automations can ReddyStack build?',
        answer:
          'The service can support lead handling, internal operations, content workflows, prompt-driven outputs, and repetitive business processes that need clearer handoffs and less manual follow-up.',
        some_features: ['Lead Handling', 'Internal Ops', 'Content Workflows'],
      },
      {
        question: 'Can automations work with existing tools and forms?',
        answer:
          'Yes. Automations can be connected to existing workflows, forms, lightweight interfaces, and business logic when the goal is to reduce friction instead of replacing everything at once.',
        some_features: ['Existing Tools', 'Forms', 'Business Logic'],
      },
      {
        question: 'Is this useful for small teams?',
        answer:
          'Yes. This service is especially useful for founders, operators, and lean teams that want more consistency and faster execution without hiring for every repeated task.',
        some_features: ['Lean Teams', 'Consistency', 'Execution Speed'],
      },
      {
        question: 'Can an automation include a front-end experience too?',
        answer:
          'Yes. When useful, automations can be paired with lightweight front-end flows, landing pages, or custom interaction layers so the workflow is easier for clients, users, or internal team members to use.',
        some_features: ['Front-end Flows', 'Landing Pages', 'Custom Interaction'],
      },
    ],
    ...sharedImages,
  },
];
