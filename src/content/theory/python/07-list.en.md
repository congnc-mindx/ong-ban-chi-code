---
title: Lists
summary: Keep many values in one variable — add, remove, sort and loop over lists.
chapter: Chapter 3 · Data structures
concept: lists
minutes: 8
---

## What is a list?

A list is like a **shopping list**: several items in order, easy to add to or remove from. Write it in square brackets `[ ]`, items separated by commas:

```python run
subjects = ["Maths", "Literature", "Computing"]
scores = [8, 9.5, 7, 10]
mixed = ["Chí", 13, True]   # mixed types are fine

print(subjects[0])     # Maths
print(scores[-1])      # 10
print(len(subjects))   # 3
```

Indexing and slicing work exactly like strings: `scores[1:3]` → `[9.5, 7]`.

## Add, change, remove

```python run
items = ["Maths", "Literature"]
items.append("Computing")       # add to the end
items.insert(0, "English")      # insert at position 0
items[1] = "Advanced Maths"     # change an item
items.remove("Literature")      # remove by value
last = items.pop()              # take out & remove the last item
print(items, "| just removed:", last)
```

| Method | Does |
| --- | --- |
| `append(x)` | add x to the end |
| `insert(i, x)` | insert x at position i |
| `remove(x)` | remove the first item equal to x |
| `pop()` / `pop(i)` | take out the last / i-th item |
| `sort()` | sort ascending (`reverse=True` for descending) |
| `reverse()` | reverse the order |
| `index(x)` | position of x |
| `count(x)` | how many times x appears |

> [!NOTE]
> Unlike strings, lists **can be changed in place** (they're *mutable*). `items.sort()` changes `items` and returns `None`; `sorted(items)` returns a new sorted list.

## Built-in functions for number lists

```python run
scores = [7, 9.5, 6, 8, 10]
print("Highest:", max(scores))
print("Lowest:", min(scores))
print("Total:", sum(scores))
print("Average:", round(sum(scores) / len(scores), 2))
print("Ascending:", sorted(scores))
print("Any 10s?", 10 in scores)
```

## Looping over a list

```python run
friends = ["Minh", "Hạnh", "Huân"]

for name in friends:
    print("Hi", name)

# Need the position too? Use enumerate
for i, name in enumerate(friends, start=1):
    print(f"{i}. {name}")
```

## Nested lists (tables)

```python run
grades = [
    ["Minh", 8, 9],
    ["Hạnh", 10, 9.5],
]
for row in grades:
    name, maths, computing = row
    print(f"{name}: average = {(maths + computing) / 2}")
```

> [!WARN]
> `b = a` does **not** copy a list — it just gives the same list a second name, so changing `b` changes `a`. For an independent copy, use `b = a.copy()`.
