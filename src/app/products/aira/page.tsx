import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { AiraLanding } from "@/components/sections/aira/AiraLanding";
import { DownloadStats } from "@/components/shared/DownloadStats";
import { JsonLd } from "@/components/shared/JsonLd";
import { breadcrumbSchema, graph, softwareSchema } from "@/lib/structured-data";

const AIRA_LD = graph(
  softwareSchema({ name: "Aira", description: "Voice-controlled assistant for Windows desktops from AEGIBIT.", path: "/products/aira", category: "UtilitiesApplication", operatingSystem: "Windows" }),
  breadcrumbSchema([{ name: "Aira", path: "/products/aira" }]),
);

export const metadata: Metadata = {
  title: "Aira, Voice control for your desktop",
  description: "Explore Aira, AEGIBIT’s voice-controlled Windows assistant. Review supported actions, download details and current release information.",
  keywords: [
    "Aira",
    "AEGIBIT Aira",
    "voice control Windows",
    "desktop voice assistant",
    "Hindi voice assistant",
    "Bengali voice assistant",
    "Indian voice software",
    "voice biometric authentication",
    "local-first voice software",
    "AEGIBIT product",
  ],
  alternates: { canonical: "/products/aira" },
  openGraph: {
    title: "Aira, Voice control for your desktop",
    description:
      "AEGIBIT's voice-controlled desktop assistant. Free download for Windows. Wake by voice, opens apps, drafts messages, schedules reminders, acts. Hindi · Bengali · English · 4 more.",
    type: "website",
    url: "https://www.aegibit.com/products/aira",
    siteName: "AEGIBIT",
    images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aira, Voice control for your desktop",
    description:
      "Voice-controlled desktop assistant by AEGIBIT. Hindi · Bengali · English. Voice biometric. Local-first. Built in India.",
  },
  robots: { index: true, follow: true },
};

export const revalidate = 3600; // refresh the GitHub download count

export default async function AiraPage() {
  return (
    <>
      <Navbar />
      <JsonLd data={AIRA_LD} />
      <main id="main-content">
        <AiraLanding />
        {/* Exact lifetime download count, counted by GitHub Releases */}
        <div style={{ background: "#000" }}>
          <DownloadStats app="aira" />
        </div>
      </main>
      <Footer />
    </>
  );
}
