import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { HtmlBasePlugin } from "@11ty/eleventy";
import rss from "@11ty/eleventy-plugin-rss";

const words = (text) => (text || "").replace(/^---[\s\S]*?---/, "").replace(/<[^>]+>/g, " ").replace(/{[{%#][\s\S]*?[}%#]}/g, " ").split(/\s+/).filter(Boolean).length;

export default function (config) {
  config.addPlugin(HtmlBasePlugin);
  config.addPlugin(rss);
  config.addPassthroughCopy("src/assets");

  // A page with "draft: true" at the top shows while you work on it (npm start), and is left out of the real site.
  config.addPreprocessor("drafts", "*", (data) => {
    if (data.needsCounting && !data.site.goatcounter) return false;
    if (data.draft && process.env.ELEVENTY_RUN_MODE === "build") return false;
  });

  config.addCollection("posts", (api) => api.getFilteredByTag("post").sort((a, b) => b.date - a.date));
  config.addCollection("projects", (api) => api.getFilteredByTag("project").sort((a, b) => (a.data.order || 0) - (b.data.order || 0)));

  // Adds a short code to a file's address that changes when the file does, so browsers never show a new page with old styles.
  config.addFilter("fresh", (path) => `${path}?v=${createHash("sha256").update(readFileSync(`src${path}`)).digest("hex").slice(0, 8)}`);

  // Reading time, counted from the words on the page.
  config.addFilter("readingTime", (text) => `${Math.max(1, Math.round(words(text) / 230))} minute read`);
  config.addFilter("longDate", (date) => new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(date));
  config.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));
}

export const config = {
  dir: { input: "src", output: "_site" },
  pathPrefix: process.env.PATH_PREFIX || "/",
  markdownTemplateEngine: "njk",
  htmlTemplateEngine: "njk",
};
