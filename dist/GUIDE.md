# Hemma UI 2.1.0: guide for building pages

For people and coding agents who build an app with this library. It is copied into the app together with the library, so it always describes the version in use. The HTML of every component is in [COMPONENTS.md](COMPONENTS.md). Search there for the component instead of reading it all.

## Rules

1. Write the HTML with the app's own templates. There is no framework and no build step.
2. Copy the structure and classes from COMPONENTS.md. Do not invent `hm-` classes or `data-hm-` attributes.
3. Never edit the files in this folder. The next update replaces them. Put changes in the app's own stylesheet.
4. Change the look with CSS variables, not by overriding `hm-` classes.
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
  <title>Overview – Hemma</title>
  <link rel="stylesheet" href="/static/vendor/hemma-ui/hemma-ui.min.css">
  <link rel="stylesheet" href="/static/app.css">
  <script src="/static/vendor/hemma-ui/hemma-ui-theme.min.js"></script>
  <script src="/static/vendor/hemma-ui/hemma-ui.min.js" defer></script>
</head>
<body class="hm-body">
  <!-- "App layout" in COMPONENTS.md: sidebar, top app bar, content and tab bar -->
</body>
</html>
```

The theme script comes without `defer`, so a saved theme applies before the page is painted. Add the version to the addresses, as in `hemma-ui.min.css?v=2.1.0`, so that browsers fetch the new files after an update.

## Choose a component

| Need | Use |
| --- | --- |
| Frame and navigation of a page | App layout, with a sidebar and a tab bar |
| The one thing a page is about | Key figure with `hm-key-figure--hero`. The value is short and stays on one line |
| A few figures | Key figures in `hm-grid hm-grid--compact` |
| Rows to compare or sort | Table in `hm-table-wrap` |
| Rows on a small screen, or links to pages | List |
| Facts about one thing | Description list |
| Tick things off | Checkboxes, in an `hm-option-list` when there are many |
| Choose one of a few | Radio buttons, when the options have longer texts or none is chosen from the start |
| How much of something is done or used | Progress row or progress card |
| Choose one of two to five short options | Segmented control. More options: select |
| Filter what is shown | Chips for one filter, or the filter bar for several filters |
| Feedback after saving, or a warning inside the page | Banner |
| A status in words | Status label |
| A count on a link or button | Badge |
| Actions for one row | Menu. One action: a list item with a button |
| Let people choose the light or dark theme | Theme setting |
| Confirm a deletion | Dialog, one for the whole page |
| Nothing to show | Empty state |

Layout: `hm-stack` puts space between blocks, with `--small` and `--large`. `hm-inline` places things in a row, `hm-grid` in columns, and `hm-form` keeps a form at a readable width, with `hm-form__row` for fields side by side. `hm-only-wide` and `hm-only-narrow` show something on one kind of screen, and `hm-js-only` only when script runs.

A tone gives a part its colour: `hm-tone-positive`, `-negative`, `-info`, `-accent`, `-violet` or `-neutral`. Never let the colour carry the meaning alone. Add a word or an icon.

Icons: `<svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg>`. The names are at the end of COMPONENTS.md.

## Forms

- Put `novalidate` on a form that the server validates, so that its errors are shown and not the ones of the browser.
- When something is wrong, show the page again with status 422, the values that were sent, an error at each field and, when the form has several fields, an error summary first.
- The links in the error summary go to the `id` of the control. For radio buttons that is the first one.
- After saving, redirect to a page that shows a banner with `role="status"`.

## Accessibility

- `lang` on the html element, one `h1` for each page and headings in order
- A visible label for every field. `aria-describedby` points to its hint and error, and a field with an error has `aria-invalid="true"`
- A button with only an icon has text in `hm-visually-hidden` that names the item, as in "Delete Water the plants"
- `aria-current="page"` on the current link in the navigation
- Text contrast of at least 4.5:1, and 3:1 for borders and focus marks, after a colour is changed

## Make a theme

Set the variables on `:root` in the app's stylesheet. Colours take a value for each theme: `light-dark(light, dark)`.

| To change | Set | Where it shows |
| --- | --- | --- |
| Main buttons and the current page in the sidebar | `--hm-color-primary`, `--hm-color-primary-hover`, `--hm-color-primary-active`, `--hm-color-on-primary`, `--hm-color-on-primary-active` | Also the chosen month and the current step |
| The current page in the bottom navigation | `--hm-color-accent`, `--hm-color-accent-tint` | Also ticked rows in option lists and the accent tone. They do not follow the primary colour |
| Chosen chips and segments | `--hm-color-brand`, `--hm-color-on-brand` | Also finished steps |
| Ticked checkboxes and radio buttons | `--hm-color-positive`, `--hm-color-positive-tint`, `--hm-color-positive-solid` | Also text buttons, progress bars, the main figure and the positive tone |
| Backgrounds | `--hm-color-bg`, `--hm-color-sidebar`, `--hm-color-surface`, `--hm-color-surface-raised`, `--hm-color-surface-hover` | Page, sidebar, cards, table headings and rows under the pointer |
| Text | `--hm-color-text`, `--hm-color-text-muted`, `--hm-color-heading`, `--hm-color-link` | |
| Lines and focus | `--hm-color-border`, `--hm-color-control-border`, `--hm-color-focus` | |
| Charts | `--hm-chart-positive` and one for each other tone | They do not follow the tones |
| Shape | `--hm-radius-control`, `--hm-radius-card`, `--hm-radius-tag` | |
| Larger controls | `--hm-control-height`, `--hm-control-height-small`, `--hm-chip-height`, `--hm-checkbox-size`, `--hm-icon-size`, `--hm-tile-size`, `--hm-row-height`, `--hm-tab-bar-height` | |
| Text sizes | `--hm-font-size-body`, `--hm-font-size-small`, `--hm-font-size-caption`, `--hm-font-size-tiny`, `--hm-font-size-card-title` | |

Text on a changed colour has a variable of its own, such as `--hm-color-on-primary`. `--hm-color-negative` and `--hm-color-danger` mean errors and deletion, so keep them red. All variables and their defaults are at the top of `hemma-ui.css`.

## HTML added after load

Most behaviour works at once. Call `Hemma.init(element)` when the added HTML has a sortable table, row selection, a month picker, a chart or theme controls.

## Before you are done

1. Go through the page with only the keyboard.
2. Look at it at 320 and 1440 pixels, in the light and the dark theme.
3. Turn JavaScript off and try the forms.
4. Check that the console shows no errors and that nothing is loaded from another server.
