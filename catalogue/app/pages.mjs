/*
 * The pages of the example app: a home app for a family with invented data.
 * Every page belongs to the same day, so they always look the same.
 */
import { banner, button, dot, group, icon, input, link, listItem, mark, menu, pageAnswer, progressRow, section, select, steps, tasks } from "./parts.mjs";

const PEOPLE = ["Kim", "Robin", "Maja", "Leo"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const TODAY = "Wednesday";
const day = (name) => `${name} ${21 + DAYS.indexOf(name)} December`;
const count = (number, one, many = `${one}s`) => `${number} ${number === 1 ? one : many}`;

const STATUS = { overdue: "Overdue", todo: "To do", done: "Done" };

/* Cleaning */

const ROOMS = ["Kitchen", "Bathroom", "Hall", "Living room", "Whole home"];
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
]
  .map(([title, room, on, person, minutes, state]) => ({ title, room, on, person, minutes, state }))
  .sort((a, b) => Object.keys(STATUS).indexOf(a.state) - Object.keys(STATUS).indexOf(b.state));
const doneChores = chores.filter(({ state }) => state === "done").length;
const overdueChores = chores.filter(({ state }) => state === "overdue");

const choreMenu = (chore) =>
  menu(`Actions for ${chore.title}`, [
    { label: "Change day", icon: "calendar", dialog: "change-chore", name: chore.title },
    { label: "Delete", icon: "trash", dialog: "delete-chore", name: chore.title, danger: true },
  ]);

const cleaning = `
<div class="hm-stack hm-hue-blue">
${pageAnswer("Cleaning this week", `${doneChores} of ${chores.length} done`, `${overdueChores.length} overdue, ${chores.length - doneChores - overdueChores.length} to do`, button("Add chore", { icon: "plus", href: "/app/chore.html" }))}
${steps(doneChores, chores.length)}
</div>
<div class="hm-stack">
<fieldset class="hm-chips hm-js-only" data-app-filter>
<legend class="hm-visually-hidden">Person</legend>
${["Everyone", ...PEOPLE].map((name, index) => `<label class="hm-chip"><input type="radio" name="person" value="${index ? name : ""}"${index ? "" : " checked"}>${name}</label>`).join("\n")}
</fieldset>
<div class="hm-table-wrap hm-only-wide">
<table class="hm-table" aria-label="Chores this week">
<thead><tr><th scope="col" data-hm-sort="text">Chore</th><th scope="col" data-hm-sort="text">Room</th><th scope="col" data-hm-sort="number">Day</th><th scope="col" data-hm-sort="text">Person</th><th class="hm-table__number" scope="col" data-hm-sort="number">Time</th><th scope="col">Status</th><th class="hm-table__actions" scope="col"><span class="hm-visually-hidden">Actions</span></th></tr></thead>
<tbody>
${chores
  .map(
    (chore) => `<tr data-app-value="${chore.person}"${chore.state === "done" ? ' class="hm-table__row--done"' : ""}>
<th scope="row">${chore.title}</th>
<td>${chore.room}</td>
<td data-hm-value="${DAYS.indexOf(chore.on)}">${chore.on}</td>
<td>${chore.person}</td>
<td class="hm-table__number" data-hm-value="${chore.minutes}">${chore.minutes}&nbsp;min</td>
<td><span class="hm-status-label${chore.state === "overdue" ? " hm-tone-negative" : ""}">${mark(chore.state)}${STATUS[chore.state]}</span></td>
<td class="hm-table__actions">${choreMenu(chore)}</td>
</tr>`,
  )
  .join("\n")}
</tbody>
</table>
</div>
<div class="hm-stack hm-stack--large hm-only-narrow">
${Object.entries(STATUS)
  .map(([state, name]) => {
    const rows = chores.filter((chore) => chore.state === state);
    return group(name, rows.map((chore) => `<li data-app-value="${chore.person}">${listItem({ state, title: chore.title, meta: `${name}, ${chore.on}, ${chore.person}`, end: choreMenu(chore) })}</li>`), 2);
  })
  .join("\n")}
</div>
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
${select("room", "Room", ROOMS.map((name) => [name, name]))}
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
  Maja: [["Pack the school bag", "07:30", true], ["Read for 20 minutes", "16:00", true], ["Football practice", "17:30", false], ["Brush teeth", "20:00", false]],
  Leo: [["Get dressed", "07:15", true], ["Feed the cat", "16:00", false], ["Draw a holiday card", "16:30", false], ["Bedtime story", "19:00", false]],
};
const week = [
  ["Thursday", "Swimming lesson", "Leo", "16:00"],
  ["Thursday", "Library visit", "Maja", "17:00"],
  ["Friday", "Bake gingerbread", "Maja and Leo", "15:00"],
  ["Saturday", "Ice skating", "Maja and Leo", "11:00"],
  ["Sunday", "Visit the grandparents", "Everyone", "13:00"],
];
const activityLeft = Object.entries(activities).flatMap(([who, today]) => today.filter(([, , done]) => !done).map(([title, time]) => ({ title, time, who })));

const kids = `
${pageAnswer(`Activities, ${day(TODAY)}`, `<span data-app-left>${activityLeft.length}</span> left today`, "", button("Add activity", { icon: "plus", attributes: 'type="button" data-hm-dialog-open="new-activity"', className: "hm-js-only" }))}
<div class="hm-grid">
${Object.entries(activities)
  .map(([name, today]) => {
    const done = today.filter(([, , checked]) => checked).length;
    return `<section class="hm-stack hm-stack--small" aria-label="${name}" data-app-progress>
<div class="hm-progress-list">${progressRow(name, "violet", done, today.length, `<span data-app-done>${done}</span> of ${today.length} done`, "", "h2")}</div>
${tasks(`Today for ${name}`, today.map(([title, time, checked]) => ({ title, meta: time, checked })))}
</section>`;
  })
  .join("\n")}
</div>
${section("Later this week", `<div class="hm-stack hm-stack--large">${[...new Set(week.map(([on]) => on))]
  .map((on) => group(day(on), week.filter(([other]) => other === on).map(([, title, who, time]) => `<li>${listItem({ time, hue: "violet", title, meta: who })}</li>`)))
  .join("\n")}</div>`)}`;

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
${pageAnswer(`Meals, ${day(TODAY)}`, dinner.dish, `${dinner.cook} cooks at 18:00. It takes ${dinner.minutes} minutes and feeds four.`, button("Shopping list", { icon: "cart", variant: "secondary", href: "/app/shopping.html" }))}
<dl class="hm-description-list">
<div><dt>${icon("basket")} Ingredients</dt><dd>Pasta, crushed tomatoes, onion, garlic, cheese</dd></div>
<div><dt>${icon("cart")} To buy</dt><dd>Nothing, it is all at home</dd></div>
</dl>
${section("The rest of the week", `<ul class="hm-list">
${meals
  .slice(today + 1)
  .map(({ on, dish, cook, minutes }) => {
    const change = `<button class="hm-button hm-button--tertiary hm-button--icon hm-js-only" type="button" data-hm-dialog-open="change-meal" data-hm-slot-day="${day(on)}">${icon("edit")}<span class="hm-visually-hidden">Change dinner on ${on}</span></button>`;
    return `<li>${listItem({ title: dish, meta: `${day(on)}, ${cook}, ${minutes} min`, end: change })}</li>`;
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
<div class="hm-stack hm-hue-teal" data-app-progress>
${pageAnswer("Shopping", `<span data-app-left>${groceries.length - bought}</span> to buy`, `<span data-app-done>${bought}</span> of ${groceries.length} bought`)}
${steps(bought, groceries.length)}
${tasks("Tick what is bought", groceries.map(([title, checked]) => ({ title, checked })))}
</div>
<form class="hm-form" method="get" action="/app/shopping.html">
${input("item", "Add to the list", { attributes: 'maxlength="60" autocomplete="off" required' })}
<div>${button("Add", { icon: "plus" })}</div>
</form>`;

/* Budget */

const MONTHS = ["September", "October", "November", "December"];
const CATEGORIES = [
  ["Housing", 9000, [8500, 8500, 8500, 9140], "blue"],
  ["Food", 7000, [6310, 6875, 6120, 5250], "clay"],
  ["Children", 1500, [1240, 980, 1180, 1390], "green"],
  ["Transport", 1200, [890, 890, 890, 890], "violet"],
  ["Leisure", 1800, [640, 480, 1495, 1235], "teal"],
];
const EXPENSES = {
  Today: [["14:10", "Groceries", "Food", 845], ["08:20", "Bus ticket", "Transport", 38]],
  Yesterday: [["17:45", "Cinema", "Leisure", 290], ["09:00", "Electricity", "Housing", 612]],
  "Monday 21 December": [["15:30", "Winter shoes", "Children", 499]],
};
const ALL_MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", ...MONTHS];
const money = (amount) => `${amount < 0 ? "−" : ""}${String(Math.abs(amount)).replace(/\B(?=(\d{3})+$)/g, "&nbsp;")}&nbsp;kr`;
const limit = CATEGORIES.reduce((sum, [, most]) => sum + most, 0);
const spentIn = (index) => CATEGORIES.reduce((sum, category) => sum + category[2][index], 0);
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
  return `<figure class="hm-chart${kind === "donut" ? " hm-chart--donut" : ""}" data-hm-chart="${kind}"${attributes}>
<figcaption><h2 class="hm-section-title" id="${id}">${title}</h2></figcaption>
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
  const rest = Object.fromEntries(CATEGORIES.map(([name, most, sums]) => [name, most - sums[index]]));
  const remark = (name) => `${money(Math.abs(rest[name]))} ${rest[name] < 0 ? "over" : "left"}`;
  const history = Object.entries(EXPENSES).map(([title, rows]) =>
    group(title, rows.map(([time, what, name, amount]) => {
      const [, most, sums] = CATEGORIES.find(([other]) => other === name);
      const details = `Counts towards ${name} in ${MONTHS[index]}. ${money(sums[index])} of ${money(most)} is used, so ${rest[name] < 0 ? `it is ${remark(name)}` : `${money(rest[name])} is left`}.`;
      return `<li data-app-value="${name}">${listItem({ time, hue: "green", title: what, meta: name, end: `<span class="hm-number">${money(-amount)}</span>`, details })}</li>`;
    })),
  );
  return `
<div class="hm-stack">
${pageAnswer(`Budget, ${MONTHS[index]} 2026`, `${money(Math.abs(left))} ${left < 0 ? "over" : "left"}`, "", button("Add expense", { icon: "plus", attributes: 'type="button" data-hm-dialog-open="new-expense"', className: "hm-js-only" }))}
<details class="hm-disclosure">
<summary>How it is calculated ${icon("chevron-down", "hm-icon--small")}</summary>
<dl class="hm-description-list hm-description-list--calculation">
<div><dt>Limit for the month</dt><dd>${money(limit)}</dd></div>
<div><dt>Spent so far</dt><dd>${money(-spent)}</dd></div>
<div><dt>Left</dt><dd>${money(left)}</dd></div>
</dl>
</details>
${monthPicker(index)}
</div>
${section("Categories", `<ul class="hm-progress-list">
${CATEGORIES.map(([name, most, sums]) => `<li>${progressRow(name, "green", sums[index], most, remark(name), `${money(sums[index])} of ${money(most)}`)}</li>`).join("\n")}
</ul>`)}
${index === MONTHS.length - 1 ? section("History", `<fieldset class="hm-chips hm-js-only" data-app-filter>
<legend class="hm-visually-hidden">Category</legend>
${["All", ...CATEGORIES.map(([name]) => name)].map((name, position) => `<label class="hm-chip"><input type="radio" name="category" value="${position ? name : ""}"${position ? "" : " checked"}>${name}</label>`).join("\n")}
</fieldset>
<div class="hm-stack hm-stack--large">
${history.join("\n")}
</div>`) : ""}
${chart(
  "bar",
  "Spent and limit",
  '<th scope="col">Month</th><th class="hm-table__number" scope="col" data-hm-hue="green">Spent</th><th class="hm-table__number" scope="col">Limit</th>',
  MONTHS.map((name, position) => `<tr><th scope="row">${name.slice(0, 3)}</th>${amountCell(spentIn(position))}${amountCell(limit)}</tr>`),
)}
${chart(
  "donut",
  `Spent by category in ${MONTHS[index]}`,
  '<th scope="col">Category</th><th class="hm-table__number" scope="col">Spent</th>',
  CATEGORIES.map(([name, , sums, hue]) => `<tr data-hm-hue="${hue}"><th scope="row">${name}</th>${amountCell(sums[index])}</tr>`),
  ` data-hm-total="${money(spent)}" data-hm-total-label="Total"`,
)}`;
}

const budgetDialogs = `
<dialog class="hm-dialog hm-dialog--sheet" id="new-expense" aria-labelledby="new-expense-title">
<form class="hm-dialog__content" method="get" action="/app/budget.html">
<div class="hm-dialog__header">
<h2 class="hm-card-title" id="new-expense-title">Add expense</h2>
<button class="hm-dialog__close" type="button" data-hm-dialog-close>${icon("close")}<span class="hm-visually-hidden">Close</span></button>
</div>
${input("expense", "What", { attributes: 'maxlength="80" autocomplete="off" required autofocus' })}
<div class="hm-form__row">
${input("amount", "Amount", { suffix: "kr", attributes: 'inputmode="decimal" autocomplete="off" required' })}
${select("category", "Category", CATEGORIES.map(([name]) => [name, name]))}
</div>
<div class="hm-button-group">
${button("Cancel", { variant: "secondary", attributes: 'type="button" data-hm-dialog-close' })}
${button("Save", { icon: "check" })}
</div>
</form>
</dialog>`;

/* Overview, more and settings */

const TOOLS = [
  { key: "cleaning", name: "Cleaning", icon: "tasks", hue: "blue", detail: `${count(overdueChores.length, "is", "are")} overdue`, left: "left", todo: chores.filter(({ state }) => state !== "done").map(({ title, on }) => ({ title, meta: on })) },
  { key: "activities", name: "Activities", icon: "users", hue: "violet", detail: "For the children today", left: "left", todo: activityLeft.map(({ title, time, who }) => ({ title, meta: `${who}, ${time}` })) },
  { key: "meals", name: "Meals", icon: "food", hue: "clay", fact: dinner.dish, detail: `${dinner.cook} cooks at 18:00` },
  { key: "shopping", name: "Shopping", icon: "cart", hue: "teal", detail: `${bought} of ${groceries.length} are bought`, left: "to buy", todo: groceries.filter(([, checked]) => !checked).map(([title]) => ({ title })) },
  { key: "budget", name: "Budget", icon: "pie", hue: "green", fact: `${money(limit - spentIn(MONTHS.length - 1))} left`, detail: `Housing is ${money(140)} over`, waits: true },
];
const SETTINGS = { key: "settings", name: "Settings", icon: "settings", detail: "Family and appearance" };
const factOf = ({ fact, todo, left }) => fact ?? `${todo.length} ${left}`;
const toolLinks = (tools) => `<ul class="hm-list">
${tools.map((tool) => `<li>${listItem({ title: tool.name, meta: tool.hue ? `${factOf(tool)}. ${tool.detail}` : tool.detail, href: `/app/${tool.key}.html` })}</li>`).join("\n")}
</ul>`;

function area(tool) {
  const waits = tool.waits ?? Boolean(tool.todo);
  const hidden = `<span class="hm-visually-hidden" data-app-waits>, ${waits ? "something" : "nothing"} waits</span>`;
  const href = `/app/${tool.key}.html`;
  if (!tool.todo) {
    return `<li class="hm-overview__area hm-hue-${tool.hue}"><div class="hm-overview__summary">
<h2 class="hm-overview__name">${dot(tool.hue, waits)}<a href="${href}">${tool.name}${hidden}</a></h2>
<span class="hm-overview__fact">${tool.fact}</span>
<span class="hm-overview__detail">${tool.detail}</span>
</div></li>`;
  }
  return `<li class="hm-overview__area hm-hue-${tool.hue}"><details data-app-progress>
<summary class="hm-overview__summary">
<span class="hm-overview__name">${dot(tool.hue)}${tool.name}${hidden}</span>
<span class="hm-overview__fact"><span data-app-left>${tool.todo.length}</span> ${tool.left}</span>
<span class="hm-overview__detail">${tool.detail} ${icon("chevron-down", "hm-icon--small")}</span>
</summary>
<div class="hm-overview__more">
${tasks(`${tool.name}, to do`, tool.todo)}
${link(`Show ${tool.name.toLowerCase()}`, href, "arrow-right")}
</div>
</details></li>`;
}

const next = [
  ...activityLeft.filter(({ time }) => time > "16:00").map(({ time, title, who }) => ({ time, hue: "violet", title, meta: `Activities, ${who}`, href: "/app/activities.html" })),
  { time: "18:00", hue: "clay", title: dinner.dish, meta: `Meals, ${dinner.cook}`, href: "/app/meals.html" },
].sort((a, b) => a.time.localeCompare(b.time));

const overview = `
${pageAnswer(day(TODAY), `${dinner.dish} at 18:00`, "", button("Add chore", { icon: "plus", href: "/app/chore.html" }))}
<ul class="hm-overview">
${TOOLS.map(area).join("\n")}
</ul>
${group("Next today", next.slice(0, 4).map((row) => `<li>${listItem(row)}</li>`), 2)}`;

const settings = `
<header class="hm-page-header"><div class="hm-page-header__text"><h1 class="hm-title">Settings</h1><p>Shared by all tools.</p></div></header>
${section("Family", `<div class="hm-table-wrap">
<table class="hm-table" aria-labelledby="family-heading">
<thead><tr><th scope="col" data-hm-sort="text">Name</th><th class="hm-table__number" scope="col" data-hm-sort="number">Chores this week</th></tr></thead>
<tbody>
${PEOPLE.map((name) => `<tr><th scope="row"><span class="hm-table__label"><span class="hm-avatar" aria-hidden="true">${name[0]}</span>${name}</span></th><td class="hm-table__number">${chores.filter(({ person }) => person === name).length}</td></tr>`).join("\n")}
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
<div class="hm-sidebar__header">
${brand(library)}
<button class="hm-sidebar__toggle hm-js-only" type="button" data-hm-sidebar-toggle aria-expanded="true">${icon("sidebar")}<span class="hm-visually-hidden">Sidebar</span></button>
</div>
<nav aria-label="Main">
<ul class="hm-nav">
${NAV.map((item) => `${item === SETTINGS ? '<li class="hm-nav__separator" aria-hidden="true"></li>\n' : ""}<li><a class="hm-nav__link" href="${address(item)}"${mark(item.key)}>${icon(item.icon)}${item.name}</a></li>`).join("\n")}
</ul>
</nav>
</header>
<main class="hm-main hm-stack" id="main" tabindex="-1" data-app-content>
${content}
${banner("This is a demo", "The family is invented, and nothing you enter is saved.", "info", "info", button("Back to the catalogue", { variant: "secondary", href: "/" }))}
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
    ...MONTHS.map((month, index) => ({ name: budgetName(index), title: `Budget for ${month}`, section: "budget", content: budget(index), dialogs: budgetDialogs })),
    { name: "settings", title: "Settings", section: "settings", content: settings },
    { name: "more", title: "More", section: "more", content: `<h1 class="hm-title">More</h1>\n${toolLinks([...TOOLS.slice(3), SETTINGS])}` },
  ].map((page) => ({ name: page.name, title: page.title, body: layout(page, library) }));
