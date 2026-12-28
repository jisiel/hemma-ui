/* Behaviour for the catalogue itself. Not part of Hemma UI. */
document.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-copy]");
  if (!button) return;
  const code = button.parentElement.querySelector("code");
  try {
    await navigator.clipboard.writeText(code.textContent);
    button.textContent = "Copied";
  } catch {
    getSelection().selectAllChildren(code);
    button.textContent = "Selected";
  }
  setTimeout(() => (button.textContent = "Copy"), 2000);
});

/* Forms in the examples have nowhere to go. */
document.addEventListener("submit", (event) => {
  if (event.target.method === "dialog") return;
  event.preventDefault();
});

document.addEventListener("click", (event) => {
  const link = event.target.closest('.cat-example__preview a[href="#"]');
  if (link) event.preventDefault();
});

/* The menu on small screens opens where it was left, also on the next page, with the current page in sight. */
const menu = document.querySelector(".cat-mobile-nav");
const MENU_KEY = "catalogue-menu";

function menuPosition(value) {
  try {
    if (value === undefined) return sessionStorage.getItem(MENU_KEY);
    sessionStorage.setItem(MENU_KEY, value);
  } catch {
    // Storage can be blocked. The menu then opens at the current page.
  }
  return null;
}

// Closing the menu also moves its content to the top, which is not a place that someone left it at.
menu?.addEventListener("scroll", () => menu.open && menuPosition(Math.round(menu.scrollTop)));
menu?.addEventListener("toggle", () => {
  if (!menu.open) return;
  menu.scrollTop = Number(menuPosition()) || 0;
  const current = menu.querySelector(".cat-nav [aria-current]");
  if (!current) return;
  const [place, frame] = [current.getBoundingClientRect(), menu.getBoundingClientRect()];
  if (place.top < frame.top + 56 || place.bottom > frame.bottom) current.scrollIntoView({ block: "center" });
});

/* A preview of a page is as high as the page in it. The narrow and wide ones keep a fixed height, like a screen.
   The height is remembered, so that the text below does not move the next time. */
const heightKey = (frame) => `catalogue-height ${frame.clientWidth} ${frame.getAttribute("src")}`;
for (const frame of document.querySelectorAll(".cat-frame:not(.cat-frame--narrow, .cat-frame--wide)")) {
  let width = 0;
  try {
    const height = Number(sessionStorage.getItem(heightKey(frame)));
    if (height) frame.style.height = `${height}px`;
  } catch {
    // Storage can be turned off.
  }
  const fit = () => {
    const page = frame.contentDocument?.documentElement;
    if (!page || frame.contentDocument.URL === "about:blank") return;
    frame.style.height = "0";
    const height = page.scrollHeight;
    frame.style.height = `${height}px`;
    try {
      sessionStorage.setItem(heightKey(frame), String(height));
    } catch {
      // Storage can be turned off.
    }
  };
  frame.addEventListener("load", () => {
    fit();
    frame.contentDocument.fonts.ready.then(fit);
  });
  if (frame.contentDocument?.readyState === "complete") fit();
  new ResizeObserver(() => {
    if (frame.clientWidth === width) return;
    width = frame.clientWidth;
    requestAnimationFrame(fit); // Not at once, since a height set while measuring is an error in Safari.
  }).observe(frame);
}

/* The theme menu. The theme can also change on the page for the theme setting, or in another tab. */
const themeItems = document.querySelectorAll("[data-cat-theme]");
const markTheme = () => {
  for (const item of themeItems) item.setAttribute("aria-pressed", String(item.dataset.catTheme === Hemma.getTheme()));
};
for (const item of themeItems) item.addEventListener("click", () => Hemma.setTheme(item.dataset.catTheme));
new MutationObserver(markTheme).observe(document.documentElement, { attributeFilter: ["data-theme"] });
markTheme();
