---
title: for, while & range
summary: Repeat work with for and while, and count with range().
chapter: Chapter 2 · Control flow & functions
concept: loops
minutes: 7
---

## for with range()

`range(a, b)` makes numbers from `a` up to **but not including** `b`:

```python run
for i in range(1, 6):
    print("Round", i)
```

```text
Round 1
Round 2
Round 3
Round 4
Round 5
```

| Code | Numbers |
| --- | --- |
| `range(5)` | 0, 1, 2, 3, 4 |
| `range(1, 6)` | 1, 2, 3, 4, 5 |
| `range(0, 10, 2)` | 0, 2, 4, 6, 8 |
| `range(5, 0, -1)` | 5, 4, 3, 2, 1 |

> [!NOTE]
> `range` **excludes the end number**. To count to 10, write `range(1, 11)`.

## for over lists and strings

```python run
subjects = ["Maths", "Literature", "Computing"]
for subject in subjects:
    print("Today we study", subject)

for letter in "CODE":
    print(letter)
```

## while: repeat while a condition is true

```python run
money = 100000
days = 0
while money >= 30000:
    money -= 30000
    days += 1
print(f"Enough for {days} days, {money} left")
```

## break and continue

```python run
while True:
    password = input("Enter password: ")
    if password == "chicode":
        print("Correct, come in!")
        break
    print("Wrong, try again")
```

- `break`: leave the loop immediately.
- `continue`: skip the rest of this round.

## Example: sum 1 to 100

```python run
total = 0
for i in range(1, 101):
    total += i
print(total)  # 5050
```

> [!TIP]
> Python has a built-in `sum()`: `print(sum(range(1, 101)))` gives the same result in one line.
