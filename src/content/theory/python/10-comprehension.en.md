---
title: List comprehensions — the Pythonic shortcut
summary: Build lists and dicts from existing data in one line, with optional filtering.
chapter: Chapter 3 · Data structures
concept: comprehensions
minutes: 6
---

## From 4 lines to 1

You want a list of squares from 1 to 5. The usual way:

```python run
squares = []
for x in range(1, 6):
    squares.append(x * x)
print(squares)
```

The Python way (list comprehension):

```python run
squares = [x * x for x in range(1, 6)]
print(squares)   # [1, 4, 9, 16, 25]
```

It reads like English: *"x times x, **for** each x **in** range(1, 6)"*.

## Structure

```text
[ expression  for  item  in  collection  if  condition ]
     ①             ②                       ③ (optional)
```

1. **Expression**: what each item becomes.
2. **Loop**: where the items come from.
3. **Condition**: keep only matching items.

## Filtering

```python run
scores = [4, 8, 6.5, 9, 3, 10]
passed = [s for s in scores if s >= 5]
print("Passed:", passed)

names = ["minh", "hạnh", "huân"]
print([n.title() for n in names])

evens = [n for n in range(20) if n % 2 == 0]
print(evens)
```

## Dict comprehensions

```python run
names = ["Minh", "Hạnh", "Huân"]
lengths = {n: len(n) for n in names}
print(lengths)

prices = {"bubble tea": 30000, "bánh mì": 20000}
sale = {item: int(p * 0.8) for item, p in prices.items()}
print(sale)
```

> [!TIP]
> Comprehensions make code shorter and faster, but if one line gets hard to read, go back to a normal `for` loop. **Readable beats short.**

> [!NOTE]
> Swap the square brackets for round ones and you get a *generator*: `sum(x * x for x in range(1000))` adds things up without building the whole list in memory.
