/*
 * The small pictures on the overview, one for each page. They are the components themselves with as little content as
 * possible. They cannot be used, and are hidden from screen readers.
 */
import { button, icon, mark, progress } from "./app/parts.mjs";

const chip = (text, chosen) => `<span class="hm-chip"${chosen ? ' aria-pressed="true"' : ""}>${text}</span>`;
const segment = (text, chosen) => `<span class="hm-segmented-control__item"${chosen ? ' aria-current="true"' : ""}>${text}</span>`;
const tab = (name, text, chosen) => `<li><span class="hm-tab-bar__link"${chosen ? ' aria-current="page"' : ""}>${icon(name)}<span>${text}</span></span></li>`;
const row = (name, text, chosen) => `<li><span class="hm-nav__link"${chosen ? ' aria-current="page"' : ""}>${icon(name)} ${text}</span></li>`;
const item = (title, meta, state) => `<li><div class="hm-list-item"><div class="hm-list-item__row">${state === undefined ? "" : mark(state)}<span class="hm-list-item__text"><span class="hm-list-item__title">${title}</span><span class="hm-list-item__meta">${meta}</span></span></div></div></li>`;
const input = (value, type = "text") => `<input class="hm-input" type="${type}" value="${value}">`;
const disc = (fact, label) => `<p class="hm-disc"><span class="hm-disc__fact">${fact}</span> <span class="hm-disc__label">${label}</span></p>`;

export const previews = {
  icons: `<div class="hm-inline">${["home", "calendar", "cart", "food", "music", "sun"].map((name) => icon(name, "hm-icon--large")).join("")}</div>`,
  names: '<p class="hm-title">Aa</p><code>hm-tab-bar</code>',
  theming: `<div class="hm-inline">${["clay", "violet", "blue", "teal", "green"].map((hue) => `<span class="cat-overview__colour hm-hue-${hue}"></span>`).join("")}</div>`,
  typography: '<p class="hm-title">Heading</p><p class="hm-text hm-text--muted">Text that is easy to read</p>',
  "app-layout": `<div class="cat-overview__layout"><ul class="hm-nav">${row("home", "Home", true)}${row("food", "Meals")}</ul><p class="hm-title">Home</p></div>`,
  "month-picker": `<div class="hm-month-picker"><span class="hm-month-picker__step">${icon("chevron-left")}</span><span class="hm-month-picker__trigger">${icon("calendar")}May 2027</span><span class="hm-month-picker__step">${icon("chevron-right")}</span></div>`,
  "page-header": `<div class="hm-inline"><p class="hm-title">Meals</p>${button("Add", { icon: "plus", attributes: 'type="button"' })}</div>`,
  sidebar: `<ul class="hm-nav">${row("home", "Home")}${row("food", "Meals", true)}</ul>`,
  "tab-bar": `<div class="hm-tab-bar"><ul>${tab("home", "Home", true)}${tab("food", "Meals")}${tab("pie", "Budget")}</ul></div>`,
  "theme-toggle": `<span class="hm-inline">{{icon moon hm-icon--large}}{{icon sun hm-icon--large}}</span>`,
  "theme-setting": `<div class="hm-segmented-control">${segment(icon("sun"), true)}${segment(icon("moon"))}</div>`,
  button: `<div class="hm-inline">${button("Save", { attributes: 'type="button"' })}${button("Cancel", { variant: "secondary", attributes: 'type="button"' })}</div>`,
  chip: `<div class="hm-inline">${chip("All", true)}${chip("Food")}${chip("Home")}</div>`,
  menu: `<ul class="hm-menu__panel"><li><span class="hm-menu__item">${icon("edit")}Edit</span></li><li><span class="hm-menu__item hm-menu__item--danger">${icon("trash")}Delete</span></li></ul>`,
  "segmented-control": `<div class="hm-segmented-control">${segment("Day")}${segment("Week", true)}${segment("Month")}</div>`,
  checkbox: '<div class="hm-stack hm-stack--small"><span class="hm-choice"><input class="hm-checkbox" type="checkbox" checked><span>Milk</span></span><span class="hm-choice"><input class="hm-checkbox" type="checkbox"><span>Bread</span></span></div>',
  "date-picker": input("2027-05-17", "date"),
  "error-summary": `<div class="hm-banner hm-tone-negative">${icon("error")}<div class="hm-banner__body"><p class="hm-banner__title">Two things to correct</p></div></div>`,
  "file-upload": `<div class="hm-file-upload">${icon("upload")}<span class="hm-file-upload__title">Choose a file</span></div>`,
  "filter-bar": `<div class="hm-inline"><span class="hm-select-wrap"><select class="hm-select"><option>All rooms</option></select></span>${button("Show", { variant: "secondary", attributes: 'type="button"' })}</div>`,
  "radio-button": '<div class="hm-stack hm-stack--small"><span class="hm-choice"><input class="hm-radio" type="radio" checked><span>Every day</span></span><span class="hm-choice"><input class="hm-radio" type="radio"><span>Every week</span></span></div>',
  "search-field": `<div class="hm-input-group">${icon("search")}<input class="hm-input" type="search" value="Pasta"></div>`,
  select: '<span class="hm-select-wrap"><select class="hm-select"><option>Kitchen</option></select></span>',
  "step-list": '<ol class="hm-step-list"><li class="hm-step-list__item" aria-current="step"><span>File</span></li><li class="hm-step-list__item"><span>Save</span></li></ol>',
  switch: '<span class="hm-choice"><input class="hm-switch" type="checkbox" checked><span>Remind me</span></span>',
  "text-field": `<div class="hm-field"><span class="hm-field__label">Title</span>${input("Water the plants")}</div>`,
  card: `<div class="hm-card"><p class="hm-card-title">Tomato pasta</p><p class="hm-text hm-text--small hm-text--muted">30 minutes</p></div>`,
  board: `<div class="cat-overview__board">${["To do", "Done"].map((title, index) => `<div><p class="hm-card-title">${title}</p><div class="hm-card">${["Plants", "Oven"][index]}</div></div>`).join("")}</div>`,
  "description-list": '<dl class="hm-description-list"><div><dt>Room</dt><dd>Kitchen</dd></div><div><dt>Person</dt><dd>Kim</dd></div></dl>',
  list: `<ul class="hm-list">${item("Kitchen", "2 of 3 done", "started")}${item("Hall", "All done", "done")}</ul>`,
  summary: `<div class="hm-hue-blue">${disc("5", "chores left")}</div>`,
  "tool-list": `<div class="hm-inline">${[["blue", "tasks"], ["green", "food"], ["clay", "pie"]].map(([hue, name]) => `<span class="hm-tool-mark hm-hue-${hue}">${icon(name)}</span>`).join("")}</div>`,
  chart: '<svg class="hm-hue-clay" viewBox="0 0 120 64" width="150" height="80"><g fill="var(--hm-hue)"><rect x="6" y="28" width="18" height="34"/><rect x="36" y="16" width="18" height="46"/><rect x="66" y="22" width="18" height="40"/><rect x="96" y="6" width="18" height="56"/></g></svg>',
  "key-figure": '<div class="hm-key-figure"><span class="hm-key-figure__label">Left this month</span><span class="hm-key-figure__value">2 595 kr</span></div>',
  table: '<table class="hm-table"><thead><tr><th>Name</th><th class="hm-table__number">Amount</th></tr></thead><tbody><tr><td>Food</td><td class="hm-table__number">845</td></tr></tbody></table>',
  badge: `<div class="hm-inline">${icon("bell", "hm-icon--large")}<span class="hm-badge">3</span></div>`,
  banner: `<div class="hm-banner hm-tone-positive">${icon("success")}<div class="hm-banner__body"><p class="hm-banner__title">The chore was saved</p></div></div>`,
  dialog: `<div class="hm-card hm-stack hm-stack--small"><p class="hm-card-title">Delete the task?</p><div class="hm-inline">${button("Delete", { variant: "danger", attributes: 'type="button"' })}</div></div>`,
  "empty-state": `<div class="hm-stack hm-stack--small cat-overview__empty">${icon("basket", "hm-icon--large")}<p>Nothing to buy</p></div>`,
  "progress-indicator": `<div class="hm-hue-green">${progress(3, 5)}<p class="hm-text hm-text--small">3 of 5 done</p></div>`,
  "status-label": `<div class="hm-stack hm-stack--small"><span class="hm-status-label">${mark("done")}Done</span><span class="hm-status-label">${mark("started")}Started</span></div>`,
};
