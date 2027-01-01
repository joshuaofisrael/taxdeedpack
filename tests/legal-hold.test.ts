import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("LEGAL_HOLD_PAID_REPORTS", () => {
  it("enables the reversible client hold flag", () => {
    const hold = readFileSync("site/assets/js/legal-hold.js", "utf8");
    expect(hold).toContain("window.LEGAL_HOLD_PAID_REPORTS = true");
    const config = readFileSync("site/assets/js/config.js", "utf8");
    expect(config).toContain("legalHoldPaidReports");
  });

  it("blocks order submit and Stripe/FormSubmit while held", () => {
    const order = readFileSync("site/assets/js/order.js", "utf8");
    expect(order).toContain("Paid reports are paused");
    expect(order).toContain("legalHold");
    expect(order).toMatch(/if \(legalHold\)[\s\S]*return;/);
  });

  it("keeps the order URL alive with a pause notice", () => {
    const html = readFileSync("site/order.html", "utf8");
    expect(html).toContain("paid-reports-hold");
    expect(html).toContain("Paid reports are paused");
    expect(html).toContain("order-form");
  });

  it("sets the Worker hold var and refuses checkout in source", () => {
    const wrangler = readFileSync("wrangler.toml", "utf8");
    expect(wrangler).toMatch(/LEGAL_HOLD_PAID_REPORTS\s*=\s*"1"/);
    const worker = readFileSync("worker/src/index.ts", "utf8");
    expect(worker).toContain("paidReportsHeld");
    expect(worker).toContain("New orders are not accepted");
  });

  it("does not remove public informational pages", () => {
    expect(readFileSync("site/guides/tax-deed-vs-tax-lien.html", "utf8")).toContain("Tax Deed");
    expect(readFileSync("site/auctions/polk-fl-tax-deed-sale-november-19-2026.html", "utf8")).toContain(
      "Polk",
    );
  });
});
