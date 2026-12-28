# Hemma UI in Flask

The zip file of a release has the templates and the few helpers that a Flask app needs in `flask/`. They are copied into the app and belong to it from then on. The macros are described in [MACROS.md](README.md).

## Start a Flask app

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
    hemma_texts.html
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
7. Make it your own: at the top of `base.html`, set `app_name` and `logo`, and add the pages of the app to `nav_items`. Pages must not use these names for values of their own, nor `home`, `section` or `hue`. The theme goes in `static/app.css`, see "Make a theme" in `GUIDE.md`. For another language than English, change `lang` and "Skip to content" in `base.html`, and the texts in `hemma_texts.html`, which are all that the macros and the error page write by themselves.

What is missing is shown at the field before the form is sent. The server checks it too, and gives its errors to the macros with `error`, where they look the same. After saving, call `flash` with a text and a tone, and redirect.

## What `hemma_ui.init_app` adds

| Name | Used by | Purpose |
| --- | --- | --- |
| `hemma_asset(name)` | `icon`, `brand`, `base.html` | Address of a Hemma UI file, with the start of its checksum from `manifest.json`, so that browsers fetch a file that has changed |
| `csrf_token()` | `csrf_field`, `confirm_dialog` | The secret that protects forms |
| `month_name` (filter) | Your own pages | `"2026-12"` as `December 2026`, in English. The month picker takes its names from `hemma_texts.html` |

It also

- refuses a request that changes something without the right `csrf_token`, so every form with `method="post"` needs `{{ csrf_field() }}`
  The check runs before the app's own `before_request`. An app with sign-in loads the user in a `context_processor`, or registers its function before `init_app`, so that the error page knows who is signed in
- sends a content security policy that only allows files from the app itself. It starts from `'none'` and lists each kind of file, which is a little stricter than the policy in `GUIDE.md`. Both work
- shows errors with `error.html`

An app that already has its own form protection or headers can leave those parts out, as long as `hemma_asset` and `csrf_token` exist. `csrf_token()` from Flask-WTF works too.
