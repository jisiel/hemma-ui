import hashlib
import json
import re
import sys
import unittest
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app import CSP, HEMMA_UI_VERSION, VENDOR, create_app  # noqa: E402
from tools.budget import money  # noqa: E402

PAGES = (
    "/", "/tasks/", "/tasks/?q=oven&sort=minutes&direction=desc", "/tasks/?status=overdue",
    "/tasks/?person=none&room=garden", "/tasks/?q=nothing-like-this", "/tasks/?page=2", "/tasks/1",
    "/tasks/9", "/tasks/new", "/tasks/new?copy=1", "/tasks/1/edit", "/tasks/1/delete",
    "/tasks/delete?id=1&id=2", "/shopping/", "/shopping/clear", "/budget/", "/budget/?month=2026-09",
    "/settings", "/more",
)
VALID = {
    "title": "Paint the fence", "status": "todo", "due": "2026-12-24", "minutes": "90",
    "room": "garden", "person": "", "note": "",
}


class Page(HTMLParser):
    """Collects the elements of a page as (tag, attributes) pairs."""

    def __init__(self, html):
        super().__init__()
        self.elements = []
        self.open_forms = 0
        self.nested_forms = False
        self.inline = []
        self._inside = None
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        self.elements.append((tag, dict(attrs)))
        self._inside = tag
        if tag == "form":
            self.nested_forms |= self.open_forms > 0
            self.open_forms += 1

    def handle_endtag(self, tag):
        self._inside = None
        if tag == "form":
            self.open_forms -= 1

    def handle_data(self, data):
        if self._inside in ("script", "style") and data.strip():
            self.inline.append(data)

    def all(self, tag):
        return [attrs for name, attrs in self.elements if name == tag]


class AppTest(unittest.TestCase):
    def setUp(self):
        self.client = create_app().test_client()

    def page(self, path):
        response = self.client.get(path)
        self.assertEqual(response.status_code, 200, path)
        return Page(response.text)

    def post(self, path, data=None, token=True):
        data = dict(data or {})
        if token:
            self.client.get("/tasks/new")
            with self.client.session_transaction() as session:
                data["csrf_token"] = session["csrf"]
        return self.client.post(path, data=data)

    def test_pages_have_one_heading_and_unique_ids(self):
        for path in PAGES:
            with self.subTest(path):
                page = self.page(path)
                self.assertEqual(len(page.all("h1")), 1)
                self.assertFalse(page.nested_forms)
                ids = [attrs["id"] for _, attrs in page.elements if "id" in attrs]
                self.assertEqual(len(ids), len(set(ids)))

    def test_every_response_has_the_policy(self):
        for path in (*PAGES, "/missing", "/static/vendor/hemma-ui/hemma-ui.min.css"):
            with self.subTest(path), self.client.get(path) as response:
                self.assertEqual(response.headers["Content-Security-Policy"], CSP)

    def test_pages_need_no_other_host_and_nothing_inline(self):
        for path in PAGES:
            with self.subTest(path):
                self.assertNotRegex(self.client.get(path).text, r"https?:|[\"'(]//")
                page = self.page(path)
                self.assertEqual(page.inline, [])
                self.assertEqual(page.all("style"), [])
                for tag, attrs in page.elements:
                    for name in attrs:
                        self.assertFalse(name == "style" or name.startswith("on"), (tag, name))

    def test_every_link_and_icon_exists(self):
        symbols = set(re.findall(r'<symbol id="([^"]+)"', (VENDOR / "icons.svg").read_text("utf-8")))
        seen, queue = set(), ["/"]
        while queue:
            path = queue.pop()
            with self.client.get(path, follow_redirects=True) as response:
                self.assertEqual(response.status_code, 200, path)
                if response.mimetype != "text/html":
                    continue
                page = Page(response.text)
            for attrs in page.all("use"):
                self.assertIn(attrs["href"].partition("#")[2], symbols)
            links = [a.get("href") or a.get("src") for t, a in page.elements if t in ("a", "link", "script", "img")]
            for link in links:
                if link and not link.startswith("#") and link not in seen:
                    seen.add(link)
                    # Every combination of filters and sorting would take too long.
                    if link.count("=") <= 2:
                        queue.append(link)
        self.assertGreater(len(seen), 50)

    def test_overview_collects_the_tools(self):
        text = self.client.get("/").text
        for part in ("8 of 21", "13 tasks left", "2 tasks are overdue", "5 things to buy", money(2_085)):
            self.assertIn(part, text)

    def test_filter_sort_and_pages(self):
        self.assertIn("1–2 of 2", self.client.get("/tasks/?status=overdue").text)
        text = self.client.get("/tasks/?sort=minutes&direction=desc").text
        self.assertLess(text.index(">Bake for the holidays<"), text.index(">Defrost the freezer<"))
        self.assertIn('aria-sort="descending"', text)
        self.assertIn("21–21 of 21", self.client.get("/tasks/?page=99").text)

    def test_save_a_task(self):
        response = self.post("/tasks/new", VALID)
        self.assertEqual(response.status_code, 302)
        text = self.client.get(response.location).text
        self.assertIn("90 min", text)
        self.assertIn("The task is saved.", text)

    def test_finish_a_task(self):
        self.assertIn("Overdue", self.client.get("/tasks/9").text)
        self.assertEqual(self.post("/tasks/9/done").status_code, 302)
        text = self.client.get("/tasks/9").text
        self.assertNotIn("Overdue", text)
        self.assertNotIn("Mark as done", text)

    def test_text_is_escaped(self):
        response = self.post("/tasks/new", {**VALID, "title": "<b>\"Bold\"</b>"})
        self.post("/shopping/add", {"name": "<b>Bold</b>"})
        for path in (response.location, "/tasks/?q=bold", "/shopping/"):
            text = self.client.get(path).text
            self.assertNotIn("<b>", text)
            self.assertIn("&lt;b&gt;", text)

    def test_errors_are_connected_to_their_fields(self):
        response = self.post("/tasks/new", {**VALID, "minutes": "ten", "title": "", "room": "attic"})
        self.assertEqual(response.status_code, 422)
        page = Page(response.text)
        controls = {attrs.get("id"): attrs for _, attrs in page.elements}
        summary = [attrs.get("href") for attrs in page.all("a")]
        for name in ("minutes", "title", "room"):
            self.assertEqual(controls[name]["aria-invalid"], "true")
            self.assertIn(f"{name}-error", controls[name]["aria-describedby"].split())
            self.assertIn(f"{name}-error", controls)
            self.assertIn(f"#{name}", summary)
        self.assertNotIn("aria-invalid", controls["due"])
        self.assertEqual(controls["minutes"]["value"], "ten")

    def test_minutes_must_be_a_short_whole_number(self):
        for text in ("", "0", "-5", "1.5", "1000", "٣", "²"):
            with self.subTest(text):
                self.assertEqual(self.post("/tasks/new", {**VALID, "minutes": text}).status_code, 422)

    def test_csrf_token_is_required(self):
        paths = (
            "/tasks/new", "/tasks/1/edit", "/tasks/1/done", "/tasks/1/delete", "/tasks/delete",
            "/shopping/", "/shopping/add", "/shopping/clear",
        )
        for path in paths:
            with self.subTest(path):
                self.assertEqual(self.post(path, VALID, token=False).status_code, 400)
                self.client.get("/tasks/new")
                self.assertEqual(self.post(path, {**VALID, "csrf_token": "wrong"}, token=False).status_code, 400)
        self.assertEqual(self.client.get("/tasks/1").status_code, 200)

    def test_delete_without_script(self):
        page = self.page("/tasks/1/delete")
        self.assertIn("csrf_token", [attrs.get("name") for attrs in page.all("input")])
        self.assertEqual(self.post("/tasks/1/delete").status_code, 302)
        self.assertEqual(self.client.get("/tasks/1").status_code, 404)

    def test_delete_several(self):
        self.assertIn("Delete 2 tasks?", self.client.get("/tasks/delete?id=1&id=2").text)
        self.assertEqual(self.client.get("/tasks/1").status_code, 200)
        self.assertEqual(self.post("/tasks/delete", {"id": ["1", "2"]}).status_code, 302)
        for task_id in (1, 2):
            self.assertEqual(self.client.get(f"/tasks/{task_id}").status_code, 404)
        self.assertEqual(self.client.get("/tasks/delete").status_code, 302)

    def test_shopping_list(self):
        self.post("/shopping/add", {"name": "Coffee"})
        self.post("/shopping/", {"bought": ["4", "9"]})
        self.assertIn("2 of 9", self.client.get("/shopping/").text)
        self.post("/shopping/clear")
        text = self.client.get("/shopping/").text
        self.assertIn("0 of 7", text)
        self.assertNotIn("Coffee", text)
        self.assertEqual(self.post("/shopping/add", {"name": " "}).status_code, 422)

    def test_budget_follows_the_month(self):
        self.assertIn(money(15_915), self.client.get("/budget/").text)
        text = self.client.get("/budget/?month=2026-09").text
        self.assertIn(money(15_340), text)
        self.assertNotIn("over its limit", text)

    def test_library_is_unchanged_and_versioned(self):
        manifest = json.loads((VENDOR / "manifest.json").read_text("utf-8"))
        files = {p.relative_to(VENDOR).as_posix() for p in VENDOR.rglob("*") if p.is_file()}
        self.assertEqual(files, {*manifest["files"], "manifest.json"})
        for name, digest in manifest["files"].items():
            self.assertEqual(hashlib.sha256((VENDOR / name).read_bytes()).hexdigest(), digest, name)
        self.assertIn(f"hemma-ui.min.css?v={HEMMA_UI_VERSION}", self.client.get("/").text)


if __name__ == "__main__":
    unittest.main()
