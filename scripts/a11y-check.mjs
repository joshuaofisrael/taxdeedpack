#!/usr/bin/env node
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const axeSource = require("axe-core").source;

const base = process.env.LOCAL_BASE || "http://127.0.0.1:4173";
const pages = [
  { name: "home", url: base + "/" },
  { name: "order", url: base + "/order.html" },
  { name: "terms", url: base + "/terms.html" },
];

const browser = await chromium.launch({ headless: true });
const results = [];
try {
  for (const pageInfo of pages) {
    const page = await browser.newPage();
    await page.goto(pageInfo.url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.addScriptTag({ content: axeSource });
    const axe = await page.evaluate(async () => {
      // eslint-disable-next-line no-undef
      return await axe.run(document, {
        runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
      });
    });
    results.push({
      name: pageInfo.name,
      url: pageInfo.url,
      violations: axe.violations.map((v) => ({
        id: v.id,
        impact: v.impact,
        description: v.description,
        nodes: v.nodes.length,
        helpUrl: v.helpUrl,
        samples: v.nodes.slice(0, 3).map((n) => n.target),
      })),
      passes: axe.passes.length,
    });
    await page.close();
  }
} finally {
  await browser.close();
}

mkdirSync("scripts/output", { recursive: true });
writeFileSync("scripts/output/a11y-check.json", JSON.stringify(results, null, 2));

let total = 0;
for (const r of results) {
  total += r.violations.length;
  console.log(
    `${r.name}: ${r.violations.length ? r.violations.length + " violation(s)" : "no finding"}`,
  );
  for (const v of r.violations) {
    console.log(`  - [${v.impact}] ${v.id}: ${v.description} (${v.nodes} nodes)`);
  }
}
if (total === 0) {
  console.log("Accessibility automated scan: no finding on home, order, terms.");
}
process.exitCode = 0; // report honestly; do not fail CI solely on axe in this gate
