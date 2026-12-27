"""Shopping: one list where things are added and ticked off."""

from dataclasses import dataclass, replace

from flask import Blueprint, flash, redirect, render_template, request, url_for


@dataclass(frozen=True)
class Item:
    id: int
    name: str
    bought: bool = False


SAMPLE = (
    ("Milk", True), ("Bread", True), ("Apples", True), ("Oat flakes", False),
    ("Potatoes", False), ("Dish soap", False), ("Light bulbs", False), ("Candles", False),
)


class Store:
    def __init__(self):
        self._items = [Item(number, *item) for number, item in enumerate(SAMPLE, 1)]
        self._next_id = len(SAMPLE) + 1

    def all(self):
        return list(self._items)

    def add(self, name):
        self._items.append(Item(self._next_id, name))
        self._next_id += 1

    def set_bought(self, ids):
        self._items = [replace(item, bought=item.id in ids) for item in self._items]

    def remove_bought(self):
        self._items = [item for item in self._items if not item.bought]


def create_blueprint(store):
    pages = Blueprint("shopping", __name__, url_prefix="/shopping")

    def show(name="", error=None):
        items = store.all()
        return render_template(
            "shopping/index.html", items=items, bought=sum(item.bought for item in items),
            name=name, error=error,
        )

    @pages.get("/")
    def index():
        return show()

    @pages.post("/")
    def save():
        store.set_bought(set(request.form.getlist("bought", type=int)))
        flash("The list is saved.", "positive")
        return redirect(url_for("shopping.index"))

    @pages.post("/add")
    def add():
        name = request.form.get("name", "").strip()
        if not name or len(name) > 60:
            return show(name, "Enter what to buy, with at most 60 characters."), 422
        store.add(name)
        return redirect(url_for("shopping.index"))

    @pages.route("/clear", methods=["GET", "POST"])
    def clear():
        if request.method == "GET":
            return render_template("shopping/clear.html", items=[i for i in store.all() if i.bought])
        store.remove_bought()
        flash("The bought things are removed.", "positive")
        return redirect(url_for("shopping.index"))

    return pages
