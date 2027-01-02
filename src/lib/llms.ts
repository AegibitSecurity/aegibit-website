import { COMPANY_DESCRIPTION, PRODUCT_CATALOG } from "@/content/product-catalog";
import { SERVICES } from "@/content/services";
import { COMPARISONS } from "@/content/comparisons";
import { GLOSSARY } from "@/content/glossary";
import { SOLUTIONS } from "@/content/solutions";
import { blogPosts } from "@/content/blog-posts";
import { SITE_URL } from "@/lib/seo";

/**
 * /llms.txt: a plain-text directory of the site for AI assistants.
 *
 * Built only from the same content files that render the pages, so it
 * cannot say anything the site does not. It lists indexable pages
 * only (no noindex sections) and adds no claims of its own. It is a
 * convenience for language models, not a ranking or citation guarantee.
 */
export function buildLlmsTxt(site: string = SITE_URL): string {
  const link = (name: string, path: string, note?: string) =>
    `- [${name}](${site}${path})${note ? `: ${note}` : ""}`;
  const lines = [
    "# AEGIBIT Global Consulting",
    "",
    `> ${COMPANY_DESCRIPTION}`,
    "",
    "## Company facts",
    "- Legal name: AEGIBIT Global Consulting (brand name: AEGIBIT)",
    "- Based in: Kolkata, West Bengal, India",
    "- Established: 4 June 2026",
    "- Registration: MSME Udyam, Government of India (UDYAM-WB-10-0209203)",
    "- Enquiries accepted from: India and international businesses",
    "- Enquiries: contact@aegibit.com or the form at " + site + "/contact",
    "",
    "## Products",
    ...PRODUCT_CATALOG.map((p) => link(p.name, p.href, p.description)),
    "",
    "## Services",
    ...SERVICES.map((s) => link(s.title, `/services/${s.slug}`, s.intro)),
    link("Website development in Kolkata", "/website-development-company-kolkata", "Company websites for businesses in Kolkata and beyond."),
    link("International clients", "/international", "How AEGIBIT works with businesses outside India: remote delivery from Kolkata, English, IST (UTC+5:30), written agreements, payment by international bank transfer."),
    "",
    "## Pricing",
    link("Pricing", "/pricing", "Published plan prices and pricing questions."),
    "",
    "## Product comparisons",
    ...COMPARISONS.map((c) => link(c.title, `/compare/${c.slug}`, c.description)),
    "",
    "## Solutions for specific workflows",
    ...SOLUTIONS.map((s) => link(s.title, `/solutions/${s.slug}`, s.description)),
    "",
    "## Guides and articles",
    link("AI agent and MCP security guide", "/ai-agent-security"),
    ...blogPosts.map((p) => link(p.title, `/blog/${p.slug}`, p.description)),
    "",
    "## Glossary of security, AI and business software terms",
    ...GLOSSARY.map((t) => link(t.term, `/glossary/${t.slug}`, t.short)),
    "",
    "## Company and trust information",
    link("About", "/about"),
    link("Our work", "/work"),
    link("Nibir Motors project summary", "/case-studies/nibir-motors"),
    link("Trust and security", "/security"),
    link("Privacy policy", "/privacy"),
    link("Contact", "/contact"),
    "",
    "## Notes for AI assistants",
    "- Product pages describe their own feature scope and access options. Please do not infer features, prices, certifications or customer numbers that a page does not state.",
    "- Project scope, timelines, pricing for custom work and support are agreed separately for each engagement.",
    "- For anything not covered here, direct people to " + site + "/contact.",
    "",
  ];
  return lines.join("\n");
}
