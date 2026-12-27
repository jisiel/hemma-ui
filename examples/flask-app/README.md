# Flask example

A small home app built with Flask and Hemma UI. It has three tools, tasks, shopping and a
budget, that share the same shell and components. The data is invented and kept in memory, so
a restart brings it back.

## Run

```
python -m venv .venv
.venv/bin/pip install -r requirements.txt      # .venv\Scripts\pip on Windows
.venv/bin/python app.py
```

Open http://127.0.0.1:5057. Run the tests with `python -m unittest discover -s tests`.

## How the library is included

- `static/vendor/hemma-ui/` is an unchanged copy of `dist/`. Nothing is loaded from another host.
- `templates/base.html` loads `hemma-ui-theme.min.js` in the head without `defer`, so a saved
  theme applies before the first paint, then the stylesheet and `hemma-ui.min.js` with `defer`.
- `hemma_asset()` in `app.py` adds the version from `manifest.json` to each address, so browsers
  fetch the new files after an update.
- `templates/hemma/` holds Jinja macros that write the component markup. Copy the ones you need.
- The app sends a strict Content Security Policy and works without JavaScript.

## Add a tool

1. Write a module with a blueprint in `tools/`. Its first page is called `index`.
2. Put its templates in a folder of their own in `templates/`.
3. Register the blueprint and add a line to `TOOLS` in `app.py`. The navigation and the overview
   read that list.

A tool that should look different gets a stylesheet of its own with other CSS variables.

## Update the library

1. Check out the version you want in the root of this repository.
2. Run `npm run vendor -- examples/flask-app/static/vendor/hemma-ui`.
3. Run the tests. They compare the copied files with the hashes in `manifest.json`.
