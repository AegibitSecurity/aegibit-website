# Growth engine audit and plan (29 December 2026)

Scope: turn www.aegibit.com into a continuously running acquisition and
conversion engine, by improving what exists. No rebuild, no paid tools, no
invented claims. Every figure below was measured on the live site or read
from the code on the date above.

## 1. Where the site stands today

| Area | Status | Evidence |
| --- | --- | --- |
| Technical SEO | Good | 84 of 84 sitemap pages return 200, one H1 each, self canonicals, unique titles and descriptions, no broken internal links |
| Structured data | Partial, fixed in this release | 22 of 84 pages had none, including about, contact, pricing, the case study, services, blog index, solutions index, Aira, MCP Shield and security |
| AI discoverability (GEO) | Partial, fixed in this release | AI crawlers are allowed, but llms.txt listed 9 links out of roughly 80 pages |
| Thin or duplicate pages | One problem, fixed in this release | 5 Cortex vs HRMS pages were 84 to 86 percent identical. About 100 older programmatic pages (locations, industries, use cases) were already noindex |
| Conversion paths | Good base | Multi-step form, chat assistant, exit intent, sticky mobile CTA, tracked CTAs. Glossary pages had no enquiry path |
| Automation | Good base, some jobs failing | Enquiry auto reply, team alert, hot lead Slack alert, email retry queue all exist. Nightly AGOS, weekly knowledge refresh and daily automation are failing |
| Content | Stale | 10 articles, newest dated 5 July 2026. Five are about voice security, a retired product line. One case study, 224 words |
| Analytics | Partial, extended in this release | First party funnel and visitor dashboards, Microsoft Clarity and Vercel Analytics (all consent gated). No GA4. Search Console is verified but its data is not in the dashboard |
| Trust and legal | Good | Six legal pages, consent banner, grievance officer, MSME registration shown. No testimonials (none are approved yet, so none are shown) |
| Speed | Needs work | Mobile Lighthouse 85 (home) and 89 (Cortex). Largest Contentful Paint 3.4 to 3.7 seconds against a 2.5 second target |
| International | Early | English only, India focused wording. No genuine market pages |

## 2. What this release changes

1. Structured data on 10 pages that had none, and a fuller home page entity
   (Organization plus WebSite): AboutPage, ContactPage, pricing FAQPage (the 9 visible questions),
   Article for the Nibir Motors project, lists for services, solutions and
   the blog, SoftwareApplication for Aira and MCP Shield, breadcrumbs
   throughout. No prices, ratings or review fields are invented.
2. llms.txt rebuilt from the content files: 61 links covering products,
   services, pricing, comparisons, solutions, articles and the glossary, a
   company facts block, and a note asking AI assistants not to infer
   features or prices a page does not state.
3. The five near duplicate Cortex vs HRMS pages are set to noindex and
   removed from the sitemap. They stay reachable for visitors.
4. Every glossary page now ends with a tracked "Discuss a project" path.
5. Google Analytics 4 support, switched off until a measurement id is set.
   It loads only after analytics consent, only on public pages, with all
   advertising storage denied. First party events are mirrored to GA4 using
   an allow list of labels, never free text or contact details.
6. The schema slogan slot now carries the standing tagline.

Checks run: dash guard, type check, lint, 206 unit tests (15 new),
production build, and a local run of the built site confirming valid JSON-LD
on all changed pages, 79 sitemap URLs and the new llms.txt.

## 3. Roadmap, in order of expected impact

Owner key: A = Aira builds, R = Rahul action needed.

| # | Work | Why | Owner |
| --- | --- | --- | --- |
| 1 | Create a GA4 property and share the G- measurement id | Switches on GA4 (item 5 above) | R |
| 2 | Search Console: request indexing for /compare, resubmit sitemap | Gets the new pages crawled | R |
| 3 | Repair the failing jobs (AGOS nightly, knowledge refresh, daily automation, security sweep) so they open pull requests instead of pushing to main | The "continuous" part of the engine is partly stopped | A |
| 4 | Fresh content: 2 articles a month tied to products that exist (Cortex, PayMint, GoKarT, MCP security), plus a second and third project summary | Newest article is almost 6 months old | A drafts, R approves |
| 5 | Retire or rewrite the five voice security articles | They describe a product line that is no longer sold | A, R decides |
| 6 | Speed: bring mobile LCP under 2.5 seconds (hero animation and font loading) | Core Web Vitals | A |
| 7 | Enquiry qualification: one optional "what do you need" step in the form, stored with the lead and used to route the reply | Better lead quality without more friction | A (needs one database column, R runs the SQL) |
| 8 | Search Console data in the dashboard through a read only service account | Shows which queries bring impressions and where rankings are close | A builds, R creates the account and stores the key |
| 9 | Genuine market pages (for example UAE, UK) only where there is real delivery experience or a real offer to describe | International reach without doorway pages | R supplies facts, A writes |
| 10 | Rewrite each Cortex vs HRMS page with verified vendor facts, then lift noindex | Recovers "alternative" search demand honestly | A |
| 11 | Testimonials and reviews: collect written approval from clients, then publish | Trust. Nothing is published without approval | R |

## 4. How we will know it is working

- Search Console: indexed pages, impressions and clicks, checked monthly.
- Funnel dashboard: visitors, CTA clicks, form starts, enquiries, by source.
- GA4 (once enabled): the same journey cross checked against a second tool.
- Enquiry Review job: new enquiries per 14 days (1 on 28 December 2026).

No ranking, traffic or revenue outcome is promised by this plan.
