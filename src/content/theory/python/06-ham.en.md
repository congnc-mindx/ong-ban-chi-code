---
title: Functions with def
summary: Create your own commands with def, pass parameters and return results.
chapter: Chapter 2 · Control flow & functions
concept: functions
minutes: 7
---

## Defining a function

```python run
def greet():
    print("Hello!")
    print("Have fun learning!")

greet()
greet()
```

Like `if`, the `def` line ends with `:` and the body is indented.

## Parameters and default values

```python run
def say_hi(name, wish="have fun"):
    print(f"Hi {name}, {wish}!")

say_hi("Minh")
say_hi("Hạnh", "good luck in the exam")
```

`wish` has a default value, so you can leave it out.

## return: give back a result

```python run
def total_price(price, quantity):
    return price * quantity

total = total_price(25000, 3)
print(f"Total: {total}")
```

> [!NOTE]
> A function without `return` gives back `None` (meaning "nothing").

## Returning several values

Python can return several values at once — very handy:

```python run
def stats(numbers):
    return min(numbers), max(numbers), sum(numbers) / len(numbers)

low, high, avg = stats([7, 9, 5.5, 8])
print(f"Lowest {low}, highest {high}, average {avg}")
```

## Example: bill splitter

```python run
def split_bill(total, people):
    each = total / people
    return round(each)

print(split_bill(350000, 4))  # 87500
```

> [!TIP]
> Each function should do **one job** and be named with a verb: `calculate_total`, `check_password`. Your code becomes much easier to read and fix.
