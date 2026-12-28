// Runs axe (WCAG 2.2 A and AA) on every page, in day and night mode, at desktop and phone width.
// Uses Chrome. Set CHROME_PATH if it is somewhere unusual.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";
import { root, prefix, pages, address } from "./pages.mjs";

const axe = readFileSync(createRequire(import.meta.url).resolve("axe-core/axe.min.js"), "utf8");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".webp": "image/webp", ".png": "image/png", ".woff2": "font/woff2", ".xml": "text/xml" };
const server = createServer((req, res) => {
  let file = decodeURIComponent(req.url.split("?")[0]).slice(prefix.length);
  if (file === "" || file.endsWith("/")) file += "index.html";
  if (!existsSync(join(root, file))) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" }).end(readFileSync(join(root, file)));
}).listen(0);
const base = `http://localhost:${server.address().port}`;
const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" });
const problems = [];
for (const theme of ["day", "night"]) for (const width of [1280, 390]) {
  const context = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce", bypassCSP: true });
  await context.addInitScript((t) => localStorage.setItem("theme", t), theme);
  const page = await context.newPage();
  page.on("pageerror", (error) => problems.push(`script error: ${error.message}`));
  for (const file of pages) {
    await page.goto(base + address(file));
    await page.addScriptTag({ content: axe });
    const { violations } = await page.evaluate(() => axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] }));
    for (const v of violations) problems.push(`${file} (${theme}, ${width}px): ${v.help}, for example ${v.nodes[0].target.join(" ")}`);
    if (await page.evaluate(() => document.documentElement.scrollWidth > innerWidth)) problems.push(`${file} (${width}px): scrolls sideways`);
  }
  await context.close();
}
await browser.close(); server.close();
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`Accessibility: nothing found on ${pages.length} pages, day and night, desktop and phone.`);
