// The site's address. On GitHub, deploy.yml fills these in, so the site works both at
// name.github.io/famkab-design and at your own domain, with nothing to change here.
export default {
  url: (process.env.SITE_URL || "http://localhost:8080").replace(/\/$/, ""),
};
