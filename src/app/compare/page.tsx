import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { COMPARISONS } from "@/content/comparisons";
import { cortexAlternatives } from "@/content/cortex-alternatives";
import { buildBreadcrumbJsonLd, buildMetadata } from "@/lib/seo";

/**
 * /compare, the hub for every comparison page. The breadcrumb schema on
 * /compare/[slug] already pointed here while the URL returned 404, and the
 * comparison pages had almost no internal links.
 */

export const metadata = buildMetadata({
  title: "Compare AEGIBIT Products",
  description:
    "Side-by-side comparisons of AEGIBIT Cortex and PayMint with Tally, Zoho, HubSpot, Salesforce, Keka, greytHR and others, including where each alternative is the better choice.",
  path: "/compare",
});

const GROUPS = [
  {
    title: "Cortex and business software",
    links: COMPARISONS.filter((c) => c.product === "AEGIBIT Cortex").map((c) => ({
      href: `/compare/${c.slug}`,
      label: `AEGIBIT Cortex vs ${c.competitorName}`,
    })),
  },
  {
    title: "Cortex and HR software",
    links: cortexAlternatives.map((a) => ({
      href: `/products/cortex/vs/${a.slug}`,
      label: `AEGIBIT Cortex vs ${a.name}`,
    })),
  },
  {
    title: "PayMint and accounting software",
    links: COMPARISONS.filter((c) => !c.product).map((c) => ({
      href: `/compare/${c.slug}`,
      label: `PayMint vs ${c.competitorName}`,
    })),
  },
];

export default function CompareIndexPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "Compare", href: "/compare" },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      <Navbar />
      <main id="main-content" style={{ background: "#000" }}>
        <section className="max-w-5xl mx-auto px-6 lg:px-12 pt-32 pb-24">
          <h1
            className="font-light leading-[1.05] tracking-tight mb-6"
            style={{ fontSize: "clamp(2.25rem, 5vw, 3.75rem)", color: "#fff" }}
          >
            Compare before you choose.
          </h1>
          <p className="text-lg leading-relaxed max-w-2xl mb-16" style={{ color: "#A1A1AA" }}>
            Each page says where our product fits and where the alternative is the better choice. Vendors change
            features and prices, so confirm current details with them before you decide.
          </p>
          <div className="space-y-14">
            {GROUPS.map((g) => (
              <div key={g.title}>
                <h2 className="text-xl font-medium mb-5" style={{ color: "#fff" }}>{g.title}</h2>
                <ul className="grid sm:grid-cols-2 gap-3">
                  {g.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="flex items-center justify-between gap-4 rounded-xl p-5 text-sm"
                        style={{ background: "#0D0D0D", border: "1px solid rgba(255,255,255,0.07)", color: "#E4E4E7" }}
                      >
                        {l.label}
                        <ArrowRight size={16} className="flex-shrink-0" style={{ color: "#F97316" }} />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
