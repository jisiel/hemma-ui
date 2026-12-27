import { findAll, once } from "./dom.js";

/* Without script every year is listed. With it, one year is shown at a time. */
export function initPeriods(root) {
  for (const panel of findAll(root, ".hm-period__panel")) {
    if (!once(panel, "period")) continue;
    const years = [...panel.querySelectorAll(".hm-period__year")];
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
      const index = years.indexOf(button.closest(".hm-period__year")) + Number(step);
      show(index);
      const same = years[index].querySelector(`[data-hm-year-step="${step}"]`);
      (same.disabled ? years[index].querySelector("a, button:not(:disabled)") : same)?.focus();
    });

    show(current === -1 ? years.length - 1 : current);
  }
}
