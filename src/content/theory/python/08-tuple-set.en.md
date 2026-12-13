---
title: Tuples & Sets
summary: Tuples — "locked" lists that can't change; sets — collections with no duplicates.
chapter: Chapter 3 · Data structures
concept: tuples-sets
minutes: 6
---

## Tuples: lists that don't change

Tuples use round brackets `( )`. You read them like lists, but you **can't add, change or remove** items. Use them for fixed data: coordinates, dates, RGB colours.

```python run
point = (10, 20)
blue = (14, 165, 233)
print(point[0], blue)

# point[0] = 5   # ❌ TypeError: tuples can't be changed
```

### Unpacking

```python run
x, y = (3, 7)
print(x, y)

# Swap two variables in one line
a, b = 1, 2
a, b = b, a
print(a, b)   # 2 1
```

> [!TIP]
> When a function does `return a, b`, it actually returns a **tuple**. That's why you can write `low, high = stats(numbers)`.

## Sets: no duplicates

Sets use curly braces `{ }`. Each value appears **only once** and there's **no order**:

```python run
class_list = ["Minh", "Hạnh", "Minh", "Huân", "Hạnh"]
unique = set(class_list)
print(unique)
print(len(unique), "different students")
```

```python run
s = {"Python", "JS"}
s.add("C++")
s.add("Python")      # already there, not added again
s.discard("JS")
print(s, "Python" in s)
```

## Set operations

```python run
likes_maths = {"Minh", "Hạnh", "Huân"}
likes_coding = {"Hạnh", "Huân", "Chí"}

print("Both:", likes_maths & likes_coding)          # intersection
print("At least one:", likes_maths | likes_coding)  # union
print("Only maths:", likes_maths - likes_coding)    # difference
```

## Which one to use?

| You need | Choose |
| --- | --- |
| An ordered list that changes often | `list` |
| Fixed data nobody should change | `tuple` |
| Remove duplicates, very fast "is it in there?" checks | `set` |

> [!WARN]
> An empty `{}` is an empty **dict**, not a set. For an empty set write `set()`.
