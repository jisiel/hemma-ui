"""Connects Hemma UI to a Django project. Copy this file, templates/ and static/ into the project.

The templates are the same as for Flask. This file gives them the names they use there.
"""

import json
from contextvars import ContextVar
from datetime import date
from functools import cache
from pathlib import Path
from urllib.parse import urlencode

from django.contrib.messages import get_messages
from django.contrib.staticfiles import finders
from django.core.exceptions import PermissionDenied
from django.http import Http404
from django.middleware.csrf import get_token
from django.shortcuts import render
from django.templatetags.static import static
from django.urls import NoReverseMatch, reverse
from jinja2 import Environment

TONES = {"success": "positive", "error": "negative", "warning": "accent"}
current_request = ContextVar("current_request")


def middleware(get_response):
    """Remembers the request, since imported macros do not see the values given to a page."""

    def handle(request):
        token = current_request.set(request)
        try:
            return get_response(request)
        finally:
            current_request.reset(token)

    return handle


@cache
def library_manifest():
    return json.loads(Path(finders.find("vendor/hemma-ui/manifest.json")).read_text("utf-8"))


def hemma_asset(name):
    """The address of a Hemma UI file. It follows the content, so that browsers fetch a file that has changed."""
    manifest = library_manifest()
    return f"{static(f'vendor/hemma-ui/{name}')}?v={manifest['files'].get(name, manifest['version'])[:12]}"


def url_for(name, **values):
    """The address of a page by its name in urls.py. Values that are not in its path become the query."""
    if name == "static":
        return static(values["filename"])
    try:
        return reverse(name, kwargs=values)
    except NoReverseMatch:
        if not values:
            raise
        return f"{reverse(name)}?{urlencode(values)}"


def csrf_token():
    return get_token(current_request.get())


def get_flashed_messages(with_categories=False):
    """The texts from django.contrib.messages, with the tones of Hemma UI."""
    found = [(TONES.get(message.level_tag, "info"), str(message)) for message in get_messages(current_request.get())]
    return found if with_categories else [text for _, text in found]


def month_name(month):
    """Turns "2026-12" into "December 2026", for the month picker."""
    return f"{date.fromisoformat(month + '-01'):%B %Y}"


def environment(**options):
    """The Jinja environment, for TEMPLATES in settings.py."""
    env = Environment(**options)
    env.globals.update(
        hemma_asset=hemma_asset, url_for=url_for, csrf_token=csrf_token, csrf_field_name="csrfmiddlewaretoken",
        get_flashed_messages=get_flashed_messages,
    )
    env.filters["month_name"] = month_name
    return env


def show_error(request, exception=None, reason=""):
    """Shows error.html, for handler400, handler403, handler404, handler500 and CSRF_FAILURE_VIEW."""
    if reason:
        status, name, text = 403, "The form has expired", "Go back, reload the page and try again."
    elif isinstance(exception, Http404):
        status, name, text = 404, "Page not found", "Check the address, or start from the start page."
    elif isinstance(exception, PermissionDenied):
        status, name, text = 403, "No access", "You do not have access to this page."
    elif exception is None:
        status, name, text = 500, "Something went wrong", "It is not your fault. Try again in a while."
    else:
        status, name, text = 400, "Something was wrong in the request", "Go back and try again."
    return render(request, "error.html", {"error": {"name": name, "description": text}}, status=status)
