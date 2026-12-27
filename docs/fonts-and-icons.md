# Fonts and icons

The files are kept in this repository. Nothing is fetched from another server, neither when the library is built nor when an app runs, and nothing is updated by itself.

| What | Version | Where it came from | Files |
| --- | --- | --- | --- |
| [Inter](https://rsms.me/inter/) | 4.001 | The npm package `@fontsource-variable/inter` 6.0.1 | `src/fonts/inter-*.woff2` |
| [Familjen Grotesk](https://github.com/Familjen-Sthlm/Familjen-Grotesk) | 2.002 | Not known. The version is read from the files, but where they were downloaded was not written down | `src/fonts/familjen-grotesk-*.woff2` |
| [Lucide](https://lucide.dev/) | 1.96.0 | The npm package `lucide-static` | `src/icons/*.svg` |

Each font has two files, one with the characters for Swedish and other Western European languages, and `latin-ext` with more Latin letters. Both hold all weights that the library uses.

`exclamation.svg` and `circle-half.svg` are our own and not from Lucide. Some of the others have a name of our own that says what they are for, such as `energy` for `zap`. Their drawings are not changed.

The licences are in `src/licenses` and are copied to `dist/` with the files.

## Replace a font

1. Get the variable font as two `woff2` files, `latin` and `latin-ext`, for example from Fontsource.
2. Replace the files in `src/fonts` under the same names. With other names, change `src/css/fonts.css`, and the addresses of the preloaded fonts in `src/GUIDE.md`, `jinja/templates/base.html` and `scripts/catalogue.mjs`.
3. Check that `unicode-range` in `src/css/fonts.css` is the one that came with the files, and `font-weight` too.
4. Replace the licence in `src/licenses`, and the version in the table above.
5. Run `npm run build` and look through the catalogue, since another font changes widths and line breaks.

## Add or replace an icon

1. Find the icon at [lucide.dev](https://lucide.dev/icons/) and copy its SVG. Take it from the version in the table if it is there, so that all icons are drawn alike.
2. Save it in `src/icons` under a name that says what it shows or is for, in lower case with hyphens. Keep the drawing as it is, and leave out `class` and any comment, like the other files.
3. Run `npm run build`. The icon is now in `dist/icons.svg`, and on the page Icons in the catalogue.
4. Write it in `CHANGELOG.md`. To rename or remove an icon is a breaking change, see [Releasing](releasing.md).

To move to a newer Lucide, replace all files at once and change the version in the table.
