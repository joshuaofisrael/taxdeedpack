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

  it("uses a FormSubmit request form instead of Stripe checkout", () => {
    const order = readFileSync("site/order.html", "utf8");
    const config = readFileSync("site/assets/js/config.js", "utf8");
    expect(order).toContain("request-form");
    expect(order).toContain("Request a quote");
    expect(order).toContain("https://formsubmit.co/4497ee41a1200e746e967998473d21da");
    expect(order).toContain("TaxDeedPack quote request");
    expect(order).toContain("request_ack");
    expect(order).toContain("this is a quote request, not a purchase");
    expect(order).toContain("Get a quote");
    expect(order).not.toContain("$149");
    expect(order.toLowerCase()).not.toContain("buy.stripe.com");
    expect(order.toLowerCase()).not.toContain("pay $149 with stripe");
    expect(config).not.toContain("buy.stripe.com");
    expect(config).not.toContain("paymentLink");
  });
});
