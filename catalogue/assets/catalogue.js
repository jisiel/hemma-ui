/* Behaviour for the catalogue itself. Not part of Hemma UI. */
const spoken = document.createElement("p");
spoken.className = "hm-visually-hidden";
spoken.setAttribute("role", "status");
document.body.append(spoken);

async function copy(code) {
  try {
    await navigator.clipboard.writeText(code.textContent);
    return true;
  } catch {
    // Without https the clipboard is closed, as on a phone that opens the catalogue on a computer at home.
    getSelection().selectAllChildren(code);
    const copied = document.execCommand("copy");
    if (copied) getSelection().removeAllRanges();
    return copied;
  }
}

document.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-copy]");
  if (!button) return;
  const copied = await copy(button.closest(".cat-block").querySelector("code"));
  spoken.textContent = copied ? "Copied" : "The code is selected, so that you can copy it";
  button.toggleAttribute("data-copied", copied);
  setTimeout(() => {
    button.removeAttribute("data-copied");
    spoken.textContent = "";
  }, 2000);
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
  if (place.top < frame.top + 56 || place.bottom > Math.min(frame.bottom, innerHeight)) current.scrollIntoView({ block: "center" });
});

/* The next page takes the place of the open menu at once. Fading one into the other looks like a flash. */
window.addEventListener("pageswap", ({ viewTransition }) => {
  if (!menu?.open || !viewTransition) return;
  viewTransition.ready.catch(() => {}); // Safari reports a skipped transition as an error.
  viewTransition.skipTransition();
});

/* Going back leads to the page, not to its open menu. */
window.addEventListener("pagehide", () => menu && (menu.open = false));

/* A preview of a page is as high as the page in it. The others keep a fixed height, like a screen.
   The height is remembered, so that the text below does not move the next time. */
const heightKey = (frame) => `catalogue-height ${frame.clientWidth} ${frame.getAttribute("src")}`;
for (const frame of document.querySelectorAll(".cat-frame:not(.cat-frame--narrow, .cat-frame--computer)")) {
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
  // More content after a press, as when a card moves on a board.
  const grow = () => {
    const page = frame.contentDocument.documentElement;
    new MutationObserver(() => {
      if (page.scrollHeight > page.clientHeight) frame.style.height = `${page.scrollHeight}px`;
    }).observe(page, { childList: true, subtree: true });
  };
  frame.addEventListener("load", () => {
    fit();
    frame.contentDocument.fonts.ready.then(fit);
    grow();
  });
  if (frame.contentDocument?.readyState === "complete" && frame.contentDocument.URL !== "about:blank") {
    fit();
    grow();
  }
  new ResizeObserver(() => {
    if (frame.clientWidth === width) return;
    width = frame.clientWidth;
    requestAnimationFrame(fit); // Not at once, since a height set while measuring is an error in Safari.
  }).observe(frame);
}
