# Hemma UI 3.0.0: components

The HTML of every component. Addresses assume that Hemma UI is in `/static/vendor/hemma-ui/`. See [GUIDE.md](GUIDE.md) for the rules.

- [Typography](#typography)
- [Button](#button)
- [Chip](#chip)
- [Segmented control](#segmented-control)
- [Menu](#menu)
- [Text field](#text-field)
- [Checkbox](#checkbox)
- [Radio button](#radio-button)
- [Search field](#search-field)
- [Select](#select)
- [Date picker](#date-picker)
- [Month picker](#month-picker)
- [Filter bar](#filter-bar)
- [Step list](#step-list)
- [Error summary](#error-summary)
- [File upload](#file-upload)
- [Theme setting](#theme-setting)
- [Card](#card)
- [Key figure](#key-figure)
- [Status label](#status-label)
- [Badge](#badge)
- [Banner](#banner)
- [Empty state](#empty-state)
- [Table](#table)
- [List](#list)
- [Description list](#description-list)
- [Progress indicator](#progress-indicator)
- [Chart](#chart)
- [Dialog](#dialog)
- [App layout](#app-layout)
- [Sidebar](#sidebar)
- [Tab bar](#tab-bar)
- [Page header](#page-header)

## Typography

Headings, text, links and numbers, set in Inter.

### Headings

```html
<div class="hm-stack">
  <p class="hm-title">Page title, 30 px</p>
  <p class="hm-section-title">Section title, 24 px</p>
  <p class="hm-card-title">Card title, 18 px</p>
</div>
```

The classes set the look only. Choose the heading element from the structure of the page, with one `h1`.

### Text and links

```html
<div class="hm-stack hm-stack--small">
  <p class="hm-text">Body text, 16 px, with <a class="hm-link" href="#">a link</a> in it.</p>
  <p class="hm-text hm-text--small hm-text--muted">Secondary text, 14 px.</p>
  <p class="hm-text"><a class="hm-link hm-link--action" href="#">View tasks <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg></a></p>
</div>
```

### Numbers

```html
<div class="hm-stack hm-stack--small">
  <span class="hm-number hm-number--large">1 040 kWh</span>
  <span class="hm-number hm-number--positive">+12 %</span>
  <span class="hm-number hm-number--negative">−4.5 °C</span>
</div>
```

Write the sign in the text. Colour alone does not tell a rise from a fall. Use a real minus sign and non-breaking spaces.

## Button

One family with four variants. Use one primary button per task.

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

The light red button starts a deletion. The solid red one confirms it, and is only used in the confirmation dialog or on the confirmation page.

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
  <a class="hm-button hm-button--primary" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#plus"/></svg> New task</a>
  <a class="hm-button hm-button--secondary" href="#">Show details <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#arrow-right"/></svg></a>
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

- `hm-button--floating` places a round main action above the tab bar, below 1024 px.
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

Use checkboxes instead of radio buttons when several can be chosen.

### Chips as links

```html
<nav aria-label="Quick filters">
  <ul class="hm-chips">
    <li><a class="hm-chip" href="#" aria-current="true">All</a></li>
    <li><a class="hm-chip" href="#">Overdue <span class="hm-badge">2</span></a></li>
    <li><a class="hm-chip" href="#">Mine</a></li>
  </ul>
</nav>
```

### Active filters

```html
<ul class="hm-chips" aria-label="Active filters">
  <li><a class="hm-chip hm-chip--removable" href="#"><span class="hm-visually-hidden">Remove filter</span> Room: Kitchen <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#close"/></svg></a></li>
  <li><a class="hm-chip hm-chip--removable" href="#"><span class="hm-visually-hidden">Remove filter</span> Status: To do <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#close"/></svg></a></li>
  <li><a class="hm-button hm-button--tertiary" href="#">Clear filters</a></li>
</ul>
```

Each chip links to the same page without that filter.

## Segmented control

Two to five choices side by side, where one is always selected.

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
  <a class="hm-segmented-control__item" href="#" aria-current="page">Month</a>
  <a class="hm-segmented-control__item" href="#">Quarter</a>
  <a class="hm-segmented-control__item" href="#">Year</a>
</nav>
```

Arrow keys move between radio buttons. Links are reached with Tab.

## Menu

A list of actions that opens from a button.

Apple: Menu, opened with a pull-down button. Google: Menu.

### Row menu

```html
<details class="hm-menu">
  <summary class="hm-menu__trigger hm-menu__trigger--outlined"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#more"/></svg><span class="hm-visually-hidden">Actions for Water the plants</span></summary>
  <ul class="hm-menu__panel hm-menu__panel--start">
    <li><a class="hm-menu__item" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#eye"/></svg> Show details</a></li>
    <li><a class="hm-menu__item" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#edit"/></svg> Edit</a></li>
    <li><button class="hm-menu__item" type="button"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#copy"/></svg> Duplicate</button></li>
    <li class="hm-menu__separator" aria-hidden="true"></li>
    <li><a class="hm-menu__item hm-menu__item--danger" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg> Delete</a></li>
  </ul>
</details>
```

The panel lines up with the right edge of the button. Add `hm-menu__panel--start` to line it up with the left edge. Name the row in the hidden text, so that each menu button is unique.

### Keyboard

- Enter or Space opens and closes the menu. Arrow down opens it and moves to the first item.
- Arrow up and down, Home and End move between items. Tab also works.
- Escape closes the menu and returns to the button.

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
<form class="hm-form" method="post" action="#">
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
      <li><label class="hm-option"><span class="hm-icon-tile hm-tone-positive"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#food"/></svg></span><span class="hm-option__label">Kitchen</span><input class="hm-radio" type="radio" name="option" value="kitchen" checked></label></li>
      <li><label class="hm-option"><span class="hm-icon-tile hm-tone-accent"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#sprout"/></svg></span><span class="hm-option__label">Garden</span><input class="hm-radio" type="radio" name="option" value="garden"></label></li>
      <li><label class="hm-option"><span class="hm-icon-tile hm-tone-info"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#car"/></svg></span><span class="hm-option__label">Garage</span><input class="hm-radio" type="radio" name="option" value="garage"></label></li>
      <li><label class="hm-option"><span class="hm-icon-tile hm-tone-violet"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#box"/></svg></span><span class="hm-option__label">Storage</span><input class="hm-radio" type="radio" name="option" value="storage"></label></li>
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

This is the browser's own select element. Browsers that can style the open list show it in the design of Hemma UI, others show their own.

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

## Month picker

Previous, next and a grid of months, made of links.

Apple: none. Google: none. Neither has a picker for whole months. Not called a date picker, because no day is chosen.

### Month picker

```html
<nav class="hm-month-picker" aria-label="Month">
  <a class="hm-month-picker__step" href="#" rel="prev"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-left"/></svg><span class="hm-visually-hidden">Previous month</span></a>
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
          <li><a class="hm-month-picker__month" href="#" aria-label="January 2026">Jan</a></li>
          <li><a class="hm-month-picker__month" href="#" aria-label="February 2026">Feb</a></li>
          <li><a class="hm-month-picker__month" href="#" aria-label="March 2026">Mar</a></li>
          <li><a class="hm-month-picker__month" href="#" aria-label="April 2026">Apr</a></li>
          <li><a class="hm-month-picker__month" href="#" aria-label="May 2026">May</a></li>
          <li><a class="hm-month-picker__month" href="#" aria-label="June 2026">Jun</a></li>
          <li><a class="hm-month-picker__month" href="#" aria-label="July 2026">Jul</a></li>
          <li><a class="hm-month-picker__month" href="#" aria-label="August 2026">Aug</a></li>
          <li><a class="hm-month-picker__month" href="#" aria-label="September 2026">Sep</a></li>
          <li><a class="hm-month-picker__month" href="#" aria-label="October 2026">Oct</a></li>
          <li><a class="hm-month-picker__month" href="#" aria-label="November 2026">Nov</a></li>
          <li><a class="hm-month-picker__month" href="#" aria-label="December 2026" aria-current="date">Dec</a></li>
        </ul>
      </div>
      <div class="hm-month-picker__year">
        <div class="hm-month-picker__year-header">
          <button class="hm-js-only" type="button" data-hm-year-step="-1"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-left"/></svg><span class="hm-visually-hidden">Previous year</span></button>
          <span>2025</span>
          <button class="hm-js-only" type="button" data-hm-year-step="1"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg><span class="hm-visually-hidden">Next year</span></button>
        </div>
        <ul class="hm-month-picker__months">
          <li><a class="hm-month-picker__month" href="#" aria-label="November 2025">Nov</a></li>
          <li><a class="hm-month-picker__month" href="#" aria-label="December 2025">Dec</a></li>
        </ul>
      </div>
    </div>
  </details>
  <span class="hm-month-picker__step" aria-disabled="true"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg><span class="hm-visually-hidden">No later month</span></span>
</nav>
```

With script one year is shown at a time. Without it every year is listed, so put the newest first. The current month has `aria-current="date"`. A month without data is a `span` with `aria-disabled="true"`.

In the grid the arrow keys move by month and by row, and Home and End go to the first and last month.

To choose a whole year, use a segmented control with links, or a select when there are more than five.

## Filter bar

One GET form. On small screens the fields open in a sheet.

Apple: none. Google: none. Neither has this component. It is made of a search field, selects and a sheet.

The page shows the filter in its address, so a filtered list can be bookmarked and survives going back. Resize the window below 600 px, or open the small example, to see the sheet.

### Filter bar

```html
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
```

The search field can be left out.

The server writes the number in "Filter (0)". It is how many of the fields in the sheet that have a value. The search is not counted.

### On a small screen

```html
<main class="hm-main">
  <h1 class="hm-title">Tasks</h1>
  <form class="hm-filter-bar" method="get" data-hm-filter-bar>
    <div class="hm-input-group"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#search"/></svg><input class="hm-input" type="search" name="q" aria-label="Search tasks" placeholder="Search tasks"></div>
    <div class="hm-filter-bar__fields">
      <div class="hm-field">
        <label class="hm-field__label" for="filter-status">Status</label>
        <div class="hm-select-wrap"><select class="hm-select" id="filter-status" name="status"><option value="">All</option><option>To do</option><option>Done</option></select></div>
      </div>
      <button class="hm-button hm-button--primary" type="submit">Show tasks</button>
    </div>
    <button class="hm-button hm-button--secondary hm-filter-bar__open" type="button" data-hm-dialog-open="filter-sheet"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#filter"/></svg> Filter (1)</button>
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
</main>
```

The fields are moved, not copied, so there is one set of controls. Without script they stay visible below the search field.

## Step list

Shows how far a task or a case has come.

Apple: none. Google: none. Not called a stepper. In the guidelines from Apple a stepper changes a number up and down.

### Steps

```html
<ol class="hm-step-list" aria-label="Import">
  <li class="hm-step-list__item hm-step-list__item--done"><a href="#">Choose file<span class="hm-visually-hidden">, done</span></a></li>
  <li class="hm-step-list__item" aria-current="step"><span>Match columns</span></li>
  <li class="hm-step-list__item"><span>Preview</span></li>
  <li class="hm-step-list__item"><span>Import</span></li>
</ol>
```

In a task of several pages, each step is a page of its own, and a step that is done can be a link back to it. It also suits a case, such as received, planned and done. On small screens only the current step shows its name, so do not let the list be the only place where the others are named.

## Error summary

Lists what to correct, first in a form with several fields.

Apple: none. Google: none. Neither has this component. The name comes from the GOV.UK Design System.

### Error summary

```html
<div class="hm-error-summary" role="alert" tabindex="-1">
  <h2 class="hm-card-title">Check the form</h2>
  <ul>
    <li><a href="#quantity">Enter a quantity greater than 0.</a></li>
  </ul>
</div>
```

Place the summary first in the form when it has several fields.

## File upload

Pick a file, or drop it on the field.

Apple: none. Google: none. Neither has this component. It is the file input of HTML.

### File upload

```html
<div class="hm-file-upload">
  <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#upload"/></svg>
  <label class="hm-file-upload__label" for="import-file">List to import</label>
  <p class="hm-file-upload__hint" id="import-file-hint">Choose a CSV file<span class="hm-js-only"> or drop it here</span>. At most 5 MB.</p>
  <input class="hm-file-upload__input" id="import-file" name="import-file" type="file" accept=".csv,text/csv" aria-describedby="import-file-hint">
</div>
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

The file field is the browser's own, so choosing a file works without script. A dropped file is not limited by `accept`. The server must check type and size in either case.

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

It always has these three choices, in this order and with these icons. The icons go above the words by themselves when it is narrow.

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

To let the setting work without script, or follow a person to other devices, use an ordinary form without `data-hm-theme`. Save the choice on the server and write `data-theme="light"` or `data-theme="dark"` on the html element, or nothing for the theme of the device. Leave out `hemma-ui-theme.min.js` then, since a choice kept in the browser would win over the one from the server.

## Card

A surface that keeps related content together.

Apple: Box. Google: Card. Card is the common name on the web.

### Card with content

```html
<section class="hm-card hm-stack" aria-labelledby="card-title">
  <div class="hm-section-header">
    <h2 class="hm-card-title" id="card-title">Latest activity</h2>
    <a class="hm-link hm-link--action" href="#">Show all <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#arrow-right"/></svg></a>
  </div>
  <p class="hm-text">Any content. Cards do not go inside cards.</p>
</section>
```

### Cards that open a page

```html
<ul class="hm-grid">
  <li class="hm-card hm-card--link hm-stack hm-stack--small">
    <img class="hm-image hm-image--cover" src="/meal-pasta.svg" alt="">
    <h2 class="hm-card-title"><a class="hm-link" href="/app/meals.html">Tomato pasta</a></h2>
    <p class="hm-text hm-text--muted">25 min</p>
  </li>
  <li class="hm-card hm-card--link hm-stack hm-stack--small">
    <img class="hm-image hm-image--cover" src="/meal-soup.svg" alt="">
    <h2 class="hm-card-title"><a class="hm-link" href="/app/meals.html">Pea soup</a></h2>
    <p class="hm-text hm-text--muted">40 min</p>
  </li>
</ul>
```

The whole card can be pressed, and the link is still only the heading for a screen reader. Buttons and other links in the card still work by themselves.

A photo has `hm-image`, so that it is never wider than its card. With `hm-image--cover` every photo fills the width in the same shape.

For news and other short texts, place one card for each in an `hm-stack`. Use a banner for the one that matters most.

## Key figure

One number that matters, with a label.

Apple: none. Google: none. Neither has this component. It is placed in a card.

### Main figure

```html
<section class="hm-card hm-key-figure hm-key-figure--hero hm-tone-positive" aria-labelledby="done-label">
  <svg class="hm-icon hm-icon--large" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#tasks"/></svg>
  <div class="hm-key-figure__body">
    <h2 class="hm-text hm-key-figure__label" id="done-label">Done this week</h2>
    <span class="hm-key-figure__value">12 of 18 tasks</span>
    <span class="hm-key-figure__detail">4 left to do, 2 overdue</span>
  </div>
</section>
```

The main figure is green unless it has a tone. Keep its value short.

### Supporting figures

```html
<div class="hm-grid hm-grid--compact">
  <div class="hm-card hm-key-figure">
    <span class="hm-icon-tile hm-tone-positive"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#check"/></svg></span>
    <div class="hm-key-figure__body"><span class="hm-key-figure__label">Done</span><span class="hm-key-figure__value hm-number--positive">12</span></div>
  </div>
  <div class="hm-card hm-key-figure">
    <span class="hm-icon-tile hm-tone-negative"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#warning"/></svg></span>
    <div class="hm-key-figure__body"><span class="hm-key-figure__label">Overdue</span><span class="hm-key-figure__value hm-number--negative">2</span></div>
  </div>
</div>
```

The columns are narrow, so keep the labels to one or two short words.

## Status label

A short status or category in text. It cannot be pressed.

Apple: Label. Google: none. Not called a badge. For both, a badge is a count or a dot on something else. The word status keeps it apart from the label of a field.

### Types and states

```html
<div class="hm-inline">
  <span class="hm-status-label hm-tone-positive"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#check"/></svg> Done</span>
  <span class="hm-status-label hm-tone-negative"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#warning"/></svg> Overdue</span>
  <span class="hm-status-label hm-tone-info"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#calendar"/></svg> Planned</span>
  <span class="hm-status-label hm-tone-accent">Kitchen</span>
  <span class="hm-status-label hm-tone-violet">Garden</span>
  <span class="hm-status-label hm-tone-neutral">Imported</span>
</div>
```

### Tones

The classes `hm-tone-positive`, `-negative`, `-info`, `-accent`, `-violet` and `-neutral` colour badges, icon tiles, notices, key figures, progress bars and chart series. The text carries the meaning, the tone supports it. Keep one tone for each category in the whole app.

## Badge

A count on a link or a button, such as things that wait.

Apple: Badge. Google: Badge.

### Badge

```html
<ul class="hm-chips" aria-label="Quick filters">
  <li><a class="hm-chip" href="#" aria-current="true">All</a></li>
  <li><a class="hm-chip" href="#">Overdue <span class="hm-badge">2</span></a></li>
</ul>
```

The badge is read out with the text before it, so the two must make sense together. For a status in words, use a status label.

## Banner

Tells what happened, or what to do next, inside the page.

Apple: none. Google: Banner. Not called an alert. For Apple an alert is a dialog that interrupts.

### Messages

```html
<div class="hm-stack hm-stack--small">
  <div class="hm-banner hm-tone-positive" role="status">
    <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#success"/></svg>
    <div class="hm-banner__body"><p>The task was saved.</p></div>
    <button class="hm-banner__dismiss hm-js-only" type="button" data-hm-dismiss><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#close"/></svg><span class="hm-visually-hidden">Dismiss</span></button>
  </div>
  <div class="hm-banner hm-tone-accent">
    <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#warning"/></svg>
    <div class="hm-banner__body"><p>2 tasks are overdue. <a class="hm-link" href="#">Review now</a></p></div>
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

Use `role="status"` for the result of an action and `role="alert"` for errors. A notice that is part of the page has neither.

### Next step

```html
<section class="hm-banner hm-banner--prominent hm-tone-accent" aria-labelledby="next-step">
  <svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#users"/></svg>
  <div class="hm-banner__body">
    <h2 class="hm-text hm-banner__title" id="next-step">3 tasks have no one assigned</h2>
    <p class="hm-text--small">Assign them so that everyone knows what to do.</p>
  </div>
  <a class="hm-button hm-button--primary" href="#">Review tasks <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg></a>
</section>
```

## Empty state

Says why nothing is shown and what to do about it.

Apple: none. Google: none. Neither lists it as a component.

### Empty state

```html
<div class="hm-card hm-empty-state">
  <span class="hm-icon-tile hm-tone-neutral"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#tasks"/></svg></span>
  <h2 class="hm-card-title">No tasks yet</h2>
  <p>Add the first one, or import a list from a file.</p>
  <a class="hm-button hm-button--primary" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#plus"/></svg> New task</a>
</div>
```

`hm-card--flush` removes the padding, for a card that holds a list or a table.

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
          <th scope="col" aria-sort="descending"><a class="hm-table__sort" href="#">Due</a></th>
          <th scope="col"><a class="hm-table__sort" href="#">Task</a></th>
          <th scope="col">Status</th>
          <th scope="col">Room</th>
          <th scope="col" class="hm-table__number">Time</th>
          <td class="hm-table__actions"></td>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="hm-table__select"><input class="hm-checkbox" type="checkbox" name="id" value="1" aria-label="Select Change the filter, 25 December" data-hm-select-row></td>
          <td class="hm-table__date">2026-12-25</td>
          <th scope="row">Change the filter</th>
          <td><span class="hm-status-label hm-tone-positive">Done</span></td>
          <td><span class="hm-status-label hm-tone-accent">Kitchen</span></td>
          <td class="hm-table__number"><span class="hm-number">15 min</span></td>
          <td class="hm-table__actions">
            <details class="hm-menu">
              <summary class="hm-menu__trigger"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#more"/></svg><span class="hm-visually-hidden">Actions for Change the filter, 25 December</span></summary>
              <ul class="hm-menu__panel">
                <li><a class="hm-menu__item" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#edit"/></svg> Edit</a></li>
                <li><a class="hm-menu__item hm-menu__item--danger" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg> Delete</a></li>
              </ul>
            </details>
          </td>
        </tr>
        <tr>
          <td class="hm-table__select"><input class="hm-checkbox" type="checkbox" name="id" value="2" aria-label="Select Water the plants, 21 December" data-hm-select-row checked></td>
          <td class="hm-table__date">2026-12-21</td>
          <th scope="row">Water the plants</th>
          <td><span class="hm-status-label hm-tone-info">To do</span></td>
          <td><span class="hm-status-label hm-tone-violet">Garden</span></td>
          <td class="hm-table__number"><span class="hm-number">20 min</span></td>
          <td class="hm-table__actions">
            <details class="hm-menu">
              <summary class="hm-menu__trigger"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#more"/></svg><span class="hm-visually-hidden">Actions for Water the plants, 21 December</span></summary>
              <ul class="hm-menu__panel">
                <li><a class="hm-menu__item" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#edit"/></svg> Edit</a></li>
                <li><a class="hm-menu__item hm-menu__item--danger" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg> Delete</a></li>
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
        <a href="#" rel="next"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg><span class="hm-visually-hidden">Next page</span></a>
      </span>
    </nav>
  </div>
</form>
```

Headings that sort are links, and the server returns the sorted page. Set `aria-sort` on the heading in use. The actions for selected rows are hidden while nothing is selected, and stay in sight while something is. Let the server answer Delete with a page that lists the rows and asks, with a solid red button.

### Selection on a small screen

```html
<form class="hm-stack hm-stack--small" method="post" action="/tasks/bulk" data-hm-selection>
  <label class="hm-choice hm-js-only"><input class="hm-checkbox" type="checkbox" data-hm-select-all>Select all on this page</label>
  <ul class="hm-list">
    <li class="hm-list-item"><div class="hm-list-item__row"><input class="hm-checkbox" type="checkbox" name="task" value="1" aria-label="Select Clean the oven" data-hm-select-row><span class="hm-list-item__text"><a class="hm-link hm-list-item__title" href="#">Clean the oven</a><span class="hm-list-item__meta">Kitchen</span></span><span class="hm-number">45 min</span></div></li>
    <li class="hm-list-item"><div class="hm-list-item__row"><input class="hm-checkbox" type="checkbox" name="task" value="2" aria-label="Select Water the plants" data-hm-select-row><span class="hm-list-item__text"><a class="hm-link hm-list-item__title" href="#">Water the plants</a><span class="hm-list-item__meta">Garden</span></span><span class="hm-number">20 min</span></div></li>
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
      <tr><th scope="row"><span class="hm-table__label"><span class="hm-icon-tile hm-tone-accent"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#food"/></svg></span>Kitchen</span></th><td class="hm-table__number">42</td><td><span class="hm-status-label hm-tone-positive">Active</span></td></tr>
      <tr><th scope="row"><span class="hm-table__label"><span class="hm-icon-tile hm-tone-violet"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#sprout"/></svg></span>Garden</span></th><td class="hm-table__number">12</td><td><span class="hm-status-label hm-tone-positive">Active</span></td></tr>
      <tr><th scope="row"><span class="hm-table__label"><span class="hm-icon-tile hm-tone-info"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#car"/></svg></span>Garage</span></th><td class="hm-table__number">6</td><td><span class="hm-status-label hm-tone-neutral">Inactive</span></td></tr>
    </tbody>
  </table>
</div>
```

For a table that is complete on one page, `data-hm-sort="text"` or `"number"` on a heading adds sorting in the browser. Put the raw value in `data-hm-sort-value` on a cell when its text is formatted.

A wide table scrolls sideways inside `hm-table-wrap`. If nothing in the table can take focus, add `tabindex="0"`, `role="region"` and `aria-label` to the wrapper, so that it can be scrolled with the keyboard.

On small screens, show the same rows as a list. Use `hm-only-wide` on the table and `hm-only-narrow` on the list. The limit is 600 px. The list has no headings to sort by, so add a select called "Sort by" with `hm-only-narrow` on its field to the filter bar, or a form of its own when there is no filter bar. It is sent on wide screens too, so the order is kept when the filter changes. Use one value for the column and direction, such as `sort=due-desc`, in both the select and the headings.

## List

Items in rows that open a page or expand.

Apple: List, with a disclosure control to expand. Google: List.

The text takes the free space in the row. An icon, a checkbox, a number or a status label can stand on either side of it. With more than one thing after the text, put the status label inside `hm-list-item__text`, below the title.

### Items that open a page

```html
<div class="hm-stack hm-stack--small">
  <h2 class="hm-list__heading">21 December 2026</h2>
  <ul class="hm-list">
    <li><a class="hm-list-item" href="#"><span class="hm-list-item__row"><span class="hm-icon-tile hm-tone-positive"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#sprout"/></svg></span><span class="hm-list-item__text"><span class="hm-list-item__title">Water the plants</span><span class="hm-list-item__meta">Garden</span></span><span class="hm-number">20 min</span><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg></span></a></li>
  </ul>
</div>
```

### Items that expand

```html
<ul class="hm-list">
  <li>
    <details class="hm-list-item">
      <summary class="hm-list-item__row"><span class="hm-icon-tile hm-tone-info"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#food"/></svg></span><span class="hm-list-item__text"><span class="hm-list-item__title">Clean the oven</span><span class="hm-list-item__meta">Kitchen · 18 Dec 2026</span></span><span class="hm-number">45 min</span><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-down"/></svg></summary>
      <div class="hm-list-item__details">
        <dl class="hm-description-list">
          <div><dt>Status</dt><dd>To do</dd></div>
          <div><dt>Assigned to</dt><dd>Everyone</dd></div>
          <div><dt>Note</dt><dd>Let it cool first</dd></div>
        </dl>
        <div class="hm-button-group">
          <a class="hm-button hm-button--secondary" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#edit"/></svg> Edit</a>
          <a class="hm-button hm-button--danger hm-button--icon" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#trash"/></svg><span class="hm-visually-hidden">Delete Clean the oven</span></a>
        </div>
      </div>
    </details>
  </li>
</ul>
```

### Items with an action

```html
<ul class="hm-list">
  <li class="hm-list-item">
    <form class="hm-list-item__row" method="post" action="/tasks/2/done">
      <span class="hm-icon-tile hm-tone-positive"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#sprout"/></svg></span>
      <span class="hm-list-item__text"><span class="hm-list-item__title">Water the plants</span><span class="hm-list-item__meta">Garden</span></span>
      <button class="hm-button hm-button--secondary" type="submit"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#check"/></svg> Done<span class="hm-visually-hidden">, Water the plants</span></button>
    </form>
  </li>
</ul>
```

The row is a form with one button. The hidden text names the item, so that the buttons can be told apart.

## Description list

Pairs of labels and values.

Apple: none. Google: none. Named after the HTML element.

### Details

```html
<div class="hm-card">
  <dl class="hm-description-list">
    <div><dt><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#flag"/></svg> Status</dt><dd>To do</dd></div>
    <div><dt><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg> Room</dt><dd>Garden</dd></div>
    <div><dt><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#calendar"/></svg> Due</dt><dd>2026-12-21</dd></div>
    <div><dt><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#user"/></svg> Assigned to</dt><dd>Everyone</dd></div>
  </dl>
</div>
```

## Progress indicator

How far something has come, or how much of a limit is used.

Apple: Progress indicator, or gauge for a limit. Google: Progress indicator.

### Rows against a limit

```html
<ul class="hm-progress-list">
  <li class="hm-progress-row hm-tone-positive"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#flame"/></svg><span class="hm-progress-row__label" id="use-heating">Heating</span><div class="hm-progress-row__meter"><span>640 of 900 kWh</span><progress class="hm-progress" value="640" max="900" aria-labelledby="use-heating">71 %</progress></div><span class="hm-status-label hm-tone-positive">260 kWh left</span></li>
  <li class="hm-progress-row hm-tone-negative"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#water"/></svg><span class="hm-progress-row__label" id="use-water">Hot water</span><div class="hm-progress-row__meter"><span>180 of 190 kWh</span><progress class="hm-progress" value="180" max="190" aria-labelledby="use-water">95 %</progress></div><span class="hm-status-label hm-tone-negative">10 kWh left</span></li>
  <li class="hm-progress-row hm-tone-info"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#plug"/></svg><span class="hm-progress-row__label" id="use-appliances">Appliances</span><div class="hm-progress-row__meter"><span>145 of 195 kWh</span><progress class="hm-progress" value="145" max="195" aria-labelledby="use-appliances">74 %</progress></div><span class="hm-status-label hm-tone-info">50 kWh left</span></li>
</ul>
```

A `progress` element holds the value, so no inline style is needed. When the limit is passed the bar is full. Say by how much in the text.

### Progress cards

```html
<ul class="hm-list">
  <li><a class="hm-progress-card hm-tone-positive" href="#"><span class="hm-icon-tile hm-tone-accent"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#umbrella"/></svg></span><span class="hm-progress-card__body"><span class="hm-progress-card__title">Pack for the holiday</span><span class="hm-progress-card__figures"><span>12 of 20 things</span><span>60 %</span></span><progress class="hm-progress" value="12" max="20" aria-label="Pack for the holiday">60 %</progress></span><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg></a></li>
  <li><a class="hm-progress-card hm-tone-positive" href="#"><span class="hm-icon-tile hm-tone-positive"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#wrench"/></svg></span><span class="hm-progress-card__body"><span class="hm-progress-card__title">Repair the shed</span><span class="hm-progress-card__figures"><span>2 of 11 steps</span><span>18 %</span></span><progress class="hm-progress" value="2" max="11" aria-label="Repair the shed">18 %</progress></span><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg></a></li>
  <li><a class="hm-progress-card" href="#"><span class="hm-icon-tile hm-tone-info"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#sprout"/></svg></span><span class="hm-progress-card__body"><span class="hm-progress-card__title">Sow the garden</span><span class="hm-progress-card__figures"><span>Not started</span><span>6 steps</span></span></span><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg></a></li>
</ul>
```

## Chart

A table that script draws as bars, lines or a donut.

Apple: Chart. Google: none.

### Bars

```html
<figure class="hm-card hm-chart" data-hm-chart="bar" aria-labelledby="bars-title">
  <figcaption class="hm-card-title" id="bars-title">Electricity and heating</figcaption>
  <details class="hm-chart__data" open>
    <summary>Figures as a table</summary>
    <div class="hm-table-wrap">
      <table class="hm-table" aria-labelledby="bars-title">
        <thead><tr><th scope="col">Month</th><th scope="col" class="hm-table__number" data-hm-tone="info">Electricity</th><th scope="col" class="hm-table__number" data-hm-tone="negative">Heating</th></tr></thead>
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
<figure class="hm-card hm-chart" data-hm-chart="line" aria-labelledby="lines-title">
  <figcaption class="hm-card-title" id="lines-title">Freezer, last 24 hours</figcaption>
  <details class="hm-chart__data" open>
    <summary>Figures as a table</summary>
    <div class="hm-table-wrap">
      <table class="hm-table" aria-labelledby="lines-title">
        <thead><tr><th scope="col">Time</th><th scope="col" class="hm-table__number" data-hm-tone="info">Temperature</th></tr></thead>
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
<figure class="hm-card hm-chart hm-chart--donut" data-hm-chart="donut" data-hm-total="1 040 kWh" data-hm-total-label="Total" aria-labelledby="donut-title">
  <figcaption class="hm-card-title" id="donut-title">Energy by use</figcaption>
  <details class="hm-chart__data" open>
    <summary>Figures as a table</summary>
    <div class="hm-table-wrap">
      <table class="hm-table" aria-labelledby="donut-title">
        <thead><tr><th scope="col">Use</th><th scope="col" class="hm-table__number">Energy</th></tr></thead>
        <tbody>
          <tr data-hm-tone="negative"><th scope="row">Heating</th><td class="hm-table__number" data-hm-value="640">640 kWh</td></tr>
          <tr data-hm-tone="info"><th scope="row">Hot water</th><td class="hm-table__number" data-hm-value="180">180 kWh</td></tr>
          <tr data-hm-tone="positive"><th scope="row">Appliances</th><td class="hm-table__number" data-hm-value="145">145 kWh</td></tr>
          <tr data-hm-tone="violet"><th scope="row">Lighting</th><td class="hm-table__number" data-hm-value="40">40 kWh</td></tr>
          <tr data-hm-tone="neutral"><th scope="row">Other</th><td class="hm-table__number" data-hm-value="35">35 kWh</td></tr>
        </tbody>
      </table>
    </div>
  </details>
</figure>
```

### Attributes

- `data-hm-chart` on the figure is `bar`, `line` or `donut`. Bars compare amounts and start at zero. Lines show how a value changes over time, such as a temperature, and an empty cell breaks the line.
- `data-hm-tone` sets the colour of a series on its heading, or of a slice on its row.
- `data-hm-value` holds the number behind a formatted cell. Write it with a decimal point.
- The legend of a donut works out the percent of each slice, so do not write it in the cells.
- `data-hm-total` and `data-hm-total-label` are written in the middle of a donut.

The table is the accessible version of the chart and the drawing is hidden from screen readers. Leave the `details` element open in the HTML. Script closes it when the chart is drawn. Number format follows the `lang` attribute of the page, or `data-hm-locale` on the figure when they differ. Use at most five slices and collect the rest as "Other".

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
      <input class="hm-input" id="room-name" name="name" required autofocus>
    </div>
    <div class="hm-button-group">
      <button class="hm-button hm-button--secondary" type="button" data-hm-dialog-close>Cancel</button>
      <button class="hm-button hm-button--primary" type="submit">Save</button>
    </div>
  </form>
</dialog>
```

`hm-dialog--sheet` places the dialog at the bottom edge below 600 px.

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

## App layout

The frame of every page: sidebar, top app bar, content and tab bar.

Apple: Split view. Google: Scaffold. Neither name is common on the web.

### Overview page

```html
<a class="hm-skip-link" href="#main">Skip to content</a>
<div class="hm-shell">
  <aside class="hm-sidebar">
    <a class="hm-brand" href="#"><img src="/static/vendor/hemma-ui/images/logo-mark.svg" alt="" width="32" height="32">Hemma</a>
    <nav aria-label="Main">
      <ul class="hm-nav">
        <li><a class="hm-nav__link" href="#" aria-current="page"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg> Overview</a></li>
        <li><a class="hm-nav__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#tasks"/></svg> Tasks</a></li>
        <li><a class="hm-nav__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#cart"/></svg> Shopping</a></li>
        <li><a class="hm-nav__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#calendar"/></svg> Calendar</a></li>
        <li><a class="hm-nav__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#energy"/></svg> Energy</a></li>
        <li class="hm-nav__separator" aria-hidden="true"></li>
        <li><a class="hm-nav__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#settings"/></svg> Settings</a></li>
      </ul>
    </nav>
  </aside>
  <div>
    <header class="hm-top-app-bar">
      <a class="hm-brand" href="#"><img src="/static/vendor/hemma-ui/images/logo-mark.svg" alt="" width="32" height="32">Hemma</a>
      <a class="hm-button hm-button--secondary hm-button--icon" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#user"/></svg><span class="hm-visually-hidden">Account</span></a>
    </header>
    <main class="hm-main hm-stack hm-stack--large" id="main" tabindex="-1">
      <header class="hm-page-header">
        <div class="hm-page-header__text">
          <h1 class="hm-title">Overview</h1>
          <p>The household this week</p>
        </div>
        <div class="hm-page-header__actions">
          <a class="hm-button hm-button--primary" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#plus"/></svg> Add</a>
        </div>
      </header>
      <section class="hm-card hm-key-figure hm-key-figure--hero hm-tone-positive" aria-labelledby="done">
        <svg class="hm-icon hm-icon--large" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#tasks"/></svg>
        <div class="hm-key-figure__body">
          <h2 class="hm-text hm-key-figure__label" id="done">Done this week</h2>
          <span class="hm-key-figure__value">12 of 18 tasks</span>
          <span class="hm-key-figure__detail">4 left to do, 2 overdue</span>
        </div>
      </section>
      <section class="hm-stack" aria-labelledby="energy">
        <div class="hm-section-header">
          <h2 class="hm-card-title" id="energy">Energy used this month</h2>
          <a class="hm-link hm-link--action" href="#">View energy <svg class="hm-icon hm-icon--small" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#chevron-right"/></svg></a>
        </div>
        <ul class="hm-progress-list">
          <li class="hm-progress-row hm-tone-positive"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#flame"/></svg><span class="hm-progress-row__label" id="heating">Heating</span><div class="hm-progress-row__meter"><span>640 of 900 kWh</span><progress class="hm-progress" value="640" max="900" aria-labelledby="heating">71 %</progress></div><span class="hm-status-label hm-tone-positive">260 kWh left</span></li>
        </ul>
      </section>
    </main>
  </div>
</div>
<nav class="hm-tab-bar" aria-label="Main, small screens">
  <ul>
    <li><a class="hm-tab-bar__link" href="#" aria-current="page"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg><span>Overview</span></a></li>
    <li><a class="hm-tab-bar__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#tasks"/></svg><span>Tasks</span></a></li>
    <li><a class="hm-tab-bar__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#cart"/></svg><span>Shopping</span></a></li>
    <li><a class="hm-tab-bar__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#more"/></svg><span>More</span></a></li>
  </ul>
</nav>
```

Only one of the two navigations is shown at a time. The hidden one is also hidden from screen readers.

### Layout classes

- `hm-stack` places children below each other with 16 px between, or 8 and 24 px with `--small` and `--large`.
- `hm-inline` places them in a row that wraps. `--between` pushes them to the two ends.
- `hm-form` keeps a form at a readable width, and `hm-form__row` in it places fields side by side when there is room. `hm-form__row--items` keeps short and long fields, a checkbox and a button on one line, with `hm-field--short` on the narrow fields.
- `hm-grid` makes equal columns as long as they fit. A column is at least 16rem. `--compact` keeps pairs side by side on phones, and `--board` gives each child a column of its own on wide screens.
- `hm-no-print` hides an element on paper. The navigation is hidden already, and paper is always light. A button with `data-hm-print` prints the page.
- `hm-only-wide` and `hm-only-narrow` show an element from 600 px or below it.

### Board

```html
<main class="hm-main hm-stack">
  <h1 class="hm-title">Tasks</h1>
  <div class="hm-grid hm-grid--board">
    <section class="hm-stack hm-stack--small" aria-labelledby="board-waiting">
      <h2 class="hm-card-title" id="board-waiting">To do</h2>
      <article class="hm-card hm-card--link hm-stack hm-stack--small">
        <h3 class="hm-card-title"><a class="hm-link" href="#">Clean the oven</a></h3>
        <p class="hm-text hm-text--muted">Kitchen</p>
        <form method="post" action="/tasks/1/start"><button class="hm-button hm-button--secondary" type="submit">Start<span class="hm-visually-hidden"> Clean the oven</span></button></form>
      </article>
    </section>
    <section class="hm-stack hm-stack--small" aria-labelledby="board-started">
      <h2 class="hm-card-title" id="board-started">In progress</h2>
      <p class="hm-text hm-text--muted">Nothing here.</p>
    </section>
    <section class="hm-stack hm-stack--small" aria-labelledby="board-checked">
      <h2 class="hm-card-title" id="board-checked">To check</h2>
      <p class="hm-text hm-text--muted">Nothing here.</p>
    </section>
    <section class="hm-stack hm-stack--small" aria-labelledby="board-done">
      <h2 class="hm-card-title" id="board-done">Done</h2>
      <p class="hm-text hm-text--muted">Nothing here.</p>
    </section>
  </div>
</main>
```

## Sidebar

The main navigation from 1024 px.

Apple: Sidebar. Google: Navigation drawer.

### Sidebar

```html
<div class="hm-shell">
  <aside class="hm-sidebar">
    <a class="hm-brand" href="#"><img src="/static/vendor/hemma-ui/images/logo-mark.svg" alt="" width="32" height="32">Hemma</a>
    <nav aria-label="Main">
      <ul class="hm-nav">
        <li><a class="hm-nav__link" href="#" aria-current="page"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg> Overview</a></li>
        <li><a class="hm-nav__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#tasks"/></svg> Tasks</a></li>
        <li class="hm-nav__separator" aria-hidden="true"></li>
        <li><a class="hm-nav__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#settings"/></svg> Settings</a></li>
      </ul>
    </nav>
  </aside>
  <main class="hm-main">
    <h1 class="hm-title">Overview</h1>
  </main>
</div>
```

Below 1024 px the sidebar is hidden and the tab bar takes over. A long sidebar stays where it was when a new page opens.

## Tab bar

The main navigation at the bottom of screens below 1024 px.

Apple: Tab bar. Google: Navigation bar. The name from Apple, like the sidebar. For Apple a navigation bar is at the top.

### Tab bar

```html
<main class="hm-main">
  <h1 class="hm-title">Overview</h1>
</main>
<nav class="hm-tab-bar" aria-label="Main">
  <ul>
    <li><a class="hm-tab-bar__link" href="#" aria-current="page"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg><span>Overview</span></a></li>
    <li><a class="hm-tab-bar__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#tasks"/></svg><span>Tasks</span></a></li>
    <li><a class="hm-tab-bar__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#cart"/></svg><span>Shopping</span></a></li>
    <li><a class="hm-tab-bar__link" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#more"/></svg><span>More</span></a></li>
  </ul>
</nav>
```

Three to five links, each with one short word. When the app has more, the last one leads to a page with the rest.

## Page header

The title of the page, with its main action.

Apple: Title in a toolbar. Google: Top app bar. A header inside the page. The bar at the top of a small screen is the top app bar.

### Page header

```html
<header class="hm-page-header">
  <div class="hm-page-header__text">
    <p class="hm-text--small">Settings</p>
    <h2 class="hm-title">Rooms</h2>
    <p>Rooms used in the whole app.</p>
  </div>
  <div class="hm-page-header__actions"><a class="hm-button hm-button--primary" href="#"><svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#plus"/></svg> New room</a></div>
</header>
```

## Icons

`analytics`, `arrow-down`, `arrow-left`, `arrow-right`, `arrow-up`, `arrow-up-right`, `basket`, `bed`, `bell`, `bike`, `book-open`, `box`, `calendar`, `camera`, `car`, `card`, `cart`, `category`, `check`, `chevron-down`, `chevron-left`, `chevron-right`, `chevron-up`, `clock`, `close`, `coffee`, `coins`, `copy`, `download`, `dumbbell`, `edit`, `education`, `energy`, `error`, `eye`, `file`, `filter`, `flag`, `flame`, `folder`, `food`, `gift`, `heart`, `home`, `info`, `key`, `light`, `lightbulb`, `list`, `lock`, `logout`, `mail`, `map-pin`, `menu`, `minus`, `monitor`, `moon`, `more`, `music`, `note`, `paw-print`, `phone`, `pie`, `pill`, `plug`, `plus`, `refrigerator`, `search`, `settings`, `shield`, `shirt`, `sprout`, `star`, `success`, `sun`, `swap`, `tag`, `tasks`, `ticket`, `transfer`, `trash`, `trees`, `trend-down`, `trend-up`, `tv`, `umbrella`, `upload`, `user`, `users`, `wallet`, `warning`, `washing-machine`, `water`, `wifi`, `wrench`
