---
title: Dictionaries
summary: Store data as "key: value" pairs for lookups as quick as a real dictionary.
chapter: Chapter 3 · Data structures
concept: dicts
minutes: 8
---

## Looking things up

In a real dictionary you look up a **word** (key) to get its **meaning** (value). Python dictionaries work the same way, written `{key: value}`:

```python run
student = {
    "name": "Minh",
    "age": 13,
    "class": "7A",
}
print(student["name"])       # Minh
print(len(student))          # 3 pairs
```

Instead of remembering "position 0 is the name, 1 is the age" like a list, you ask for the information **by name**.

## Add, change, remove

```python run
st = {"name": "Minh", "age": 13}
st["age"] = 14                 # change
st["favourite"] = "Coding"     # add a new key
del st["name"]                 # remove
print(st)
```

## Safe reading with get()

```python run
st = {"name": "Hạnh"}
# print(st["age"])               # ❌ KeyError: no "age" key
print(st.get("age"))             # None, no error
print(st.get("age", "unknown"))  # default value
print("name" in st)              # True
```

## Looping over a dictionary

```python run
scores = {"Maths": 8, "Literature": 7.5, "Computing": 10}

for subject in scores:                  # keys
    print(subject)

for subject, s in scores.items():       # keys and values
    print(f"{subject}: {s}")

print("Average:", sum(scores.values()) / len(scores))
```

| Method | Returns |
| --- | --- |
| `keys()` | the keys |
| `values()` | the values |
| `items()` | (key, value) pairs |
| `get(k, d)` | the value of k, or d if missing |
| `pop(k)` | take out & remove key k |
| `update(d2)` | merge in dict d2 |

## Example: counting words

```python run
sentence = "learn code learn english learn drawing"
counts = {}
for word in sentence.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)   # {'learn': 3, 'code': 1, ...}
```

## A list of dicts — a "data table"

```python run
class_list = [
    {"name": "Minh", "score": 8.5},
    {"name": "Hạnh", "score": 9.5},
    {"name": "Huân", "score": 7},
]
best = max(class_list, key=lambda s: s["score"])
print("Top score:", best["name"])
```

> [!TIP]
> Data from the internet (APIs, JSON files) almost always looks like **dicts inside lists inside dicts**. Master dicts and you can read real-world data.

> [!NOTE]
> Keys must be **unchangeable** types (strings, numbers, tuples). A list can't be a key.
