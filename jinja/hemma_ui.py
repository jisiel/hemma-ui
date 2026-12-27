"""Connects Hemma UI to a Flask app. Copy this file and templates/ into the app."""

import json
import secrets
from datetime import date
from pathlib import Path

from flask import abort, render_template, request, session, url_for
from werkzeug.exceptions import HTTPException

CSP = "; ".join((
    "default-src 'none'",
    "style-src 'self'",
    "script-src 'self'",
    "img-src 'self'",
    "font-src 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "base-uri 'none'",
))


def progress_steps(value, most):
    """The steps of a progress indicator: a level from 1 to 10, 0 for an empty step, or "over"."""
    if not most:
        return []
    count = most if most in range(2, 13) else 10
    if value >= most:
        filled = count
    else:
        filled = min(int(value / most * count + 0.5), count - 1)
        if value > 0:
            filled = max(filled, 1)
    levels = [10] if filled == 1 else [1 + int(9 * i / (filled - 1) + 0.5) for i in range(filled)]
    return levels + [0] * (count - filled) + (["over"] if value > most else [])


def month_name(month):
    """Turns "2026-12" into "December 2026", for the month picker."""
    return f"{date.fromisoformat(month + '-01'):%B %Y}"


def csrf_token():
    """The secret that every form sends back. It is kept in the session."""
    if "csrf" not in session:
        session["csrf"] = secrets.token_urlsafe(32)
    return session["csrf"]


def init_app(app):
    """Adds what the macros need, form protection, security headers and an error page.

    The app needs a SECRET_KEY, since the form protection uses the session.
    """
    library = Path(app.static_folder) / "vendor" / "hemma-ui"
    version = json.loads((library / "manifest.json").read_text("utf-8"))["version"]

    def hemma_asset(name):
        """The address of a Hemma UI file. The version makes browsers fetch updates."""
        return url_for("static", filename=f"vendor/hemma-ui/{name}", v=version)

    # Globals, since imported macros do not see the values given to a page.
    app.jinja_env.globals.update(hemma_asset=hemma_asset, progress_steps=progress_steps, csrf_token=csrf_token)
    app.jinja_env.filters["month_name"] = month_name

    @app.before_request
    def check_csrf():
        if request.method in ("GET", "HEAD", "OPTIONS", "TRACE"):
            return
        sent = request.form.get("csrf_token", "")
        if not sent or not secrets.compare_digest(sent.encode(), session.get("csrf", "").encode()):
            abort(400, "The form has expired. Go back, reload the page and try again.")

    @app.after_request
    def set_headers(response):
        response.headers["Content-Security-Policy"] = CSP
        response.headers["X-Content-Type-Options"] = "nosniff"
        response.headers["Referrer-Policy"] = "same-origin"
        return response

    @app.errorhandler(HTTPException)
    def show_error(error):
        return render_template("error.html", error=error), error.code
