export type LeadEventName =
  | "contact_form_submit"
  | "quote_form_submit"
  | "contact_email_click"
  | "contact_phone_click"
  | "contact_whatsapp_click"
  | "contact_telegram_click";

type LeadEventParams = {
  contact_method?: string;
  form_location?: string;
  selected_services?: string;
  selected_budget?: string;
  source_page?: string;
  landing_page?: string;
  market?: string;
  lead_id?: string;
};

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
      if (lead) {
        window.addEventListener("reddystack:analytics-ready", () => {
          if (typeof window.gtag === "function") trackLeadEvent(eventName, params);
        }, { once: true, signal: AbortSignal.timeout(10_000) });
      }
      return;
    }
    window.gtag("event", eventName, {
      event_category: lead ? "lead" : "contact_click",
      ...params,
    });
    if (lead && params.lead_id) reportedLeads.add(params.lead_id);
  } catch {
    // Analytics failures must never prompt a second submission.
  }
};
