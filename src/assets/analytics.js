// Counting visits with GoatCounter. No cookies, and no one is followed around.
// What is counted, and the questions it answers, is in README.md under "What I can learn from it".
const code = document.currentScript?.dataset.code || document.querySelector("script[data-code]").dataset.code;
const isOff = () => { try { return localStorage.getItem("counting") === "off"; } catch { return false; } };

if (!isOff()) {
  const script = document.createElement("script");
  script.src = "https://gc.zgo.at/count.js";
  script.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  // count.js counts the page, and any link with data-goatcounter-click.
  script.addEventListener("load", watchForTheEnd);
  document.head.append(script);
}

// One count when someone reaches the end of a page that has data-read, after at least 20 seconds on it.
function watchForTheEnd() {
  const page = document.querySelector("main").dataset.read;
  const end = document.querySelector("#end");
  if (!page || !end) return;
  let atEnd = false, longEnough = false, counted = false;
  const count = () => {
    if (!atEnd || !longEnough || counted || isOff()) return;
    counted = true;
    window.goatcounter?.count?.({ path: `read-to-end-${page}`, title: `Read to the end: ${page}`, event: true });
  };
  setTimeout(() => { longEnough = true; count(); }, 20000);
  new IntersectionObserver((entries) => { atEnd = atEnd || entries.some((entry) => entry.isIntersecting); count(); }).observe(end);
}

const toggle = document.querySelector(".count-toggle");
if (toggle) {
  const show = () => {
    document.querySelector("#count-state").textContent = isOff() ? "Your visits are not being counted." : "Your visits are being counted.";
    toggle.textContent = isOff() ? "Turn counting on in this browser" : "Turn counting off in this browser";
  };
  toggle.addEventListener("click", () => {
    try { isOff() ? localStorage.removeItem("counting") : localStorage.setItem("counting", "off"); } catch {}
    show();
  });
  show();
}
