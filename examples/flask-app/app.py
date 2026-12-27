"""A household budget that shows how a Flask app uses Hemma UI."""

import json
import re
import secrets
from datetime import date
from itertools import groupby
from pathlib import Path

from flask import (
    Flask, abort, flash, g, redirect, render_template, request, session, url_for,
)
from werkzeug.exceptions import HTTPException

from data import (
    ACCOUNTS, CATEGORIES, FIRST_DAY, KINDS, LAST_DAY, MONTHS, UNCATEGORISED, Store,
)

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

PAGE_SIZE = 10
FILTERS = ("q", "kind", "category", "account")
SORTS = {
    "date": lambda t: (t.date, t.id),
    "text": lambda t: t.text.casefold(),
    "category": lambda t: CATEGORIES[t.category].name if t.category else "",
    "amount": lambda t: t.amount,
}

# Choices for the select fields, as (value, text) pairs.
KIND_OPTIONS = [(key, kind.name) for key, kind in KINDS.items()]
ACCOUNT_OPTIONS = list(ACCOUNTS.items())
CATEGORY_GROUPS = [
    (kind.name, [(c.key, c.name) for c in CATEGORIES.values() if c.kind == key])
    for key, kind in KINDS.items()
]

NBSP = "\N{NO-BREAK SPACE}"
MINUS = "\N{MINUS SIGN}"


def money(amount, decimals=True, plus=False):
    """−845.50 kr. Without decimals only an even amount loses them."""
    kronor, rest = divmod(abs(amount), 100)
    text = f"{kronor:,}".replace(",", NBSP)
    if decimals or rest:
        text += f".{rest:02}"
    sign = MINUS if amount < 0 else "+" if plus and amount > 0 else ""
    return f"{sign}{text}{NBSP}kr"


def long_date(day):
    return f"{day.day} {day:%B %Y}"


def month_name(month):
    return f"{date.fromisoformat(month + '-01'):%B %Y}"


def percent(part, whole):
    return round(100 * part / whole) if whole else 0


def parse_amount(text):
    """The amount in hundredths, or None if the text is not an amount."""
    match = re.fullmatch(r"([0-9]{1,9})(?:[.,]([0-9]{1,2}))?", re.sub(r"\s", "", text))
    if not match:
        return None
    kronor, rest = match.groups(default="")
    return int(kronor) * 100 + int(rest.ljust(2, "0"))


def validate(form):
    """Returns the values to store and an error message for each bad field."""
    errors = {}
    kind = form["kind"]
    if kind not in KINDS:
        errors["kind"] = "Choose a type."

    amount = parse_amount(form["amount"])
    if not form["amount"]:
        errors["amount"] = "Enter an amount."
    elif not amount:
        errors["amount"] = "Enter an amount above zero, such as 845.50."

    if not form["text"]:
        errors["text"] = "Enter a description."
    elif len(form["text"]) > 80:
        errors["text"] = "Use at most 80 characters in the description."

    try:
        day = date.fromisoformat(form["date"])
    except ValueError:
        day = None
    if day is None or not FIRST_DAY <= day <= LAST_DAY:
        errors["date"] = f"Enter a date from {long_date(FIRST_DAY)} to {long_date(LAST_DAY)}."

    category = CATEGORIES.get(form["category"])
    if kind in KINDS:
        if form["category"] and (category is None or category.kind != kind):
            errors["category"] = f"Choose a category for the type {KINDS[kind].name.lower()}."
        elif kind == "transfer" and category is None:
            errors["category"] = "Choose what the transfer saves for."

    if form["account"] not in ACCOUNTS:
        errors["account"] = "Choose an account."
    if len(form["note"]) > 200:
        errors["note"] = "Use at most 200 characters in the note."

    if errors:
        return None, errors
    return {
        "date": day,
        "text": form["text"],
        "kind": kind,
        "category": category.key if category else None,
        "account": form["account"],
        "amount": amount * KINDS[kind].sign,
        "note": form["note"],
    }, {}


def form_values(transaction=None):
    if transaction is None:
        return {
            "kind": "expense", "amount": "", "text": "", "date": LAST_DAY.isoformat(),
            "category": "", "account": "everyday", "note": "",
        }
    return {
        "kind": transaction.kind,
        "amount": f"{abs(transaction.amount) / 100:.2f}",
        "text": transaction.text,
        "date": transaction.date.isoformat(),
        "category": transaction.category or "",
        "account": transaction.account,
        "note": transaction.note,
    }


def matches(transaction, filters):
    category = transaction.category or (UNCATEGORISED if transaction.needs_category else "")
    return (
        filters["q"].casefold() in f"{transaction.text} {transaction.note}".casefold()
        and filters["kind"] in ("", transaction.kind)
        and filters["category"] in ("", category)
        and filters["account"] in ("", transaction.account)
    )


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
    store = Store()

    app.jinja_env.trim_blocks = app.jinja_env.lstrip_blocks = True
    app.jinja_env.filters.update(money=money, long_date=long_date, month_name=month_name)
    app.jinja_env.globals.update(
        csrf_token=csrf_token, hemma_asset=hemma_asset, percent=percent,
        ACCOUNTS=ACCOUNTS, CATEGORIES=CATEGORIES, KINDS=KINDS, MONTHS=MONTHS,
        UNCATEGORISED=UNCATEGORISED, KIND_OPTIONS=KIND_OPTIONS,
        ACCOUNT_OPTIONS=ACCOUNT_OPTIONS, CATEGORY_GROUPS=CATEGORY_GROUPS,
    )

    @app.before_request
    def read_month():
        month = request.args.get("month")
        # Kept in the links between pages, but only when the visitor chose one.
        g.chosen_month = month if month in MONTHS else None
        g.month = g.chosen_month or MONTHS[-1]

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

    def find(transaction_id):
        return store.get(transaction_id) or abort(404, "There is no such transaction.")

    @app.get("/")
    def overview():
        return render_template(
            "overview.html",
            totals=store.totals(g.month),
            uncategorised=sum(t.needs_category for t in store.transactions(g.month)),
            budget=store.budget(g.month)[:3],
        )

    @app.get("/transactions")
    def transactions():
        filters = {name: request.args.get(name, "").strip() for name in FILTERS}
        sort = request.args.get("sort", "date")
        if sort not in SORTS:
            sort = "date"
        default_direction = "desc" if sort == "date" else "asc"
        direction = request.args.get("direction", default_direction)
        if direction not in ("asc", "desc"):
            direction = default_direction

        in_month = store.transactions(g.month)
        found = sorted(
            (t for t in in_month if matches(t, filters)),
            key=SORTS[sort], reverse=direction == "desc",
        )
        pages = max(1, -(-len(found) // PAGE_SIZE))
        page = min(max(request.args.get("page", 1, type=int), 1), pages)
        start = (page - 1) * PAGE_SIZE
        rows = found[start:start + PAGE_SIZE]

        def list_url(**changes):
            """This list with some of its parameters changed. None removes one."""
            current = {**filters, "sort": sort, "direction": direction, "month": g.chosen_month}
            values = {name: value for name, value in {**current, **changes}.items() if value}
            return url_for("transactions", **values)

        # Headings by date only make sense when the list is in date order.
        by_date = [
            (day, list(group))
            for day, group in groupby(rows, key=lambda t: t.date if sort == "date" else None)
        ]
        return render_template(
            "transactions.html",
            rows=rows, by_date=by_date, total=len(found), start=start, page=page, pages=pages,
            filters=filters, sort=sort, direction=direction, list_url=list_url,
            uncategorised=sum(t.needs_category for t in in_month),
        )

    @app.get("/transactions/<int:transaction_id>")
    def transaction(transaction_id):
        return render_template("transaction.html", transaction=find(transaction_id))

    def edit_form(existing=None, values=None):
        errors = {}
        if request.method == "POST":
            values = {name: request.form.get(name, "").strip() for name in form_values()}
            valid, errors = validate(values)
            if valid:
                saved = store.update(existing.id, **valid) if existing else store.add(**valid)
                flash("The transaction is saved.", "positive")
                return redirect(url_for("transaction", transaction_id=saved.id))
        page = render_template(
            "transaction_form.html", existing=existing, values=values, errors=errors,
            first_day=FIRST_DAY, last_day=LAST_DAY,
        )
        return page, 422 if errors else 200

    @app.route("/transactions/new", methods=["GET", "POST"])
    def new_transaction():
        copied = store.get(request.args.get("copy", 0, type=int))
        values = form_values(copied)
        if request.args.get("kind") in KINDS:
            values["kind"] = request.args["kind"]
        return edit_form(values=values)

    @app.route("/transactions/<int:transaction_id>/edit", methods=["GET", "POST"])
    def edit_transaction(transaction_id):
        existing = find(transaction_id)
        return edit_form(existing, form_values(existing))

    @app.route("/transactions/<int:transaction_id>/delete", methods=["GET", "POST"])
    def delete_transaction(transaction_id):
        return delete([find(transaction_id)])

    # The list sends the selected ids here with GET, and the page posts them back.
    @app.route("/transactions/delete", methods=["GET", "POST"])
    def delete_transactions():
        ids = dict.fromkeys(request.values.getlist("id", type=int))
        return delete([t for t in map(store.get, ids) if t])

    def delete(selected):
        if not selected:
            flash("Select the transactions to delete first.", "info")
            return redirect(url_for("transactions"))
        if request.method == "GET":
            return render_template("delete.html", transactions=selected)
        for item in selected:
            store.delete(item.id)
        count = len(selected)
        flash("1 transaction is deleted." if count == 1 else f"{count} transactions are deleted.", "positive")
        return redirect(url_for("transactions", month=selected[0].month))

    @app.get("/budget")
    def budget():
        rows = store.budget(g.month)
        return render_template(
            "budget.html",
            rows=rows,
            planned=sum(row["budget"] for row in rows),
            spent=sum(row["spent"] for row in rows),
            over=[row for row in rows if row["left"] < 0],
            uncategorised=store.spent(g.month)[None],
        )

    @app.get("/savings")
    def savings():
        goals = store.goals()
        return render_template(
            "savings.html", goals=goals, saved=sum(goal["saved"] for goal in goals),
            deposits=store.deposits()[:5],
        )

    @app.get("/analytics")
    def analytics():
        history = [(month, store.totals(month)) for month in MONTHS]
        position = MONTHS.index(g.month)
        spent = store.spent(g.month)
        return render_template(
            "analytics.html",
            history=history,
            totals=store.totals(g.month),
            previous=history[position - 1] if position else None,
            spent=sorted(
                ((CATEGORIES.get(key), amount) for key, amount in spent.items() if amount),
                key=lambda item: item[1], reverse=True,
            ),
        )

    @app.get("/settings")
    def settings():
        kind = request.args.get("kind")
        if kind not in KINDS:
            kind = "expense"
        used = [t.category for t in store.transactions()]
        return render_template(
            "settings.html", kind=kind,
            categories=[(c, used.count(c.key)) for c in CATEGORIES.values() if c.kind == kind],
        )

    @app.get("/more")
    def more():
        return render_template("more.html")

    return app


if __name__ == "__main__":
    create_app().run(host="127.0.0.1", port=5057, debug=False)
