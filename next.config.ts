import type { NextConfig } from "next";

// ── CSP host enumeration ─────────────────────────────────────────────
// Every external host the BROWSER actually contacts. Server-side
// destinations (Resend, Upstash from Node, etc.) don't belong here —
// CSP only governs the browser.
//
// Supabase URL is derived from env so we don't have to bump CSP every
// time the project moves. WebSocket endpoint is the same host with a
// wss:// scheme (Supabase Realtime).
const SUPABASE_HOST = (() => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return null;
  try {
    return new URL(url).host;
  } catch {
    return null;
  }
})();

const CSP_CONNECT_SRC = [
  "https://*.clarity.ms",
  // Google Analytics 4 collection endpoints. Only contacted after the
  // visitor grants analytics consent and a measurement id is configured.
  "https://*.google-analytics.com",
  "https://*.analytics.google.com",
  "https://*.googletagmanager.com",
  "'self'",
  // Vercel Web Analytics events POST to /_vercel/insights/event which
  // is same-origin (Vercel proxies it), so 'self' covers it. Listed
  // here as documentation.
  // "/_vercel/insights/* — same-origin",
  ...(SUPABASE_HOST ? [`https://${SUPABASE_HOST}`, `wss://${SUPABASE_HOST}`] : []),
  // socket.io-client connects same-origin in our setup; listed in case
  // we ever externalize. wss: kept for socket.io upgrade handshake.
  "wss://*.aegibit.com",
];

const CSP_SCRIPT_SRC = [
  "https://*.clarity.ms",
  "https://www.googletagmanager.com", // GA4 loader, consent-gated
  "'self'",
  "'unsafe-inline'", // inline JSON-LD blocks; nonce migration filed as A-2
  // Vercel Web Analytics SDK (loaded only when Web Analytics is enabled
  // for the project). Safe even when disabled — script just no-ops.
  "https://va.vercel-scripts.com",
];

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "**" },
    ],
  },
  // Branded, shareable download links on our own domain that forward to the
  // GitHub release asset. Kept as 302 (permanent:false) because the target
  // asset is replaced in place on every new build — the short URL is stable,
  // the file behind it changes.
  async redirects() {
    return [
      // Retired 2027-01: five articles about the discontinued voice
      // product. Their claims could not be evidenced, so they were
      // removed and their addresses point at the blog index.
      ...[
        "voice-assistants-biggest-security-risk",
        "zero-trust-voice-authentication-complete-guide",
        "rbac-voice-commands-per-command-permissions",
        "soc2-compliance-ai-voice-platforms",
        "india-dpdp-act-voice-data-residency",
      ].map((slug) => ({ source: `/blog/${slug}`, destination: "/blog", permanent: true })),
      // Retired 2027-01: thirty templated city pages. Kolkata goes to the
      // real local page, other Indian cities to services, and every city
      // outside India to the one honest page for international clients.
      { source: "/locations/website-development-kolkata", destination: "/website-development-company-kolkata", permanent: true },
      ...["ahmedabad", "bangalore", "chennai", "delhi", "hyderabad", "mumbai", "pune"].map((city) => ({
        source: `/locations/website-development-${city}`,
        destination: "/services",
        permanent: true,
      })),
      { source: "/locations", destination: "/international", permanent: true },
      { source: "/locations/:path*", destination: "/international", permanent: true },
      // Retired 2027-01: forty-five templated service pages (one per
      // industry and per mobile platform) that repeated claims we cannot
      // evidence. Their addresses point at the real services page.
      { source: "/services/app-development-for-:industry", destination: "/services", permanent: true },
      { source: "/services/website-development-for-:industry", destination: "/services", permanent: true },
      ...["android", "ios", "flutter", "react-native", "cross-platform"].map((platform) => ({
        source: `/services/${platform}-app-development`,
        destination: "/services",
        permanent: true,
      })),
      // Retired 2027-01: four page collections written for the
      // discontinued voice product. Each address points at the nearest
      // page that describes what we offer today.
      ...[
        ["alternatives", "/compare"],
        ["industries", "/solutions"],
        ["use-cases", "/solutions"],
        ["integrations", "/services/custom-business-software"],
      ].flatMap(([section, destination]) => [
        { source: `/${section}`, destination, permanent: true },
        { source: `/${section}/:path*`, destination, permanent: true },
      ]),
      {
        source: "/download/cortex-android",
        destination:
          "https://github.com/AegibitSecurity/aegibit-website/releases/download/cortex-latest/cortex.apk",
        permanent: false,
      },
      // GoKarT: the merchant invitation and the invite landing point here, so
      // the APK can move between builds without re-sending a single invitation.
      {
        source: "/download/gokart-android",
        destination:
          "https://github.com/AegibitSecurity/aegibit-website/releases/download/gokart-latest/gokart.apk",
        permanent: false,
      },
      // The first gym brochure was a PDF at this address. It is replaced by
      // the /gym page; links already sent to gym owners keep working.
      {
        source: "/downloads/AEGIBIT-prOS-Gym-OS.pdf",
        destination: "/gym",
        permanent: false,
      },
    ];
  },
  // Gym owners' brochure (prOS.io). A self-contained static page, kept apart
  // from the main site on purpose: it is only for gym outreach, so nothing
  // links to it and it carries no analytics, chat or site navigation.
  async rewrites() {
    return [{ source: "/gym", destination: "/gym/index.html" }];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          // ── HSTS — override Vercel's default (which lacks
          //    includeSubDomains). 2-year max-age. No `preload` yet —
          //    that's a one-way trip; defer to a follow-up slice once
          //    we have audit confidence on every subdomain.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
          // ── Permissions-Policy — deny every API the marketing site
          //    doesn't use. Stops a hypothetical XSS payload from
          //    quietly opening the user's camera/mic/geolocation.
          {
            key: "Permissions-Policy",
            value: [
              "accelerometer=()",
              "autoplay=()",
              "camera=()",
              "display-capture=()",
              "encrypted-media=()",
              "fullscreen=(self)",
              "geolocation=()",
              "gyroscope=()",
              "magnetometer=()",
              "microphone=()",
              "midi=()",
              "payment=()",
              "picture-in-picture=()",
              "publickey-credentials-get=()",
              "screen-wake-lock=()",
              "sync-xhr=()",
              "usb=()",
              "xr-spatial-tracking=()",
            ].join(", "),
          },
          // ── COOP — isolates the browsing context so cross-origin
          //    windows can't reach into ours (Spectre-class mitigation).
          //    `same-origin-allow-popups` keeps OAuth-style popups
          //    working if/when we add them.
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
          // ── DNS prefetch — small UX/perf win.
          { key: "X-DNS-Prefetch-Control", value: "on" },
          // ── CSP. unsafe-eval gone (S-4). connect-src and script-src
          //    are now enumerated per-host (A-3), no more open `https:`
          //    wildcard. unsafe-inline for scripts still needed because
          //    marketing pages emit inline JSON-LD blocks (nonces
          //    migration filed as A-2).
          {
            key: "Content-Security-Policy",
            value: [
              "default-src 'self'",
              `script-src ${CSP_SCRIPT_SRC.join(" ")}`,
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: blob: https:",
              `connect-src ${CSP_CONNECT_SRC.join(" ")}`,
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join("; "),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
