import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("LEGAL_HOLD_PAID_REPORTS", () => {
  it("keeps the reversible hold flag enabled", () => {
    const hold = readFileSync("site/assets/js/legal-hold.js", "utf8");
    expect(hold).toContain("window.LEGAL_HOLD_PAID_REPORTS = true");
    expect(hold).toMatch(/request form remains allowed|FormSubmit/i);
  });

  it("allows the request form while held and removes Stripe payment links", () => {
    const order = readFileSync("site/order.html", "utf8");
    const config = readFileSync("site/assets/js/config.js", "utf8");
    expect(order).toContain("request-form");
    expect(order).toContain("formsubmit.co");
    expect(order).not.toMatch(/buy\.stripe\.com/i);
    expect(config).not.toMatch(/paymentLink|buy\.stripe\.com/i);
  });

  it("disables the Worker checkout route without deleting it", () => {
    const wrangler = readFileSync("wrangler.toml", "utf8");
    expect(wrangler).toMatch(/LEGAL_HOLD_PAID_REPORTS\s*=\s*"1"/);
    const worker = readFileSync("worker/src/index.ts", "utf8");
    expect(worker).toContain('app.post("/api/checkout"');
    expect(worker).toContain("On-site checkout is disabled");
    expect(worker).toContain("https://taxdeedpack.com/order");
  });

  it("does not remove public informational pages", () => {
    expect(readFileSync("site/guides/tax-deed-vs-tax-lien.html", "utf8")).toContain("Tax");
    expect(readFileSync("site/index.html", "utf8")).toContain("US tax sale reference");
  });
});
