import { delegate } from "./dom.js";

delegate("click", "[data-hm-dismiss]", (event, button) => {
  const notice = button.closest(".hm-notice");
  if (!notice) return;
  // Focus would otherwise fall back to the top of the page.
  const main = notice.closest("main") ?? document.querySelector("main");
  notice.remove();
  if (main) {
    if (!main.hasAttribute("tabindex")) main.tabIndex = -1;
    main.focus({ preventScroll: true });
  }
});
