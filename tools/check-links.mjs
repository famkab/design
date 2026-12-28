// Checks that every link, image, script and #anchor inside the built site leads somewhere.
import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { root, prefix, pages, address } from "./pages.mjs";

const read = (file) => readFileSync(join(root, file), "utf8");
const problems = [];
let checked = 0;
for (const page of pages) {
  for (const [, url] of read(page).matchAll(/<[a-z][^>]*?\s(?:href|src)="([^"]*)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(url)) continue;
    checked++;
    const { pathname, hash } = new URL(url, `http://site${address(page)}`);
    if (!pathname.startsWith(prefix)) { problems.push(`${page}: "${url}" leaves the site's folder`); continue; }
    let file = decodeURIComponent(pathname.slice(prefix.length));
    if (file === "" || file.endsWith("/")) file += "index.html";
    if (!existsSync(join(root, file))) problems.push(`${page}: "${url}" leads to a missing file`);
    else if (hash && file.endsWith(".html") && !read(file).includes(`id="${hash.slice(1)}"`)) problems.push(`${page}: nothing on the page is called "${hash}"`);
  }
}
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }
console.log(`Links: all ${checked} work, across ${pages.length} pages.`);
