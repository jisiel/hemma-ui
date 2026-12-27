import { delegate } from "./dom.js";

/* [data-hm-print] prints the page. Give the button hm-js-only and hm-no-print. */
delegate("click", "[data-hm-print]", () => window.print());
