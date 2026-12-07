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

  it("keeps the custom not found page out of the index", () => {
    const missing = readFileSync("site/404.html", "utf8");
    const sitemap = readFileSync("site/sitemap.xml", "utf8");
    const headers = readFileSync("site/_headers", "utf8");
    expect(missing).toContain('<meta name="robots" content="noindex, follow">');
    expect(missing).not.toContain('rel="canonical"');
    expect(missing).toContain("G-702DE55215");
    expect(missing).toContain("db9e79b7b3714930a77698b5920f2702");
    expect(missing).toContain("taxdeedpack.goatcounter.com");
    expect(sitemap).not.toContain("taxdeedpack.com/404");
    expect(headers).toContain("X-Robots-Tag: noindex, follow");
  });

  it("lists preferred partner URLs on the home page", () => {
    const home = readFileSync("site/index.html", "utf8");
    expect(home).toContain("https://www.titleandabstract.com");
    expect(home).toContain("https://www.ustaxdeedsolutions.com");
    expect(home).toContain("Preferred partners");
    expect(home.toLowerCase()).not.toContain("london");
  });
});
