const builderViews = new Set(["learn", "stack", "wall", "leaders"]);
const campaignKeys = ["utm_source", "utm_medium", "utm_campaign", "utm_id", "utm_content", "utm_term", "gclid", "gbraid", "wbraid"];

// Keep the four Builders tabs and rankings distinct. A new filter, saved
// search, contributor ID or brief must never become a page dimension.
export function analyticsPage(pathname: string, search: Pick<URLSearchParams, "get">) {
  const pathOnly = /^\/[a-z0-9/-]*$/i.test(pathname) ? pathname : "/404";
  const params = new URLSearchParams();
  const view = search.get("view");
  if (pathOnly === "/community" && view && builderViews.has(view)) params.set("view", view);
  const relative = () => pathOnly + (params.size ? "?" + params.toString() : "");
  const path = relative();
  for (const key of campaignKeys) {
    const value = search.get(key);
    if (value && /^[a-z0-9 ._~+:/|-]{1,200}$/i.test(value)) params.set(key, value);
  }
  return { path, location: relative() };
}
