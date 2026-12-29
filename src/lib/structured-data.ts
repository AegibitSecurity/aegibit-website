import { SITE_URL } from "@/lib/seo";

const BASE = SITE_URL;

/**
 * The AEGIBIT entity graph, GEO (Generative Engine Optimization)
 * surface. Deepened deliberately: knowsAbout builds topical authority
 * for AI models and Google's knowledge graph; areaServed reflects the
 * real India + Gulf mandate; every fact here is registered and
 * verifiable. Site-wide rules hold: no phone number, no GSTIN.
 *
 * (The stale VoiceCore softwareAppSchema that used to live here was
 * dead code for a retired product and has been removed.)
 */
export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "AEGIBIT Global Consulting",
  alternateName: "AEGIBIT",
  slogan: "When You Win, We Win.",
  description:
    "Cybersecurity-first software company building custom software, SaaS products, AI automation, and premium websites for businesses across India and the Gulf. Government-registered (MSME Udyam), engineered to production grade, secured by design.",
  foundingDate: "2026-06-04",
  identifier: {
    "@type": "PropertyValue",
    propertyID: "Udyam Registration Number (MSME, Government of India)",
    value: "UDYAM-WB-10-0209203",
  },
  url: BASE,
  logo: `${BASE}/icon.svg`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Kolkata",
    addressRegion: "West Bengal",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "Country", name: "India" },
    { "@type": "Country", name: "United Arab Emirates" },
  ],
  knowsAbout: [
    "Cybersecurity",
    "Custom software development",
    "SaaS development",
    "AI automation",
    "CRM software",
    "HRMS and payroll software",
    "Expense management software",
    "Dealership management software",
    "Boutique billing software",
    "Web development",
    "Android app development",
    "Model Context Protocol security",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    email: "contact@aegibit.com",
    contactType: "sales",
    areaServed: ["IN", "AE"],
  },
  sameAs: [
    "https://www.instagram.com/aegibitglobal",
    "https://x.com/aegibitsec",
    "https://github.com/AegibitSecurity",
  ],
};

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(f => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function articleSchema(opts: { title: string; description: string; date: string; author: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    datePublished: opts.date,
    author: { "@type": "Organization", name: opts.author },
    publisher: { "@type": "Organization", name: "AEGIBIT Global Consulting", url: BASE },
  };
}

// ── Shared builders for page-level structured data ────────────────
// Every value passed to these comes from the page's own visible
// content. Nothing here adds ratings, prices, awards or customer
// counts: schema must only restate what the page already says.

/** Stable id for the company entity, declared on the homepage. */
export const ORG_ID = `${BASE}/#org`;
export const WEBSITE_ID = `${BASE}/#website`;

type Crumb = { name: string; path?: string };

/** Breadcrumb trail. "Home" is added automatically as position 1. */
export function breadcrumbSchema(crumbs: Crumb[]) {
  const all: Crumb[] = [{ name: "Home", path: "" }, ...crumbs];
  return {
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      ...(c.path !== undefined ? { item: `${BASE}${c.path}` } : {}),
    })),
  };
}

/** WebSite node for the homepage, tied to the company entity. */
export function webSiteSchema(description: string) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: BASE,
    name: "AEGIBIT Global Consulting",
    alternateName: "AEGIBIT",
    description,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/** A typed page (AboutPage, ContactPage, CollectionPage, WebPage). */
export function webPageSchema(opts: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
}) {
  const url = `${BASE}${opts.path}`;
  return {
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORG_ID },
  };
}

/** Ordered list of links, used by index pages (services, solutions). */
export function itemListSchema(name: string, items: { name: string; path: string }[]) {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      url: `${BASE}${it.path}`,
    })),
  };
}

/**
 * Software product card. Deliberately has no offers, price or rating
 * fields: add them only when the page itself states them.
 */
export function softwareSchema(opts: {
  name: string;
  description: string;
  path: string;
  category: string;
  operatingSystem?: string;
}) {
  const url = `${BASE}${opts.path}`;
  return {
    "@type": "SoftwareApplication",
    "@id": `${url}#app`,
    name: opts.name,
    description: opts.description,
    url,
    applicationCategory: opts.category,
    ...(opts.operatingSystem ? { operatingSystem: opts.operatingSystem } : {}),
    publisher: { "@id": ORG_ID },
  };
}

/** Wrap several nodes into one JSON-LD document. */
export function graph(...nodes: object[]) {
  return { "@context": "https://schema.org", "@graph": nodes };
}
