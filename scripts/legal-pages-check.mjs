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
const config = readFileSync("site/assets/js/config.js", "utf8");
const worker = readFileSync("worker/src/index.ts", "utf8");
const manifest = readFileSync("license-manifest.csv", "utf8");
const report = readFileSync("LEGAL_GATE_REPORT.md", "utf8");

check("hold-flag-true", hold.includes("LEGAL_HOLD_PAID_REPORTS = true"), "legal-hold.js enabled");
check("request-form", order.includes('id="request-form"') && order.includes("formsubmit.co"), "order page is FormSubmit request form");
check("request-ack", order.includes("request_ack") && /quote request, not a purchase/i.test(order), "acknowledgment present");
check("quote-wording", order.includes("Request a quote") && order.includes("TaxDeedPack quote request") && order.includes("Get a quote"), "quote-request wording on order page");
check("no-fixed-149", !/\$149/.test(order + terms), "no $149 fixed-price claim on order/terms");
check("no-stripe-link", !/buy\.stripe\.com/i.test(order + config), "no Payment Link in order/config");
check("worker-checkout-disabled", /On-site checkout is disabled/.test(worker), "Worker checkout disabled with form pointer");
check("terms-manual-quote", /quoted after review/i.test(terms) && !/Payment is collected by Stripe/i.test(terms), "terms describe manual quote/invoice");
check("privacy-no-stripe-checkout", !/before you continue to Stripe/i.test(privacy), "privacy does not describe Stripe checkout");
check("consent-defaults-denied", consent.includes('analytics_storage: "denied"'), "Consent Mode defaults denied");
check("license-manifest", manifest.includes("none found"), "license-manifest.csv present");
check("gate-report", report.includes("LEGAL_HOLD"), "LEGAL_GATE_REPORT.md present");

mkdirSync("scripts/output", { recursive: true });
writeFileSync("scripts/output/legal-pages-check.json", JSON.stringify(checks, null, 2));

const failed = checks.filter((c) => !c.ok);
if (failed.length) {
  console.error(`Legal pages check failed: ${failed.length}`);
  process.exitCode = 1;
} else {
  console.log("Legal pages check: no finding.");
}
