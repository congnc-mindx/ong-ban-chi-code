---
title: Reading and writing files
summary: Save data to files so it survives a restart, and read text and CSV files back.
chapter: Chapter 4 · Real programs
concept: files
minutes: 7
---

## Why files?

Variables only live while the program runs. To **keep** a to-do list, scores or a spending log, you write it to a **file**.

## Writing a file

```python run
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Learn Python\n")
    f.write("Solve 1 exercise\n")
print("Saved!")
```

- `"w"` (write): new file, **wipes** old content.
- `"a"` (append): **adds** to the end.
- `"r"` (read): read only (default).
- `encoding="utf-8"`: so accented characters don't break.

> [!TIP]
> Always use `with open(...) as f:`. When the `with` block ends, Python **closes the file** for you, even if an error happens.

## Reading a file

```python run
# create a sample file first
with open("todo.txt", "w", encoding="utf-8") as f:
    f.write("Learn Python\nRead a book\nExercise\n")

# read everything
with open("todo.txt", encoding="utf-8") as f:
    print(f.read())

# read line by line
with open("todo.txt", encoding="utf-8") as f:
    for i, line in enumerate(f, start=1):
        print(i, line.strip())
```

## Appending

```python run
with open("diary.txt", "a", encoding="utf-8") as f:
    f.write("Finished the files lesson today!\n")

with open("diary.txt", encoding="utf-8") as f:
    print(f.read())
```

Run it a few times and watch the diary grow.

## CSV files — spreadsheets as text

CSV is a table format Excel can open: one row per line, columns separated by commas:

```python run
import csv

with open("scores.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["Name", "Score"])
    w.writerow(["Minh", 8.5])
    w.writerow(["Hạnh", 9.5])

with open("scores.csv", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row["Name"], "→", row["Score"])
```

> [!WARN]
> Reading a file that doesn't exist raises `FileNotFoundError`. Wrap it in `try / except FileNotFoundError` as in the previous lesson.

> [!NOTE]
> These examples run on the browser's virtual disk and disappear on reload. On your computer, files appear next to your `.py` file.
