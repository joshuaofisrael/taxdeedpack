import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = "site";

function walk(dir: string, files: string[] = []) {
  for (const entry of readdirSync(dir)) {
    const path = join(dir, entry);
    if (statSync(path).isDirectory()) walk(path, files);
    else if (path.endsWith(".html")) files.push(path);
  }
  return files;
}

function resolveTarget(fromFile: string, href: string): string | null {
  if (!href || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("#") || href.startsWith("//") || href.startsWith("/cdn-cgi/")) {
    return null;
  }
  const clean = href.split("#")[0].split("?")[0];
  if (!clean) return null;
  const base = clean.startsWith("/") ? join(ROOT, clean.slice(1)) : normalize(join(dirname(fromFile), clean));
  const candidates = [
    base,
    base + ".html",
    join(base, "index.html"),
  ];
  if (clean.endsWith("/")) candidates.unshift(join(base, "index.html"));
  return candidates.find((candidate) => existsSync(candidate) && statSync(candidate).isFile()) || "";
}

describe("internal links", () => {
  it("resolves every internal href to a file in site/", () => {
    const missing: string[] = [];
    for (const file of walk(ROOT)) {
      const html = readFileSync(file, "utf8");
      const hrefs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
      for (const href of hrefs) {
        const resolved = resolveTarget(file, href);
        if (resolved === "") missing.push(`${file} -> ${href}`);
      }
    }
    expect(missing).toEqual([]);
  });
});
