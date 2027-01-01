#!/usr/bin/env node
import { readFileSync, mkdirSync, writeFileSync } from "node:fs";

const checks = [];

function check(name, ok, detail) {
  checks.push({ name, ok, detail });
  console.log(`${ok ? "PASS" : "FAIL"} ${name}: ${detail}`);
}

const order = readFileSync("site/order.html", "utf8");
const terms = readFileSync("site/terms.html", "utf8");
const privacy = readFileSync("site/privacy.html", "utf8");
const hold = readFileSync("site/assets/js/legal-hold.js", "utf8");
const consent = readFileSync("site/assets/js/consent.js", "utf8");
const manifest = readFileSync("license-manifest.csv", "utf8");
const report = readFileSync("LEGAL_GATE_REPORT.md", "utf8");

check("hold-flag-true", hold.includes("LEGAL_HOLD_PAID_REPORTS = true"), "legal-hold.js enabled");
check("order-pause-copy", order.includes("Paid reports are paused"), "order.html pause notice");
check("order-form-present", order.includes('id="order-form"'), "order URL/form kept alive");
check("terms-cap-note", /\$149/.test(terms) && /one hundred|\$100|inconsistency/i.test(terms), "terms notes $149 and $100 inconsistency");
check("terms-hold", /paused/i.test(terms), "terms states paid packs paused");
check("privacy-consent", /Accept/i.test(privacy) && /Reject/i.test(privacy) && /GPC|Global Privacy Control/i.test(privacy), "privacy matches consent behavior");
check("privacy-processors", /FormSubmit/i.test(privacy) && /Stripe/i.test(privacy), "privacy names FormSubmit and Stripe");
check("consent-defaults-denied", consent.includes('analytics_storage: "denied"') && consent.includes("ad_storage: \"denied\""), "Consent Mode defaults denied");
check("consent-gpc", consent.includes("globalPrivacyControl"), "GPC handled");
check("consent-strip-query", consent.includes("page_location") && consent.includes("pathname"), "analytics page_location strips query");
check("license-manifest", manifest.split("\n").length > 5 && manifest.includes("none found"), "license-manifest.csv present");
check("gate-report", report.includes("LEGAL_HOLD") && report.includes("Customer data"), "LEGAL_GATE_REPORT.md present");
check(
  "no-ungated-gtag-in-order",
  !order.includes("googletagmanager.com/gtag/js"),
  "order.html has no ungated gtag script tag",
);

mkdirSync("scripts/output", { recursive: true });
writeFileSync("scripts/output/legal-pages-check.json", JSON.stringify(checks, null, 2));

const failed = checks.filter((c) => !c.ok);
if (failed.length) {
  console.error(`Legal pages check failed: ${failed.length}`);
  process.exitCode = 1;
} else {
  console.log("Legal pages check: no finding.");
}
