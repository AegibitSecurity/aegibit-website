import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig from "../../next.config";
import sitemap from "@/app/sitemap";
import { SERVICES } from "@/content/services";
import { SITE_URL } from "@/lib/seo";

/**
 * Guards the 2027-01 retirement of the templated pages (one per city,
 * industry and mobile platform) and of the page collections written for
 * the discontinued voice product. They repeated claims that could not
 * be evidenced, so they must not come back, and their old addresses
 * must keep pointing at a real, indexable page.
 */

const RETIRED_SOURCES = [
  "/services/app-development-for-:industry",
  "/services/website-development-for-:industry",
  "/services/android-app-development",
  "/services/ios-app-development",
  "/services/flutter-app-development",
  "/services/react-native-app-development",
  "/services/cross-platform-app-development",
  "/locations",
  "/locations/:path*",
  "/alternatives",
  "/alternatives/:path*",
  "/industries",
  "/industries/:path*",
  "/use-cases",
  "/use-cases/:path*",
  "/integrations",
  "/integrations/:path*",
];

const RETIRED_FOLDERS = ["locations", "alternatives", "industries", "use-cases", "integrations"];

describe("retired templated pages", () => {
  it("keeps only the real service pages under /services", () => {
    const dir = join(process.cwd(), "src", "app", "services");
    const folders = readdirSync(dir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name)
      .sort();
    expect(folders).toEqual(SERVICES.map((s) => s.slug).sort());
  });

  it("has no page folder for a retired collection", () => {
    const app = join(process.cwd(), "src", "app");
    for (const folder of RETIRED_FOLDERS) expect(existsSync(join(app, folder)), folder).toBe(false);
  });

  it("redirects every retired address permanently to a page in the sitemap", async () => {
    const redirects = await nextConfig.redirects!();
    const indexable = new Set(sitemap().map((e) => e.url.replace(SITE_URL, "") || "/"));
    for (const source of RETIRED_SOURCES) {
      const rule = redirects.find((r) => r.source === source);
      expect(rule, source).toBeDefined();
      expect(rule!.permanent, source).toBe(true);
      expect(indexable.has(rule!.destination), `${source} -> ${rule!.destination}`).toBe(true);
    }
  });
});
