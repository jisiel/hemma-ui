# Jinja macros

Thin macros that write the HTML of the components, and a base template with the whole frame. They are the same for Flask and Django, and work in any framework that can use Jinja. They are not needed to use Hemma UI: in every other case, copy the HTML from `COMPONENTS.md`.

- [Hemma UI in Flask](flask.md)
- [Hemma UI in Django](django.md)

In the zip file of a release this text is `MACROS.md`, and the two guides are `FLASK.md` and `DJANGO.md`. In the source code they are all in `jinja/`.

For another framework, the templates need `hemma_asset`, `csrf_token`, `url_for` and `get_flashed_messages`, and `csrf_field_name` if the form protection expects another name than `csrf_token`. `hemma_ui_django.py` shows how to add them.

## Other languages

Every text that the macros write by themselves, such as "(optional)" and "Previous month", is in `templates/hemma_texts.html`, in English. Change the right side of each row. The file belongs to the app, like `base.html`, and is kept when Hemma UI is updated. A text that is not in it is written in English.

## Macros

| File | Macros |
| --- | --- |
| `hemma/core.html` | `icon`, `button`, `status_label`, `status_mark`, `dot`, `banner` |
| `hemma/forms.html` | `csrf_field`, `field`, `input`, `textarea`, `select`, `checkbox`, `switch`, `task`, `segmented_control`, `theme_setting`, `theme_toggle`, `file_upload`, `error_summary`, `confirm_dialog` |
| `hemma/figures.html` | `page_header`, `summary`, `calculation`, `key_figures`, `progress`, `progress_row`, `tool_item` |
| `hemma/navigation.html` | `brand`, `nav`, `page_nav`, `sidebar_toggle`, `tab_bar`, `month_picker`, `step_picker`, `menu`, `menu_link`, `pagination`, `sort_heading` |

- Imported macros see neither the values given to a page nor those from context processors. Give them what they need as arguments.
- `attrs` takes further attributes as a dictionary, for example `attrs={"required": ""}`.
- `nav`, `page_nav` and `tab_bar` take `(key, label, icon, address)` items and the key of the current page. `None` draws a separator in `nav`. An app with several pages has them last, first itself, as in `("budget", "Budget", "pie", "/budget", [("budget", "Overview", "/budget"), ("import", "Import", "/budget/import")])`. `nav` shows the others below the app, and `page_nav` shows them all at the top of the page on small screens and when the sidebar is collapsed. A page whose key is not in the items marks none.
- `month_picker(months, current, endpoint)` takes months such as `"2026-12"`, from one year or several. The view named by `endpoint` gets the chosen one as `month`. If the addresses look another way, leave out `endpoint` and give a dictionary, as in `month_picker({"2026-11": "/budget?m=2026-11", "2026-12": "/budget?m=2026-12"}, "2026-12")`. The two arrows go to the months beside it that you gave. `previous` and `next` take addresses of other months.
- `step_picker("Week", "Week 53, 28 Dec – 3 Jan", previous=("Previous week", address), next=("Next week", address))` goes a week or a day at a time. Leave out `previous` or `next` where there is nothing more.
- `checkbox(name, label, checked, hint=…)` suits a setting that is on or off. The browser sends nothing for a box that is not ticked.
- `sort_heading(key, label, sort, list_url)` takes the current order as one value, such as `"due-desc"`, and calls `list_url(sort="due-asc")` for the address of the sorted list. In a Django view that is `"list_url": lambda **query: f"{request.path}?{urlencode(query)}"`, with `urlencode` from `urllib.parse`. Add the filters that are in use to `query`.
- `theme_setting()` keeps the choice in the browser. To keep it on the server, write `data-theme` on the html element in `base.html` and put `theme_setting(current)` in a form.
- `theme_toggle()` is one icon button for the top app bar or the sidebar. It keeps the choice in the browser.
- A page starts with `page_header` in `{% block header %}`, so that messages come after it. An overview has `summary` first in `{% block content %}`, see "Two kinds of page" in `GUIDE.md`.
- `page_header("Budget", action=button("Add expense", "plus", href=…))`, or `page_header("42 purchases to sort", text="136 of 178 were sorted by themselves", back=("Budget", url_for("budget")))` on a page under another one.
- `summary("2 595 kr left", "17 905", "kr spent", label="December")` has the fact of the disc as its second and third argument. Add `share=91` when the fact is a share of a whole, for a ring around it. Put `calculation([("Limit", …), ("Spent", …), ("Left", …)])` in a `{% call %}` to show how the answer was worked out.
- `{% set hue = "clay" %}` in a page gives it the colour of its tool. Write it outside the blocks, like `section`.
- `progress_row(label, value, max, text, detail="", hue="blue", href=None)` goes in a `<ul class="hm-progress-list">`. The text is required and says the same as the bar, for example "3 of 5 done". With `href` the whole row opens that page. A lone `progress(value, max)` needs such a text beside it, and an element around it with a class such as `hm-hue-blue`.
- `tool_item(name, icon_name, hue, fact, detail, href)` goes in a `<ul class="hm-tool-list">` on the start page.
- `task(name, value, label, checked, hint=…)` goes in a `<li>` of an `hm-list`. See "Things to do" under Checkbox in `COMPONENTS.md`.
- `switch(name, label, checked)` is for a setting that applies at once. Put `data-hm-submit-on-change` on its form, which then sends it.
- `field`, `menu` and `banner` can be used with `{% call %}` to put content inside them.
- A message from `flash` or `messages` is only a text. To offer Undo, keep what was deleted in the session instead, give it to the page once, and show it first in `{% block content %}`:

```html
{% if deleted %}
{% call banner(deleted, tone="positive", icon_name="success", attrs={"role": "status"}) %}
<form method="post" action="/bookings/undo">{{ csrf_field() }}{{ button("Undo", variant="secondary") }}</form>
{% endcall %}
{% endif %}
```
- `confirm_dialog(id, title, text, confirm, dismiss="Cancel", icon_name="trash")` is opened by a link with `data-hm-dialog-open`, `data-hm-action` and `data-hm-slot-name`. Without script the link leads to a page that asks the same question.

The other components have no macro: copy their HTML from `COMPONENTS.md`. A macro is worth writing when an app repeats the same HTML.

## Test the macros

The test also follows the steps in both guides. It is in the repository of Hemma UI, not in the app.

```
pip install flask django
python -m unittest discover -s jinja
```
