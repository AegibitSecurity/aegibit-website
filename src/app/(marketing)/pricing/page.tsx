"use client";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Check, Calendar, Sparkles, ArrowRight } from "lucide-react";
import { TrackedLink } from "@/components/shared/TrackedLink";
import { motion } from "framer-motion";

/**
 * Company pricing page: RightForce HRMS (per-employee), prOS.io gym OS,
 * and PayMint (per-branch). Prices mirror the founder-approved price card
 * (AEGIBIT Company Database, PriceCard tab); change them there first.
 */

type Plan = {
  id: string;
  name: string;
  price: string;
  suffix: string;
  sub?: string;
  desc: string;
  features: string[];
  cta: string;
  href: string;
  highlight?: boolean;
  badge?: string;
};

const RIGHTFORCE_PLANS: Plan[] = [
  {
    id: "rf_essential",
    name: "Essential",
    price: "₹35",
    suffix: "/ employee / month",
    sub: "Minimum ₹499/month. No setup fee.",
    desc: "Attendance, leave and payroll for small teams. A 10-person business pays just ₹499 a month.",
    features: [
      "Selfie + GPS attendance included",
      "Leave management",
      "Payroll with payslips",
      "HR letters (appointment, experience, more)",
      "Attendance regularization",
      "RightForce app on Google Play",
      "Free self-guided onboarding",
      "Email support",
    ],
    cta: "Start Free Trial",
    href: "/contact",
  },
  {
    id: "rf_growth",
    name: "Growth",
    price: "₹59",
    suffix: "/ employee / month",
    sub: "Minimum ₹1,499/month. Setup ₹4,999, waived on annual plans.",
    desc: "For growing businesses that need approvals, stores and audit trails across up to 3 branches.",
    features: [
      "Everything in Essential",
      "Approval hierarchy and escalation",
      "Requisitions and stores",
      "Attendance audit register",
      "Nightly approvals digest",
      "WhatsApp alerts (at cost)",
      "Up to 3 branches",
      "Priority support",
    ],
    cta: "Book a Demo",
    href: "/contact",
    highlight: true,
    badge: "MOST POPULAR",
  },
  {
    id: "rf_business",
    name: "Business",
    price: "₹79",
    suffix: "/ employee / month",
    sub: "Minimum ₹4,999/month, capped at ₹11,999/month. Setup ₹9,999, waived on annual plans.",
    desc: "The full operations suite. However large your team grows, the bill never crosses ₹11,999 a month.",
    features: [
      "Everything in Growth",
      "Delivery and receipt control",
      "Cash ledger",
      "GST billing and invoicing",
      "Customer database",
      "Executive dashboard",
      "Branch scope control",
      "Unlimited branches and employees",
    ],
    cta: "Talk to Sales",
    href: "/contact",
    badge: "BILL CAPPED",
  },
  {
    id: "rf_selfhosted",
    name: "Self-hosted",
    price: "Custom",
    suffix: "licence + AMC",
    desc: "The Business feature set running on your own infrastructure, with licensed activation and an annual maintenance contract.",
    features: [
      "Business features on your servers",
      "Licence token activation",
      "AMC and SLA",
      "Custom integrations, scoped separately",
    ],
    cta: "Talk to Sales",
    href: "/contact",
  },
];

const GYM_PLANS: Plan[] = [
  {
    id: "gym_core",
    name: "Gym Core",
    price: "₹699",
    suffix: "/ month",
    sub: "Unlimited members, 1 location. Setup ₹2,999, waived on annual plans.",
    desc: "Run the whole gym from one screen: members, renewals, payments and staff.",
    features: [
      "Member database, unlimited members",
      "Plans and renewals",
      "Payment records",
      "Staff attendance",
      "Web portal",
      "Live member list",
    ],
    cta: "Book a Demo",
    href: "/contact",
  },
  {
    id: "gym_face",
    name: "Gym Face",
    price: "₹1,499",
    suffix: "/ month",
    sub: "Unlimited members, 1 location. Setup ₹2,999, waived on annual plans.",
    desc: "The face-recognition door. Expired memberships never walk in, renewals never slip past you.",
    features: [
      "Everything in Gym Core",
      "Face-recognition door kiosk",
      "Strict renewal gate at the door",
      "Live renewal alerts",
      "Check-out only when the member confirms",
      "WhatsApp renewal reminders from your own number",
      "Kiosk runs on your own tablet",
    ],
    cta: "Book a Demo",
    href: "/contact",
    highlight: true,
    badge: "FACE RECOGNITION",
  },
];

const PAYMINT_PLANS: Plan[] = [
  {
    id: "pm_pilot",
    name: "Pilot",
    price: "₹0",
    suffix: "for 14 days",
    desc: "Run PayMint live across one branch. No card required.",
    features: [
      "1 branch, up to 100 vouchers",
      "Real-time multi-device sync",
      "Branch-coded voucher numbers",
      "Tally-ready CSV export",
      "Audit log (full retention)",
      "Email support",
    ],
    cta: "Start Free Pilot",
    href: "/products/paymint/demo",
  },
  {
    id: "pm_branch",
    name: "Branch",
    price: "₹999",
    suffix: "/ branch / month",
    desc: "For multi-branch dealerships and SMEs running 2-24 branches.",
    features: [
      "Unlimited branches (₹999 each)",
      "Unlimited users + roles",
      "Real-time sync across all branches",
      "Role-based approval workflow (5 roles)",
      "Tally + Power BI exports",
      "Audit-grade logging (forever)",
      "Mobile + Android APK + Web app",
      "Priority email + WhatsApp support",
    ],
    cta: "Book a Demo",
    href: "/products/paymint/demo",
    highlight: true,
    badge: "MOST POPULAR",
  },
  {
    id: "pm_enterprise",
    name: "Enterprise",
    price: "Custom",
    suffix: "for 25+ branches",
    desc: "For multi-state dealer groups, channel partners, large SMEs.",
    features: [
      "Everything in Branch tier",
      "Volume pricing (lower per-branch)",
      "Dedicated Customer Success Manager",
      "Custom integrations (DMS, ERP, CRM)",
      "On-premise deployment option",
      "India data residency SLA",
      "99.99% uptime SLA contract",
    ],
    cta: "Talk to Sales",
    href: "/products/paymint/demo",
  },
];

const EXAMPLES = [
  { size: "10 employees", plan: "Essential", price: "₹499 / month" },
  { size: "25 employees", plan: "Essential", price: "₹875 / month" },
  { size: "50 employees", plan: "Growth", price: "₹2,950 / month" },
  { size: "100 employees", plan: "Business", price: "₹7,900 / month" },
  { size: "200+ employees", plan: "Business", price: "₹11,999 / month, capped" },
];

const FAQ = [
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

function PlanCard({ p, idx }: { p: Plan; idx: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      className="relative rounded-2xl p-7 md:p-8 flex flex-col"
      style={{
        background: p.highlight
          ? "linear-gradient(180deg, #1a1004 0%, #0a0a0a 100%)"
          : "#0D0D0D",
        border: p.highlight
          ? "1px solid rgba(249,115,22,0.40)"
          : "1px solid rgba(255,255,255,0.07)",
        boxShadow: p.highlight
          ? "0 0 0 1px rgba(249,115,22,0.15), 0 30px 60px rgba(0,0,0,0.5), 0 0 60px rgba(249,115,22,0.10)"
          : "none",
      }}
    >
      {p.badge && (
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold uppercase whitespace-nowrap"
          style={{
            background: "linear-gradient(135deg, #F97316, #EA6C0A)",
            color: "#fff",
            letterSpacing: "0.15em",
            boxShadow: "0 4px 14px rgba(249,115,22,0.4)",
          }}
        >
          {p.badge}
        </div>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-medium mb-2" style={{ color: "#fff" }}>
          {p.name}
        </h3>
        <p className="text-sm leading-relaxed" style={{ color: "#A1A1AA" }}>
          {p.desc}
        </p>
      </div>

      <div
        className="mb-7 pb-6"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="flex items-baseline gap-2 flex-wrap">
          <span
            className="font-light"
            style={{
              fontSize: 40,
              color: "#fff",
              letterSpacing: "-0.02em",
              lineHeight: 1,
            }}
          >
            {p.price}
          </span>
          <span className="text-sm" style={{ color: "#71717A" }}>
            {p.suffix}
          </span>
        </div>
        {p.sub && (
          <p className="text-xs mt-3 leading-relaxed" style={{ color: "#71717A" }}>
            {p.sub}
          </p>
        )}
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {p.features.map((f) => (
          <li key={f} className="flex items-start gap-3">
            <Check
              size={16}
              className="flex-shrink-0 mt-0.5"
              style={{ color: "#F97316" }}
            />
            <span className="text-sm leading-relaxed" style={{ color: "#CBD5E1" }}>
              {f}
            </span>
          </li>
        ))}
      </ul>

      <TrackedLink
        href={p.href}
        ctaId={`pricing_tier_${p.id}`}
        ctaLabel={p.cta}
        ctaSection="pricing_tiers"
        className="inline-flex items-center justify-center gap-2 w-full px-6 py-4 rounded-xl text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
        style={
          p.highlight
            ? {
                background: "linear-gradient(135deg, #F97316, #EA6C0A)",
                color: "#fff",
                boxShadow:
                  "0 0 0 1px rgba(249,115,22,0.30), 0 10px 30px rgba(249,115,22,0.25)",
              }
            : {
                background: "transparent",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.20)",
              }
        }
      >
        <Calendar size={16} />
        {p.cta}
      </TrackedLink>
    </motion.div>
  );
}

function SectionHeading({
  kicker,
  title,
  blurb,
}: {
  kicker: string;
  title: string;
  blurb: string;
}) {
  return (
    <div className="max-w-3xl mx-auto text-center mb-12">
      <p
        className="text-[11px] uppercase mb-4 font-medium"
        style={{ color: "#F97316", letterSpacing: "0.3em" }}
      >
        {kicker}
      </p>
      <h2
        className="font-light leading-tight mb-4"
        style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "#fff" }}
      >
        {title}
      </h2>
      <p className="text-base leading-relaxed" style={{ color: "#A1A1AA" }}>
        {blurb}
      </p>
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" style={{ background: "#000" }}>
        {/* HERO */}
        <section
          className="relative pt-32 pb-16 px-6 lg:px-12 overflow-hidden"
          style={{ background: "#000" }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 30%, rgba(249,115,22,0.10) 0%, transparent 70%)",
            }}
          />
          <div className="relative z-10 max-w-5xl mx-auto text-center">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{
                background: "rgba(249,115,22,0.10)",
                border: "1px solid rgba(249,115,22,0.30)",
              }}
            >
              <Sparkles size={14} style={{ color: "#F97316" }} />
              <span
                className="text-[11px] uppercase font-medium"
                style={{ color: "#F97316", letterSpacing: "0.2em" }}
              >
                Transparent Pricing
              </span>
            </div>
            <h1
              className="font-light leading-[1.05] tracking-tight mb-6 mx-auto max-w-3xl"
              style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)", color: "#fff" }}
            >
              <span style={{ color: "#EAEAEA" }}>Fair prices for a 10-person shop</span>
              <br />
              <span
                style={{
                  background:
                    "linear-gradient(90deg, #fff 0%, #f97316 50%, #fff 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  paddingBottom: "0.15em",
                  display: "inline-block",
                }}
              >
                or a 500-person company.
              </span>
            </h1>
            <p
              className="text-lg md:text-xl leading-relaxed max-w-2xl mx-auto mb-4"
              style={{ color: "#A1A1AA" }}
            >
              RightForce HRMS from ₹35 per employee. Gym OS from ₹699. PayMint at ₹999
              per branch. 30-day free trial, no credit card.
            </p>
            <p className="text-sm" style={{ color: "#52525B" }}>
              Prices exclude 18% GST · Annual plans get 2 months free and setup fee waived
            </p>
          </div>
        </section>

        {/* RIGHTFORCE */}
        <section className="pb-8 px-6 lg:px-12" style={{ background: "#000" }}>
          <SectionHeading
            kicker="RightForce HRMS · Cortex Business OS"
            title="Pay per employee. GPS attendance included."
            blurb="Most HR software in India charges ₹25 to ₹36 per employee extra for GPS tracking. With RightForce, selfie and GPS geofenced attendance is in the smallest plan."
          />
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
            {RIGHTFORCE_PLANS.map((p, idx) => (
              <PlanCard key={p.id} p={p} idx={idx} />
            ))}
          </div>

          {/* What you'd pay */}
          <div className="max-w-4xl mx-auto mt-10">
            <div
              className="rounded-2xl p-6 md:p-8"
              style={{
                background: "#0D0D0D",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <p
                className="text-[11px] uppercase mb-5 font-medium text-center"
                style={{ color: "#F97316", letterSpacing: "0.25em" }}
              >
                What you would pay
              </p>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
                {EXAMPLES.map((e) => (
                  <div key={e.size}>
                    <div className="text-sm mb-1" style={{ color: "#71717A" }}>
                      {e.size}
                    </div>
                    <div className="text-base font-medium" style={{ color: "#fff" }}>
                      {e.price}
                    </div>
                    <div className="text-xs" style={{ color: "#52525B" }}>
                      {e.plan}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* PROS.IO */}
        <section className="py-16 px-6 lg:px-12" style={{ background: "#000" }}>
          <SectionHeading
            kicker="prOS.io · Gym Operating System"
            title="Gym software with a face-recognition door, built in."
            blurb="Members check in with their face. Expired memberships are stopped at the door, and renewal reminders go out from your own WhatsApp number."
          />
          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-5 md:gap-6">
            {GYM_PLANS.map((p, idx) => (
              <PlanCard key={p.id} p={p} idx={idx} />
            ))}
          </div>
        </section>

        {/* PAYMINT */}
        <section className="py-16 px-6 lg:px-12" style={{ background: "#000" }}>
          <SectionHeading
            kicker="PayMint · Expense Vouchers"
            title="One price. Per branch. No hidden tiers."
            blurb="₹999 per branch per month with unlimited users and every feature. Free 14-day pilot, no credit card required."
          />
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-5 md:gap-6">
            {PAYMINT_PLANS.map((p, idx) => (
              <PlanCard key={p.id} p={p} idx={idx} />
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 md:py-28 px-6 lg:px-12" style={{ background: "#000" }}>
          <div className="max-w-3xl mx-auto">
            <p
              className="text-[11px] uppercase mb-4 font-medium"
              style={{ color: "#F97316", letterSpacing: "0.3em" }}
            >
              Pricing FAQs
            </p>
            <h2
              className="font-light leading-tight mb-12"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)", color: "#fff" }}
            >
              Buyer questions, answered.
            </h2>

            <div className="space-y-3">
              {FAQ.map((f, i) => (
                <details
                  key={i}
                  className="group rounded-xl"
                  style={{
                    background: "#0D0D0D",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <summary
                    className="cursor-pointer list-none p-5 flex items-center justify-between gap-4"
                    style={{ color: "#fff" }}
                  >
                    <span className="text-base font-medium leading-snug">{f.q}</span>
                    <ArrowRight
                      size={18}
                      className="flex-shrink-0 transition-transform group-open:rotate-90"
                      style={{ color: "#F97316" }}
                    />
                  </summary>
                  <div className="px-5 pb-5">
                    <p className="text-sm leading-relaxed" style={{ color: "#A1A1AA" }}>
                      {f.a}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section
          className="py-24 md:py-32 px-6 lg:px-12 relative overflow-hidden"
          style={{ background: "#000" }}
        >
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            style={{
              width: 800,
              height: 600,
              background: "rgba(249,115,22,0.08)",
              filter: "blur(160px)",
              borderRadius: "50%",
            }}
          />
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <h2
              className="font-light leading-[1.1] tracking-tight mb-6"
              style={{ fontSize: "clamp(2rem, 4.5vw, 3rem)", color: "#fff" }}
            >
              Start your free 30-day trial today.
            </h2>
            <p
              className="text-lg max-w-xl mx-auto leading-relaxed mb-10"
              style={{ color: "#A1A1AA" }}
            >
              No credit card. Tell us your team size and we will set up your workspace,
              import your employees and walk your team through the first week.
            </p>
            <TrackedLink
              href="/contact"
              ctaId="pricing_bottom_contact"
              ctaLabel="Talk to Us"
              ctaSection="pricing_bottom_cta"
              className="inline-flex items-center justify-center gap-2 px-8 py-5 rounded-xl text-base font-medium transition-all duration-300 hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #F97316, #EA6C0A)",
                color: "#fff",
                boxShadow:
                  "0 0 0 1px rgba(249,115,22,0.30), 0 10px 30px rgba(249,115,22,0.25)",
              }}
            >
              <Calendar size={18} />
              Talk to Us
            </TrackedLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
