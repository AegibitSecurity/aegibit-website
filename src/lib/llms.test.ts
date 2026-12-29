import { describe, expect, it } from "vitest";
import { buildLlmsTxt } from "@/lib/llms";
import { COMPARISONS } from "@/content/comparisons";
import { GLOSSARY } from "@/content/glossary";
import { blogPosts } from "@/content/blog-posts";
import { breadcrumbSchema, graph, itemListSchema, organizationSchema, softwareSchema } from "@/lib/structured-data";

describe("llms.txt", () => {
  const txt = buildLlmsTxt("https://www.aegibit.com");
  it("lists every comparison, glossary term and article", () => {
    for (const c of COMPARISONS) expect(txt).toContain(`/compare/${c.slug})`);
    for (const t of GLOSSARY) expect(txt).toContain(`/glossary/${t.slug})`);
    for (const p of blogPosts) expect(txt).toContain(`/blog/${p.slug})`);
  });
  it("does not advertise noindex sections", () => {
    for (const path of ["/locations/", "/industries/", "/use-cases/", "/alternatives/", "/integrations/", "/products/cortex/vs/"]) expect(txt).not.toContain(path);
  });
  it("carries no phone number, GSTIN or long dashes", () => {
    expect(txt).not.toMatch(/\+91|\b\d{10}\b/);
    expect(txt).not.toMatch(/\b\d{2}[A-Z]{5}\d{4}[A-Z]\d[A-Z]\d\b/);
    expect(txt).not.toMatch(/[\u2013\u2014]/);
  });
});

describe("structured data builders", () => {
  it("uses the standing tagline in the slogan slot", () => {
    expect(organizationSchema.slogan).toBe("When You Win, We Win.");
  });
  it("builds breadcrumbs that start at Home with absolute urls", () => {
    const b = breadcrumbSchema([{ name: "Pricing", path: "/pricing" }]);
    expect(b.itemListElement.map((i) => i.position)).toEqual([1, 2]);
    expect(b.itemListElement[1]).toMatchObject({ name: "Pricing", item: "https://www.aegibit.com/pricing" });
  });
  it("never invents prices or ratings for software", () => {
    const s = softwareSchema({ name: "X", description: "d", path: "/products/x", category: "BusinessApplication" });
    expect(Object.keys(s)).not.toEqual(expect.arrayContaining(["offers", "aggregateRating", "review"]));
  });
  it("wraps nodes in one graph and numbers list items", () => {
    const g = graph(itemListSchema("L", [{ name: "a", path: "/a" }, { name: "b", path: "/b" }]));
    expect(g["@context"]).toBe("https://schema.org");
    expect((g["@graph"][0] as { numberOfItems: number }).numberOfItems).toBe(2);
  });
});
