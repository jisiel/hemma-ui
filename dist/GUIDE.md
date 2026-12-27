# Hemma UI 4.0.0: guide for building pages

For people and coding agents who build an app with Hemma UI. It is copied into the app together with Hemma UI, so it always describes the version in use. The HTML of every component is in [COMPONENTS.md](COMPONENTS.md). Search there for the component instead of reading it all.

## Rules

1. Write the HTML with the app's own templates. There is no framework and no build step.
2. Copy the structure and classes from COMPONENTS.md. Do not invent `hm-` classes or `data-hm-` attributes.
3. Never edit the files in this folder. The next update replaces them. Put changes in the app's own stylesheet.
4. Never restyle a component: no rules of your own for `hm-` classes, and no copies with small differences. The components are there so that the same thing looks and works the same everywhere. Change the look of the whole app with CSS variables. If a component does not fit, use another one or change it in Hemma UI.
5. No inline styles, inline scripts or files from other servers. The app may use a content security policy of `'self'`.
6. Every page has to work without JavaScript. Forms post to the server, and a link that opens a dialog leads to a page that does the same job.
7. Before writing CSS of your own, check that no component or layout class does it already.

## Page

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>Cleaning – Hemma</title>
  <link rel="stylesheet" href="/static/vendor/hemma-ui/hemma-ui.min.css">
  <link rel="stylesheet" href="/static/app.css">
  <script src="/static/vendor/hemma-ui/hemma-ui-theme.min.js"></script>
  <script src="/static/vendor/hemma-ui/hemma-ui.min.js" defer></script>
</head>
<body class="hm-body hm-hue-blue">
  <!-- "App layout" in COMPONENTS.md: sidebar, top app bar, content and tab bar -->
</body>
</html>
```

The hue is the colour of the tool that the page belongs to. The start page and shared pages such as settings have none.

The theme script comes without `defer`, so a saved theme applies before the page is painted. Leave it out if the app keeps the theme on the server, see "Theme setting" in COMPONENTS.md. Add the version to the addresses, as in `hemma-ui.min.css?v=4.0.0`, so that browsers fetch the new files after an update.

## Three layers

Every app in the home is built from the same three layers, and only the last two are chosen.

- **Components** are the same everywhere: buttons, menus, fields, lists and charts.
- **The kind of page** follows from what the page is for, see below. It is not a theme or a setting.
- **The colour** is one hue for each tool. People choose only light or dark. A theme changes colours and sizes, never shapes or where things are.

## Two kinds of page

Can you say in one number, or in one or two words, what the page is about? Then it is an **overview**. Otherwise it is a **working page**. When in doubt, choose a working page.

| | Overview | Working page |
| --- | --- | --- |
| For | Seeing how things are going | Getting something done |
| Such as | The start page, spending this month, the weather today, homework today | Uploading a file, sorting purchases, a form, a long list, settings |
| Opens with | A tall field with the answer, and a disc with the most important fact | A low field with the heading, and nothing round |
| Main action | Just below the field, in `hm-page-header__lead` | In the field, in `hm-page-header__actions`, or last in the form |

- A page under another page is always a working page, with a link back above its heading.
- At most one disc on a page, always with a fact: at most five characters, and three words below.
- The start page is an overview without a hue, with `hm-main--dark` and a tool list that has every tool with one fact. Its button leads to the one thing that is most in turn.
- What is done lies last on a page, in an `hm-dark-area`.

See "Page header", "Disc" and "Tool list" in COMPONENTS.md.

## How a page looks

These rules are what makes apps with Hemma UI look and feel the same.

1. **Open with the answer.** The first thing on a page is what people came for, large and in a few words: "2 595 kr left", "1 chore is overdue". Not a description of the page. A page without an answer, such as settings, has its name.
2. **Details on demand.** Hide what few need in a `details` element: how an amount was calculated, what a row counts towards. One level only, never one inside another.
3. **Space and lines, not boxes.** A section is a heading with rows below it. Use a card only for a thing that is opened, moved or chosen as a whole, such as a dish with a photo.
4. **One primary button in each view**, for the main action, in its place on the kind of page. An open dialog is a view of its own. Everything else is secondary or tertiary. A page without a main action has none.
5. **Hues say where, tones say how.** Each tool has one hue in the whole app, on the field of its pages, its dot and its progress indicators. Tones are for status labels and banners. Red is only for errors, deletion and what is over a limit.
6. **Never colour alone.** The same fact is always in text.
7. **The same on a phone.** The same order, actions and ways to open details. Only the number of columns changes.

## Choose a component

| Need | Use |
| --- | --- |
| Frame and navigation of a page | App layout, with a sidebar that can be collapsed and a tab bar |
| The start page of an app with several tools | Page header as an overview, and the tool list |
| The answer that a page opens with | The `h1` in the page header, with what it is about in `hm-title__label`. The number that matters most goes in the disc |
| How an amount was worked out | `hm-disclosure` with `hm-description-list--calculation`, see "Key figure" |
| A few figures | Key figures in `hm-key-figures` |
| Rows to compare or sort | Table in `hm-table-wrap`. With more than three columns, show the same rows as a list below 600 px, see "Table" |
| Rows on a small screen, or links to pages | List |
| What has happened, day by day | List with the history row, and chips that filter it |
| Facts about one thing | Description list |
| A setting that is on or off | Checkbox in a form that is saved. Switch when it applies at once |
| Tick things off | Checkboxes with `hm-choice--task`. What is ticked moves to the dark area, see "Checkbox" |
| Choose one of a few | Radio buttons, when the options have longer texts or none is chosen from the start |
| Choose one of several where some are taken | Radio buttons in an `hm-option-list`, the taken ones `disabled` |
| How far a task or a case has come | Step list |
| Groups side by side, such as states | `hm-grid hm-grid--board`, see "Board" in COMPONENTS.md |
| News and other short texts | List, with items that expand |
| How a value changes over time, or amounts to compare | Chart, with lines or bars |
| How much of something is done or used | Progress indicator. It is the only way to show progress and limits |
| Choose one of two to five short options | Segmented control. More options: select |
| Filter what is shown | Chips for one filter, or the filter bar for several filters |
| Feedback after saving, or a warning inside the page | Banner |
| A status in words | Status label |
| Whether something is done | `hm-status-mark` with its word: filled with a tick, half filled when it is started, an empty ring, or red when it is late. What is left comes first and what is done last in an `hm-dark-area`, with `hm-list-item--done` or `hm-table__row--done`. See "Status label" and "List" |
| A count on a link or button | Badge |
| Who did or owns something | Avatar with initials, `<span class="hm-avatar" aria-hidden="true">KA</span>`, beside the name |
| Things with a picture | Cards that open a page, in an `hm-grid` |
| A rating or a small number | Segmented control, or a select. There are no stars and no stepper |
| Actions for one row | Menu. One action: a list item with a button |
| Let people choose the light or dark theme | Theme setting |
| Confirm a deletion | Dialog, one for the whole page |
| Confirm something else, such as an approval | The same dialog with `hm-button--primary` |
| A form with a row for each person or thing | `hm-form__row--items` in a `fieldset` for each row, see "Text field" |
| More about the thing beside it | `hm-disclosure`, see "Key figure" |
| Nothing to show | Empty state |

Text: `hm-text` on paragraphs and plain lists takes away the margins of the browser, which `hm-stack` replaces. A `fieldset` always has `hm-field`. `hm-no-print` hides something on paper.

Layout: `hm-stack` puts space between blocks, with `--small` and `--large`. `hm-inline` places things in a row, with `hm-inline--between` to push them apart, `hm-grid` in columns, and `hm-form` keeps a form at a readable width, with `hm-form__row` for fields side by side. `hm-only-wide` and `hm-only-narrow` show something on one kind of screen, and `hm-js-only` only when script runs.

Space between the header and the sections of a page comes from `hm-main hm-stack`. Each section is an `hm-stack` with an `hm-section-title`.

A tone, on status labels and banners, says what something means: `hm-tone-positive`, `-negative`, `-info`, `-accent`, `-violet` or `-neutral`. A hue says which tool something belongs to: `hm-hue-clay`, `-violet`, `-blue`, `-teal` or `-green`. On the `body` it colours the field, the disc, the current page in the navigation, ticks and progress indicators. A dot, or a row about another tool, has its own. Icons belong in navigation, buttons, status labels and banners, not as decoration in rows.

Icons: `<svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg>`. The names are at the end of COMPONENTS.md.

## Steps of a progress indicator

The server writes the steps, so there is neither script nor inline style. Use one step for each thing when there are 2 to 12, otherwise 10 steps:

```text
filled = round(value / max * steps)
if value > 0:    filled = max(filled, 1)
if value < max:  filled = min(filled, steps - 1)
if value >= max: filled = steps
if value > max:  add one step with hm-progress__step--over
data-level of filled step i, from 0 = 10 if filled is 1, else 1 + round(9 * i / (filled - 1))
```

Leave `data-level` out on the empty steps. When `max` is 0, show only the text. There is always a text beside the steps, such as "3 of 5 done" or "140 kr over", since the steps are hidden from screen readers. The Jinja macro `progress_row` does all of this.

## Forms

- Put `novalidate` on a form that the server validates, so that its errors are shown and not the ones of the browser.
- When something is wrong, show the page again with status 422, the values that were sent, an error at each field and, when the form has several fields, an error summary first.
- The links in the error summary go to the `id` of the control. For radio buttons that is the first one.
- After saving, redirect to a page that shows a banner with `role="status"`.
- In a task of several pages, save each step on the server when it is sent. Then Back can be a link, and what was entered is still there.

## Accessibility

- `lang` on the html element, one `h1` for each page and headings in order
- A visible label for every field. `aria-describedby` points to its hint and error, and a field with an error has `aria-invalid="true"`
- A button with only an icon has text in `hm-visually-hidden` that names the item, as in "Delete Water the plants"
- `aria-current="page"` on the current link in the navigation
- After a colour is changed, check the contrast in both themes. 4.5:1 for text: each `on-` colour on its colour, negative and muted text on the page and on raised surfaces. 3:1 for control borders, focus marks, what is chosen and the hues against the page

## Make a theme

Set the variables on `:root` in the app's stylesheet. Colours take a value for each theme: `light-dark(light, dark)`.

| To change | Set | Where it shows |
| --- | --- | --- |
| The main action | `--hm-color-primary`, `--hm-color-primary-hover`, `--hm-color-primary-active`, `--hm-color-on-primary`, `--hm-color-on-primary-active` | The primary button, and nothing else |
| What is chosen | `--hm-color-brand`, `--hm-color-on-brand` | Chosen chips and segments, badges, the chosen month and the current step. Ticks and the current page follow it |
| Ticked checkboxes and radio buttons apart from what is chosen | `--hm-color-control`, `--hm-color-control-tint` | On a page without a hue. The tint is for selected table rows |
| The current page apart from what is chosen | `--hm-color-selected` | On a page without a hue. The disc on the line in the sidebar and the tab bar |
| Backgrounds | `--hm-color-bg`, `--hm-color-sidebar`, `--hm-color-surface`, `--hm-color-surface-raised`, `--hm-color-surface-hover` | Page, sidebar, then fields, menus and dialogs, then controls and rows under the pointer |
| Text | `--hm-color-text`, `--hm-color-text-muted`, `--hm-color-heading`, `--hm-color-link` | |
| Lines and focus | `--hm-color-border`, `--hm-color-control-border`, `--hm-color-focus` | |
| Disabled parts | `--hm-color-disabled`, `--hm-color-text-disabled`, `--hm-color-track` | |
| The colour of a tool | `--hm-hue-blue` with `-field`, `-on-field`, `-lower`, `-start` and `-end`, and the same for `clay`, `violet`, `teal`, `green` and `rose` | The hue is for dots, ticks and bars. The field is behind the heading, with its text in `-on-field`, and `-lower` is the lower half of the disc. Progress goes from start to end. `rose` is for pages without a hue |
| The disc | `--hm-color-disc`, `--hm-color-on-disc`, `--hm-color-on-disc-lower`, `--hm-color-disc-chart` | The upper half with its text, the text in the lower half, and the disc with a donut |
| The dark area | `--hm-color-earth`, `--hm-color-on-earth`, `--hm-color-earth-border` | The start page, and what is done. Dark in both themes |
| Charts | `--hm-chart-clay` and one for each other hue, and `--hm-chart-neutral` | Shades of the hues that can be told apart beside each other. They do not follow the hues |
| Tones | `--hm-color-positive`, `--hm-color-accent`, `--hm-color-info`, `--hm-color-violet`, `--hm-color-neutral` | The icon of status labels and banners |
| Typeface | `--hm-font-family`, `--hm-font-family-heading` | All text, and headings with the large figures |
| Larger or more compact controls | `--hm-control-height`, `--hm-control-height-small`, `--hm-chip-height`, `--hm-checkbox-size`, `--hm-icon-size`, `--hm-row-height`, `--hm-progress-height`, `--hm-tab-bar-height`, `--hm-disc-size`, `--hm-disc-size-small` | |
| Space between things | `--hm-space-1` to `--hm-space-16`, `--hm-page-gap` | `--hm-page-gap` is between the header and the sections of a page |
| Text sizes | `--hm-font-size-page-title`, `--hm-font-size-overview-title`, `--hm-font-size-section-title`, `--hm-font-size-card-title`, `--hm-font-size-stat`, `--hm-font-size-body`, `--hm-font-size-small`, `--hm-font-size-caption`, `--hm-font-size-tiny` | |

A new main colour also needs the backgrounds, text and lines, since the default ones are warm. This theme has it all, with the contrast checked in both themes. Start from it and change the hue:

```css
/* Dark red and compact. Every variable that a new hue needs is here. */
:root {
  /* Main colour */
  --hm-color-primary: light-dark(#7c1d2c, #a83244);
  --hm-color-primary-hover: light-dark(#671624, #b93d50);
  --hm-color-primary-active: light-dark(#4f0f1a, #8f2736);
  --hm-color-on-primary: #ffffff;
  --hm-color-on-primary-active: #ffffff;
  --hm-color-brand: light-dark(#7c1d2c, #f2a7b0);
  --hm-color-on-brand: light-dark(#ffffff, #1a1718);
  --hm-color-control-tint: light-dark(#f7dfe2, #49252b);

  /* Backgrounds, text and lines, which are warm and green by default */
  --hm-color-bg: light-dark(#f7f4f4, #1a1718);
  --hm-color-sidebar: light-dark(#f7f4f4, #1a1718);
  --hm-color-surface: light-dark(#fffdfd, #262122);
  --hm-color-surface-raised: light-dark(#efe8e8, #312a2c);
  --hm-color-surface-hover: light-dark(#f6eeef, #2d2628);
  --hm-color-text: light-dark(#2b2425, #f4eeee);
  --hm-color-text-muted: light-dark(#5f5557, #c4babb);
  --hm-color-heading: light-dark(#4a1119, #f6eeee);
  --hm-color-link: light-dark(#7c1d2c, #f2a7b0);
  --hm-color-border: light-dark(#dcd3d4, #433a3c);
  --hm-color-control-border: light-dark(#8a7d7f, #8d8082);
  --hm-color-focus: light-dark(#1f5fb4, #a7c9ef);
  --hm-color-disabled: light-dark(#e8e0e0, #352e30);
  --hm-color-text-disabled: light-dark(#7e7476, #948a8c);
  --hm-hue-rose-field: light-dark(#f0dcdf, #3f2a2e);
  --hm-color-earth: light-dark(#3a2529, #120f10);
  --hm-color-earth-border: #6b5358;
  --hm-color-track: light-dark(#ddd5d6, #493f42);

  /* Compact */
  --hm-control-height: 2.5rem;
  --hm-control-height-small: 2.25rem;
  --hm-chip-height: 2rem;
  --hm-row-height: 2.75rem;
  --hm-space-4: 0.75rem;
  --hm-space-6: 1rem;
  --hm-space-8: 1.5rem;
  --hm-page-gap: 1.25rem;
  --hm-progress-height: 1.25rem;
  --hm-font-size-page-title: 1.5rem;
  --hm-font-size-overview-title: 2rem;
  --hm-font-size-section-title: 1.25rem;
  --hm-font-size-card-title: 1.0625rem;
  --hm-font-size-stat: 1.5rem;
}
```

Large controls, for a tablet on the wall or for children, look like this:

```css
:root {
  --hm-font-size-body: 1.25rem;
  --hm-font-size-small: 1.125rem;
  --hm-font-size-caption: 1rem;
  --hm-font-size-tiny: 0.875rem;
  --hm-font-size-card-title: 1.5rem;

  --hm-control-height: 4rem;
  --hm-control-height-small: 3.5rem;
  --hm-chip-height: 3.25rem;
  --hm-checkbox-size: 2rem;
  --hm-icon-size: 1.75rem;
  --hm-row-height: 4.5rem;
  --hm-progress-height: 2.5rem;
  --hm-tab-bar-height: 4.5rem;
}
```

For an app that is used with both a mouse and fingers, put the larger sizes in `@media (pointer: coarse)`.

With a red main colour a button that deletes looks much like any other. Let the icon and the word say what it does.

Text on a changed colour has a variable of its own, such as `--hm-color-on-primary`. `--hm-color-negative` and `--hm-color-danger` mean errors, deletion and over a limit, so keep them red. A minus sign alone is not a reason for red. All variables and their defaults are at the top of `hemma-ui.css`.

## HTML added after load

Most behaviour works at once. Call `Hemma.init(element)` when the added HTML has a sortable table, row selection, a month picker, a chart or theme controls.

## Before you are done

1. Read only the largest text on each page. It should say how things are going.
2. Count the primary buttons and the discs. There is one of each, or none.
3. Go through the page with only the keyboard.
4. Look at it at 320, 700, 1000 and 1440 pixels, in the light and the dark theme.
5. Turn JavaScript off and try the forms.
6. Check that the console shows no errors, except the browser's note about a page with status 422, and that nothing is loaded from another server.
