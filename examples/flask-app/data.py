"""Invented sample data and the in-memory store that serves it.

Amounts are whole hundredths of a krona, so sums are exact. Money that leaves
the account is negative. The store is empty of changes after a restart.
"""

from calendar import monthrange
from dataclasses import dataclass, replace
from datetime import date

UNCATEGORISED = "none"


@dataclass(frozen=True)
class Kind:
    name: str
    icon: str
    tone: str
    sign: int


@dataclass(frozen=True)
class Category:
    key: str
    name: str
    kind: str
    icon: str
    tone: str
    budget: int = 0


@dataclass(frozen=True)
class Goal:
    category: str
    target: int
    opening: int


@dataclass(frozen=True)
class Transaction:
    id: int
    date: date
    text: str
    kind: str
    category: str | None
    account: str
    amount: int
    note: str = ""

    @property
    def month(self):
        return f"{self.date:%Y-%m}"

    @property
    def needs_category(self):
        return self.category is None and self.kind != "transfer"


KINDS = {
    "expense": Kind("Expense", "arrow-down", "negative", -1),
    "income": Kind("Income", "arrow-up", "positive", 1),
    "transfer": Kind("Transfer", "transfer", "info", -1),
}

CATEGORIES = {
    category.key: category
    for category in (
        Category("food", "Food and household", "expense", "cart", "accent", 6_000_00),
        Category("housing", "Housing", "expense", "home", "negative", 9_000_00),
        Category("transport", "Transport", "expense", "car", "info", 1_200_00),
        Category("leisure", "Leisure", "expense", "ticket", "violet", 1_800_00),
        Category("health", "Health", "expense", "heart", "positive", 500_00),
        Category("salary", "Salary", "income", "wallet", "positive"),
        Category("other-income", "Other income", "income", "plus", "positive"),
        Category("holiday", "Holiday", "transfer", "umbrella", "accent"),
        Category("buffer", "Buffer", "transfer", "shield", "positive"),
        Category("education", "Education", "transfer", "education", "info"),
        Category("retirement", "Retirement", "transfer", "sprout", "positive"),
    )
}

# A goal is a transfer category. What was saved before September is its opening.
GOALS = (
    Goal("holiday", 20_000_00, 4_800_00),
    Goal("buffer", 25_000_00, 1_500_00),
    Goal("education", 10_000_00, 0),
    Goal("retirement", 0, 6_400_00),
)

ACCOUNTS = {"everyday": "Everyday account", "shared": "Shared account"}

MONTHS = ("2026-09", "2026-10", "2026-11", "2026-12")
FIRST_DAY = date(2026, 9, 1)
LAST_DAY = date(2026, 12, monthrange(2026, 12)[1])

# Month, day, description, kind, category, account, amount without sign, note
SAMPLE = (
    (9, 25, "Salary", "income", "salary", "everyday", 32_500_00, ""),
    (9, 25, "Holiday savings", "transfer", "holiday", "everyday", 1_800_00, ""),
    (9, 18, "Rent", "expense", "housing", "shared", 8_500_00, ""),
    (9, 16, "Bus pass", "expense", "transport", "everyday", 890_00, ""),
    (9, 12, "Grocery store", "expense", "food", "shared", 2_310_50, ""),
    (9, 5, "Café", "expense", "leisure", "everyday", 142_00, ""),
    (10, 25, "Salary", "income", "salary", "everyday", 32_500_00, ""),
    (10, 25, "Holiday savings", "transfer", "holiday", "everyday", 1_800_00, ""),
    (10, 18, "Rent", "expense", "housing", "shared", 8_500_00, ""),
    (10, 16, "Bus pass", "expense", "transport", "everyday", 890_00, ""),
    (10, 14, "Dentist", "expense", "health", "everyday", 950_00, ""),
    (10, 10, "Grocery store", "expense", "food", "shared", 3_875_00, ""),
    (11, 30, "Holiday savings", "transfer", "holiday", "everyday", 1_800_00, ""),
    (11, 25, "Salary", "income", "salary", "everyday", 32_500_00, ""),
    (11, 20, "Winter coat", "expense", "leisure", "everyday", 1_495_00, ""),
    (11, 18, "Rent", "expense", "housing", "shared", 8_500_00, ""),
    (11, 16, "Bus pass", "expense", "transport", "everyday", 890_00, ""),
    (11, 7, "Grocery store", "expense", "food", "shared", 5_120_00, ""),
    (12, 28, "Bakery", "expense", None, "everyday", 86_00, ""),
    (12, 27, "Grocery store", "expense", "food", "shared", 498_00, ""),
    (12, 25, "Salary", "income", "salary", "everyday", 34_000_00, ""),
    (12, 25, "Holiday savings", "transfer", "holiday", "everyday", 1_800_00, ""),
    (12, 25, "Buffer savings", "transfer", "buffer", "everyday", 3_000_00, ""),
    (12, 23, "Flower shop", "expense", None, "everyday", 129_00, ""),
    (12, 22, "Cinema", "expense", "leisure", "everyday", 240_00, "Two tickets"),
    (12, 21, "Grocery store", "expense", "food", "shared", 845_50, "Food for the week"),
    (12, 20, "Pharmacy", "expense", "health", "everyday", 189_00, ""),
    (12, 19, "Hardware store", "expense", None, "shared", 349_00, ""),
    (12, 18, "Rent", "expense", "housing", "shared", 8_500_00, "Rent for the flat"),
    (12, 17, "Electricity", "expense", "housing", "shared", 640_00, ""),
    (12, 16, "Bus pass", "expense", "transport", "everyday", 890_00, ""),
    (12, 15, "Grocery store", "expense", "food", "shared", 734_50, ""),
    (12, 13, "Swimming hall", "expense", "leisure", "everyday", 120_00, ""),
    (12, 12, "Café", "expense", "leisure", "everyday", 165_00, ""),
    (12, 11, "Refund", "income", "other-income", "everyday", 299_00, "Returned lamp"),
    (12, 9, "Grocery store", "expense", "food", "shared", 612_00, ""),
    (12, 7, "Library fee", "expense", "leisure", "everyday", 25_00, ""),
    (12, 5, "Grocery store", "expense", "food", "shared", 905_00, ""),
    (12, 3, "Café", "expense", "leisure", "everyday", 85_00, ""),
    (12, 2, "Grocery store", "expense", "food", "shared", 655_00, ""),
)


class Store:
    def __init__(self):
        self._transactions = {}
        self._next_id = 1
        for month, day, text, kind, category, account, amount, note in SAMPLE:
            self.add(
                date=date(2026, month, day), text=text, kind=kind, category=category,
                account=account, amount=amount * KINDS[kind].sign, note=note,
            )

    def add(self, **values):
        transaction = Transaction(id=self._next_id, **values)
        self._transactions[transaction.id] = transaction
        self._next_id += 1
        return transaction

    def get(self, transaction_id):
        return self._transactions.get(transaction_id)

    def update(self, transaction_id, **values):
        self._transactions[transaction_id] = replace(self._transactions[transaction_id], **values)
        return self._transactions[transaction_id]

    def delete(self, transaction_id):
        self._transactions.pop(transaction_id, None)

    def transactions(self, month=None):
        """Newest first."""
        found = [t for t in self._transactions.values() if month in (None, t.month)]
        return sorted(found, key=lambda t: (t.date, t.id), reverse=True)

    def totals(self, month):
        """Income, expenses and their difference. Transfers are neither."""
        transactions = self.transactions(month)
        income = sum(t.amount for t in transactions if t.kind == "income")
        expenses = -sum(t.amount for t in transactions if t.kind == "expense")
        return {"income": income, "expenses": expenses, "result": income - expenses}

    def spent(self, month):
        """Expenses for each category key, with None for the uncategorised."""
        spent = {key: 0 for key, category in CATEGORIES.items() if category.kind == "expense"}
        spent[None] = 0
        for t in self.transactions(month):
            if t.kind == "expense":
                spent[t.category] -= t.amount
        return spent

    def budget(self, month):
        spent = self.spent(month)
        return [
            {"category": c, "spent": spent[c.key], "budget": c.budget, "left": c.budget - spent[c.key]}
            for c in CATEGORIES.values()
            if c.budget
        ]

    def goals(self):
        saved = {goal.category: goal.opening for goal in GOALS}
        for t in self.deposits():
            saved[t.category] -= t.amount
        return [
            {"category": CATEGORIES[g.category], "target": g.target, "saved": saved[g.category]}
            for g in GOALS
        ]

    def deposits(self):
        return [t for t in self.transactions() if t.kind == "transfer"]
