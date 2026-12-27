"""Tasks: a list with filters, sorting, paging, a form and deletion.

The data is invented and kept in memory, so a restart brings it back.
"""

from dataclasses import dataclass, replace
from datetime import date
from itertools import groupby

from flask import Blueprint, abort, flash, redirect, render_template, request, url_for

# The sample data belongs to this day, so that the pages look the same every time.
TODAY = date(2026, 12, 21)
FIRST_DAY = date(2026, 12, 1)
LAST_DAY = date(2027, 12, 31)
PAGE_SIZE = 10
UNASSIGNED = "none"


@dataclass(frozen=True)
class Choice:
    name: str
    icon: str
    tone: str


ROOMS = {
    "kitchen": Choice("Kitchen", "food", "accent"),
    "bathroom": Choice("Bathroom", "water", "info"),
    "garden": Choice("Garden", "sprout", "violet"),
    "garage": Choice("Garage", "car", "neutral"),
    "home": Choice("Whole home", "home", "positive"),
}
STATUSES = {
    "todo": Choice("To do", "flag", "info"),
    "doing": Choice("Started", "clock", "accent"),
    "done": Choice("Done", "check", "positive"),
}
OVERDUE = Choice("Overdue", "warning", "negative")
PEOPLE = {"kim": "Kim", "robin": "Robin"}


@dataclass(frozen=True)
class Task:
    id: int
    due: date
    title: str
    room: str
    person: str | None
    status: str
    minutes: int
    note: str = ""

    @property
    def overdue(self):
        return self.status != "done" and self.due < TODAY


# Month, day, title, room, person, status, minutes, note
SAMPLE = (
    (12, 1, "Change the water filter", "kitchen", "kim", "done", 15, ""),
    (12, 3, "Rake the leaves", "garden", "robin", "done", 60, ""),
    (12, 4, "Clean the drain", "bathroom", "kim", "done", 20, ""),
    (12, 6, "Put up the lights", "home", "robin", "done", 45, ""),
    (12, 8, "Change to winter tyres", "garage", "kim", "done", 60, ""),
    (12, 10, "Defrost the freezer", "kitchen", "robin", "done", 90, ""),
    (12, 12, "Test the smoke alarms", "home", "kim", "done", 10, ""),
    (12, 14, "Sort the recycling", "garage", "robin", "done", 20, ""),
    (12, 17, "Fix the dripping tap", "bathroom", None, "todo", 40, "The tap at the basin"),
    (12, 19, "Clean the oven", "kitchen", "robin", "doing", 45, "Let it cool first"),
    (12, 21, "Water the plants", "home", "kim", "todo", 20, ""),
    (12, 21, "Take out the paper", "kitchen", None, "todo", 5, ""),
    (12, 22, "Wash the towels", "bathroom", "robin", "todo", 15, ""),
    (12, 23, "Clear the path", "garden", "kim", "todo", 30, ""),
    (12, 23, "Bake for the holidays", "kitchen", "robin", "todo", 120, ""),
    (12, 27, "Fill the bird feeder", "garden", None, "todo", 5, ""),
    (12, 28, "Vacuum all floors", "home", "kim", "todo", 40, ""),
    (12, 29, "Tidy the tool shelf", "garage", "robin", "todo", 35, ""),
    (12, 30, "Order firewood", "garden", None, "todo", 10, ""),
    (12, 31, "Plan the meals", "kitchen", "kim", "todo", 25, ""),
    (12, 31, "Descale the kettle", "kitchen", None, "todo", 10, ""),
)


class Store:
    def __init__(self):
        self._tasks = {}
        self._next_id = 1
        for month, day, title, room, person, status, minutes, note in SAMPLE:
            self.add(
                due=date(2026, month, day), title=title, room=room, person=person,
                status=status, minutes=minutes, note=note,
            )

    def add(self, **values):
        task = Task(id=self._next_id, **values)
        self._tasks[task.id] = task
        self._next_id += 1
        return task

    def get(self, task_id):
        return self._tasks.get(task_id)

    def update(self, task_id, **values):
        self._tasks[task_id] = replace(self._tasks[task_id], **values)
        return self._tasks[task_id]

    def delete(self, task_id):
        self._tasks.pop(task_id, None)

    def all(self):
        """The one that is due first comes first."""
        return sorted(self._tasks.values(), key=lambda task: (task.due, task.id))


FILTERS = ("q", "status", "room", "person")
SORTS = {
    "due": lambda task: (task.due, task.id),
    "title": lambda task: task.title.casefold(),
    "room": lambda task: ROOMS[task.room].name,
    "minutes": lambda task: task.minutes,
}

# Choices for the form controls, as (value, text) pairs.
STATUS_OPTIONS = [(key, status.name) for key, status in STATUSES.items()]
ROOM_OPTIONS = [(key, room.name) for key, room in ROOMS.items()]
PERSON_OPTIONS = list(PEOPLE.items())


def matches(task, filters):
    return (
        filters["q"].casefold() in f"{task.title} {task.note}".casefold()
        and (filters["status"] in ("", task.status) or filters["status"] == "overdue" and task.overdue)
        and filters["room"] in ("", task.room)
        and filters["person"] in ("", task.person or UNASSIGNED)
    )


def validate(form):
    """Returns the values to store and an error message for each bad field."""
    errors = {}
    if not form["title"]:
        errors["title"] = "Enter what to do."
    elif len(form["title"]) > 80:
        errors["title"] = "Use at most 80 characters."

    if form["status"] not in STATUSES:
        errors["status"] = "Choose a status."

    try:
        due = date.fromisoformat(form["due"])
    except ValueError:
        due = None
    if due is None or not FIRST_DAY <= due <= LAST_DAY:
        errors["due"] = f"Enter a date from {FIRST_DAY} to {LAST_DAY}."

    text = form["minutes"]
    minutes = int(text) if text.isascii() and text.isdigit() and len(text) <= 3 else 0
    if not minutes:
        errors["minutes"] = "Enter a number of minutes from 1 to 999."

    if form["room"] not in ROOMS:
        errors["room"] = "Choose a room."
    if form["person"] and form["person"] not in PEOPLE:
        errors["person"] = "Choose a person or Anyone."
    if len(form["note"]) > 200:
        errors["note"] = "Use at most 200 characters in the note."

    if errors:
        return None, errors
    return {**form, "due": due, "minutes": minutes, "person": form["person"] or None}, {}


def form_values(task=None):
    if task is None:
        return {
            "title": "", "status": "todo", "due": TODAY.isoformat(), "minutes": "15",
            "room": "home", "person": "", "note": "",
        }
    return {
        "title": task.title, "status": task.status, "due": task.due.isoformat(),
        "minutes": str(task.minutes), "room": task.room, "person": task.person or "",
        "note": task.note,
    }


def create_blueprint(store):
    pages = Blueprint("tasks", __name__, url_prefix="/tasks")

    # Globals, since imported macros do not see the values given to a page.
    pages.record(lambda state: state.app.jinja_env.globals.update(
        ROOMS=ROOMS, STATUSES=STATUSES, OVERDUE=OVERDUE, PEOPLE=PEOPLE, UNASSIGNED=UNASSIGNED,
        STATUS_OPTIONS=STATUS_OPTIONS, ROOM_OPTIONS=ROOM_OPTIONS, PERSON_OPTIONS=PERSON_OPTIONS,
    ))

    def find(task_id):
        return store.get(task_id) or abort(404, "There is no such task.")

    @pages.get("/")
    def index():
        filters = {name: request.args.get(name, "").strip() for name in FILTERS}
        sort = request.args.get("sort")
        if sort not in SORTS:
            sort = "due"
        direction = "desc" if request.args.get("direction") == "desc" else "asc"

        everything = store.all()
        found = sorted(
            (task for task in everything if matches(task, filters)),
            key=SORTS[sort], reverse=direction == "desc",
        )
        last_page = max(1, -(-len(found) // PAGE_SIZE))
        page = min(max(request.args.get("page", 1, type=int), 1), last_page)
        start = (page - 1) * PAGE_SIZE
        rows = found[start:start + PAGE_SIZE]

        def list_url(**changes):
            """This list with some of its parameters changed. None removes one."""
            values = {**filters, "sort": sort, "direction": direction, **changes}
            return url_for("tasks.index", **{name: value for name, value in values.items() if value})

        # Headings by date only make sense when the list is in date order.
        by_date = [
            (day, list(group))
            for day, group in groupby(rows, key=lambda task: task.due if sort == "due" else None)
        ]
        return render_template(
            "tasks/index.html",
            rows=rows, by_date=by_date, total=len(found), start=start, page=page, pages=last_page,
            filters=filters, sort=sort, direction=direction, list_url=list_url,
            overdue=sum(task.overdue for task in everything),
        )

    @pages.get("/<int:task_id>")
    def show(task_id):
        return render_template("tasks/show.html", task=find(task_id))

    def edit_form(existing=None, values=None):
        errors = {}
        if request.method == "POST":
            values = {name: request.form.get(name, "").strip() for name in form_values()}
            valid, errors = validate(values)
            if valid:
                saved = store.update(existing.id, **valid) if existing else store.add(**valid)
                flash("The task is saved.", "positive")
                return redirect(url_for("tasks.show", task_id=saved.id))
        page = render_template(
            "tasks/form.html", existing=existing, values=values, errors=errors,
            first_day=FIRST_DAY, last_day=LAST_DAY,
        )
        return page, 422 if errors else 200

    @pages.route("/new", methods=["GET", "POST"])
    def new():
        return edit_form(values=form_values(store.get(request.args.get("copy", 0, type=int))))

    @pages.route("/<int:task_id>/edit", methods=["GET", "POST"])
    def edit(task_id):
        existing = find(task_id)
        return edit_form(existing, form_values(existing))

    @pages.post("/<int:task_id>/done")
    def finish(task_id):
        store.update(find(task_id).id, status="done")
        flash("The task is done.", "positive")
        return redirect(url_for("tasks.show", task_id=task_id))

    @pages.route("/<int:task_id>/delete", methods=["GET", "POST"])
    def delete(task_id):
        return delete_all([find(task_id)])

    # The list sends the selected ids here with GET, and the page posts them back.
    @pages.route("/delete", methods=["GET", "POST"])
    def delete_selected():
        ids = dict.fromkeys(request.values.getlist("id", type=int))
        return delete_all([task for task in map(store.get, ids) if task])

    def delete_all(selected):
        if not selected:
            flash("Select the tasks to delete first.", "info")
            return redirect(url_for("tasks.index"))
        if request.method == "GET":
            return render_template("tasks/delete.html", tasks=selected)
        for task in selected:
            store.delete(task.id)
        count = len(selected)
        flash("1 task is deleted." if count == 1 else f"{count} tasks are deleted.", "positive")
        return redirect(url_for("tasks.index"))

    return pages
