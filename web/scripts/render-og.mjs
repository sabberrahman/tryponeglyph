// Renders the link-preview card (/lab/og) into the files Next.js serves as og/twitter images.
// JPEG, not PNG: WhatsApp drops preview images over ~300 KB, and the halftone PNG was 784 KB.
// Usage: pnpm dev -p 3200 (in another shell), then: node scripts/render-og.mjs
import { chromium } from "playwright-core";
import { copyFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const APP = path.join(HERE, "..", "src", "app");
const URL = process.env.OG_URL ?? "http://localhost:3200/lab/og";

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "/usr/bin/google-chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.goto(URL, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(800);
const out = path.join(APP, "opengraph-image.jpg");
await page.screenshot({ path: out, type: "jpeg", quality: 85, clip: { x: 0, y: 0, width: 1200, height: 630 } });
copyFileSync(out, path.join(APP, "twitter-image.jpg"));
console.log("wrote", out, "+ twitter-image.jpg");
await browser.close();
