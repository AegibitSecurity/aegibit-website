import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { blogPosts } from "@/content/blog-posts";
import type { BlogPost } from "@/content/blog-types";
import { AUTHOR } from "@/content/blog-types";
import { SITE_URL } from "@/lib/seo";
import backlog from "../../automation/content/editorial-backlog.json";
import { FULL_STANDARD_SINCE, LIMITS, checkPost, checkPosts, expectedReadingTime, wordCount } from "@/lib/content-quality";

const knownPaths = new Set(sitemap().map((e) => e.url.replace(SITE_URL, "") || "/"));

const filler = (n: number) => Array.from({ length: n }, (_, i) => `word${i}`).join(" ");

function draft(over: Partial<BlogPost> = {}): BlogPost {
  return {
    slug: "a-sample-article",
    title: "A sample article that passes every rule",
    description: "A description long enough to be useful in a search result, written to sit inside the allowed range of characters.",
    date: FULL_STANDARD_SINCE,
    author: AUTHOR,
    readingTime: 4,
    tags: ["Sample"],
    faqs: [
      { q: "First question?", a: "First answer." },
      { q: "Second question?", a: "Second answer." },
      { q: "Third question?", a: "Third answer." },
    ],
    body: [
      { type: "h2", content: "One" },
      { type: "p", content: filler(300) },
      { type: "h2", content: "Two" },
      { type: "p", content: filler(300) },
      { type: "h2", content: "Three" },
      { type: "ul", content: [filler(60), filler(60)] },
    ],
    links: [
      { href: "/contact", label: "Contact" },
      { href: "/pricing", label: "Pricing" },
    ],
    ...over,
  };
}

const rules = (p: BlogPost) => checkPost(p, knownPaths).map((i) => i.rule);

describe("published articles", () => {
  it("every article on the blog passes the editorial gate", () => {
    expect(checkPosts(blogPosts, knownPaths)).toEqual([]);
  });
  it("the blog no longer carries the retired voice product articles", () => {
    expect(blogPosts.some((p) => /voice/i.test(p.slug))).toBe(false);
  });
  it("articles are listed in the sitemap", () => {
    for (const p of blogPosts) expect(knownPaths.has(`/blog/${p.slug}`)).toBe(true);
  });
});

describe("editorial gate", () => {
  it("accepts a well-formed draft", () => {
    expect(wordCount(draft())).toBeGreaterThanOrEqual(LIMITS.minWords);
    expect(rules(draft())).toEqual([]);
  });
  it("rejects long dashes", () => {
    const dash = String.fromCodePoint(0x2014);
    expect(rules(draft({ title: `A title ${dash} with a dash` }))).toContain("long-dash");
    expect(rules(draft({ faqs: [{ q: "Range?", a: `4${String.fromCodePoint(0x2013)}8 weeks` }, ...draft().faqs.slice(1)] }))).toContain("long-dash");
  });
  it("rejects promises and claims that cannot be evidenced", () => {
    const withText = (t: string) => rules(draft({ body: [...draft().body, { type: "p", content: t }] }));
    expect(withText("We guarantee delivery in four weeks.")).toContain("promise");
    expect(withText("Guaranteed rankings on page one.")).toContain("promise");
    expect(withText("Our platform is SOC 2 certified.")).toContain("certification-claim");
    expect(withText("A world-class engineering team.")).toContain("superlative");
    expect(withText("Trusted by growing companies everywhere.")).toContain("unproven-social-proof");
    expect(withText("We have 500+ clients.")).toContain("unproven-social-proof");
    expect(withText("About 60% of businesses fail at this.")).toContain("unsourced-statistic");
    expect(withText("Studies show that approvals are slow.")).toContain("unsourced-statistic");
    expect(withText("A major European bank's internal investigation revealed a problem.")).toContain("unnamed-incident");
    expect(withText("VoiceCore handles this.")).toContain("retired-product");
    expect(withText("Call +91 98765 43210 today.")).toContain("phone-number");
    expect(withText("The company was incorporated in 2026.")).toContain("entity-wording");
  });
  it("allows honest uses of the same vocabulary", () => {
    const withText = (t: string) => rules(draft({ body: [...draft().body, { type: "p", content: t }] }));
    expect(withText("No development company can guarantee a search ranking.")).toEqual([]);
    expect(withText("Ask whether a certification can be checked.")).toEqual([]);
    expect(withText("India uses UTC plus 5 hours 30 minutes.")).toEqual([]);
  });
  it("rejects thin or unstructured drafts", () => {
    const thin = draft({ body: [{ type: "h2", content: "Only" }, { type: "p", content: filler(120) }], readingTime: 1 });
    expect(rules(thin)).toEqual(expect.arrayContaining(["thin-content", "structure"]));
    expect(rules(draft({ faqs: draft().faqs.slice(0, 1) }))).toContain("faqs");
    expect(rules(draft({ links: [] }))).toContain("internal-links");
    expect(rules(draft({ description: "Too short." }))).toContain("description-length");
    expect(rules(draft({ title: "T".repeat(LIMITS.maxTitle + 1) }))).toContain("title-length");
  });
  it("only allows links to indexable pages on this site", () => {
    expect(rules(draft({ links: [{ href: "https://example.com", label: "x" }, { href: "/contact", label: "c" }] }))).toContain("link-external");
    expect(rules(draft({ links: [{ href: "/locations/website-development-berlin", label: "x" }, { href: "/contact", label: "c" }] }))).toContain("link-unknown");
  });
  it("keeps the stated reading time honest", () => {
    const d = draft();
    expect(rules({ ...d, readingTime: expectedReadingTime(d) + 3 })).toContain("reading-time");
  });
  it("catches bad dates and repeated slugs", () => {
    expect(rules(draft({ date: "02-01-2027" }))).toContain("date");
    expect(rules(draft({ updated: "2026-01-01" }))).toContain("updated");
    const dupes = checkPosts([draft(), draft()], knownPaths).map((i) => i.rule);
    expect(dupes).toEqual(expect.arrayContaining(["duplicate-slug", "duplicate-title"]));
  });
  it("applies the length rules only from the cut-off date", () => {
    const old = draft({ date: "2026-06-01", body: [{ type: "p", content: filler(200) }], readingTime: 1, links: undefined });
    expect(rules(old)).toEqual([]);
  });
});

describe("editorial backlog", () => {
  const entries = backlog.articles;
  it("has unique slugs and a known status for every topic", () => {
    expect(new Set(entries.map((e) => e.slug)).size).toBe(entries.length);
    for (const e of entries) expect(Object.keys(backlog.statuses)).toContain(e.status);
  });
  it("marks a topic published only when the article is on the blog, and the reverse", () => {
    const live = new Set(blogPosts.map((p) => p.slug));
    for (const e of entries) expect(live.has(e.slug)).toBe(e.status === "published");
    for (const p of blogPosts.filter((x) => x.date >= FULL_STANDARD_SINCE)) {
      expect(entries.some((e) => e.slug === p.slug)).toBe(true);
    }
  });
  it("points every topic at an indexable page and names its searches", () => {
    for (const e of entries) {
      expect(knownPaths.has(e.supports)).toBe(true);
      expect(e.targetQueries.length).toBeGreaterThanOrEqual(2);
    }
  });
  it("says what is missing for topics that wait on the founder", () => {
    for (const e of entries.filter((x) => x.status === "needs-facts")) {
      expect((e as { needs?: string }).needs ?? "").not.toBe("");
    }
  });
});
