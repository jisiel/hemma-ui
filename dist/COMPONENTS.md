# Hemma UI 4.1.1: components

The HTML of every component. Addresses assume that Hemma UI is in `/static/vendor/hemma-ui/`. See [GUIDE.md](GUIDE.md) for the rules.

- [Typography](#typography)
- [App layout](#app-layout)
- [Month picker](#month-picker)
- [Page header](#page-header)
- [Sidebar](#sidebar)
- [Tab bar](#tab-bar)
- [Theme setting](#theme-setting)
- [Theme toggle](#theme-toggle)
- [Button](#button)
- [Chip](#chip)
- [Menu](#menu)
- [Segmented control](#segmented-control)
- [Checkbox](#checkbox)
- [Date picker](#date-picker)
- [Error summary](#error-summary)
- [File upload](#file-upload)
- [Filter bar](#filter-bar)
- [Radio button](#radio-button)
- [Search field](#search-field)
- [Select](#select)
- [Step list](#step-list)
- [Switch](#switch)
- [Text field](#text-field)
- [Board](#board)
- [Card](#card)
- [Description list](#description-list)
- [List](#list)
- [Summary](#summary)
- [Tool list](#tool-list)
- [Chart](#chart)
- [Key figure](#key-figure)
- [Table](#table)
- [Badge](#badge)
- [Banner](#banner)
- [Dialog](#dialog)
- [Empty state](#empty-state)
- [Progress indicator](#progress-indicator)
- [Status label](#status-label)

## Typography

Headings, text, links and numbers, set in Familjen Grotesk and Inter.

### Headings

```html
<div class="hm-stack">
  <p class="hm-title">Page title</p>
  <p class="hm-section-title">Section title, 22 px</p>
  <p class="hm-card-title">Card title, 19 px</p>
</div>
```

The classes set the look only. Choose the heading element from the structure of the page, with one `h1`.

### Text and links

```html
<div class="hm-stack hm-stack--small">
  <p class="hm-text">Body text, 16 px, with <a class="hm-link" href="/help">a link</a> in it.</p>
  <p class="hm-text hm-text--small hm-text--muted">Secondary text, 14 px.</p>
  <p class="hm-text"><a class="hm-link hm-link--action" href="/tasks">View tasks <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg></a></p>
</div>
```

### Numbers

```html
<div class="hm-stack hm-stack--small">
  <span class="hm-number hm-number--large">1 040 kWh</span>
  <span class="hm-number">−4.5 °C</span>
  <span class="hm-number hm-number--positive">All 12 done</span>
  <span class="hm-number hm-number--negative">15 kWh over</span>
</div>
```

Write the sign in the text. A number below zero is not red for that reason: `hm-number--negative` is for what is wrong or over a limit, and `hm-number--positive` for what is as it should be. Use a real minus sign and non-breaking spaces.

## App layout

The frame of every page: sidebar, top app bar, content and tab bar.

Apple: Split view. Google: Scaffold. Neither name is common on the web.

### Start page

```html
<a class="hm-skip-link" href="#main">Skip to content</a>
<div class="hm-shell">
  <aside class="hm-sidebar">
    <div class="hm-sidebar__header">
      <a class="hm-brand" href="/"><img src="/static/vendor/hemma-ui/images/logo-mark.svg" alt="" width="32" height="32">Hemma</a>
      <button class="hm-sidebar__toggle hm-js-only" type="button" data-hm-sidebar-toggle aria-expanded="true"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#sidebar"/></svg><span class="hm-visually-hidden">Sidebar</span></button>
    </div>
    <nav aria-label="Main">
      <ul class="hm-nav">
        <li><a class="hm-nav__link" href="/" aria-current="page"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg> Home</a></li>
        <li><a class="hm-nav__link" href="/tasks"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#tasks"/></svg> Tasks</a></li>
        <li><a class="hm-nav__link" href="/shopping"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#cart"/></svg> Shopping</a></li>
        <li><a class="hm-nav__link" href="/calendar"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#calendar"/></svg> Calendar</a></li>
        <li><a class="hm-nav__link" href="/energy"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#energy"/></svg> Energy</a></li>
        <li class="hm-nav__separator" aria-hidden="true"></li>
        <li><a class="hm-nav__link" href="/settings"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#settings"/></svg> Settings</a></li>
      </ul>
    </nav>
  </aside>
  <div>
    <header class="hm-top-app-bar">
      <a class="hm-brand" href="/"><img src="/static/vendor/hemma-ui/images/logo-mark.svg" alt="" width="32" height="32">Hemma</a>
      <a class="hm-button hm-button--secondary hm-button--icon" href="/account"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#user"/></svg><span class="hm-visually-hidden">Account</span></a>
    </header>
    <main class="hm-main hm-stack" id="main" tabindex="-1">
      <header class="hm-page-header"><div class="hm-page-header__text"><h1 class="hm-title">Good morning</h1></div></header>
      <section class="hm-summary" aria-label="Summary">
        <div class="hm-summary__text"><h2 class="hm-summary__value"><span class="hm-summary__label">Monday, week 52</span> 2 tasks are overdue</h2></div>
        <p class="hm-disc"><span class="hm-disc__fact">21</span> <span class="hm-disc__label">December</span></p>
        <div class="hm-summary__more"><a class="hm-button hm-button--primary" href="/tasks">Show the tasks</a></div>
      </section>
      <ul class="hm-tool-list" aria-label="Tools">
        <li><a href="/tasks"><span class="hm-tool-mark hm-hue-blue"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#tasks"/></svg></span> <span class="hm-tool-list__name">Tasks</span> <span class="hm-tool-list__fact">4 left</span> <span class="hm-tool-list__detail">2 are overdue</span></a></li>
        <li><a href="/shopping"><span class="hm-tool-mark hm-hue-teal"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#cart"/></svg></span> <span class="hm-tool-list__name">Shopping</span> <span class="hm-tool-list__fact">All bought</span> <span class="hm-tool-list__detail">Yesterday</span></a></li>
        <li><a href="/calendar"><span class="hm-tool-mark hm-hue-violet"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#calendar"/></svg></span> <span class="hm-tool-list__name">Calendar</span> <span class="hm-tool-list__fact">Dentist 14:30</span> <span class="hm-tool-list__detail">Maja</span></a></li>
      </ul>
      <section class="hm-stack" aria-labelledby="energy">
        <div class="hm-section-header">
          <h2 class="hm-section-title" id="energy">Energy used this month</h2>
          <a class="hm-link hm-link--action" href="/energy">View energy <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg></a>
        </div>
        <ul class="hm-progress-list">
          <li class="hm-progress-row hm-hue-green"><span class="hm-progress-row__label">Heating</span><progress class="hm-progress" value="640" max="900" aria-hidden="true"></progress><span class="hm-progress-row__value"><span>260 kWh left</span><span class="hm-progress-row__detail">640 of 900 kWh</span></span></li>
        </ul>
      </section>
    </main>
  </div>
</div>
<nav class="hm-tab-bar" aria-label="Main, small screens">
  <ul>
    <li><a class="hm-tab-bar__link" href="/" aria-current="page"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg><span>Home</span></a></li>
    <li><a class="hm-tab-bar__link" href="/tasks"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#tasks"/></svg><span>Tasks</span></a></li>
    <li><a class="hm-tab-bar__link" href="/shopping"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#cart"/></svg><span>Shopping</span></a></li>
    <li><a class="hm-tab-bar__link" href="/calendar"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#calendar"/></svg><span>Calendar</span></a></li>
  </ul>
</nav>
```

Only one of the two navigations is shown at a time. The hidden one is also hidden from screen readers.

The top app bar is shown only together with the tab bar. It is the way on a phone to what has no place in the tab bar. One such page, for example settings or the account, is a button with an icon as above. Several pages, and signing out, go in a [menu](#menu) with `hm-menu__trigger--outlined` in the same place. On wide screens the same pages are last in the sidebar.

Every page starts with a [page header](#page-header). Put the hue of the tool on the `body`, as in `class="hm-body hm-hue-clay"`. The summary, checkboxes, switches and charts then get it. The frame has the same colours in every tool, so that only the content changes.

### Several apps

A home often has a start page and several apps. Keep the frame the same in all of them: the same apps in both menus on every page. The other pages of an app are below it in the [sidebar](#sidebar), and at the top of the page when there is no sidebar or it is collapsed.

### From page to page

Where the browser can, the old page stays until the new one is ready and the navigation stands still. Two things in the head help: preload the two fonts, and write `blocking="render"` on the script. The guide has the whole head.

### Sign-in

```html
<div class="hm-shell">
  <div>
    <header class="hm-top-app-bar"><a class="hm-brand" href="/"><img src="/static/vendor/hemma-ui/images/logo-mark.svg" alt="" width="32" height="32">Hemma</a></header>
    <main class="hm-main hm-main--small hm-stack" id="main" tabindex="-1">
      <header class="hm-page-header"><div class="hm-page-header__text"><h1 class="hm-title">Sign in</h1></div></header>
      <form class="hm-card hm-form" method="post" action="/sign-in">
        <div class="hm-field"><label class="hm-field__label" for="sign-in-name">Name</label><input class="hm-input" id="sign-in-name" name="name" autocomplete="username" required></div>
        <div class="hm-field"><label class="hm-field__label" for="sign-in-password">Password</label><input class="hm-input" id="sign-in-password" name="password" type="password" autocomplete="current-password" required></div>
        <button class="hm-button hm-button--primary" type="submit">Sign in</button>
      </form>
    </main>
  </div>
</div>
```

A page before sign-in has no sidebar and no tab bar. The content then has the whole window, and the top app bar is shown at every width. `hm-main--small` places one small form in the middle.

### Layout classes

- `hm-stack` places children below each other with 16 px between, or 8 and 24 px with `--small` and `--large`.
- `hm-inline` places them in a row that wraps. `--between` pushes them to the two ends.
- `hm-form` puts space between fields and is as wide as the page. `hm-form__row` in it places fields side by side when there is room. `hm-form__row--items` keeps short and long fields, a checkbox and a button on one line, with `hm-field--short` on the narrow fields.
- `hm-grid` makes equal columns as long as they fit. A column is at least 16rem. `--compact` keeps pairs side by side on phones. For groups side by side, see [Board](#board).
- `hm-no-print` hides an element on paper. The navigation is hidden already, and paper is always light. A button with `data-hm-print` prints the page. It is not on the paper, nor are the buttons in the page header. Give other buttons `hm-no-print`.
- `hm-only-wide` and `hm-only-narrow` show an element from 600 px or below it.
- The widths in these pages are for ordinary text. With larger text in the browser the layouts for small screens come sooner. Write the media queries of the app in `em` too, 37.5em for 600 px and 64em for 1024 px.

## Month picker

Previous, next and a grid of months, made of links. Also for a week or a day.

Apple: none. Google: none. Neither has a picker for whole months. Not called a date picker, because no day is chosen.

### Month picker

```html
<nav class="hm-month-picker" aria-label="Month">
  <a class="hm-month-picker__step" href="/budget/2026-11" rel="prev"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-left"/></svg><span class="hm-visually-hidden">Previous month</span></a>
  <details class="hm-menu">
    <summary class="hm-month-picker__trigger"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#calendar"/></svg> December 2026 <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-down"/></svg></summary>
    <div class="hm-menu__panel hm-menu__panel--start hm-month-picker__panel">
      <div class="hm-month-picker__year">
        <div class="hm-month-picker__year-header">
          <button class="hm-js-only" type="button" data-hm-year-step="-1"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-left"/></svg><span class="hm-visually-hidden">Previous year</span></button>
          <span>2026</span>
          <button class="hm-js-only" type="button" data-hm-year-step="1"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg><span class="hm-visually-hidden">Next year</span></button>
        </div>
        <ul class="hm-month-picker__months">
          <li><a class="hm-month-picker__month" href="/budget/2026-01" aria-label="January 2026">Jan</a></li>
          <li><a class="hm-month-picker__month" href="/budget/2026-02" aria-label="February 2026">Feb</a></li>
          <li><a class="hm-month-picker__month" href="/budget/2026-03" aria-label="March 2026">Mar</a></li>
          <li><a class="hm-month-picker__month" href="/budget/2026-04" aria-label="April 2026">Apr</a></li>
          <li><a class="hm-month-picker__month" href="/budget/2026-05" aria-label="May 2026">May</a></li>
          <li><a class="hm-month-picker__month" href="/budget/2026-06" aria-label="June 2026">Jun</a></li>
          <li><a class="hm-month-picker__month" href="/budget/2026-07" aria-label="July 2026">Jul</a></li>
          <li><a class="hm-month-picker__month" href="/budget/2026-08" aria-label="August 2026">Aug</a></li>
          <li><a class="hm-month-picker__month" href="/budget/2026-09" aria-label="September 2026">Sep</a></li>
          <li><a class="hm-month-picker__month" href="/budget/2026-10" aria-label="October 2026">Oct</a></li>
          <li><a class="hm-month-picker__month" href="/budget/2026-11" aria-label="November 2026">Nov</a></li>
          <li><a class="hm-month-picker__month" href="/budget/2026-12" aria-label="December 2026" aria-current="date">Dec</a></li>
        </ul>
      </div>
      <div class="hm-month-picker__year">
        <div class="hm-month-picker__year-header">
          <button class="hm-js-only" type="button" data-hm-year-step="-1"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-left"/></svg><span class="hm-visually-hidden">Previous year</span></button>
          <span>2025</span>
          <button class="hm-js-only" type="button" data-hm-year-step="1"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg><span class="hm-visually-hidden">Next year</span></button>
        </div>
        <ul class="hm-month-picker__months">
          <li><a class="hm-month-picker__month" href="/budget/2025-11" aria-label="November 2025">Nov</a></li>
          <li><a class="hm-month-picker__month" href="/budget/2025-12" aria-label="December 2025">Dec</a></li>
        </ul>
      </div>
    </div>
  </details>
  <span class="hm-month-picker__step" aria-disabled="true"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg><span class="hm-visually-hidden">No later month</span></span>
</nav>
```

Every month is a link to its own page. The server writes the name of the month, the two steps and which month is current. With script one year is shown at a time. Without it every year is listed, so put the newest first. The current month has `aria-current="date"`. A month without data is a `span` with `aria-disabled="true"`.

In the grid the arrow keys move by month and by row, and Home and End go to the first and last month.

### A week at a time

```html
<nav class="hm-month-picker" aria-label="Week">
  <a class="hm-month-picker__step" href="/plan/2026-w52" rel="prev"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-left"/></svg><span class="hm-visually-hidden">Previous week</span></a>
  <span class="hm-month-picker__trigger">Week 53, 28 Dec – 3 Jan</span>
  <a class="hm-month-picker__step" href="/plan/2027-w01" rel="next"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg><span class="hm-visually-hidden">Next week</span></a>
</nav>
```

A week or a day has the same two steps, with a text between them instead of the menu.

To choose a whole year, use a segmented control with links, or a select when there are more than five.

## Page header

The heading of a page and its main action, in the same place on every page.

Apple: Title in a toolbar. Google: Top app bar. A header inside the page. The bar at the top of a small screen is the top app bar.

There are two kinds of page. Can you say in one number, or in one or two words, how things are going? Then it is an <strong>overview</strong>, with a [summary](#summary) after the header. Otherwise it is a <strong>working page</strong>, and the work comes straight after the header. When in doubt, choose a working page.

### Overview

```html
<main class="hm-main hm-stack hm-hue-clay">
  <header class="hm-page-header">
    <div class="hm-page-header__text"><h1 class="hm-title">Energy</h1></div>
    <div class="hm-page-header__actions"><a class="hm-button hm-button--primary" href="/readings/new"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#plus"/></svg> Add reading</a></div>
  </header>
  <section class="hm-summary" aria-label="Summary">
    <div class="hm-summary__text">
      <h2 class="hm-summary__value"><span class="hm-summary__label">December 2026</span> 260 kWh left</h2>
    </div>
    <p class="hm-disc"><span class="hm-disc__fact">640</span> <span class="hm-disc__label">kWh used</span></p>
    <div class="hm-summary__more"><p>40 kWh less than in November.</p></div>
  </section>
  <section class="hm-stack" aria-labelledby="readings">
    <h2 class="hm-section-title" id="readings">Latest readings</h2>
    <ul class="hm-list">
      <li class="hm-list-item"><div class="hm-list-item__row"><span class="hm-list-item__text"><span class="hm-list-item__title">Heating</span><span class="hm-list-item__meta">21 December</span></span><span class="hm-number">22 kWh</span></div></li>
    </ul>
  </section>
</main>
```

### Working page

```html
<main class="hm-main hm-stack hm-hue-clay">
  <header class="hm-page-header">
    <div class="hm-page-header__text">
      <a class="hm-page-header__back" href="/energy"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-left"/></svg>Energy</a>
      <h1 class="hm-title">6 readings to check</h1>
      <p>24 of 30 were read automatically.</p>
    </div>
    <div class="hm-page-header__actions"><a class="hm-button hm-button--secondary" href="/import/file">Change file</a></div>
  </header>
  <ul class="hm-list">
    <li class="hm-list-item"><div class="hm-list-item__row"><span class="hm-list-item__text"><span class="hm-list-item__title">Heating</span><span class="hm-list-item__meta">3 December</span></span><span class="hm-number">22 kWh</span></div></li>
    <li class="hm-list-item"><div class="hm-list-item__row"><span class="hm-list-item__text"><span class="hm-list-item__title">Hot water</span><span class="hm-list-item__meta">5 December</span></span><span class="hm-number">9 kWh</span></div></li>
  </ul>
</main>
```

- The header is the first thing in `hm-main`. It looks the same on every page, so that nothing moves when someone goes between them.
- The main action is in `hm-page-header__actions`, beside the heading at every width where it fits. In a form it is last in the form instead.
- A page under another page has a link back above its heading.

## Sidebar

The main navigation from 1024 px.

Apple: Sidebar. Google: Navigation drawer.

### Sidebar

```html
<div class="hm-shell">
  <aside class="hm-sidebar">
    <div class="hm-sidebar__header">
      <a class="hm-brand" href="/"><img src="/static/vendor/hemma-ui/images/logo-mark.svg" alt="" width="32" height="32">Hemma</a>
      <button class="hm-sidebar__toggle hm-js-only" type="button" data-hm-sidebar-toggle aria-expanded="true"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#sidebar"/></svg><span class="hm-visually-hidden">Sidebar</span></button>
    </div>
    <nav aria-label="Main">
      <ul class="hm-nav">
        <li><a class="hm-nav__link" href="/"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg> Home</a></li>
        <li><a class="hm-nav__link" href="/meals"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#food"/></svg> Meals</a></li>
        <li>
          <a class="hm-nav__link" href="/budget" aria-current="page"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#pie"/></svg> Budget</a>
          <ul class="hm-nav__sub">
            <li><a class="hm-nav__link" href="/budget/expenses">Expenses</a></li>
            <li><a class="hm-nav__link" href="/budget/import">Import</a></li>
          </ul>
        </li>
        <li class="hm-nav__separator" aria-hidden="true"></li>
        <li><a class="hm-nav__link" href="/settings"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#settings"/></svg> Settings</a></li>
      </ul>
    </nav>
  </aside>
  <main class="hm-main hm-stack">
    <header class="hm-page-header"><div class="hm-page-header__text"><h1 class="hm-title">Budget</h1></div></header>
  </main>
</div>
```

Below 1024 px the sidebar is hidden and the tab bar takes over. A long sidebar stays where it was when a new page opens.

The current page is a filled row, in the same colour in every tool. The rows are the same on every page. An app with several pages has the others in an `hm-nav__sub`, always in sight, and its own row leads to its first page. Only Home, the apps and settings have icons, so that they stand out from the pages below them. Two levels is the most.

The button collapses the sidebar to a narrow strip, with each name below its icon, and expands it again. About eleven letters fit there. A longer word is divided by the browser when it knows the language of the page. Put `&shy;` where it may be divided to be sure, as in `Einstel&shy;lungen`. The strip has only the first level, at most seven rows, and marks the app while one of its other pages is open. Those pages are then at the top of the page, see [Segmented control](#segmented-control). The choice is kept in the browser and applies on the next page. Keep the names short. Leave the button out if the sidebar should always be open.

Who is signed in, or something else that is not a page, can be last in the sidebar in a `<div class="hm-sidebar__footer">`. It is hidden while the sidebar is collapsed, so nothing may be only there.

### Attributes

- `data-hm-sidebar-toggle` on the button. The script keeps `aria-expanded` up to date.
- `hemma-ui-theme.min.js` in the head applies the choice before the page is drawn, so the sidebar does not jump.

## Tab bar

The main navigation at the bottom of screens below 1024 px.

Apple: Tab bar. Google: Navigation bar. The name from Apple, like the sidebar. For Apple a navigation bar is at the top.

### Tab bar

```html
<main class="hm-main hm-stack">
  <header class="hm-page-header"><div class="hm-page-header__text"><h1 class="hm-title">Home</h1></div></header>
</main>
<nav class="hm-tab-bar" aria-label="Main">
  <ul>
    <li><a class="hm-tab-bar__link" href="/" aria-current="page"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg><span>Home</span></a></li>
    <li><a class="hm-tab-bar__link" href="/tasks"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#tasks"/></svg><span>Tasks</span></a></li>
    <li><a class="hm-tab-bar__link" href="/shopping"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#cart"/></svg><span>Shopping</span></a></li>
    <li><a class="hm-tab-bar__link" href="/budget"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#pie"/></svg><span>Budget</span></a></li>
  </ul>
</nav>
```

Three to five links, each with an icon and one short word, at most about seven letters. A longer word can be cut off on a small phone or with large text. They are Home and the apps used most, and the same on every page. The start page lists every app, see [Tool list](#tool-list). On another page of an app, mark the app with `aria-current="true"`. The pages of an app are at the top of the page, see [Segmented control](#segmented-control). Never hide or disable a link.

## Theme setting

Lets people choose the light theme, the dark theme or the one of the device.

Apple: none. Google: none. Both describe dark mode, but not as a component. It is a segmented control.

### Kept in the browser

```html
<fieldset class="hm-segmented-control hm-theme-setting hm-js-only">
  <legend class="hm-visually-hidden">Theme</legend>
  <label class="hm-segmented-control__item"><input type="radio" name="theme-example" value="system" data-hm-theme><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#monitor"/></svg> System</label>
  <label class="hm-segmented-control__item"><input type="radio" name="theme-example" value="light" data-hm-theme><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#sun"/></svg> Light</label>
  <label class="hm-segmented-control__item"><input type="radio" name="theme-example" value="dark" data-hm-theme><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#moon"/></svg> Dark</label>
</fieldset>
```

It always has these three choices, in this order and with these icons. The icons go above the words by themselves when it is narrow. Where there is only room for an icon, use the [theme toggle](#theme-toggle).

Each radio button has `data-hm-theme` and the value `system`, `light` or `dark`. The choice applies at once and is kept in this browser. Every page needs `hemma-ui-theme.min.js`. Without script the setting is hidden and the app follows the device.

### Kept on the server

### Form for the server

```html
<form class="hm-form" method="post" action="/settings/theme">
  <fieldset class="hm-segmented-control hm-theme-setting">
    <legend class="hm-visually-hidden">Theme</legend>
    <label class="hm-segmented-control__item"><input type="radio" name="server-theme" value="system" checked><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#monitor"/></svg> System</label>
    <label class="hm-segmented-control__item"><input type="radio" name="server-theme" value="light"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#sun"/></svg> Light</label>
    <label class="hm-segmented-control__item"><input type="radio" name="server-theme" value="dark"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#moon"/></svg> Dark</label>
  </fieldset>
  <div><button class="hm-button hm-button--primary" type="submit">Save</button></div>
</form>
```

To let the setting work without script, or follow a person to other devices, use an ordinary form without `data-hm-theme`. Save the choice on the server and write `data-theme="light"` or `data-theme="dark"` on the html element, or nothing for the theme of the device. Keep `hemma-ui-theme.min.js`, which also places the sidebar. It changes the theme only when a control with `data-hm-theme` has saved a choice in the browser, so use only one of the two ways in an app.

## Theme toggle

A button that changes between the light and the dark theme, where there is little room.

Apple: none. Google: none. Neither has it as a component. It is the common name on the web.

### Theme toggle

```html
<button class="hm-button hm-button--tertiary hm-button--icon hm-theme-toggle hm-js-only" type="button" data-hm-theme-toggle>
  <span class="hm-theme-toggle__dark"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#moon"/></svg><span class="hm-visually-hidden">Change to the dark theme</span></span>
  <span class="hm-theme-toggle__light"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#sun"/></svg><span class="hm-visually-hidden">Change to the light theme</span></span>
</button>
```

The icon and the hidden text say what a press does. Only one of the two is in sight, so write both.

From the start the app follows the device. The first press chooses the other theme, and the next one goes back to following the device. The choice is kept in this browser, in the same place as for the [theme setting](#theme-setting), and the two follow each other. Every page needs `hemma-ui-theme.min.js`. Without script the button is hidden.

### Which one to use

- The toggle suits a top app bar or the foot of a sidebar, where there is room for one icon.
- The [theme setting](#theme-setting) suits a page with settings. It shows all three choices and says which one is chosen.
- An app can have both. An app that keeps the theme on the server has only the setting.

## Button

One family with four variants. Use one primary button in each view.

Apple: Button. Google: Button.

### Variants

```html
<div class="hm-inline">
  <button class="hm-button hm-button--primary" type="button">Save</button>
  <button class="hm-button hm-button--secondary" type="button">Cancel</button>
  <button class="hm-button hm-button--tertiary" type="button">Show details</button>
  <button class="hm-button hm-button--danger" type="button"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg> Delete</button>
  <button class="hm-button hm-button--danger-solid" type="button">Delete</button>
</div>
```

The outlined red button starts a deletion. The solid red one confirms it, and is only used in the confirmation dialog or on the confirmation page.

### Disabled

```html
<div class="hm-inline">
  <button class="hm-button hm-button--primary" type="button" disabled>Save</button>
  <button class="hm-button hm-button--secondary" type="button" disabled>Cancel</button>
  <button class="hm-button hm-button--tertiary" type="button" disabled>Show details</button>
  <button class="hm-button hm-button--danger" type="button" disabled><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg> Delete</button>
</div>
```

### Busy

```html
<div class="hm-inline">
  <button class="hm-button hm-button--primary" type="button" aria-busy="true">Saving…</button>
  <button class="hm-button hm-button--secondary" type="button" aria-busy="true">Waiting…</button>
  <button class="hm-button hm-button--danger" type="button" aria-busy="true">Deleting…</button>
</div>
```

### Send a form once

```html
<form method="post" action="/save" data-hm-submit-once>
  <button class="hm-button hm-button--primary" type="submit" data-hm-busy-label="Saving…">Save</button>
</form>
```

The button turns busy and the form cannot be sent again. Reload this page to reset the example. The server should still handle a repeated request, since script may not run. Do not use this for a form that downloads a file, because the page stays and the button remains busy.

### With icons

```html
<div class="hm-inline">
  <a class="hm-button hm-button--primary" href="/tasks/new"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#plus"/></svg> New task</a>
  <a class="hm-button hm-button--secondary" href="/tasks/1">Show details <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#arrow-right"/></svg></a>
</div>
```

Use `a` to go to a page and `button` to do something. They look the same.

### Icon buttons

```html
<div class="hm-inline">
  <button class="hm-button hm-button--primary hm-button--icon" type="button"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#plus"/></svg><span class="hm-visually-hidden">Add</span></button>
  <button class="hm-button hm-button--secondary hm-button--icon" type="button"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#edit"/></svg><span class="hm-visually-hidden">Edit</span></button>
  <button class="hm-button hm-button--danger hm-button--icon" type="button"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg><span class="hm-visually-hidden">Delete</span></button>
</div>
```

### Button group

```html
<div class="hm-button-group">
  <button class="hm-button hm-button--secondary" type="button">Cancel</button>
  <button class="hm-button hm-button--primary" type="button">Save</button>
</div>
```

### Classes and attributes

- `data-hm-submit-once` on the form, `data-hm-busy-label` on the button.

## Chip

Small choices that filter what a page shows.

Apple: none. Google: Chip.

### Choice chips

```html
<fieldset class="hm-chips">
  <legend class="hm-visually-hidden">Status</legend>
  <label class="hm-chip"><input type="radio" name="chip-status" value="all" checked>All</label>
  <label class="hm-chip"><input type="radio" name="chip-status" value="todo">To do</label>
  <label class="hm-chip"><input type="radio" name="chip-status" value="done">Done</label>
  <label class="hm-chip"><input type="radio" name="chip-status" value="archived" disabled>Archived</label>
</fieldset>
```

Use checkboxes instead of radio buttons when several can be chosen. Below 600 px the chips stay on one row that scrolls sideways, which suits a filter.

### Choices that are all in sight

```html
<fieldset class="hm-chips hm-chips--wrap">
  <legend class="hm-field__label">Seats in row A</legend>
  <label class="hm-chip"><input type="checkbox" name="seat" value="A1">1</label>
  <label class="hm-chip"><input type="checkbox" name="seat" value="A2" checked>2</label>
  <label class="hm-chip"><input type="checkbox" name="seat" value="A3" checked>3</label>
  <label class="hm-chip"><input type="checkbox" name="seat" value="A4" disabled>4<span class="hm-visually-hidden">, taken</span></label>
  <label class="hm-chip"><input type="checkbox" name="seat" value="A5">5</label>
  <label class="hm-chip"><input type="checkbox" name="seat" value="A6">6</label>
  <label class="hm-chip"><input type="checkbox" name="seat" value="A7">7</label>
  <label class="hm-chip"><input type="checkbox" name="seat" value="A8">8</label>
</fieldset>
```

With `hm-chips--wrap` they go on several rows instead, for a choice in a form where everything must be in sight. Say above the first row what a pale chip means.

When a choice is missing, put the chips in an `hm-field` with an `hm-field__error` last, as for [radio buttons](#radio-button).

### Chips as links

```html
<nav aria-label="Quick filters">
  <ul class="hm-chips">
    <li><a class="hm-chip" href="/tasks" aria-current="true">All</a></li>
    <li><a class="hm-chip" href="/tasks?show=overdue">Overdue <span class="hm-badge">2</span></a></li>
    <li><a class="hm-chip" href="/tasks?show=mine">Mine</a></li>
  </ul>
</nav>
```

Each link is the address of the page with that filter. The server lists what matches and puts `aria-current="true"` on the chip in use.

### Active filters

```html
<ul class="hm-chips" aria-label="Active filters">
  <li><a class="hm-chip hm-chip--removable" href="/tasks?status=todo"><span class="hm-visually-hidden">Remove filter</span> Room: Kitchen <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#close"/></svg></a></li>
  <li><a class="hm-chip hm-chip--removable" href="/tasks?room=kitchen"><span class="hm-visually-hidden">Remove filter</span> Status: To do <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#close"/></svg></a></li>
  <li><a class="hm-button hm-button--tertiary" href="/tasks">Clear filters</a></li>
</ul>
```

Each chip links to the same page without that filter.

## Menu

A list of actions that opens from a button.

Apple: Menu, opened with a pull-down button. Google: Menu.

### Row menu

```html
<details class="hm-menu">
  <summary class="hm-menu__trigger hm-menu__trigger--outlined"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#more"/></svg><span class="hm-visually-hidden">Actions for Water the plants</span></summary>
  <ul class="hm-menu__panel hm-menu__panel--start">
    <li><a class="hm-menu__item" href="/tasks/1"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#eye"/></svg> Show details</a></li>
    <li><a class="hm-menu__item" href="/tasks/1/edit"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#edit"/></svg> Edit</a></li>
    <li><button class="hm-menu__item" type="button"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#copy"/></svg> Duplicate</button></li>
    <li class="hm-menu__separator" aria-hidden="true"></li>
    <li><a class="hm-menu__item hm-menu__item--danger" href="/tasks/1/delete"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg> Delete</a></li>
  </ul>
</details>
```

The panel lines up with the right edge of the button, or moves sideways when there is no room. Add `hm-menu__panel--start` to line it up with the left edge. Name the row in the hidden text, so that each menu button is unique.

An action that changes something is a form in the item: `<li><form method="post" action="/tasks/2/copy"><button class="hm-menu__item">Duplicate</button></form></li>`.

### In the top app bar

```html
<header class="hm-top-app-bar">
  <a class="hm-brand" href="/"><img src="/static/vendor/hemma-ui/images/logo-mark.svg" alt="" width="32" height="32">Hemma</a>
  <details class="hm-menu">
    <summary class="hm-menu__trigger hm-menu__trigger--outlined"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#menu"/></svg><span class="hm-visually-hidden">More</span></summary>
    <ul class="hm-menu__panel">
      <li><a class="hm-menu__item" href="/account"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#user"/></svg> Account</a></li>
      <li><a class="hm-menu__item" href="/settings"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#settings"/></svg> Settings</a></li>
      <li class="hm-menu__separator" aria-hidden="true"></li>
      <li><form method="post" action="/sign-out"><button class="hm-menu__item" type="submit"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#logout"/></svg> Sign out</button></form></li>
    </ul>
  </details>
</header>
<main class="hm-main hm-stack">
  <header class="hm-page-header"><div class="hm-page-header__text"><h1 class="hm-title">Today</h1></div></header>
</main>
```

The pages that have no place in the tab bar, see [App layout](#app-layout).

### Keyboard

- Enter or Space opens and closes the menu. Arrow down opens it and moves to the first item.
- Arrow up and down, Home and End move between items. Tab also works.
- Escape closes the menu and returns to the button.

## Segmented control

Two to five choices in a track, where the selected one is raised.

Apple: Segmented control. Google: Segmented button.

### Segmented control in a form

```html
<fieldset class="hm-segmented-control">
  <legend class="hm-visually-hidden">Priority</legend>
  <label class="hm-segmented-control__item"><input type="radio" name="segment-priority" value="low">Low</label>
  <label class="hm-segmented-control__item"><input type="radio" name="segment-priority" value="normal" checked>Normal</label>
  <label class="hm-segmented-control__item"><input type="radio" name="segment-priority" value="high">High</label>
</fieldset>
```

### Segmented control as navigation

```html
<nav class="hm-segmented-control" aria-label="Length of time">
  <a class="hm-segmented-control__item" href="/energy" aria-current="page">Month</a>
  <a class="hm-segmented-control__item" href="/energy?period=quarter">Quarter</a>
  <a class="hm-segmented-control__item" href="/energy?period=year">Year</a>
</nav>
```

Each link is the address of a page. The server shows it and puts `aria-current="page"` on its link.

### Pages of an app

```html
<main class="hm-main hm-stack">
  <nav class="hm-segmented-control hm-segmented-control--pages" aria-label="Budget">
    <a class="hm-segmented-control__item" href="/budget">Overview</a>
    <a class="hm-segmented-control__item" href="/budget/expenses" aria-current="page">Expenses</a>
    <a class="hm-segmented-control__item" href="/budget/import">Import</a>
  </nav>
  <header class="hm-page-header"><div class="hm-page-header__text"><h1 class="hm-title">Expenses</h1></div></header>
</main>
```

With `hm-segmented-control--pages` it has the pages of the open app, first in `main`. It is shown below 1024 px and when the [sidebar](#sidebar) is collapsed, since the sidebar shows them otherwise. Use two to five pages, and leave it out on a page with a link back. Five have room at 390 px when their names are short, about nine letters on average. On a smaller phone, or with longer names, the row scrolls and the open page is in sight.

To save a choice at once, put `data-hm-submit-on-change` on its form, see [Switch](#switch).

Arrow keys move between radio buttons. Links are reached with Tab.

## Checkbox

Choose any number of options, or turn one on.

Apple: Checkbox, a style of toggle. Google: Checkbox.

### Checkboxes

```html
<div class="hm-stack hm-stack--small">
  <label class="hm-choice"><input class="hm-checkbox" type="checkbox" checked>Include finished tasks</label>
  <label class="hm-choice"><input class="hm-checkbox" type="checkbox">Include drafts</label>
  <label class="hm-choice"><input class="hm-checkbox" type="checkbox" disabled>Not available</label>
  <label class="hm-choice"><input class="hm-checkbox" type="checkbox" checked>Remind me the day before</label>
</div>
```

### Things to do

```html
<ul class="hm-list" aria-label="To do">
  <li><label class="hm-choice hm-choice--task"><input class="hm-checkbox" type="checkbox"><span>Clean the oven<span class="hm-choice__hint">Kitchen, 45 min</span></span><span class="hm-choice__done">Done</span></label></li>
  <li><label class="hm-choice hm-choice--task"><input class="hm-checkbox" type="checkbox" checked><span>Water the plants<span class="hm-choice__hint">Living room, 10 min</span></span><span class="hm-choice__done">Done</span></label></li>
  <li><label class="hm-choice hm-choice--task"><input class="hm-checkbox" type="checkbox"><span>Vacuum all floors<span class="hm-choice__hint">Whole home, 40 min</span></span><span class="hm-choice__done">Done</span></label></li>
</ul>
```

With `hm-choice--task` the name of a thing to do is crossed out. The row gets another background and shows the word "Done" when it is ticked. It stays where it is, so nobody loses sight of it and a tick by mistake is easy to undo. Keep the same order when the page is opened again. Leave the class out for a setting. A setting that applies at once is a [switch](#switch).

### Ticks that are saved at once

```html
<form method="post" action="/chores/ticks" data-hm-submit-on-change>
  <ul class="hm-list" aria-label="Before bedtime">
    <li><label class="hm-choice hm-choice--task"><input class="hm-checkbox" type="checkbox" name="done" value="1" checked><span>Pack the bag</span><span class="hm-choice__done">Done</span></label></li>
    <li>
      <label class="hm-choice hm-choice--task"><input class="hm-checkbox" type="checkbox" name="done" value="2"><span>Read chapter 4<span class="hm-choice__hint">Swedish, for Friday</span></span><span class="hm-choice__done">Done</span></label>
      <details class="hm-disclosure hm-choice__more"><summary>Instructions <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-down"/></svg></summary><p>Write down five words that are new to you.</p></details>
    </li>
  </ul>
  <noscript><button class="hm-button hm-button--secondary" type="submit">Save</button></noscript>
</form>
```

With `data-hm-submit-on-change` the form is sent when something is ticked. Let the server answer with a redirect to the same page, which then stands where the person left it. A box that is not ticked is not sent, so save every task in the form. Without the attribute, end the form with a Save button.

What belongs to a task, such as instructions or a file, comes after its label in an element with `hm-choice__more`.

## Date picker

Choose a day. The browser shows its own calendar.

Apple: Date picker. Google: Date picker.

### Date picker

```html
<div class="hm-field">
  <label class="hm-field__label" for="date">Date</label>
  <input class="hm-input" id="date" name="date" type="date" value="2026-12-21">
</div>
```

## Error summary

Lists what to correct, first in a form with several fields.

Apple: none. Google: none. Neither has this component. The name comes from the GOV.UK Design System.

### Error summary

```html
<div class="hm-form">
  <div class="hm-error-summary" role="alert" tabindex="-1">
    <h2 class="hm-card-title"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#error"/></svg> Check the form</h2>
    <ul>
      <li><a href="#quantity">Enter a quantity greater than 0.</a></li>
    </ul>
  </div>
  <div class="hm-field">
    <label class="hm-field__label" for="quantity">Quantity</label>
    <input class="hm-input" id="quantity" name="quantity" value="0" inputmode="decimal" aria-invalid="true" aria-describedby="quantity-error">
    <p class="hm-field__error" id="quantity-error"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#error"/></svg> Enter a quantity greater than 0.</p>
  </div>
</div>
```

Place the summary first in the form when it has several fields. Each error is a link to its field, by the `id` of the control. It is for errors from the server. What the browser finds is shown at the fields only, see [Text field](#text-field).

## File upload

Pick a file, or drop it on the field.

Apple: none. Google: none. Neither has this component. It is the file input of HTML.

### File upload

```html
<form class="hm-form" method="post" action="/import" enctype="multipart/form-data">
  <div class="hm-field">
    <div class="hm-file-upload">
      <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#upload"/></svg>
      <label class="hm-file-upload__label" for="import-file">List to import</label>
      <p class="hm-file-upload__hint" id="import-file-hint">Choose a CSV file<span class="hm-js-only"> or drop it here</span>. At most 5 MB.</p>
      <input class="hm-file-upload__input" id="import-file" name="import-file" type="file" accept=".csv,text/csv" aria-describedby="import-file-hint" required data-hm-max-size="5" data-hm-error="Choose a CSV file of at most 5 MB" data-hm-error-missing="Choose a file">
    </div>
  </div>
  <div><button class="hm-button hm-button--primary" type="submit">Next</button></div>
</form>
```

### File upload with an error

```html
<div class="hm-field">
  <div class="hm-file-upload">
    <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#upload"/></svg>
    <label class="hm-file-upload__label" for="wrong-file">List to import</label>
    <p class="hm-file-upload__hint" id="wrong-file-hint">Choose a CSV file. At most 5 MB.</p>
    <input class="hm-file-upload__input" id="wrong-file" name="wrong-file" type="file" accept=".csv,text/csv" aria-invalid="true" aria-describedby="wrong-file-hint wrong-file-error">
  </div>
  <p class="hm-field__error" id="wrong-file-error"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#error"/></svg> The file has no column called Name.</p>
</div>
```

The file field is the browser's own, so choosing a file works without script. Its button is in the language of the browser, not of the page. The browser does not check the size, nor the type of a dropped file. With `data-hm-error` the script checks both, with `data-hm-max-size` in MB. With `multiple` each file is checked. The server must check type and size in either case.

## Filter bar

One GET form. On small screens the fields open in a sheet.

Apple: none. Google: none. Neither has this component. It is made of a search field, selects and a sheet.

The page shows the filter in its address, so a filtered list can be bookmarked and survives going back. Resize the window below 600 px, or open the small example, to see the sheet.

### Filter bar

```html
<div class="hm-stack">
  <form class="hm-filter-bar" method="get" action="/tasks" data-hm-filter-bar>
    <div class="hm-input-group"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#search"/></svg><input class="hm-input" type="search" name="q" aria-label="Search tasks" placeholder="Search tasks"></div>
    <div class="hm-filter-bar__fields">
      <div class="hm-field">
        <label class="hm-field__label" for="filter-status">Status</label>
        <div class="hm-select-wrap"><select class="hm-select" id="filter-status" name="status"><option value="">All</option><option>To do</option><option>Done</option></select></div>
      </div>
      <div class="hm-field">
        <label class="hm-field__label" for="filter-room">Room</label>
        <div class="hm-select-wrap"><select class="hm-select" id="filter-room" name="room"><option value="">All</option><option>Kitchen</option><option>Garden</option></select></div>
      </div>
      <button class="hm-button hm-button--secondary" type="submit"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#filter"/></svg> Show</button>
    </div>
    <button class="hm-button hm-button--secondary hm-filter-bar__open" type="button" data-hm-dialog-open="filter-sheet"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#filter"/></svg> Filter (0)</button>
    <dialog class="hm-dialog hm-dialog--sheet" id="filter-sheet" aria-labelledby="filter-sheet-title">
      <div class="hm-dialog__content">
        <div class="hm-dialog__header">
          <h2 class="hm-card-title" id="filter-sheet-title">Filter</h2>
          <button class="hm-dialog__close" type="button" data-hm-dialog-close><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#close"/></svg><span class="hm-visually-hidden">Close</span></button>
        </div>
        <div data-hm-filter-slot></div>
      </div>
    </dialog>
  </form>
  <ul class="hm-list" aria-label="Tasks">
    <li class="hm-list-item"><div class="hm-list-item__row"><span class="hm-list-item__text"><span class="hm-list-item__title">Clean the oven</span><span class="hm-list-item__meta">Kitchen, to do</span></span></div></li>
    <li class="hm-list-item"><div class="hm-list-item__row"><span class="hm-list-item__text"><span class="hm-list-item__title">Rake the leaves</span><span class="hm-list-item__meta">Garden, to do</span></span></div></li>
    <li class="hm-list-item"><div class="hm-list-item__row"><span class="hm-list-item__text"><span class="hm-list-item__title">Wipe the shelves</span><span class="hm-list-item__meta">Kitchen, done</span></span></div></li>
  </ul>
</div>
```

The form asks for the same page with the choices in its address. The server lists what matches, keeps the choices in the fields and says so when nothing does.

The search field can be left out. A search without other fields is a [search field](#search-field) in a form of its own.

The server writes the number in "Filter (0)". It is how many of the fields in the sheet that have a value. The search is not counted, and neither is "Sort by" with the usual order, so give that option `value=""`. The search field is narrow on a phone, so its placeholder is one or two short words. The full name is in `aria-label`.

### On a small screen

```html
<main class="hm-main hm-stack">
  <header class="hm-page-header"><div class="hm-page-header__text"><h1 class="hm-title">Tasks</h1></div></header>
  <form class="hm-filter-bar" method="get" action="/tasks" data-hm-filter-bar>
    <div class="hm-input-group"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#search"/></svg><input class="hm-input" type="search" name="q" aria-label="Search tasks" placeholder="Search tasks"></div>
    <div class="hm-filter-bar__fields">
      <div class="hm-field">
        <label class="hm-field__label" for="filter-status">Status</label>
        <div class="hm-select-wrap"><select class="hm-select" id="filter-status" name="status"><option value="">All</option><option>To do</option><option>Done</option></select></div>
      </div>
      <button class="hm-button hm-button--primary" type="submit">Show tasks</button>
    </div>
    <button class="hm-button hm-button--secondary hm-filter-bar__open" type="button" data-hm-dialog-open="filter-sheet"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#filter"/></svg> Filter (0)</button>
    <dialog class="hm-dialog hm-dialog--sheet" id="filter-sheet" aria-labelledby="filter-sheet-title">
      <div class="hm-dialog__content">
        <div class="hm-dialog__header">
          <h2 class="hm-card-title" id="filter-sheet-title">Filter</h2>
          <button class="hm-dialog__close" type="button" data-hm-dialog-close><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#close"/></svg><span class="hm-visually-hidden">Close</span></button>
        </div>
        <div data-hm-filter-slot></div>
      </div>
    </dialog>
  </form>
  <ul class="hm-list" aria-label="Tasks">
    <li class="hm-list-item"><div class="hm-list-item__row"><span class="hm-list-item__text"><span class="hm-list-item__title">Clean the oven</span><span class="hm-list-item__meta">Kitchen, to do</span></span></div></li>
    <li class="hm-list-item"><div class="hm-list-item__row"><span class="hm-list-item__text"><span class="hm-list-item__title">Rake the leaves</span><span class="hm-list-item__meta">Garden, to do</span></span></div></li>
    <li class="hm-list-item"><div class="hm-list-item__row"><span class="hm-list-item__text"><span class="hm-list-item__title">Wipe the shelves</span><span class="hm-list-item__meta">Kitchen, done</span></span></div></li>
  </ul>
</main>
```

The fields are moved, not copied, so there is one set of controls. Without script they stay visible below the search field.

## Radio button

Choose one of a few options that are all visible.

Apple: Radio button, a style of toggle. Google: Radio button.

### Radio buttons

```html
<fieldset class="hm-field">
  <legend class="hm-field__label">Repeat</legend>
  <label class="hm-choice"><input class="hm-radio" type="radio" name="repeat" value="never" checked>Never</label>
  <label class="hm-choice"><input class="hm-radio" type="radio" name="repeat" value="monthly">Every month</label>
  <label class="hm-choice"><input class="hm-radio" type="radio" name="repeat" value="yearly" disabled>Every year</label>
</fieldset>
```

### Options with more text

```html
<fieldset class="hm-field">
  <legend class="hm-field__label">Time</legend>
  <ul class="hm-option-list">
    <li><label class="hm-option"><input class="hm-radio" type="radio" name="time" value="8" checked><span class="hm-option__label">08.00–11.00<span class="hm-option__hint">Before lunch</span></span></label></li>
    <li><label class="hm-option"><input class="hm-radio" type="radio" name="time" value="11" disabled><span class="hm-option__label">11.00–14.00<span class="hm-option__hint">Booked by a neighbour</span></span><span class="hm-status-label hm-tone-neutral">Taken</span></label></li>
  </ul>
</fieldset>
```

An option that cannot be chosen is `disabled` and says why. For a radio button or checkbox outside a list, put the text in a `span` with `hm-choice__hint` inside it.

### Error

```html
<fieldset class="hm-field" aria-describedby="colour-error">
  <legend class="hm-field__label">Colour</legend>
  <label class="hm-choice"><input class="hm-radio" type="radio" id="colour" name="colour" value="red" aria-invalid="true">Red</label>
  <label class="hm-choice"><input class="hm-radio" type="radio" name="colour" value="blue" aria-invalid="true">Blue</label>
  <p class="hm-field__error" id="colour-error"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#error"/></svg> Choose a colour.</p>
</fieldset>
```

### Searchable option list

```html
<div class="hm-form">
  <div class="hm-input-group hm-js-only"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#search"/></svg><input class="hm-input" type="search" aria-label="Search room" placeholder="Search room" data-hm-filter-list="room-options"></div>
  <fieldset class="hm-field">
    <legend class="hm-visually-hidden">Room</legend>
    <ul class="hm-option-list" id="room-options">
      <li><label class="hm-option"><span class="hm-option__label">Kitchen</span><input class="hm-radio" type="radio" name="option" value="kitchen" checked></label></li>
      <li><label class="hm-option"><span class="hm-option__label">Garden</span><input class="hm-radio" type="radio" name="option" value="garden"></label></li>
      <li><label class="hm-option"><span class="hm-option__label">Garage</span><input class="hm-radio" type="radio" name="option" value="garage"></label></li>
      <li><label class="hm-option"><span class="hm-option__label">Storage</span><input class="hm-radio" type="radio" name="option" value="storage"></label></li>
    </ul>
    <p class="hm-option-list__empty" data-hm-filter-empty="room-options" role="status" hidden>No room matches.</p>
  </fieldset>
</div>
```

The search field has `data-hm-filter-list` with the id of the list. The text shown when nothing matches has `data-hm-filter-empty` with the same id.

## Search field

A text field for searching.

Apple: Search field. Google: Search bar.

### Search field

```html
<div class="hm-field">
  <label class="hm-field__label" for="search">Search</label>
  <div class="hm-input-group"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#search"/></svg><input class="hm-input" id="search" name="q" type="search" placeholder="Search tasks"></div>
</div>
```

When there is no room for a visible label, use `aria-label` on the input instead.

### With a button

```html
<form class="hm-filter-bar" method="get" action="/people" role="search">
  <div class="hm-input-group"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#search"/></svg><input class="hm-input" type="search" name="q" aria-label="Search people" placeholder="Search people"></div>
  <button class="hm-button hm-button--secondary" type="submit">Search</button>
</form>
```

With more fields it is a [filter bar](#filter-bar).

## Select

Choose one of many options from a list that opens.

Apple: Pop-up button. Google: Exposed dropdown menu. Named after the HTML element. Material calls its web component Select too.

### Select

```html
<div class="hm-form">
  <div class="hm-field">
    <label class="hm-field__label" for="room">Room</label>
    <div class="hm-select-wrap">
      <select class="hm-select" id="room" name="room">
        <option>Kitchen</option>
        <option>Garden</option>
        <option>Garage</option>
        <option>Storage</option>
      </select>
    </div>
  </div>
  <div class="hm-field">
    <label class="hm-field__label" for="room-disabled">Room, disabled</label>
    <div class="hm-select-wrap">
      <select class="hm-select" id="room-disabled" disabled><option>Kitchen</option></select>
    </div>
  </div>
</div>
```

### Select with an error

```html
<div class="hm-field">
  <label class="hm-field__label" for="room-wrong">Room</label>
  <div class="hm-select-wrap">
    <select class="hm-select" id="room-wrong" name="room" required aria-invalid="true" aria-describedby="room-wrong-error"><option value="">Choose a room</option><option>Kitchen</option><option>Garden</option></select>
  </div>
  <p class="hm-field__error" id="room-wrong-error"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#error"/></svg> Choose a room.</p>
</div>
```

In a row of a list or a table, where the name is beside the field, leave out the label and name the field with `aria-label`, as in `aria-label="Role of Sam"`.

This is the browser's own select element. Browsers that can style the open list show it in the design of Hemma UI, others show their own.

To save a choice at once, put `data-hm-submit-on-change` on its form, see [Switch](#switch).

## Step list

Shows how far a task or a case has come.

Apple: none. Google: none. Not called a stepper. In the guidelines from Apple a stepper changes a number up and down.

### Steps

```html
<ol class="hm-step-list" aria-label="Import">
  <li class="hm-step-list__item hm-step-list__item--done"><a href="/import/file">Choose file<span class="hm-visually-hidden">, done</span></a></li>
  <li class="hm-step-list__item" aria-current="step"><span>Match columns</span></li>
  <li class="hm-step-list__item"><span>Preview</span></li>
  <li class="hm-step-list__item"><span>Import</span></li>
</ol>
```

In a task of several pages, each step is a page of its own, and a step that is done can be a link back to it. It also suits a case, such as received, planned and done. On small screens only the current step shows its name, so do not let the list be the only place where the others are named.

## Switch

Turn something on or off, at once.

Apple: Switch, a style of toggle. Google: Switch.

### Switches

```html
<div>
  <label class="hm-choice"><input class="hm-switch" type="checkbox" role="switch" checked>Remind me about homework</label>
  <label class="hm-choice"><input class="hm-switch" type="checkbox" role="switch">Remind me about bills</label>
  <label class="hm-choice"><input class="hm-switch" type="checkbox" role="switch" disabled>Not available</label>
</div>
```

Only for a setting that applies at once, without a button that saves it. In a form with a save button, use a [checkbox](#checkbox).

### Saved at once

```html
<form method="post" action="/settings/notices" data-hm-submit-on-change>
  <label class="hm-choice"><input class="hm-switch" type="checkbox" role="switch" name="late" value="1" checked>Warn when a loan is late</label>
  <label class="hm-choice"><input class="hm-switch" type="checkbox" role="switch" name="morning" value="1">Email the plan each morning</label>
  <noscript><button class="hm-button hm-button--secondary" type="submit">Save</button></noscript>
</form>
```

With `data-hm-submit-on-change` the form is sent when a switch in it changes, and also a checkbox, a radio button or a select. Text fields wait for the button. Without script the button in `noscript` does it. Let the server answer with a redirect to the same page, which then stands where the person left it. Save every switch in the form, since one that is off is not sent.

## Text field

Label, input, hint and error in the same order everywhere.

Apple: Text field. Google: Text field.

### Text field

```html
<div class="hm-form">
  <div class="hm-field">
    <label class="hm-field__label" for="description">Description</label>
    <input class="hm-input" id="description" name="description" value="Water the plants" aria-describedby="description-hint">
    <p class="hm-field__hint" id="description-hint">Shown in lists and reminders.</p>
  </div>
  <div class="hm-field">
    <label class="hm-field__label" for="weight">Weight</label>
    <div class="hm-input-group">
      <input class="hm-input hm-input--number" id="weight" name="weight" value="1 200" inputmode="decimal" autocomplete="off">
      <span class="hm-input-group__suffix" aria-hidden="true">g</span>
    </div>
  </div>
</div>
```

### Error

```html
<div class="hm-form">
  <div class="hm-field">
    <label class="hm-field__label" for="quantity">Quantity</label>
    <input class="hm-input" id="quantity" name="quantity" value="0" inputmode="decimal" aria-invalid="true" aria-describedby="quantity-error">
    <p class="hm-field__error" id="quantity-error"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#error"/></svg> Enter a quantity greater than 0.</p>
  </div>
</div>
```

The server decides what is valid and writes the error into the page. Say how to fix it.

### Checked before it is sent

```html
<form class="hm-form" method="post" action="/plants">
  <div class="hm-field">
    <label class="hm-field__label" for="plant">Plant</label>
    <input class="hm-input" id="plant" name="plant" autocomplete="off" required data-hm-error="Write the name of the plant">
  </div>
  <div class="hm-field">
    <label class="hm-field__label" for="days">Days between watering</label>
    <input class="hm-input hm-input--number" id="days" name="days" inputmode="numeric" autocomplete="off" pattern="[1-9][0-9]?" required data-hm-error="Write a whole number from 1 to 99" data-hm-error-missing="Enter the number of days">
  </div>
  <div><button class="hm-button hm-button--primary" type="submit">Save</button></div>
</form>
```

With the rules of HTML, such as `required`, `type`, `pattern`, `min` and `max`, the person gets the answer before the form is sent. The script shows it as the same error text at the field, moves focus to the first one and takes the text away when the value is right. This works for every control in a form, also in a dialog.

- `data-hm-error` is the text, and says how to correct the value. Without it the browser's own text is shown, in the language of the browser.
- `data-hm-error-missing` is the text for an empty field, when it needs another one.
- `data-hm-max-size` is the largest file in MB, for a file field with `data-hm-error`.

For a rule that HTML does not have, call `setCustomValidity` on the control with the text. Without script the browser shows its own message. The server must check everything in either case.

### Disabled and read-only

```html
<div class="hm-form">
  <div class="hm-field">
    <label class="hm-field__label" for="disabled-example">Owner</label>
    <input class="hm-input" id="disabled-example" value="Household" disabled>
  </div>
  <div class="hm-field">
    <label class="hm-field__label" for="readonly-example">Reference</label>
    <input class="hm-input" id="readonly-example" value="2026-0042" readonly>
  </div>
</div>
```

### Several lines

```html
<div class="hm-field">
  <label class="hm-field__label" for="note">Note <span class="hm-field__optional">(optional)</span></label>
  <textarea class="hm-textarea" id="note" name="note"></textarea>
</div>
```

### Accessibility

- Every control has a visible label, tied with `for` and `id`. A placeholder is not a label.
- Hints and errors are tied to the control with `aria-describedby`.
- An invalid control has `aria-invalid="true"`, which also gives it the red border.

### Rows that can be added and removed

```html
<form class="hm-form" method="post" action="/meals">
  <button class="hm-visually-hidden" type="submit" tabindex="-1" aria-hidden="true">Save</button>
  <fieldset class="hm-field">
    <legend class="hm-field__label">Ingredients</legend>
    <div class="hm-form__row hm-form__row--items">
      <div class="hm-field hm-field--short"><label class="hm-field__label" for="amount-1">Amount</label><input class="hm-input" id="amount-1" name="amount" value="lots" aria-invalid="true" aria-describedby="row-1-error"></div>
      <div class="hm-field hm-field--short"><label class="hm-field__label" for="unit-1">Unit</label><input class="hm-input" id="unit-1" name="unit" value="g"></div>
      <div class="hm-field"><label class="hm-field__label" for="ingredient-1">Name</label><input class="hm-input" id="ingredient-1" name="ingredient" value="Pasta"></div>
      <button class="hm-button hm-button--secondary hm-button--icon" type="submit" name="remove" value="1"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg><span class="hm-visually-hidden">Remove Pasta</span></button>
      <p class="hm-field__error" id="row-1-error"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#error"/></svg> Write the amount as a number.</p>
    </div>
  </fieldset>
  <div><button class="hm-button hm-button--secondary" type="submit" name="add" value="1"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#plus"/></svg> Add a row</button></div>
  <div><button class="hm-button hm-button--primary" type="submit">Save</button></div>
</form>
```

Add and Remove submit the form, and the server shows it again with one row more or less. Enter presses the first submit button, so a hidden Save comes first.

## Board

Groups side by side, such as what is to do, in progress and done.

Apple: none. Google: none. Neither has this component. It is the common name on the web.

### Board

```html
<main class="hm-main hm-stack">
  <header class="hm-page-header"><div class="hm-page-header__text"><h1 class="hm-title">Tasks</h1></div></header>
  <div class="hm-grid hm-grid--board">
    <section class="hm-stack hm-stack--small" aria-labelledby="board-todo">
      <h2 class="hm-card-title" id="board-todo">To do</h2>
      <article class="hm-card hm-card--link hm-stack hm-stack--small">
        <h3 class="hm-card-title"><a class="hm-link" href="/tasks/1">Clean the oven</a></h3>
        <p class="hm-text hm-text--muted">Kitchen</p>
        <form method="post" action="/tasks/1/start"><button class="hm-button hm-button--secondary" type="submit">Start<span class="hm-visually-hidden"> Clean the oven</span></button></form>
      </article>
      <article class="hm-card hm-card--link hm-stack hm-stack--small">
        <h3 class="hm-card-title"><a class="hm-link" href="/tasks/2">Water the plants</a></h3>
        <p class="hm-text hm-text--muted">Garden</p>
        <form method="post" action="/tasks/2/start"><button class="hm-button hm-button--secondary" type="submit">Start<span class="hm-visually-hidden"> Water the plants</span></button></form>
      </article>
    </section>
    <section class="hm-stack hm-stack--small" aria-labelledby="board-started">
      <h2 class="hm-card-title" id="board-started">In progress</h2>
      <article class="hm-card hm-card--link hm-stack hm-stack--small">
        <h3 class="hm-card-title"><a class="hm-link" href="/tasks/3">Vacuum all floors</a></h3>
        <p class="hm-text hm-text--muted">Whole home</p>
        <form method="post" action="/tasks/3/finish"><button class="hm-button hm-button--secondary" type="submit">Finish<span class="hm-visually-hidden"> Vacuum all floors</span></button></form>
      </article>
    </section>
    <section class="hm-stack hm-stack--small" aria-labelledby="board-done">
      <h2 class="hm-card-title" id="board-done">Done</h2>
      <p class="hm-text hm-text--muted">Nothing here.</p>
    </section>
  </div>
</main>
```

Each group is a section with a heading of its own, so that a screen reader says which one a card is in. From 1024 px the groups are beside each other with lines between, from 600 px two by two, and on a phone below each other. Two to four groups have room.

A card moves with a button, not only by being dragged, so that it works with a keyboard and on a phone. The button sends a form. The server saves the new state and answers with a redirect to the same page, where the card is in its new group. A group without cards says so.

The heading of the card is the link to the task, see [Card](#card). When there is only one group, or many things in each, a [list](#list) is easier to read.

## Card

One thing that can be opened, moved or chosen as a whole.

Apple: Box. Google: Card. Card is the common name on the web.

Use a card only for a unit, such as a dish with a photo or a task on a board. Rows, tables and charts have a surface of their own and need no card, see [List](#list) and [Table](#table). Cards do not go inside cards.

### Cards that open a page

```html
<ul class="hm-grid">
  <li class="hm-card hm-card--link hm-stack hm-stack--small">
    <img class="hm-image hm-image--cover" src="/meal-pasta.svg" alt="">
    <h2 class="hm-card-title"><a class="hm-link" href="/meals/1">Tomato pasta</a></h2>
    <p class="hm-text hm-text--muted">25 min</p>
  </li>
  <li class="hm-card hm-card--link hm-stack hm-stack--small">
    <img class="hm-image hm-image--cover" src="/meal-soup.svg" alt="">
    <h2 class="hm-card-title"><a class="hm-link" href="/meals/2">Pea soup</a></h2>
    <p class="hm-text hm-text--muted">40 min</p>
  </li>
</ul>
```

The whole card can be pressed, and the link is still only the heading for a screen reader. Buttons and other links in the card still work by themselves.

A photo has `hm-image`, so that it is never wider than its card. With `hm-image--cover` every photo fills the width in the same shape.

`hm-card--flush` removes the padding, for a card that a photo fills.

## Description list

Pairs of labels and values.

Apple: none. Google: none. Named after the HTML element.

### Details

```html
<dl class="hm-description-list">
  <div><dt><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#flag"/></svg> Status</dt><dd>To do</dd></div>
  <div><dt><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg> Room</dt><dd>Garden</dd></div>
  <div><dt><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#calendar"/></svg> Due</dt><dd>2026-12-21</dd></div>
  <div><dt><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#user"/></svg> Assigned to</dt><dd>Everyone</dd></div>
</dl>
```

For how an amount was worked out, add `hm-description-list--calculation`. See [Key figure](#key-figure).

## List

Items in rows that open a page or expand.

Apple: List, with a disclosure control to expand. Google: List.

The text takes the free space in the row. A dot, a checkbox, a number or a status label can stand on either side of it. With more than one thing after the text, put the status label inside `hm-list-item__text`, below the title.

### Items that open a page

```html
<div>
  <h2 class="hm-list__heading">21 December 2026</h2>
  <ul class="hm-list">
    <li><a class="hm-list-item" href="/tasks/2"><span class="hm-list-item__row"><span class="hm-list-item__text"><span class="hm-list-item__title">Water the plants</span><span class="hm-list-item__meta">Garden</span></span><span class="hm-number">20 min</span><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg></span></a></li>
  </ul>
</div>
```

### Items that expand

```html
<ul class="hm-list">
  <li>
    <details class="hm-list-item">
      <summary class="hm-list-item__row"><span class="hm-list-item__text"><span class="hm-list-item__title">Clean the oven</span><span class="hm-list-item__meta">Kitchen · 18 Dec 2026</span></span><span class="hm-number">45 min</span><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-down"/></svg></summary>
      <div class="hm-list-item__details">
        <dl class="hm-description-list">
          <div><dt>Status</dt><dd>To do</dd></div>
          <div><dt>Assigned to</dt><dd>Everyone</dd></div>
          <div><dt>Note</dt><dd>Let it cool first</dd></div>
        </dl>
        <div class="hm-button-group">
          <a class="hm-button hm-button--secondary" href="/tasks/1/edit"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#edit"/></svg> Edit</a>
          <a class="hm-button hm-button--danger hm-button--icon" href="/tasks/1/delete"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg><span class="hm-visually-hidden">Delete Clean the oven</span></a>
        </div>
      </div>
    </details>
  </li>
</ul>
```

### Done and not done

```html
<ul class="hm-list" aria-label="Chores">
  <li><div class="hm-list-item"><div class="hm-list-item__row"><span class="hm-status-mark hm-status-mark--late"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#exclamation"/></svg></span><span class="hm-list-item__text"><span class="hm-list-item__title">Clean the oven</span><span class="hm-list-item__meta">Overdue, Monday</span></span></div></div></li>
  <li><div class="hm-list-item hm-list-item--done"><div class="hm-list-item__row"><span class="hm-status-mark hm-status-mark--done"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#check"/></svg></span><span class="hm-list-item__text"><span class="hm-list-item__title">Water the plants</span><span class="hm-list-item__meta">Done, Tuesday</span></span></div></div></li>
  <li><div class="hm-list-item"><div class="hm-list-item__row"><span class="hm-status-mark"></span><span class="hm-list-item__text"><span class="hm-list-item__title">Vacuum all floors</span><span class="hm-list-item__meta">To do, Wednesday</span></span></div></div></li>
</ul>
```

A row that is done stays where it is, so that the order never changes under someone. It has `hm-list-item--done`, and in a table `hm-table__row--done`. The word stands in the row too, since the mark has no text.

### History

```html
<div class="hm-stack">
  <ul class="hm-chips" aria-label="Show">
    <li><a class="hm-chip" href="/history" aria-current="true">All</a></li>
    <li><a class="hm-chip" href="/history?tool=cleaning">Cleaning</a></li>
    <li><a class="hm-chip" href="/history?tool=shopping">Shopping</a></li>
    <li><a class="hm-chip" href="/history?tool=energy">Energy</a></li>
  </ul>
  <div>
    <h2 class="hm-list__heading">Today</h2>
    <ul class="hm-list">
    <li><details class="hm-list-item">
      <summary class="hm-list-item__row"><span class="hm-list-item__time">14:10</span><span class="hm-dot hm-hue-teal"></span><span class="hm-list-item__text"><span class="hm-list-item__title">7 things bought</span><span class="hm-list-item__meta">Shopping, Robin</span></span><svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-down"/></svg></summary>
      <div class="hm-list-item__details"><p>Milk, pasta, crushed tomatoes and 4 more. 2 are left on the list.</p></div>
    </details></li>
    <li><details class="hm-list-item">
      <summary class="hm-list-item__row"><span class="hm-list-item__time">09:00</span><span class="hm-dot hm-hue-green"></span><span class="hm-list-item__text"><span class="hm-list-item__title">Electricity</span><span class="hm-list-item__meta">Energy, meter</span></span><span class="hm-number">−12 kWh</span><svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-down"/></svg></summary>
      <div class="hm-list-item__details"><p>Counts towards Heating in December. 640 of 900 kWh is used, so 260 kWh is left.</p></div>
    </details></li>
    </ul>
  </div>
  <div>
    <h2 class="hm-list__heading">Yesterday</h2>
    <ul class="hm-list">
    <li><details class="hm-list-item">
      <summary class="hm-list-item__row"><span class="hm-list-item__time">19:20</span><span class="hm-dot hm-hue-blue"></span><span class="hm-list-item__text"><span class="hm-list-item__title">Wiped the kitchen counters</span><span class="hm-list-item__meta">Cleaning, Robin</span></span><svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-down"/></svg></summary>
      <div class="hm-list-item__details"><p>Done every day. Next time is today.</p></div>
    </details></li>
    </ul>
  </div>
</div>
```

The history of a tool is a list for each day, with chips that filter it. The chips are links or a form that the server handles. An amount says what it counts towards. Write a minus sign (−), and do not colour what is spent red.

### Items with an action

```html
<ul class="hm-list">
  <li class="hm-list-item">
    <form class="hm-list-item__row" method="post" action="/tasks/2/done">
      <span class="hm-list-item__text"><span class="hm-list-item__title">Water the plants</span><span class="hm-list-item__meta">Garden</span></span>
      <button class="hm-button hm-button--secondary" type="submit"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#check"/></svg> Done<span class="hm-visually-hidden">, Water the plants</span></button>
    </form>
  </li>
</ul>
```

The row is a form with one button. The server saves and answers with a redirect to the same page, where the row is marked as done. The hidden text names the item, so that the buttons can be told apart. For two actions or more, use a [menu](#menu), which leaves room for the text on a phone. A disclosure that belongs to such a row comes after `hm-list-item__row`, in a `<div class="hm-list-item__details">`.

## Summary

The answer of an overview, with the most important fact in a disc on the line.

Apple: none. Google: none. Neither has this component. It is what makes a page of Hemma easy to recognise.

### Answer of a page

```html
<section class="hm-summary hm-hue-teal" aria-label="Summary">
  <div class="hm-summary__text">
    <h2 class="hm-summary__value"><span class="hm-summary__label">Homework today</span> Read chapter four</h2>
  </div>
  <p class="hm-disc"><span class="hm-disc__fact">45</span> <span class="hm-disc__label">minutes left</span></p>
  <div class="hm-summary__more">
    <p>Then five words to practise.</p>
    <a class="hm-button hm-button--primary" href="/readings/new">Start reading</a>
  </div>
</section>
```

### Summary with a share

```html
<section class="hm-summary hm-hue-green" aria-label="Reading">
  <div class="hm-summary__text">
    <h2 class="hm-summary__value"><span class="hm-summary__label">Books this year</span> 3 left to read</h2>
  </div>
  <p class="hm-disc hm-disc--chart hm-disc--share"><svg viewBox="0 0 100 100" aria-hidden="true"><circle class="hm-disc__track" cx="50" cy="50" r="44"/><circle class="hm-disc__share" cx="50" cy="50" r="44" pathLength="100" stroke-dasharray="75 100"/></svg><span class="hm-disc__fact">75 %</span> <span class="hm-disc__label">of the goal</span></p>
  <div class="hm-summary__more">
    <p>9 of 12 books are read.</p>
  </div>
</section>
```

### Summary with a donut

```html
<div class="hm-stack hm-hue-clay">
  <section class="hm-summary" aria-label="Energy">
    <div class="hm-summary__text">
      <h2 class="hm-summary__value"><span class="hm-summary__label">December 2026</span> 40 kWh over</h2>
    </div>
    <p class="hm-disc hm-disc--chart" id="energy-disc"><span class="hm-disc__fact">1 040</span> <span class="hm-disc__label">kWh used</span></p>
    <div class="hm-summary__more">
      <details class="hm-disclosure">
        <summary>How it is worked out <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-down"/></svg></summary>
        <dl class="hm-description-list hm-description-list--calculation">
          <div><dt>Limit for the month</dt><dd>1 000 kWh</dd></div>
          <div><dt>Used so far</dt><dd>−1 040 kWh</dd></div>
          <div><dt>Over</dt><dd>40 kWh</dd></div>
        </dl>
      </details>
    </div>
  </section>
  <figure class="hm-chart hm-chart--donut" data-hm-chart="donut" data-hm-disc="energy-disc" aria-labelledby="energy-title">
    <figcaption><h2 class="hm-section-title" id="energy-title">Where the energy went</h2></figcaption>
    <details class="hm-chart__data" open>
      <summary>Show as a table</summary>
      <div class="hm-table-wrap">
        <table class="hm-table" aria-labelledby="energy-title">
          <thead><tr><th scope="col">Use</th><th scope="col" class="hm-table__number">Energy</th></tr></thead>
          <tbody>
            <tr data-hm-hue="blue"><th scope="row">Heating</th><td class="hm-table__number" data-hm-value="640">640 kWh</td></tr>
            <tr data-hm-hue="clay"><th scope="row">Hot water</th><td class="hm-table__number" data-hm-value="180">180 kWh</td></tr>
            <tr data-hm-hue="violet"><th scope="row">Appliances</th><td class="hm-table__number" data-hm-value="145">145 kWh</td></tr>
            <tr><th scope="row">Other</th><td class="hm-table__number" data-hm-value="75">75 kWh</td></tr>
          </tbody>
        </table>
      </div>
    </details>
  </figure>
</div>
```

- At most one on a page, straight after the [page header](#page-header), and only on an overview. A page to get something done on has none.
- The disc always holds a fact, never a decoration. At most five characters above and three words below. If the fact does not fit, leave out the summary.
- Above the line is the answer, in about four words. A sentence goes below the line. Below it is what explains it, or the next step. If the header of the page has the main action, a button here is secondary.
- It is ordinary text that is read after the heading of the page. The page has to make sense without the picture.
- It has the hue of the page. Without one it is rose, the colour of the start page.
- A share of a whole, such as how much of a budget is used, has `hm-disc--chart hm-disc--share` and a ring. The first number in `stroke-dasharray` is the share, at most 100. Add `hm-disc--over` when it is over the whole.
- With `hm-disc--chart` a donut is drawn around the total. `data-hm-disc` on the figure is the `id` of the disc, and the values stay in a list in the figure. Without script the total stands alone and the figure shows its table.

## Tool list

Every app or tool on the start page, each with one fact about how it is going.

Apple: none. Google: none. Neither has this component. The nearest is a widget on a home screen.

### Tool list

```html
<ul class="hm-tool-list" aria-label="Tools">
  <li><a href="/cleaning">
    <span class="hm-tool-mark hm-hue-blue"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#tasks"/></svg></span>
    <span class="hm-tool-list__name">Cleaning</span>
    <span class="hm-tool-list__fact">2 left</span>
    <span class="hm-tool-list__detail">1 is overdue</span>
  </a></li>
  <li><a href="/meals">
    <span class="hm-tool-mark hm-hue-green"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#food"/></svg></span>
    <span class="hm-tool-list__name">Meals</span>
    <span class="hm-tool-list__fact">Tomato pasta</span>
    <span class="hm-tool-list__detail">Robin cooks at 18:00</span>
  </a></li>
  <li><a href="/homework">
    <span class="hm-tool-mark hm-hue-teal"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#education"/></svg></span>
    <span class="hm-tool-list__name">Homework</span>
    <span class="hm-tool-list__fact">3 today</span>
    <span class="hm-tool-list__detail">Maja, about 45 minutes</span>
  </a></li>
  <li><a href="/energy">
    <span class="hm-tool-mark hm-hue-clay"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#energy"/></svg></span>
    <span class="hm-tool-list__name">Energy</span>
    <span class="hm-tool-list__fact">260 kWh left</span>
    <span class="hm-tool-list__detail">Less than in November</span>
  </a></li>
</ul>
```

- It comes after the [summary](#summary) on the start page, and always shows every tool.
- The fact is at most three words or one amount. "1 overdue" and "Tomato pasta" are good. "Cleaning tool" and "12 items" say nothing about how it is going.
- `hm-tool-mark` is the mark of a tool, with its icon and its hue.

## Chart

A table that script draws as bars, lines or a donut.

Apple: Chart. Google: none.

### Bars

```html
<figure class="hm-chart" data-hm-chart="bar" aria-labelledby="bars-title">
  <figcaption class="hm-card-title" id="bars-title">Electricity and heating</figcaption>
  <details class="hm-chart__data" open>
    <summary>Figures as a table</summary>
    <div class="hm-table-wrap">
      <table class="hm-table" aria-labelledby="bars-title">
        <thead><tr><th scope="col">Month</th><th scope="col" class="hm-table__number" data-hm-hue="blue">Electricity</th><th scope="col" class="hm-table__number" data-hm-hue="clay">Heating</th></tr></thead>
        <tbody>
          <tr><th scope="row">Jul</th><td class="hm-table__number" data-hm-value="410">410 kWh</td><td class="hm-table__number" data-hm-value="290">290 kWh</td></tr>
          <tr><th scope="row">Aug</th><td class="hm-table__number" data-hm-value="400">400 kWh</td><td class="hm-table__number" data-hm-value="270">270 kWh</td></tr>
          <tr><th scope="row">Sep</th><td class="hm-table__number" data-hm-value="380">380 kWh</td><td class="hm-table__number" data-hm-value="310">310 kWh</td></tr>
          <tr><th scope="row">Oct</th><td class="hm-table__number" data-hm-value="390">390 kWh</td><td class="hm-table__number" data-hm-value="420">420 kWh</td></tr>
          <tr><th scope="row">Nov</th><td class="hm-table__number" data-hm-value="410">410 kWh</td><td class="hm-table__number" data-hm-value="560">560 kWh</td></tr>
          <tr><th scope="row">Dec</th><td class="hm-table__number" data-hm-value="400">400 kWh</td><td class="hm-table__number" data-hm-value="640">640 kWh</td></tr>
        </tbody>
      </table>
    </div>
  </details>
</figure>
```

### Lines

```html
<figure class="hm-chart" data-hm-chart="line" aria-labelledby="lines-title">
  <figcaption class="hm-card-title" id="lines-title">Freezer, last 24 hours</figcaption>
  <details class="hm-chart__data" open>
    <summary>Figures as a table</summary>
    <div class="hm-table-wrap">
      <table class="hm-table" aria-labelledby="lines-title">
        <thead><tr><th scope="col">Time</th><th scope="col" class="hm-table__number" data-hm-hue="blue">Temperature</th></tr></thead>
        <tbody>
          <tr><th scope="row">00:00</th><td class="hm-table__number" data-hm-value="-18.4">−18.4 °C</td></tr>
          <tr><th scope="row">03:00</th><td class="hm-table__number" data-hm-value="-18.6">−18.6 °C</td></tr>
          <tr><th scope="row">06:00</th><td class="hm-table__number" data-hm-value="-18.5">−18.5 °C</td></tr>
          <tr><th scope="row">09:00</th><td class="hm-table__number" data-hm-value="-17.9">−17.9 °C</td></tr>
          <tr><th scope="row">12:00</th><td class="hm-table__number" data-hm-value="-16.2">−16.2 °C</td></tr>
          <tr><th scope="row">15:00</th><td class="hm-table__number" data-hm-value="-14.8">−14.8 °C</td></tr>
          <tr><th scope="row">18:00</th><td class="hm-table__number" data-hm-value="-16.9">−16.9 °C</td></tr>
          <tr><th scope="row">21:00</th><td class="hm-table__number" data-hm-value="-18.1">−18.1 °C</td></tr>
        </tbody>
      </table>
    </div>
  </details>
</figure>
```

### Donut

```html
<figure class="hm-chart hm-chart--donut" data-hm-chart="donut" data-hm-total="1 040 kWh" data-hm-total-label="Total" aria-labelledby="donut-title">
  <figcaption class="hm-card-title" id="donut-title">Energy by use</figcaption>
  <details class="hm-chart__data" open>
    <summary>Figures as a table</summary>
    <div class="hm-table-wrap">
      <table class="hm-table" aria-labelledby="donut-title">
        <thead><tr><th scope="col">Use</th><th scope="col" class="hm-table__number">Energy</th></tr></thead>
        <tbody>
          <tr data-hm-hue="blue"><th scope="row">Heating</th><td class="hm-table__number" data-hm-value="640">640 kWh</td></tr>
          <tr data-hm-hue="clay"><th scope="row">Hot water</th><td class="hm-table__number" data-hm-value="180">180 kWh</td></tr>
          <tr data-hm-hue="violet"><th scope="row">Appliances</th><td class="hm-table__number" data-hm-value="145">145 kWh</td></tr>
          <tr data-hm-hue="green"><th scope="row">Lighting</th><td class="hm-table__number" data-hm-value="40">40 kWh</td></tr>
          <tr><th scope="row">Other</th><td class="hm-table__number" data-hm-value="35">35 kWh</td></tr>
        </tbody>
      </table>
    </div>
  </details>
</figure>
```

### Names that are links

```html
<figure class="hm-chart hm-chart--donut" data-hm-chart="donut" data-hm-total="19" data-hm-total-label="Tasks" aria-labelledby="links-title">
  <figcaption class="hm-card-title" id="links-title">Tasks by kind</figcaption>
  <details class="hm-chart__data" open>
    <summary>Figures as a table</summary>
    <div class="hm-table-wrap">
      <table class="hm-table" aria-labelledby="links-title">
        <thead><tr><th scope="col">Kind</th><th scope="col" class="hm-table__number">Tasks</th></tr></thead>
        <tbody>
          <tr data-hm-hue="blue"><th scope="row"><a class="hm-link" href="/tasks?category=water">Water</a></th><td class="hm-table__number">9</td></tr>
          <tr data-hm-hue="clay"><th scope="row"><a class="hm-link" href="/tasks?category=tidy">Tidy</a></th><td class="hm-table__number">5</td></tr>
          <tr data-hm-hue="violet"><th scope="row"><a class="hm-link" href="/tasks?category=repair">Repair</a></th><td class="hm-table__number">3</td></tr>
          <tr><th scope="row">Other</th><td class="hm-table__number">2</td></tr>
        </tbody>
      </table>
    </div>
  </details>
</figure>
```

Put a link around a name in the table, and the same name in the legend becomes a link too. In a donut that is the first cell of a row, and in the other charts the heading of a series. Names without a link stay as they are.

### Attributes

- `data-hm-chart` on the figure is `bar`, `line` or `donut`. Bars compare amounts and start at zero. Lines show how a value changes over time, such as a temperature, and an empty cell breaks the line.
- `data-hm-hue` sets the colour of a series on its heading, or of a slice on its row. Use them in the order `blue`, `clay`, `violet`, `green`, which keeps neighbours easy to tell apart. Leave it out for grey, such as "Other" or a limit. A chart with only one series gets the hue of the page without it, or `--hm-color-brand` on a page that has none.
- `data-hm-value` holds the number behind a formatted cell. Write it with a decimal point.
- The legend of a donut works out the percent of each slice, so do not write it in the cells.
- `data-hm-selected` on a row draws its bar in full and the others paler, for example the chosen month.
- `data-hm-disc` draws a donut in a [disc](#summary) instead of in the figure.
- `data-hm-total` and `data-hm-total-label` are written in the middle of a donut.

The table is the accessible version of the chart, and the drawing is hidden from screen readers. A legend with links is not, since the links must be reached. Leave the `details` element open in the HTML. Script closes it when the chart is drawn. Number format follows the `lang` attribute of the page, or `data-hm-locale` on the figure when they differ, as with Swedish amounts on a page in English. Use at most five slices and collect the rest as "Other".

## Key figure

One number that matters, with a label.

Apple: none. Google: none. Neither has this component.

### How a figure is calculated

```html
<div class="hm-stack">
  <dl class="hm-key-figure"><dt class="hm-key-figure__label">Energy left in December</dt><dd class="hm-key-figure__value">260 kWh</dd></dl>
  <details class="hm-disclosure">
    <summary>How it is calculated <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-down"/></svg></summary>
    <dl class="hm-description-list hm-description-list--calculation">
      <div><dt>Limit for the month</dt><dd>900 kWh</dd></div>
      <div><dt>Used so far</dt><dd>−640 kWh</dd></div>
      <div><dt>Left</dt><dd>260 kWh</dd></div>
    </dl>
  </details>
</div>
```

The answer of the whole page is in the [summary](#summary) instead.

### Figures side by side

```html
<dl class="hm-key-figures">
  <div class="hm-key-figure"><dt class="hm-key-figure__label">Done</dt><dd class="hm-key-figure__value">12</dd></div>
  <div class="hm-key-figure"><dt class="hm-key-figure__label">Left</dt><dd class="hm-key-figure__value">4</dd></div>
  <div class="hm-key-figure"><dt class="hm-key-figure__label">Overdue</dt><dd class="hm-key-figure__value hm-number--negative">2</dd></div>
</dl>
```

## Table

Sortable rows with selection, row menus and paging.

Apple: Table. Google: Data table.

### Table with selection

```html
<form method="post" action="/tasks/bulk" data-hm-selection>
  <div class="hm-table-wrap">
    <table class="hm-table">
      <caption class="hm-visually-hidden">Tasks in December 2026</caption>
      <thead>
        <tr>
          <td class="hm-table__select"><input class="hm-checkbox hm-js-only" type="checkbox" aria-label="Select all" data-hm-select-all></td>
          <th scope="col" aria-sort="descending"><a class="hm-table__sort" href="/tasks?sort=due">Due</a></th>
          <th scope="col"><a class="hm-table__sort" href="/tasks?sort=task">Task</a></th>
          <th scope="col">Status</th>
          <th scope="col">Room</th>
          <th scope="col" class="hm-table__number">Time</th>
          <td class="hm-table__actions"></td>
        </tr>
      </thead>
      <tbody>
        <tr class="hm-table__row--done">
          <td class="hm-table__select"><input class="hm-checkbox" type="checkbox" name="id" value="1" aria-label="Select Change the filter, 25 December" data-hm-select-row></td>
          <td class="hm-table__date">2026-12-25</td>
          <th scope="row">Change the filter</th>
          <td><span class="hm-status-label"><span class="hm-status-mark hm-status-mark--done"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#check"/></svg></span>Done</span></td>
          <td><span class="hm-status-label hm-tone-accent">Kitchen</span></td>
          <td class="hm-table__number"><span class="hm-number">15 min</span></td>
          <td class="hm-table__actions">
            <details class="hm-menu">
              <summary class="hm-menu__trigger"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#more"/></svg><span class="hm-visually-hidden">Actions for Change the filter, 25 December</span></summary>
              <ul class="hm-menu__panel">
                <li><a class="hm-menu__item" href="/tasks/1/edit"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#edit"/></svg> Edit</a></li>
                <li><a class="hm-menu__item hm-menu__item--danger" href="/tasks/1/delete"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg> Delete</a></li>
              </ul>
            </details>
          </td>
        </tr>
        <tr>
          <td class="hm-table__select"><input class="hm-checkbox" type="checkbox" name="id" value="2" aria-label="Select Water the plants, 21 December" data-hm-select-row checked></td>
          <td class="hm-table__date">2026-12-21</td>
          <th scope="row">Water the plants</th>
          <td><span class="hm-status-label"><span class="hm-status-mark"></span>To do</span></td>
          <td><span class="hm-status-label hm-tone-violet">Garden</span></td>
          <td class="hm-table__number"><span class="hm-number">20 min</span></td>
          <td class="hm-table__actions">
            <details class="hm-menu">
              <summary class="hm-menu__trigger"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#more"/></svg><span class="hm-visually-hidden">Actions for Water the plants, 21 December</span></summary>
              <ul class="hm-menu__panel">
                <li><a class="hm-menu__item" href="/tasks/2/edit"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#edit"/></svg> Edit</a></li>
                <li><a class="hm-menu__item hm-menu__item--danger" href="/tasks/2/delete"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg> Delete</a></li>
              </ul>
            </details>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
  <div class="hm-table__footer">
    <div class="hm-toolbar">
      <span class="hm-toolbar__count hm-js-only" role="status" data-hm-selection-count="{count} selected">1 selected</span>
      <div class="hm-inline" data-hm-selection-actions>
        <button class="hm-button hm-button--secondary" name="action" value="done"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#check"/></svg> Mark as done</button>
        <button class="hm-button hm-button--danger" name="action" value="delete"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg> Delete</button>
      </div>
    </div>
    <nav class="hm-pagination" aria-label="Pages">
      <span>1–2 of 27</span>
      <span class="hm-pagination__buttons">
        <span aria-disabled="true"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-left"/></svg><span class="hm-visually-hidden">No previous page</span></span>
        <a href="/tasks?page=2" rel="next"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg><span class="hm-visually-hidden">Next page</span></a>
      </span>
    </nav>
  </div>
</form>
```

Headings that sort are links, and the server returns the sorted page. Set `aria-sort` on the heading in use. The link in it then leads to the opposite order. The steps between pages are links too, and one that leads nowhere is a `span` with `aria-disabled="true"`. The actions for selected rows are hidden while nothing is selected, and stay in sight while something is. If a deletion can be undone, delete at once and offer to undo it in a [banner](#banner). Otherwise let the server answer with a page that lists the rows and asks, with a solid red button.

### Selection on a small screen

```html
<form class="hm-stack hm-stack--small" method="post" action="/tasks/bulk" data-hm-selection>
  <label class="hm-choice hm-js-only"><input class="hm-checkbox" type="checkbox" data-hm-select-all>Select all on this page</label>
  <ul class="hm-list">
    <li class="hm-list-item"><div class="hm-list-item__row"><input class="hm-checkbox" type="checkbox" name="task" value="1" aria-label="Select Clean the oven" data-hm-select-row><span class="hm-list-item__text"><a class="hm-link hm-list-item__title" href="/tasks/1">Clean the oven</a><span class="hm-list-item__meta">Kitchen</span></span><span class="hm-number">45 min</span></div></li>
    <li class="hm-list-item"><div class="hm-list-item__row"><input class="hm-checkbox" type="checkbox" name="task" value="2" aria-label="Select Water the plants" data-hm-select-row><span class="hm-list-item__text"><a class="hm-link hm-list-item__title" href="/tasks/2">Water the plants</a><span class="hm-list-item__meta">Garden</span></span><span class="hm-number">20 min</span></div></li>
  </ul>
  <div class="hm-toolbar">
    <span class="hm-toolbar__count hm-js-only" role="status" data-hm-selection-count="{count} selected"></span>
    <div class="hm-inline" data-hm-selection-actions><button class="hm-button hm-button--secondary" name="action" value="done"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#check"/></svg> Mark as done</button></div>
  </div>
</form>
```

To show a table on wide screens and a list on small ones, make two forms, one with `hm-only-wide` and one with `hm-only-narrow`. Do not put both in one form, since hidden checkboxes would be counted and sent. Place the paging after the forms.

### Sorted in the browser

```html
<div class="hm-table-wrap">
  <table class="hm-table">
    <caption>Rooms</caption>
    <thead>
      <tr><th scope="col" data-hm-sort="text">Room</th><th scope="col" class="hm-table__number" data-hm-sort="number">Tasks</th><th scope="col">Status</th></tr>
    </thead>
    <tbody>
      <tr><th scope="row"><span class="hm-table__label">Kitchen</span></th><td class="hm-table__number">42</td><td><span class="hm-status-label hm-tone-positive">Active</span></td></tr>
      <tr><th scope="row"><span class="hm-table__label">Garden</span></th><td class="hm-table__number">12</td><td><span class="hm-status-label hm-tone-positive">Active</span></td></tr>
      <tr><th scope="row"><span class="hm-table__label">Garage</span></th><td class="hm-table__number">6</td><td><span class="hm-status-label hm-tone-neutral">Inactive</span></td></tr>
    </tbody>
  </table>
</div>
```

For a table that is complete on one page, `data-hm-sort="text"` or `"number"` on a heading adds sorting in the browser. Put the raw value in `data-hm-sort-value` on a cell when its text is formatted.

A wide table scrolls sideways inside `hm-table-wrap`. If nothing in the table can take focus, add `tabindex="0"`, `role="region"` and `aria-label` to the wrapper, so that it can be scrolled with the keyboard.

On small screens, show the same rows as a list. Use `hm-only-wide` on the table and `hm-only-narrow` on the list. The limit is 600 px. The list has no headings to sort by, so add a select called "Sort by" with `hm-only-narrow` on its field to the filter bar, or a form of its own with `hm-only-narrow` when there is no filter bar. The usual order has `value=""`, so that the filter button does not count it. The select is sent on wide screens too, so the order is kept when the filter changes. Use one value for the column and direction, such as `sort=due-desc`, in both the select and the headings.

## Badge

A count on a link or a button, such as things that wait.

Apple: Badge. Google: Badge.

### Badge

```html
<ul class="hm-chips" aria-label="Quick filters">
  <li><a class="hm-chip" href="/tasks" aria-current="true">All</a></li>
  <li><a class="hm-chip" href="/tasks?show=overdue">Overdue <span class="hm-badge">2</span></a></li>
  <li><a class="hm-chip" href="/tasks?show=news">News <span class="hm-badge"></span><span class="hm-visually-hidden">, something new</span></a></li>
</ul>
```

The badge is read out with the text before it, so the two must make sense together. Without a number it is a dot, which needs hidden text. For a status in words, use a status label.

## Banner

Tells what happened, or what to do next, inside the page.

Apple: none. Google: Banner. Not called an alert. For Apple an alert is a dialog that interrupts.

### Messages

```html
<div class="hm-stack">
  <div class="hm-banner hm-tone-positive" role="status">
    <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#success"/></svg>
    <div class="hm-banner__body"><p>The task was saved.</p></div>
    <button class="hm-banner__dismiss hm-js-only" type="button" data-hm-dismiss><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#close"/></svg><span class="hm-visually-hidden">Dismiss</span></button>
  </div>
  <div class="hm-banner hm-tone-accent">
    <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#warning"/></svg>
    <div class="hm-banner__body"><p>2 tasks are overdue. <a class="hm-link" href="/tasks?show=overdue">Review now</a></p></div>
  </div>
  <div class="hm-banner hm-tone-negative" role="alert">
    <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#error"/></svg>
    <div class="hm-banner__body"><p>The file could not be read. Save it as CSV and try again.</p></div>
  </div>
  <div class="hm-banner hm-tone-info">
    <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#info"/></svg>
    <div class="hm-banner__body"><p class="hm-banner__title">Compared with November</p><p>Energy use is 12 % lower.</p></div>
  </div>
</div>
```

Use `role="status"` for the result of an action and `role="alert"` for errors. A banner that is part of the page has neither.

### Undo

```html
<div class="hm-banner hm-tone-positive" role="status">
  <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#success"/></svg>
  <div class="hm-banner__body"><p>42 readings were saved.</p></div>
  <form method="post" action="/readings/undo"><button class="hm-button hm-button--secondary" type="submit">Undo</button></form>
</div>
```

After something that can be undone, say what happened and offer to undo it, instead of asking first. It stays until the person leaves the page. A [dialog](#dialog) is for what cannot be undone.

### Next step

```html
<section class="hm-banner hm-banner--prominent hm-tone-accent" aria-labelledby="next-step">
  <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#users"/></svg>
  <div class="hm-banner__body">
    <h2 class="hm-text hm-banner__title" id="next-step">3 tasks have no one assigned</h2>
    <p class="hm-text--small">Assign them so that everyone knows what to do.</p>
  </div>
  <a class="hm-button hm-button--primary" href="/tasks?show=unassigned">Review tasks <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg></a>
</section>
```

## Dialog

Confirms a deletion, or holds a short task.

Apple: Alert, or sheet for a task. Google: Dialog, or bottom sheet. Named after the HTML element and the component from Google.

### Confirm a deletion

```html
<a class="hm-button hm-button--danger" href="/tasks/2/delete" data-hm-dialog-open="confirm-delete" data-hm-action="/tasks/2/delete" data-hm-slot-title="Delete the task?" data-hm-slot-item="Water the plants · 21 December 2026"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg> Delete</a>

<dialog class="hm-dialog" id="confirm-delete" aria-labelledby="confirm-delete-title" aria-describedby="confirm-delete-text">
  <form class="hm-dialog__content" method="post" data-hm-dialog-form>
    <h2 class="hm-card-title" id="confirm-delete-title" data-hm-slot="title">Delete?</h2>
    <div id="confirm-delete-text">
      <p data-hm-slot="item"></p>
      <p class="hm-text--muted">It is removed for everyone in the household.</p>
    </div>
    <div class="hm-button-group">
      <button class="hm-button hm-button--secondary" type="button" data-hm-dialog-close autofocus>Cancel</button>
      <button class="hm-button hm-button--danger-solid" type="submit">Delete</button>
    </div>
  </form>
</dialog>
```

One dialog on the page serves every row. The link that opens it carries the texts and the address of the form. Without script the link goes to a page that asks the same question.

### Dialog with a form

```html
<button class="hm-button hm-button--secondary hm-js-only" type="button" data-hm-dialog-open="new-room"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#plus"/></svg> New room</button>

<dialog class="hm-dialog hm-dialog--sheet" id="new-room" aria-labelledby="new-room-title">
  <form class="hm-dialog__content" method="post" action="/rooms">
    <div class="hm-dialog__header">
      <h2 class="hm-card-title" id="new-room-title">New room</h2>
      <button class="hm-dialog__close" type="button" data-hm-dialog-close><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#close"/></svg><span class="hm-visually-hidden">Close</span></button>
    </div>
    <div class="hm-field">
      <label class="hm-field__label" for="room-name">Name</label>
      <input class="hm-input" id="room-name" name="name" required data-hm-error="Write the name of the room" autofocus>
    </div>
    <div class="hm-button-group">
      <button class="hm-button hm-button--secondary" type="button" data-hm-dialog-close>Cancel</button>
      <button class="hm-button hm-button--primary" type="submit">Save</button>
    </div>
  </form>
</dialog>
```

The form is sent like any other. The server saves, answers with a redirect to the page and says what happened in a [banner](#banner). `hm-dialog--sheet` places the dialog at the bottom edge below 600 px.

### Attributes

- `data-hm-dialog-open` holds the id of the dialog.
- `data-hm-slot-name` on the opener is written as text into elements with `data-hm-slot="name"`. Any word works in place of `name`.
- `data-hm-action` on the opener becomes the action of the form with `data-hm-dialog-form`. Put the id of the item in that address, since slots only write text.
- `data-hm-dialog-close` closes the dialog.

### Keyboard and focus

- When the action itself is to cancel something, call the other button Keep or Close, not Cancel.
- Focus starts on Cancel when something is deleted. Put `autofocus` there.
- Tab stays inside the dialog. Escape and a press outside close it without doing anything.
- Focus returns to the control that opened the dialog, or to the menu button if it was opened from a menu.

## Empty state

Says why nothing is shown and what to do about it.

Apple: none. Google: none. Neither lists it as a component.

### Empty state

```html
<div class="hm-empty-state">
  <h2 class="hm-section-title">No tasks yet</h2>
  <p>Add the first one, or import a list from a file.</p>
  <a class="hm-button hm-button--primary" href="/tasks/new"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#plus"/></svg> New task</a>
</div>
```

One sentence and one button. The button is the main action of the page, so leave it out of the page header.

## Progress indicator

How far something has come, or how much of a limit is used.

Apple: Progress indicator, or gauge for a limit. Google: Progress indicator.

### Things that are done

```html
<ul class="hm-progress-list">
  <li class="hm-progress-row hm-hue-blue">
    <span class="hm-progress-row__label">Cleaning</span>
    <progress class="hm-progress" value="3" max="5" aria-hidden="true"></progress>
    <span class="hm-progress-row__value"><span>3 of 5 done</span></span>
  </li>
  <li class="hm-progress-row hm-hue-violet">
    <span class="hm-progress-row__label">Activities</span>
    <progress class="hm-progress" value="3" max="8" aria-hidden="true"></progress>
    <span class="hm-progress-row__value"><span>3 of 8 done today</span></span>
  </li>
  <li class="hm-progress-row hm-hue-teal">
    <span class="hm-progress-row__label">Shopping</span>
    <progress class="hm-progress" value="0" max="6" aria-hidden="true"></progress>
    <span class="hm-progress-row__value"><span>0 of 6 bought</span></span>
  </li>
</ul>
```

### Against a limit

```html
<ul class="hm-progress-list">
  <li class="hm-progress-row hm-hue-green">
    <span class="hm-progress-row__label">Heating</span>
    <progress class="hm-progress" value="640" max="900" aria-hidden="true"></progress>
    <span class="hm-progress-row__value"><span>260 kWh left</span><span class="hm-progress-row__detail">640 of 900 kWh</span></span>
  </li>
  <li class="hm-progress-row hm-hue-green">
    <span class="hm-progress-row__label">Hot water</span>
    <progress class="hm-progress hm-progress--over" value="190" max="190" aria-hidden="true"></progress>
    <span class="hm-progress-row__value"><span class="hm-number--negative"><svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#warning"/></svg>15 kWh over</span><span class="hm-progress-row__detail">205 of 190 kWh</span></span>
  </li>
  <li class="hm-progress-row hm-hue-green">
    <span class="hm-progress-row__label">Appliances</span>
    <progress class="hm-progress" value="145" max="195" aria-hidden="true"></progress>
    <span class="hm-progress-row__value"><span>50 kWh left</span><span class="hm-progress-row__detail">145 of 195 kWh</span></span>
  </li>
</ul>
```

### Rows that open a page

```html
<ul class="hm-progress-list">
  <li class="hm-progress-row hm-progress-row--link hm-hue-clay">
    <span class="hm-progress-row__label"><a href="/budget/groceries">Groceries</a></span>
    <progress class="hm-progress" value="310" max="450" aria-hidden="true"></progress>
    <span class="hm-progress-row__value"><span>140 left</span><span class="hm-progress-row__detail">310 of 450</span></span>
    <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg>
  </li>
  <li class="hm-progress-row hm-progress-row--link hm-hue-clay">
    <span class="hm-progress-row__label"><a href="/budget/eating-out">Eating out</a></span>
    <progress class="hm-progress" value="60" max="120" aria-hidden="true"></progress>
    <span class="hm-progress-row__value"><span>60 left</span><span class="hm-progress-row__detail">60 of 120</span></span>
    <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg>
  </li>
</ul>
```

With `hm-progress-row--link` the whole row can be pressed. The link is only around the name, so that is what a screen reader says for it. Let all rows of a list lead somewhere, or none, so that the values stay in line.

A `progress` element holds the value, so neither script nor inline style is needed. The text beside it is required, since it says the same thing in words. That is why the bar has `aria-hidden="true"`.

The hue is the one of the area. Over the limit the bar is full and has `hm-progress--over`, and the text says by how much, after a warning icon. When `max` is 0, leave the bar out and show only the text. For something that takes an unknown time, use the busy state of the button.

## Status label

A short status or category in text. It cannot be pressed.

Apple: Label. Google: none. Not called a badge. For both, a badge is a count or a dot on something else. The word status keeps it apart from the label of a field.

### Types and states

```html
<div class="hm-inline">
  <span class="hm-status-label hm-tone-positive"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#shield"/></svg> Insured</span>
  <span class="hm-status-label hm-tone-negative"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#warning"/></svg> Missing</span>
  <span class="hm-status-label hm-tone-info"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#calendar"/></svg> Planned</span>
  <span class="hm-status-label">Imported</span>
</div>
```

One to three words, such as "Late". A name or a date is ordinary text beside it. In a table the label stays on one line.

### Done or not done

```html
<div class="hm-inline">
  <span class="hm-status-label"><span class="hm-status-mark hm-status-mark--done"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#check"/></svg></span>Done</span>
  <span class="hm-status-label"><span class="hm-status-mark"></span>To do</span>
  <span class="hm-status-label"><span class="hm-status-mark hm-status-mark--started"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#circle-half"/></svg></span>Started</span>
  <span class="hm-status-label hm-tone-negative"><span class="hm-status-mark hm-status-mark--late"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#exclamation"/></svg></span>Overdue</span>
</div>
```

Use `hm-status-mark` wherever something is done or not done. The four differ in shape and fill, not only in colour. In a list the mark comes first in the row, see [List](#list). What the person ticks in the page is a [checkbox](#checkbox).

### Tones

The classes `hm-tone-positive`, `-negative`, `-info`, `-accent`, `-violet` and `-neutral` colour the icon of a status label or a banner. Only negative colours the text too, for an error or something over a limit. The text carries the meaning, the tone supports it.

### Hues

### Dots in the hue of an area

```html
<div class="hm-inline">
  <span class="hm-inline"><span class="hm-dot hm-hue-green"></span> Meals</span>
  <span class="hm-inline"><span class="hm-dot hm-hue-violet"></span> Activities</span>
  <span class="hm-inline"><span class="hm-dot hm-hue-blue"></span> Cleaning</span>
  <span class="hm-inline"><span class="hm-dot hm-hue-teal"></span> Shopping</span>
  <span class="hm-inline"><span class="hm-dot hm-hue-clay"></span> Budget</span>
</div>
```

A hue says which area something belongs to, never whether it is good or bad. The classes `hm-hue-rose`, `-clay`, `-violet`, `-blue`, `-teal` and `-green` colour the summary of a page, dots, progress indicators and chart series. Rose is for the start page. Give each tool one hue in the whole app and write its name beside it. With more than five tools the hues repeat.

With `hm-dot--hollow` a dot is only an outline, for example where nothing waits. Say that in words too.

## Icons

`analytics`, `arrow-down`, `arrow-left`, `arrow-right`, `arrow-up`, `arrow-up-right`, `basket`, `bed`, `bell`, `bike`, `book-open`, `box`, `calendar`, `camera`, `car`, `card`, `cart`, `category`, `check`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `circle-half`, `clock`, `close`, `cloud`, `cloud-fog`, `cloud-lightning`, `cloud-rain`, `cloud-snow`, `cloud-sun`, `coffee`, `coins`, `copy`, `download`, `dumbbell`, `edit`, `education`, `energy`, `error`, `exclamation`, `eye`, `file`, `filter`, `flag`, `flame`, `folder`, `food`, `gift`, `heart`, `home`, `info`, `key`, `light`, `lightbulb`, `list`, `lock`, `logout`, `mail`, `map-pin`, `menu`, `minus`, `monitor`, `moon`, `more`, `music`, `note`, `paw-print`, `phone`, `pie`, `pill`, `plane`, `plug`, `plus`, `printer`, `refrigerator`, `search`, `settings`, `shield`, `ship`, `shirt`, `sidebar`, `snowflake`, `sprout`, `star`, `success`, `sun`, `swap`, `tag`, `tasks`, `thermometer`, `ticket`, `train`, `transfer`, `trash`, `trees`, `trend-down`, `trend-up`, `tv`, `umbrella`, `upload`, `user`, `users`, `wallet`, `warning`, `washing-machine`, `water`, `wifi`, `wind`, `wrench`
