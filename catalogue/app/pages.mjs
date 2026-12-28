/*
 * The example: a start page for a family and the apps it leads to, with invented data. Each app has
 * its own menu and one colour. The frame is the same in all of them.
 * Every page belongs to the same day, so they always look the same.
 */
import { button, group, icon, input, listItem, mark, menu, pageHeader, progress, progressRow, section, select, summary, taskList, toolMark } from "./parts.mjs";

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
].map(([title, room, on, person, minutes, state]) => ({ title, room, on, person, minutes, state }));
const doneChores = chores.filter(({ state }) => state === "done").length;
const overdueChores = chores.filter(({ state }) => state === "overdue");

const choreMenu = (chore) =>
  menu(`Actions for ${chore.title}`, [
    { label: "Change day", icon: "calendar", dialog: "change-chore", name: chore.title },
    { label: "Delete", icon: "trash", dialog: "delete-chore", name: chore.title, danger: true },
  ]);

const choreTable = (label, rows) => `<div class="hm-table-wrap">
<table class="hm-table" aria-label="${label}">
<thead><tr><th scope="col" data-hm-sort="text">Chore</th><th scope="col" data-hm-sort="text">Room</th><th scope="col" data-hm-sort="number">Day</th><th scope="col" data-hm-sort="text">Person</th><th class="hm-table__number" scope="col" data-hm-sort="number">Time</th><th scope="col">Status</th><th class="hm-table__actions" scope="col"><span class="hm-visually-hidden">Actions</span></th></tr></thead>
<tbody>
${rows
  .map(
    (chore) => `<tr${chore.state === "done" ? ' class="hm-table__row--done"' : ""} data-app-value="${chore.person}">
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
</div>`;
const choreRows = (rows) => rows.map((chore) => `<li data-app-value="${chore.person}">${listItem({ state: chore.state, title: chore.title, meta: `${STATUS[chore.state]}, ${chore.on}, ${chore.person}`, end: choreMenu(chore) })}</li>`);

const addChore = button("Add chore", { icon: "plus", href: "/app/chore.html" });
const cleaning = `
${pageHeader({ title: "Cleaning", actions: addChore })}
${summary({
  label: "This week",
  value: `${count(overdueChores.length, "chore is", "chores are")} overdue`,
  text: `${overdueChores[0].title}, ${overdueChores[0].person}.`,
  disc: { fact: chores.length - doneChores, label: "chores left" },
  more: `${progress(doneChores, chores.length)}<p class="hm-text--small">${doneChores} of ${chores.length} done</p>`,
})}
<fieldset class="hm-chips hm-js-only" data-app-filter>
<legend class="hm-visually-hidden">Person</legend>
${["Everyone", ...PEOPLE].map((name, index) => `<label class="hm-chip"><input type="radio" name="person" value="${index ? name : ""}"${index ? "" : " checked"}>${name}</label>`).join("\n")}
</fieldset>
<div class="hm-only-wide">
${choreTable("Chores this week", chores)}
</div>
<ul class="hm-list hm-only-narrow" aria-label="Chores this week">
${choreRows(chores).join("\n")}
</ul>`;

const rooms = `
${pageHeader({ title: "Rooms", text: "What is left in each room this week.", actions: addChore })}
<ul class="hm-list">
${ROOMS.map((room) => {
  const all = chores.filter((chore) => chore.room === room);
  const done = all.filter(({ state }) => state === "done").length;
  const state = done === all.length ? "done" : all.some((chore) => chore.state === "overdue") ? "overdue" : done ? "started" : "todo";
  return `<li>${listItem({ state, title: room, meta: `${done} of ${all.length} done`, end: `<span class="hm-list-item__meta">${{ done: "All done", overdue: "1 overdue" }[state] ?? `${all.length - done} left`}</span>` })}</li>`;
}).join("\n")}
</ul>`;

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
${pageHeader({ back: { name: "Cleaning", href: "/app/cleaning.html" }, title: "Add chore" })}
<form class="hm-card hm-form" method="get" action="/app/cleaning.html">
${input("title", "Chore", { attributes: 'maxlength="80" autocomplete="off" required data-hm-error="Write what to do"' })}
<div class="hm-form__row">
${select("room", "Room", ROOMS.map((name) => [name, name]))}
${select("who", "Person", personOptions, 'required data-hm-error="Choose a person"')}
</div>
<fieldset class="hm-field">
<legend class="hm-field__label">Repeat</legend>
<div class="hm-segmented-control">
${["Once", "Weekly", "Monthly"].map((name) => `<label class="hm-segmented-control__item"><input type="radio" name="repeat" value="${name.toLowerCase()}"${name === "Weekly" ? " checked" : ""}>${name}</label>`).join("\n")}
</div>
</fieldset>
<div class="hm-form__row">
${select("day", "Day", dayOptions)}
${input("minutes", "Time", { value: "15", suffix: "min", hint: "About how long it takes, in minutes.", attributes: 'inputmode="numeric" autocomplete="off" pattern="[1-9][0-9]{0,2}" required data-hm-error="Write a whole number from 1 to 999"' })}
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

const nextActivity = activityLeft.find(({ time }) => time > "16:30");

const addActivity = button("Add activity", { icon: "plus", attributes: 'type="button" data-hm-dialog-open="new-activity"', className: "hm-js-only" });
const kids = `
${pageHeader({ title: "Activities", actions: addActivity })}
${summary({
  label: day(TODAY),
  value: `${nextActivity.title} at ${nextActivity.time}`,
  text: `${nextActivity.who} is next.`,
  disc: { fact: `<span data-app-left>${activityLeft.length}</span>`, label: "left today" },
})}
<div class="hm-grid">
${Object.keys(activities)
  .map((name) => `<section aria-labelledby="${name.toLowerCase()}-heading">
<h2 class="hm-list__heading" id="${name.toLowerCase()}-heading">${name}</h2>
${taskList(activities[name].map(([title, time, checked]) => ({ title, meta: time, checked })), `Today for ${name}`)}
</section>`)
  .join("\n")}
</div>`;

const later = `
${pageHeader({ title: "Later this week", actions: addActivity })}
${[...new Set(week.map(([on]) => on))].map((on) => group(day(on), week.filter(([other]) => other === on).map(([, title, who, time]) => `<li>${listItem({ time, title, meta: who })}</li>`), 2)).join("\n")}`;

const kidsDialogs = `
<dialog class="hm-dialog hm-dialog--sheet" id="new-activity" aria-labelledby="new-activity-title">
<form class="hm-dialog__content" method="get" action="/app/activities.html">
<div class="hm-dialog__header">
<h2 class="hm-card-title" id="new-activity-title">Add activity</h2>
<button class="hm-dialog__close" type="button" data-hm-dialog-close>${icon("close")}<span class="hm-visually-hidden">Close</span></button>
</div>
${input("activity", "Activity", { attributes: 'maxlength="80" autocomplete="off" required data-hm-error="Write what the activity is" autofocus' })}
<fieldset class="hm-field">
<legend class="hm-field__label">For</legend>
<div>
${Object.keys(activities).map((name) => `<label class="hm-choice"><input class="hm-checkbox" type="checkbox" name="child" value="${name}" checked>${name}</label>`).join("\n")}
</div>
</fieldset>
<div class="hm-form__row">
${select("activity-day", "Day", dayOptions)}
${input("activity-time", "Time", { value: "16:00", attributes: 'type="time" required data-hm-error="Choose a time"' })}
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
${pageHeader({ title: "Meals" })}
${summary({
  label: `Dinner, ${day(TODAY)}`,
  value: dinner.dish,
  text: `${dinner.cook} cooks. It takes ${dinner.minutes} minutes and feeds four.`,
  disc: { fact: "18:00", label: "on the table" },
})}
<div class="hm-card">
<dl class="hm-description-list">
<div><dt>${icon("basket")} Ingredients</dt><dd>Pasta, crushed tomatoes, onion, garlic, cheese</dd></div>
<div><dt>${icon("cart")} To buy</dt><dd>Nothing, it is all at home</dd></div>
</dl>
</div>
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
${["Lentil stew", "Meatballs", "Omelette", "Tacos", "Vegetable curry"].map((dish) => `<li><label class="hm-option"><span class="hm-option__label">${dish}</span><input class="hm-radio" type="radio" name="dish" value="${dish}" required data-hm-error="Choose a dish"></label></li>`).join("\n")}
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
${pageHeader({
  title: `<span data-app-left>${groceries.length - bought}</span> to buy`,
  text: `<span data-app-done>${bought}</span> of ${groceries.length} bought`,
})}
<form class="hm-form" method="get" action="/app/shopping.html">
<div class="hm-form__row hm-form__row--items">
${input("item", "Add to the list", { attributes: 'maxlength="60" autocomplete="off" required data-hm-error="Write what to buy"' })}
${button("Add", { icon: "plus" })}
</div>
</form>
<div class="hm-stack">
<div data-app-progress>${progress(bought, groceries.length)}</div>
${taskList(groceries.map(([title, checked]) => ({ title, checked })), "To buy")}
</div>`;

/* Budget */

const MONTHS = ["September", "October", "November", "December"];
const CATEGORIES = [
  ["Housing", 9000, [8500, 8500, 8500, 9140], "blue"],
  ["Food", 7000, [6310, 6875, 6120, 5250], "clay"],
  ["Children", 1500, [1240, 980, 1180, 1390], "violet"],
  ["Transport", 1200, [890, 890, 890, 890], "green"],
  ["Other", 1800, [640, 480, 1495, 1235]],
];
const EXPENSES = {
  Today: [["14:10", "Groceries", "Food", 845], ["08:20", "Bus ticket", "Transport", 38]],
  Yesterday: [["17:45", "Cinema", "Other", 290], ["09:00", "Electricity", "Housing", 612]],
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

function chart(kind, title, head, rows, attributes = "", text = "") {
  const id = `${kind}-heading`;
  return `<figure class="hm-chart${kind === "donut" ? " hm-chart--donut" : ""}" data-hm-chart="${kind}"${attributes}>
<figcaption><h2 class="hm-section-title" id="${id}">${title}</h2>${text}</figcaption>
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
  return `
${pageHeader({ title: "Budget", actions: addExpense })}
${monthPicker(index)}
${summary({
    label: `${MONTHS[index]} 2026`,
    value: `${money(Math.abs(left))} ${left < 0 ? "over" : "left"}`,
    text: index ? `${money(Math.abs(spent - spentIn(index - 1)))} ${spent > spentIn(index - 1) ? "more" : "less"} spent than in ${MONTHS[index - 1]}.` : "",
    disc: { chart: "spent-disc", fact: money(spent), label: "spent" },
    more: `<details class="hm-disclosure"><summary>How it is worked out ${icon("chevron-down", "hm-icon--small")}</summary>
<dl class="hm-description-list hm-description-list--calculation">
<div><dt>Limit for the month</dt><dd>${money(limit)}</dd></div>
<div><dt>Spent so far</dt><dd>${money(-spent)}</dd></div>
<div><dt>Left</dt><dd>${money(left)}</dd></div>
</dl></details>`,
  })}
<div class="hm-grid">
${chart(
  "donut",
  `Spent by category in ${MONTHS[index]}`,
  '<th scope="col">Category</th><th class="hm-table__number" scope="col">Spent</th>',
  CATEGORIES.map(([name, , sums, hue]) => `<tr${hue ? ` data-hm-hue="${hue}"` : ""}><th scope="row">${name}</th>${amountCell(sums[index])}</tr>`),
  ' data-hm-disc="spent-disc"',
)}
${chart(
  "bar",
  "Spent each month",
  '<th scope="col">Month</th><th class="hm-table__number" scope="col">Spent</th>',
  MONTHS.map((name, position) => `<tr${position === index ? " data-hm-selected" : ""}><th scope="row">${name.slice(0, 3)}</th>${amountCell(spentIn(position))}</tr>`),
  "",
  `<p class="hm-text">${money(Math.round(MONTHS.reduce((sum, _, position) => sum + spentIn(position), 0) / MONTHS.length))} on average</p>`,
)}
</div>
${section("Limits", `<ul class="hm-progress-list">
${CATEGORIES.map(([name, most, sums]) => `<li>${progressRow(name, "clay", sums[index], most, remark(name), `${money(sums[index])} of ${money(most)}`)}</li>`).join("\n")}
</ul>`)}`;
}

const addExpense = button("Add expense", { icon: "plus", attributes: 'type="button" data-hm-dialog-open="new-expense"', className: "hm-js-only" });
const history = Object.entries(EXPENSES).map(([title, rows]) =>
  group(title, rows.map(([time, what, name, amount]) => {
    const [, most, sums] = CATEGORIES.find(([other]) => other === name);
    const rest = most - sums.at(-1);
    const details = `Counts towards ${name} in December. ${money(sums.at(-1))} of ${money(most)} is used, so ${rest < 0 ? `it is ${money(-rest)} over` : `${money(rest)} is left`}.`;
    return `<li data-app-value="${name}">${listItem({ time, title: what, meta: name, end: `<span class="hm-number">${money(-amount)}</span>`, details })}</li>`;
  }), 2),
);
const expenses = `
${pageHeader({ title: "Expenses", text: "The latest, day by day.", actions: addExpense })}
<fieldset class="hm-chips hm-js-only" data-app-filter>
<legend class="hm-visually-hidden">Category</legend>
${["All", ...CATEGORIES.map(([name]) => name)].map((name, position) => `<label class="hm-chip"><input type="radio" name="category" value="${position ? name : ""}"${position ? "" : " checked"}>${name}</label>`).join("\n")}
</fieldset>
${history.join("\n")}`;

const importFile = `
${pageHeader({ title: "Import from the bank", text: "Expenses that look like earlier ones get the same category." })}
<ol class="hm-step-list" aria-label="Import">
<li class="hm-step-list__item" aria-current="step"><span>Choose file</span></li>
<li class="hm-step-list__item"><span>Sort expenses</span></li>
<li class="hm-step-list__item"><span>Save</span></li>
</ol>
<form class="hm-form" method="get" action="/app/budget-import.html">
<div class="hm-field">
<div class="hm-file-upload">
${icon("upload")}
<label class="hm-file-upload__label" for="bank-file">File from the bank</label>
<p class="hm-file-upload__hint" id="bank-file-hint">Choose a CSV file<span class="hm-js-only"> or drop it here</span>. At most 5 MB.</p>
<input class="hm-file-upload__input" id="bank-file" name="bank-file" type="file" accept=".csv,text/csv" aria-describedby="bank-file-hint" required data-hm-max-size="5" data-hm-error="Choose a CSV file of at most 5 MB" data-hm-error-missing="Choose a file">
</div>
</div>
<div class="hm-button-group">${button("Next", { iconAfter: "arrow-right" })}</div>
</form>`;

const budgetDialogs = `
<dialog class="hm-dialog hm-dialog--sheet" id="new-expense" aria-labelledby="new-expense-title">
<form class="hm-dialog__content" method="get" action="/app/budget.html">
<div class="hm-dialog__header">
<h2 class="hm-card-title" id="new-expense-title">Add expense</h2>
<button class="hm-dialog__close" type="button" data-hm-dialog-close>${icon("close")}<span class="hm-visually-hidden">Close</span></button>
</div>
${input("expense", "What", { attributes: 'maxlength="80" autocomplete="off" required data-hm-error="Write what the money was for" autofocus' })}
<div class="hm-form__row">
${input("amount", "Amount", { suffix: "kr", attributes: 'inputmode="decimal" autocomplete="off" pattern="[0-9 ]+([.,][0-9]{1,2})?" required data-hm-error="Write the amount as a number, for example 120.50" data-hm-error-missing="Enter an amount"' })}
${select("category", "Category", CATEGORIES.map(([name]) => [name, name]))}
</div>
<div class="hm-button-group">
${button("Cancel", { variant: "secondary", attributes: 'type="button" data-hm-dialog-close' })}
${button("Save", { icon: "check" })}
</div>
</form>
</dialog>`;

/* The apps, the start page and settings */

const APPS = [
  { key: "cleaning", name: "Cleaning", icon: "tasks", hue: "blue", fact: `${chores.length - doneChores} left`, detail: `${count(overdueChores.length, "is", "are")} overdue`, pages: [["cleaning", "This week"], ["cleaning-rooms", "Rooms"]] },
  { key: "activities", name: "Activities", icon: "users", hue: "violet", fact: `${activityLeft.length} left today`, detail: `${nextActivity.title} is next`, pages: [["activities", "Today"], ["activities-later", "Later"]] },
  { key: "meals", name: "Meals", icon: "food", hue: "green", fact: dinner.dish, detail: `${dinner.cook} cooks at 18:00`, pages: [["meals", "This week"], ["shopping", "Shopping"]] },
  { key: "budget", name: "Budget", icon: "pie", hue: "clay", fact: `${money(limit - spentIn(MONTHS.length - 1))} left`, detail: `Housing is ${money(140)} over`, pages: [["budget", "Overview"], ["budget-expenses", "Expenses"], ["budget-import", "Import"]] },
];
const HOME = ["index", "Home", "home"];
const SETTINGS = ["settings", "Settings", "settings"];
const address = (key) => (key === "index" ? "/app/" : `/app/${key}.html`);

const next = [
  ...activityLeft.filter(({ time }) => time > "16:00").map(({ time, title, who }) => ({ time, hue: "violet", title, meta: `Activities, ${who}`, href: "/app/activities.html" })),
  { time: "18:00", hue: "green", title: dinner.dish, meta: `Meals, ${dinner.cook}`, href: "/app/meals.html" },
].sort((a, b) => a.time.localeCompare(b.time));

const home = `
${pageHeader({ title: "Good afternoon" })}
${summary({
  label: "Wednesday, week 52",
  value: `${overdueChores[0].title} is overdue`,
  disc: { fact: "23", label: "December" },
  more: button("Show the chore", { href: "/app/cleaning.html" }),
})}
<ul class="hm-tool-list" aria-label="Apps">
${APPS.map(({ key, name, icon: symbol, hue, fact, detail }) => `<li><a href="${address(key)}">
${toolMark(hue, symbol)}
<span class="hm-tool-list__name">${name}</span>
<span class="hm-tool-list__fact">${fact}</span>
<span class="hm-tool-list__detail">${detail}</span>
</a></li>`).join("\n")}
</ul>
${group("Next today", next.slice(0, 4).map((row) => `<li>${listItem(row)}</li>`), 2)}`;

const settings = `
${pageHeader({ title: "Settings", text: "Shared by all apps." })}
${section("Family", `<div class="hm-table-wrap">
<table class="hm-table" aria-labelledby="family-heading">
<thead><tr><th scope="col" data-hm-sort="text">Name</th><th class="hm-table__number" scope="col" data-hm-sort="number">Chores this week</th></tr></thead>
<tbody>
${PEOPLE.map((name) => `<tr><th scope="row"><span class="hm-table__label"><span class="hm-avatar" aria-hidden="true">${name[0]}</span>${name}</span></th><td class="hm-table__number">${chores.filter(({ person }) => person === name).length}</td></tr>`).join("\n")}
</tbody>
</table>
</div>`)}
${section("Appearance", `<div class="hm-card hm-form">
<fieldset class="hm-segmented-control hm-theme-setting hm-js-only">
  <legend class="hm-visually-hidden">Theme</legend>
  <label class="hm-segmented-control__item"><input type="radio" name="theme" value="system" data-hm-theme>${icon("monitor")} System</label>
  <label class="hm-segmented-control__item"><input type="radio" name="theme" value="light" data-hm-theme>${icon("sun")} Light</label>
  <label class="hm-segmented-control__item"><input type="radio" name="theme" value="dark" data-hm-theme>${icon("moon")} Dark</label>
</fieldset>
<p class="hm-text hm-text--small hm-text--muted">The app follows the theme of the device unless you choose another. The choice is saved in this browser.</p>
</div>`)}`;

const brand = (library) => `<a class="hm-brand" href="/app/"><img src="${library}/images/logo-mark.svg" alt="" width="32" height="32">Hemma</a>`;
const separator = '<li class="hm-nav__separator" aria-hidden="true"></li>';

/* Both menus have the same apps on every page. The other pages of an app are below it in the sidebar, and at the top of
   the page when there is no sidebar or it is collapsed. A page with a way back has only that. */
function layout({ name, app: key, content, dialogs = "", under = name }, library) {
  const app = APPS.find((one) => one.key === key);
  const link = (kind, to, text, current = to === under && "page") => `<a class="${kind}" href="${address(to)}"${current ? ` aria-current="${current}"` : ""}>${text}</a>`;
  const row = ([to, label, symbol]) => `<li>${link("hm-nav__link", to, `${icon(symbol)} ${label}`)}</li>`;
  const appRow = (one) => `<li>${link("hm-nav__link", one.key, `${icon(one.icon)} ${one.name}`)}
<ul class="hm-nav__sub">
${one.pages.slice(1).map(([to, label]) => `<li>${link("hm-nav__link", to, label)}</li>`).join("\n")}
</ul></li>`;
  const tab = ([to, label, symbol]) => `<li>${link("hm-tab-bar__link", to, `${icon(symbol)}<span>${label}</span>`, to === under ? "page" : to === key && "true")}</li>`;
  const pages = app && !content.includes("hm-page-header__back") ? `<nav class="hm-segmented-control hm-segmented-control--pages" aria-label="${app.name}">
${app.pages.map(([to, label]) => link("hm-segmented-control__item", to, label)).join("\n")}
</nav>` : "";
  return `<a class="hm-skip-link" href="#main">Skip to content</a>
<aside class="site-note hm-no-print" aria-label="About this app">
<p><strong>Example app</strong> <span>The family is invented, and nothing you enter is saved.</span></p>
<a class="hm-link" href="/">Back to the catalogue</a>
</aside>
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
${row(HOME)}
${APPS.map(appRow).join("\n")}
${separator}
${row(SETTINGS)}
</ul>
</nav>
</header>
<main class="hm-main hm-stack" id="main" tabindex="-1" data-app-content>
${pages}
${content}
</main>
<nav class="hm-tab-bar" aria-label="Main">
<ul>
${[HOME, ...APPS.map((one) => [one.key, one.name, one.icon])].map(tab).join("\n")}
</ul>
</nav>
</div>
${dialogs}
<template data-app-message>
<div class="hm-banner hm-tone-info" role="status" tabindex="-1">
${icon("info")}
<div class="hm-banner__body"><p class="hm-banner__title">Nothing is saved in the example app</p><p>In a real app this is where the change would be stored.</p></div>
<button class="hm-banner__dismiss" type="button" data-hm-dismiss>${icon("close")}<span class="hm-visually-hidden">Dismiss</span></button>
</div>
</template>`;
}

/* Returns the pages as { name, title, hue, body }, with {{icon}} marks to expand. */
export const appPages = (library) =>
  [
    { name: "index", title: "Home", content: home },
    { name: "cleaning", title: "Cleaning", app: "cleaning", content: cleaning, dialogs: choreDialogs },
    { name: "cleaning-rooms", title: "Rooms", app: "cleaning", content: rooms },
    { name: "chore", title: "Add chore", app: "cleaning", under: "cleaning", content: chore },
    { name: "activities", title: "Activities", app: "activities", content: kids, dialogs: kidsDialogs },
    { name: "activities-later", title: "Later this week", app: "activities", content: later, dialogs: kidsDialogs },
    { name: "meals", title: "Meals", app: "meals", content: mealPage, dialogs: mealDialogs },
    { name: "shopping", title: "Shopping", app: "meals", content: shopping },
    ...MONTHS.map((month, index) => ({ name: budgetName(index), title: `Budget for ${month}`, app: "budget", under: "budget", content: budget(index), dialogs: budgetDialogs })),
    { name: "budget-expenses", title: "Expenses", app: "budget", content: expenses, dialogs: budgetDialogs },
    { name: "budget-import", title: "Import", app: "budget", content: importFile },
    { name: "settings", title: "Settings", content: settings },
  ].map((page) => ({ name: page.name, title: page.title, hue: APPS.find(({ key }) => key === page.app)?.hue ?? "rose", body: layout(page, library) }));
