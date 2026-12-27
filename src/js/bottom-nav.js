/*
 * Safari ignores scroll-padding when it moves focus, which can leave the
 * focused control behind the fixed navigation.
 */
document.addEventListener("focusin", ({ target }) => {
  const nav = document.querySelector(".hm-bottom-nav");
  if (!nav || nav.contains(target) || target.closest("dialog, .hm-button--floating") || !target.matches(":focus-visible")) return;
  const limit = nav.getBoundingClientRect();
  if (limit.height === 0) return;
  // Waits for the browser's own scrolling.
  requestAnimationFrame(() => {
    const { top, bottom } = target.getBoundingClientRect();
    if (bottom > limit.top) window.scrollBy(0, Math.min(bottom - limit.top + 16, top));
  });
});
