import { beforeEach, describe, expect, it, vi } from "vitest";
const state = vi.hoisted(() => ({ consent: null as string | null, path: "/", gaId: "G-TEST123456" as string | null }));
vi.mock("react", () => ({ useEffect: (fn: () => void) => fn() }));
vi.mock("next/navigation", () => ({ usePathname: () => state.path }));
vi.mock("@/lib/consent", () => ({ useConsent: () => state.consent }));
vi.mock("@/lib/ga", async (orig) => ({ ...(await orig<typeof import("@/lib/ga")>()), get GA_ID() { return state.gaId; } }));
import { GoogleAnalytics } from "@/components/shared/GoogleAnalytics";
import { gaEventParams, parseGaId } from "@/lib/ga";

const queued = () => (window.dataLayer ?? []).map((a) => Array.from(a as ArrayLike<unknown>));

beforeEach(() => {
  state.consent = null; state.path = "/"; state.gaId = "G-TEST123456";
  vi.stubGlobal("window", {});
  vi.stubGlobal("document", { getElementById: vi.fn(() => null), createElement: vi.fn(() => ({})), head: { appendChild: vi.fn() } });
});

describe("GA4 consent boundary", () => {
  it("does nothing when no measurement id is configured", () => {
    state.gaId = null; state.consent = "granted"; GoogleAnalytics();
    expect(document.createElement).not.toHaveBeenCalled();
    expect(window.dataLayer).toBeUndefined();
  });
  it("does not load without consent", () => {
    GoogleAnalytics();
    expect(document.createElement).not.toHaveBeenCalled();
  });
  it("does not load when consent is denied", () => {
    state.consent = "denied"; GoogleAnalytics();
    expect(document.createElement).not.toHaveBeenCalled();
    expect((window as unknown as Record<string, unknown>)["ga-disable-G-TEST123456"]).toBe(true);
  });
  it("does not load on private routes even with consent", () => {
    state.consent = "granted"; state.path = "/dashboard/leads"; GoogleAnalytics();
    expect(document.createElement).not.toHaveBeenCalled();
  });
  it("sets consent defaults with ads denied before loading the script", () => {
    state.consent = "granted"; GoogleAnalytics();
    expect(queued()[0]).toEqual(["consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" }]);
    expect(queued()[2]).toEqual(["config", "G-TEST123456", { allow_google_signals: false, allow_ad_personalization_signals: false }]);
    expect(document.head.appendChild).toHaveBeenCalledWith(expect.objectContaining({ src: "https://www.googletagmanager.com/gtag/js?id=G-TEST123456" }));
  });
  it("denies analytics storage again when consent is withdrawn", () => {
    window.gtag = vi.fn<(...args: unknown[]) => void>(); state.consent = "denied"; GoogleAnalytics();
    expect(window.gtag).toHaveBeenCalledWith("consent", "update", { analytics_storage: "denied" });
  });
});

describe("GA4 helpers", () => {
  it("accepts only well-formed measurement ids", () => {
    expect(parseGaId("G-ABC1234567")).toBe("G-ABC1234567");
    expect(parseGaId(" G-ABC1234567 ")).toBe("G-ABC1234567");
    for (const bad of [undefined, "", "UA-12345-1", "G-", "G-abc1234567", "G-ABC123\"><script>"]) expect(parseGaId(bad)).toBeNull();
  });
  it("forwards only allow-listed labels, never free text or contact details", () => {
    expect(gaEventParams({ cta_id: "hero", step: 2, email: "a@b.co", message: "hello", name: "X", fields: ["email"], length: 40 })).toEqual({ cta_id: "hero", step: 2 });
    expect(gaEventParams({ cta_label: "x".repeat(300) }).cta_label).toHaveLength(100);
    expect(gaEventParams()).toEqual({});
  });
});
