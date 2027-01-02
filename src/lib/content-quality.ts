import type { BlogPost } from "@/content/blog-types";

/**
 * The editorial gate for the content engine.
 *
 * Every article on the blog is checked against these rules by
 * content-quality.test.ts, which runs in CI on every pull request. An
 * article that breaks a rule cannot be merged, whoever or whatever
 * drafted it. The rules encode the company's standing commitments:
 * nothing we cannot prove, no retired products, no phone number on the
 * site, no long dashes, and no thin pages.
 *
 * Human review is still required. These checks catch known failure
 * patterns; they cannot confirm that a statement is true.
 */

/** Articles dated on or after this day are held to the full standard. */
export const FULL_STANDARD_SINCE = "2027-01-01";

export const LIMITS = {
  minWords: 700,
  minSections: 3,
  minFaqs: 3,
  minLinks: 2,
  maxTitle: 70,
  minDescription: 110,
  maxDescription: 170,
  wordsPerMinute: 200,
};

export interface QualityIssue {
  slug: string;
  rule: string;
  detail: string;
}

const LONG_DASH = new RegExp(`[${String.fromCodePoint(0x2013)}${String.fromCodePoint(0x2014)}]`);

/** Wording that makes a promise or a claim the company cannot evidence. */
const BANNED: { rule: string; pattern: RegExp }[] = [
  { rule: "long-dash", pattern: LONG_DASH },
  { rule: "promise", pattern: /\b(we|aegibit) (guarantee|promise)s?\b|\bguaranteed (results?|rankings?|roi|delivery|leads|savings)\b/i },
  { rule: "certification-claim", pattern: /\b(soc ?2|iso ?27001|hipaa|pci[- ]dss|gdpr)[- ](certified|compliant|ready|audited)\b/i },
  { rule: "superlative", pattern: /\b(world[- ]class|award[- ]winning|best[- ]in[- ]class|industry[- ]leading|market[- ]leading|number one)\b|#1\b/i },
  { rule: "unproven-social-proof", pattern: /\btrusted by\b|\b(hundreds|thousands|millions) of (clients|customers|users|businesses)\b|\b\d+\+? (happy )?(clients|customers)\b/i },
  { rule: "unsourced-statistic", pattern: /\b\d{1,3}(\.\d+)?% of (companies|businesses|organi[sz]ations|enterprises|firms|breaches|attacks|users|customers|projects)\b|\b(studies|research|surveys?) (show|shows|found|suggest)/i },
  { rule: "unnamed-incident", pattern: /\ba (major|large|leading|well[- ]known) [a-z]+ (bank|hospital|retailer|insurer|company|firm)('s)? (internal )?(investigation|audit|breach)/i },
  { rule: "retired-product", pattern: /voicecore/i },
  { rule: "phone-number", pattern: /\+91[\s-]?\d|\b\d{5}[\s-]?\d{5}\b/ },
  { rule: "entity-wording", pattern: /\bincorporated\b/i },
];

function blockText(post: BlogPost): string[] {
  return post.body.flatMap((b) => (Array.isArray(b.content) ? b.content : [b.content]));
}

/** All reader-visible text of an article, one string per field or block. */
export function visibleText(post: BlogPost): string[] {
  return [
    post.title,
    post.description,
    ...post.tags,
    ...blockText(post),
    ...post.faqs.flatMap((f) => [f.q, f.a]),
    ...(post.links ?? []).map((l) => l.label),
  ];
}

export function wordCount(post: BlogPost): number {
  return blockText(post).join(" ").split(/\s+/).filter(Boolean).length;
}

export function expectedReadingTime(post: BlogPost): number {
  const faqWords = post.faqs.flatMap((f) => [f.q, f.a]).join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round((wordCount(post) + faqWords) / LIMITS.wordsPerMinute));
}

/**
 * Check one article. `knownPaths` is the set of indexable site paths
 * (taken from the sitemap), so an article can only send readers to
 * pages that exist and that search engines are allowed to index.
 */
export function checkPost(post: BlogPost, knownPaths: ReadonlySet<string>): QualityIssue[] {
  const issues: QualityIssue[] = [];
  const add = (rule: string, detail: string) => issues.push({ slug: post.slug, rule, detail });

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug)) add("slug", "must be lower-case words joined by hyphens");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(post.date) || Number.isNaN(Date.parse(post.date))) add("date", `"${post.date}" is not YYYY-MM-DD`);
  if (post.updated && (post.updated < post.date || Number.isNaN(Date.parse(post.updated)))) add("updated", "must be a valid date on or after the publish date");
  if (post.title.length > LIMITS.maxTitle) add("title-length", `${post.title.length} characters, limit ${LIMITS.maxTitle}`);
  if (post.faqs.length < 1) add("faqs", "needs at least one question");

  for (const text of visibleText(post)) {
    for (const { rule, pattern } of BANNED) {
      const hit = text.match(pattern);
      if (hit) add(rule, `"${hit[0]}" in: ${text.slice(0, 80)}`);
    }
  }

  const reading = expectedReadingTime(post);
  if (Math.abs(post.readingTime - reading) > 1) add("reading-time", `says ${post.readingTime} min, text is about ${reading} min`);

  for (const link of post.links ?? []) {
    if (!link.href.startsWith("/")) add("link-external", `${link.href} is not an internal path`);
    else if (!knownPaths.has(link.href)) add("link-unknown", `${link.href} is not an indexable page in the sitemap`);
  }

  if (post.date >= FULL_STANDARD_SINCE) {
    const words = wordCount(post);
    const sections = post.body.filter((b) => b.type === "h2").length;
    if (words < LIMITS.minWords) add("thin-content", `${words} words, minimum ${LIMITS.minWords}`);
    if (sections < LIMITS.minSections) add("structure", `${sections} sections, minimum ${LIMITS.minSections}`);
    if (post.faqs.length < LIMITS.minFaqs) add("faqs", `${post.faqs.length} questions, minimum ${LIMITS.minFaqs}`);
    if ((post.links ?? []).length < LIMITS.minLinks) add("internal-links", `needs at least ${LIMITS.minLinks} links to other pages`);
    const d = post.description.length;
    if (d < LIMITS.minDescription || d > LIMITS.maxDescription) add("description-length", `${d} characters, allowed ${LIMITS.minDescription} to ${LIMITS.maxDescription}`);
  }

  return issues;
}

/** Check a whole set of articles, including that no slug or title repeats. */
export function checkPosts(posts: BlogPost[], knownPaths: ReadonlySet<string>): QualityIssue[] {
  const issues = posts.flatMap((p) => checkPost(p, knownPaths));
  const seen = new Map<string, string>();
  for (const p of posts) {
    for (const [kind, value] of [["slug", p.slug], ["title", p.title.toLowerCase()]] as const) {
      const key = `${kind}:${value}`;
      if (seen.has(key)) issues.push({ slug: p.slug, rule: `duplicate-${kind}`, detail: `same ${kind} as ${seen.get(key)}` });
      else seen.set(key, p.slug);
    }
  }
  return issues;
}
