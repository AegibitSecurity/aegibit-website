import Link from "next/link";
import { CompanyPage } from "@/components/shared/CompanyPage";
import { SERVICES } from "@/content/services";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbSchema, graph, itemListSchema, webPageSchema } from "@/lib/structured-data";
const SERVICES_LD = graph(
  webPageSchema({ type: "CollectionPage", name: "Software development services", description: "Scoped software delivery for business operations from AEGIBIT Global Consulting.", path: "/services" }),
  itemListSchema("AEGIBIT services", [...SERVICES.map(s => ({ name: s.title, path: `/services/${s.slug}` })), { name: "Website development in Kolkata", path: "/website-development-company-kolkata" }]),
  breadcrumbSchema([{ name: "Services", path: "/services" }]),
);
export const metadata = buildMetadata({ title: "Software development services", description: "Scope a custom business application or dealership workflow with AEGIBIT Global Consulting in Kolkata.", path: "/services" });
export default function Page() { return <CompanyPage eyebrow="Services" title="Build the workflow your team needs." intro="Scoped software delivery for business operations, supported by AEGIBIT's product experience."><JsonLd data={SERVICES_LD} /><section><h2>Choose your starting point</h2><div className="grid md:grid-cols-2 gap-6">{SERVICES.map(s => <Link key={s.slug} href={`/services/${s.slug}`} className="border border-white/15 rounded-xl p-7 hover:border-orange-400"><h3 className="text-xl mb-3">{s.title}</h3><p>{s.intro}</p><span className="text-orange-400 block mt-5">Explore the service →</span></Link>)}</div></section><section><h2>Website projects</h2><p>For a company website, start with the pages, content, enquiries and integrations your buyers need.</p><Link href="/website-development-company-kolkata" className="inline-block mt-4 text-orange-400 underline">Website development in Kolkata →</Link></section></CompanyPage>; }
