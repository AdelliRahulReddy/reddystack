"use client";

import Script from "next/script";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { intendedMarketFor } from "@/lib/attribution";
import { analyticsPage } from "./analyticsPage";
import { trackLeadEvent } from "./gaEvents";
import { isTrackingOffInBrowser } from "./trackingOptOut";

const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const ANALYTICS_HOSTS = new Set(["www.reddystack.com", "reddystack.com"]);

const subscribeToAnalyticsEnvironment = () => () => {};

const getAnalyticsEnabled = () =>
  process.env.NODE_ENV === "production" &&
  Boolean(GA_MEASUREMENT_ID) &&
  ANALYTICS_HOSTS.has(window.location.hostname) &&
  !isTrackingOffInBrowser();

const getServerAnalyticsEnabled = () => false;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const GoogleAnalytics = () => {
  const { path, location } = analyticsPage(usePathname(), useSearchParams());
  const analyticsEnabled = useSyncExternalStore(
    subscribeToAnalyticsEnvironment,
    getAnalyticsEnabled,
    getServerAnalyticsEnabled,
  );
  // Deduplicate the current navigation, but count a later return to the same page.
  const lastPageView = useRef<string | null>(null);

  useEffect(() => {
    if (!analyticsEnabled || lastPageView.current === path) {
      return;
    }

    const sendPageView = () => {
      if (typeof window.gtag !== "function") {
        return false;
      }

      if (lastPageView.current === path) {
        return true;
      }

      const page = { page_path: path, page_location: window.location.origin + location };
      window.gtag("set", page);
      window.gtag("event", "page_view", {
        ...page,
        page_title: document.title,
      });
      lastPageView.current = path;
      return true;
    };

    if (sendPageView()) {
      return;
    }

    const handleReady = () => {
      if (sendPageView()) window.clearInterval(retry);
    };
    const retry = window.setInterval(handleReady, 100);
    const timeout = window.setTimeout(() => {
      window.clearInterval(retry);
    }, 10000);

    window.addEventListener("reddystack:analytics-ready", handleReady);

    return () => {
      window.removeEventListener("reddystack:analytics-ready", handleReady);
      window.clearInterval(retry);
      window.clearTimeout(timeout);
    };
  }, [analyticsEnabled, path, location]);

  useEffect(() => {
    const handleContactLinkClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest("a[href]");
      const href = link?.getAttribute("href");

      if (!href) {
        return;
      }

      // Interest only: a path name, never the query (it can carry a service choice or a note).
      const cta = /^(?:\/[a-z]{2})?\/(contact|calculator|pricing)\/?(?:[?#]|$)/.exec(href);
      if (cta) {
        trackLeadEvent("cta_click", {
          cta_target: "/" + cta[1],
          source_page: window.location.pathname.toLowerCase(),
          market: intendedMarketFor(window.location.pathname.toLowerCase()),
        });
        return;
      }

      if (href.startsWith("mailto:")) {
        trackLeadEvent("contact_email_click", {
          contact_method: "email",
        });
        return;
      }

      if (href.startsWith("tel:")) {
        trackLeadEvent("contact_phone_click", {
          contact_method: "phone",
        });
        return;
      }

      if (href.includes("wa.me") || href.includes("whatsapp.com")) {
        trackLeadEvent("contact_whatsapp_click", {
          contact_method: "whatsapp",
        });
        return;
      }

      if (href.includes("t.me/")) {
        trackLeadEvent("contact_telegram_click", {
          contact_method: "telegram",
        });
      }
    };

    document.addEventListener("click", handleContactLinkClick);

    return () => {
      document.removeEventListener("click", handleContactLinkClick);
    };
  }, []);

  if (!analyticsEnabled || !GA_MEASUREMENT_ID) {
    return null;
  }

  return (
    <>
      <Script
        src={"https://www.googletagmanager.com/gtag/js?id=" + GA_MEASUREMENT_ID}
        strategy="afterInteractive"
      />
      <Script
        id="google-analytics"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: [
            "window.dataLayer = window.dataLayer || [];",
            "function gtag(){window.dataLayer.push(arguments);}",
            "window.gtag = gtag;",
            "gtag('js', new Date());",
            "gtag('set', {page_location: window.location.origin + " + JSON.stringify(location) + "});",
            "gtag('config', '" + GA_MEASUREMENT_ID + "', { send_page_view: false });",
            "window.dispatchEvent(new Event('reddystack:analytics-ready'));",
          ].join("\n"),
        }}
      />
    </>
  );
};

export default GoogleAnalytics;
