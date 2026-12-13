---
title: Variables, data types & input
summary: Store data in variables, tell strings from numbers and ask the user for input.
chapter: Chapter 1 · Getting started
concept: variables
minutes: 7
---

## Creating variables

In Python you just pick a name and use `=`. No extra keyword needed:

```python run
name = "Minh"
age = 13
height = 1.55
is_studying = True

print(name, age, height, is_studying)
```

> [!TIP]
> Python variable names are lowercase joined with underscores: `average_score`, `item_count`. This style is called **snake_case**.

## Basic data types

| Type | Example | Meaning |
| --- | --- | --- |
| `str` | `"Hello"` | text |
| `int` | `42` | whole number |
| `float` | `9.5` | decimal number |
| `bool` | `True`, `False` | true / false |
| `list` | `[1, 2, 3]` | a list |

Check a type with `type()`:

```python run
print(type("Chí"))   # <class 'str'>
print(type(9.5))     # <class 'float'>
```

## f-strings: put variables in a sentence

Add `f` before the quote and put variables inside `{}`:

```python run
name = "Hạnh"
score = 9
print(f"{name} scored {score} points!")
```

## Asking the user with input()

```python run
name = input("What's your name? ")
print(f"Hi {name}!")
```

> [!WARN]
> `input()` **always returns a string**. Convert it before doing maths:
> `age = int(input("How old are you? "))`

```python run
birth_year = int(input("What year were you born? "))
print(f"In 2026 you are {2026 - birth_year}")
```

## Handy operators

| Operation | Example | Result |
| --- | --- | --- |
| Add, subtract, multiply | `3 + 2 * 4` | `11` |
| Divide | `7 / 2` | `3.5` |
| Floor divide | `7 // 2` | `3` |
| Remainder | `7 % 2` | `1` |
| Power | `2 ** 3` | `8` |
