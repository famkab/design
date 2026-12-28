// Day or night, remembered in the reader's own browser. Runs first, so the page never flashes the wrong one.
try { if (localStorage.getItem("theme") === "night") document.documentElement.dataset.theme = "night"; } catch {}
