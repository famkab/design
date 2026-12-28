import { readdirSync } from "node:fs";
export const root = "_site";
export const prefix = (process.env.PATH_PREFIX || "/").replace(/\/?$/, "/");
export const pages = readdirSync(root, { recursive: true }).filter((f) => f.endsWith(".html")).sort();
// _site/work/index.html is served at /work/
export const address = (file) => prefix + file.replace(/index\.html$/, "");
