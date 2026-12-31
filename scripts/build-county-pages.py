#!/usr/bin/env python3
"""Generate evergreen Florida county lookup pages from county-data.json."""

from __future__ import annotations

import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "scripts/county-data.json").read_text())
OUT = ROOT / "site/counties"
ANALYTICS = """<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-702DE55215"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-702DE55215');
</script>"""
FOOT_SCRIPTS = """<script src="../assets/js/site.js"></script>
<!-- GoatCounter analytics -->
<script data-goatcounter="https://taxdeedpack.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<script defer src='https://static.cloudflareinsights.com/beacon.min.js' data-cf-beacon='{"token": "db9e79b7b3714930a77698b5920f2702"}'></script>"""

STATUTES = DATA["state_statutes"]
UPDATED = DATA["updated"]


def esc(text: str) -> str:
  return (
    text.replace("&", "&amp;")
    .replace("<", "&lt;")
    .replace(">", "&gt;")
    .replace('"', "&quot;")
  )


def county_page(c: dict) -> str:
  slug = c["slug"]
  name = c["name"]
  question = c["question"]
  title = f"{name} County FL Tax Deed Auction Rules, Redemption, Surplus | Tax Deed Pack"
  desc = (
    f"Evergreen {name} County, Florida tax deed lookup: auction schedule rules from the "
    f"county office, Florida redemption under 197.472, and surplus claim steps under 197.582."
  )
  canonical = f"https://taxdeedpack.com/counties/{slug}.html"
  rules = "\n".join(f"            <li>{esc(r)}</li>" for r in c["schedule_rules"])
  sources = "\n".join(
    f'            <li><a href="{esc(p["url"])}" rel="noopener noreferrer">{esc(p["title"])}</a></li>'
    for p in c["official_pages"]
  )
  statute_links = "\n".join(
    f'            <li><a href="{esc(STATUTES[k]["url"])}" rel="noopener noreferrer">{esc(STATUTES[k]["label"])}</a></li>'
    for k in ("chapter", "redemption", "application", "auction", "surplus")
  )
  return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="google-site-verification" content="N-JAEAsyhSiDq1E6UAgzFEYdQvPS5l9eUC_9k7pfuW0">
  <title>{esc(title)}</title>
  <meta name="description" content="{esc(desc)}">
  <link rel="canonical" href="{canonical}">
  <meta property="og:type" content="article">
  <meta property="og:title" content="{esc(question)}">
  <meta property="og:description" content="{esc(desc)}">
  <meta property="og:url" content="{canonical}">
  <meta property="og:site_name" content="Tax Deed Pack">
  <meta property="og:image" content="https://taxdeedpack.com/assets/img/florida-county-courthouse.webp">
  <meta name="twitter:card" content="summary">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;600;700&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;600;700&display=swap"></noscript>
  <link rel="stylesheet" href="../assets/css/site.css?v=county1">
  <script type="application/ld+json">
{{
  "@context": "https://schema.org",
  "@graph": [
    {{
      "@type": "Organization",
      "@id": "https://taxdeedpack.com/#org",
      "name": "Tax Deed Pack",
      "url": "https://taxdeedpack.com"
    }},
    {{
      "@type": "Article",
      "headline": {json.dumps(question)},
      "description": {json.dumps(desc)},
      "mainEntityOfPage": "{canonical}",
      "dateModified": "{UPDATED}",
      "author": {{"@id": "https://taxdeedpack.com/#org"}},
      "publisher": {{"@id": "https://taxdeedpack.com/#org"}},
      "inLanguage": "en-US"
    }},
    {{
      "@type": "BreadcrumbList",
      "itemListElement": [
        {{"@type": "ListItem", "position": 1, "name": "Home", "item": "https://taxdeedpack.com/"}},
        {{"@type": "ListItem", "position": 2, "name": "Counties", "item": "https://taxdeedpack.com/counties/"}},
        {{"@type": "ListItem", "position": 3, "name": "{esc(name)} County", "item": "{canonical}"}}
      ]
    }},
    {{
      "@type": "FAQPage",
      "mainEntity": [
        {{
          "@type": "Question",
          "name": "Who runs {esc(name)} County tax deed sales?",
          "acceptedAnswer": {{
            "@type": "Answer",
            "text": {json.dumps(c["office"] + ". Venue: " + c["venue"])}
          }}
        }},
        {{
          "@type": "Question",
          "name": "How long can a Florida tax certificate be redeemed?",
          "acceptedAnswer": {{
            "@type": "Answer",
            "text": {json.dumps(STATUTES["redemption"]["summary"])}
          }}
        }},
        {{
          "@type": "Question",
          "name": "How do surplus funds claims work after a Florida tax deed sale?",
          "acceptedAnswer": {{
            "@type": "Answer",
            "text": {json.dumps(STATUTES["surplus"]["summary"])}
          }}
        }}
      ]
    }}
  ]
}}
  </script>
{ANALYTICS}
</head>
<body>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="../index.html">
        <div>
          <strong>Tax Deed Pack</strong>
          <span>County tax deed lookup</span>
        </div>
      </a>
      <button class="menu-toggle" type="button" data-menu-toggle>Menu</button>
      <nav class="nav" data-nav>
        <a href="index.html">Counties</a>
        <a href="../guides/florida-tax-deed-due-diligence-checklist.html">Checklist</a>
        <a href="../guides/florida-tax-deed-surplus-funds.html">Surplus funds</a>
        <a href="../about.html">About</a>
        <a href="../disclaimer.html">Disclaimer</a>
        <a class="btn btn-gold" href="../order.html?county={esc(name)}&amp;state=FL">Order for $149</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="about-hero">
      <div class="wrap">
        <nav class="breadcrumb" aria-label="breadcrumb"><a href="../index.html">Home</a> &middot; <a href="index.html">Counties</a> &middot; <span>{esc(name)}</span></nav>
        <p class="kicker">Evergreen county lookup</p>
        <h1>{esc(question)}</h1>
        <p class="fine byline">By the Tax Deed Pack research team &middot; Updated December 31, 2026</p>
        <p class="lede">{esc(name)} County tax deed sales are run by the {esc(c["office"])}. This page answers three narrow questions from official sources: which auction schedule rules the county publishes, how Florida redemption works before a deed issues, and how surplus funds claims work after a sale.</p>
        <p><a class="btn btn-gold" href="../order.html?county={esc(name)}&amp;state=FL">Order a $149 Research Pack for a {esc(name)} parcel</a></p>
      </div>
    </section>

    <section>
      <div class="wrap">
        <div class="card" style="padding:28px;margin-bottom:24px;border-left:4px solid var(--gold)">
          <p style="margin:0"><strong>Educational research only.</strong> This page summarizes public county and statute sources. It is not legal, tax, title, or investment advice. Confirm every deadline, deposit, and claim form with the county office that holds the file before you act.</p>
        </div>

        <div class="card" style="padding:28px;margin-bottom:24px">
          <h2>1. Which auction schedule rules does {esc(name)} publish?</h2>
          <p><strong>Office:</strong> {esc(c["office"])}<br>
          <strong>Venue:</strong> {esc(c["venue"])}</p>
          <ul>
{rules}
          </ul>
          <p class="muted">County calendars change. Re-check the official pages below before funding a deposit or traveling to a courthouse sale.</p>
        </div>

        <div class="card" style="padding:28px;margin-bottom:24px">
          <h2>2. What is the Florida redemption period?</h2>
          <p>{esc(STATUTES["redemption"]["summary"])}</p>
          <p>{esc(name)} County follows Chapter 197 for clerk or comptroller tax deed sales. Redemption of the certificate ends when a tax deed has been issued, or earlier if full payment for the deed (including stamps and recording fees) has already been made to the clerk, as stated in <a href="{esc(STATUTES["redemption"]["url"])}" rel="noopener noreferrer">Florida Statutes 197.472</a>.</p>
          <p>Certificate holders may apply for a tax deed under <a href="{esc(STATUTES["application"]["url"])}" rel="noopener noreferrer">197.502</a> after the statutory waiting period. The public auction itself is described in <a href="{esc(STATUTES["auction"]["url"])}" rel="noopener noreferrer">197.542</a>.</p>
        </div>

        <div class="card" style="padding:28px;margin-bottom:24px">
          <h2>3. How do surplus funds claims work after the sale?</h2>
          <p>{esc(STATUTES["surplus"]["summary"])}</p>
          <p>{esc(c["surplus_county_note"])}</p>
          <p>For a Florida-wide walkthrough with the same statute citations, see the <a href="../guides/florida-tax-deed-surplus-funds.html">Florida tax deed surplus funds guide</a>.</p>
          <ol>
            <li>Confirm whether the clerk or comptroller is holding surplus for the tax deed file.</li>
            <li>Watch for the statutory Notice of Surplus Funds mailed under 197.582.</li>
            <li>File a written, notarized claim within 120 days after the date of that notice, using the claim form the statute requires the office to include.</li>
            <li>Lienholders must include lien particulars and amounts due; late lienholder claims are barred under the statute.</li>
            <li>Wait for the office to examine claims and notify who is entitled to payment.</li>
          </ol>
        </div>

        <div class="card" style="padding:28px;margin-bottom:24px">
          <h2>Research a specific parcel</h2>
          <p>The $149 Tax Deed Due Diligence Research Pack compiles cited public-record information for one US property into a PDF. It is research only: not an appraisal, title search, legal opinion, or bid recommendation.</p>
          <p><a class="btn btn-navy" href="../order.html?county={esc(name)}&amp;state=FL">Order for a {esc(name)} County address or APN</a>
          <a class="btn btn-ghost" href="../guides/florida-tax-deed-due-diligence-checklist.html" style="margin-left:8px">Free checklist</a></p>
        </div>

        <div class="card" style="padding:28px;margin-bottom:24px">
          <h2>Official sources</h2>
          <h3>{esc(name)} County</h3>
          <ul>
{sources}
          </ul>
          <h3>Florida statutes</h3>
          <ul>
{statute_links}
          </ul>
          <p class="muted">INFORMATION AND RESEARCH PRODUCT ONLY. Tax Deed Pack does not run the auction and does not guarantee title. Facts on this page are limited to the linked official sources.</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <strong>Tax Deed Pack</strong>
        <p>County tax deed lookup plus the $149 research pack. Information and research product only.</p>
      </div>
      <div>
        <a href="index.html">All counties</a><br>
        <a href="../guides/florida-tax-deed-due-diligence-checklist.html">Due diligence checklist</a><br>
        <a href="../guides/florida-tax-deed-surplus-funds.html">Surplus funds</a><br>
        <a href="../guides/tax-deed-vs-tax-lien.html">Tax deed vs tax lien</a><br>
        <a href="../about.html">About Us</a>
      </div>
      <div>
        <a href="../terms.html">Terms</a><br>
        <a href="../privacy.html">Privacy</a><br>
        <a href="../disclaimer.html">Disclaimer</a><br>
        <a href="../contact/">Contact</a><br>
        <a href="../order.html">Order for $149</a>
      </div>
    </div>
    <div class="legal-footer" style="text-align:center;font-size:0.95rem;line-height:1.6;margin:1.25rem auto;max-width:900px;padding:0 16px;"><p style="margin:0 0 6px;">&copy; 2026 Joshua Israel Ventures LLC. All rights reserved. Educational only; not legal, tax, or investment advice.</p><p style="margin:0;"><a href="../terms.html">Terms</a> &middot; <a href="../privacy.html">Privacy</a> &middot; <a href="../disclaimer.html">Disclaimer</a> &middot; <a href="../contact/">Contact</a> &middot; <a href="../editorial.html">Editorial policy</a> &middot; <a href="../image-policy.html">Image policy</a></p></div>
  </footer>
  {FOOT_SCRIPTS}
</body>
</html>
"""


def hub_page(counties: list[dict]) -> str:
  cards = "\n".join(
    f'''        <article class="card" style="padding:22px">
          <h3 style="margin-top:0"><a href="{c["slug"]}.html">{esc(c["name"])} County, Florida</a></h3>
          <p>{esc(c["question"])}</p>
          <p class="fine">{esc(c["office"])}</p>
        </article>'''
    for c in counties
  )
  return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="google-site-verification" content="N-JAEAsyhSiDq1E6UAgzFEYdQvPS5l9eUC_9k7pfuW0">
  <title>Florida County Tax Deed Lookup | Tax Deed Pack</title>
  <meta name="description" content="Evergreen Florida county tax deed lookup pages: auction schedule rules, redemption under 197.472, and surplus claim steps under 197.582, cited to official sources.">
  <link rel="canonical" href="https://taxdeedpack.com/counties/">
  <meta property="og:type" content="website">
  <meta property="og:title" content="Florida County Tax Deed Lookup | Tax Deed Pack">
  <meta property="og:description" content="One structured lookup page per county for auction rules, redemption, and surplus claims.">
  <meta property="og:url" content="https://taxdeedpack.com/counties/">
  <meta property="og:site_name" content="Tax Deed Pack">
  <meta property="og:image" content="https://taxdeedpack.com/assets/img/florida-county-courthouse.webp">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;600;700&display=swap" onload="this.onload=null;this.rel='stylesheet'">
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:wght@400;700&family=Source+Sans+3:wght@400;600;700&display=swap"></noscript>
  <link rel="stylesheet" href="../assets/css/site.css?v=county1">
{ANALYTICS}
</head>
<body>
  <header class="site-header">
    <div class="wrap header-inner">
      <a class="brand" href="../index.html">
        <div>
          <strong>Tax Deed Pack</strong>
          <span>County tax deed lookup</span>
        </div>
      </a>
      <button class="menu-toggle" type="button" data-menu-toggle>Menu</button>
      <nav class="nav" data-nav>
        <a href="index.html">Counties</a>
        <a href="../guides/florida-tax-deed-due-diligence-checklist.html">Checklist</a>
        <a href="../about.html">About</a>
        <a href="../disclaimer.html">Disclaimer</a>
        <a class="btn btn-gold" href="../order.html">Order for $149</a>
      </nav>
    </div>
  </header>
  <main>
    <section class="hero">
      <div class="wrap">
        <p class="kicker">Which county?</p>
        <h1>Florida county tax deed lookup</h1>
        <p class="lede">One evergreen page per county for the three questions that do not expire with a sale date: auction schedule rules, Florida redemption, and surplus funds claims. Every fact is cited to a clerk, comptroller, or Florida statute page.</p>
        <div class="hero-actions">
          <a class="btn btn-gold" href="../order.html">Order a Research Pack for $149</a>
          <a class="btn btn-ghost" href="../guides/florida-tax-deed-due-diligence-checklist.html">Open the free checklist</a>
        </div>
        <p class="fine">Educational only. Not legal, tax, title, or investment advice.</p>
      </div>
    </section>
    <section>
      <div class="wrap">
        <div class="section-head">
          <p class="kicker">Counties</p>
          <h2>Pick the county that runs the sale</h2>
        </div>
        <div class="grid-2">
{cards}
        </div>
      </div>
    </section>
  </main>
  <footer class="site-footer">
    <div class="wrap footer-grid">
      <div>
        <strong>Tax Deed Pack</strong>
        <p>County tax deed lookup plus the $149 research pack.</p>
      </div>
      <div>
        <a href="../guides/florida-tax-deed-surplus-funds.html">Surplus funds</a><br>
        <a href="../guides/tax-deed-vs-tax-lien.html">Tax deed vs tax lien</a><br>
        <a href="../about.html">About</a>
      </div>
      <div>
        <a href="../disclaimer.html">Disclaimer</a><br>
        <a href="../contact/">Contact</a><br>
        <a href="../order.html">Order</a>
      </div>
    </div>
    <div class="legal-footer" style="text-align:center;font-size:0.95rem;line-height:1.6;margin:1.25rem auto;max-width:900px;padding:0 16px;"><p style="margin:0;"><a href="../terms.html">Terms</a> &middot; <a href="../privacy.html">Privacy</a> &middot; <a href="../disclaimer.html">Disclaimer</a> &middot; <a href="../contact/">Contact</a></p></div>
  </footer>
  {FOOT_SCRIPTS}
</body>
</html>
"""


def redirect_stub(target: str, label: str) -> str:
  return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Moved to {esc(label)}</title>
  <link rel="canonical" href="https://taxdeedpack.com{target}">
  <meta http-equiv="refresh" content="0;url={target}">
  <meta name="robots" content="noindex">
  <script>location.replace({json.dumps(target)});</script>
</head>
<body>
  <p>This dated sale page moved to the evergreen county lookup: <a href="{target}">{esc(label)}</a>.</p>
</body>
</html>
"""


def main() -> None:
  OUT.mkdir(parents=True, exist_ok=True)
  counties = DATA["counties"]
  for c in counties:
    path = OUT / f"{c['slug']}.html"
    path.write_text(county_page(c))
    print("wrote", path.relative_to(ROOT))
  hub = OUT / "index.html"
  hub.write_text(hub_page(counties))
  print("wrote", hub.relative_to(ROOT))

  redirects = []
  for c in counties:
    target = f"/counties/{c['slug']}.html"
    label = f"{c['name']} County tax deed lookup"
    for auction in c.get("fold_auctions", []):
      src = ROOT / "site/auctions" / auction
      if src.exists():
        src.write_text(redirect_stub(target, label))
        print("folded", src.relative_to(ROOT), "->", target)
      stem = auction.removesuffix(".html")
      redirects.append(f"/auctions/{auction} {target} 301")
      redirects.append(f"/auctions/{stem} {target} 301")

  # Extensionless county URLs for Cloudflare Pages hosts
  for c in counties:
    redirects.append(f"/counties/{c['slug']} /counties/{c['slug']}.html 200")
  redirects.append("/counties /counties/index.html 200")
  redirects.append("/counties/ /counties/index.html 200")

  (ROOT / "site/_redirects").write_text("\n".join(redirects) + "\n")
  print("wrote site/_redirects")


if __name__ == "__main__":
  main()
