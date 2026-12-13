---
title: Stop fearing error messages — decode any error in 3 steps
description: A wall of red English text? Here's how to read Python and JavaScript errors the way experienced developers do every day.
date: 2026-12-10
tags: [Study tips, Debugging]
cover: rose
---

Beginners who see an error often think "I'm just bad at this". In reality, good programmers **hit more errors** than you — they just read them faster. Here are 3 steps to do the same.

## Step 1: Find the error name

The error name usually sits on the **last line**, as `ErrorName: description`:

```text
Traceback (most recent call last):
  File "main.py", line 3, in <module>
    print(age + 1)
TypeError: can only concatenate str (not "int") to str
```

The name is `TypeError` — a **wrong data type**.

## Step 2: Find the line number

`line 3` tells you where it broke. Open that exact line. Here, `age` is a string (from `input()`), so you can't add a number to it.

> [!TIP]
> Sometimes the real mistake is on the **line just above** the reported one, especially a missing bracket or quote.

## Step 3: Check the common-errors table

| Error | Means | Usually caused by |
| --- | --- | --- |
| `SyntaxError` | invalid syntax | missing `:`, `)` or quote |
| `IndentationError` | bad indentation (Python) | mixing tabs and spaces |
| `NameError` / `ReferenceError` | unknown name | typo in a variable name, variable never created |
| `TypeError` | wrong data type | adding a string to a number, calling a non-function |
| `IndexError` | past the end of a list | reading item 5 of a 5-item list |
| `ZeroDivisionError` | divided by zero | forgot to check the divisor |

## Try it in JavaScript

Press **Run**, read the error in the Console, then press **Edit** to fix it:

```js run
const name = "Chí Code";
console.log("Hello " + nme);
```

> [!NOTE]
> Hint: `ReferenceError: nme is not defined` means JS can't find a variable called `nme`. Which letter is missing?

## Still stuck?

1. Copy the **exact** last error line and search it.
2. Ask an AI (ChatGPT, Claude): paste the code and the error and ask *"explain this error to a beginner"*.
3. Add a print (`print`, `console.log`) before the failing line to see what your variables hold.

Errors aren't your enemy. They're a grumpy old friend who always tells the truth!
