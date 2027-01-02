import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { blogPosts } from "@/content/blog-posts";
import { SITE_URL } from "@/lib/seo";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JsonLd } from "@/components/shared/JsonLd";
import { ORG_ID, breadcrumbSchema, graph } from "@/lib/structured-data";

const BLOG_LD = graph(
  {
    "@type": "Blog",
    "@id": `${SITE_URL}/blog#blog`,
    url: `${SITE_URL}/blog`,
    name: "AEGIBIT Blog",
    description: "Articles on business software, security and AI workflows from AEGIBIT Global Consulting.",
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
    blogPost: blogPosts.map((p) => ({ "@type": "BlogPosting", headline: p.title, url: `${SITE_URL}/blog/${p.slug}`, datePublished: p.date })),
  },
  breadcrumbSchema([{ name: "Blog", path: "/blog" }]),
);

export const metadata: Metadata = {
  title: "Blog",
  description: "Read AEGIBIT articles on business software, security and AI workflows, with practical explanations for teams evaluating technology projects.",
  alternates: { canonical: `${SITE_URL}/blog` },
  openGraph: {
    title: "AEGIBIT Blog",
    description: "Practical articles on business software, buying decisions and security from AEGIBIT Global Consulting.",
    url: `${SITE_URL}/blog`,
    type: "website",
    images: [{ url: `${SITE_URL}/opengraph-image`, width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AEGIBIT Blog",
    description: "Practical articles on business software, buying decisions and security from AEGIBIT Global Consulting.",
    images: [`${SITE_URL}/opengraph-image`],
  },
};

export default function BlogPage() {
  return (
    <>
      <Navbar />
      <JsonLd data={BLOG_LD} />
      <main id="main-content" className="bg-[#000] min-h-screen">
        <section className="pt-40 pb-16 px-6 max-w-4xl mx-auto">
          <span className="mono-label text-[#F97316] block mb-6">Blog</span>
          <h1 className="text-[clamp(2rem,4vw,3.5rem)] font-bold text-white tracking-tight mb-12">
            Practical guides for business software decisions.
          </h1>

          <div className="divide-y divide-[rgba(255,255,255,0.06)]">
            {blogPosts.map((post) => (
              <Link key={post.slug} href={`/blog/${post.slug}`}
                className="flex items-start justify-between gap-6 py-8 group hover:bg-[rgba(249,115,22,0.02)] -mx-6 px-6 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    {post.tags.slice(0,1).map(t => (
                      <span key={t} className="mono-label text-[#F97316]">{t}</span>
                    ))}
                    <span className="mono-label text-[#A1A1AA]">
                      {new Date(post.date).toLocaleDateString("en-IN",{year:"numeric",month:"short",day:"numeric"})}
                    </span>
                    <span className="mono-label text-[#A1A1AA]">{post.readingTime}m read</span>
                  </div>
                  <h2 className="text-[#A1A1AA] group-hover:text-white font-medium text-base transition-colors leading-snug">
                    {post.title}
                  </h2>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#A1A1AA] group-hover:text-[#F97316] flex-shrink-0 mt-1 transition-colors"/>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
