import { describe, expect, it } from "vitest";
import { classifyChannel, isContentPage, referrerHost, summarizeAcquisition } from "./acquisition";

describe("referrerHost", () => {
  it("normalises hosts and tolerates junk", () => {
    expect(referrerHost("https://www.Google.com/search?q=x")).toBe("google.com");
    expect(referrerHost("chatgpt.com")).toBe("chatgpt.com");
    expect(referrerHost("")).toBe("");
    expect(referrerHost(null)).toBe("");
    expect(referrerHost("not a url at all")).toBe("");
  });
});

describe("classifyChannel", () => {
  it("recognises AI assistants by referrer and by campaign tag", () => {
    expect(classifyChannel({ referrer: "https://chatgpt.com/" })).toBe("ai_assistant");
    expect(classifyChannel({ referrer: "https://www.perplexity.ai/search/abc" })).toBe("ai_assistant");
    expect(classifyChannel({ referrer: "https://gemini.google.com/app" })).toBe("ai_assistant");
    expect(classifyChannel({ referrer: "https://copilot.microsoft.com/" })).toBe("ai_assistant");
    expect(classifyChannel({ utm_source: "chatgpt.com" })).toBe("ai_assistant");
  });

  it("separates Google search from other Google properties", () => {
    expect(classifyChannel({ referrer: "https://www.google.com/" })).toBe("organic_search");
    expect(classifyChannel({ referrer: "https://www.google.co.in/" })).toBe("organic_search");
    expect(classifyChannel({ referrer: "https://www.bing.com/search?q=aegibit" })).toBe("organic_search");
    expect(classifyChannel({ referrer: "https://business.google.com/" })).toBe("directory");
    expect(classifyChannel({ referrer: "https://mail.google.com/" })).toBe("referral");
  });

  it("recognises directories, social and email", () => {
    expect(classifyChannel({ referrer: "https://clutch.co/profile/aegibit" })).toBe("directory");
    expect(classifyChannel({ referrer: "https://www.goodfirms.co/company/x" })).toBe("directory");
    expect(classifyChannel({ referrer: "https://www.linkedin.com/feed/" })).toBe("social");
    expect(classifyChannel({ referrer: "https://t.co/abc" })).toBe("social");
    expect(classifyChannel({ utm_source: "email", utm_medium: "cold_t1" })).toBe("email");
    expect(classifyChannel({ referrer: "https://www.google.com/", utm_medium: "email" })).toBe("email");
  });

  it("falls back to campaign, referral and direct", () => {
    expect(classifyChannel({ utm_source: "compare" })).toBe("campaign");
    expect(classifyChannel({ referrer: "https://some-blog.example/post" })).toBe("referral");
    expect(classifyChannel({})).toBe("direct");
    expect(classifyChannel({ referrer: "https://www.aegibit.com/pricing" })).toBe("direct");
    expect(classifyChannel({ referrer: "https://aegibit-website-abc.vercel.app/" })).toBe("direct");
  });

  it("does not treat a lookalike host as the real one", () => {
    expect(classifyChannel({ referrer: "https://notchatgpt.com/" })).toBe("referral");
    expect(classifyChannel({ referrer: "https://google.com.evil.example/" })).toBe("referral");
  });
});

describe("summarizeAcquisition", () => {
  const visitors = [
    { id: "v1", referrer: "https://www.google.com/", country: "IN", landing_page: "/pricing?x=1" },
    { id: "v2", referrer: "https://www.google.com/", country: "US", landing_page: "/" },
    { id: "v3", referrer: "https://chatgpt.com/", country: "US", landing_page: "/compare" },
    { id: "v4", referrer: "", country: null, landing_page: "/" },
  ];
  const leads = [{ visitor_id: "v3" }, { visitor_id: "v1" }, { visitor_id: "gone" }, { visitor_id: null }];
  const s = summarizeAcquisition(visitors, leads);

  it("counts visitors and enquiries per channel", () => {
    expect(s.visitors).toBe(4);
    expect(s.enquiries).toBe(4);
    expect(s.unattributed_enquiries).toBe(2);
    const search = s.channels.find((c) => c.channel === "organic_search")!;
    expect(search).toMatchObject({ visitors: 2, enquiries: 1, conversion_pct: 50 });
    const ai = s.channels.find((c) => c.channel === "ai_assistant")!;
    expect(ai).toMatchObject({ visitors: 1, enquiries: 1, conversion_pct: 100 });
    expect(s.channels).toHaveLength(8);
    expect(s.channels.find((c) => c.channel === "social")).toMatchObject({ visitors: 0, enquiries: 0, conversion_pct: 0 });
  });

  it("breaks down AI assistants, countries and landing pages", () => {
    expect(s.ai_assistants).toEqual([{ host: "chatgpt.com", visitors: 1, enquiries: 1 }]);
    expect(s.countries.find((c) => c.country === "US")).toMatchObject({ visitors: 2, enquiries: 1 });
    expect(s.countries.find((c) => c.country === "Unknown")).toMatchObject({ visitors: 1 });
    expect(s.landing_pages.find((p) => p.page === "/pricing")).toMatchObject({ visitors: 1, enquiries: 1 });
    expect(s.landing_pages.find((p) => p.page === "/")).toMatchObject({ visitors: 2, enquiries: 0 });
  });

  it("attributes an enquiry to a visitor first seen before the window without counting that visitor", () => {
    const r = summarizeAcquisition(visitors, [{ visitor_id: "old" }], [{ id: "old", referrer: "https://clutch.co/x", country: "GB", landing_page: "/services" }]);
    expect(r.visitors).toBe(4);
    expect(r.unattributed_enquiries).toBe(0);
    expect(r.channels.find((c) => c.channel === "directory")).toMatchObject({ visitors: 0, enquiries: 1, conversion_pct: 0 });
    expect(r.countries.find((c) => c.country === "GB")).toMatchObject({ visitors: 0, enquiries: 1 });
  });

  it("handles empty input", () => {
    const empty = summarizeAcquisition([], []);
    expect(empty.visitors).toBe(0);
    expect(empty.channels.every((c) => c.visitors === 0 && c.conversion_pct === 0)).toBe(true);
  });
});

describe("content measurement", () => {
  it("recognises articles, guides, comparisons and reference pages", () => {
    for (const page of ["/blog/some-article", "/glossary/audit-trail", "/compare/a-vs-b", "/solutions/x", "/international", "/international/", "/ai-agent-security?utm_source=x"]) {
      expect(isContentPage(page)).toBe(true);
    }
    for (const page of ["/", "/pricing", "/blog", "/contact", "/products/paymint", "/internationally"]) {
      expect(isContentPage(page)).toBe(false);
    }
  });
  it("totals visitors and enquiries that began on content, enquiries first", () => {
    const visitors = [
      { id: "a", referrer: "https://www.google.com/", landing_page: "/blog/some-article" },
      { id: "b", referrer: "https://chatgpt.com/", landing_page: "/international" },
      { id: "c", referrer: null, landing_page: "/pricing" },
      { id: "d", referrer: null, landing_page: "/blog/some-article?ref=x" },
    ];
    const s = summarizeAcquisition(visitors, [{ visitor_id: "b" }, { visitor_id: "c" }]);
    expect(s.content).toEqual({ visitors: 3, enquiries: 1 });
    expect(s.content_pages).toEqual([
      { page: "/international", visitors: 1, enquiries: 1 },
      { page: "/blog/some-article", visitors: 2, enquiries: 0 },
    ]);
  });
  it("reports zero when nobody arrived on content", () => {
    const s = summarizeAcquisition([{ id: "a", referrer: null, landing_page: "/" }], []);
    expect(s.content).toEqual({ visitors: 0, enquiries: 0 });
    expect(s.content_pages).toEqual([]);
  });
});
