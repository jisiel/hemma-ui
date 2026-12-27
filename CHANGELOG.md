# Changelog

Versions follow [Semantic Versioning](https://semver.org/).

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
