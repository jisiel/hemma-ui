"""Renders every macro in a small app, with the files that an app would copy."""

import importlib.util
import os
import re
import shutil
import sys
import tempfile
import unittest
from html.parser import HTMLParser
from pathlib import Path
from unittest import mock

from flask import Flask, render_template_string

HERE = Path(__file__).resolve().parent
DIST = HERE.parent / "dist"
sys.path.insert(0, str(HERE))

import hemma_ui  # noqa: E402

IMPORTS = "".join(
    f'{{% from "hemma/{file}.html" import {names} %}}'
    for file, names in {
        "core": "icon, button, status_label, status_mark, dot, banner",
        "forms": "csrf_field, field, input, textarea, select, checkbox, switch, task, segmented_control, theme_setting, file_upload, error_summary, confirm_dialog",
        "figures": "page_header, summary, calculation, key_figures, progress, progress_row, tool_item",
        "navigation": "brand, nav, page_nav, sidebar_toggle, tab_bar, month_picker, menu, menu_link, pagination, sort_heading",
    }.items()
)

PAGE = '{% extends "base.html" %}' + IMPORTS + """
{% set section = "other" %}{% set hue = "clay" %}
{% block title %}Everything{% endblock %}
{% block header %}{{ page_header("Sort", text=name, action=button("Add", "plus", href="/"), back=("Home", "/")) }}{% call summary("5 left", 2, "overdue", name, "2 overdue", "disc") %}{{ calculation([("Limit", 7), ("Left", 5)]) }}{% endcall %}{% endblock %}
{% block content %}
{{ button("Go", "plus", href="/", icon_after="chevron-right") }}
{{ status_label("Done", "positive", "check") }}{{ dot("blue") }}{{ status_mark("done") }}{{ status_mark() }}{{ status_mark("late") }}{{ status_mark("started") }}{{ status_label("Imported", None) }}
{{ banner("Saved", "All is well.", dismissible=True) }}
{% call banner("Next", prominent=True) %}{{ button("Show", variant="secondary", href="/") }}{% endcall %}
{{ key_figures([("Left", 5)]) }}
<ul>{{ progress_row("Heating", 5, 4, "1 over", "5 of 4", "green") }}{{ progress_row("Empty", 0, 0, "Nothing yet") }}</ul>
<ul class="hm-tool-list">{{ tool_item("Meals", "food", "clay", "Pasta", "Robin cooks", "/") }}</ul>
{{ month_picker(["2026-11", "2026-12"], "2026-12", "overview") }}
{% call menu("Actions") %}{{ menu_link("Delete", "trash", "/", danger=True) }}{% endcall %}
{{ pagination(1, 10, 21, next="/?page=2") }}
<table><tr>{{ sort_heading("due", "Due", "due-asc", list_url) }}</tr></table>
{% set items = [("a", "A", "home", "/"), None, ("m", "Meals", "food", "/m", [("m", "This week", "/m"), ("s", "Shopping", "/s")])] %}{{ nav(items, "s") }}{{ page_nav(items, "s") }}
<form method="post">
  {{ csrf_field() }}{{ error_summary({"title": "Enter a title."}) }}
  {{ input("title", "Title", name, hint="Short", error="Enter a title.", suffix="min") }}
  {{ textarea("note", "Note", optional=True) }}
  {{ select("room", "Room", "b", [("a", "A"), ("b", "B")], groups=[("More", ["C", "D"])], optional=True, attrs={"required": ""}) }}
  {{ checkbox("insured", "Insured", True, hint="Against theft") }}
  {{ switch("remind", "Remind me", True) }}{{ task("done", 7, "Water the plants", True, hint=name) }}
  {{ segmented_control("status", "Status", [("x", "X"), ("y", "Y")], "x") }}{{ theme_setting() }}{{ theme_setting("dark", "saved_theme") }}
  {{ file_upload("photo", "Photo", hint="At most 5 MB", accept="image/*", error="Too big") }}
</form>
{% endblock %}
{% block dialogs %}{{ confirm_dialog("confirm", "Delete?", "will be deleted.", "Delete") }}{% endblock %}
"""


class Elements(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.found = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        self.found.append((tag, dict(attrs)))


class StartTest(unittest.TestCase):
    """Follows "Start an app" in the README."""

    def test_the_steps_give_an_app_that_works(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        root = Path(folder.name)
        shutil.copytree(DIST, root / "static" / "vendor" / "hemma-ui")
        for name in ("static", "templates"):
            shutil.copytree(HERE / name, root / name, dirs_exist_ok=True)
        readme = (HERE / "README.md").read_text("utf-8")
        for name, language in (("app.py", "python"), ("templates/overview.html", "html")):
            (root / name).write_text(re.search(rf"```{language}\n(.*?)```", readme, re.S)[1], "utf-8")

        spec = importlib.util.spec_from_file_location("started_app", root / "app.py")
        module = importlib.util.module_from_spec(spec)
        with mock.patch.dict(sys.modules, started_app=module), mock.patch.dict(os.environ, SECRET_KEY="test"):
            spec.loader.exec_module(module)
        client = module.app.test_client()
        token = re.search(r'name="csrf_token" value="([^"]+)"', client.get("/").text)[1]
        empty = client.post("/", data={"csrf_token": token, "name": " "})
        self.assertEqual(empty.status_code, 422)
        self.assertIn('id="name-error"', empty.text)
        saved = client.post("/", data={"csrf_token": token, "name": "Fern"}, follow_redirects=True)
        self.assertIn("The plant was saved.", saved.text)


class MacroTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        folder = tempfile.TemporaryDirectory()
        cls.addClassCleanup(folder.cleanup)
        shutil.copytree(DIST, Path(folder.name) / "vendor" / "hemma-ui")
        shutil.copy(HERE / "static" / "app.css", folder.name)
        app = Flask(__name__, template_folder=HERE / "templates", static_folder=folder.name, static_url_path="/static")
        app.config["SECRET_KEY"] = "test"
        hemma_ui.init_app(app)

        @app.route("/", methods=["GET", "POST"])
        def overview():
            return render_template_string(
                PAGE, name="<b>Name</b>", list_url=lambda **values: "/?" + "&".join(values.values()),
            )

        cls.app = app

    def setUp(self):
        self.client = self.app.test_client()

    def test_every_macro_is_rendered(self):
        defined = set()
        for path in (HERE / "templates" / "hemma").glob("*.html"):
            defined |= set(re.findall(r"{% macro (\w+)", path.read_text("utf-8")))
        internal = {"nav_link", "select_option", "described", "label_text", "messages", "month_step", "page_step"}
        self.assertEqual(defined - internal, set(re.findall(r"\w+", IMPORTS)) & defined)
        self.assertEqual(self.client.get("/").status_code, 200)

    def test_html_is_sound(self):
        html = self.client.get("/").text
        elements = Elements(html).found
        ids = [attrs["id"] for _, attrs in elements if "id" in attrs]
        self.assertEqual(len(ids), len(set(ids)))
        symbols = set(re.findall(r'<symbol id="([^"]+)"', (DIST / "icons.svg").read_text("utf-8")))
        for tag, attrs in elements:
            self.assertFalse([name for name in attrs if name == "style" or name.startswith("on")], tag)
            if tag == "use":
                self.assertIn(attrs["href"].partition("#")[2], symbols)
            for name in ("for", "aria-describedby", "aria-labelledby"):
                for target in (attrs.get(name) or "").split():
                    self.assertIn(target, ids)
        self.assertTrue(html.lstrip().lower().startswith("<!doctype html>"), html[:80])
        self.assertNotIn("<b>", html)
        self.assertNotRegex(html, r"https?:|[\"'(]//")

    def test_progress_over_the_limit(self):
        source = '{% from "hemma/figures.html" import progress %}{{ progress(9140, 9000) }}{{ progress(1, 0) }}'
        with self.app.test_request_context():
            html = render_template_string(source)
        self.assertEqual(html.count("<progress"), 1)
        self.assertIn("hm-progress--over", html)
        self.assertIn('value="9000"', html)

    def test_the_menus_are_the_same_and_the_open_app_shows_its_pages(self):
        base = (HERE / "templates" / "base.html").read_text("utf-8")
        apps = '"home", home),\n  ("meals", "Meals", "food", "/m", [("meals", "This week", "/m"), ("shopping", "Shopping", "/s")]),\n  ("budget", "Budget", "pie", "/b"),\n]'
        with self.app.test_request_context():
            page = self.app.jinja_env.from_string(base.replace('"home", home),\n]', apps))
            inside, outside = page.render(section="shopping"), page.render(section="budget")
        sidebar, tabs = inside.split("</aside>")[0], inside.split('class="hm-tab-bar"')[1]
        self.assertEqual([sidebar.count("aria-current"), tabs.count("aria-current")], [1, 1])
        self.assertIn("Shopping", sidebar)
        self.assertNotIn("This week", sidebar)
        for name in ("Home", "Meals", "Budget"):
            self.assertIn(name, tabs)
        self.assertNotIn("Shopping", tabs)
        self.assertIn('href="/s" aria-current="page">Shopping', inside.split("<main")[1].split("</main>")[0])
        self.assertNotIn("hm-segmented-control--pages", outside)

    def test_a_page_outside_the_navigation_marks_no_page(self):
        html = self.client.get("/").text
        self.assertNotIn("aria-current", html.split("</aside>")[0])
        self.assertNotIn("aria-current", html.split('class="hm-tab-bar"')[1].split("</nav>")[0])

    def test_a_separator_is_left_out_of_the_tab_bar(self):
        base = (HERE / "templates" / "base.html").read_text("utf-8")
        with self.app.test_request_context():
            page = self.app.jinja_env.from_string(base.replace('"home", home),\n]', '"home", home),\n  None,\n]')).render()
        self.assertEqual(page.count('class="hm-tab-bar__link"'), 1)

    def test_the_hue_of_a_page_is_on_the_body(self):
        self.assertIn('<body class="hm-body hm-hue-clay">', self.client.get("/").text)
        self.assertNotIn("hm-hue-", self.client.get("/missing").text)

    def test_library_files_are_found(self):
        for tag, attrs in Elements(self.client.get("/").text).found:
            address = attrs.get("src") or (attrs.get("href") if tag == "link" else None)
            if address:
                with self.client.get(address) as response:
                    self.assertEqual(response.status_code, 200, address)

    def test_forms_need_the_token(self):
        self.assertEqual(self.client.post("/").status_code, 400)
        token = re.search(r'name="csrf_token" value="([^"]+)"', self.client.get("/").text)[1]
        self.assertEqual(self.client.post("/", data={"csrf_token": "wrong"}).status_code, 400)
        self.assertEqual(self.client.post("/", data={"csrf_token": token}).status_code, 200)

    def test_errors_and_headers(self):
        for path, status in (("/", 200), ("/missing", 404)):
            response = self.client.get(path)
            self.assertEqual(response.status_code, status)
            self.assertEqual(response.headers["Content-Security-Policy"], hemma_ui.CSP)
        self.assertIn("Go to the start page", response.text)


if __name__ == "__main__":
    unittest.main()
