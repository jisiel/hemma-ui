"""Budget: a month at a time, with limits, progress and charts."""

from dataclasses import dataclass
from datetime import date

from flask import Blueprint, render_template, request

NBSP = "\N{NO-BREAK SPACE}"
MINUS = "\N{MINUS SIGN}"


@dataclass(frozen=True)
class Category:
    name: str
    icon: str
    tone: str
    limit: int
    spent: tuple  # One sum for each month


MONTHS = ("2026-09", "2026-10", "2026-11", "2026-12")
CATEGORIES = (
    Category("Housing", "home", "negative", 9000, (8500, 8500, 8500, 9140)),
    Category("Transport", "car", "info", 1200, (890, 890, 890, 890)),
    Category("Food", "cart", "positive", 6000, (5310, 5875, 5120, 4250)),
    Category("Leisure", "ticket", "violet", 1800, (640, 480, 1495, 1635)),
)


def money(amount):
    text = f"{abs(amount):,}".replace(",", NBSP)
    return f"{MINUS if amount < 0 else ''}{text}{NBSP}kr"


def month_name(month):
    return f"{date.fromisoformat(month + '-01'):%B %Y}"


def rows(month):
    position = MONTHS.index(month)
    return [
        {"category": c, "spent": c.spent[position], "left": c.limit - c.spent[position]}
        for c in CATEGORIES
    ]


def create_blueprint():
    pages = Blueprint("budget", __name__, url_prefix="/budget")

    @pages.get("/")
    def index():
        month = request.args.get("month")
        if month not in MONTHS:
            month = MONTHS[-1]
        shown = rows(month)
        history = [(name, sum(c.spent[i] for c in CATEGORIES)) for i, name in enumerate(MONTHS)]
        position = MONTHS.index(month)
        return render_template(
            "budget/index.html",
            months=MONTHS, month=month, rows=shown, history=history,
            limit=sum(c.limit for c in CATEGORIES), spent=history[position][1],
            previous=history[position - 1] if position else None,
            over=[row for row in shown if row["left"] < 0],
        )

    return pages
