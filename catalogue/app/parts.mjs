/*
 * Small functions that write the component markup for the example app, the way
 * macros do in a template language. The texts are written by us and not escaped.
 */
export const icon = (name, extra = "") => `{{icon ${name}${extra && ` ${extra}`}}}`;
export const mark = (state) => `<span class="hm-status-mark${{ done: " hm-status-mark--done", started: " hm-status-mark--started", overdue: " hm-status-mark--late" }[state] ?? ""}">${{ done: icon("check"), overdue: icon("exclamation") }[state] ?? ""}</span>`;
export const dot = (hue, waits = true) => `<span class="hm-dot${waits ? "" : " hm-dot--hollow"} hm-hue-${hue}"></span>`;

export function button(label, { icon: name, iconAfter, variant = "primary", href, className = "", attributes = 'type="submit"' } = {}) {
  const classes = `hm-button hm-button--${variant}${className && ` ${className}`}`;
  const content = `${name ? icon(name) : ""}<span>${label}</span>${iconAfter ? icon(iconAfter, "hm-icon--small") : ""}`;
  return href ? `<a class="${classes}" href="${href}">${content}</a>` : `<button class="${classes}" ${attributes}>${content}</button>`;
}

export function link(label, href, name, first = false) {
  const symbol = icon(name, "hm-icon--small");
  return `<a class="hm-link hm-link--action" href="${href}">${first ? `${symbol} ${label}` : `${label} ${symbol}`}</a>`;
}

/* Opens every page, with the way back on a page under another one. */
export const pageHeader = ({ back, title, text = "", actions = "" }) => `<header class="hm-page-header">
<div class="hm-page-header__text">
${back ? `<a class="hm-page-header__back" href="${back.href}">${icon("chevron-left")}${back.name}</a>\n` : ""}<h1 class="hm-title">${title}</h1>
${text && `<p>${text}</p>`}
</div>
${actions && `<div class="hm-page-header__actions">${actions}</div>`}
</header>`;

/* The answer of a page to understand at a glance, with the most important fact in a disc. */
export const summary = ({ label, value, text = "", disc, more = "" }) => `<section class="hm-summary" aria-label="Summary">
<div class="hm-summary__text">
<h2 class="hm-summary__value"><span class="hm-summary__label">${label}</span> ${value}</h2>
</div>
<p class="hm-disc${disc.chart ? " hm-disc--chart" : ""}"${disc.chart ? ` id="${disc.chart}"` : ""}><span class="hm-disc__fact">${disc.fact}</span> <span class="hm-disc__label">${disc.label}</span></p>
<div class="hm-summary__more">
${text && `<p>${text}</p>`}
${more}
</div>
</section>`;

export const toolMark = (hue, name, small = false) => `<span class="hm-tool-mark${small ? " hm-tool-mark--small" : ""} hm-hue-${hue}">${icon(name)}</span>`;

export function section(title, content, action = "") {
  const id = `${title.toLowerCase().replaceAll(" ", "-")}-heading`;
  const heading = `<h2 class="hm-section-title" id="${id}">${title}</h2>`;
  return `<section class="hm-stack" aria-labelledby="${id}">
${action ? `<div class="hm-section-header">${heading}${action}</div>` : heading}
${content}
</section>`;
}

export const banner = (title, text, tone, name, action = "") => `<div class="hm-banner hm-banner--prominent hm-tone-${tone}">
${icon(name)}
<div class="hm-banner__body"><p class="hm-banner__title">${title}</p><p>${text}</p></div>
${action}
</div>`;

/* A row with a time and a dot, a link to a page, or one that opens with more text. */
export function listItem({ state, time, hue, title, meta, end = "", href, details }) {
  const content = `${state ? mark(state) : ""}${time ? `<span class="hm-list-item__time">${time}</span>` : ""}${hue ? dot(hue) : ""}
<span class="hm-list-item__text"><span class="hm-list-item__title">${title}</span>${meta ? `<span class="hm-list-item__meta">${meta}</span>` : ""}</span>
${end}`;
  if (details) {
    return `<details class="hm-list-item"><summary class="hm-list-item__row">${content}${icon("chevron-down", "hm-icon--small")}</summary>
<div class="hm-list-item__details"><p>${details}</p></div></details>`;
  }
  if (href) return `<a class="hm-list-item" href="${href}"><span class="hm-list-item__row">${content}${icon("chevron-right", "hm-icon--small")}</span></a>`;
  return `<div class="hm-list-item${state === "done" ? " hm-list-item--done" : ""}"><div class="hm-list-item__row">${content}</div></div>`;
}

export const group = (title, rows, level = 3) => `<div data-app-group>
<h${level} class="hm-list__heading">${title}</h${level}>
<ul class="hm-list">
${rows.join("\n")}
</ul>
</div>`;

/* A shared dialog does the work, so the menu is only there with script. */
export const menu = (label, items) => `<details class="hm-menu hm-js-only">
<summary class="hm-menu__trigger">${icon("more")}<span class="hm-visually-hidden">${label}</span></summary>
<ul class="hm-menu__panel">
${items.map((item) => `<li><button class="hm-menu__item${item.danger ? " hm-menu__item--danger" : ""}" type="button" data-hm-dialog-open="${item.dialog}" data-hm-slot-name="${item.name}">${icon(item.icon)}${item.label}</button></li>`).join("\n")}
</ul>
</details>`;

/* The same calculation as in the guide. */
export function steps(value, max) {
  const count = max >= 2 && max <= 12 ? max : 10;
  let filled = Math.round((value / max) * count);
  if (value > 0) filled = Math.max(filled, 1);
  if (value < max) filled = Math.min(filled, count - 1);
  else filled = count;
  const level = (index) => (filled === 1 ? 10 : 1 + Math.round((9 * index) / (filled - 1)));
  const all = Array.from({ length: count }, (_, index) => `<span class="hm-progress__step"${index < filled ? ` data-level="${level(index)}"` : ""}></span>`);
  if (value > max) all.push('<span class="hm-progress__step hm-progress__step--over"></span>');
  return `<span class="hm-progress" aria-hidden="true">${all.join("")}</span>`;
}

export const progressRow = (label, hue, value, max, text, detail = "", heading = "span") => `<div class="hm-progress-row hm-hue-${hue}">
<${heading} class="hm-progress-row__label">${label}</${heading}>
${steps(value, max)}
<span class="hm-progress-row__value"><span${value > max ? ' class="hm-number--negative"' : ""}>${text}</span>${detail && `<span class="hm-progress-row__detail">${detail}</span>`}</span>
</div>`;

/* Things to tick off. A row stays where it is when it is done. */
export const taskList = (items, label) => `<ul class="hm-list" aria-label="${label}">
${items.map(({ title, meta, checked }) => `<li><label class="hm-choice hm-choice--task"><input class="hm-checkbox" type="checkbox"${checked ? " checked" : ""}><span>${title}${meta ? `<span class="hm-choice__hint">${meta}</span>` : ""}</span><span class="hm-choice__done">Done</span></label></li>`).join("\n")}
</ul>`;

const field = (id, label, control, hint = "") => `<div class="hm-field">
<label class="hm-field__label" for="${id}">${label}</label>
${control}
${hint && `<p class="hm-field__hint" id="${id}-hint">${hint}</p>`}
</div>`;

export const input = (id, label, { value = "", suffix, hint = "", attributes = "" } = {}) =>
  field(
    id,
    label,
    `<span class="hm-input-group"><input class="hm-input${suffix ? " hm-input--number" : ""}" id="${id}" name="${id}" value="${value}"${hint && ` aria-describedby="${id}-hint"`} ${attributes}>${suffix ? `<span class="hm-input-group__suffix" aria-hidden="true">${suffix}</span>` : ""}</span>`,
    hint,
  );

export const select = (id, label, choices, attributes = "") =>
  field(
    id,
    label,
    `<span class="hm-select-wrap"><select class="hm-select" id="${id}" name="${id}" ${attributes}>
${choices.map(([value, text]) => `<option value="${value}">${text}</option>`).join("\n")}
</select></span>`,
  );
