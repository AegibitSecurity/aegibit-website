import { describe, expect, it } from "vitest";

import { isSafeReturnPath } from "./return-path";

describe("where sign-in sends you next", () => {
  it("accepts pages of this site", () => {
    for (const path of ["/dashboard", "/dashboard/leads?tab=new", "/admin/outbox#top", "/a/b-c_d"]) {
      expect(isSafeReturnPath(path)).toBe(true);
    }
  });

  it("refuses anything a browser would take to another site", () => {
    const hostile = [
      "//evil.example",
      "/\\evil.example",
      "/\\/evil.example",
      "\\\\evil.example",
      "/\t/evil.example",
      "/\n/evil.example",
      "/\r\n//evil.example",
      "https://evil.example",
      "javascript:alert(1)",
      "evil.example",
      " /dashboard",
      "",
      "/" + "a".repeat(600),
    ];
    for (const path of hostile) {
      expect(isSafeReturnPath(path), JSON.stringify(path)).toBe(false);
    }
  });

  it("refuses things that are not text", () => {
    for (const value of [null, undefined, 7, {}, ["/dashboard"]]) {
      expect(isSafeReturnPath(value)).toBe(false);
    }
  });
});
