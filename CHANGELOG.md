# Changelog

Versions follow [Semantic Versioning](https://semver.org/).

## 4.1.2 – Unreleased

- `GUIDE.md`: how a page should feel, and what to leave out in the parts that an app makes itself
- Radio buttons in a long list with a search field: the rows keep their width when the search leaves so few that the scrollbar goes away
- Banner: on a phone the button is beside a short title whenever both fit on one line, and below a title that needs the room

## 4.1.1 – 2026-12-28

- Filter bar: a search with only a button has the button beside it on phones and tablets too, instead of below at full width
- `COMPONENTS.md`: the board has a page of its own, with what the server does
- `COMPONENTS.md`: the links in the examples have addresses as in an app, instead of `#`, and more pages say what the server does. The filter bar is shown with the list that it filters
- `COMPONENTS.md`: the error summary is shown with the field that it leads to, and `hm-dot--hollow` is described

## 4.1.0 – 2026-12-28

- Segmented control with the pages of an app: five pages have room on a phone 390 px wide. On a smaller one the row scrolls, with the open page in sight
- Month picker: the macro takes months from several years, with buttons between the years, and can take the address of each month instead of an endpoint
- Banner: with a text under the title, the button goes below on a phone, also when it is short
- Progress indicator: `hm-progress-row--link` lets a whole row open a page, and the macro `progress_row` takes `href`
- Chart: a name that is a link in the table is a link in the legend too
- Flask and Django: `hemma_asset` follows the content of the file instead of the version, so a browser never keeps an old file. To get it, replace `hemma_ui.py` or `hemma_ui_django.py`
- Chart: labels at the edges of a narrow bar chart keep a distance from the ones beside them, also in fonts wider than Inter

## 4.0.1 – 2026-12-28

- The text of a chart follows a larger text size in the browser
- A banner puts its button below the text on a phone when there is no room beside it, and a heading in it has the size of the text
- Long words in the collapsed sidebar, in progress rows and in a summary with very large text are divided with a hyphen, in browsers that know the language
- The amount in a progress row without a bar is in line with the others
- The buttons in a page header are not printed, and a chart or a row is not split between two papers
- New icons: `train`, `plane`, `ship` and `printer`
- Flask: a text for a file that is too large. `hemma_texts.html` in an app needs the two new rows to say it in another language

## 4.0.0 – 2026-12-28

A look of its own, with warm paper, soft colours and a horizon with a disc. The frame is the same on every page and in every tool, and each tool has one colour in its content. An app has to change the HTML below.

### What to change in an app

| Before | Now |
| --- | --- |
| A tone on `hm-progress` | A hue, and `hm-progress--over` for more than the limit, see "Progress indicator" |
| `hm-progress-row` with an icon, `hm-progress-row__meter` and a status label | A label, the bar and `hm-progress-row__value`, with a hue instead of a tone |
| `hm-progress-card` | `hm-progress-row` |
| `hm-icon-tile` | Remove it, or use `hm-dot` with the hue of the area |
| `hm-key-figure--hero` in a card | `hm-summary` with an `hm-disc`, see "Summary" |
| A hue only on small parts | `hm-hue-…` on the `body`, for the whole page |
| `hm-card hm-key-figure` in `hm-grid--compact`, with `hm-key-figure__body` | `hm-key-figure` in `hm-key-figures`, without a card |
| `hm-card` around tables, charts, lists and empty states | Remove it. They have a surface of their own |
| `hm-button--floating` | The main action has the same place at every width, see "Page header" |
| `data-hm-tone` in the table of a chart | `data-hm-hue`, with `blue`, `clay`, `green`, `violet` or `teal`, or nothing for grey |
| `hm-tone-…` to tell things apart | `hm-hue-…` on the part itself. Tones are for status labels and banners |
| `hm-stack hm-stack--large` inside `hm-main` | `hm-main hm-stack`, which has the space between sections |
| `novalidate` on a form | Remove it, and add `data-hm-error` to controls with a rule such as `required` |
| `--hm-tile-size`, `--hm-color-…-solid` and `--hm-chart-` with the name of a tone | `--hm-hue-…` and `--hm-chart-` with the name of a hue |
| `--hm-radius-tag`, `--hm-radius-pill`, `--hm-color-selected-tint`, `--hm-font-size-figure`, and the shadows and tints | Removed. Corners have `--hm-radius-small`, `-control`, `-card` and `-round`, and what lies above the page has `--hm-shadow-overlay` |
| Jinja: a last item in `tab_bar` for the other pages | The start page links to every tool |
| Jinja: `tile`, `key_figure`, `hero`, `progress_card`, `percent` | `dot`, `key_figures`, `summary`, `progress_row` |
| Jinja: `progress(label, value, max)` and `progress_row(label, icon_name, …)` | `progress(value, max)` and `progress_row(label, value, max, text, detail, hue)` |

### New

- `hm-summary`, the answer of an overview, with an `hm-disc` that holds the most important fact or a donut chart with `data-hm-disc`. The guide says when to use it
- `hm-tool-mark`, the mark of a tool with its icon and hue, and `hm-nav__sub` for the other pages of an app in the sidebar. `hm-segmented-control--pages` has them at the top of the page when the sidebar is collapsed or not there
- `hm-tool-list` for the start page, with one fact for each tool
- `hm-switch` for a setting that applies at once
- A sixth hue, rose, for the start page and shared pages
- A button in the sidebar collapses it to a narrow strip with the first level and the names below the icons, see "Sidebar"
- `hm-status-mark`, `hm-list-item--done` and `hm-table__row--done` show what is done, started, left and late in the same way everywhere. Started is a half-filled circle, the new icon `circle-half`
- A history row in the list, with a time, a dot and an explanation
- `hm-disclosure`, `hm-description-list--calculation` and `hm-choice--task`
- What the browser finds wrong in a form is shown as text at the field and no longer in the browser's bubble. `data-hm-error` has the text, see "Text field". A file field can check type and size
- `hm-disc--share`, a ring for a fact that is a share of a whole, such as how much of a budget is used. `summary` in Jinja has `share` for it
- `hm-main--small` for a page with one small form, such as sign-in. A shell without a sidebar no longer squeezes the content into the column of the sidebar
- `hm-chips--wrap` for choices that must all be in sight, and `data-hm-submit-on-change` for a form where switches, tasks and other choices are saved at once. The page stands where it was left
- `hm-theme-toggle`, a button that changes between light and dark where the theme setting has no room, in Jinja `theme_toggle`
- Icons for the weather: `cloud`, `cloud-sun`, `cloud-rain`, `cloud-snow`, `cloud-lightning`, `cloud-fog`, `snowflake`, `thermometer` and `wind`
- `hm-choice__more` for what belongs to a task, and the month picker for a week or a day, in Jinja `step_picker`

### Changed

- `hm-form` is as wide as the page, so that it lines up with what is above and below it. The steps of `hm-step-list` are joined by a line
- Going from page to page no longer moves the menu or repaints the text. The guide has a new head with two preloaded fonts, and browsers that can keep the old page until the new one is ready
- The selected row in the sidebar and the tab bar has the same colour in every tool. A segmented control raises the chosen segment
- Something that is done keeps its place, with a tick, a line through it and another background
- Buttons, chips and small controls are all 48 pixels high
- `hm-main` leaves room at the bottom only when the page has a tab bar
- Progress is a plain bar, has the colour of its tool, and is red when something is over a limit
- Headings and large figures are set in Familjen Grotesk, which is included
- What is chosen has the hue of the page, or is dark on a page without one, instead of green and yellow. Badges are dark
- `--hm-color-control` and `--hm-color-selected` follow `--hm-color-brand` until an app sets them
- Error summaries have an icon, status labels have no tint, and the actions of a page stay beside a title that fits on one line
- A chart with one series has the main colour on a page without a hue, and the values on the axis have a real minus sign
- The figure in a disc is smaller and keeps its distance from the line and the edge
- The icon and the word stay on one line in a theme setting on wide screens
- Long words, large amounts, hundreds of rows and other scripts stay inside every component. Status labels wrap outside tables, charts shorten labels and amounts that do not fit, and the fact in a disc gets smaller
- The breakpoints are in `em`, so larger text in the browser gets the layouts for small screens, and text of twice the size fits on a phone, also on the narrowest
- `hm-image` keeps its own size in a stack instead of filling the width
- A tap on a phone shows a calm shade of the text colour instead of the blue of the browser
- Very large text keeps the names in the tab bar whole and the arrow of a row beside its text. The link back is not printed, and an avatar keeps wide characters inside
- Only the name of a finished task is crossed out, not the text below it
- A step list shows all its names from 700 pixels instead of 600, and long names go on to another row instead of breaking
- A button that prints the page is not on the paper
- A long text in a table goes on several lines before it pushes the other columns out of sight

### Flask, Django and the files

- A guide and helpers for Django, with the same Jinja macros and base template as Flask. The documentation no longer assumes a framework, and "In any framework" in the guide lists what Hemma UI needs from one
- The texts that the Jinja macros write by themselves are in `templates/hemma_texts.html`, which belongs to the app, so that they can be in any language. Copy the file when you update. The month picker takes the names of the months from it
- Jinja: every error in Flask and Django has its own text, also when something goes wrong on the server
- The zip file of a release has all that an app needs: `hemma-ui/` for `static/vendor/`, `flask/` and `django/` with the files for those frameworks, and the licence, which is also in `dist/`

### Documentation

- The guide says how a page should look
- The catalogue has an overview with a picture of every component, a page on getting started and categories that fold in the menu. The example app is outside the menu

## 3.0.0 – 2026-12-27

Components decide more by themselves, so that they look the same everywhere. Some variants are gone, and an app that uses them has to change.

- Remove `hm-icon-tile--round`, `hm-icon-tile--large` and `hm-button--round`. The part that the tile or button sits in now gives it its shape and size
- Remove `hm-segmented-control--block`. A segmented control fills the width in an `hm-field`
- Remove `hm-button--block`, `hm-choice--boxed`, `hm-status-label--dot` and `hm-description-list--small`
- The theme setting is one component with `hm-theme-setting`, always with the same three choices and icons
- Jinja: `theme_setting(current)` for an app that keeps the theme on the server, and a `file_upload` macro. The label of `theme_setting` is now the third argument
- Buttons and links in a card that opens a page can be pressed, and `hm-grid--board` places groups side by side
- Paper is always light, ticks and bars are printed, and `data-hm-print` prints the page
- A long option list with a search field scrolls by itself
- Jinja: `sort_heading` takes the order as one value such as `"due-desc"`, `confirm_dialog` has `dismiss` and `icon_name`, and `select` takes plain texts, `optional` and `attrs`
- A bar chart with up to eight bars shows every label, on more than one line when they do not fit beside each other
- A status label below the title in a list item keeps its own width
- A long app name breaks into two lines beside the logo
- `--hm-color-control` and `--hm-color-selected`, each with a tint, colour controls and what is chosen apart from the positive and accent tones. They look as before until an app sets them
- The actions for selected rows stay in sight while something is selected
- New examples: selection on a small screen, and a file upload with an error
- The text in a list item takes the free space wherever it stands, and a row that is too narrow wraps
- Four key figures in a compact grid fit at every width, and so does an open month picker without script
- The month picker can list the newest year first
- A complete compact theme in the guide to start from, with its contrast checked in both themes
- `hm-option__hint` and `hm-choice__hint` for a second line, and `hm-image` for a photo in a card
- An option that cannot be chosen is muted in an option list too
- The labels of a description list no longer run into the values on small screens, and the main figure stays inside its card
- A line chart, for values that change over time
- A donut chart fits in a narrow card, and a list row keeps its arrow beside the text on the smallest screens
- Charts are drawn at once instead of just after the page is shown
- Cards that open a page, with `hm-card--link` and `hm-image--cover`, and form rows that can be added and removed, with `hm-form__row--items`
- A page printed from a wide screen fills the paper, and `hm-no-print` hides something on paper
- Twenty more icons for the home
- Jinja: a `checkbox` macro, a hint in `checkbox`, and `base.html` has the logo, `nav_items` and `tab_items` at the top

## 2.1.0 – 2026-12-27

Nothing has to change in an app that uses 2.0.0.

- New page and macro for the theme setting, also for apps that keep the choice on the server
- New example: list items with an action
- The guide covers forms, sorting on small screens and how to choose between radio buttons and a segmented control
- A long text in a select stays on one line, and the fields in the filter bar are wider
- A segmented control with an error has a red border
- Jinja: `base.html` has the name of the app in one place and loads `static/app.css`, the tab bar marks no page as current on an error page, and the error summary leads to the first choice in a segmented control

## 2.0.0 – 2026-12-27

The components now have the names that Apple and Google use, so that it is clear what is what. `docs/names.md` has the whole list and the reasons. Nothing looks or works differently, but an app has to change these names in its HTML and CSS. Go from the top, since the old badge becomes a status label before the old count becomes a badge.

| Before | Now |
| --- | --- |
| `hm-badge` | `hm-status-label` |
| `hm-count` | `hm-badge` |
| `hm-notice--banner` | `hm-banner--prominent` |
| `hm-notice` | `hm-banner` |
| `hm-bottom-nav`, `--hm-bottom-nav-height` | `hm-tab-bar`, `--hm-tab-bar-height` |
| `hm-topbar` | `hm-top-app-bar` |
| `hm-period` | `hm-month-picker` |
| `hm-segmented` | `hm-segmented-control` |
| `hm-list-card` | `hm-list-item` |
| `hm-details` | `hm-description-list` |
| `hm-stat` | `hm-key-figure` |
| `hm-empty` | `hm-empty-state` |
| `hm-steps` | `hm-step-list` |
| `hm-file` | `hm-file-upload` |
| `hm-bulk-bar` | `hm-toolbar` |
| `hm-action-bar` | `hm-button-group` |

- The Jinja macros follow: `badge` is `status_label`, `notice` is `banner` with `prominent` in place of `banner`, `stat` is `key_figure`, `bottom_nav` is `tab_bar`, `period_picker` is `month_picker` and `segmented_radios` is `segmented_control`
- Every component has a page of its own in the catalogue, with its names from Apple and Google
- `COMPONENTS.md` no longer lists loosely related words

## 1.1.2 – 2026-12-27

Nothing has to change in an app that uses 1.1.1.

- The sidebar also stays where it was in Safari when the stylesheets load late

## 1.1.1 – 2026-12-27

Nothing has to change in an app that uses 1.1.0.

- A long sidebar stays where it was when a new page is opened, and always shows the current page
- `COMPONENTS.md` gives other common names of the components, such as dropdown and modal

## 1.1.0 – 2026-12-27

Nothing has to change in an app that uses 1.0.0.

- `GUIDE.md` and `COMPONENTS.md` in `dist/`, with the rules and the HTML of every component for people and coding agents
- A list of the variables a new theme needs to change
- Example app for a family in the catalogue. It replaces the example app in Flask
- Jinja macros in `jinja/`, now with the helpers they need, a base template and a guide
- List cards and progress cards no longer have empty space after their last part

## 1.0.0 – 2026-12-27

First version.

- Design tokens for a light and a dark theme, with the Inter font and a set of icons
- Variables for colours, text, shape and control sizes, so that tools can look different
- Buttons, chips, segmented control and menus
- Fields, selects, checkboxes, option lists, filter bar, month picker, file upload and steps
- Cards, key figures, badges, notices and empty states
- Tables with sorting, selection and paging, list cards, progress bars and progress cards
- Bar and donut charts drawn from tables
- Dialogs, including a shared one for confirming deletions
- Page shell with sidebar and bottom navigation
- Component catalogue and an example app in Flask with three tools
