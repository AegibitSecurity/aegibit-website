import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { buildMetadata, buildBreadcrumbJsonLd } from "@/lib/seo";
import {
  Smartphone, ShieldCheck, Fingerprint, EyeOff, ArrowRight,
  Download, Lock, CheckCircle2, ScanSearch,
} from "lucide-react";

/**
 * /products/cortex/install - the Android install page.
 *
 * RightForce is LIVE on Google Play (approved 2026-12-12), so the Play
 * listing is the primary install path. The direct APK channel stays as the
 * verified fallback (enterprise fleets, phones without Play): for that route
 * this page still explains each sideload warning with the exact wording,
 * publishes the release's SHA-256 fingerprint, and states plainly which
 * permissions RightForce never asks for. Honesty bar: every claim here is
 * verifiable - the fingerprint is computed from the actual `cortex-latest`
 * release asset, and the permission list matches the shipped manifest
 * (foreground-service location only, no background location, no
 * contacts/SMS/call-log access).
 *
 * MAINTENANCE: when a new APK is uploaded to the `cortex-latest` release,
 * update APK_SHA256 (+ version/size) below. Compute it with:
 *   certutil -hashfile cortex.apk SHA256
 */

const PAGE_PATH = "/products/cortex/install";
const PLAY_URL = "https://play.google.com/store/apps/details?id=com.aegibit.cortex";
const ANDROID_APK_URL = "/download/cortex-android";
const APK_VERSION = "1.1.0";
const APK_SIZE = "110 MB";
const APK_UPDATED = "7 December 2026";
const APK_SHA256 = "6a739542b5122ae8d5ea006b9cf27b6981cf5bc220cf9550e0e9ef07b6b7c46c";
// The VirusTotal report belongs to ONE exact file. Set this to true only after the
// file with APK_SHA256 above has been scanned there, and make the "Reading the
// report" sentence match that report. Never show a scan result for another build.
const APK_SCAN_PUBLISHED: boolean = false;
const VIRUSTOTAL_URL = `https://www.virustotal.com/gui/file/${APK_SHA256}`;

export const metadata: Metadata = buildMetadata({
  title: "Get RightForce on Android: Google Play & Verified Direct APK",
  description:
    "RightForce is the Android app for AEGIBIT Cortex, now on Google Play. Install from the Play Store in one tap, or use the verified direct APK with a published SHA-256 fingerprint and a plain statement of the permissions RightForce never requests.",
  path: PAGE_PATH,
  keywords: [
    "RightForce Android app",
    "RightForce Google Play",
    "RightForce APK download",
    "verified APK install",
    "RightForce attendance app",
    "AEGIBIT Cortex",
    "AEGIBIT",
  ],
});

const ACCENT = "#818CF8";
const OK = "#10B981";
const WARN = "#F59E0B";

// The three standard Android sideload prompts, with the exact action to take.
const STEPS = [
  {
    n: "1",
    title: "Chrome asks about the download",
    dialogTitle: "File might be harmful",
    dialogBody: "cortex.apk · Do you want to download cortex.apk anyway?",
    action: "Tap “Download anyway”",
  },
  {
    n: "2",
    title: "Android asks for one-time permission",
    dialogTitle: "Install unknown apps",
    dialogBody: "Your phone is not allowed to install unknown apps from this source.",
    action: "Tap “Settings” → allow this source → go back",
  },
  {
    n: "3",
    title: "Play Protect double-checks",
    dialogTitle: "App from unknown developer",
    dialogBody: "Play Protect doesn’t recognise this app’s developer.",
    action: "Tap “More details” → “Install anyway”",
  },
];

const NEVER = [
  "Contacts",
  "SMS or call logs",
  "Files and photos on your phone",
  "Microphone",
  "Location when you are off shift",
];

export default function CortexInstallPage() {
  const breadcrumb = buildBreadcrumbJsonLd([
    { name: "Home", href: "/" },
    { name: "AEGIBIT Cortex", href: "/products/cortex" },
    { name: "Install on Android", href: PAGE_PATH },
  ]);

  return (
    <>
      <Navbar />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <main id="main-content" style={{ background: "#000" }}>
        {/* Hero */}
        <section className="relative px-6 lg:px-12 pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(129,140,248,0.12) 0%, transparent 70%)" }} />
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" style={{ background: "rgba(129,140,248,0.10)", border: "1px solid rgba(129,140,248,0.35)" }}>
              <ShieldCheck size={13} style={{ color: ACCENT }} />
              <span className="text-[11px] uppercase font-medium" style={{ color: ACCENT, letterSpacing: "0.2em" }}>
                Official download &middot; signed by AEGIBIT
              </span>
            </div>
            <h1 className="font-light leading-tight mb-5" style={{ fontSize: "clamp(2rem, 4.5vw, 3.2rem)", color: "#fff" }}>
              Install RightForce on Android.{" "}
              <span style={{ background: "linear-gradient(135deg, #fff 0%, #818CF8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                Verified, fingerprinted, yours.
              </span>
            </h1>
            <p className="text-base leading-relaxed max-w-xl mx-auto mb-9" style={{ color: "#A1A1AA" }}>
              RightForce is the Android app for AEGIBIT Cortex, now on Google Play. Install it from the
              store in one tap with automatic updates - or, for enterprise fleets that install directly,
              use the verified APK below with the proof it is genuine.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
              <a
                href={PLAY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-transform hover:-translate-y-0.5"
                style={{ background: ACCENT, color: "#000" }}
              >
                <Smartphone size={16} /> Get it on Google Play
              </a>
              <a
                href="#direct-apk"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm"
                style={{ border: "1px solid rgba(255,255,255,0.15)", color: "#fff" }}
              >
                Direct APK download <ArrowRight size={15} />
              </a>
            </div>
            <p className="mt-5 text-xs" style={{ color: "#52525B" }}>
              Free on Google Play &middot; Android 8.0+ &middot; Direct APK v{APK_VERSION} ({APK_SIZE}, updated {APK_UPDATED})
            </p>
          </div>
        </section>

        {/* Trust strip */}
        <section className="px-6 lg:px-12 pb-16">
          <div className="max-w-4xl mx-auto grid sm:grid-cols-3 gap-4">
            {[
              { icon: Fingerprint, t: "Fingerprinted release", b: "Every build's SHA-256 is published here. A file that doesn't match isn't ours." },
              APK_SCAN_PUBLISHED
                ? { icon: ScanSearch, t: "Independently scanned", b: "Check this exact file against 70+ antivirus engines on VirusTotal, not our word." }
                : { icon: ScanSearch, t: "Independently verifiable", b: "Check the file you downloaded against the fingerprint below. The antivirus scan for this build is being published." },
              { icon: EyeOff, t: "Minimal permissions", b: "No contacts, no SMS, no files, no off-shift tracking. Attendance needs only what it needs." },
            ].map((c) => (
              <div key={c.t} className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <c.icon size={18} style={{ color: ACCENT }} className="mb-3" />
                <h2 className="text-sm font-semibold mb-1.5" style={{ color: "#fff" }}>{c.t}</h2>
                <p className="text-[13px] leading-relaxed" style={{ color: "#A1A1AA" }}>{c.b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Why the warnings (direct-APK route only) */}
        <section id="direct-apk" className="px-6 lg:px-12 py-16 md:py-20 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-[11px] uppercase font-medium mb-4" style={{ color: ACCENT, letterSpacing: "0.2em" }}>
                The direct APK route
              </p>
              <h2 className="font-light mb-5" style={{ fontSize: "clamp(1.5rem, 3vw, 2.1rem)", color: "#fff" }}>
                Installing the APK directly? Android will warn you.
              </h2>
              <p className="text-[15px] leading-relaxed max-w-xl mx-auto mb-7" style={{ color: "#A1A1AA" }}>
                If you install from Google Play you will never see these prompts. They appear only for
                apps installed outside the store, including the direct APKs banks publish themselves,
                and mean &ldquo;this didn&rsquo;t come through Google&rsquo;s store&rdquo;, not
                &ldquo;this app is unsafe&rdquo;. Here is each screen and exactly what to tap.
              </p>
              <a
                href={ANDROID_APK_URL}
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm"
                style={{ border: "1px solid rgba(129,140,248,0.4)", color: ACCENT }}
              >
                <Download size={15} /> Download the APK (v{APK_VERSION})
              </a>
            </div>

            <div className="space-y-6">
              {STEPS.map((s) => (
                <div key={s.n} className="flex gap-5">
                  <div
                    className="flex-shrink-0 flex items-center justify-center rounded-full font-semibold text-sm"
                    style={{ width: 34, height: 34, background: "rgba(129,140,248,0.12)", border: "1px solid rgba(129,140,248,0.4)", color: ACCENT }}
                  >
                    {s.n}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[15px] font-semibold mb-2" style={{ color: "#fff" }}>{s.title}</h3>
                    <div className="rounded-xl px-5 py-4 max-w-md" style={{ background: "rgba(245,158,11,0.06)", border: "1px solid rgba(245,158,11,0.25)" }}>
                      <p className="text-[13px] font-semibold mb-0.5" style={{ color: WARN }}>&#9888; {s.dialogTitle}</p>
                      <p className="text-[13px] mb-2.5" style={{ color: "#A1A1AA" }}>{s.dialogBody}</p>
                      <p className="text-[13px] font-semibold" style={{ color: ACCENT }}>&rarr; {s.action}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Fingerprint */}
        <section className="px-6 lg:px-12 py-16 md:py-20 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-[11px] uppercase font-medium mb-4" style={{ color: ACCENT, letterSpacing: "0.2em" }}>
                Verify before you trust
              </p>
              <h2 className="font-light mb-5" style={{ fontSize: "clamp(1.5rem, 3vw, 2.1rem)", color: "#fff" }}>
                The fingerprint that cannot be faked.
              </h2>
              <p className="text-[15px] leading-relaxed max-w-xl mx-auto" style={{ color: "#A1A1AA" }}>
                Every genuine copy of this release has exactly one SHA-256 fingerprint. If a file claiming to
                be RightForce shows a different one, it did not come from us: delete it and download from this page.
              </p>
            </div>

            <div className="rounded-2xl p-6 md:p-8" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-[11px] uppercase font-medium mb-3" style={{ color: "#52525B", letterSpacing: "0.18em" }}>
                SHA-256 &middot; cortex.apk &middot; v{APK_VERSION}
              </p>
              <code
                className="block text-[13px] leading-relaxed break-all rounded-xl px-5 py-4 mb-5"
                style={{ background: "#0A0F1A", color: "#6EE7B7", border: "1px solid rgba(16,185,129,0.2)", fontFamily: "var(--font-geist-mono), monospace" }}
              >
                {APK_SHA256}
              </code>
              <div className="flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
                <p className="text-[13px]" style={{ color: "#A1A1AA" }}>
                  <Lock size={13} className="inline mr-1.5 -mt-0.5" style={{ color: OK }} />
                  Windows: <code style={{ color: "#D4D4D8" }}>certutil -hashfile cortex.apk SHA256</code>
                </p>
                {APK_SCAN_PUBLISHED && (
                  <a
                    href={VIRUSTOTAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-[13px] self-start"
                    style={{ border: "1px solid rgba(16,185,129,0.4)", color: OK }}
                  >
                    <ScanSearch size={14} /> Open the VirusTotal scan
                  </a>
                )}
              </div>
              {APK_SCAN_PUBLISHED ? (
                <p className="mt-4 text-[12px] leading-relaxed" style={{ color: "#52525B" }}>
                  Reading the report: 64 of 65 engines, including Google, Microsoft, Kaspersky and
                  ESET, rate this file clean. One vendor&rsquo;s generic &ldquo;potentially
                  unwanted&rdquo; heuristic flags many direct-download business apps; it is a
                  classification style, not a malware finding, and we have requested its review.
                  We publish the full report rather than hiding it - judge for yourself.
                </p>
              ) : (
                <p className="mt-4 text-[12px] leading-relaxed" style={{ color: "#52525B" }}>
                  This build is the same app as the earlier releases, now carrying the RightForce name
                  and icon. Its independent multi-engine antivirus scan is being published and will
                  be linked here; until then, verify your download with the fingerprint above.
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Permissions honesty */}
        <section className="px-6 lg:px-12 py-16 md:py-20 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-10">
              <p className="text-[11px] uppercase font-medium mb-4" style={{ color: ACCENT, letterSpacing: "0.2em" }}>
                Permissions, in plain words
              </p>
              <h2 className="font-light mb-5" style={{ fontSize: "clamp(1.5rem, 3vw, 2.1rem)", color: "#fff" }}>
                Only what attendance needs. Nothing else.
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <h3 className="text-sm font-semibold mb-3" style={{ color: "#fff" }}>RightForce asks for</h3>
                <ul className="space-y-2.5">
                  <li className="flex gap-2.5 text-[13px] leading-relaxed" style={{ color: "#A1A1AA" }}>
                    <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" style={{ color: OK }} />
                    <span><b style={{ color: "#D4D4D8" }}>Location, while clocked in</b> - for office geofencing. Tracking starts at clock-in and stops at clock-out, with a visible notification the whole time.</span>
                  </li>
                  <li className="flex gap-2.5 text-[13px] leading-relaxed" style={{ color: "#A1A1AA" }}>
                    <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" style={{ color: OK }} />
                    <span><b style={{ color: "#D4D4D8" }}>Camera</b> - only for the punch selfie you take yourself.</span>
                  </li>
                  <li className="flex gap-2.5 text-[13px] leading-relaxed" style={{ color: "#A1A1AA" }}>
                    <CheckCircle2 size={15} className="flex-shrink-0 mt-0.5" style={{ color: OK }} />
                    <span><b style={{ color: "#D4D4D8" }}>Notifications</b> - approvals, payslips, and reminders from your company.</span>
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl p-6" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <h3 className="text-sm font-semibold mb-3" style={{ color: "#fff" }}>RightForce never requests</h3>
                <ul className="space-y-2.5">
                  {NEVER.map((n) => (
                    <li key={n} className="flex gap-2.5 text-[13px]" style={{ color: "#A1A1AA" }}>
                      <EyeOff size={15} className="flex-shrink-0 mt-0.5" style={{ color: "#52525B" }} />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Closing CTA */}
        <section className="px-6 lg:px-12 py-16 md:py-20 border-t text-center" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
          <div className="max-w-xl mx-auto">
            <Smartphone size={20} className="mx-auto mb-5" style={{ color: ACCENT }} />
            <h2 className="font-light mb-6" style={{ fontSize: "clamp(1.4rem, 2.6vw, 1.9rem)", color: "#fff" }}>
              Ready when you are.
            </h2>
            <a
              href={PLAY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm transition-transform hover:-translate-y-0.5"
              style={{ background: ACCENT, color: "#000" }}
            >
              <Smartphone size={16} /> Get RightForce on Google Play
            </a>
            <p className="mt-6 text-xs" style={{ color: "#52525B" }}>
              Prefer the direct file?{" "}
              <a href="#direct-apk" style={{ color: ACCENT }}>
                Verified APK v{APK_VERSION}
              </a>
              . Questions about a warning on your specific phone?{" "}
              <a href="mailto:contact@aegibit.com?subject=RightForce Android install" style={{ color: ACCENT }}>
                contact@aegibit.com
              </a>{" "}
              - we answer fast.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
