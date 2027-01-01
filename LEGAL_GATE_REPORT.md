# Legal gate report — taxdeedpack.com (2027-01-01)

Scope: Joshua Israel Ventures LLC / taxdeedpack.com. Branch `legal-gate-2027-01`. Draft PR only — do not merge or deploy from this sprint without owner approval.

This report does **not** claim zero risk, compliance, or counsel sign-off.

## Overlapping open PRs (do not assume merged)

| PR | Title | Notes |
|---|---|---|
| #13 | Rebrand to evergreen Florida county tax deed lookup | Pending; leaves `$149` checkout untouched per its body |
| #12 | Deepen thin tax-sale guides and correct clerk-rule gaps | Content quality |
| #11 | Convert taxdeedpack.com into an evergreen tax sale guide hub | Content/IA |
| #10 | Expand tax deed research content for AdSense quality | Content; AdSense prep |
| #9 | Keep the not found page out of Google | SEO/noindex |
| #8 | Label past Florida tax deed sales and add county rule pages | Content |
| #2 | Tax Deed Due Diligence Research Pack storefront | Draft storefront |

## Live vs repo

Fetched live `https://taxdeedpack.com/` on 2027-01-01. Live HTML is **ahead of `main`**: evergreen “US tax sale reference” IA, different Terms/Privacy wording, live Terms liability cap “one hundred dollars” while product price remains $149, Privacy mentions AdSense preparation. Repo `main` still uses the Research Pack storefront copy with liability limited to amount paid. Repo-side hold/consent fixes are in this branch; **live-only content must be ported or re-applied after deploy approval** (owner/Cloudflare Pages or GitHub Pages publish path).

## Customer data submitted and storage (no customer payloads in this PR)

| Data | Collected when | Storage / processor |
|---|---|---|
| Buyer name, email | Order form (when not held) | FormSubmit email to operator inbox; Stripe `prefilled_email` |
| Property address and/or APN, county, state, sections, referral, acknowledgments | Order form (when not held) | FormSubmit email; Stripe Payment Link custom fields / `client_reference_id` |
| Card data | Stripe Checkout / Payment Link | Stripe only (not stored by site code) |
| Contact name, email, message | `/contact/` | FormSubmit email |
| Order rows / referrals / webhook ids | Worker `/api/checkout` path if deployed | Cloudflare D1 (`worker/schema.sql`) |
| PDF bytes | Worker or ADMINJ GitHub fulfillment | Generated in memory / emailed via Resend; ADMINJ may keep Actions artifacts |
| Ops token | `ops.html` | Browser `sessionStorage` key `jiv_ops_token` |
| Analytics | After Accept only on this branch | GA4, GoatCounter, Cloudflare Web Analytics |

No live customer records, emails, or card data are included in this PR.

## Issue table

| domain | exact URL | observed issue | priority | current evidence (short quotes, file paths) | fix made | test results | unresolved requirement / owner |
|---|---|---|---|---|---|---|---|
| taxdeedpack.com | https://taxdeedpack.com/order.html | Personalized $149 paid reports/checkout active without counsel review of licensing, appraisal/title/broker/legal-advice boundaries, scope, refunds, liability cap, checkout path, and processors | P0 | Live and repo order form “Pay $149 with Stripe”; `site/assets/js/config.js` Payment Link `buy.stripe.com/28E5kE0jS9ole87d6wb3r1u`; FormSubmit intake before pay | Reversible `LEGAL_HOLD_PAID_REPORTS` / `window.LEGAL_HOLD_PAID_REPORTS=true`; order UI disabled with neutral “Paid reports are paused” notice; JS blocks submit/Stripe/FormSubmit; Worker checkout/fulfill/resend/simulate refuse when `LEGAL_HOLD_PAID_REPORTS=1`; GitHub fulfill script refuses; schema.org Offer set `OutOfStock`; CTAs rewritten to “Paid reports” | Hold unit tests pass; manual/local order page shows pause; consent+a11y scripts run (see Test results) | Counsel review before clearing flag — **counsel** / deploy decision — **Joshua** |
| taxdeedpack.com | https://taxdeedpack.com/terms.html (live) vs repo `site/terms.html` | Liability cap inconsistency: live Terms “exceed one hundred dollars” while product is $149; repo Terms used amount paid ($149). Unpublished `legal/PROPERTY_RESEARCH_SERVICES_AGREEMENT.md` §14 uses amount paid | P0 | Live quote: “In no event will liability for any claim exceed one hundred dollars.” Repo/agreement: amount actually paid / “For a report purchased for $149, the contractual liability cap is therefore $149” | Repo Terms clarify amount-paid cap for a $149 order, note the live $100 inconsistency as unresolved, note nonwaivable rights, and state paid packs are paused | Legal-pages check confirms pause + cap note present on branch | Counsel must choose/reconcile cap language and port to live — **counsel** |
| taxdeedpack.com | https://taxdeedpack.com/terms.html#refunds | Refunds “only when no PDF has been generated”; homepage schema `MerchantReturnNotPermitted`; consumer nonwaivable rights not reviewed | P0 | `site/terms.html` refunds section; `site/index.html` MerchantReturnNotPermitted | Refund copy now references Stripe processor and nonwaivable rights caveat; hold prevents new paid sales meanwhile | Legal-pages check OK on branch | Refund/consumer-law review — **counsel** |
| taxdeedpack.com | https://taxdeedpack.com/privacy.html | Privacy understated processors vs actual path (FormSubmit before Stripe; GA4 cookies while policy once implied limited cookies); retention open-ended; no consent UI on live/main | P0 | Live Privacy discloses FormSubmit for orders + GA4 + AdSense prep; repo main previously said GoatCounter/no ad cookies while loading GA4 ungated | Privacy updated for consent gating, processor map, hold behavior, open retention; analytics gated in `consent.js` | Consent test on local branch: no gtag/goat/cf before accept; after reject still none; after accept loads | Certified CMP if personalized ads in EEA/UK/CH — **Joshua**; retention/deletion schedule — **counsel**/**Joshua**; DPA review FormSubmit/Stripe/Resend/GitHub — **counsel** |
| taxdeedpack.com | https://taxdeedpack.com/order.html + Worker | Dual checkout paths: live Payment Link+FormSubmit vs undeployed Worker `/api/checkout`+D1+Resend; success page did not poll Worker; Payment Link webhooks not wired in repo | P0 | README Worker flow vs `config.js` Payment Link; `wrangler.toml` `database_id = "REPLACE_WITH_D1_DATABASE_ID"` | Both paths held; report documents architecture | Worker hold covered by code review + config var; no deploy | Qualified engineer to document/finish one checkout architecture before re-enable — **qualified engineer** + **counsel** |
| taxdeedpack.com | Paid deliverable (PDF) | Deliverable claims sourced research; generator still stubs many fields `NOT VERIFIED`; SOURCE_TRACEABILITY footnotes not implemented in PDF builder; licensing/advice boundaries unreviewed | P0 | `worker/src/lib/public-data.ts` stub behavior; `legal/SOURCE_TRACEABILITY.md` vs `worker/src/lib/pdf.ts` | Hold on personalized paid reports; factual auction/guide pages preserved | Sample PDF scripts still runnable for internal review; not customer-facing while held | Counsel + qualified review of product claims before re-enable — **counsel** |
| taxdeedpack.com | sitewide analytics | GA4 `G-702DE55215`, GoatCounter, Cloudflare beacon loaded without consent on live and prior main | P1 | Inline gtag/goat/beacon on HTML pages | Removed ungated tags; `consent.js` Consent Mode defaults denied; Accept/Reject equal; Cookie settings withdraw; GPC treated as reject; `page_location` without query string | Playwright consent test (local+live recording) — see Test results | Real EEA geo-IP not simulated — noted; Google-certified CMP unresolved if ads added — **Joshua** |
| taxdeedpack.com | `site/assets/img/*` | Stock/illustrative photos lack written license proof in repo; image-policy attribution ≠ permission | P1 | `license-manifest.csv`; `site/image-policy.html` | Manifest recorded; no mass deletion (preserve evidence); photos left in place pending rights proof | Manifest generated | Replace/remove unproven photos or obtain licenses — **Joshua** / rights review |
| taxdeedpack.com | Public auction/guide pages | Factual public-record research pages | monitor | Auction/guide HTML with clerk/statute links | **Preserved** (no sitewide disable) | Link check on changed legal/order pages | Ongoing primary-source dating — **Joshua** |
| taxdeedpack.com | Accessibility | WCAG 2.2 AA target; prior no automated a11y gate | P1 | Brief requirement | axe-core on home/order/terms; fixed light-surface kicker/fine contrast; disclaimer region keyboard-focusable | Automated scan: **no finding** on home, order, terms | Manual AT/screen reader — **Joshua**; automation ≠ conformance |
| taxdeedpack.com | Contact / LLC naming | Operator named Joshua Israel Ventures LLC | monitor | Terms/Privacy/footer | **no finding** on LLC naming presence on legal pages checked | Legal-pages check | Brand/DBA/trademark clearance — **counsel** |
| taxdeedpack.com | Ads.txt / AdSense | Live Privacy mentions AdSense prep; this branch has no adsbygoogle | monitor | Live privacy advertising section; repo HTML has no `adsbygoogle` | Left ads disabled; privacy states branch has no ad tags | Consent test: no pagead2/adsbygoogle before/after reject | Do not enable personalized EEA ads without certified CMP — **Joshua** |
| taxdeedpack.com | CAN-SPAM / outreach | N/A this sprint | monitor | No outreach sent | **no finding** — no emails/campaigns sent during sprint | n/a | Suppression/sender review before outreach — **Joshua** |
| taxdeedpack.com | robots/source terms for third parties | Light fetch of own domain only for live compare | monitor | Own URLs fetched | **no finding** for aggressive scraping this sprint | n/a | Keep requests light — **Joshua** |

## Test results

| Check | Command / method | Result |
|---|---|---|
| Unit / compliance | `npm test`, `npm run typecheck`, `npm run compliance:scan` | **pass** (21 tests); typecheck pass; compliance scan pass on 44 site files |
| Legal hold | `tests/legal-hold.test.ts` | **pass** |
| Consent (US + EEA-like locales; GPC) | `npm run check:consent` (`scripts/consent-check.mjs`) vs local `serve` + live | **Local branch: no finding** (zero nonessential before consent / after reject / after withdraw / with Sec-GPC; Accept loads analytics). **Live site still loads ungated GA4/GoatCounter/CF** (live ahead / not yet on this branch). **Real geo-IP cannot be simulated** — locale/timezone only |
| Accessibility | `npm run check:a11y` axe-core on `/`, `/order.html`, `/terms.html` | **no finding** |
| Legal pages | `npm run check:legal-pages` | **no finding** |
| License manifest | `license-manifest.csv` | Completed; most images **none found** for proof |
| Link check (changed pages) | HEAD/GET local order/terms/privacy internal hrefs | **no finding** for checked local links |
| Build/site serve | `npx serve site -l 4173` | Used for local consent/a11y |
| Deploy / wrangler publish | **Not run** (forbidden) | n/a |

## Reversible hold controls

| Control | Location | Clear by |
|---|---|---|
| `window.LEGAL_HOLD_PAID_REPORTS` | `site/assets/js/legal-hold.js` | Set `false` after approval |
| `legalHoldPaidReports` | `site/assets/js/config.js` | Follows legal-hold.js |
| `LEGAL_HOLD_PAID_REPORTS=1` | `wrangler.toml` `[vars]` | Set `"0"` after approval (still requires deploy approval) |
| Env check | `scripts/fulfill-github-order.ts` | Unset env / set false |

## Unresolved (owners)

1. **Counsel**: licensing / appraisal / title / broker / legal-advice boundaries; refund and liability cap ($100 vs $149); nonwaivable consumer rights; processor DPAs; when to lift hold.
2. **Joshua**: deploy approval; live-vs-repo port; image license proofs; AdSense/CMP decision; retention schedule operations.
3. **Qualified engineer**: single checkout architecture (Payment Link vs Worker+D1); webhook/fulfillment alignment; purge/retention tooling.


## 1 Jan 2027 update — no on-site Stripe payment

Owner instruction: TaxDeedPack must not take payment through Stripe. Live evergreen guide hub (`cursor/evergreen-guide-hub-6e1d`) was merged into this branch so deploy does not regress live IA.

| domain | exact URL | observed issue | priority | evidence | fix made | test results | owner |
|---|---|---|---|---|---|---|---|
| taxdeedpack.com | /order | On-site Stripe Payment Link / Worker checkout | P0 | prior `buy.stripe.com` Payment Link + `/api/checkout` | Replaced with FormSubmit request form; Worker `/api/checkout` disabled (returns form URL); CTAs → Request a report; terms/privacy manual quote/invoice | grep/site tests; screenshots | Joshua / counsel |
