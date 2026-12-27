"""A home app with several tools that share one look through Hemma UI."""

import json
import secrets
from pathlib import Path

from flask import Flask, abort, render_template, request, session, url_for
from werkzeug.exceptions import HTTPException

from tools import budget, shopping, tasks

VENDOR = Path(__file__).parent / "static" / "vendor" / "hemma-ui"
HEMMA_UI_VERSION = json.loads((VENDOR / "manifest.json").read_text("utf-8"))["version"]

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

# A new tool is a module in tools/ and a line here.
TOOLS = (
    {"key": "tasks", "name": "Tasks", "text": "What to do at home", "icon": "tasks", "tone": "info"},
    {"key": "shopping", "name": "Shopping", "text": "One list for everyone", "icon": "cart", "tone": "accent"},
    {"key": "budget", "name": "Budget", "text": "Limits and what is spent", "icon": "pie", "tone": "positive"},
)


def long_date(day):
    return f"{day.day} {day:%B %Y}"


def percent(part, whole):
    return round(100 * part / whole) if whole else 0


def csrf_token():
    if "csrf" not in session:
        session["csrf"] = secrets.token_urlsafe(32)
    return session["csrf"]


def hemma_asset(name):
    """The address of a library file. The version makes browsers fetch updates."""
    return url_for("static", filename=f"vendor/hemma-ui/{name}", v=HEMMA_UI_VERSION)


def create_app():
    app = Flask(__name__)
    app.config.update(
        SECRET_KEY=secrets.token_hex(32),
        SESSION_COOKIE_SAMESITE="Lax",
        MAX_CONTENT_LENGTH=64 * 1024,
    )
    app.jinja_env.trim_blocks = app.jinja_env.lstrip_blocks = True
    app.jinja_env.filters.update(
        long_date=long_date, month_name=budget.month_name, money=budget.money,
    )
    app.jinja_env.globals.update(
        csrf_token=csrf_token, hemma_asset=hemma_asset, percent=percent, TOOLS=TOOLS,
    )

    task_store = tasks.Store()
    shopping_store = shopping.Store()
    app.register_blueprint(tasks.create_blueprint(task_store))
    app.register_blueprint(shopping.create_blueprint(shopping_store))
    app.register_blueprint(budget.create_blueprint())

    @app.before_request
    def check_csrf():
        if request.method == "POST":
            sent = request.form.get("csrf_token", "")
            if not secrets.compare_digest(sent.encode(), session.get("csrf", "").encode()) or not sent:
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

    @app.get("/")
    def overview():
        everything = task_store.all()
        left = [task for task in everything if task.status != "done"]
        month = budget.MONTHS[-1]
        return render_template(
            "overview.html",
            today=tasks.TODAY,
            total=len(everything),
            left=left,
            overdue=sum(task.overdue for task in left),
            to_buy=sum(not item.bought for item in shopping_store.all()),
            budget_left=sum(row["left"] for row in budget.rows(month)),
        )

    @app.get("/settings")
    def settings():
        used = [task.room for task in task_store.all()]
        return render_template(
            "settings.html", rooms=[(room, used.count(key)) for key, room in tasks.ROOMS.items()],
        )

    @app.get("/more")
    def more():
        return render_template("more.html")

    return app


if __name__ == "__main__":
    create_app().run(host="127.0.0.1", port=5057, debug=False)
