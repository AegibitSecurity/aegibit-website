/**
 * Facts for /international, the page for businesses outside India.
 *
 * Every statement here was confirmed by the founder on 2027-01-02 or is
 * already published elsewhere on the site. Change a fact here only when
 * the business reality changes. In particular:
 *   - payment: international bank transfer is the only route offered
 *   - experience: published client work is in India; do not imply
 *     delivered projects in other countries until there is one
 *   - presence: one location, Kolkata; no overseas office
 */

export const INTERNATIONAL_FAQ: { q: string; a: string }[] = [
  {
    q: "Does AEGIBIT work with clients outside India?",
    a: "Yes. AEGIBIT Global Consulting is based in Kolkata, India, and accepts project enquiries from businesses in other countries. Work is scoped in writing and delivered remotely.",
  },
  {
    q: "Does AEGIBIT have an office in my country?",
    a: "No. AEGIBIT works from one location, Kolkata in West Bengal, India. Discovery, reviews and handover take place by video call and in writing.",
  },
  {
    q: "Which time zone does AEGIBIT work in?",
    a: "Indian Standard Time, which is UTC plus 5 hours 30 minutes and does not change for daylight saving. Call times are agreed at the start of a project to suit both sides.",
  },
  {
    q: "Which language does AEGIBIT work in?",
    a: "English, for calls, proposals, agreements, documentation and day-to-day updates.",
  },
  {
    q: "How do international clients pay?",
    a: "By international bank transfer to AEGIBIT's bank account in India, against an invoice. The invoice currency, the payment schedule and the treatment of bank charges are stated in the proposal before work starts.",
  },
  {
    q: "Which law governs the agreement?",
    a: "The website terms are governed by the laws of India. Each paid engagement has its own written agreement, which states the governing law, ownership of the work, confidentiality and support.",
  },
  {
    q: "What work can I review before deciding?",
    a: "The published project summary for Nibir Motors, a dealership business in West Bengal, India, and AEGIBIT's own products, PayMint and Cortex, which are public on this site. Ask about experience relevant to your market and you will get a plain answer.",
  },
  {
    q: "What about data protection law in my country?",
    a: "Tell us at the start which privacy law applies to your data, for example the GDPR. The requirements are then written into the scope and the agreement. AEGIBIT does not claim a certification it does not hold.",
  },
];

/** What 14:00 in Kolkata is elsewhere. Fixed offsets; seasonal ones show both. */
export const TIME_EXAMPLES: { place: string; time: string }[] = [
  { place: "Kolkata (IST, UTC+5:30)", time: "14:00" },
  { place: "UTC", time: "08:30" },
  { place: "Dubai", time: "12:30" },
  { place: "Singapore", time: "16:30" },
  { place: "London", time: "08:30 in winter, 09:30 in summer" },
  { place: "New York", time: "03:30 in winter, 04:30 in summer" },
  { place: "Sydney", time: "18:30 in winter, 19:30 in summer" },
];

export const DELIVERY_STEPS: { title: string; body: string }[] = [
  { title: "Enquiry", body: "You describe the workflow, the people involved, the systems you use today and your target date, through the contact form or by email." },
  { title: "Discovery call", body: "A video call to map the current process and its exceptions. We tell you whether one of our products fits or whether a custom project is justified." },
  { title: "Written proposal", body: "Scope, exclusions, milestones, price, invoice currency and payment schedule in writing. A fixed price or date is only given against a defined scope." },
  { title: "Agreement", body: "A written agreement covering ownership, confidentiality, acceptance, changes, support and governing law, signed before work starts." },
  { title: "Build in milestones", body: "A prototype you can review first, then working builds at agreed milestones, with written progress updates between calls." },
  { title: "Handover", body: "Access, documentation and operating responsibilities are handed over as the agreement specifies." },
];
