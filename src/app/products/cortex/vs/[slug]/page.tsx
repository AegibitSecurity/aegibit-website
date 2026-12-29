import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { cortexAlternatives, findCortexAlternative } from "@/content/cortex-alternatives";
import { SITE_URL } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Props { params: Promise<{ slug: string }> }

const CORTEX_URL = "https://cortex.aegibit.com";
const ENQUIRY_URL = "/contact?topic=cortex";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const alt = findCortexAlternative(slug);
  if (!alt) return { title: "Not Found" };
  const url = `${SITE_URL}/products/cortex/vs/${alt.slug}`;
  return {
    title: alt.title,
    description: alt.metaDescription,
    keywords: alt.targetKeywords,
    alternates: { canonical: `/products/cortex/vs/${alt.slug}` },
    openGraph: {
      title: alt.title,
      description: alt.metaDescription,
      type: "article",
      url,
      siteName: "AEGIBIT",
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: alt.title,
      description: alt.metaDescription,
    },
    // Near-duplicate template pages (same checklist, vendor name swapped).
    // Kept for visitors and internal links, withheld from the index until
    // each page carries its own verified comparison content.
    robots: { index: false, follow: true },
  };
}

export function generateStaticParams() {
  return cortexAlternatives.map((a) => ({ slug: a.slug }));
}

export default async function CortexVsPage({ params }: Props) {
  const { slug } = await params;
  const alt = findCortexAlternative(slug);
  if (!alt) notFound();

  const pageUrl = `${SITE_URL}/products/cortex/vs/${alt.slug}`;

  // Split into a @graph so Google/AI parse each entity: a SoftwareApplication
  // card for Cortex, an FAQ accordion, and the breadcrumb trail.
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#app`,
        name: "AEGIBIT Cortex",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web, Android",
        url: CORTEX_URL,
        description: alt.metaDescription,
        brand: { "@type": "Organization", name: "AEGIBIT Global Consulting", url: SITE_URL },

      },
      {
        "@type": "FAQPage",
        mainEntity: alt.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "AEGIBIT", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Cortex", item: `${SITE_URL}/products/cortex` },
          { "@type": "ListItem", position: 3, name: `vs ${alt.name}`, item: pageUrl },
        ],
      },
    ],
  };

  const related = cortexAlternatives.filter((a) => a.slug !== slug);

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main-content" className="pt-32 pb-16 px-6 lg:px-10 max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <span className="mono-label text-[#F97316] block mb-4">Cortex alternative to {alt.name}</span>
          <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-5">{alt.title}</h1>
          <p className="text-[#A1A1AA] text-lg leading-relaxed max-w-2xl">{alt.intro}</p>
        </div>

        <section aria-labelledby="workflow-review" className="mb-16">
          <h2 id="workflow-review" className="text-2xl font-semibold text-white mb-4">What to verify with both providers</h2>
          <p className="text-[#A1A1AA] leading-relaxed mb-6">
            Use this checklist when evaluating Cortex and {alt.name}. It does not score either
            provider or imply that a feature is absent from their current plans. Ask each team
            to demonstrate your requirements and document the agreed scope.
          </p>
          <dl className="divide-y divide-white/10 rounded-lg border border-white/10">
            {alt.features.map((f) => (
              <div key={f.feature} className="grid gap-2 p-5 sm:grid-cols-[1fr_2fr] sm:gap-6">
                <dt className="font-medium text-white">{f.feature}</dt>
                <dd className="text-sm text-[#A1A1AA] leading-relaxed">{f.review}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm text-[#A1A1AA]">
            Explore <Link href="/products/cortex" className="text-[#F97316] underline underline-offset-4">Cortex</Link>
            {" "}and our <Link href="/case-studies/nibir-motors" className="text-[#F97316] underline underline-offset-4">Nibir Motors project work</Link>
            {" "}before discussing your requirements.
          </p>
        </section>

        {/* FAQ */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white tracking-tight mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {alt.faqs.map((faq, i) => (
              <div key={i} className="border-b border-[rgba(255,255,255,0.06)] pb-6">
                <h3 className="text-white font-semibold mb-2 text-sm">{faq.q}</h3>
                <p className="text-[#A1A1AA] text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="p-8 rounded-sm border border-[rgba(249,115,22,0.2)] bg-[#111111] mb-14 text-center">
          <h2 className="text-2xl font-bold text-white mb-3 tracking-tight">Review Cortex against your workflow</h2>
          <p className="text-[#A1A1AA] mb-6 text-sm">Discuss the modules, deployment, onboarding and support your team needs. Request a written scope and quote.</p>
          <Link href={ENQUIRY_URL} className="inline-flex items-center gap-2 bg-[#F97316] hover:bg-[#EA580C] text-black font-semibold px-7 py-3 rounded-md text-sm transition-colors">
            Discuss your requirements <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Related comparisons */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-5">More Cortex comparisons</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {related.map((a) => (
              <Link key={a.slug} href={`/products/cortex/vs/${a.slug}`} className="p-3 rounded-sm border border-[rgba(255,255,255,0.06)] text-[#A1A1AA] hover:text-[#A1A1AA] hover:border-[rgba(255,255,255,0.1)] text-xs transition-all">
                vs {a.name}
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
