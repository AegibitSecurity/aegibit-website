/**
 * Pricing FAQs. Shared by the pricing page (visible accordion) and its
 * server layout (FAQPage structured data) so the two can never drift.
 */
export const PRICING_FAQ: { q: string; a: string }[] = [
  {
    q: "How does per-employee pricing work for RightForce?",
    a: "Count your employees and multiply by the plan rate. A 40-person business on Growth pays 40 × ₹59 = ₹2,360 a month. Each plan has a small monthly minimum so very small teams pay a flat amount: ₹499 on Essential, ₹1,499 on Growth, ₹4,999 on Business. Add or remove employees anytime; billing adjusts.",
  },
  {
    q: "What does the Business cap mean?",
    a: "On the Business plan your bill never exceeds ₹11,999 a month, no matter how many employees or branches you add. A 200-person company pays the same as a 500-person company. No other Indian HRMS we know of caps the bill.",
  },
  {
    q: "Is GPS attendance really included on every plan?",
    a: "Yes. Selfie plus GPS geofenced attendance is part of Essential, our smallest plan. Most Indian HR software sells GPS tracking as a paid add-on of ₹25 to ₹36 per employee per month on top of the base price.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes, 30 days on every RightForce plan, no credit card. PayMint has its own 14-day pilot. For prOS.io we set up a live demo with your own member data.",
  },
  {
    q: "Is GST extra?",
    a: "Yes. All prices exclude 18% GST. You receive a proper tax invoice with full GSTIN details for input credit.",
  },
  {
    q: "What do I get for paying annually?",
    a: "Two months free (pay for 10, get 12) and the one-time setup fee is waived. The discount applies to every product on this page.",
  },
  {
    q: "What are the one-time setup fees for?",
    a: "Tenant provisioning, employee or member data import, role configuration and training until go-live. Essential has no setup fee at all: you onboard yourself with our guided flow.",
  },
  {
    q: "How does PayMint per-branch pricing work?",
    a: "Count your active branches, multiply by ₹999. Unlimited users at every branch at no extra cost. Add or remove branches anytime; billing pro-rates automatically.",
  },
  {
    q: "What if I want to cancel?",
    a: "Cancel anytime by email, no lock-in on monthly plans. Your data is always exportable, and we keep your account in read-only mode for 30 days after cancellation in case you change your mind.",
  },
];
