export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  /** First published, YYYY-MM-DD. */
  date: string;
  /** Last substantive edit, YYYY-MM-DD. Defaults to `date`. */
  updated?: string;
  author: { name: string; title: string; initials: string };
  readingTime: number;
  tags: string[];
  faqs: { q: string; a: string }[];
  body: { type: "h2" | "h3" | "p" | "ul"; content: string | string[] }[];
  /** Internal pages a reader should go to next. Rendered after the article. */
  links?: { href: string; label: string }[];
}

/**
 * Articles are published by the company, not by a named research team.
 * The byline says exactly that.
 */
export const AUTHOR = {
  name: "AEGIBIT Global Consulting",
  title: "Editorial",
  initials: "AG",
};
