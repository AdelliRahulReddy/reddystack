// Budget brackets the enquirer chooses from. They describe the enquirer's budget, not ReddyStack prices.
// INR titles are unchanged from earlier versions so past enquiries and reports stay comparable.
export const contactBudgetOptions = [
  { id: "under_25k", title: "Under ₹25k" },
  { id: "25k_50k", title: "₹25k–₹50k" },
  { id: "50k_1l", title: "₹50k–₹1L" },
  { id: "1l_250k", title: "₹1L–₹2.5L" },
  { id: "above_250k", title: "₹2.5L+" },
] as const;

/** The same brackets in each country hub's own currency (roughly the US dollar brackets, rounded), keyed by hub code. */
export const hubBudgetOptions: Record<string, readonly { id: string; title: string }[]> = {
  us: [
    { id: "usd_under_1k", title: "Under $1,000" },
    { id: "usd_1k_3k", title: "$1,000–$3,000" },
    { id: "usd_3k_7500", title: "$3,000–$7,500" },
    { id: "usd_above_7500", title: "$7,500+" },
  ],
  uk: [
    { id: "gbp_under_800", title: "Under £800" },
    { id: "gbp_800_2500", title: "£800–£2,500" },
    { id: "gbp_2500_6k", title: "£2,500–£6,000" },
    { id: "gbp_above_6k", title: "£6,000+" },
  ],
  ae: [
    { id: "aed_under_3500", title: "Under AED 3,500" },
    { id: "aed_3500_11k", title: "AED 3,500–11,000" },
    { id: "aed_11k_27500", title: "AED 11,000–27,500" },
    { id: "aed_above_27500", title: "AED 27,500+" },
  ],
  ca: [
    { id: "cad_under_1400", title: "Under C$1,400" },
    { id: "cad_1400_4k", title: "C$1,400–C$4,000" },
    { id: "cad_4k_10k", title: "C$4,000–C$10,000" },
    { id: "cad_above_10k", title: "C$10,000+" },
  ],
  sg: [
    { id: "sgd_under_1300", title: "Under S$1,300" },
    { id: "sgd_1300_4k", title: "S$1,300–S$4,000" },
    { id: "sgd_4k_10k", title: "S$4,000–S$10,000" },
    { id: "sgd_above_10k", title: "S$10,000+" },
  ],
};

/** Every budget value the API accepts (besides "Not specified"). */
export const contactBudgetTitles: string[] = [...contactBudgetOptions, ...Object.values(hubBudgetOptions).flat()].map((option) => option.title);

/** Budget brackets for an intended market: its own currency, else rupees (India, or no market known). */
export const budgetOptionsFor = (market: string) => hubBudgetOptions[market] ?? contactBudgetOptions;

/** After a market change, keep the chosen budget only if the new market offers the same bracket. */
export const budgetAfterMarketChange = (budget: string | null, market: string) =>
  budget && budgetOptionsFor(market).some((option) => option.title === budget) ? budget : null;
