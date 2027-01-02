import type { BlogPost } from "./blog-types";
import { AUTHOR } from "./blog-types";
import { customSoftwareVsSaas } from "./posts/custom-software-vs-saas-decision-framework";
import { hiringSoftwareCompanyIndia } from "./posts/hiring-software-development-company-india-checklist";
import { expenseApprovalWorkflow } from "./posts/expense-approval-workflow-multi-branch";

export type { BlogPost } from "./blog-types";

/**
 * Every published article, newest first on the blog index.
 *
 * New articles live one per file in ./posts and are added to NEW_POSTS.
 * They must pass src/lib/content-quality.ts (enforced by its test), and
 * they reach the site only through a pull request that the founder merges.
 * See automation/CONTENT_ENGINE.md.
 */
const NEW_POSTS: BlogPost[] = [customSoftwareVsSaas, hiringSoftwareCompanyIndia, expenseApprovalWorkflow];

const LEGACY_POSTS: BlogPost[] = [
  {
    slug: "website-cost-kolkata-2026",
    title: "How Much Does a Website Cost in Kolkata in 2026?",
    description: "A straight, honest breakdown of what a website actually costs in Kolkata, what drives the price up or down, and the hidden costs most quotes leave out.",
    date: "2026-06-19",
    author: AUTHOR,
    readingTime: 3,
    tags: ["Web Development", "Kolkata", "Pricing"],
    faqs: [
      { q: "How much does a basic business website cost in Kolkata?", a: "In the Kolkata market a simple, professional business website typically ranges from about 15,000 to 40,000 rupees, depending on the number of pages, how custom the design is, and who writes the content. Web applications and custom software cost more because they are built, not templated." },
      { q: "Why do website prices vary so much?", a: "Price follows scope. A brochure site is mostly design and content. A booking system, dashboard, or online store is software, with logic, data, and security to build and test. The more your site has to do, the more engineering it takes." },
      { q: "Is a cheap website a good idea?", a: "A cheap site can be fine for a simple brochure. The risk is when a low price quietly skips security, maintenance, and ownership of your code. For anything that handles customer data or payments, that saving tends to become expensive later." },
    ],
    body: [
      { type: "p", content: "The honest answer is that it depends, but that is not very useful when you are trying to budget. So here is how to actually think about what a website costs in Kolkata in 2026, without the vague quotes and the upsells." },
      { type: "h2", content: "What you are actually paying for" },
      { type: "p", content: "A website price is not one thing. It bundles several kinds of work, and understanding them is how you compare quotes fairly:" },
      { type: "ul", content: ["Design: how it looks, and how easy it is to use", "Development: turning that design into a fast, working site", "Content: the words, images, and structure that make it convert", "Security: protecting the site and any data it handles", "Hosting and maintenance: keeping it online, fast, and updated", "Ownership: whether the code and domain are actually yours at the end"] },
      { type: "h2", content: "Typical price bands in Kolkata" },
      { type: "p", content: "These are general market ranges you will commonly see in Kolkata. Treat them as a starting frame, not a fixed quote, because scope changes everything." },
      { type: "ul", content: ["Simple business or brochure website: about 15,000 to 40,000 rupees", "Professional custom-designed site with more pages and content: about 40,000 to 1,50,000 rupees", "Online store with payments and inventory: about 1,00,000 rupees and up", "Web application or custom software such as dashboards, portals, or booking systems: priced by scope, usually 1,50,000 rupees and up"] },
      { type: "h2", content: "What pushes the price up" },
      { type: "ul", content: ["Fully custom design instead of a template", "User accounts, logins, and roles", "Payments, bookings, or e-commerce", "Admin dashboards and content management", "Integrations with other tools you already use", "Ongoing content, SEO, and maintenance"] },
      { type: "h2", content: "The cost most quotes hide: security and ownership" },
      { type: "p", content: "Two things rarely show up on a cheap quote, and both cost you later. The first is security. A site that handles enquiries, logins, or payments needs to be built securely from the start, not patched after a breach. The second is ownership. Some low-cost builds leave you renting your own website, with no access to the code or domain, which traps you with one vendor." },
      { type: "h2", content: "How to choose well" },
      { type: "p", content: "Ask three questions of any quote. What exactly is in scope, and what is extra? Do I own the code, content, and domain at the end? How is security handled, and who maintains the site after launch? Clear answers are a better signal than a low number." },
      { type: "p", content: "At AEGIBIT we build websites security-first, you own everything we deliver, and we tell you the real scope before you commit. If you want a straight estimate for your project, that is a conversation, not a hidden price list." },
    ],
  },
  {
    slug: "mcp-security-practical-guide",
    title: "MCP Security: A Practical Guide to Securing AI Agents",
    description: "AI agents are gaining real abilities through the Model Context Protocol. That power is a new attack surface. Here are the risks that matter and how to secure them.",
    date: "2026-06-18",
    author: AUTHOR,
    readingTime: 3,
    tags: ["AI Security", "MCP", "Open Source"],
    faqs: [
      { q: "What is MCP?", a: "The Model Context Protocol is an open standard that lets AI assistants connect to external tools and data sources. It is powerful because it gives an AI agent real abilities, and risky for exactly the same reason." },
      { q: "What are the main MCP security risks?", a: "The big ones are tool poisoning, which hides malicious instructions inside a tool description, prompt injection through tool output, hidden-Unicode payloads, secrets exposed in server config, and unsafe local launch commands." },
      { q: "How can I check my MCP setup?", a: "Scan your tool manifest and server config before you trust them. We built MCP Shield, a free and open-source scanner, to flag these issues automatically." },
    ],
    body: [
      { type: "p", content: "AI assistants used to just talk. Now, through the Model Context Protocol, they can act: read files, call APIs, query databases, and run tools. That is a genuine leap in usefulness, and it quietly opens a new attack surface most teams have not secured yet." },
      { type: "h2", content: "What MCP is, in one paragraph" },
      { type: "p", content: "MCP is an open standard that connects an AI agent to external tools and data. A tool advertises what it does through a description, the agent decides when to call it, and the tool returns output the agent reads. Each of those three steps, the description, the call, and the output, is a place where a determined attacker can interfere." },
      { type: "h2", content: "Why MCP changes the security picture" },
      { type: "p", content: "In a normal app, code decides what runs. With an AI agent, natural language decides what runs, and the agent trusts text it is given. If an attacker can place text where the agent will read it, they can influence what the agent does. That is the heart of the problem." },
      { type: "h2", content: "The five risks that matter most" },
      { type: "ul", content: ["Tool poisoning: hidden instructions buried in a tool description that the agent follows", "Prompt injection through tool output: a tool returns text that hijacks the agent", "Hidden-Unicode steganography: invisible characters that smuggle instructions past human review", "Secret exposure: API keys and tokens left in plain text in server config", "Unsafe stdio launch: tools launched with shell commands that can be abused to run arbitrary code"] },
      { type: "h2", content: "How to secure an MCP deployment" },
      { type: "ul", content: ["Allow-list which servers and origins your agent may connect to", "Review every tool description before you trust it, the same way you review code", "Never treat tool output as instructions, only as data", "Keep secrets out of config files, use a secret manager and environment isolation", "Scan tool manifests and server configs before they ship, not after"] },
      { type: "h2", content: "Scan it, do not assume it" },
      { type: "p", content: "Most of these issues are invisible to a quick glance, which is exactly why they are dangerous. We built MCP Shield, a free and open-source MIT-licensed scanner, to catch tool poisoning, prompt injection patterns, hidden-Unicode payloads, secret exposure, and unsafe launch patterns automatically. It is the kind of check that should run before any MCP server reaches production." },
      { type: "p", content: "MCP is going to be everywhere, the same way APIs are. The teams that treat its security as a first-order concern now will avoid the breaches that the rest learn about the hard way. Build secure, then connect." },
    ],
  },
  {
    slug: "choose-web-development-company-kolkata",
    title: "How to Choose a Web Development Company in Kolkata: A 2026 Checklist",
    description: "A practical, no-nonsense checklist for picking a web development company in Kolkata: what to verify, what to ask, and the red flags that cost businesses money.",
    date: "2026-07-05",
    author: AUTHOR,
    readingTime: 3,
    tags: ["Web Development", "Kolkata", "Guide"],
    faqs: [
      { q: "What should I check before hiring a web development company in Kolkata?", a: "Three things above all: a portfolio of live sites you can actually click through, clear written scope with ownership of your code and domain at the end, and straight answers about security and post-launch maintenance." },
      { q: "What are the biggest red flags?", a: "No verifiable live work, prices quoted before scope is discussed, no answer to who owns the code and domain, and silence on security. Any one of these tends to become an expensive problem later." },
      { q: "Is the cheapest quote a bad idea?", a: "Not always, but a very low quote usually skips security, maintenance, and ownership. If the site will handle enquiries, logins, or payments, those gaps cost more to fix later than they saved upfront." },
    ],
    body: [
      { type: "p", content: "Kolkata has hundreds of agencies and freelancers who will build you a website. Most businesses choose on price and a portfolio PDF, and many regret it within a year. Here is the checklist we would use if we were the buyer." },
      { type: "h2", content: "1. Verify the portfolio is real and live" },
      { type: "p", content: "Screenshots prove nothing. Ask for links to live websites the company built, then open them on your phone. Check speed, check whether they work on mobile, and if a listed client is real, consider calling them. A company proud of its work will make this easy. We list ours publicly on our work page for exactly this reason." },
      { type: "h2", content: "2. Confirm you will own everything" },
      { type: "p", content: "The single most common trap in this market: the agency registers the domain in their name, keeps the code, and hosts the site on their account. You are not buying a website, you are renting one, and leaving them later becomes hostage negotiation. Get it in writing that the domain, the code, and the content are yours at the end." },
      { type: "h2", content: "3. Ask the security question and listen carefully" },
      { type: "p", content: "Ask one simple question: how will you secure the site and the customer data it collects? A serious builder talks about HTTPS everywhere, secure forms, dependency updates, backups, and what happens after launch. A weak one says do not worry, we handle it. If the site will take enquiries, logins, or payments, this answer matters more than the design." },
      { type: "h2", content: "4. Get the scope in writing" },
      { type: "ul", content: ["Exactly which pages and features are included", "Who writes the content and supplies images", "How many revision rounds are included", "What launch includes: domain, hosting, SSL, analytics, search indexing", "What maintenance costs after launch, and what it covers"] },
      { type: "h2", content: "5. Judge communication in the first week" },
      { type: "p", content: "How a company communicates during the sales conversation is the best version of how it will communicate ever. Slow, vague replies before you pay become slower and vaguer after. Clear scope, straight numbers, and honest timelines early are the strongest signal you can get." },
      { type: "h2", content: "The five questions to ask every shortlisted company" },
      { type: "ul", content: ["Can you show me three live sites you built, and may I contact one of those clients?", "Will I own the domain, code, and content outright at handover?", "How do you secure the site and the data it collects?", "What exactly is in scope, and what costs extra?", "Who maintains the site after launch, and at what cost?"] },
      { type: "p", content: "If you want the numbers side of this decision, read our honest guide to what a website costs in Kolkata in 2026, published on this blog. And if you want our answers to the five questions above, ask us directly. We are AEGIBIT, a cybersecurity-first web and software company in Kolkata, and we publish our work, our ownership terms, and our security posture in the open." },
    ],
  },
  {
    slug: "app-development-cost-kolkata-2026",
    title: "How Much Does App Development Cost in Kolkata in 2026?",
    description: "Honest app development price ranges in the Kolkata market, what actually drives the cost up, the hidden costs quotes leave out, and how to keep a budget sane.",
    date: "2026-07-05",
    author: AUTHOR,
    readingTime: 3,
    tags: ["App Development", "Kolkata", "Pricing"],
    faqs: [
      { q: "How much does a basic mobile app cost in Kolkata?", a: "In the Kolkata market a simple app, one core workflow with a basic backend, commonly lands between about 1.5 and 4 lakh rupees. A standard business app with accounts, notifications, and an admin panel typically runs 4 to 10 lakh, and complex products go beyond that. Scope moves these numbers more than anything else." },
      { q: "Why do app quotes vary so wildly?", a: "Because an app is really three products: the app itself, the backend that powers it, and the admin tools to run it. Quotes differ on how much of that is included. Always ask what happens on the backend and who maintains it." },
      { q: "How can I reduce the cost without wrecking quality?", a: "Cut scope, not corners: launch one workflow done properly instead of five done badly, use cross-platform development so one codebase serves Android and iOS, and skip custom design systems until the idea is proven." },
    ],
    body: [
      { type: "p", content: "Asking what an app costs is like asking what a vehicle costs: a scooter and a truck are both vehicles. So instead of one misleading number, here is how the Kolkata market actually prices apps in 2026, and what quietly drives the bill." },
      { type: "h2", content: "The common price bands in Kolkata" },
      { type: "ul", content: ["Simple app, one core workflow, basic backend: roughly 1.5 to 4 lakh rupees", "Standard business app with user accounts, notifications, payments, and an admin panel: roughly 4 to 10 lakh rupees", "Complex product with multi-role workflows, integrations, offline support, heavy backend: 10 lakh rupees and up"] },
      { type: "p", content: "Treat these as orientation, not a quote. Two apps with the same one-line description can differ by five times in engineering effort once the details are on the table." },
      { type: "h2", content: "What actually drives the cost" },
      { type: "ul", content: ["How many platforms: Android, iOS, web, or one cross-platform codebase serving all", "The backend: authentication, data, file storage, notifications, reporting", "Roles and permissions: an app for customers is simpler than an app for staff, managers, and owners", "Offline support and sync, which quietly doubles complexity", "Integrations with payment gateways, WhatsApp, Tally, or existing software", "Who runs it after launch: hosting, monitoring, updates, and support"] },
      { type: "h2", content: "The hidden costs most quotes leave out" },
      { type: "p", content: "Play Store and App Store accounts, backend hosting that scales with usage, yearly certificate and dependency updates, and the ongoing maintenance that keeps an app working as phones and operating systems change. A quote that says nothing about life after launch is not a complete quote." },
      { type: "h2", content: "How we keep budgets honest" },
      { type: "p", content: "We build cross-platform by default, one codebase for Android and web, which is how we ship products like our own boutique and dealership apps at SME-friendly cost. We scope an MVP around one workflow done properly, we put ownership of the code in writing, and we engineer security in from the first line because retrofitting it later is the most expensive line item of all." },
      { type: "p", content: "If you are budgeting a website rather than an app, read our website cost guide for Kolkata on this blog. And if you want a straight number for your idea, describe it to us in a few sentences and we will scope it honestly. We are AEGIBIT, a cybersecurity-first software company in Kolkata." },
    ],
  },
  {
    slug: "digital-transformation-kolkata-smes",
    title: "Digital Transformation for Kolkata SMEs: A Practical 90-Day Roadmap",
    description: "What digital transformation actually means for a Kolkata shop, dealership, or clinic, and a realistic 90-day sequence that does not require a big budget.",
    date: "2026-07-05",
    author: AUTHOR,
    readingTime: 3,
    tags: ["Digital Transformation", "Kolkata", "SME"],
    faqs: [
      { q: "What does digital transformation mean for a small business?", a: "Moving the operations you run on paper, memory, and WhatsApp forwards onto software you control: billing, customer records, payments, and reports. Not buzzwords, just fewer leaks and faster answers." },
      { q: "Where should an SME start?", a: "Start where the money moves: billing and payment tracking first, customer records second, reports third. One workflow at a time, proven in daily use before the next one starts." },
      { q: "Does it need a big budget?", a: "No. The most effective SME transformations we have shipped started with one focused app or system for one painful workflow. Sequencing beats spending." },
    ],
    body: [
      { type: "p", content: "Digital transformation is a heavy phrase for a simple idea: the parts of your business that live on paper, in memory, or in WhatsApp forwards should live in software you control. For a Kolkata SME, done right, it means fewer leaks, faster answers, and customers who feel the difference." },
      { type: "h2", content: "What it looks like in real businesses" },
      { type: "p", content: "We have shipped this for real operations in West Bengal: a dealership group running its expenses across seven branches on software with audit-grade logs, and boutiques running billing, customer standing, and payment tracking from a phone. Neither project started with a grand strategy. Both started with one painful workflow." },
      { type: "h2", content: "The 90-day sequence that works" },
      { type: "h3", content: "Days 1 to 30: follow the money" },
      { type: "p", content: "Put billing and payment tracking on software first. This is where leakage lives: unrecorded discounts, forgotten dues, cash that moves without a trail. When every bill and payment is recorded and staff cannot silently edit history, owners usually discover money they did not know they were losing." },
      { type: "h3", content: "Days 31 to 60: know your customers" },
      { type: "p", content: "Move customer records out of notebooks: who bought what, who owes what, who has not returned in months. The moment a returning customer's phone number pulls up their full history, your staff sells better and your follow-ups stop depending on memory." },
      { type: "h3", content: "Days 61 to 90: reports and rhythm" },
      { type: "p", content: "Now the data exists, put reports on top: collections by day and month, best-selling items, pending dues ranked. Fifteen minutes with honest numbers replaces the month-end guesswork. This is also when the habit locks in and the system becomes how the business runs." },
      { type: "h2", content: "The mistakes that sink SME transformations" },
      { type: "ul", content: ["Buying software before fixing the process it automates", "Trying to change everything at once instead of one workflow at a time", "Choosing tools staff find harder than paper, so they quietly go back to paper", "Ignoring security, then handling customer data and payments on it anyway", "No owner-level reports, so the system runs but nobody steers"] },
      { type: "h2", content: "Why security belongs at the foundation" },
      { type: "p", content: "The moment your operations move onto software, that software holds your customers, your money trail, and your reputation. We build security in from the first line, immutable financial records, role-based access, audit logs, because an SME cannot afford the breach a big company survives. That is the AEGIBIT difference, and it costs less than retrofitting it after a scare." },
      { type: "p", content: "If you run a shop, dealership, clinic, or distribution business in Kolkata and want the first 30 days mapped for your specific operation, tell us how the money moves today and we will give you a straight plan. We are AEGIBIT, a cybersecurity-first software company in Kolkata, and our work is public on this site." },
    ],
  },
];

export const blogPosts: BlogPost[] = [...NEW_POSTS, ...LEGACY_POSTS];

