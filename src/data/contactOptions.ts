// Budget brackets the enquirer chooses from. They describe the enquirer's budget, not ReddyStack prices.
// INR titles are unchanged from earlier versions so past enquiries and reports stay comparable.
export const contactBudgetOptions = [
  { id: "under_25k", title: "Under ₹25k" },
  { id: "25k_50k", title: "₹25k–₹50k" },
  { id: "50k_1l", title: "₹50k–₹1L" },
  { id: "1l_250k", title: "₹1L–₹2.5L" },
  { id: "above_250k", title: "₹2.5L+" },
] as const;

/** The same brackets in US dollars, for enquiries from the country hubs outside India (UAE, US, UK, Canada, Singapore). */
export const contactBudgetOptionsUsd = [
  { id: "usd_under_1k", title: "Under $1,000" },
  { id: "usd_1k_3k", title: "$1,000–$3,000" },
  { id: "usd_3k_7500", title: "$3,000–$7,500" },
  { id: "usd_above_7500", title: "$7,500+" },
] as const;

/** Every budget value the API accepts (besides "Not specified"). */
export const contactBudgetTitles: string[] = [...contactBudgetOptions, ...contactBudgetOptionsUsd].map((option) => option.title);
