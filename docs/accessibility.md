# Accessibility

The goal is WCAG 2.2 level AA. The catalogue describes what each component needs from the HTML. These rules apply to all of them.

## What has been checked

The tests on GitHub check every page of the catalogue against the axe rules in both themes, and try keyboard use, widths from 320 pixels, text of twice the size and pages without JavaScript.

Two things are left, so the goal is not confirmed yet:

- No one has listened to the components with a screen reader, see [issue 49](https://github.com/jisiel/hemma-ui/issues/49).
- Only a few pages have been tried on a real phone, see [issue 50](https://github.com/jisiel/hemma-ui/issues/50).

## Hemma UI takes care of

- Text contrast of at least 4.5:1 and control borders of at least 3:1, in both themes
- A 3 pixel focus mark on everything that takes focus
- Buttons, fields, chips and menu items that are at least 48 pixels high, and rows of the same height around checkboxes and switches. A theme can make them larger with variables
- Keyboard use of menus, dialogs, the month picker and tables
- Focus that moves into a dialog and back again
- What the browser finds wrong in a form: the text at the field, `aria-invalid`, `aria-describedby` and focus on the first one
- Less motion when the operating system asks for it
- Outlines and selected states in forced colours mode

## The app takes care of

- The `lang` attribute on the html element. It also decides number format in charts and sort order in tables
- One `h1` for each page and headings in order
- A visible label for every field, and `aria-describedby` for its hint and error
- Hidden text for buttons with only an icon. It should name the item, as in "Delete Water the plants"
- Meaning in words or signs, not in colour alone
- `aria-current` on the current link, `aria-sort` on the sorted heading and `aria-invalid` on fields with errors from the server
- The text of every error, in `data-hm-error` or from the server, that says how to correct it
- A real page behind every link that opens a dialog

## Check a new component

1. Use it with only the keyboard. Focus is always visible and never lost.
2. Try it at 320 pixels, at 200 % zoom, and with the text size of the browser at twice the normal.
3. Try it with JavaScript off.
4. Try both themes and forced colours.
5. Listen to it with a screen reader.
6. Run `npx playwright test tests/pages.spec.mjs --project=chromium`, which checks every catalogue page against the axe rules.
