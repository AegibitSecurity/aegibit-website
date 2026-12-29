import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/shared/JsonLd";
import { PRICING_FAQ } from "@/content/pricing-faq";
import { breadcrumbSchema, faqSchema, graph } from "@/lib/structured-data";

// FAQPage restates the accordion that is visible on the page.
const { "@context": _ctx, ...PRICING_FAQ_NODE } = faqSchema(PRICING_FAQ);
void _ctx;
const PRICING_LD = graph(PRICING_FAQ_NODE, breadcrumbSchema([{ name: "Pricing", path: "/pricing" }]));

/**
 * Metadata layout for the pricing page. The page itself is a client
 * component and cannot export metadata, so this server layout supplies
 * a unique title and description (the page previously inherited the
 * homepage's, which the SEO audit flagged as a duplicate title).
 */
export const metadata: Metadata = buildMetadata({
  title: "Pricing: RightForce HRMS, prOS.io Gym OS and PayMint",
  description:
    "RightForce HRMS from Rs 35 per employee per month with GPS attendance included, prOS.io gym software from Rs 699, PayMint expense vouchers at Rs 999 per branch. 30-day free trial.",
  path: "/pricing",
  keywords: [
    "AEGIBIT pricing",
    "RightForce HRMS price per employee",
    "HR software pricing India",
    "gym management software price India",
    "PayMint price",
    "attendance app pricing",
  ],
});

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={PRICING_LD} />
      {children}
    </>
  );
}
