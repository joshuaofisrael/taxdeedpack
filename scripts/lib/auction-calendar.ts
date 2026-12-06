import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export type Auction = {
  county: string;
  countySlug: string;
  file: string;
  saleEnd: string;
  dateLabel: string;
  passedLead: string;
  cardTitle: string;
  orderLabel: string;
  upcomingNote?: string;
  cardBody?: string;
};

export type AuctionCatalog = {
  timezone: string;
  rule: string;
  auctions: Auction[];
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function loadAuctions(root = process.cwd()): AuctionCatalog {
  const raw = readFileSync(resolve(root, "site/data/auctions.json"), "utf8");
  const data = JSON.parse(raw) as AuctionCatalog;
  if (!Array.isArray(data.auctions) || data.auctions.length === 0) {
    throw new Error("site/data/auctions.json has no auctions.");
  }
  for (const auction of data.auctions) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(auction.saleEnd)) {
      throw new Error(`Bad saleEnd for ${auction.county}: ${auction.saleEnd}`);
    }
    if (auction.passedLead.includes("-") || auction.cardTitle.includes("-")) {
      throw new Error(`Hyphen in auction prose for ${auction.county}`);
    }
    if (auction.cardBody?.includes("-") || auction.upcomingNote?.includes("-")) {
      throw new Error(`Hyphen in auction card prose for ${auction.county}`);
    }
  }
  return data;
}

/** True on the calendar day after saleEnd. Sale day itself stays upcoming. */
export function saleIsPast(saleEnd: string, today: string): boolean {
  return today > saleEnd;
}

export function nyToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

export function formatLong(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const name = MONTHS[month - 1];
  if (!name || !day || !year) throw new Error(`Bad date ${iso}`);
  return `${name} ${day}, ${year}`;
}

export function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export function visibleProse(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&rsquo;|&#39;|&apos;/g, "'")
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&middot;/g, " ");
}

export function assertNoHyphen(text: string, label: string): void {
  if (/[-–—]|&mdash;|&ndash;/.test(text)) {
    const index = text.search(/[-–—]|&mdash;|&ndash;/);
    const slice = text.slice(Math.max(0, index - 40), index + 40);
    throw new Error(`Hyphen or dash in ${label}: ${slice}`);
  }
}
