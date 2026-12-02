// Photographs each glass object from the dev-only /lab/glass page into public/glass/*.png.
// Usage: pnpm dev -p 3200 (in another shell), then: node scripts/render-glass.mjs
// The site only ships these still images — zero 3D cost at runtime.

import { chromium } from "playwright-core";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "..", "public", "glass");
const BASE = process.env.LAB_URL ?? "http://localhost:3200/lab/glass";
const OBJECTS = (process.argv[2] ?? "factory,container,chat,sheet,gauge,shield,sun,mail").split(",");

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH ?? "/usr/bin/google-chrome",
  headless: true,
  args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"],
});
for (const o of OBJECTS) {
  const page = await browser.newPage({ viewport: { width: 900, height: 900 } });
  await page.goto(`${BASE}?o=${o}`, { waitUntil: "networkidle" });
  await page.waitForFunction(() => window.__glassReady === true, null, { timeout: 120_000 });
  await page.waitForTimeout(600);
  await page.screenshot({ path: path.join(OUT, `${o}.png`), clip: { x: 0, y: 0, width: 900, height: 900 }, timeout: 180_000 });
  console.log("rendered", o);
  await page.close();
}
await browser.close();
