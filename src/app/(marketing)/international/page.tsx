import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { CompanyPage } from "@/components/shared/CompanyPage";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbSchema, faqSchema, graph, webPageSchema } from "@/lib/structured-data";
import { DELIVERY_STEPS, INTERNATIONAL_FAQ, TIME_EXAMPLES } from "@/content/international";

const TITLE = "Software Development Company in India for International Clients";
const DESCRIPTION =
  "How AEGIBIT Global Consulting in Kolkata works with businesses outside India: remote delivery, time zone, written agreements and payment by bank transfer.";

const { "@context": _context, ...FAQ_NODE } = faqSchema(INTERNATIONAL_FAQ);
void _context;

const INTERNATIONAL_LD = graph(
  webPageSchema({ name: TITLE, description: DESCRIPTION, path: "/international" }),
  breadcrumbSchema([{ name: "International clients", path: "/international" }]),
  FAQ_NODE,
);

export const metadata = buildMetadata({ title: TITLE, description: DESCRIPTION, path: "/international" });

const linkClass = "text-orange-400 underline";

export default function Page() {
  return (
    <CompanyPage
      eyebrow="International clients"
      title="Work with AEGIBIT from outside India."
      intro="AEGIBIT Global Consulting is a software company in Kolkata, India. We build business applications, websites and our own products, and we accept project enquiries from businesses in other countries. This page states plainly how that works."
    >
      <JsonLd data={INTERNATIONAL_LD} />

      <section>
        <h2>The short version</h2>
        <ul className="space-y-3 text-zinc-300 list-disc pl-5">
          <li>One location: Kolkata, West Bengal, India. No overseas office. Delivery is remote.</li>
          <li>Working language: English.</li>
          <li>Time zone: Indian Standard Time, UTC+5:30, with no daylight saving change.</li>
          <li>Every engagement has a written proposal and a written agreement before work starts.</li>
          <li>Payment is by international bank transfer to our bank account in India, against an invoice.</li>
          <li>Registered with the Government of India as an MSME (Udyam).</li>
        </ul>
      </section>

      <section>
        <h2>What we build</h2>
        <p>
          Custom business software for workflows such as approvals, records and reporting; company websites; and our own
          products, including PayMint for branch expense management and Cortex for business operations. If one of our
          products already fits the way you work, we will say so before proposing a custom build.
        </p>
        <div className="flex flex-wrap gap-6 mt-6">
          <Link className={linkClass} href="/services">Services</Link>
          <Link className={linkClass} href="/services/custom-business-software">Custom business software</Link>
          <Link className={linkClass} href="/products/paymint">PayMint</Link>
          <Link className={linkClass} href="/pricing">Pricing</Link>
        </div>
      </section>

      <section>
        <h2>How remote delivery works</h2>
        <ol className="space-y-5">
          {DELIVERY_STEPS.map((step, i) => (
            <li key={step.title} className="border-l border-white/15 pl-5">
              <h3 className="text-white font-medium mb-1">{i + 1}. {step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>Time zone and calls</h2>
        <p>
          India has one time zone and does not change its clocks. Businesses in Europe, the Gulf, Southeast Asia and
          Australia share part of the working day with Kolkata. For the Americas the overlap is short, so we agree one
          fixed call slot at the start of the project and rely on written updates between calls.
        </p>
        <div className="overflow-x-auto mt-6">
          <table className="w-full text-left text-sm border-collapse">
            <caption className="text-left text-zinc-400 mb-3">When it is 14:00 in Kolkata</caption>
            <thead>
              <tr className="border-b border-white/15 text-zinc-400">
                <th scope="col" className="py-2 pr-6 font-medium">Place</th>
                <th scope="col" className="py-2 font-medium">Local time</th>
              </tr>
            </thead>
            <tbody>
              {TIME_EXAMPLES.map((row) => (
                <tr key={row.place} className="border-b border-white/5">
                  <th scope="row" className="py-2 pr-6 font-normal text-zinc-200">{row.place}</th>
                  <td className="py-2 text-zinc-300">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Agreements, ownership and law</h2>
        <p>
          Our website <Link className={linkClass} href="/terms">terms</Link> are governed by the laws of India. Each paid
          engagement has its own written agreement. It states who owns the work, how confidential information is
          handled, how a milestone is accepted, how changes are priced, what support is included and which law governs
          the agreement. Read it as carefully as you would any local supplier&apos;s contract, and ask your own adviser
          about anything specific to your country.
        </p>
      </section>

      <section>
        <h2>Payment</h2>
        <p>
          International clients pay by bank transfer to our bank account in India, against an invoice. The proposal
          states the invoice currency, the payment schedule and how bank and conversion charges are treated, so the
          amount is clear before you commit. We are not tax advisers; please ask your accountant how the invoice is
          treated in your country.
        </p>
      </section>

      <section>
        <h2>Data and privacy</h2>
        <p>
          If your project involves personal data covered by your own country&apos;s privacy law, tell us at the start so
          the requirements become part of the scope and the agreement. Our own practices are described on the{" "}
          <Link className={linkClass} href="/security">trust and security</Link> and{" "}
          <Link className={linkClass} href="/privacy">privacy</Link> pages. We do not claim certifications we do not hold.
        </p>
      </section>

      <section>
        <h2>What you can check before deciding</h2>
        <p>
          Our published project summary is for Nibir Motors, a dealership business in West Bengal, India, and our
          products are public on this site. Ask us about experience relevant to your market and we will answer plainly.
          If you are comparing several companies, our checklist for hiring a development company in India applies to us
          as much as to anyone.
        </p>
        <div className="flex flex-wrap gap-6 mt-6">
          <Link className={linkClass} href="/case-studies/nibir-motors">Nibir Motors project summary</Link>
          <Link className={linkClass} href="/work">Our work</Link>
          <Link className={linkClass} href="/blog/hiring-software-development-company-india-checklist">Buyer&apos;s checklist</Link>
        </div>
      </section>

      <section>
        <h2>Questions from international clients</h2>
        <dl className="space-y-6">
          {INTERNATIONAL_FAQ.map((f) => (
            <div key={f.q} className="border-b border-white/10 pb-5">
              <dt className="text-white font-medium mb-2">{f.q}</dt>
              <dd className="text-zinc-300 leading-relaxed">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </CompanyPage>
  );
}
