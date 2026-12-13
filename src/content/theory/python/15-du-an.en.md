---
title: Final project — a mini expense tracker
summary: Combine everything (variables, conditions, loops, functions, lists, dicts, files, error handling) into one complete program.
chapter: Chapter 4 · Real programs
concept: project
minutes: 10
---

## Goal

Build a terminal **expense tracker** that can:

- Add an expense (name, amount, category).
- List expenses with a total.
- Summarise by category (food, transport…).
- Save to a file so data is still there next time.

## Step 1: Data and helper functions

Each expense is a **dict**; the whole log is a **list**. Run the core:

```python run
expenses = []

def add(name, amount, category):
    expenses.append({"name": name, "amount": amount, "category": category})

def total():
    return sum(e["amount"] for e in expenses)

def by_category():
    result = {}
    for e in expenses:
        result[e["category"]] = result.get(e["category"], 0) + e["amount"]
    return result

add("Bubble tea", 30000, "Food")
add("Petrol", 50000, "Transport")
add("Bánh mì", 20000, "Food")

for i, e in enumerate(expenses, start=1):
    print(f"{i}. {e['name']:<10} {e['amount']:>8,}  [{e['category']}]")
print(f"Total: {total():,}")
for cat, amount in sorted(by_category().items(), key=lambda x: -x[1]):
    print(f"  {cat}: {amount:,}")
```

## Step 2: Saving and loading JSON

```python run
import json

expenses = [{"name": "Bubble tea", "amount": 30000, "category": "Food"}]

def save(file="expenses.json"):
    with open(file, "w", encoding="utf-8") as f:
        json.dump(expenses, f, ensure_ascii=False, indent=2)

def load(file="expenses.json"):
    try:
        with open(file, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []   # no file the first time

save()
print(load())
```

## Step 3: The complete program

Put it together with a menu, `input()` and error handling. Save as `expenses.py` and run it on your computer (or press **Run** — the browser will ask via pop-up boxes):

```python run title="expenses.py"
import json

FILE = "expenses.json"

def load():
    try:
        with open(FILE, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

def save(items):
    with open(FILE, "w", encoding="utf-8") as f:
        json.dump(items, f, ensure_ascii=False, indent=2)

def ask_number(question):
    while True:
        try:
            n = int(input(question))
            if n <= 0:
                raise ValueError
            return n
        except ValueError:
            print("  → Please enter a positive number!")

def show(items):
    if not items:
        print("  The log is empty.")
        return
    for i, e in enumerate(items, start=1):
        print(f"  {i}. {e['name']:<12} {e['amount']:>9,}  [{e['category']}]")
    print(f"  TOTAL: {sum(e['amount'] for e in items):,}")

def summary(items):
    cats = {}
    for e in items:
        cats[e["category"]] = cats.get(e["category"], 0) + e["amount"]
    for name, amount in sorted(cats.items(), key=lambda x: -x[1]):
        print(f"  {name:<10} {amount:>9,}")

def main():
    items = load()
    while True:
        print("\n=== EXPENSE TRACKER ===")
        print("1. Add expense   2. Show log   3. Summary   0. Quit")
        choice = input("Choose: ").strip()
        if choice == "1":
            name = input("Expense name: ").strip() or "Unnamed"
            amount = ask_number("Amount: ")
            category = input("Category (Food, Transport...): ").strip().title() or "Other"
            items.append({"name": name, "amount": amount, "category": category})
            save(items)
            print("  ✔ Saved!")
        elif choice == "2":
            show(items)
        elif choice == "3":
            summary(items)
        elif choice == "0":
            print("See you!")
            break
        else:
            print("  Please choose 0, 1, 2 or 3.")

main()
```

## What you used

| Lesson | Where |
| --- | --- |
| Variables, strings, f-strings | aligned table `{:<12}`, `{:,}` |
| Conditions, loops | `while True` menu + `if/elif` |
| Functions | `load`, `save`, `show`, `summary`, `ask_number` |
| Lists, dicts | each expense is a dict, the log is a list |
| Error handling | bad amounts, missing file |
| Files, modules | JSON saving with `import json` |

> [!TIP]
> Level up: add **delete an expense**, store the **date** with `datetime`, or rewrite it as an `ExpenseTracker` **class**. Manage that and your Python basics are solid!
