/**
 * Acquisition channel attribution.
 *
 * Turns the raw first-touch data already stored on each visitor
 * (referrer, utm_source, utm_medium) into one of a small set of
 * channels, then counts visitors and enquiries per channel, per AI
 * assistant, per country and per landing page.
 *
 * Pure functions only: no database, no network, no personal data in
 * the output (counts and hostnames, never emails or IP addresses).
 */

export type Channel =
  | "ai_assistant"
  | "organic_search"
  | "directory"
  | "social"
  | "email"
  | "campaign"
  | "referral"
  | "direct";

export const CHANNEL_LABELS: Record<Channel, string> = {
  ai_assistant: "AI assistants",
  organic_search: "Search engines",
  directory: "Directories and review sites",
  social: "Social media",
  email: "Email",
  campaign: "Tagged campaigns",
  referral: "Other websites",
  direct: "Direct or unknown",
};

const OWN_HOSTS = ["aegibit.com", "vercel.app", "localhost"];

// Hostname suffixes. A host matches when it equals the entry or ends with "." + entry.
const AI_HOSTS = [
  "chatgpt.com", "chat.openai.com", "openai.com", "perplexity.ai", "gemini.google.com",
  "bard.google.com", "copilot.microsoft.com", "claude.ai", "you.com", "phind.com",
  "poe.com", "meta.ai", "chat.deepseek.com", "grok.com", "chat.mistral.ai", "kagi.com",
];
const SEARCH_HOSTS = [
  "bing.com", "duckduckgo.com", "search.yahoo.com", "yahoo.com", "yandex.com", "yandex.ru",
  "baidu.com", "search.brave.com", "ecosia.org", "startpage.com", "qwant.com", "naver.com",
];
const DIRECTORY_HOSTS = [
  "clutch.co", "goodfirms.co", "justdial.com", "g2.com", "sortlist.com", "designrush.com",
  "trustpilot.com", "indiamart.com", "sulekha.com", "crunchbase.com", "producthunt.com",
  "business.google.com", "maps.google.com",
];
const SOCIAL_HOSTS = [
  "linkedin.com", "lnkd.in", "x.com", "twitter.com", "t.co", "facebook.com", "fb.com",
  "instagram.com", "youtube.com", "youtu.be", "reddit.com", "threads.net", "whatsapp.com",
  "wa.me", "t.me", "telegram.org", "github.com", "medium.com", "quora.com", "pinterest.com",
];
const AI_UTM = ["chatgpt", "openai", "perplexity", "gemini", "copilot", "claude", "ai"];

function hostMatches(host: string, list: string[]): boolean {
  return list.some((h) => host === h || host.endsWith("." + h));
}

/** Lower-case hostname without "www.", or "" when the value is not a URL. */
export function referrerHost(referrer: string | null | undefined): string {
  const raw = (referrer ?? "").trim();
  if (!raw) return "";
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(raw) ? raw : `https://${raw}`);
    return url.hostname.toLowerCase().replace(/^www\./, "");
  } catch {
    return "";
  }
}

function isGoogleSearch(host: string): boolean {
  // google.com, google.co.in, google.de ... but not gemini.google.com etc.
  return /^google\.[a-z.]{2,6}$/.test(host);
}

export interface TouchInput {
  referrer?: string | null;
  utm_source?: string | null;
  utm_medium?: string | null;
}

export function classifyChannel(touch: TouchInput): Channel {
  const host = referrerHost(touch.referrer);
  const source = (touch.utm_source ?? "").trim().toLowerCase();
  const medium = (touch.utm_medium ?? "").trim().toLowerCase();

  // Explicit campaign tags win over the referrer: they state intent.
  if (medium === "email" || source === "email" || source === "newsletter") return "email";
  if (AI_UTM.includes(source) || hostMatches(source, AI_HOSTS)) return "ai_assistant";

  if (host && !hostMatches(host, OWN_HOSTS)) {
    if (hostMatches(host, AI_HOSTS)) return "ai_assistant";
    if (hostMatches(host, DIRECTORY_HOSTS)) return "directory";
    if (isGoogleSearch(host) || hostMatches(host, SEARCH_HOSTS)) return "organic_search";
    if (hostMatches(host, SOCIAL_HOSTS)) return "social";
  }

  if (source) {
    if (hostMatches(source, DIRECTORY_HOSTS) || ["clutch", "goodfirms", "justdial", "gbp"].includes(source)) return "directory";
    if (["linkedin", "twitter", "x", "facebook", "instagram", "youtube", "whatsapp"].includes(source)) return "social";
    if (["google", "bing"].includes(source) && (medium === "organic" || medium === "")) return "organic_search";
    return "campaign";
  }

  if (host && !hostMatches(host, OWN_HOSTS)) return "referral";
  return "direct";
}

export interface VisitorRow extends TouchInput {
  id: string;
  country?: string | null;
  landing_page?: string | null;
}

export interface LeadRow {
  visitor_id?: string | null;
}

export interface ChannelStat {
  channel: Channel;
  label: string;
  visitors: number;
  enquiries: number;
  /** Enquiries per 100 visitors, one decimal. 0 when there are no visitors. */
  conversion_pct: number;
}

export interface AcquisitionSummary {
  visitors: number;
  enquiries: number;
  /** Enquiries whose visitor record is missing or outside the window. */
  unattributed_enquiries: number;
  channels: ChannelStat[];
  ai_assistants: Array<{ host: string; visitors: number; enquiries: number }>;
  countries: Array<{ country: string; visitors: number; enquiries: number }>;
  landing_pages: Array<{ page: string; visitors: number; enquiries: number }>;
  /** Visitors who arrived on an article or guide, and the enquiries they sent. */
  content: { visitors: number; enquiries: number };
  content_pages: Array<{ page: string; visitors: number; enquiries: number }>;
}

/** Sections written to be found through search and AI assistants. */
const CONTENT_PREFIXES = ["/blog/", "/glossary/", "/compare/", "/solutions/"];
const CONTENT_PAGES = new Set(["/international", "/ai-agent-security"]);

/** True when a landing page is an article, guide, comparison or reference page. */
export function isContentPage(page: string): boolean {
  const path = page.split("?")[0].replace(/\/+$/, "") || "/";
  return CONTENT_PAGES.has(path) || CONTENT_PREFIXES.some((prefix) => path.startsWith(prefix));
}

function pct(part: number, whole: number): number {
  return whole > 0 ? Math.round((part / whole) * 1000) / 10 : 0;
}

function bump(map: Map<string, { visitors: number; enquiries: number }>, key: string, field: "visitors" | "enquiries") {
  const row = map.get(key) ?? { visitors: 0, enquiries: 0 };
  row[field] += 1;
  map.set(key, row);
}

function top<T extends { visitors: number; enquiries: number }>(rows: T[], limit: number): T[] {
  return rows.sort((a, b) => b.enquiries - a.enquiries || b.visitors - a.visitors).slice(0, limit);
}

/**
 * @param visitors    visitors first seen inside the reporting window (counted)
 * @param leads       enquiries received inside the window
 * @param earlier     visitors first seen BEFORE the window whose enquiry falls
 *                    inside it. Used only to attribute that enquiry; they are
 *                    not counted as visitors of this window.
 */
export function summarizeAcquisition(
  visitors: VisitorRow[],
  leads: LeadRow[],
  earlier: VisitorRow[] = [],
  limit = 12,
): AcquisitionSummary {
  const byChannel = new Map<Channel, { visitors: number; enquiries: number }>();
  const byAi = new Map<string, { visitors: number; enquiries: number }>();
  const byCountry = new Map<string, { visitors: number; enquiries: number }>();
  const byPage = new Map<string, { visitors: number; enquiries: number }>();
  const index = new Map<string, { channel: Channel; ai: string; country: string; page: string }>();

  for (const v of visitors) {
    const channel = classifyChannel(v);
    const host = referrerHost(v.referrer);
    const ai = channel === "ai_assistant" ? host || (v.utm_source ?? "").toLowerCase() || "unknown" : "";
    const country = (v.country ?? "").trim() || "Unknown";
    const page = (v.landing_page ?? "").trim().split("?")[0] || "/";
    index.set(v.id, { channel, ai, country, page });

    const c = byChannel.get(channel) ?? { visitors: 0, enquiries: 0 };
    c.visitors += 1;
    byChannel.set(channel, c);
    if (ai) bump(byAi, ai, "visitors");
    bump(byCountry, country, "visitors");
    bump(byPage, page, "visitors");
  }

  for (const v of earlier) {
    if (index.has(v.id)) continue;
    const channel = classifyChannel(v);
    const host = referrerHost(v.referrer);
    index.set(v.id, {
      channel,
      ai: channel === "ai_assistant" ? host || (v.utm_source ?? "").toLowerCase() || "unknown" : "",
      country: (v.country ?? "").trim() || "Unknown",
      page: (v.landing_page ?? "").trim().split("?")[0] || "/",
    });
  }

  let unattributed = 0;
  for (const lead of leads) {
    const hit = lead.visitor_id ? index.get(lead.visitor_id) : undefined;
    if (!hit) {
      unattributed += 1;
      continue;
    }
    const c = byChannel.get(hit.channel) ?? { visitors: 0, enquiries: 0 };
    c.enquiries += 1;
    byChannel.set(hit.channel, c);
    if (hit.ai) bump(byAi, hit.ai, "enquiries");
    bump(byCountry, hit.country, "enquiries");
    bump(byPage, hit.page, "enquiries");
  }

  const channels: ChannelStat[] = (Object.keys(CHANNEL_LABELS) as Channel[])
    .map((channel) => {
      const row = byChannel.get(channel) ?? { visitors: 0, enquiries: 0 };
      return { channel, label: CHANNEL_LABELS[channel], ...row, conversion_pct: pct(row.enquiries, row.visitors) };
    })
    .sort((a, b) => b.visitors - a.visitors);

  const contentRows = [...byPage].filter(([page]) => isContentPage(page)).map(([page, r]) => ({ page, ...r }));

  return {
    visitors: visitors.length,
    enquiries: leads.length,
    unattributed_enquiries: unattributed,
    channels,
    ai_assistants: top([...byAi].map(([host, r]) => ({ host, ...r })), limit),
    countries: top([...byCountry].map(([country, r]) => ({ country, ...r })), limit),
    landing_pages: top([...byPage].map(([page, r]) => ({ page, ...r })), limit),
    content: contentRows.reduce((sum, r) => ({ visitors: sum.visitors + r.visitors, enquiries: sum.enquiries + r.enquiries }), { visitors: 0, enquiries: 0 }),
    content_pages: top(contentRows, limit),
  };
}
