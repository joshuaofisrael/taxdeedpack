import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("site disclaimer copy", () => {
  it("matches the locked Important Limitations text", () => {
    const source = readFileSync("site/assets/js/compliance-copy.js", "utf8");
    expect(source.replace(/\s+/g, " ")).toContain(
      "This document is a research compilation prepared by Tax Deed Pack for informational purposes only. It is assembled from public records and third party data sources that may be incomplete, delayed, or wrong.",
    );
    expect(source).not.toContain("Joshua Israel");
    expect(source).toContain("not acting as licensed real estate appraisers or real estate brokers");
  });

  it("keeps the homepage as a free guide hub", () => {
    const home = readFileSync("site/index.html", "utf8");
    expect(home).toContain("US tax sale reference");
    expect(home).toContain("tools/due-diligence-checklist");
    expect(home).toContain("Joshua Israel Ventures LLC");
    expect(home).not.toContain("Order for $149");
    expect(home.toLowerCase()).not.toContain("london");
  });

  it("keeps the existing Stripe payment link on the optional order page", () => {
    const order = readFileSync("site/order.html", "utf8");
    const config = readFileSync("site/assets/js/config.js", "utf8");
    expect(order).toContain("order-form");
    expect(order).toContain("Pay $149 with Stripe");
    expect(config).toContain("https://buy.stripe.com/28E5kE0jS9ole87d6wb3r1u");
  });
});
