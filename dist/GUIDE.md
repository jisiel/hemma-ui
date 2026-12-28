# Hemma UI 4.1.2: guide for building pages

For people and coding agents who build an app with Hemma UI. It is copied into the app together with Hemma UI, so it always describes the version in use. The HTML of every component is in [COMPONENTS.md](COMPONENTS.md). Search there for the component instead of reading it all.

## Rules

1. Write the HTML with the app's own templates, in any framework. There is no build step. In Flask and Django there are Jinja macros for the most common components.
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
  <link rel="preload" href="/static/vendor/hemma-ui/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/static/vendor/hemma-ui/fonts/familjen-grotesk-latin.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/static/vendor/hemma-ui/hemma-ui.min.css">
  <link rel="stylesheet" href="/static/app.css">
  <script src="/static/vendor/hemma-ui/hemma-ui-theme.min.js"></script>
  <script src="/static/vendor/hemma-ui/hemma-ui.min.js" defer blocking="render"></script>
</head>
<body class="hm-body hm-hue-blue">
  <!-- "App layout" in COMPONENTS.md: sidebar, top app bar, content and tab bar -->
</body>
</html>
```

The hue is the colour of the tool that the page belongs to. The start page and shared pages such as settings have none.

The theme script comes without `defer`, so a saved theme and the parts that need script are in place before the page is painted. Keep it also when the app saves the theme on the server, see "Theme setting" in COMPONENTS.md.

Nothing should move when someone goes from page to page. The two fonts are preloaded, `blocking="render"` lets the script place everything before the first paint, and browsers that can keep the old page until the new one is ready. Let the server allow the files in this folder to be cached, for example for a year, and add the start of the checksum in `manifest.json` to the addresses, as in `hemma-ui.min.css?v=1a2b3c4d5e6f`, so that browsers fetch a file as soon as its content is another. The version works too, as long as the files never change without a new one. Do not add it to the two fonts, since the stylesheet asks for them without it.

## In any framework

Hemma UI needs the same things from every framework, whatever its language. Look up how yours does each of them. An app that only shows pages needs the first three.

1. **Static files.** Serve this folder from the app itself, cached as above. The version is in `manifest.json`.
2. **One layout.** Put the page above and the frame from "App layout" in one base template that every page fills in. Each page gives it a title, its content, its hue and which row in the menu is the current one.
3. **Partials for what is repeated.** Begin with the icon, the button and the field with its label, hint and error. They write the HTML from COMPONENTS.md and have no CSS of their own. Escape every value that comes from people or data.
4. **Form protection.** Put the hidden field of the framework in every form with `method="post"`, also in dialogs.
5. **Errors in forms.** Show the page again with status 422, what was entered and a text at each field, see "Forms".
6. **A message after saving.** Redirect, and show the message once as a banner on the next page, right after the page header.
7. **Error pages.** Show a page that does not exist, and a form that has expired, as an empty state in the same layout with a link to the start page.
8. **Headers.** This content security policy is enough: `default-src 'self'; object-src 'none'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'`.

For Flask and Django there are ready files for all of this in the zip file of Hemma UI.

Long names, long words, other scripts and larger text are handled by the components. Do not shorten texts in the app or write rules for them. What people have written can be in a script that runs from right to left, and then it moves the numbers beside it. Put it in a `<bdi>` when it shares a line with something else, such as `<bdi>{name}</bdi> · 118 m²`, and give a longer text of its own `dir="auto"`.

## Three layers

Every app in the home is built from the same three layers, and only the last two are chosen.

- **Components** are the same everywhere: buttons, menus, fields, lists and charts.
- **The kind of page** follows from what the page is for, see below. It is not a theme or a setting.
- **The colour** is one hue for each tool, in its summary, its mark and its ticks. The frame, the buttons and the selected row in the menu have the same colours in every tool. People choose only light or dark. A theme changes colours and sizes, never where things are.

## Two kinds of page

Can you say in one number, or in one or two words, how things are going? Then the page is an **overview**. Otherwise it is a **working page**. When in doubt, choose a working page.

| | Overview | Working page |
| --- | --- | --- |
| For | Seeing how things are going | Getting something done |
| Such as | The start page, spending this month, the weather today, homework today | Uploading a file, sorting purchases, a form, a long list, settings |
| After the page header | An `hm-summary` with the answer, and a disc with the most important fact | The work itself |
| Main action | Beside the heading, in `hm-page-header__actions` | The same place, or last in the form |

- Every page starts with the same `hm-page-header`: the heading and the main action. Nothing else goes above it, so they are in the same place on all pages.
- At most one summary on a page, always with a fact in the disc: at most five characters, and three words below.
- The start page of a home with several apps has a summary without a hue and a tool list that has every tool with one fact. In a single app the first page is an ordinary overview, and the menu is enough. A single app has one hue on all its pages, also when it has many sections. The button in the summary leads to the one thing that is most in turn.
- A page under another page has a link back above its heading.

See "Page header", "Summary" and "Tool list" in COMPONENTS.md.

## Several apps in one home

A start page often leads to several apps. They feel like one home when the frame stays the same:

- The sidebar has the same rows on every page: Home, the apps, then settings. An app with several pages has the others in an `hm-nav__sub` below it, as text without icons, always in sight. Collapsed, the sidebar has only the first level.
- Each app keeps its one hue on all its pages.
- The tab bar has Home and the apps used most, at most five in all, and is the same on every page. What does not fit there, such as settings, is reached from the top app bar, see "App layout".
- The pages of the open app are also in an `hm-segmented-control--pages`, first in `main`. It is shown only without a sidebar or when the sidebar is collapsed. A page with a link back has none. It has all the pages of the app, also the first one, which `hm-nav__sub` leaves out since the row of the app leads there.

When one thing has several pages of its own, such as a journey with an itinerary, a budget and a diary, list them in an `hm-tool-list` on its page, each with one fact. Each of those pages has a link back.

One app with many sections works the same way. Its sections take the place of the apps: each has a row with an icon, at most seven rows in all, and sections that belong together are pages below one of them. The first row is the overview, the tab bar has the four or five sections used most, and the rest is in the top app bar.

## How a page looks

A page should feel calm, warm, modern and safe. The components already do, so most of it is to add little of your own. In the parts that the app makes itself, leave out large gradients, glass effects, decorative shadows, floating action buttons and animation without a purpose.

These rules are what makes apps with Hemma UI look and feel the same. Use what is here before making something of your own: the components in COMPONENTS.md, and the icons in `icons.svg` as they are, without drawings or shapes in CSS.

1. **Open with the answer.** An overview says what people came for, large and in a few words: "2 595 kr left", "1 chore is overdue". Four words are enough, and a sentence goes in `hm-summary__more`. Not a description of the page.
2. **Details on demand.** Hide what few need in a `details` element: how an amount was calculated, what a row counts towards. One level only, never one inside another.
3. **One surface for what belongs together.** A list, a table, a chart and a form in a card each lie on one surface, with lines between rows. No surface inside another one, and no card around a list or a table.
4. **One primary button in each view**, for the main action, in its place on the kind of page. An open dialog is a view of its own. Everything else is secondary or tertiary. A page without a main action has none.
5. **Hues say where, tones say how.** Each tool has one hue in the whole app, on its summary, its mark, its dot and its progress indicators. Tones are for status labels and banners. Red is only for errors, deletion and what is over a limit.
6. **Never colour alone.** The same fact is always in text.
7. **What is done stays where it is.** It is ticked in its place, and keeps that place when the page is opened again. Nothing moves away from the one who pressed it.
8. **The same on a phone.** The same order, actions and ways to open details. Only the number of columns changes.

## Choose a component

| Need | Use |
| --- | --- |
| Frame and navigation of a page | App layout, with a sidebar that can be collapsed and a tab bar |
| The start page of a home with several tools | Page header, summary and the tool list |
| The answer of an overview | Summary. The number that matters most goes in the disc |
| How an amount was worked out | `hm-disclosure` with `hm-description-list--calculation`, see "Key figure" |
| A few figures | Key figures in `hm-key-figures` |
| Rows to compare or sort | Table in `hm-table-wrap`. With more than three columns, show the same rows as a list below 600 px, see "Table" |
| Rows on a small screen, or links to pages | List |
| What has happened, day by day | List with the history row, and chips that filter it |
| Facts about one thing | Description list |
| A setting that is on or off | Checkbox in a form that is saved. Switch when it applies at once, in a form with `data-hm-submit-on-change` |
| Tick things off | Checkboxes with `hm-choice--task` in an `hm-list`. With `data-hm-submit-on-change` on the form each tick is saved at once, otherwise it has a Save button. See "Checkbox" |
| Go from month to month, week to week or day to day | Month picker |
| Choose one of a few | Radio buttons, when the options have longer texts or none is chosen from the start |
| Choose one of several where some are taken | Radio buttons in an `hm-option-list`, the taken ones `disabled` |
| Choose several short ones where some are taken, such as seats | Checkboxes as chips in `hm-chips hm-chips--wrap`, the taken ones `disabled` |
| How far a task or a case has come | Step list |
| Groups side by side, such as states | `hm-grid hm-grid--board`, see Board |
| News and other short texts | List, with items that expand |
| How a value changes over time, or amounts to compare | Chart, with lines or bars |
| How much of something is done or used | Progress indicator. It is the only way to show progress and limits |
| Choose one of two to five short options | Segmented control. More options: select |
| Filter what is shown | Chips for one filter, or the filter bar for several filters |
| Feedback after saving, or a warning inside the page | Banner. A warning about the whole page comes right after the page header, before the summary, with `hm-tone-accent`. Red is for what went wrong |
| A status in words | Status label |
| Whether something is done | `hm-status-mark` with its word: filled with a tick, a half-filled circle when it is started, an empty ring, or red when it is late. A row that is done keeps its place and has `hm-list-item--done` or `hm-table__row--done`. See "Status label" and "List" |
| A count on a link or button | Badge |
| Who did or owns something | Avatar with initials, `<span class="hm-avatar" aria-hidden="true">KA</span>`, beside the name. One character is enough in Chinese, Japanese and Korean, and for an emoji |
| Things with a picture | Cards that open a page, in an `hm-grid` |
| A rating or a small number | Segmented control, or a select. There are no stars and no stepper |
| Actions for one row | One action: a list item with a button. Two or more: a menu, since buttons side by side leave no room for the text on a phone |
| Let people choose the light or dark theme | Theme setting on a page with settings, and theme toggle where there is only room for an icon |
| Confirm a deletion | Dialog, one for the whole page |
| Confirm something else, such as an approval | The same dialog with `hm-button--primary` |
| A form with a row for each person or thing | `hm-form__row--items` in a `fieldset` for each row, see "Text field" |
| More about the thing beside it | `hm-disclosure`, see "Key figure" |
| Nothing to show | Empty state |

Text: `hm-text` on paragraphs and plain lists takes away the margins of the browser, which `hm-stack` replaces. A `fieldset` always has `hm-field`. `hm-no-print` hides something on paper.

Layout: `hm-stack` puts space between blocks, with `--small` and `--large`. `hm-inline` places things in a row, with `hm-inline--between` to push them apart, `hm-grid` in columns, and `hm-form` puts space between fields, with `hm-form__row` for fields side by side. A form is as wide as the page, so give it rows. `hm-only-wide` and `hm-only-narrow` show something on one kind of screen, and `hm-js-only` only when script runs.

Space between the header and the sections of a page comes from `hm-main hm-stack`. Each section is an `hm-stack` with an `hm-section-title`.

A tone, on status labels and banners, says what something means: `hm-tone-positive`, `-negative`, `-info`, `-accent`, `-violet` or `-neutral`. A hue says which tool something belongs to: `hm-hue-clay`, `-violet`, `-blue`, `-teal` or `-green`. On the `body` it colours the summary, ticks and progress indicators. A dot, or a row about another tool, has its own. Icons belong in navigation, buttons, status labels and banners, not as decoration in rows.

Icons: `<svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg>`. The names are at the end of COMPONENTS.md.

## Progress

`<progress class="hm-progress" value="3" max="5" aria-hidden="true"></progress>` with a text beside it that says the same, such as "3 of 5 done" or "140 kr over". Over the limit the bar is full and has `hm-progress--over`. When `max` is 0, show only the text. The Jinja macro `progress_row` does all of this.

## Forms

- An error is always shown in one way: a red text with an icon at the field, that says how to correct it. Never in the browser's bubble, a banner or an `alert`.
- The server checks everything. Add the rules of HTML too, such as `required` and `pattern`, so that the answer comes before the form is sent. The script shows it in the same way, with the text from `data-hm-error`, see "Text field". Write that text in the language of the app, for every control with a rule. Do not use `novalidate`.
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
| What is chosen | `--hm-color-brand`, `--hm-color-on-brand` | Chosen chips, badges, the chosen month and the current step. Ticks follow it |
| Ticked checkboxes and radio buttons apart from what is chosen | `--hm-color-control`, `--hm-color-control-tint` | On a page without a hue. The tint is for selected table rows |
| The selected row in the menus | `--hm-color-selected`, `--hm-color-on-selected` | The current page in the sidebar and the tab bar. The same in every tool |
| Backgrounds | `--hm-color-bg`, `--hm-color-sidebar`, `--hm-color-surface`, `--hm-color-surface-raised`, `--hm-color-surface-hover` | Page, sidebar, then fields, menus and dialogs, then controls and rows under the pointer |
| Text | `--hm-color-text`, `--hm-color-text-muted`, `--hm-color-heading`, `--hm-color-link` | |
| Lines and focus | `--hm-color-border`, `--hm-color-control-border`, `--hm-color-focus` | |
| Disabled parts | `--hm-color-disabled`, `--hm-color-text-disabled`, `--hm-color-track` | |
| The colour of a tool | `--hm-hue-blue` with `-field`, `-ground`, and `-lower`, and the same for `clay`, `violet`, `teal`, `green` and `rose` | The hue is for dots, ticks and bars. In a summary and a tool mark the field is above the line and the ground below it, and `-lower` is the lower half of the disc. `rose` is for pages without a hue |
| The disc | `--hm-color-disc`, `--hm-color-on-disc`, `--hm-color-on-disc-lower` | The upper half with its text, and the text in the lower half |
| Charts | `--hm-chart-clay` and one for each other hue, and `--hm-chart-neutral` | Shades of the hues that can be told apart beside each other. They do not follow the hues. Change all of them or none, so that no two are alike |
| Tones | `--hm-color-positive`, `--hm-color-accent`, `--hm-color-info`, `--hm-color-violet`, `--hm-color-neutral` | The icon of status labels and banners |
| Typeface | `--hm-font-family`, `--hm-font-family-heading` | All text, and headings with the large figures |
| Corners | `--hm-radius-control`, `--hm-radius-card`, `--hm-radius-small`, `--hm-radius-round` | Fields, buttons and menus, then cards, lists and tables, then ticks, then chips and badges |
| Larger or more compact controls | `--hm-control-height`, `--hm-control-height-small`, `--hm-chip-height`, `--hm-checkbox-size`, `--hm-icon-size`, `--hm-row-height`, `--hm-progress-height`, `--hm-tab-bar-height`, `--hm-disc-size`, `--hm-disc-size-small` | |
| Space between things | `--hm-space-1` to `--hm-space-16`, `--hm-page-gap` | `--hm-page-gap` is between the header and the sections of a page |
| Text sizes | `--hm-font-size-page-title`, `--hm-font-size-summary`, `--hm-font-size-section-title`, `--hm-font-size-card-title`, `--hm-font-size-stat`, `--hm-font-size-body`, `--hm-font-size-small`, `--hm-font-size-caption`, `--hm-font-size-tiny` | |

A new main colour also needs the backgrounds, text and lines, since the default ones are warm. This theme has it all, with the contrast checked in both themes. Start from it and change the hue:

```css
/* Dark red and compact. Every variable that a new main colour needs is here. */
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
  --hm-color-sidebar: light-dark(#efe8e8, #221d1e);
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
  --hm-hue-rose-ground: light-dark(#e2c1c6, #33292a);
  --hm-hue-rose-lower: #7c1d2c;
  --hm-color-selected: light-dark(#f0d3d7, #5a2c34);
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
  --hm-progress-height: 0.5rem;
  --hm-font-size-page-title: 1.5rem;
  --hm-font-size-summary: 1.75rem;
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
  --hm-progress-height: 1rem;
  --hm-tab-bar-height: 4.5rem;
}
```

For an app that is used with both a mouse and fingers, put the larger sizes in `@media (pointer: coarse)`.

A theme that may have no other colours at all, such as one for night vision, also needs the disc, the charts, the tones and the hues from the table, and `--hm-color-negative`, `--hm-color-danger`, `--hm-color-danger-hover`, `--hm-color-on-danger` and `--hm-color-backdrop`.

With a red main colour a button that deletes looks much like any other. Let the icon and the word say what it does.

Text on a changed colour has a variable of its own, such as `--hm-color-on-primary`. `--hm-color-negative` and `--hm-color-danger` mean errors, deletion and over a limit, so keep them red. A minus sign alone is not a reason for red. All variables and their defaults are at the top of `hemma-ui.css`.

## HTML added after load

Most behaviour works at once. Call `Hemma.init(element)` when the added HTML has a sortable table, row selection, a month picker, a chart or theme controls.

## Before you are done

1. Read only the largest text on each page. It should say how things are going.
2. Go back and forth between two pages. The menu, the heading and the main action should stand still.
3. Count the primary buttons and the summaries. There is one of each, or none.
4. Go through the page with only the keyboard.
5. Look at it at 320, 700, 1000 and 1440 pixels, in the light and the dark theme.
6. Turn JavaScript off and try the forms.
7. Check that the console shows no errors, except the browser's notes about a page with status 422 and about a view transition that was skipped, and that nothing is loaded from another server.
