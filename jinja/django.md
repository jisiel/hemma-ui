# Hemma UI in Django

The zip file of a release has the templates and the few helpers that a Django project needs in `django/`. They are copied into the project and belong to it from then on. The macros are described in [MACROS.md](README.md).

The pages are written with Jinja, which Django supports beside its own template language. That way Flask and Django share the same macros and give the same HTML. Django's own language keeps working, for the admin and for pages you already have. To write pages in it, copy the HTML from `COMPONENTS.md`, since the macros need Jinja.

## Start a Django app

This needs Django 6.0 or later.

1. Make a project, or use the one you have. In the folder of the app:

```
pip install django jinja2
python -m django startproject config .
```

2. Copy the folder `hemma-ui` from the zip file to `static/vendor/` in the app.
3. Copy what is in the folder `django` to the folder of the app, beside `manage.py`. If the app already has a `base.html`, an `error.html` or an `app.css`, keep them and move over what you need. If `templates/` already has pages in Django's own language, name the copied folder `jinja2` instead, and write that name in `DIRS` in the next step.
4. Add this last in `config/settings.py`:

```python
MIDDLEWARE = [
    "django.middleware.csp.ContentSecurityPolicyMiddleware",
    *MIDDLEWARE,
    "hemma_ui_django.middleware",
]
TEMPLATES = [
    {
        "BACKEND": "django.template.backends.jinja2.Jinja2",
        "DIRS": [BASE_DIR / "templates"],
        "OPTIONS": {"environment": "hemma_ui_django.environment"},
    },
    *TEMPLATES,
]
STATICFILES_DIRS = [BASE_DIR / "static"]
CSRF_FAILURE_VIEW = "hemma_ui_django.show_error"
SECURE_CSP = {
    "default-src": ["'self'"],
    "object-src": ["'none'"],
    "form-action": ["'self'"],
    "frame-ancestors": ["'none'"],
    "base-uri": ["'none'"],
}
```

5. Write `config/views.py`:

```python
from django import forms
from django.contrib import messages
from django.shortcuts import redirect, render


class PlantForm(forms.Form):
    name = forms.CharField(error_messages={"required": "Write the name of the plant"})


def overview(request):
    form = PlantForm(request.POST or None)
    if request.method == "POST" and form.is_valid():
        messages.success(request, "The plant was saved.")
        return redirect("overview")
    return render(request, "overview.html", {"form": form}, status=422 if form.errors else 200)
```

6. Write `config/urls.py`. The base template links to a page called `overview`:

```python
from django.contrib import admin
from django.urls import path

from config import views

handler400 = handler403 = handler404 = handler500 = "hemma_ui_django.show_error"

urlpatterns = [
    path("", views.overview, name="overview"),
    path("admin/", admin.site.urls),
]
```

7. Write `templates/overview.html`:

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
  {{ input("name", "Plant", value=form["name"].value() or "", error=form.errors.name|first, attrs={"required": True, "data-hm-error": "Write the name of the plant"}) }}
  <div>{{ button("Save", "check") }}</div>
</form>
{% endblock %}
```

The app now has these files:

```
my-app/
  manage.py
  hemma_ui_django.py
  config/
    settings.py
    urls.py
    views.py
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

8. Start it in the folder of the app:

```
python manage.py migrate
python manage.py runserver
```

9. Open http://127.0.0.1:8000.
10. Make it your own: at the top of `base.html`, set `app_name` and `logo`, and add the pages of the app to `nav_items`. Pages must not use these names for values of their own, nor `home`, `section` or `hue`. The theme goes in `static/app.css`, see "Make a theme" in `GUIDE.md`. For another language than English, change `lang` and "Skip to content" in `base.html`, and the texts in `hemma_texts.html`, which are all that the macros and the error page write by themselves.
11. For sign-in, read who it is from `request.user` in `base.html`, as in `{% if request.user.is_authenticated %}`. Jinja in Django does not run context processors, so there is no `user` of its own. With `request` the error pages know it too.

For another refusal, such as an address that only takes forms, show the same page yourself: `render(request, "error.html", {"error": {"name": "…", "description": "…"}}, status=405)`.

A filter of your own, such as one that writes dates in the language of the app, is added around the environment. Write this in `config/jinja.py`, and `config.jinja.environment` in `OPTIONS` in the settings:

```python
from django.utils.formats import date_format
from hemma_ui_django import environment as hemma_environment


def environment(**options):
    env = hemma_environment(**options)
    env.filters["date"] = lambda day: date_format(day, "j F Y")
    return env
```

What is missing is shown at the field before the form is sent. The form in Django checks it too, and its errors look the same. Before others can reach the app, go through [Django's checklist](https://docs.djangoproject.com/en/stable/howto/deployment/checklist/), which covers the secret key, `DEBUG` and the static files.

## What `hemma_ui_django.py` adds

| Name | Used by | Purpose |
| --- | --- | --- |
| `hemma_asset(name)` | `icon`, `brand`, `base.html` | Address of a Hemma UI file, with the start of its checksum from `manifest.json`, so that browsers fetch a file that has changed |
| `url_for(name, …)` | `month_picker`, `base.html` | Address of a page by its name in `urls.py`, or of a file with `url_for("static", filename=…)` |
| `csrf_token()` | `csrf_field`, `confirm_dialog` | Django's form protection. Every form with `method="post"` needs `{{ csrf_field() }}` |
| `get_flashed_messages()` | `base.html` | The texts from `django.contrib.messages`. `success`, `warning` and `error` get the tones positive, accent and negative, and the others info |
| `month_name` (filter) | Your own pages | `"2026-12"` as `December 2026`, in English. The month picker takes its names from `hemma_texts.html` |
| `show_error` | `urls.py`, `settings.py` | Shows errors with `error.html`. While `DEBUG` is on, Django shows its own page for an address that does not exist |
