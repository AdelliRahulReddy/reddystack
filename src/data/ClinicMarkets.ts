// Market copy for the remaining clinic pages (au, nz, ie: aesthetic, skin and cosmetic dental),
// kept until the owner decides how to retire them. ae, uk and sg are country hubs now.
// Wording only: prices, currency amounts and the setup fee are rendered by code.
// Every sentence is unique per market so the pages never read as duplicates.

export type ClinicMarketCode = "au" | "nz" | "ie";
export type ClinicMarketCopy = {
  code: ClinicMarketCode;
  name: string;
  currency: "AUD" | "NZD" | "EUR";
  cities: string[];
  title: string;
  description: string;
  h1: string;
  intro: string;
  contactNote: string;
  problems: { title: string; body: string }[];
  plan: { title: string; body: string }[];
  localNotes: { title: string; body: string }[];
  faqs: { question: string; answer: string }[];
};

export const clinicMarkets: ClinicMarketCopy[] = [
  {
    code: "au",
    name: "Australia",
    currency: "AUD",
    cities: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
    title: "Enquiry Stack for Australian Clinics",
    description:
      "An enquiry page, Facebook and Instagram ads and call tracking for aesthetic, skin and cosmetic dental clinics in Sydney, Melbourne and across Australia.",
    h1: "More patient enquiries for Australian cosmetic clinics",
    intro:
      "We set up your enquiry page and your Facebook and Instagram ads, then send every call, form and WhatsApp message to your phone. Built for clinics in Sydney, Melbourne, Brisbane and Perth.",
    contactNote:
      "Patients in Australia often phone or fill in a form to book, and a growing number use WhatsApp or Instagram messages.",
    problems: [
      {
        title: "Missed calls at the front desk",
        body: "Reception is busy with patients in the chair, so calls go to voicemail. Many people will not leave a message and move on to the next clinic.",
      },
      {
        title: "Ads that send people to a homepage",
        body: "A patient who clicks an ad lands on a general website and has to hunt for the right treatment. Most leave before they enquire.",
      },
      {
        title: "No link between ad and patient",
        body: "A booking comes in, but nobody can say whether it came from Instagram, a Google search or a friend. Spending decisions end up as guesses.",
      },
    ],
    plan: [
      {
        title: "One page for one treatment",
        body: "A focused page with a click to call button, a short form and a WhatsApp option for those who prefer to message.",
      },
      {
        title: "Ads around your suburb",
        body: "Facebook and Instagram ads reach people within a drive of your clinic, whether that is Bondi, Southbank or Fortitude Valley.",
      },
      {
        title: "Calls and forms tracked to the ad",
        body: "Each call, form and chat is tagged with the ad that brought it. A plain report shows what came in and what to do next.",
      },
    ],
    localNotes: [
      {
        title: "Ad rules in mind",
        body: "Advertising by regulated health practitioners is covered by AHPRA guidelines, and cosmetic ads are held to a high standard. Ads are written with AHPRA rules in mind, and you approve every ad before it runs.",
      },
      {
        title: "Time zone",
        body: "Eastern Australia is four and a half to five and a half hours ahead of Hyderabad. Rahul works an early start so your morning is covered.",
      },
      {
        title: "Spelling and tone",
        body: "Copy uses Australian spelling and a calm, direct tone. No pushy offers and no countdown banners.",
      },
    ],
    faqs: [
      {
        question: "Can I be billed in Australian dollars?",
        answer:
          "Each package has a fixed US dollar price; the AUD numbers next to it are an estimate to help you compare. Rahul confirms the amount and the billing currency in writing before any work starts.",
      },
      {
        question: "Is the time difference a problem?",
        answer:
          "Rarely. Rahul works from Hyderabad, starts early, and sends written updates so you never need to be on a call at odd hours.",
      },
      {
        question: "Are the ads written with AHPRA in mind?",
        answer:
          "Yes. Ads are written with AHPRA advertising rules in mind, and you approve every ad before it runs. We do not use patient stories or invented claims.",
      },
      {
        question: "Do I pay Meta or you?",
        answer:
          "You pay Meta directly from an ad account in your clinic's name. Our fixed price covers setup and the monthly work only.",
      },
      {
        question: "What if I want to stop?",
        answer:
          "You can stop at any time. There is no lock in, and the page, the ad account and your enquiry history remain with your clinic.",
      },
    ],
  },
  {
    code: "nz",
    name: "New Zealand",
    currency: "NZD",
    cities: ["Auckland", "Wellington", "Christchurch", "Hamilton"],
    title: "Clinic Enquiries in New Zealand",
    description:
      "A clinic enquiry page, Facebook and Instagram ads and call tracking for aesthetic, skin and cosmetic dental clinics in Auckland, Wellington and beyond.",
    h1: "Steady new patient enquiries for New Zealand clinics",
    intro:
      "A small, tidy system for clinics in Auckland, Wellington and Christchurch. We build the page, run the ads and make sure every call and message gets to you.",
    contactNote:
      "Kiwi patients tend to ring or use a form to book, while younger patients often send a message on Instagram or WhatsApp.",
    problems: [
      {
        title: "A smaller market with fewer chances",
        body: "There are fewer patients to reach than in bigger countries, so each lost enquiry matters more. A missed call is a real loss.",
      },
      {
        title: "Word of mouth is not enough",
        body: "Referrals from friends are lovely but unpredictable. Quiet weeks leave chairs empty, and there is no steady source of new people.",
      },
      {
        title: "Ad budgets are modest",
        body: "A small clinic cannot afford to waste spend. Ads shown to the wrong area, or sent to a slow page, burn money quickly.",
      },
    ],
    plan: [
      {
        title: "A quick, friendly enquiry page",
        body: "One page for the treatment you want to promote, with a call button, a short form and a WhatsApp link, written in a warm local tone.",
      },
      {
        title: "Ads set to your region",
        body: "Facebook and Instagram ads reach people around North Shore, Ponsonby, Thorndon or Riccarton, depending on where you work.",
      },
      {
        title: "Every enquiry accounted for",
        body: "Calls, forms and chats are logged with the ad that brought them. One plain report shows what your budget bought.",
      },
    ],
    localNotes: [
      {
        title: "Ad rules in mind",
        body: "Health ads in New Zealand sit under the Advertising Standards Authority (ASA) rules for therapeutic and health services. Ads are written with the ASA code in mind, and you approve every ad before it runs.",
      },
      {
        title: "Time zone",
        body: "New Zealand is about six and a half to seven and a half hours ahead of Hyderabad. Rahul sends written updates before your day starts.",
      },
      {
        title: "Language touches",
        body: "Copy uses New Zealand spelling. If you want a Maori greeting or phrase on the page, send it to us and we will place it as you wish.",
      },
    ],
    faqs: [
      {
        question: "Will I see prices in New Zealand dollars?",
        answer:
          "Yes, as a guide: each US dollar price has an approximate NZD figure beside it. Rahul confirms the exact amount and the billing currency in writing before you commit.",
      },
      {
        question: "How does working across time zones go?",
        answer:
          "Rahul works from Hyderabad and sends written updates that are ready for your morning. Urgent things can go on WhatsApp.",
      },
      {
        question: "Do you follow ASA rules for health ads?",
        answer:
          "Ads are written with the ASA health advertising rules in mind, and you approve every ad before it runs. Nothing goes live without your yes.",
      },
      {
        question: "Is the ad spend part of your price?",
        answer:
          "No. You pay Meta directly from your own ad account, and you choose the budget. Our price covers setup and ongoing work.",
      },
      {
        question: "Can I speak to the person doing the work?",
        answer:
          "Yes. You talk to Rahul, the founder, and not to a team of account managers.",
      },
    ],
  },
  {
    code: "ie",
    name: "Ireland",
    currency: "EUR",
    cities: ["Dublin", "Cork", "Galway", "Limerick"],
    title: "Enquiry Stack for Irish Clinics",
    description:
      "An enquiry page, Facebook and Instagram ads and call and WhatsApp routing for aesthetic, skin and cosmetic dental clinics in Dublin, Cork and Ireland.",
    h1: "More new patient enquiries for Irish clinics",
    intro:
      "We build one enquiry page, run your Facebook and Instagram ads, and route every call, form and message to your phone. Designed for clinics in Dublin, Cork and Galway.",
    contactNote:
      "Patients in Ireland often phone or use an online form, and many now send a WhatsApp message for a quick answer.",
    problems: [
      {
        title: "Waiting lists and slow replies",
        body: "A patient who asks about a treatment wants a clear answer soon. If your reply takes days, they book with a clinic that answered the same afternoon.",
      },
      {
        title: "Spread across counties",
        body: "Patients may travel from Kildare or Wicklow into Dublin, or from across Cork county. Ads need to reach the right towns, not the whole island.",
      },
      {
        title: "Marketing that feels like guesswork",
        body: "Posts, boosts and a website all run at once. It is hard to see which one brought a patient through the door.",
      },
    ],
    plan: [
      {
        title: "A clear page for each treatment",
        body: "A calm enquiry page with a phone number, a short form and a WhatsApp button, written in plain Irish English.",
      },
      {
        title: "Ads for the right towns",
        body: "Facebook and Instagram ads are shown within reach of your clinic, from Dublin 2 to Douglas to Salthill.",
      },
      {
        title: "Tracking and one plain report",
        body: "Every call, form and chat is linked to its ad, and one report shows spend, enquiries and what to try next.",
      },
    ],
    localNotes: [
      {
        title: "Ad rules in mind",
        body: "Dentists in Ireland follow Dental Council guidance on advertising, and ads also fall under the ASAI code. Ads are written with those rules in mind, and you approve every ad before it runs.",
      },
      {
        title: "Time zone",
        body: "Ireland is about four and a half to five and a half hours behind Hyderabad. Rahul replies in your afternoon and sends written updates each week.",
      },
      {
        title: "Data and consent",
        body: "Forms collect only what you need to reply. Enquiry data stays in your own accounts, and your clinic remains the owner of it.",
      },
    ],
    faqs: [
      {
        question: "Are prices shown in euro?",
        answer:
          "The fixed prices are in US dollars, with an approximate euro figure under each one for reference. Rahul confirms the exact amount and the billing currency in writing before any work starts.",
      },
      {
        question: "Is it a problem that Rahul works from India?",
        answer:
          "No. He works remotely from Hyderabad, sends written updates and answers on WhatsApp, so you can plan around his hours easily.",
      },
      {
        question: "Do ads follow Dental Council guidance?",
        answer:
          "Ads are written with Dental Council guidance and the ASAI code in mind, and you approve every ad before it runs.",
      },
      {
        question: "Who pays Meta for the ads?",
        answer:
          "You do, from an ad account in your clinic's name. The ad spend never passes through us.",
      },
      {
        question: "Do I have to sign up for months?",
        answer:
          "No. The monthly price is fixed and there is no lock in, so you can stop whenever you choose.",
      },
    ],
  },
];
