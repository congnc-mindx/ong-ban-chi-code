---
title: if / elif / else
summary: Let your program make decisions — and why indentation matters so much in Python.
chapter: Chapter 2 · Control flow & functions
concept: conditions
minutes: 6
---

## The basic structure

```python run
score = 7.5

if score >= 8:
    print("Excellent")
elif score >= 6.5:
    print("Good")
elif score >= 5:
    print("Pass")
else:
    print("Keep trying")
```

Three things to remember:

1. `if`, `elif` and `else` lines always end with a **colon** `:`.
2. The lines inside must be **indented by 4 spaces**.
3. Python checks from the top and stops at the first true condition.

> [!WARN]
> Python uses **indentation** instead of curly braces. One space off and you get an `IndentationError`. Let your editor indent with the Tab key.

## Comparisons

| Symbol | Meaning |
| --- | --- |
| `==` | equal |
| `!=` | not equal |
| `>`, `<`, `>=`, `<=` | greater, less… |
| `in` | is it inside a list/string |

```python run
favourites = ["Computing", "Maths"]
if "Computing" in favourites:
    print("A true coder!")
```

## and, or, not

Python uses **words** instead of symbols, so it reads like English:

```python run
age = 15
has_ticket = True

if age >= 13 and has_ticket:
    print("Welcome to the cinema!")

if not has_ticket:
    print("Please buy a ticket first")
```

## Small example: odd or even

```python run
n = int(input("Enter a number: "))
if n % 2 == 0:
    print(f"{n} is even")
else:
    print(f"{n} is odd")
```

> [!TIP]
> One-line version: `result = "Pass" if score >= 5 else "Fail"`
