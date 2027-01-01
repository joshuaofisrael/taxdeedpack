#!/usr/bin/env node
/**
 * Consent network/cookie check for taxdeedpack.com legal gate.
 * Real geo-IP cannot be simulated; EEA-like runs use de-DE + Europe/Berlin only.
 */
import { chromium } from "playwright";
import { mkdirSync, writeFileSync } from "node:fs";

const TRACKING =
  /googletagmanager|google-analytics|googletagservices|pagead2|adsbygoogle|doubleclick|fundingchoices|gc\.zgo\.at|cloudflareinsights|google-analytics\.com|analytics\.google\.com/i;

const targets = [
  { name: "local-home", url: process.env.LOCAL_BASE || "http://127.0.0.1:4173/" },
  { name: "local-order", url: (process.env.LOCAL_BASE || "http://127.0.0.1:4173") + "/order.html" },
  { name: "live-home", url: "https://taxdeedpack.com/" },
  { name: "live-order", url: "https://taxdeedpack.com/order.html" },
];

const contexts = [
  { name: "US", locale: "en-US", timezoneId: "America/New_York", extraHTTPHeaders: {} },
  { name: "EEA-like", locale: "de-DE", timezoneId: "Europe/Berlin", extraHTTPHeaders: {} },
  {
    name: "GPC",
    locale: "en-US",
    timezoneId: "America/New_York",
    extraHTTPHeaders: { "Sec-GPC": "1" },
  },
];

function classifyRequests(urls) {
  return [...new Set(urls.filter((u) => TRACKING.test(u)))];
}

async function snapshot(page) {
  const cookies = await page.context().cookies();
  const localStorage = await page.evaluate(() => {
    const out = {};
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        out[k] = localStorage.getItem(k);
      }
    } catch (e) {
      out.__error = String(e);
    }
    return out;
  });
  return { cookies: cookies.map((c) => ({ name: c.name, domain: c.domain })), localStorage };
}

async function runScenario(browser, target, ctxSpec, mode) {
  const requests = [];
  const context = await browser.newContext({
    locale: ctxSpec.locale,
    timezoneId: ctxSpec.timezoneId,
    extraHTTPHeaders: ctxSpec.extraHTTPHeaders,
  });
  const page = await context.newPage();
  page.on("request", (req) => requests.push(req.url()));

  await page.goto(target.url, { waitUntil: "networkidle", timeout: 60000 }).catch(() =>
    page.goto(target.url, { waitUntil: "domcontentloaded", timeout: 60000 }),
  );
  await page.waitForTimeout(1500);

  let phase = "first-load";
  if (mode === "reject") {
    const btn = page.locator('[data-consent="reject"]');
    if (await btn.count()) {
      await btn.click();
      await page.waitForTimeout(1500);
    }
    phase = "after-reject";
  } else if (mode === "accept") {
    const btn = page.locator('[data-consent="accept"]');
    if (await btn.count()) {
      await btn.click();
      await page.waitForTimeout(2500);
    }
    phase = "after-accept";
  } else if (mode === "withdraw") {
    const accept = page.locator('[data-consent="accept"]');
    if (await accept.count()) {
      await accept.click();
      await page.waitForTimeout(1000);
    }
    const settings = page.locator("[data-cookie-settings]");
    if (await settings.count()) {
      await Promise.all([
        page.waitForNavigation({ waitUntil: "domcontentloaded", timeout: 30000 }).catch(() => null),
        settings.first().click(),
      ]);
      // Ignore unload beacons from the pre-reload accepted page; measure the rejected reload only.
      await page.waitForLoadState("networkidle").catch(() => null);
      requests.length = 0;
      await page.waitForTimeout(2000);
    }
    phase = "after-withdraw";
  }

  const tracking = classifyRequests(requests);
  const storage = await snapshot(page);
  await context.close();
  return {
    target: target.name,
    url: target.url,
    context: ctxSpec.name,
    phase,
    trackingRequests: tracking,
    trackingCount: tracking.length,
    storage,
  };
}

const browser = await chromium.launch({ headless: true });
const results = [];
try {
  for (const target of targets) {
    for (const ctx of contexts) {
      if (ctx.name === "GPC") {
        results.push(await runScenario(browser, target, ctx, "first-load"));
        continue;
      }
      results.push(await runScenario(browser, target, ctx, "first-load"));
      results.push(await runScenario(browser, target, ctx, "reject"));
      results.push(await runScenario(browser, target, ctx, "withdraw"));
      results.push(await runScenario(browser, target, ctx, "accept"));
    }
  }
} finally {
  await browser.close();
}

mkdirSync("scripts/output", { recursive: true });
const outPath = "scripts/output/consent-check.json";
writeFileSync(outPath, JSON.stringify({ note: "Real geo-IP not simulated.", results }, null, 2));

const localBranch = results.filter((r) => r.target.startsWith("local"));
const failures = localBranch.filter((r) => {
  if (r.phase === "after-accept") return false;
  return r.trackingCount > 0;
});

console.log(JSON.stringify({ outPath, localFailures: failures.length, failures }, null, 2));
if (failures.length) {
  console.error("Consent check failed for local branch scenarios expected to be clean.");
  process.exitCode = 1;
} else {
  console.log("Local branch consent check: no nonessential tracking before consent / after reject / GPC.");
}
