const OPT_OUT_KEY = "rs-notrack";

type StorageLike = Pick<Storage, "getItem" | "setItem" | "removeItem">;

/**
 * True when this visit must not be counted in Google Analytics:
 * an automated browser (navigator.webdriver, set by bots and our own checks),
 * or a device the owner opted out once with ?notrack (?track undoes it).
 */
export function isTrackingOff(search: string, storage: StorageLike | null, webdriver: boolean): boolean {
  if (webdriver) return true;
  const params = new URLSearchParams(search);
  if (!storage) return params.has("notrack");
  try {
    if (params.has("notrack")) storage.setItem(OPT_OUT_KEY, "1");
    if (params.has("track")) storage.removeItem(OPT_OUT_KEY);
    return storage.getItem(OPT_OUT_KEY) === "1";
  } catch {
    // Storage blocked (private mode): still honour the link for this page.
    return params.has("notrack");
  }
}

export function isTrackingOffInBrowser(): boolean {
  let storage: Storage | null = null;
  try {
    storage = window.localStorage;
  } catch {
    storage = null;
  }
  return isTrackingOff(window.location.search, storage, navigator.webdriver === true);
}
