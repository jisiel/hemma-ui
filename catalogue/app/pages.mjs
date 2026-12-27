/*
 * The pages of the example app: a home app for a family with invented data.
 * Every page belongs to the same day, so they always look the same.
 */
import { button, statusLabel, icon, input, link, listItem, menu, banner, options, pageHeader, progressCard, progressRow, section, select, keyFigure, tile } from "./parts.mjs";

const PEOPLE = ["Kim", "Robin", "Maja", "Leo"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const TODAY = "Wednesday";
const day = (name) => `${name} ${21 + DAYS.indexOf(name)} December`;
const count = (number, one, many = `${one}s`) => `${number} ${number === 1 ? one : many}`;

const STATUS = {
  overdue: ["Overdue", "negative", "warning"],
  todo: ["To do", "info", "flag"],
  done: ["Done", "positive", "check"],
};
const status = (key) => statusLabel(...STATUS[key]);

/* Cleaning */

const ROOMS = {
  Kitchen: ["food", "accent"],
  Bathroom: ["water", "info"],
  Hall: ["home", "neutral"],
  "Living room": ["sun", "violet"],
  "Whole home": ["box", "positive"],
};
const chores = [
  ["Empty the dishwasher", "Kitchen", "Monday", "Maja", 10, "done"],
  ["Wipe the kitchen counters", "Kitchen", "Monday", "Robin", 10, "done"],
  ["Clean the oven", "Kitchen", "Monday", "Kim", 45, "overdue"],
  ["Put away the shoes", "Hall", "Monday", "Leo", 5, "done"],
  ["Clean the bathroom", "Bathroom", "Tuesday", "Kim", 30, "done"],
  ["Water the plants", "Living room", "Tuesday", "Maja", 10, "done"],
  ["Change the towels", "Bathroom", "Wednesday", "Robin", 10, "todo"],
  ["Vacuum all floors", "Whole home", "Wednesday", "Kim", 40, "todo"],
  ["Tidy the toys", "Living room", "Friday", "Leo", 15, "todo"],
  ["Take out the recycling", "Whole home", "Saturday", "Robin", 15, "todo"],
].map(([title, room, on, person, minutes, state]) => ({ title, room, on, person, minutes, state }));
const doneChores = chores.filter(({ state }) => state === "done").length;
const overdueChores = chores.filter(({ state }) => state === "overdue");

const choreMenu = (chore) =>
  menu(`Actions for ${chore.title}`, [
    { label: "Change day", icon: "calendar", dialog: "change-chore", name: chore.title },
    { label: "Delete", icon: "trash", dialog: "delete-chore", name: chore.title, danger: true },
  ]);

const cleaning = `
${pageHeader("Cleaning", "Who does what this week.", button("Add chore", { icon: "plus", href: "/app/chore.html" }))}
${progressCard("Done this week", "tasks", doneChores, chores.length)}
<div class="hm-stack">
<fieldset class="hm-chips hm-js-only" data-app-filter>
<legend class="hm-visually-hidden">Person</legend>
${["Everyone", ...PEOPLE].map((name, index) => `<label class="hm-chip"><input type="radio" name="person" value="${index ? name : ""}"${index ? "" : " checked"}>${name}</label>`).join("\n")}
</fieldset>
<div class="hm-table-wrap hm-only-wide">
<table class="hm-table" aria-label="Chores this week">
<thead><tr><th scope="col" data-hm-sort="text">Chore</th><th scope="col" data-hm-sort="number">Day</th><th scope="col" data-hm-sort="text">Person</th><th class="hm-table__number" scope="col" data-hm-sort="number">Time</th><th scope="col">Status</th><th class="hm-table__actions" scope="col"><span class="hm-visually-hidden">Actions</span></th></tr></thead>
<tbody>
${chores
  .map(
    (chore) => `<tr data-app-person="${chore.person}">
<th scope="row"><span class="hm-table__label">${tile(...ROOMS[chore.room])}${chore.title}</span></th>
<td data-hm-value="${DAYS.indexOf(chore.on)}">${chore.on}</td>
<td>${chore.person}</td>
<td class="hm-table__number" data-hm-value="${chore.minutes}">${chore.minutes}&nbsp;min</td>
<td>${status(chore.state)}</td>
<td class="hm-table__actions">${choreMenu(chore)}</td>
</tr>`,
  )
  .join("\n")}
</tbody>
</table>
</div>
<ul class="hm-list hm-only-narrow" aria-label="Chores this week">
${chores
  .map(
    (chore) =>
      `<li data-app-person="${chore.person}">${listItem({ icon: ROOMS[chore.room], title: chore.title, meta: `${STATUS[chore.state][0]} • ${chore.on} • ${chore.person}`, end: choreMenu(chore) })}</li>`,
  )
  .join("\n")}
</ul>
</div>`;

const personOptions = [["", "Choose a person"], ...PEOPLE.map((name) => [name, name])];
const dayOptions = DAYS.map((name) => [name, day(name)]);

const choreDialogs = `
<dialog class="hm-dialog hm-dialog--sheet" id="change-chore" aria-labelledby="change-chore-title">
<form class="hm-dialog__content" method="get" action="/app/cleaning.html">
<div class="hm-dialog__header">
<h2 class="hm-card-title" id="change-chore-title" data-hm-slot="name">Change day</h2>
<button class="hm-dialog__close" type="button" data-hm-dialog-close>${icon("close")}<span class="hm-visually-hidden">Close</span></button>
</div>
${select("change-day", "New day", dayOptions)}
<div class="hm-button-group">
${button("Cancel", { variant: "secondary", attributes: 'type="button" data-hm-dialog-close' })}
${button("Save", { icon: "check" })}
</div>
</form>
</dialog>
<dialog class="hm-dialog" id="delete-chore" aria-labelledby="delete-chore-title" aria-describedby="delete-chore-text">
<form class="hm-dialog__content" method="get" action="/app/cleaning.html">
<h2 class="hm-card-title" id="delete-chore-title">Delete the chore?</h2>
<p id="delete-chore-text"><strong data-hm-slot="name"></strong> will be removed from every week.</p>
<div class="hm-button-group">
${button("Cancel", { variant: "secondary", attributes: 'type="button" data-hm-dialog-close autofocus' })}
${button("Delete", { icon: "trash", variant: "danger-solid" })}
</div>
</form>
</dialog>`;

const chore = `
<div class="hm-stack hm-stack--small">
${link("Cleaning", "/app/cleaning.html", "arrow-left", true)}
<h1 class="hm-title">Add chore</h1>
</div>
<form class="hm-form" method="get" action="/app/cleaning.html">
${input("title", "Chore", { attributes: 'maxlength="80" autocomplete="off" required' })}
<div class="hm-form__row">
${select("room", "Room", Object.keys(ROOMS).map((name) => [name, name]))}
${select("who", "Person", personOptions, "required")}
</div>
<fieldset class="hm-field">
<legend class="hm-field__label">Repeat</legend>
<div class="hm-segmented-control">
${["Once", "Weekly", "Monthly"].map((name) => `<label class="hm-segmented-control__item"><input type="radio" name="repeat" value="${name.toLowerCase()}"${name === "Weekly" ? " checked" : ""}>${name}</label>`).join("\n")}
</div>
</fieldset>
<div class="hm-form__row">
${select("day", "Day", dayOptions)}
${input("minutes", "Time", { value: "15", suffix: "min", hint: "About how long it takes, in minutes.", attributes: 'inputmode="numeric" autocomplete="off" pattern="[1-9][0-9]{0,2}" title="A whole number from 1 to 999" required' })}
</div>
<div class="hm-field">
<label class="hm-field__label" for="note">Note <span class="hm-field__optional">(optional)</span></label>
<textarea class="hm-textarea" id="note" name="note" rows="3" maxlength="200"></textarea>
</div>
<div class="hm-button-group">
${button("Cancel", { variant: "secondary", href: "/app/cleaning.html" })}
${button("Save", { icon: "check" })}
</div>
</form>`;

/* Activities */

const activities = {
  Maja: {
    icon: "education",
    tone: "violet",
    today: [["Pack the school bag", "07:30", true], ["Read for 20 minutes", "16:00", true], ["Football practice", "17:30", false], ["Brush teeth", "20:00", false]],
  },
  Leo: {
    icon: "heart",
    tone: "accent",
    today: [["Get dressed", "07:15", true], ["Feed the cat", "16:00", false], ["Draw a holiday card", "16:30", false], ["Bedtime story", "19:00", false]],
  },
};
const week = [
  ["Thursday", "Swimming lesson", "Leo", "16:00", "water", "info"],
  ["Thursday", "Library visit", "Maja", "17:00", "note", "violet"],
  ["Friday", "Bake gingerbread", "Maja and Leo", "15:00", "food", "accent"],
  ["Saturday", "Ice skating", "Maja and Leo", "11:00", "ticket", "positive"],
  ["Sunday", "Visit the grandparents", "Everyone", "13:00", "users", "neutral"],
];
const activityLeft = Object.values(activities).flatMap(({ today }) => today).filter(([, , done]) => !done).length;

const kids = `
${pageHeader("Activities", `What the children do on ${day(TODAY)}.`, button("Add activity", { icon: "plus", attributes: 'type="button" data-hm-dialog-open="new-activity"', className: "hm-js-only" }))}
<div class="hm-grid">
${Object.entries(activities)
  .map(([name, { icon: symbol, tone, today }]) => {
    const done = today.filter(([, , checked]) => checked).length;
    return `<section class="hm-stack hm-stack--small" aria-label="${name}" data-app-progress>
${progressCard(name, symbol, done, today.length, tone, "h2")}
${options(`Today for ${name}`, today.map(([title, time, checked]) => ({ title, meta: time, checked })))}
</section>`;
  })
  .join("\n")}
</div>
${section("Later this week", [...new Set(week.map(([on]) => on))]
  .map(
    (on) => `<h3 class="hm-list__heading">${day(on)}</h3>
<ul class="hm-list">
${week
  .filter(([other]) => other === on)
  .map(([, title, who, time, symbol, tone]) => `<li>${listItem({ icon: [symbol, tone], title, meta: who, end: statusLabel(time, "neutral", "clock") })}</li>`)
  .join("\n")}
</ul>`,
  )
  .join("\n"))}`;

const kidsDialogs = `
<dialog class="hm-dialog hm-dialog--sheet" id="new-activity" aria-labelledby="new-activity-title">
<form class="hm-dialog__content" method="get" action="/app/activities.html">
<div class="hm-dialog__header">
<h2 class="hm-card-title" id="new-activity-title">Add activity</h2>
<button class="hm-dialog__close" type="button" data-hm-dialog-close>${icon("close")}<span class="hm-visually-hidden">Close</span></button>
</div>
${input("activity", "Activity", { attributes: 'maxlength="80" autocomplete="off" required autofocus' })}
<fieldset class="hm-field">
<legend class="hm-field__label">For</legend>
<div>
${Object.keys(activities).map((name) => `<label class="hm-choice"><input class="hm-checkbox" type="checkbox" name="child" value="${name}" checked>${name}</label>`).join("\n")}
</div>
</fieldset>
<div class="hm-form__row">
${select("activity-day", "Day", dayOptions)}
${input("activity-time", "Time", { value: "16:00", attributes: 'type="time" required' })}
</div>
<div class="hm-button-group">
${button("Cancel", { variant: "secondary", attributes: 'type="button" data-hm-dialog-close' })}
${button("Save", { icon: "check" })}
</div>
</form>
</dialog>`;

/* Meals */

const meals = [
  ["Monday", "Vegetable soup", "Robin", 35],
  ["Tuesday", "Fish and potatoes", "Kim", 40],
  ["Wednesday", "Tomato pasta", "Robin", 25],
  ["Thursday", "Holiday dinner", "Everyone", 180],
  ["Friday", "Leftovers", "Everyone", 10],
  ["Saturday", "Homemade pizza", "Maja", 60],
  ["Sunday", "Pancakes", "Leo", 30],
].map(([on, dish, cook, minutes]) => ({ on, dish, cook, minutes }));
const today = DAYS.indexOf(TODAY);
const dinner = meals[today];

const mealPage = `
${pageHeader("Meals", "Dinner for the whole week.", button("Shopping list", { icon: "cart", variant: "secondary", href: "/app/shopping.html" }))}
<section class="hm-card hm-stack" aria-labelledby="today-heading">
<div class="hm-section-header">
<h2 class="hm-card-title" id="today-heading">${dinner.dish}</h2>
${statusLabel("Today", "positive", "calendar")}
</div>
<dl class="hm-description-list">
<div><dt>${icon("user")} Cook</dt><dd>${dinner.cook}</dd></div>
<div><dt>${icon("clock")} Time</dt><dd>${dinner.minutes} min</dd></div>
<div><dt>${icon("users")} Portions</dt><dd>4</dd></div>
<div><dt>${icon("basket")} Ingredients</dt><dd>Pasta, crushed tomatoes, onion, garlic, cheese</dd></div>
</dl>
</section>
${section("The rest of the week", `<ul class="hm-list">
${meals
  .slice(today + 1)
  .map(({ on, dish, cook, minutes }) => {
    const change = `<button class="hm-button hm-button--secondary hm-button--icon hm-js-only" type="button" data-hm-dialog-open="change-meal" data-hm-slot-day="${day(on)}">${icon("edit")}<span class="hm-visually-hidden">Change dinner on ${on}</span></button>`;
    return `<li>${listItem({ icon: ["food", "accent"], title: dish, meta: `${day(on)} • ${cook} • ${minutes} min`, end: change })}</li>`;
  })
  .join("\n")}
</ul>`)}`;

const mealDialogs = `
<dialog class="hm-dialog hm-dialog--sheet" id="change-meal" aria-labelledby="change-meal-title">
<form class="hm-dialog__content" method="get" action="/app/meals.html">
<div class="hm-dialog__header">
<h2 class="hm-card-title" id="change-meal-title">Dinner on <span data-hm-slot="day"></span></h2>
<button class="hm-dialog__close" type="button" data-hm-dialog-close>${icon("close")}<span class="hm-visually-hidden">Close</span></button>
</div>
<div class="hm-input-group">${icon("search")}<input class="hm-input" type="search" aria-label="Search dish" placeholder="Search dish" data-hm-filter-list="dishes"></div>
<fieldset class="hm-field">
<legend class="hm-visually-hidden">Dish</legend>
<ul class="hm-option-list" id="dishes">
${["Lentil stew", "Meatballs", "Omelette", "Tacos", "Vegetable curry"].map((dish) => `<li><label class="hm-option"><span class="hm-option__label">${dish}</span><input class="hm-radio" type="radio" name="dish" value="${dish}" required></label></li>`).join("\n")}
</ul>
<p class="hm-option-list__empty" data-hm-filter-empty="dishes" role="status" hidden>No dish matches.</p>
</fieldset>
<div class="hm-button-group">
${button("Cancel", { variant: "secondary", attributes: 'type="button" data-hm-dialog-close' })}
${button("Save", { icon: "check" })}
</div>
</form>
</dialog>`;

/* Shopping */

const groceries = [["Milk", true], ["Crushed tomatoes", true], ["Pasta", true], ["Potatoes", false], ["Fish", false], ["Carrots", false], ["Flour", false], ["Dish soap", false], ["Candles", false]];
const bought = groceries.filter(([, checked]) => checked).length;

const shopping = `
${pageHeader("Shopping", "One list for everyone at home.")}
<form class="hm-form" method="get" action="/app/shopping.html">
${input("item", "Add to the list", { attributes: 'maxlength="60" autocomplete="off" required' })}
<div>${button("Add", { icon: "plus", variant: "secondary" })}</div>
</form>
<div class="hm-form" data-app-progress>
${progressCard("Bought", "cart", bought, groceries.length)}
${options("Tick what is bought", groceries.map(([title, checked]) => ({ title, checked })), true)}
</div>`;

/* Budget */

const MONTHS = ["September", "October", "November", "December"];
const CATEGORIES = [
  ["Housing", "home", "negative", 9000, [8500, 8500, 8500, 9140]],
  ["Food", "cart", "positive", 7000, [6310, 6875, 6120, 5250]],
  ["Children", "education", "accent", 1500, [1240, 980, 1180, 1390]],
  ["Transport", "car", "info", 1200, [890, 890, 890, 890]],
  ["Leisure", "ticket", "violet", 1800, [640, 480, 1495, 1235]],
];
const ALL_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", ...MONTHS];
const money = (amount) => `${amount < 0 ? "−" : ""}${String(Math.abs(amount)).replace(/\B(?=(\d{3})+$)/g, "&nbsp;")}&nbsp;kr`;
const limit = CATEGORIES.reduce((sum, [, , , most]) => sum + most, 0);
const spentIn = (index) => CATEGORIES.reduce((sum, category) => sum + category[4][index], 0);
const budgetName = (index) => (index === MONTHS.length - 1 ? "budget" : `budget-${MONTHS[index].toLowerCase()}`);

function monthPicker(index) {
  const step = (to, label, symbol) =>
    `<a class="hm-month-picker__step" ${MONTHS[to] ? `href="/app/${budgetName(to)}.html"` : 'role="link" aria-disabled="true"'}>${icon(symbol)}<span class="hm-visually-hidden">${label}</span></a>`;
  return `<nav class="hm-month-picker" aria-label="Month">
${step(index - 1, "Previous month", "chevron-left")}
<details class="hm-menu">
<summary class="hm-month-picker__trigger">${icon("calendar")}${MONTHS[index]} 2026${icon("chevron-down", "hm-icon--small")}</summary>
<div class="hm-menu__panel hm-menu__panel--start hm-month-picker__panel">
<div class="hm-month-picker__year">
<div class="hm-month-picker__year-header"><span>2026</span></div>
<ul class="hm-month-picker__months">
${ALL_MONTHS.map((name) => {
  const to = MONTHS.indexOf(name);
  const target = to < 0 ? 'role="link" aria-disabled="true"' : `href="/app/${budgetName(to)}.html"${to === index ? ' aria-current="true"' : ""}`;
  return `<li><a class="hm-month-picker__month" ${target} aria-label="${name} 2026">${name.slice(0, 3)}</a></li>`;
}).join("\n")}
</ul>
</div>
</div>
</details>
${step(index + 1, "Next month", "chevron-right")}
</nav>`;
}

function chart(kind, title, head, rows, attributes = "") {
  const id = `${kind}-heading`;
  return `<figure class="hm-card hm-chart${kind === "donut" ? " hm-chart--donut" : ""}" data-hm-chart="${kind}"${attributes}>
<figcaption><h2 class="hm-card-title" id="${id}">${title}</h2></figcaption>
<details class="hm-chart__data" open>
<summary>Show as a table</summary>
<div class="hm-table-wrap">
<table class="hm-table" aria-labelledby="${id}">
<thead><tr>${head}</tr></thead>
<tbody>
${rows.join("\n")}
</tbody>
</table>
</div>
</details>
</figure>`;
}
const amountCell = (amount) => `<td class="hm-table__number" data-hm-value="${amount}">${money(amount)}</td>`;

function budget(index) {
  const spent = spentIn(index);
  const left = limit - spent;
  const over = CATEGORIES.filter(([, , , most, sums]) => sums[index] > most).map(([name]) => name);
  return `
${pageHeader("Budget", "Follow what is spent in each category.", monthPicker(index))}
<div class="hm-grid hm-grid--compact">
${keyFigure("Spent", money(spent), "wallet", "info")}
${keyFigure("Left", money(left), "flag", left < 0 ? "negative" : "positive")}
</div>
${section("Categories", `<ul class="hm-progress-list">
${CATEGORIES.map(([name, symbol, , most, sums]) => {
  const rest = most - sums[index];
  const tone = rest < 0 ? "negative" : sums[index] >= most * 0.9 ? "accent" : "positive";
  return progressRow(name, symbol, sums[index], most, `${money(sums[index])} of ${money(most)}`, `${money(Math.abs(rest))} ${rest < 0 ? "over" : "left"}`, tone);
}).join("\n")}
</ul>
${over.length ? banner(`${count(over.length, "category is", "categories are")} over the limit`, over.join(", "), "negative", "warning") : ""}`)}
${chart(
  "bar",
  "Spent and limit",
  '<th scope="col">Month</th><th class="hm-table__number" scope="col" data-hm-tone="info">Spent</th><th class="hm-table__number" scope="col" data-hm-tone="neutral">Limit</th>',
  MONTHS.map((name, position) => `<tr><th scope="row">${name.slice(0, 3)}</th>${amountCell(spentIn(position))}${amountCell(limit)}</tr>`),
)}
${chart(
  "donut",
  `Spent by category in ${MONTHS[index]}`,
  '<th scope="col">Category</th><th class="hm-table__number" scope="col">Spent</th>',
  CATEGORIES.map(([name, , tone, , sums]) => `<tr data-hm-tone="${tone}"><th scope="row">${name}</th>${amountCell(sums[index])}</tr>`),
  ` data-hm-total="${money(spent)}" data-hm-total-label="Total"`,
)}`;
}

/* Overview, more and settings */

const TOOLS = [
  { key: "cleaning", name: "Cleaning", icon: "tasks", tone: "info", now: `${count(chores.length - doneChores, "chore")} left this week` },
  { key: "activities", name: "Activities", icon: "users", tone: "violet", now: `${count(activityLeft, "thing")} left for the children today` },
  { key: "meals", name: "Meals", icon: "food", tone: "accent", now: `${dinner.dish} today` },
  { key: "shopping", name: "Shopping", icon: "cart", tone: "neutral", now: `${count(groceries.length - bought, "thing")} to buy` },
  { key: "budget", name: "Budget", icon: "pie", tone: "positive", now: `${money(limit - spentIn(MONTHS.length - 1))} left this month` },
];
const SETTINGS = { key: "settings", name: "Settings", icon: "settings", tone: "neutral", now: "Family and appearance" };
const toolCards = (tools) => `<ul class="hm-list">
${tools.map((tool) => `<li>${listItem({ icon: [tool.icon, tool.tone], title: tool.name, meta: tool.now, href: `/app/${tool.key}.html` })}</li>`).join("\n")}
</ul>`;

const overview = `
${pageHeader("Overview", `The family on ${day(TODAY)}`, button("Add chore", { icon: "plus", href: "/app/chore.html" }))}
<div class="hm-stack">
<div class="hm-card hm-key-figure hm-key-figure--hero hm-tone-positive">
${icon("food", "hm-icon--large")}
<div class="hm-key-figure__body">
<span class="hm-key-figure__label">Dinner today</span>
<span class="hm-key-figure__value">${dinner.dish}</span>
<span class="hm-key-figure__detail">${dinner.cook} cooks, ${dinner.minutes} min</span>
</div>
</div>
${banner(`${count(overdueChores.length, "chore is", "chores are")} overdue`, overdueChores.map(({ title }) => title).join(", "), "accent", "bell", button("Show cleaning", { variant: "secondary", href: "/app/cleaning.html", iconAfter: "chevron-right" }))}
</div>
${section("Tools", toolCards(TOOLS))}
${section(
  "Next for the children",
  `<ul class="hm-list">
${Object.entries(activities)
  .map(([name, { icon: symbol, tone, today }]) => {
    const [title, time] = today.find(([, , done]) => !done);
    return `<li>${listItem({ icon: [symbol, tone], title, meta: `${name} • ${time}`, href: "/app/activities.html" })}</li>`;
  })
  .join("\n")}
</ul>`,
  link("Show activities", "/app/activities.html", "chevron-right"),
)}`;

const settings = `
${pageHeader("Settings", "Shared by all tools.")}
${section("Family", `<div class="hm-table-wrap">
<table class="hm-table" aria-labelledby="family-heading">
<thead><tr><th scope="col" data-hm-sort="text">Name</th><th class="hm-table__number" scope="col" data-hm-sort="number">Chores this week</th></tr></thead>
<tbody>
${PEOPLE.map((name) => `<tr><th scope="row"><span class="hm-table__label">${tile("user", name in activities ? activities[name].tone : "info")}${name}</span></th><td class="hm-table__number">${chores.filter(({ person }) => person === name).length}</td></tr>`).join("\n")}
</tbody>
</table>
</div>`)}
${section("Appearance", `<div class="hm-form">
<fieldset class="hm-segmented-control hm-theme-setting hm-js-only">
  <legend class="hm-visually-hidden">Theme</legend>
  <label class="hm-segmented-control__item"><input type="radio" name="theme" value="system" data-hm-theme>${icon("monitor")} System</label>
  <label class="hm-segmented-control__item"><input type="radio" name="theme" value="light" data-hm-theme>${icon("sun")} Light</label>
  <label class="hm-segmented-control__item"><input type="radio" name="theme" value="dark" data-hm-theme>${icon("moon")} Dark</label>
</fieldset>
<p class="hm-text hm-text--small hm-text--muted">The app follows the theme of the device unless you choose another. The choice is saved in this browser.</p>
</div>`)}`;

const NAV = [{ key: "index", name: "Overview", icon: "home" }, ...TOOLS, SETTINGS];
const BOTTOM = [...NAV.slice(0, 4), { key: "more", name: "More", icon: "more" }];
const address = ({ key }) => (key === "index" ? "/app/" : `/app/${key}.html`);
const brand = (library) => `<a class="hm-brand" href="/app/"><img src="${library}/images/logo-mark.svg" alt="" width="32" height="32">Hemma</a>`;

function layout({ section: current, content, dialogs = "" }, library) {
  const inBottom = BOTTOM.some(({ key }) => key === current);
  const mark = (key) => (key === current ? ' aria-current="page"' : key === "more" && !inBottom ? ' aria-current="true"' : "");
  return `<a class="hm-skip-link" href="#main">Skip to content</a>
<div class="hm-shell">
<header class="hm-top-app-bar">
${brand(library)}
<a class="hm-button hm-button--secondary hm-button--icon" href="/app/settings.html">${icon("settings")}<span class="hm-visually-hidden">Settings</span></a>
</header>
<header class="hm-sidebar">
${brand(library)}
<nav aria-label="Main">
<ul class="hm-nav">
${NAV.map((item) => `${item === SETTINGS ? '<li class="hm-nav__separator" aria-hidden="true"></li>\n' : ""}<li><a class="hm-nav__link" href="${address(item)}"${mark(item.key)}>${icon(item.icon)}${item.name}</a></li>`).join("\n")}
</ul>
</nav>
</header>
<main class="hm-main" id="main" tabindex="-1">
<div class="hm-stack hm-stack--large" data-app-content>
${banner("This is a demo", "The family is invented, and nothing you enter is saved.", "info", "info", button("Back to the catalogue", { variant: "secondary", href: "/" }))}
${content}
</div>
</main>
<nav class="hm-tab-bar" aria-label="Main">
<ul>
${BOTTOM.map((item) => `<li><a class="hm-tab-bar__link" href="${address(item)}"${mark(item.key)}>${icon(item.icon)}<span>${item.name}</span></a></li>`).join("\n")}
</ul>
</nav>
</div>
${dialogs}
<template data-app-message>
<div class="hm-banner hm-tone-info" role="status" tabindex="-1">
${icon("info")}
<div class="hm-banner__body"><p class="hm-banner__title">Nothing is saved in the demo</p><p>In a real app this is where the change would be stored.</p></div>
<button class="hm-banner__dismiss" type="button" data-hm-dismiss>${icon("close")}<span class="hm-visually-hidden">Dismiss</span></button>
</div>
</template>`;
}

/* Returns the pages as { name, title, body }, with {{icon}} marks to expand. */
export const appPages = (library) =>
  [
    { name: "index", title: "Overview", section: "index", content: overview },
    { name: "cleaning", title: "Cleaning", section: "cleaning", content: cleaning, dialogs: choreDialogs },
    { name: "chore", title: "Add chore", section: "cleaning", content: chore },
    { name: "activities", title: "Activities", section: "activities", content: kids, dialogs: kidsDialogs },
    { name: "meals", title: "Meals", section: "meals", content: mealPage, dialogs: mealDialogs },
    { name: "shopping", title: "Shopping", section: "shopping", content: shopping },
    ...MONTHS.map((month, index) => ({ name: budgetName(index), title: `Budget for ${month}`, section: "budget", content: budget(index) })),
    { name: "settings", title: "Settings", section: "settings", content: settings },
    { name: "more", title: "More", section: "more", content: `<h1 class="hm-title">More</h1>\n${toolCards([...TOOLS.slice(3), SETTINGS])}` },
  ].map((page) => ({ name: page.name, title: page.title, body: layout(page, library) }));
