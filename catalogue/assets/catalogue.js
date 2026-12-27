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
