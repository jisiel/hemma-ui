# Hemma UI

Components in plain HTML, CSS and JavaScript for web apps that render their pages on the server, such as Flask apps with Jinja templates. There is no framework to adopt and nothing to install in the app. Pages keep working when JavaScript does not run.

![Overview page in the light theme](docs/overview-light.png)

## Use it in an app

1. Check out the tag of the version you want.
2. Copy `dist/` to `static/vendor/hemma-ui/` in the app, by hand or with `npm run vendor -- ../my-app/static/vendor/hemma-ui`.
3. Load the files in the page head and set the body class:

```html
<link rel="stylesheet" href="/static/vendor/hemma-ui/hemma-ui.min.css">
<script src="/static/vendor/hemma-ui/hemma-ui-theme.min.js"></script>
<script src="/static/vendor/hemma-ui/hemma-ui.min.js" defer></script>

<body class="hm-body">
```

Commit the copy together with the app. The version in use is in `static/vendor/hemma-ui/manifest.json`, along with a checksum for every file. The app serves all files itself and never needs internet access.

The library works with a content security policy that only allows `'self'`.

[examples/flask-app](examples/flask-app) is a complete Flask app with thin Jinja macros to copy from.

### Adapt the look

Override the CSS variables in a stylesheet of the app. Do not edit the copied files, since the next update replaces them.

```css
:root {
  --hm-color-primary: light-dark(#9ec5e8, #7fb0da);
}
```

Every variable is listed on the page "Colours and tokens" in the catalogue.

## Component catalogue

The catalogue shows every component live with its variants, states, HTML, attributes and keyboard use. It needs Node.js 20.12 or later but no packages and no internet access.

```
npm run catalogue
```

Open http://localhost:4173. The catalogue is not part of `dist/`.

## Develop

| Folder | Content |
| --- | --- |
| `src/` | Stylesheets, scripts, icons, fonts and images |
| `catalogue/` | Source of the catalogue |
| `examples/` | Example app |
| `tests/` | Browser tests |
| `dist/` | Built files. Never edited by hand |

```
npm ci
npx playwright install
npm run build
npm test
```

The tests run in Chromium, Firefox and WebKit. They cover behaviour with mouse and keyboard, widths from 320 to 1440 pixels, accessibility rules in both themes, pages without JavaScript, and that nothing is requested from another server.

A new component gets a stylesheet in `src/css/`, a page in `catalogue/components/` and, if it has behaviour, a script in `src/js/` and a test. Script reads its settings and texts from the HTML.

See [docs/releasing.md](docs/releasing.md) for versions and releases, and [docs/accessibility.md](docs/accessibility.md) for the requirements on every component.

## Browsers

Current versions of Chrome, Edge, Firefox and Safari. The CSS features in use need at least Chrome and Edge 123, Firefox 128 or Safari 17.5.

## Third-party files

- [Inter](https://rsms.me/inter/), SIL Open Font License 1.1
- [Lucide](https://lucide.dev/) icons, ISC License

The licence texts are in `dist/licenses/`.
