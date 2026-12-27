# Jinja macros for Flask

Thin macros that write the HTML of the components, a base template and the few helpers they need. They are copied into an app and belong to it from then on. In the zip file of a release they are in `flask/`, and this text is `FLASK.md`. In the source code they are in `jinja/`.

## Start an app

1. Copy the folder `hemma-ui` from the zip file to `static/vendor/` in the app.
2. Copy what is in the folder `flask` to the folder of the app. If the app already has a `base.html`, an `error.html` or an `app.css`, keep them and move over what you need.
3. Write `app.py`. The base template links to a page called `overview`:

```python
import os

from flask import Flask, flash, redirect, render_template, request, url_for

import hemma_ui

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ["SECRET_KEY"]
hemma_ui.init_app(app)


@app.route("/", methods=["GET", "POST"])
def overview():
    error = None
    if request.method == "POST":
        if request.form.get("name", "").strip():
            flash("The plant was saved.", "positive")
            return redirect(url_for("overview"))
        error = "Write the name of the plant"
    return render_template("overview.html", error=error), 422 if error else 200
```

4. Write `templates/overview.html`:

```html
{% extends "base.html" %}
{% from "hemma/core.html" import button %}
{% from "hemma/figures.html" import page_header %}
{% from "hemma/forms.html" import csrf_field, input %}
{% set section = "overview" %}
{% block title %}Home{% endblock %}
{% block header %}{{ page_header("Home") }}{% endblock %}
{% block content %}
<form class="hm-form" method="post">
  {{ csrf_field() }}
  {{ input("name", "Plant", error=error, attrs={"required": True, "data-hm-error": "Write the name of the plant"}) }}
  <div>{{ button("Save", "check") }}</div>
</form>
{% endblock %}
```

The app now has these files:

```
my-app/
  app.py
  hemma_ui.py
  static/
    app.css
    vendor/
      hemma-ui/
  templates/
    base.html
    error.html
    overview.html
    hemma/
```

5. Start it in the folder of the app. `SECRET_KEY` protects the forms. Make one for each app and keep it out of the code. In PowerShell on Windows:

```powershell
pip install flask
$env:SECRET_KEY = python -c "import secrets; print(secrets.token_hex())"
python -m flask run
```

On macOS and Linux:

```sh
pip install flask
export SECRET_KEY=$(python3 -c "import secrets; print(secrets.token_hex())")
python3 -m flask run
```

6. Open http://127.0.0.1:5000.
7. Make it your own: at the top of `base.html`, set `app_name` and `logo`, and add the pages of the app to `nav_items`. Pages must not use these names for values of their own, nor `home`, `section` or `hue`. The theme goes in `static/app.css`, see "Make a theme" in `GUIDE.md`.

What is missing is shown at the field before the form is sent. The server checks it too, and gives its errors to the macros with `error`, where they look the same. After saving, call `flash` with a text and a tone, and redirect.

## What `hemma_ui.init_app` adds

| Name | Used by | Purpose |
| --- | --- | --- |
| `hemma_asset(name)` | `icon`, `brand`, `base.html` | Address of a Hemma UI file, with the version from `manifest.json` |
| `csrf_token()` | `csrf_field`, `confirm_dialog` | The secret that protects forms |
| `month_name` (filter) | `month_picker` | `"2026-12"` as `December 2026` |

It also

- refuses a request that changes something without the right `csrf_token`, so every form with `method="post"` needs `{{ csrf_field() }}`
- sends a content security policy that only allows files from the app itself
- shows errors with `error.html`

An app that already has its own form protection or headers can leave those parts out, as long as the three names above exist. `csrf_token()` from Flask-WTF works too.

## Macros

| File | Macros |
| --- | --- |
| `hemma/core.html` | `icon`, `button`, `status_label`, `status_mark`, `dot`, `banner` |
| `hemma/forms.html` | `csrf_field`, `field`, `input`, `textarea`, `select`, `checkbox`, `switch`, `task`, `segmented_control`, `theme_setting`, `file_upload`, `error_summary`, `confirm_dialog` |
| `hemma/figures.html` | `page_header`, `summary`, `calculation`, `key_figures`, `progress`, `progress_row`, `tool_item` |
| `hemma/navigation.html` | `brand`, `nav`, `page_nav`, `sidebar_toggle`, `tab_bar`, `month_picker`, `menu`, `menu_link`, `pagination`, `sort_heading` |

- `attrs` takes further attributes as a dictionary, for example `attrs={"required": ""}`.
- `nav`, `page_nav` and `tab_bar` take `(key, label, icon, address)` items and the key of the current page. `None` draws a separator in `nav`. An app with several pages has them last, first itself, as in `("budget", "Budget", "pie", "/budget", [("budget", "Overview", "/budget"), ("import", "Import", "/budget/import")])`. `nav` shows the others below the app, and `page_nav` shows them all at the top of the page on small screens and when the sidebar is collapsed. A page whose key is not in the items marks none.
- `month_picker(months, current, endpoint)` takes months such as `"2026-12"` from one year, in order. The view named by `endpoint` gets the chosen one as `month`. For several years, write the HTML from `COMPONENTS.md` instead.
- `checkbox(name, label, checked, hint=…)` suits a setting that is on or off. The browser sends nothing for a box that is not ticked.
- `sort_heading(key, label, sort, list_url)` takes the current order as one value, such as `"due-desc"`, and calls `list_url(sort="due-asc")` for the address of the sorted list.
- `theme_setting()` keeps the choice in the browser. To keep it on the server, remove `hemma-ui-theme.min.js` from `base.html`, write `data-theme` on the html element there and put `theme_setting(current)` in a form.
- A page starts with `page_header` in `{% block header %}`, so that messages come after it. An overview has `summary` first in `{% block content %}`, see "Two kinds of page" in `GUIDE.md`.
- `page_header("Budget", action=button("Add expense", "plus", href=…))`, or `page_header("42 purchases to sort", text="136 of 178 were sorted by themselves", back=("Budget", url_for("budget")))` on a page under another one.
- `summary("2 595 kr left", "17 905", "kr spent", label="December")` has the fact of the disc as its second and third argument. Put `calculation([("Limit", …), ("Spent", …), ("Left", …)])` in a `{% call %}` to show how the answer was worked out.
- `{% set hue = "clay" %}` in a page gives it the colour of its tool. Write it outside the blocks, like `section`.
- `progress_row(label, value, max, text, detail="", hue="blue")` goes in a `<ul class="hm-progress-list">`. The text is required and says the same as the bar, for example "3 of 5 done". A lone `progress(value, max)` needs such a text beside it, and an element around it with a class such as `hm-hue-blue`.
- `tool_item(name, icon_name, hue, fact, detail, href)` goes in a `<ul class="hm-tool-list">` on the start page.
- `task(name, value, label, checked, hint=…)` goes in a `<li>` of an `hm-list`. See "Things to do" under Checkbox in `COMPONENTS.md`.
- `switch(name, label, checked)` is for a setting that applies at once. The app needs a script of its own that sends it.
- `field`, `menu` and `banner` can be used with `{% call %}` to put content inside them.
- `confirm_dialog(id, title, text, confirm, dismiss="Cancel", icon_name="trash")` is opened by a link with `data-hm-dialog-open`, `data-hm-action` and `data-hm-slot-name`. Without script the link leads to a page that asks the same question.

The other components have no macro: copy their HTML from `COMPONENTS.md`. A macro is worth writing when an app repeats the same HTML.

## Test the macros

The test is in the repository of Hemma UI, not in the app.

```
pip install flask
python -m unittest discover -s jinja
```
