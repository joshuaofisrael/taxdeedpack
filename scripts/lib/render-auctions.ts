import {
  type Auction,
  esc,
  formatLong,
  saleIsPast,
} from "./auction-calendar.js";

function orderHref(auction: Auction, prefix: string): string {
  return `${prefix}order.html?county=${encodeURIComponent(auction.county)}&amp;state=FL`;
}

export function saleStatusBlock(auction: Auction, today: string): string {
  const past = saleIsPast(auction.saleEnd, today);
  const countyHref = `../counties/${auction.countySlug}.html`;
  const passed = `<p class="fine" data-passed-note${past ? "" : " hidden"}><strong>${esc(auction.passedLead)}</strong> This page is a historical record. It does not report results. Check the Clerk site for results and any later sale date. Standing clerk rules are on the <a href="${countyHref}">${esc(auction.county)} County page</a>. Sales still ahead are on the <a href="../index.html#upcoming-auction">upcoming sales list</a>.</p>`;
  if (past) {
    return `<!-- sale-status -->\n        ${passed}\n        <!-- /sale-status -->`;
  }
  if (!auction.upcomingNote) {
    throw new Error(`Missing upcomingNote for ${auction.county}, which is still ahead on ${today}.`);
  }
  const orderBy = `<p class="fine" data-order-by><strong>${esc(auction.upcomingNote)}</strong> Packs are emailed within about 4 business hours after payment and a complete address or parcel ID are received.</p>`;
  return `<!-- sale-status -->\n        ${orderBy}\n        ${passed}\n        <!-- /sale-status -->`;
}

export function datedRecordBlock(auction: Auction, today: string): string {
  const past = saleIsPast(auction.saleEnd, today);
  const href = `../${auction.file}`;
  const passed = `<span data-passed-note${past ? "" : " hidden"}><strong>${esc(auction.passedLead)}</strong> This page does not report results.</span>`;
  const ahead = past
    ? ""
    : `<span data-order-by>This dated sale is still ahead. Confirm the clerk calendar before you bid.</span> `;
  return `<!-- dated-records -->
          <p data-sale-end="${auction.saleEnd}">${ahead}${passed} <a href="${href}">Open the ${esc(auction.dateLabel)} sale record</a>.</p>
          <!-- /dated-records -->`;
}

export function reviewedOnBlock(today: string): string {
  const checked = formatLong(today);
  return `<!-- reviewed-on -->
        <p class="fine">Rules below are the standing points already cited on our dated sale record for this county. This page was checked on ${checked}. The live clerk site was not opened again on that day. Confirm the clerk page before you bid. Sale results are not reported here. A later sale date is not listed until a clerk notice is cited.</p>
        <!-- /reviewed-on -->`;
}

export function indexReviewedOnBlock(today: string): string {
  const checked = formatLong(today);
  return `<!-- reviewed-on -->
        <p class="fine">Checked on ${checked}. The live clerk sites were not opened again on that day. Confirm each clerk page before you bid. Sale results are not reported here. A later sale date is not listed until a clerk notice is cited.</p>
        <!-- /reviewed-on -->`;
}

function upcomingCard(auction: Auction): string {
  if (!auction.cardBody || !auction.upcomingNote) {
    throw new Error(`Missing card copy for upcoming sale ${auction.county}.`);
  }
  return `        <article class="card" data-upcoming-until="${auction.saleEnd}" style="padding:28px;margin-bottom:16px">
          <h3 style="margin-top:0">${esc(auction.cardTitle)}</h3>
          <p>${esc(auction.cardBody)}</p>
          <p class="fine" data-order-by>${esc(auction.upcomingNote)} Packs are emailed within about 4 business hours after payment and a complete address or parcel ID are received.</p>
          <p class="fine" data-passed-note hidden><strong>${esc(auction.passedLead)}</strong> This auction has passed. The page does not report results.</p>
          <p class="fine">Standing rules: <a href="counties/${auction.countySlug}.html">${esc(auction.county)} County tax deed sales</a>.</p>
          <p><a class="btn btn-navy" href="${auction.file}">Read the sale guide</a>
          <a class="btn btn-gold" href="${orderHref(auction, "")}" style="margin-left:8px">${esc(auction.orderLabel)}</a></p>
        </article>`;
}

function pastCard(auction: Auction): string {
  return `        <article class="card" style="padding:28px;margin-bottom:16px">
          <p class="kicker">Past county auction</p>
          <h3 style="margin-top:0">${esc(auction.cardTitle)}</h3>
          <p><strong>This auction has passed.</strong> The sale record keeps the clerk rules and the notices cited on that page. It does not report results.</p>
          <p class="fine"><a href="counties/${auction.countySlug}.html">${esc(auction.county)} County rules</a></p>
          <p><a class="btn btn-navy" href="${auction.file}">Read the sale record</a>
          <a class="btn btn-gold" href="${orderHref(auction, "")}" style="margin-left:8px">${esc(auction.orderLabel)}</a></p>
        </article>`;
}

export function homepageUpcomingSection(auctions: Auction[], today: string): string {
  const upcoming = auctions
    .filter((auction) => !saleIsPast(auction.saleEnd, today))
    .sort((a, b) => a.saleEnd.localeCompare(b.saleEnd));
  const past = auctions
    .filter((auction) => saleIsPast(auction.saleEnd, today))
    .sort((a, b) => b.saleEnd.localeCompare(a.saleEnd));
  const upcomingHtml = upcoming.length
    ? upcoming.map(upcomingCard).join("\n")
    : `        <p>No dated sale on this site is still ahead. Check the clerk calendars linked from the <a href="counties/index.html">county pages</a>.</p>`;
  const checked = formatLong(today);
  return `    <section id="upcoming-auction">
      <div class="wrap">
        <div class="section-head">
          <p class="kicker">Upcoming sales</p>
          <h2>Upcoming Florida tax deed auctions</h2>
          <p>Checked on ${checked}. A sale leaves this list on the morning after its published date. Confirm each clerk calendar before you bid. This list does not report sale results. Later dates are not filled in until a clerk notice is cited.</p>
        </div>
        <div id="upcoming-auction-list">
${upcomingHtml}
        </div>
        <div class="section-head" id="past-auctions" style="margin-top:36px">
          <p class="kicker">Past sales</p>
          <h2>Past Florida tax deed auctions</h2>
          <p>These dates have passed. Each page is a historical record with the clerk rules and the notices cited there. It is not a current sale listing, and it does not report results.</p>
        </div>
        <div id="past-auction-list">
${past.map(pastCard).join("\n")}
        </div>
        <p class="fine">Standing clerk rules, separate from any one sale date: <a href="counties/index.html">Florida county tax deed pages</a>.</p>
      </div>
    </section>`;
}

export function checklistCountyBlock(auctions: Auction[], today: string): string {
  const sorted = [...auctions].sort((a, b) => a.county.localeCompare(b.county));
  const ahead = [...auctions]
    .filter((auction) => !saleIsPast(auction.saleEnd, today))
    .sort((a, b) => a.saleEnd.localeCompare(b.saleEnd));
  const aheadLinks = ahead.map(
    (auction) =>
      `<a href="../${auction.file}">${esc(auction.county)} County, ${esc(auction.dateLabel)}</a>`,
  );
  const aheadJoined =
    aheadLinks.length <= 1
      ? aheadLinks[0] ?? ""
      : `${aheadLinks.slice(0, -1).join(", ")} and ${aheadLinks[aheadLinks.length - 1]}`;
  const aheadText = ahead.length
    ? `Sales still ahead on this site: ${aheadJoined}.`
    : `No dated sale on this site is still ahead.`;
  const items = sorted
    .map((auction) => {
      const state = saleIsPast(auction.saleEnd, today) ? "past sale record" : "still ahead";
      return `            <li><a href="../counties/${auction.countySlug}.html">${esc(auction.county)} County rules</a>. Dated record: <a href="../${auction.file}">${esc(auction.dateLabel)}</a> (${state}).</li>`;
    })
    .join("\n");
  return `<h2>Sale day rules vary by county</h2>
          <p>The statute sets the floor, but each clerk sets its own registration, deposit timing and payment cutoff. Standing clerk rules are on the county pages. A dated sale post is a historical record once the date has passed.</p>
          <p>Checked on ${formatLong(today)}. ${aheadText} Later dates are not verified here.</p>
          <ul style="line-height:1.65">
${items}
          </ul>`;
}

export function llmsAuctionBlock(auctions: Auction[], today: string): string {
  const sorted = [...auctions].sort((a, b) => a.county.localeCompare(b.county));
  const countyLines = sorted
    .map(
      (auction) =>
        `- [${auction.county} County, Florida tax deed sales](https://taxdeedpack.com/counties/${auction.countySlug}.html): Standing clerk rules cited from the dated sale record. Next sale date is not verified on that page.`,
    )
    .join("\n");
  const upcoming = [...auctions]
    .filter((auction) => !saleIsPast(auction.saleEnd, today))
    .sort((a, b) => a.saleEnd.localeCompare(b.saleEnd));
  const past = sorted.filter((auction) => saleIsPast(auction.saleEnd, today));
  const upcomingLines = upcoming.length
    ? upcoming
        .map(
          (auction) =>
            `- [${auction.cardTitle}](https://taxdeedpack.com/${auction.file}): Dated sale guide. Still ahead as of ${formatLong(today)}.`,
        )
        .join("\n")
    : `- None. No dated sale on this site is still ahead as of ${formatLong(today)}.`;
  const pastLines = past
    .map(
      (auction) =>
        `- [${auction.cardTitle} (sale date passed)](https://taxdeedpack.com/${auction.file}): Historical record. Does not report results.`,
    )
    .join("\n");
  return `<!-- auction-lists -->
## County rules

Checked on ${formatLong(today)}. These pages hold standing clerk rules. They do not list a later sale until a clerk notice is cited.

${countyLines}

## Upcoming auctions

${upcomingLines}

## Past sale records

Indexed historical records. Each page says the auction date has passed.

${pastLines}

<!-- /auction-lists -->

`;
}
