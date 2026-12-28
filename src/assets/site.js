const root = document.documentElement;
const themeButton = document.querySelector(".dd-switch");
const label = () => themeButton.setAttribute("aria-label", root.dataset.theme === "night" ? "Switch to day" : "Switch to night");
label();
themeButton.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "night" ? "day" : "night";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  label();
});

const burger = document.querySelector(".burger");
const openMenu = (open) => burger.setAttribute("aria-expanded", String(open));
burger.addEventListener("click", () => openMenu(burger.getAttribute("aria-expanded") !== "true"));
document.querySelector("#menu").addEventListener("click", (event) => { if (event.target.closest("a")) openMenu(false); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape" && burger.getAttribute("aria-expanded") === "true") { openMenu(false); burger.focus(); } });
