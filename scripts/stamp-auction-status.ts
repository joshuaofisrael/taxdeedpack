import { readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  type Auction,
  formatLong,
  loadAuctions,
  nyToday,
  saleIsPast,
} from "./lib/auction-calendar.js";
import {
  checklistCountyBlock,
  homepageUpcomingSection,
  llmsAuctionBlock,
  saleStatusBlock,
} from "./lib/render-auctions.js";
import { datedRecordBlock, indexReviewedOnBlock, reviewedOnBlock } from "./lib/render-auctions.js";

const DISCLAIMER_OLD =
  "This page summarizes public sources for investors researching an upcoming sale.";
const DISCLAIMER_NEW =
  "This page summarizes public sources for a published sale date. When that date has passed, the page is a historical record and it does not report results.";

function read(path: string): string {
  return readFileSync(resolve(path), "utf8");
}

function write(path: string, text: string): void {
  writeFileSync(resolve(path), text);
}

function assertJsonLd(html: string, file: string): void {
  const blocks = html.match(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g) ?? [];
  for (const block of blocks) {
    const json = block.replace(/<script type="application\/ld\+json">/, "").replace(/<\/script>/, "");
    try {
      JSON.parse(json);
    } catch (error) {
      throw new Error(`Invalid JSON-LD in ${file}: ${error instanceof Error ? error.message : error}`);
    }
  }
}

function stampAuction(auction: Auction, today: string): void {
  const path = `site/${auction.file}`;
  let html = read(path);
  const past = saleIsPast(auction.saleEnd, today);
  const kicker = past ? "Past county auction" : "Upcoming county auction";
  if (!/<p class="kicker"(?: data-kicker)?>/.test(html)) {
    throw new Error(`No kicker in ${path}`);
  }
  html = html.replace(
    /<p class="kicker"(?: data-kicker)?>[^<]*<\/p>/,
    `<p class="kicker" data-kicker>${kicker}</p>`,
  );
  html = html.replace(/<body(?: data-sale-end="[^"]*")?>/, `<body data-sale-end="${auction.saleEnd}">`);
  const block = saleStatusBlock(auction, today);
  if (html.includes("<!-- sale-status -->")) {
    html = html.replace(/<!-- sale-status -->[\s\S]*?<!-- \/sale-status -->/, block);
  } else if (/<p class="fine"><strong>Order by/.test(html)) {
    html = html.replace(/<p class="fine"><strong>Order by[\s\S]*?<\/p>/, block);
  } else if (/<p class="fine"><strong>This sale was scheduled for/.test(html)) {
    html = html.replace(/<p class="fine"><strong>This sale was scheduled for[\s\S]*?<\/p>/, block);
  } else {
    throw new Error(`No status slot in ${path}`);
  }
  html = html.replaceAll(DISCLAIMER_OLD, DISCLAIMER_NEW);
  html = html.replaceAll("Other upcoming Florida county sales:", "Other Florida county sale records:");
  html = html.replaceAll("<h2>Other upcoming Florida sales</h2>", "<h2>Other Florida sale records</h2>");
  html = html.replace(
    /"dateModified": "\d{4}-\d{2}-\d{2}"/,
    `"dateModified": "${today}"`,
  );
  if (!html.includes("auction-status.js")) {
    html = html.replace(
      "</body>",
      `<script src="../assets/js/auction-status.js"></script>\n</body>`,
    );
  }
  assertJsonLd(html, path);
  write(path, html);
}

function stampHome(auctions: Auction[], today: string): void {
  const path = "site/index.html";
  let html = read(path);
  const section = homepageUpcomingSection(auctions, today);
  if (!html.includes('id="upcoming-auction"')) {
    throw new Error("Homepage is missing #upcoming-auction");
  }
  html = html.replace(/<section id="upcoming-auction">[\s\S]*?<\/section>/, section.trim());
  if (!html.includes('name="auction-status-as-of"')) {
    html = html.replace(
      "<head>",
      `<head>\n  <meta name="auction-status-as-of" content="${today}">`,
    );
  } else {
    html = html.replace(
      /<meta name="auction-status-as-of" content="[^"]*">/,
      `<meta name="auction-status-as-of" content="${today}">`,
    );
  }
  if (!html.includes("auction-status.js")) {
    html = html.replace(
      '<script src="assets/js/site.js"></script>',
      '<script src="assets/js/site.js"></script>\n<script src="assets/js/auction-status.js"></script>',
    );
  }
  if (!html.includes("counties/index.html")) {
    html = html.replace(
      '<a href="guides/florida-tax-deed-due-diligence-checklist.html">Due diligence checklist</a>',
      '<a href="counties/index.html">Florida county rules</a><br>\n        <a href="guides/florida-tax-deed-due-diligence-checklist.html">Due diligence checklist</a>',
    );
  }
  assertJsonLd(html, path);
  write(path, html);
}

function stampChecklist(auctions: Auction[], today: string): void {
  const path = "site/guides/florida-tax-deed-due-diligence-checklist.html";
  let html = read(path);
  const block = checklistCountyBlock(auctions, today);
  if (!/<h2>Sale day rules vary by county<\/h2>/.test(html)) {
    throw new Error("Checklist county section missing");
  }
  html = html.replace(/<h2>Sale day rules vary by county<\/h2>[\s\S]*?<\/ul>/, block);
  html = html.replace(/"dateModified": "\d{4}-\d{2}-\d{2}"/, `"dateModified": "${today}"`);
  assertJsonLd(html, path);
  write(path, html);
}

function stampLlms(auctions: Auction[], today: string): void {
  const path = "site/llms.txt";
  let text = read(path);
  const block = llmsAuctionBlock(auctions, today);
  if (text.includes("<!-- auction-lists -->")) {
    text = text.replace(/<!-- auction-lists -->[\s\S]*?<!-- \/auction-lists -->\n?/, block);
  } else {
    text = text.replace(/## Upcoming auctions[\s\S]*?(?=## Company)/, block);
  }
  write(path, text);
}

function stampCountyDates(auctions: Auction[], today: string): void {
  const checked = formatLong(today);
  for (const auction of auctions) {
    const path = `site/counties/${auction.countySlug}.html`;
    let html = read(path);
    if (!html.includes("<!-- dated-records -->")) {
      throw new Error(`Missing dated-records in ${path}`);
    }
    html = html.replace(/<!-- dated-records -->[\s\S]*?<!-- \/dated-records -->/, datedRecordBlock(auction, today));
    html = html.replace(/<!-- reviewed-on -->[\s\S]*?<!-- \/reviewed-on -->/, reviewedOnBlock(today));
    html = html.replace(/"dateModified": "\d{4}-\d{2}-\d{2}"/, `"dateModified": "${today}"`);
    assertJsonLd(html, path);
    write(path, html);
  }
  const indexPath = "site/counties/index.html";
  let index = read(indexPath);
  for (const auction of auctions) {
    const block = datedRecordBlock(auction, today);
    const marker = `data-sale-end="${auction.saleEnd}"`;
    if (!index.includes(marker)) {
      throw new Error(`County index missing ${auction.county}`);
    }
  }
  index = index.replace(/<!-- dated-records -->[\s\S]*?<!-- \/dated-records -->/g, (match) => {
    const end = match.match(/data-sale-end="(\d{4}-\d{2}-\d{2})"/);
    const auction = auctions.find((item) => item.saleEnd === end?.[1] && match.includes(item.file));
    return auction ? datedRecordBlock(auction, today) : match;
  });
  index = index.replace(/<!-- reviewed-on -->[\s\S]*?<!-- \/reviewed-on -->/, indexReviewedOnBlock(today));
  if (!index.includes(checked)) {
    throw new Error("County index lost the checked on date");
  }
  write(indexPath, index);
}

function stampSitemap(auctions: Auction[], today: string): void {
  const path = "site/sitemap.xml";
  let xml = read(path);
  const locs = [
    "https://taxdeedpack.com/",
    "https://taxdeedpack.com/llms.txt",
    "https://taxdeedpack.com/guides/florida-tax-deed-due-diligence-checklist.html",
    "https://taxdeedpack.com/counties/",
    ...auctions.map((auction) => `https://taxdeedpack.com/${auction.file}`),
    ...auctions.map((auction) => `https://taxdeedpack.com/counties/${auction.countySlug}.html`),
  ];
  for (const loc of locs) {
    const line = `  <url><loc>${loc}</loc><lastmod>${today}</lastmod></url>`;
    const pattern = new RegExp(`  <url><loc>${loc.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</loc><lastmod>[^<]*</lastmod></url>`);
    if (pattern.test(xml)) xml = xml.replace(pattern, line);
    else xml = xml.replace("</urlset>", `${line}\n</urlset>`);
  }
  write(path, xml);
}

const today = process.env.AUCTION_AS_OF || nyToday();
const { auctions } = loadAuctions();
for (const auction of auctions) stampAuction(auction, today);
stampHome(auctions, today);
stampChecklist(auctions, today);
stampLlms(auctions, today);
stampCountyDates(auctions, today);
stampSitemap(auctions, today);
const past = auctions.filter((auction) => saleIsPast(auction.saleEnd, today)).map((auction) => auction.county);
const ahead = auctions.filter((auction) => !saleIsPast(auction.saleEnd, today)).map((auction) => auction.county);
console.log(`Stamped auction status as of ${today}.`);
console.log(`Past: ${past.join(", ")}`);
console.log(`Ahead: ${ahead.join(", ")}`);
