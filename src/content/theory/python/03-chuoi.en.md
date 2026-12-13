---
title: Strings — working with text
summary: Slice, join, search, replace and format strings — things you'll do every day.
chapter: Chapter 1 · Getting started
concept: strings
minutes: 8
---

## A string is a sequence of characters

Strings go inside single `'...'` or double `"..."` quotes. Each character has an **index** (position), starting at **0**:

```text
 C   h   í   C   o   d   e
 0   1   2   3   4   5   6
-7  -6  -5  -4  -3  -2  -1
```

```python run
name = "ChíCode"
print(name[0])    # C  — first character
print(name[-1])   # e  — last character (counting back)
print(len(name))  # 7  — length
```

## Slicing

`text[start:end]` takes characters from `start` up to **but not including** `end`:

```python run
s = "Learning Python"
print(s[0:8])    # Learning
print(s[9:])     # Python  (blank = to the end)
print(s[:5])     # Learn
print(s[::-1])   # reversed
```

## Handy methods

| Method | Does | Example → result |
| --- | --- | --- |
| `upper()` / `lower()` | upper / lower case | `"abc".upper()` → `"ABC"` |
| `title()` | capitalise each word | `"chí code".title()` → `"Chí Code"` |
| `strip()` | trim spaces at both ends | `"  hi ".strip()` → `"hi"` |
| `replace(a, b)` | swap a for b | `"cat".replace("c", "b")` → `"bat"` |
| `split()` | split into a list | `"a b c".split()` → `['a','b','c']` |
| `join(list)` | join a list into a string | `"-".join(['a','b'])` → `"a-b"` |
| `find(x)` | first position of x | `"hello".find("l")` → `2` |
| `count(x)` | how many times x appears | `"banana".count("a")` → `3` |
| `startswith(x)` | starts with x? | `"python".startswith("py")` → `True` |

```python run
line = "  i just code, the rest is up to you  "
line = line.strip()
print(line.title())
print(line.count("o"), "letter o's")
print(line.replace("code", "CODE"))
words = line.split()
print(len(words), "words")
```

> [!NOTE]
> Strings **can't be changed in place**: `s[0] = "X"` is an error. Methods like `upper()` return a **new string**, so reassign it: `s = s.upper()`.

## Advanced f-strings

```python run
price = 1250000
score = 8.6666
print(f"Price: {price:,}")        # thousands separator
print(f"Score: {score:.1f}")      # 1 decimal place
print(f"[{'Chí':^10}]")           # centred in 10 spaces
```

## Looping over characters

```python run
password = "ChiCode2026"
has_digit = any(c.isdigit() for c in password)
has_upper = any(c.isupper() for c in password)
print("Strong!" if len(password) >= 8 and has_digit and has_upper else "Weak password")
```

> [!TIP]
> `"code" in "Ông Bạn Chí Code".lower()` returns `True` — the quickest way to check whether a string contains some text.
