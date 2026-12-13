---
title: Handling errors with try / except
summary: Keep your program from crashing when users type the wrong thing or something unexpected happens.
chapter: Chapter 4 · Real programs
concept: errors
minutes: 7
---

## Why handle errors?

You ask for an age and the user types `"thirteen"`. Without handling, the program stops with a `ValueError`. With `try / except` you **catch** it and respond politely:

```python run
text = "thirteen"   # try changing it to "13"

try:
    age = int(text)
    print(f"Next year you'll be {age + 1}")
except ValueError:
    print("Please type your age as a number!")
```

## The full structure

```python run
def divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("Can't divide by 0")
    except TypeError:
        print("Only numbers can be divided")
    else:
        print("Result:", result)       # runs when there's NO error
    finally:
        print("— division done —")     # always runs

divide(10, 2)
divide(10, 0)
divide(10, "two")
```

| Block | Runs when |
| --- | --- |
| `try` | always tried first |
| `except Error` | that exact error happens |
| `else` | no error at all |
| `finally` | always (clean-up, closing files…) |

## Getting the error details

```python run
try:
    items = [1, 2, 3]
    print(items[10])
except IndexError as e:
    print("Oops:", e)
```

## Ask again until the input is valid

A very common pattern — `while True` with `try` and `break`:

```python
while True:
    try:
        n = int(input("Enter a whole number: "))
        break
    except ValueError:
        print("Not quite, try again!")
print("You entered", n)
```

## Raising your own errors

```python run
def set_age(age):
    if age < 0:
        raise ValueError("Age can't be negative")
    return age

try:
    set_age(-5)
except ValueError as e:
    print("Caught:", e)
```

> [!WARN]
> Avoid a bare `except:`. It swallows **every** error, even a typo in a variable name, so you never find out what broke. Always name the error you expect.
