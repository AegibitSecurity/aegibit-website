# Content engine

How articles get onto aegibit.com. This replaces the old daily job that
generated templated city and industry pages; that job and its scripts were
removed on 2027-01-02 because the pages repeated claims the company cannot
evidence.

## Purpose

Bring qualified visitors from search engines and AI assistants, in India
and abroad, to pages that answer a real buying question and lead to an
enquiry. One useful article is worth more than fifty templated pages, and
a templated page with a false claim costs trust.

## How it works

1. **Backlog.** `automation/content/editorial-backlog.json` is the only
   list of topics. Each entry names its audience, the searches it should
   answer and the site page it supports.
2. **Draft.** One article at a time is written as a file in
   `src/content/posts/` and added to `NEW_POSTS` in
   `src/content/blog-posts.ts`. Drafting happens in a working session,
   never by an unattended job.
3. **Gate.** `src/lib/content-quality.ts` checks every article in CI. A
   draft that breaks a rule fails the Test check.
4. **Approval.** The draft reaches the site only through a pull request
   that the founder reads and merges. Nothing is published automatically.
5. **Discovery.** Published articles appear in the sitemap, in
   `/llms.txt` and in the blog's structured data as soon as they are
   deployed. Aira's knowledge base picks them up in its next refresh
   pull request.
6. **Measurement.** The Channels page in the dashboard
   (`/dashboard/acquisition`) lists "Articles and guides": visitors who
   arrived on each article and the enquiries they sent.

## Rules every article must meet

Enforced by the gate:

- No long dashes.
- No promises, certification claims, superlatives or client counts.
- No statistic without a named source, and no unnamed "a major bank"
  style incidents.
- No phone number. No mention of retired products.
- At least 700 words, three sections, three questions with answers and
  two links to indexable pages on this site.
- A stated reading time that matches the text.

Checked by the person reviewing, because software cannot judge them:

- Every statement about AEGIBIT is true today and could be shown to a
  client.
- The article answers the question in its title without padding.
- Advice on law or tax is general and says so.
- It says something a reader could act on, and is not a rewording of
  another page on the site.

## What needs the founder

Entries marked `needs-facts` in the backlog cannot be written until the
facts listed in their `needs` field are supplied. They are never filled
in with guesses.

## Measurable outcome

Review monthly in the dashboard: visitors arriving on articles and
guides, enquiries attributed to them, and the countries they came from.
An article that brings no visitors after three months is rewritten or
merged into a stronger one, not left to accumulate.

## Cadence

One article a week is the target. Quality rules do not relax to meet it.
