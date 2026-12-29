/**
 * Google Analytics 4 helpers. Pure functions, safe to import anywhere.
 *
 * GA4 is OFF until NEXT_PUBLIC_GA_MEASUREMENT_ID is set to a valid
 * "G-XXXXXXXXXX" id in the hosting environment. The id is public by
 * design (it is visible in every page that loads GA), so it is not a
 * secret. Even when set, nothing loads before analytics consent: see
 * src/components/shared/GoogleAnalytics.tsx.
 */

type Gtag = (...args: unknown[]) => void;
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

export function parseGaId(raw: string | undefined | null): string | null {
  const id = (raw ?? "").trim();
  return /^G-[A-Z0-9]{6,14}$/.test(id) ? id : null;
}

export const GA_ID = parseGaId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);

/**
 * Only these event fields are ever forwarded to GA4. They are labels
 * we wrote ourselves (button ids, form step numbers). Free text such
 * as chat or form content, names and emails never match this list.
 */
const ALLOWED_PARAMS = [
  "cta_id",
  "cta_label",
  "cta_section",
  "target",
  "source",
  "step",
  "experiment",
  "variant",
  "category",
] as const;

export function gaEventParams(data?: Record<string, unknown>): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  if (!data) return out;
  for (const key of ALLOWED_PARAMS) {
    const value = data[key];
    if (typeof value === "string") out[key] = value.slice(0, 100);
    else if (typeof value === "number" || typeof value === "boolean") out[key] = value;
  }
  return out;
}

/** Forward one first-party event to GA4. No-op unless GA4 has loaded. */
export function sendGaEvent(name: string, data?: Record<string, unknown>): void {
  if (typeof window === "undefined" || !GA_ID || typeof window.gtag !== "function") return;
  window.gtag("event", name, gaEventParams(data));
}
