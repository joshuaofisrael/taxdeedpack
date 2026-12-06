import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { loadAuctions, saleIsPast, visibleProse } from "../scripts/lib/auction-calendar.js";

const catalog = loadAuctions();

function read(path: string): string {
  return readFileSync(path, "utf8");
}

function asOf(): string {
  const home = read("site/index.html");
  const match = home.match(/name="auction-status-as-of" content="(\d{4}-\d{2}-\d{2})"/);
  if (!match) throw new Error("Homepage is missing auction-status-as-of");
  return match[1];
}

describe("auction freshness", () => {
  it("treats the morning after the sale as past, and sale day as still ahead", () => {
    expect(saleIsPast("2026-12-03", "2026-12-06")).toBe(true);
    expect(saleIsPast("2026-12-09", "2026-12-06")).toBe(false);
    expect(saleIsPast("2026-12-09", "2026-12-09")).toBe(false);
    expect(saleIsPast("2026-12-09", "2026-12-10")).toBe(true);
    expect(saleIsPast("2026-11-05", "2026-11-06")).toBe(true);
  });

  it("keeps the static labels consistent with the checked on date", () => {
    const today = asOf();
    expect(today >= "2026-12-06").toBe(true);
    const home = read("site/index.html");
    const upcoming = home.split('id="upcoming-auction-list"')[1]?.split('id="past-auction-list"')[0] ?? "";
    const pastList = home.split('id="past-auction-list"')[1]?.split("</section>")[0] ?? "";
    expect(home).toContain("Past county auction");
    expect(home).toContain("This auction has passed.");
    expect(upcoming).not.toContain("—");
    expect(visibleProse(upcoming)).not.toMatch(/[-–—]/);

    for (const auction of catalog.auctions) {
      const page = read(`site/${auction.file}`);
      const past = saleIsPast(auction.saleEnd, today);
      expect(page).toContain(`data-sale-end="${auction.saleEnd}"`);
      expect(page).toContain(`order.html?county=${encodeURIComponent(auction.county)}&amp;state=FL`);
      expect(page).not.toContain('name="robots" content="noindex"');
      expect(page).toContain("https://www.googletagmanager.com/gtag/js?id=G-702DE55215");
      expect(page).toContain("static.cloudflareinsights.com/beacon.min.js");
      if (past) {
        expect(page).toContain("Past county auction");
        expect(page).toContain(auction.passedLead);
        expect(page).not.toContain("Upcoming county auction");
        expect(upcoming).not.toContain(auction.file);
        expect(pastList).toContain(auction.file);
      } else {
        expect(page).toContain("Upcoming county auction");
        expect(page).toContain("data-passed-note hidden");
        expect(upcoming).toContain(auction.file);
        expect(pastList).not.toContain(auction.file);
      }
    }
  });

  it("keeps county rule pages indexable, sourced, and free of hyphenated new prose", () => {
    expect(existsSync("site/counties/index.html")).toBe(true);
    const index = read("site/counties/index.html");
    expect(visibleProse(index)).not.toMatch(/[-–—]/);
    expect(index).not.toContain("Joshua Israel");
    expect(index).not.toContain("noindex");
    for (const auction of catalog.auctions) {
      const path = `site/counties/${auction.countySlug}.html`;
      expect(existsSync(path)).toBe(true);
      const html = read(path);
      expect(visibleProse(html)).not.toMatch(/[-–—]/);
      expect(html).toContain(auction.file.replace("auctions/", "../auctions/"));
      expect(html).toContain("By the Tax Deed Pack research team");
      expect(html).not.toContain("Joshua Israel");
      expect(html).not.toContain("noindex");
      expect(html).toContain("G-702DE55215");
      expect(html).toContain("db9e79b7b3714930a77698b5920f2702");
      expect(html).toContain(`county=${encodeURIComponent(auction.county)}`);
    }
  });

  it("does not add an ads file or an AdSense tag", () => {
    expect(existsSync("site/ads.txt")).toBe(false);
    const home = read("site/index.html");
    expect(home).not.toContain("adsbygoogle");
    expect(home).not.toContain("ca-pub-");
  });
});
