# Hemma UI

Components in plain HTML, CSS and JavaScript for web apps. They work with any framework on the server, such as Django, Flask, Rails or ASP.NET, and with none at all. There is nothing to install in the app and no JavaScript framework to adopt. Pages keep working when JavaScript does not run.

**[Try every component in the catalogue](https://hemma-ui.sirenelwing.se)**, or open the [example app](https://hemma-ui.sirenelwing.se/app/).

![Start page of the example app in the light theme](docs/overview-light.png)

## Why I build it

I build small apps for the home. Each one does its own thing, but they should look and work as one, so they share this library. An app has a colour of its own and keeps what only it needs. The rest is the same everywhere: each component is used in one way, and the look changes only through documented CSS variables. The library grows when a real app needs something, not before.

The apps are rendered on a server, such as a Raspberry Pi on the home network, and have to work without internet access. That is why Hemma UI is plain HTML, CSS and JavaScript, needs no framework, and has every file that the browser needs. The apps should also be easy for anyone to use, on a phone as well as a computer. So I choose familiar patterns before clever ones, a calm and warm look, and red only for errors, deletion and what is over a limit.

## Use it in an app

1. Go to [Releases](https://github.com/jisiel/hemma-ui/releases) and download `hemma-ui-<version>.zip` under Assets. Do not take "Source code", which GitHub adds to every release. It is for developing Hemma UI.
2. Unpack the file. It holds:

- `hemma-ui/`, the files that every app needs
- `flask/` and `django/`, templates and helpers for those two frameworks, if you want them
- `FLASK.md`, `DJANGO.md` and `MACROS.md`, which describe them, and `LICENSE`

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

4. Choose how the app writes the HTML:

- **Any framework, or none:** copy the HTML from [COMPONENTS.md](dist/COMPONENTS.md) into the templates of the app. "In any framework" in [GUIDE.md](dist/GUIDE.md) lists the few things the framework has to do.
- **Flask:** ready Jinja macros and a base template, see [Hemma UI in Flask](jinja/flask.md).
- **Django:** the same macros and base template, see [Hemma UI in Django](jinja/django.md).

All three give the same HTML, so the app looks and works the same. The look and the behaviour are only in `hemma-ui/`, and never in the files for a framework.

Commit the copy together with the app. The version in use is in `static/vendor/hemma-ui/manifest.json`, along with a checksum for every file. The app serves all files itself and never needs internet access.

`GUIDE.md` in the copy tells how to build pages with Hemma UI, and `COMPONENTS.md` has the HTML of every component. If a coding agent works in the app, add this to the app's `CLAUDE.md` or `AGENTS.md`:

```
The user interface is built with Hemma UI. Read static/vendor/hemma-ui/GUIDE.md before
changing a page, and look up the HTML in static/vendor/hemma-ui/COMPONENTS.md.
```

Hemma UI works with a content security policy that only allows `'self'`.

### Load the files

Load the files in the page head and set the body class. The addresses depend on where the app serves its static files. The base template for Flask and Django already does this.

```html
<link rel="stylesheet" href="/static/vendor/hemma-ui/hemma-ui.min.css">
<script src="/static/vendor/hemma-ui/hemma-ui-theme.min.js"></script>
<script src="/static/vendor/hemma-ui/hemma-ui.min.js" defer blocking="render"></script>

<body class="hm-body">
```

"Page" in `GUIDE.md` has a whole page to start from, and "App layout" in `COMPONENTS.md` has the frame with the menus.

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

https://hemma-ui.sirenelwing.se shows the latest release, and https://hemma-ui.sirenelwing.se/preview/ what is being made for the next one.

The catalogue has an overview of every component by category, a page on getting started, and a page for each component with its variants, states, HTML, attributes and keyboard use. The examples can be tried as in an app. It needs Node.js 20.12 or later but no packages and no internet access.

```
npm run catalogue
```

Open http://localhost:4173. It also has an example app for a family, with invented data. The catalogue is not part of `dist/`.

## Develop

| Folder | Content |
| --- | --- |
| `src/` | Stylesheets, scripts, icons, fonts and images |
| `catalogue/` | Source of the catalogue |
| `jinja/` | Macros and base template, with helpers and a guide each for Flask and Django |
| `tests/` | Browser tests |
| `dist/` | Built files. Never edited by hand |

```
npm ci
npx playwright install chromium
npm run build
npx playwright test --project=chromium
```

[AGENTS.md](AGENTS.md) has the rules for a change, for people as well as coding agents. Faults and wishes are welcome as [issues](https://github.com/jisiel/hemma-ui/issues).

GitHub runs the tests for every pull request, and in Chromium, Firefox and WebKit before a release, see [docs/releasing.md](docs/releasing.md#tests). They cover behaviour with mouse and keyboard, widths from 320 to 1440 pixels with the default theme and one with large controls, difficult content in every component, that every control in the examples does something, text of twice the size, accessibility rules in both themes, pages without JavaScript, and that nothing is requested from another server. [docs/accessibility.md](docs/accessibility.md#what-has-been-checked) says what has been checked for accessibility and what is left.

Names say what a component is, not which tool it was made for. A new component gets a stylesheet in `src/css/`, a page in `catalogue/components/` and, if it has behaviour, a script in `src/js/` and a test. Script reads its settings and texts from the HTML.

The names follow Apple and Google, see [docs/names.md](docs/names.md). See [docs/releasing.md](docs/releasing.md) for versions and releases, and [docs/accessibility.md](docs/accessibility.md) for the requirements on every component.

## Browsers

Current versions of Chrome, Edge, Firefox and Safari. The CSS features in use need at least Chrome and Edge 123, Firefox 128 or Safari 17.5.

## How it was made

Claude, an AI model from Anthropic, wrote the code and the documentation under my direction. The choices in "Why I build it" are mine.

## Licence

[MIT](LICENSE). The files below keep their own licences.

### Third-party files

- [Inter](https://rsms.me/inter/), SIL Open Font License 1.1
- [Familjen Grotesk](https://github.com/Familjen-Sthlm/Familjen-Grotesk), SIL Open Font License 1.1
- [Lucide](https://lucide.dev/) icons, ISC License

The licence texts are in `dist/licenses/`. The versions, and how to replace a font or add an icon, are in [docs/fonts-and-icons.md](docs/fonts-and-icons.md).
