import { findAll, once } from "./dom.js";

/* Without script every year is listed. With it, one year is shown at a time. */
export function initMonthPickers(root) {
  for (const panel of findAll(root, ".hm-month-picker__panel")) {
    if (!once(panel, "month-picker")) continue;
    const years = [...panel.querySelectorAll(".hm-month-picker__year")];
    // Listed with the newest first, which suits a page without script.
    const [first, last] = [years[0], years.at(-1)].map((year) => Number(year?.querySelector(".hm-month-picker__year-header > span")?.textContent));
    if (first > last) years.reverse();
    const current = years.findIndex((year) => year.querySelector("[aria-current]"));

    const show = (index) => {
      years.forEach((year, position) => {
        year.hidden = position !== index;
        for (const button of year.querySelectorAll("[data-hm-year-step]")) {
          button.disabled = !years[position + Number(button.dataset.hmYearStep)];
        }
      });
    };

    panel.addEventListener("click", (event) => {
      const button = event.target.closest("[data-hm-year-step]");
      if (!button) return;
      const step = button.dataset.hmYearStep;
      const index = years.indexOf(button.closest(".hm-month-picker__year")) + Number(step);
      show(index);
      const same = years[index].querySelector(`[data-hm-year-step="${step}"]`);
      (same.disabled ? years[index].querySelector("a, button:not(:disabled)") : same)?.focus();
    });

    show(current === -1 ? years.length - 1 : current);
  }
}
