import hashlib
import json
import re
import sys
import unittest
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

from app import CSP, HEMMA_UI_VERSION, VENDOR, create_app, money, parse_amount  # noqa: E402

PAGES = (
    "/", "/?month=2026-09", "/transactions", "/transactions?q=rent&sort=amount&direction=asc",
    "/transactions?category=none", "/transactions?q=nothing-like-this", "/transactions?page=2",
    "/transactions/1", "/transactions/new", "/transactions/new?copy=1", "/transactions/1/edit",
    "/transactions/1/delete", "/transactions/delete?id=1&id=2", "/budget", "/savings",
    "/analytics", "/analytics?month=2026-09", "/settings", "/settings?kind=income", "/more",
)
VALID = {
    "kind": "expense", "amount": "1 234,50", "text": "Bookshop", "date": "2026-12-10",
    "category": "leisure", "account": "everyday", "note": "",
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
            self.client.get("/transactions/new")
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

    def test_figures_add_up(self):
        text = self.client.get("/").text
        self.assertIn(money(34_299_00, False), text)
        self.assertIn(money(-15_668_00, False), text)
        self.assertIn(money(18_631_00, False), text)

    def test_filter_sort_and_pages(self):
        text = self.client.get("/transactions?category=none").text
        self.assertIn("1–3 of 3", text)
        text = self.client.get("/transactions?sort=amount&direction=asc").text
        self.assertLess(text.index(">Rent<"), text.index(">Electricity<"))
        self.assertIn('aria-sort="ascending"', text)
        self.assertIn("21–22 of 22", self.client.get("/transactions?page=99").text)

    def test_save_a_transaction(self):
        response = self.post("/transactions/new", VALID)
        self.assertEqual(response.status_code, 302)
        text = self.client.get(response.location).text
        self.assertIn(money(-1_234_50), text)
        self.assertIn("The transaction is saved.", text)

    def test_text_is_escaped(self):
        response = self.post("/transactions/new", {**VALID, "text": "<b>\"Bold\"</b>"})
        for path in (response.location, "/transactions?q=bold"):
            text = self.client.get(path).text
            self.assertNotIn("<b>", text)
            self.assertIn("&lt;b&gt;", text)

    def test_errors_are_connected_to_their_fields(self):
        response = self.post("/transactions/new", {**VALID, "amount": "ten", "text": "", "category": "salary"})
        self.assertEqual(response.status_code, 422)
        page = Page(response.text)
        controls = {attrs.get("id"): attrs for _, attrs in page.elements}
        summary = [attrs.get("href") for attrs in page.all("a")]
        for name in ("amount", "text", "category"):
            self.assertEqual(controls[name]["aria-invalid"], "true")
            self.assertIn(f"{name}-error", controls[name]["aria-describedby"].split())
            self.assertIn(f"{name}-error", controls)
            self.assertIn(f"#{name}", summary)
        self.assertNotIn("aria-invalid", controls["date"])
        self.assertEqual(controls["amount"]["value"], "ten")

    def test_amounts(self):
        self.assertEqual(parse_amount("845,5"), 845_50)
        self.assertEqual(parse_amount("1 234.50"), 1_234_50)
        for text in ("", "-5", "1.234", "1e3", "٣"):
            self.assertIsNone(parse_amount(text), text)

    def test_csrf_token_is_required(self):
        for path in ("/transactions/new", "/transactions/1/edit", "/transactions/1/delete", "/transactions/delete"):
            with self.subTest(path):
                self.assertEqual(self.post(path, VALID, token=False).status_code, 400)
                self.client.get("/transactions/new")
                self.assertEqual(self.post(path, {**VALID, "csrf_token": "wrong"}, token=False).status_code, 400)
        self.assertEqual(self.client.get("/transactions/1").status_code, 200)

    def test_delete_without_script(self):
        page = self.page("/transactions/1/delete")
        self.assertIn("csrf_token", [attrs.get("name") for attrs in page.all("input")])
        self.assertEqual(self.post("/transactions/1/delete").status_code, 302)
        self.assertEqual(self.client.get("/transactions/1").status_code, 404)

    def test_delete_several(self):
        self.assertIn("Delete 2 transactions?", self.client.get("/transactions/delete?id=1&id=2").text)
        self.assertEqual(self.client.get("/transactions/1").status_code, 200)
        self.assertEqual(self.post("/transactions/delete", {"id": ["1", "2"]}).status_code, 302)
        for transaction_id in (1, 2):
            self.assertEqual(self.client.get(f"/transactions/{transaction_id}").status_code, 404)
        self.assertEqual(self.client.get("/transactions/delete").status_code, 302)

    def test_library_is_unchanged_and_versioned(self):
        manifest = json.loads((VENDOR / "manifest.json").read_text("utf-8"))
        files = {p.relative_to(VENDOR).as_posix() for p in VENDOR.rglob("*") if p.is_file()}
        self.assertEqual(files, {*manifest["files"], "manifest.json"})
        for name, digest in manifest["files"].items():
            self.assertEqual(hashlib.sha256((VENDOR / name).read_bytes()).hexdigest(), digest, name)
        self.assertIn(f"hemma-ui.min.css?v={HEMMA_UI_VERSION}", self.client.get("/").text)


if __name__ == "__main__":
    unittest.main()
