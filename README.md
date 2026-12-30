# famkab-design

My site: writing and work. Built with [Eleventy](https://www.11ty.dev/) and hosted on GitHub Pages. Every push to `main` builds the site, checks it, and puts it live. If a check fails, the live site stays as it was.

## Where things are

| To change | Open |
|---|---|
| Email, LinkedIn, counting, showing in search | `src/_data/site.json` |
| Home | `src/index.njk` |
| Work, and the Beeline page | `src/work/` |
| Posts | `src/writing/`, one file each |
| In the press | `src/press.njk` |
| Menu and footer, on every page | `src/_includes/base.njk` |
| Colours, fonts and layout | `src/assets/site.css` |

## Write a post

1. Open `src/writing/what-a-card-game-taught-me.md`, or copy it for a new post. The file name becomes the address.
2. Write under the second `---`.
3. When it is ready, set the date, which becomes the stamp at the top, and delete the line `draft: true`.

A draft stays off the live site. When the first post goes out, "writing" appears in the menu, the post appears on Home, and the bookmark card appears on Beeline. Reading times are counted from the words. The repository is public, so a draft that has been pushed can still be read on GitHub.

## See it on my computer

Needs [Node](https://nodejs.org/) 22 or newer. In the folder, run `npm install` once, then `npm start`, and open http://localhost:8080. Drafts show here.

## Before sharing the site

- [ ] Put my email in `src/_data/site.json`. Until then, the footer only shows LinkedIn
- [ ] Put my GoatCounter code in `src/_data/site.json`. Until then, nothing is counted
- [ ] Change `hideFromSearch` to `false` in `src/_data/site.json`, so search engines can find the site

## What I can learn from it

[GoatCounter](https://www.goatcounter.com/) counts visits, with no cookies. The privacy page explains it to readers and lets them turn it off.

| Question | What to look at |
|---|---|
| Which pages do people read? | Visits to each page |
| Where do they find me? | Referrers, such as LinkedIn or another blog |
| Do they come from a reader app? | The campaign called `feed` |
| Do they stay to the end? | `read-to-end-beeline` and `read-to-end-card-game-post`, beside visits to that page |
| Does Beeline lead people to my writing? | `beeline-to-card-game-post` |
| Do people check the press links? | Names starting `press-` |
| Do people get in touch? | `email` and `linkedin` |
| Do people want to follow along? | `feed` |

"To the end" means someone reached the last section after at least 20 seconds on the page.

**Reading the numbers.** Let the first month be the starting point, then compare later months with it. While visits are low, a few people can move a percentage a lot. Turn counting off in my own browsers from the privacy page.

**To count a new link,** add `data-goatcounter-click="a-short-name"` to it. For a new post, change `readToEnd` at the top of the file.
