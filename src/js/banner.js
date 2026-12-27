import { delegate } from "./dom.js";

delegate("click", "[data-hm-dismiss]", (event, button) => {
  const banner = button.closest(".hm-banner");
  if (!banner) return;
  // Focus would otherwise fall back to the top of the page.
  const main = banner.closest("main") ?? document.querySelector("main");
  banner.remove();
  if (main) {
    if (!main.hasAttribute("tabindex")) main.tabIndex = -1;
    main.focus({ preventScroll: true });
  }
});
