import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { countyPages, type CountyPage } from "./lib/county-content.js";
import {
  type Auction,
  assertNoHyphen,
  loadAuctions,
  nyToday,
  visibleProse,
} from "./lib/auction-calendar.js";
import { datedRecordBlock, indexReviewedOnBlock, reviewedOnBlock } from "./lib/render-auctions.js";

const GA = `<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-702DE55215"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-702DE55215');
</script>`;

const BEACON = `<script data-goatcounter="https://taxdeedpack.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "db9e79b7b3714930a77698b5920f2702"}'></script>`;

function walkStrings(value: unknown, skip: boolean, out: string[]): void {
  if (typeof value === "string") {
    if (!skip) out.push(value);
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item) => walkStrings(item, false, out));
    return;
  }
  if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      walkStrings(child, key === "href" || key === "slug", out);
    }
  }
}

function proseCheck(page: CountyPage): void {
  const bits: string[] = [];
  walkStrings(page, false, bits);
  assertNoHyphen(bits.join("\n"), page.county);
}

function sectionHtml(page: CountyPage): string {
  return page.sections
    .map((section) => {
      const paragraphs = (section.paragraphs ?? [])
        .map((paragraph) => `          <p>${paragraph}</p>`)
        .join("\n");
      const items = section.items
        ? `          <ul>\n${section.items.map((item) => `            <li>${item}</li>`).join("\n")}\n          </ul>`
        : "";
      return `        <div class="card" style="padding:28px;margin-bottom:24px">
          <h2>${section.h2}</h2>
${paragraphs}
${items}
        </div>`;
    })
    .join("\n");
}

function renderCounty(page: CountyPage, auction: Auction, today: string): string {
  proseCheck(page);
  const url = `https://taxdeedpack.com/counties/${page.slug}.html`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://taxdeedpack.com/#org",
        name: "Tax Deed Pack",
        url: "https://taxdeedpack.com",
      },
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: `${page.county} County, Florida tax deed sales`,
        description: page.description,
        isPartOf: { "@id": "https://taxdeedpack.com/#website" },
        publisher: { "@id": "https://taxdeedpack.com/#org" },
        author: { "@id": "https://taxdeedpack.com/#org" },
        dateModified: today,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://taxdeedpack.com/" },
          { "@type": "ListItem", position: 2, name: "Florida county rules", item: "https://taxdeedpack.com/counties/" },
          { "@type": "ListItem", position: 3, name: `${page.county} County tax deed sales`, item: url },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: page.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };
  const links = page.links
    .map(
      (link) =>
        `            <li><a href="${link.href}" rel="noopener noreferrer">${link.label}</a></li>`,
    )
    .join("\n");
  const faqs = page.faqs
    .map((faq) => `          <h3>${faq.q}</h3>\n          <p>${faq.a}</p>`)
    .join("\n");
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${page.county} County, Florida tax deed sales | Tax Deed Pack</title>
  <meta name="description" content="${page.description}">
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="${page.county} County, Florida tax deed sales">
  <meta property="og:description" content="${page.description}">
  <meta property="og:url" content="${url}">
  <meta property="og:site_name" content="Tax Deed Pack">
  <meta property="og:image" content="https://taxdeedpack.com/assets/img/research-pack-16x9.png">
  <meta name="twitter:card" content="summary">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;600;700&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;600;700&display=swap"></noscript>
  <link rel="stylesheet" href="../assets/css/site.css?v=byline1">
  <script type="application/ld+json">
${JSON.stringify(graph, null, 2)}
  </script>
${GA}
</head>
<body>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="../index.html">
        <div>
          <strong>Tax Deed Pack</strong>
          <span>Tax Deed Research Pack</span>
        </div>
      </a>
      <button class="menu-toggle" type="button" data-menu-toggle>Menu</button>
      <nav class="nav" data-nav>
        <a href="../index.html">Home</a>
        <a href="index.html">County rules</a>
        <a href="../about.html">About Us</a>
        <a href="../disclaimer.html">Disclaimer</a>
        <a class="btn btn-gold" href="../order.html?county=${encodeURIComponent(page.county)}&amp;state=FL">Order for $149</a>
      </nav>
    </div>
  </header>
  <main>
    <section class="about-hero">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="breadcrumb"><a href="../index.html">Home</a> &middot; <a href="index.html">County rules</a> &middot; <span>${page.county} County, Florida</span></nav>
        <p class="kicker">County sale rules</p>
        <h1>${page.county} County, Florida tax deed sales</h1>
        <p class="fine byline">By the Tax Deed Pack research team</p>
        <p class="lede">${page.lede}</p>
        ${reviewedOnBlock(today)}
        <p><a class="btn btn-gold" href="../order.html?county=${encodeURIComponent(page.county)}&amp;state=FL">Order a Research Pack for this county</a></p>
      </div>
    </section>
    <div class="wrap"><figure class="photo-banner"><img src="../assets/img/florida-county-courthouse.webp" width="1280" height="720" alt="Exterior of a Florida county courthouse with white columns, red brick and palm trees under a blue sky" fetchpriority="high"><figcaption>Tax deed sales are run by the county clerk or comptroller. <a href="../image-policy.html">Image policy</a>.</figcaption></figure></div>
    <section>
      <div class="wrap">
${sectionHtml(page)}
        <div class="card" style="padding:28px;margin-bottom:24px">
          <h2>Dated sale record</h2>
          <p>The notes above are the standing rules. The link below is one published sale date. After that date, the record stays indexed as history. It is not a current listing.</p>
          ${datedRecordBlock(auction, today)}
        </div>
        <div class="card" style="padding:28px;margin-bottom:24px">
          <h2>Not verified on this page</h2>
          <ul>
            <li>The next confirmed sale date after the dated record.</li>
            <li>Which parcels will be offered at a later sale.</li>
            <li>Sale results, winning bids, and redemption outcomes.</li>
            <li>Title, which liens remain, zoning, access, or what a parcel is worth.</li>
          </ul>
          <p>A Tax Deed Due Diligence Research Pack is $149 for one property. It is a footnoted PDF of public record research. It is not an appraisal, a title search, legal advice, or a bid recommendation.</p>
          <p><a class="btn btn-navy" href="../order.html?county=${encodeURIComponent(page.county)}&amp;state=FL">${auction.orderLabel}</a></p>
          <p class="fine">Work through the <a href="../guides/florida-tax-deed-due-diligence-checklist.html">Florida tax deed due diligence checklist</a> before you bid.</p>
        </div>
        <div class="card" style="padding:28px;margin-bottom:24px">
          <h2>Official links</h2>
          <ul>
${links}
          </ul>
          <p class="muted">Open the dated sale record for the footnote and the day that source was retrieved. This county page does not replace that citation.</p>
        </div>
        <div class="card" style="padding:28px;margin-bottom:24px">
          <h2>Questions</h2>
${faqs}
        </div>
        <p class="muted">INFORMATION AND RESEARCH PRODUCT ONLY. This page is research context. It is not legal, tax, or investment advice. Tax Deed Pack does not conduct the auction and does not guarantee title.</p>
      </div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <strong>Tax Deed Pack</strong>
        <p>Tax Deed Due Diligence Research Pack. Information and research product only.</p>
      </div>
      <div>
        <a href="index.html">Florida county rules</a><br>
        <a href="../guides/florida-tax-deed-due-diligence-checklist.html">Due diligence checklist</a><br>
        <a href="../about.html">About Us</a><br>
        <a href="../terms.html">Terms</a><br>
        <a href="../privacy.html">Privacy</a><br>
        <a href="../disclaimer.html">Disclaimer</a>
      </div>
      <div>
        <a href="/contact/">Contact</a>
      </div>
    </div>
    <div class="legal-footer" style="text-align:center;font-size:0.95rem;line-height:1.6;margin:1.25rem auto;max-width:900px;padding:0 16px;"><p style="margin:0;"><a href="../terms.html">Terms</a> &middot; <a href="../privacy.html">Privacy</a> &middot; <a href="../disclaimer.html">Disclaimer</a> &middot; <a href="/contact/">Contact</a> &middot; <a href="../editorial.html">Editorial policy</a> &middot; <a href="../image-policy.html">Image policy</a></p></div>
  </footer>
  <script src="../assets/js/site.js"></script>
  <script src="../assets/js/auction-status.js"></script>
${BEACON}
</body>
</html>
`;
  assertNoHyphen(visibleProse(html), `${page.slug}.html visible text`);
  return html;
}

function renderIndex(pages: CountyPage[], auctions: Auction[], today: string): string {
  const bySlug = new Map(auctions.map((auction) => [auction.countySlug, auction]));
  const items = [...pages]
    .sort((a, b) => a.county.localeCompare(b.county))
    .map((page) => {
      const auction = bySlug.get(page.slug);
      if (!auction) throw new Error(`No auction for ${page.slug}`);
      return `        <article class="card" style="padding:28px;margin-bottom:16px">
          <h2 style="margin-top:0"><a href="${page.slug}.html">${page.county} County, Florida</a></h2>
          <p>${page.indexLine}</p>
          ${datedRecordBlock(auction, today)}
          <p><a class="btn btn-gold" href="../order.html?county=${encodeURIComponent(page.county)}&amp;state=FL">${auction.orderLabel}</a></p>
        </article>`;
    })
    .join("\n");
  const url = "https://taxdeedpack.com/counties/";
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Florida county tax deed sale rules | Tax Deed Pack</title>
  <meta name="description" content="Standing Florida county tax deed sale rules from clerk and comptroller pages, with dated sale records kept separate.">
  <link rel="canonical" href="${url}">
  <meta property="og:title" content="Florida county tax deed sale rules">
  <meta property="og:description" content="Standing clerk rules for Florida tax deed sales, separate from any one auction date.">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="https://taxdeedpack.com/assets/img/research-pack-16x9.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;600;700&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;600;700&display=swap"></noscript>
  <link rel="stylesheet" href="../assets/css/site.css?v=byline1">
${GA}
</head>
<body>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="../index.html">
        <div>
          <strong>Tax Deed Pack</strong>
          <span>Tax Deed Research Pack</span>
        </div>
      </a>
      <button class="menu-toggle" type="button" data-menu-toggle>Menu</button>
      <nav class="nav" data-nav>
        <a href="../index.html">Home</a>
        <a href="../index.html#upcoming-auction">Upcoming sales</a>
        <a href="../about.html">About Us</a>
        <a class="btn btn-gold" href="../order.html">Order for $149</a>
      </nav>
    </div>
  </header>
  <main>
    <section class="about-hero">
      <div class="wrap">
        <p class="kicker">County sale rules</p>
        <h1>Florida county tax deed sales</h1>
        <p class="fine byline">By the Tax Deed Pack research team</p>
        <p class="lede">Each county page keeps the clerk or comptroller rules that do not change with one auction date. Dated sale posts stay up as records after the date passes.</p>
        ${indexReviewedOnBlock(today)}
      </div>
    </section>
    <section>
      <div class="wrap">
${items}
        <p class="muted">INFORMATION AND RESEARCH PRODUCT ONLY. These pages are research context. They are not legal, tax, or investment advice. Tax Deed Pack does not conduct the auction and does not guarantee title.</p>
      </div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <strong>Tax Deed Pack</strong>
        <p>Tax Deed Due Diligence Research Pack. Information and research product only.</p>
      </div>
      <div>
        <a href="../guides/florida-tax-deed-due-diligence-checklist.html">Due diligence checklist</a><br>
        <a href="../about.html">About Us</a><br>
        <a href="../terms.html">Terms</a><br>
        <a href="../privacy.html">Privacy</a><br>
        <a href="../disclaimer.html">Disclaimer</a>
      </div>
      <div>
        <a href="/contact/">Contact</a>
      </div>
    </div>
    <div class="legal-footer" style="text-align:center;font-size:0.95rem;line-height:1.6;margin:1.25rem auto;max-width:900px;padding:0 16px;"><p style="margin:0;"><a href="../terms.html">Terms</a> &middot; <a href="../privacy.html">Privacy</a> &middot; <a href="../disclaimer.html">Disclaimer</a> &middot; <a href="/contact/">Contact</a> &middot; <a href="../editorial.html">Editorial policy</a> &middot; <a href="../image-policy.html">Image policy</a></p></div>
  </footer>
  <script src="../assets/js/site.js"></script>
  <script src="../assets/js/auction-status.js"></script>
${BEACON}
</body>
</html>
`;
  assertNoHyphen(visibleProse(html), "counties/index.html visible text");
  return html;
}

const today = process.env.AUCTION_AS_OF || nyToday();
const catalog = loadAuctions();
const bySlug = new Map(catalog.auctions.map((auction) => [auction.countySlug, auction]));
const pageSlugs = new Set(countyPages.map((page) => page.slug));
for (const auction of catalog.auctions) {
  if (!pageSlugs.has(auction.countySlug)) {
    throw new Error(`No county page for ${auction.countySlug}`);
  }
}
const dir = resolve("site/counties");
mkdirSync(dir, { recursive: true });
for (const page of countyPages) {
  const auction = bySlug.get(page.slug);
  if (!auction) throw new Error(`No auction for ${page.slug}`);
  const path = resolve(dir, `${page.slug}.html`);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, renderCounty(page, auction, today));
  console.log(`wrote ${page.slug}.html`);
}
writeFileSync(resolve(dir, "index.html"), renderIndex(countyPages, catalog.auctions, today));
console.log(`wrote counties/index.html for ${today}`);
