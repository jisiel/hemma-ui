# Hemma UI {{version}}: guide for building pages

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

The theme script comes without `defer`, so a saved theme applies before the page is painted. Leave it out if the app keeps the theme on the server, see "Theme setting" in COMPONENTS.md. Add the version to the addresses, as in `hemma-ui.min.css?v={{version}}`, so that browsers fetch the new files after an update.

## Choose a component

| Need | Use |
| --- | --- |
| Frame and navigation of a page | App layout, with a sidebar and a tab bar |
| The one thing a page is about | Key figure with `hm-key-figure--hero`. The value is short and stays on one line |
| A few figures | Key figures in `hm-grid hm-grid--compact` |
| Rows to compare or sort | Table in `hm-table-wrap`. With more than three columns, show the same rows as a list below 600 px, see "Table" |
| Rows on a small screen, or links to pages | List |
| Facts about one thing | Description list |
| A setting that is on or off | Checkbox. There is no switch |
| Tick things off | Checkboxes, in an `hm-option-list` when there are many |
| Choose one of a few | Radio buttons, when the options have longer texts or none is chosen from the start |
| Choose one of several where some are taken | Radio buttons in an `hm-option-list`, the taken ones `disabled` |
| How far a task or a case has come | Step list |
| Groups side by side, such as states | `hm-grid hm-grid--board`, see "Board" in COMPONENTS.md |
| News and other short texts | Cards in an `hm-stack` |
| How a value changes over time, or amounts to compare | Chart, with lines or bars |
| How much of something is done or used | Progress row or progress card |
| Choose one of two to five short options | Segmented control. More options: select |
| Filter what is shown | Chips for one filter, or the filter bar for several filters |
| Feedback after saving, or a warning inside the page | Banner |
| A status in words | Status label |
| A count on a link or button | Badge |
| Who did or owns something | Avatar with initials, `<span class="hm-avatar" aria-hidden="true">KA</span>`, beside the name |
| Things with a picture | Cards that open a page, in an `hm-grid` |
| A rating or a small number | Segmented control, or a select. There are no stars and no stepper |
| Actions for one row | Menu. One action: a list item with a button |
| Let people choose the light or dark theme | Theme setting |
| Confirm a deletion | Dialog, one for the whole page |
| Confirm something else, such as an approval | The same dialog with `hm-button--primary` |
| A form with a row for each person or thing | `hm-form__row--items` in a `fieldset` for each row, see "Text field" |
| Nothing to show | Empty state |

Text: `hm-text` on paragraphs and plain lists takes away the margins of the browser, which `hm-stack` replaces. A `fieldset` always has `hm-field`. `hm-no-print` hides something on paper.

Layout: `hm-stack` puts space between blocks, with `--small` and `--large`. `hm-inline` places things in a row, with `hm-inline--between` to push them apart, `hm-grid` in columns, and `hm-form` keeps a form at a readable width, with `hm-form__row` for fields side by side. `hm-only-wide` and `hm-only-narrow` show something on one kind of screen, and `hm-js-only` only when script runs.

A tone gives a part its colour: `hm-tone-positive`, `-negative`, `-info`, `-accent`, `-violet` or `-neutral`. Never let the colour carry the meaning alone. Add a word or an icon.

Icons: `<svg class="hm-icon" aria-hidden="true"><use href="/static/vendor/hemma-ui/icons.svg#home"/></svg>`. The names are at the end of COMPONENTS.md.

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
- After a colour is changed, check the contrast in both themes. 4.5:1 for text: each `on-` colour on its colour, each tone on its tint, and muted text on the page and on raised surfaces. 3:1 for control borders, focus marks, chosen segments and progress bars against what is behind them

## Make a theme

Set the variables on `:root` in the app's stylesheet. Colours take a value for each theme: `light-dark(light, dark)`.

{{theme-table}}

A new main colour also needs the backgrounds, text and lines, since the default ones are warm and slightly green. This theme has it all, with the contrast checked in both themes. Start from it and change the hue:

```css
{{theme-compact}}
```

Large controls, for a tablet on the wall or for children, look like this:

```css
{{theme-large}}
```

For an app that is used with both a mouse and fingers, put the larger sizes in `@media (pointer: coarse)`.

With a red main colour a button that deletes looks like any other. Let the icon and the word say what it does.

Text on a changed colour has a variable of its own, such as `--hm-color-on-primary`. `--hm-color-negative` and `--hm-color-danger` mean errors and deletion, so keep them red. All variables and their defaults are at the top of `hemma-ui.css`.

## HTML added after load

Most behaviour works at once. Call `Hemma.init(element)` when the added HTML has a sortable table, row selection, a month picker, a chart or theme controls.

## Before you are done

1. Go through the page with only the keyboard.
2. Look at it at 320, 700, 1000 and 1440 pixels, in the light and the dark theme.
3. Turn JavaScript off and try the forms.
4. Check that the console shows no errors, except the browser's note about a page with status 422, and that nothing is loaded from another server.
