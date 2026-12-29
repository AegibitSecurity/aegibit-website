"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useConsent } from "@/lib/consent";
import { GA_ID } from "@/lib/ga";

const SCRIPT_ID = "aegibit-ga4";

/**
 * Google Analytics 4, behind the same consent gate as Microsoft
 * Clarity and Vercel Analytics.
 *
 * - Renders nothing and loads nothing unless a measurement id is set.
 * - Loads only after the visitor grants analytics consent, and only on
 *   public pages (never admin, dashboard, login or signup).
 * - Advertising storage, ad user data and ad personalisation stay
 *   denied. Google signals and ad personalisation signals are off.
 * - If consent is withdrawn, analytics storage is denied again and the
 *   property is disabled for the rest of the visit.
 *
 * Page views after the first are recorded by GA4's own "page changes
 * based on browser history events" setting (on by default in Enhanced
 * measurement), so no manual page_view calls are needed here.
 */
export function GoogleAnalytics() {
  const consent = useConsent();
  const path = usePathname();
  useEffect(() => {
    if (!GA_ID) return;
    const flags = window as unknown as Record<string, unknown>;
    const publicPage = !/^\/(admin|dashboard|api|login|signup)(\/|$)/.test(path);
    if (consent !== "granted" || !publicPage) {
      flags[`ga-disable-${GA_ID}`] = true;
      window.gtag?.("consent", "update", { analytics_storage: "denied" });
      return;
    }
    flags[`ga-disable-${GA_ID}`] = false;
    if (document.getElementById(SCRIPT_ID)) {
      window.gtag?.("consent", "update", { analytics_storage: "granted" });
      return;
    }
    const layer: unknown[] = (window.dataLayer = window.dataLayer ?? []);
    // gtag.js reads the queued `arguments` objects, so this must stay a
    // classic function that pushes `arguments`, not a rest-args array.
    window.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      layer.push(arguments);
    };
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "granted",
    });
    window.gtag("js", new Date());
    window.gtag("config", GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    });
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
    document.head.appendChild(script);
  }, [consent, path]);
  return null;
}
