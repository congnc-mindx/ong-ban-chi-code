---
title: Meet Python & the print command
summary: Why Python suits beginners, how to install it and how to print your first line.
chapter: Chapter 1 · Getting started
concept: intro
minutes: 5
---

## What is Python?

Python reads **almost like English**, with very few cryptic symbols, which makes it a great first language. People use it to automate work (rename hundreds of files, process Excel sheets), analyse data and build **AI**.

## Install in 2 minutes

1. Go to [python.org/downloads](https://www.python.org/downloads/) and download the latest version.
2. On Windows, **tick "Add Python to PATH"** during setup.
3. Open Terminal / Command Prompt and type `python --version` to check.

> [!TIP]
> Not ready to install? Every Python example on this site has a **Run** button that runs right in your browser. The first run takes a few seconds to load Python.

## Your first line of code

```python run title="hello.py"
print("Hi, I'm Chí Code!")
print(2 + 3)
print("This year is", 2026)
```

Output:

```text
Hi, I'm Chí Code!
5
This year is 2026
```

## Comments

A line starting with `#` is a note; Python skips it:

```python run
# This is a comment
print("This line runs")  # a note at the end of a line
```

## Reading error messages

Typos happen to everyone. Python reports the error with a **line number**:

```python run
print("Missing quote)
```

```text
SyntaxError: unterminated string literal (detected at line 1)
```

> [!NOTE]
> Read errors **from the bottom up**: the last line names the error type, the lines above show where it happened.
