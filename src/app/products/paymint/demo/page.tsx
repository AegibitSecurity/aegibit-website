import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { PayMintDemoForm } from "@/components/sections/paymint/PayMintDemoForm";

export const metadata: Metadata = {
  title: "Request a PayMint Expense Workflow Demo",
  description: "Request a PayMint demo for branch expenses, approvals, vouchers and accounting exports. Share your dealership or business workflow with AEGIBIT.",
  alternates: { canonical: "/products/paymint/demo" },
  openGraph: {
    title: "Book a PayMint Demo, AEGIBIT",
    description:
      "20-minute live demo. Multi-branch expense automation for dealerships and SMEs.",
    type: "website",
    url: "https://www.aegibit.com/products/paymint/demo",
    siteName: "AEGIBIT",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  robots: { index: true, follow: true },
};

export default function PayMintDemoPage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <PayMintDemoForm />
      </main>
      <Footer />
    </>
  );
}
