# Hemma UI

Components in plain HTML, CSS and JavaScript for web apps that render their pages on the server, such as Flask apps with Jinja templates. There is no framework to adopt and nothing to install in the app. Pages keep working when JavaScript does not run.

Hemma UI is made for a home app with many tools, such as cleaning, meals and a budget. The tools share the same components and the same two kinds of page, and each has a colour of its own.

![Start page of the example app in the light theme](docs/overview-light.png)

## Use it in an app

1. Go to [Releases](https://github.com/sirenelwing/hemma-ui/releases) and download `hemma-ui-<version>.zip` under Assets. Do not take "Source code", which GitHub adds to every release. It is for developing Hemma UI.
2. Unpack the file. It holds:

- `hemma-ui/`, the files that every app needs
- `flask/`, templates and helpers for a Flask app, described in `FLASK.md`
- `LICENSE`

3. Copy the folder `hemma-ui` to `static/vendor/` in the app:

```
my-app/
  static/
    vendor/
      hemma-ui/
        hemma-ui.min.css
        hemma-ui.min.js
        GUIDE.md
        ...
```

4. In a Flask app, go on with "Start an app" in [FLASK.md](jinja/README.md). Its base template does the next step.
5. In another app, load the files in the page head and set the body class. "Page" in `GUIDE.md` has a whole page to start from:

```html
<link rel="stylesheet" href="/static/vendor/hemma-ui/hemma-ui.min.css">
<script src="/static/vendor/hemma-ui/hemma-ui-theme.min.js"></script>
<script src="/static/vendor/hemma-ui/hemma-ui.min.js" defer blocking="render"></script>

<body class="hm-body">
```

Commit the copy together with the app. The version in use is in `static/vendor/hemma-ui/manifest.json`, along with a checksum for every file. The app serves all files itself and never needs internet access.

`GUIDE.md` in the copy tells how to build pages with Hemma UI, and `COMPONENTS.md` has the HTML of every component. If a coding agent works in the app, add this to the app's `CLAUDE.md` or `AGENTS.md`:

```
The user interface is built with Hemma UI. Read static/vendor/hemma-ui/GUIDE.md before
changing a page, and look up the HTML in static/vendor/hemma-ui/COMPONENTS.md.
```

Hemma UI works with a content security policy that only allows `'self'`.

### Adapt the look

Override the CSS variables in a stylesheet of the app. Do not edit the copied files, since the next update replaces them.

```css
:root {
  --hm-color-primary: light-dark(#9ec5e8, #7fb0da);
}
```

Colours, typefaces, text sizes, spacing and the size of controls are all variables, so a tool can have colours and sizes of its own without new components. "Make a theme" in `GUIDE.md` lists what to change. The page "Colours and tokens" in the catalogue shows a theme with large controls and every variable.

A component that only one tool needs belongs in that tool. Move it to Hemma UI when a second one needs it.

## Component catalogue

The catalogue has an overview of every component by category, a page on getting started, and a page for each component with its variants, states, HTML, attributes and keyboard use. It needs Node.js 20.12 or later but no packages and no internet access.

```
npm run catalogue
```

Open http://localhost:4173. It also has an example app for a family, with invented data. The catalogue is not part of `dist/`.

It is published at https://hemma-ui.sirenelwing.se.

## Develop

| Folder | Content |
| --- | --- |
| `src/` | Stylesheets, scripts, icons, fonts and images |
| `catalogue/` | Source of the catalogue |
| `jinja/` | Macros, base template and helpers for Flask apps |
| `tests/` | Browser tests |
| `dist/` | Built files. Never edited by hand |

```
npm ci
npx playwright install
npm run build
npm test
```

The tests run in Chromium, Firefox and WebKit. They cover behaviour with mouse and keyboard, widths from 320 to 1440 pixels with the default theme and one with large controls, accessibility rules in both themes, pages without JavaScript, and that nothing is requested from another server.

Names say what a component is, not which tool it was made for. A new component gets a stylesheet in `src/css/`, a page in `catalogue/components/` and, if it has behaviour, a script in `src/js/` and a test. Script reads its settings and texts from the HTML.

The names follow Apple and Google, see [docs/names.md](docs/names.md). See [docs/releasing.md](docs/releasing.md) for versions and releases, and [docs/accessibility.md](docs/accessibility.md) for the requirements on every component.

## Browsers

Current versions of Chrome, Edge, Firefox and Safari. The CSS features in use need at least Chrome and Edge 123, Firefox 128 or Safari 17.5.

## How it was made

Claude, an AI model from Anthropic, wrote the code and the documentation under my direction.

## Licence

[MIT](LICENSE). The files below keep their own licences.

### Third-party files

- [Inter](https://rsms.me/inter/), SIL Open Font License 1.1
- [Familjen Grotesk](https://github.com/Familjen-Sthlm/Familjen-Grotesk), SIL Open Font License 1.1
- [Lucide](https://lucide.dev/) icons, ISC License

The licence texts are in `dist/licenses/`. The versions, and how to replace a font or add an icon, are in [docs/fonts-and-icons.md](docs/fonts-and-icons.md).
