export type LeadEventName =
  | "contact_form_submit"
  | "quote_form_submit"
  | "contact_email_click"
  | "contact_phone_click"
  | "contact_whatsapp_click"
  | "contact_telegram_click"
  | "enquiry_form_start"
  | "cta_click";

type LeadEventParams = {
  contact_method?: string;
  form_location?: string;
  selected_services?: string;
  selected_budget?: string;
  source_page?: string;
  landing_page?: string;
  market?: string;
  lead_id?: string;
  cta_target?: string;
};

const PATH = /^\/(?!\/)[a-z0-9/-]{0,199}$/;
const PATH_KEYS = new Set(["source_page", "landing_page", "cta_target"]);
const PARAM_KEYS = new Set([...PATH_KEYS, "contact_method", "form_location", "selected_services", "selected_budget", "market", "lead_id"]);

// Last line of defence for the no-PII rule: paths only (no query, hash or title),
// short strings, nothing that looks like an email address.
const cleanParams = (params: LeadEventParams) =>
  Object.fromEntries(
    Object.entries(params).flatMap(([key, value]) => {
      if (!PARAM_KEYS.has(key) || typeof value !== "string" || value.length > 200) return [];
      const text = value.trim();
      if (!text || text.includes("@") || (PATH_KEYS.has(key) && !PATH.test(text))) return [];
      return [[key, text]];
    }),
  );

const reportedLeads = new Set<string>();

export const trackLeadEvent = (
  eventName: LeadEventName,
  params: LeadEventParams = {},
) => {
  if (typeof window === "undefined") return;

  const lead = eventName === "contact_form_submit" || eventName === "quote_form_submit";
  if (lead && (!params.lead_id?.trim() || reportedLeads.has(params.lead_id))) return;
  try {
    // Only the enabled, initialised tag emits this event. Never load a tag
    // ourselves or persist a submission when tracking is off.
    if (typeof window.gtag !== "function") {
      if (lead || eventName === "enquiry_form_start") {
        window.addEventListener("reddystack:analytics-ready", () => {
          if (typeof window.gtag === "function") trackLeadEvent(eventName, params);
        }, { once: true, signal: AbortSignal.timeout(10_000) });
      }
      return;
    }
    window.gtag("event", eventName, {
      event_category: lead ? "lead" : eventName.startsWith("contact_") ? "contact_click" : "engagement",
      ...cleanParams(params),
    });
    if (lead && params.lead_id) reportedLeads.add(params.lead_id);
  } catch {
    // Analytics failures must never prompt a second submission.
  }
};

/** First focus inside a form, once per mounted form (a ref owned by the form). Not a submission. */
export const trackFormStart = (started: { current: boolean }, formLocation: string) => {
  if (started.current) return;
  started.current = true;
  trackLeadEvent("enquiry_form_start", { form_location: formLocation });
};
