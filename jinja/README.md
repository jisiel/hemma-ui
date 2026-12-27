# Jinja macros for Flask

Thin macros that write the HTML of the components, a base template and the few helpers they need. They are copied into an app and belong to it from then on. They are not part of `dist/`.

## Start an app

1. Copy `dist/` to the app's `static/vendor/hemma-ui/`, by hand or with `npm run vendor -- ../my-app/static/vendor/hemma-ui`
2. Copy `templates/` to the app's `templates/`, `static/app.css` to its `static/` and `hemma_ui.py` next to `app.py`.
3. Connect them. The base template links to a page called `overview`:

```python
import os

from flask import Flask, render_template

import hemma_ui

app = Flask(__name__)
app.config["SECRET_KEY"] = os.environ["SECRET_KEY"]
hemma_ui.init_app(app)


@app.get("/")
def overview():
    return render_template("overview.html")
```

4. Write `templates/overview.html`:

```html
{% extends "base.html" %}
{% from "hemma/core.html" import button %}
{% from "hemma/forms.html" import csrf_field, input %}
{% set section = "overview" %}
{% block title %}Overview{% endblock %}
{% block content %}
<h1 class="hm-title">Overview</h1>
<form class="hm-form" method="post" novalidate>
  {{ csrf_field() }}
  {{ input("name", "Name") }}
  <div>{{ button("Save", "check") }}</div>
</form>
{% endblock %}
```

5. Make it your own: at the top of `base.html`, set `app_name` and `logo`, and add the pages of the app to `nav_items` and `tab_items`. Pages must not use these names for values of their own, nor `home` or `section`. The theme goes in `static/app.css`, see "Make a theme" in `GUIDE.md`.

With `novalidate` the errors from the server are shown, and not the ones of the browser. After saving, call `flash("The plant was saved.", "positive")` and redirect. The second value is a tone.

## What `hemma_ui.init_app` adds

| Name | Used by | Purpose |
| --- | --- | --- |
| `hemma_asset(name)` | `icon`, `brand`, `base.html` | Address of a Hemma UI file, with the version from `manifest.json` |
| `progress_steps(value, max)` | `progress` | Which steps to fill, and how deep |
| `csrf_token()` | `csrf_field`, `confirm_dialog` | The secret that protects forms |
| `month_name` (filter) | `month_picker` | `"2026-12"` as `December 2026` |

It also

- refuses a request that changes something without the right `csrf_token`, so every form with `method="post"` needs `{{ csrf_field() }}`
- sends a content security policy that only allows files from the app itself
- shows errors with `error.html`

An app that already has its own form protection or headers can leave those parts out, as long as the four names above exist. `csrf_token()` from Flask-WTF works too.

## Macros

| File | Macros |
| --- | --- |
| `hemma/core.html` | `icon`, `button`, `status_label`, `status_mark`, `dot`, `banner` |
| `hemma/forms.html` | `csrf_field`, `field`, `input`, `textarea`, `select`, `checkbox`, `segmented_control`, `theme_setting`, `file_upload`, `error_summary`, `confirm_dialog` |
| `hemma/figures.html` | `page_answer`, `calculation`, `key_figures`, `progress`, `progress_row`, `overview_area` |
| `hemma/navigation.html` | `brand`, `nav`, `sidebar_toggle`, `tab_bar`, `month_picker`, `menu`, `menu_link`, `pagination`, `sort_heading` |

- `attrs` takes further attributes as a dictionary, for example `attrs={"required": ""}`.
- `nav` and `tab_bar` take `(key, label, icon, address)` items and the key of the current page. `None` draws a separator in `nav`. When the key is not in the items, `tab_bar` marks the last one, so let that be More if the app has pages outside the tab bar.
- `month_picker(months, current, endpoint)` takes months such as `"2026-12"` from one year, in order. The view named by `endpoint` gets the chosen one as `month`. For several years, write the HTML from `COMPONENTS.md` instead.
- `checkbox(name, label, checked, hint=…)` suits a setting that is on or off. The browser sends nothing for a box that is not ticked.
- `sort_heading(key, label, sort, list_url)` takes the current order as one value, such as `"due-desc"`, and calls `list_url(sort="due-asc")` for the address of the sorted list.
- `theme_setting()` keeps the choice in the browser. To keep it on the server, remove `hemma-ui-theme.min.js` from `base.html`, write `data-theme` on the html element there and put `theme_setting(current)` in a form.
- `page_answer(label, answer, detail="", action="")` opens a page with its answer, for example `page_answer("Budget, December", "2 595 kr left", action=button("Add expense", "plus", href=…))`. Put `calculation([("Limit", …), ("Spent", …), ("Left", …)])` in a `{% call %}` to show how it was calculated.
- `progress_row(label, value, max, text, detail="", hue="blue")` goes in a `<ul class="hm-progress-list">`. The text is required and says the same as the steps, for example "3 of 5 done". A lone `progress(value, max)` needs such a text beside it, and an element around it with a class such as `hm-hue-blue`.
- `overview_area(name, hue, fact, detail, href, waits=False)` goes in a `<ul class="hm-overview">`. With a `{% call %}` the area opens in place and shows what is in the block.
- `field`, `menu` and `banner` can be used with `{% call %}` to put content inside them.
- `confirm_dialog(id, title, text, confirm, dismiss="Cancel", icon_name="trash")` is opened by a link with `data-hm-dialog-open`, `data-hm-action` and `data-hm-slot-name`. Without script the link leads to a page that asks the same question.

The other components have no macro: copy their HTML from `COMPONENTS.md`. A macro is worth writing when an app repeats the same HTML.

## Test the macros

The test is in the repository of Hemma UI, not in the app.

```
pip install flask
python -m unittest discover -s jinja
```
