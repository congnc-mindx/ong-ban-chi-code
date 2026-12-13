---
title: Modules & libraries
summary: Reuse ready-made code with import — random, math, datetime — and install more with pip.
chapter: Chapter 4 · Real programs
concept: modules
minutes: 7
---

## Don't reinvent the wheel

Python ships with hundreds of **modules** (code others have written) for all kinds of jobs. Just `import` and use them.

```python run
import math

print(math.sqrt(16))     # 4.0 — square root
print(math.pi)           # 3.14159...
print(math.ceil(4.2))    # 5   — round up
```

## Three ways to import

```python run
import random                    # 1. the whole module
print(random.randint(1, 6))

from math import sqrt, pi        # 2. just what you need
print(sqrt(25), pi)

import datetime as dt            # 3. a short alias
print(dt.date.today())
```

## Handy built-in modules

| Module | For | Example |
| --- | --- | --- |
| `random` | random numbers, draws | `random.choice(items)` |
| `math` | maths | `math.sqrt(x)` |
| `datetime` | dates and times | `datetime.date.today()` |
| `time` | timing, pausing | `time.sleep(1)` |
| `os` | folders and files | `os.listdir()` |
| `json` | JSON data | `json.dumps(d)` |
| `csv` | CSV spreadsheets | `csv.reader(f)` |

## Example: picking who cleans today

```python run
import random

students = ["Minh", "Hạnh", "Huân", "Chí", "Lan"]
print("On duty today:", random.choice(students))
random.shuffle(students)
print("Presentation order:", students)
```

## Days until a birthday

```python run
from datetime import date

today = date.today()
birthday = date(today.year, 12, 25)
if birthday < today:
    birthday = date(today.year + 1, 12, 25)
print((birthday - today).days, "days to go")
```

## Your own module

Every `.py` file is a module. Create `tools.py`:

```python title="tools.py"
def greet(name):
    return f"Hi {name}!"
```

Then in another file in the same folder:

```python title="main.py"
from tools import greet
print(greet("Minh"))
```

## Third-party libraries with pip

Beyond the built-ins, the community has published **500,000+ packages** on PyPI. Install them from the terminal:

```bash
pip install requests
```

| Library | Lets you |
| --- | --- |
| `requests` | call APIs, download web data |
| `pandas` | work with data tables and Excel |
| `matplotlib` | draw charts |
| `pygame` | make 2D games |
| `openpyxl` | read/write Excel files |

> [!TIP]
> Name your files **differently** from built-in modules. Call a file `random.py` and `import random` picks up your file instead, with confusing errors.
