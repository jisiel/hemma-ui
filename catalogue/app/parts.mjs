/*
 * Small functions that write the component markup for the example app, the way
 * macros do in a template language. The texts are written by us and not escaped.
 */
export const icon = (name, extra = "") => `{{icon ${name}${extra && ` ${extra}`}}}`;
export const tile = (name, tone) => `<span class="hm-icon-tile hm-tone-${tone}">${icon(name)}</span>`;
export const statusLabel = (label, tone, name) => `<span class="hm-status-label hm-tone-${tone}">${name ? icon(name) : ""}${label}</span>`;

export function button(label, { icon: name, iconAfter, variant = "primary", href, className = "", attributes = 'type="submit"' } = {}) {
  const classes = `hm-button hm-button--${variant}${className && ` ${className}`}`;
  const content = `${name ? icon(name) : ""}<span>${label}</span>${iconAfter ? icon(iconAfter, "hm-icon--small") : ""}`;
  return href ? `<a class="${classes}" href="${href}">${content}</a>` : `<button class="${classes}" ${attributes}>${content}</button>`;
}

export function link(label, href, name, first = false) {
  const symbol = icon(name, "hm-icon--small");
  return `<a class="hm-link hm-link--action" href="${href}">${first ? `${symbol} ${label}` : `${label} ${symbol}`}</a>`;
}

export const pageHeader = (title, text, actions = "") => `<div class="hm-page-header">
<div class="hm-page-header__text">
<h1 class="hm-title">${title}</h1>
<p>${text}</p>
</div>
${actions && `<div class="hm-page-header__actions">${actions}</div>`}
</div>`;

export function section(title, content, action = "") {
  const id = `${title.toLowerCase().replaceAll(" ", "-")}-heading`;
  const heading = `<h2 class="hm-card-title" id="${id}">${title}</h2>`;
  return `<section class="hm-stack hm-stack--small" aria-labelledby="${id}">
${action ? `<div class="hm-section-header">${heading}${action}</div>` : heading}
${content}
</section>`;
}

export const banner = (title, text, tone, name, action = "") => `<div class="hm-banner hm-banner--prominent hm-tone-${tone}">
${icon(name)}
<div class="hm-banner__body"><p class="hm-banner__title">${title}</p><p>${text}</p></div>
${action}
</div>`;

export function listItem({ icon: [name, tone], title, meta, end = "", href }) {
  const row = `<span class="hm-list-item__row">
${tile(name, tone)}
<span class="hm-list-item__text"><span class="hm-list-item__title">${title}</span><span class="hm-list-item__meta">${meta}</span></span>
${end}${href ? icon("chevron-right", "hm-icon--small") : ""}
</span>`;
  return href ? `<a class="hm-list-item" href="${href}">${row}</a>` : `<div class="hm-list-item">${row.replace(/^<span/, "<div").replace(/<\/span>$/, "</div>")}</div>`;
}

/* A shared dialog does the work, so the menu is only there with script. */
export const menu = (label, items) => `<details class="hm-menu hm-js-only">
<summary class="hm-menu__trigger">${icon("more")}<span class="hm-visually-hidden">${label}</span></summary>
<ul class="hm-menu__panel">
${items.map((item) => `<li><button class="hm-menu__item${item.danger ? " hm-menu__item--danger" : ""}" type="button" data-hm-dialog-open="${item.dialog}" data-hm-slot-name="${item.name}">${icon(item.icon)}${item.label}</button></li>`).join("\n")}
</ul>
</details>`;

const percent = (value, max) => Math.round((100 * value) / max);
const progress = (label, value, max) => `<progress class="hm-progress" value="${Math.min(value, max)}" max="${max}" aria-label="${label}">${percent(value, max)} %</progress>`;

export const keyFigure = (label, value, name, tone) => `<div class="hm-card hm-key-figure">
<span class="hm-icon-tile hm-icon-tile--round hm-tone-${tone}">${icon(name)}</span>
<div class="hm-key-figure__body"><span class="hm-key-figure__label">${label}</span><span class="hm-key-figure__value">${value}</span></div>
</div>`;

export const progressCard = (label, name, value, max, tone = "positive", heading = "span") => `<div class="hm-progress-card hm-tone-${tone}">
<span class="hm-icon-tile hm-icon-tile--large hm-tone-${tone}">${icon(name)}</span>
<div class="hm-progress-card__body">
<${heading} class="${heading === "span" ? "" : "hm-card-title "}hm-progress-card__title">${label}</${heading}>
<span class="hm-progress-card__figures"><span data-app-count>${value} of ${max}</span><span data-app-percent>${percent(value, max)} %</span></span>
${progress(label, value, max)}
</div>
</div>`;

export const progressRow = (label, name, value, max, text, remark, tone) => `<li class="hm-progress-row hm-tone-${tone}">
${icon(name)}
<span class="hm-progress-row__label">${label}</span>
<div class="hm-progress-row__meter"><span>${text}</span>${progress(label, value, max)}</div>
<span class="hm-status-label">${remark}</span>
</li>`;

export const options = (legend, items, visible = false) => `<fieldset class="hm-field">
<legend class="${visible ? "hm-field__label" : "hm-visually-hidden"}">${legend}</legend>
<ul class="hm-option-list">
${items
  .map(({ title, meta, checked }) => {
    const text = meta ? `<span class="hm-list-item__text"><span>${title}</span><span class="hm-list-item__meta">${meta}</span></span>` : title;
    return `<li><label class="hm-option"><span class="hm-option__label">${text}</span><input class="hm-checkbox" type="checkbox"${checked ? " checked" : ""}></label></li>`;
  })
  .join("\n")}
</ul>
</fieldset>`;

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
