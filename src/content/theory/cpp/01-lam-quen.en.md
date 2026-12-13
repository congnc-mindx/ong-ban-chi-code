---
title: Meet C++ & your first program
summary: What C++ is used for, the structure of a program and printing with cout.
concept: intro
minutes: 6
---

## Why learn C++?

C++ is **very fast**. It powers game engines, system software and is the go-to language for **programming contests**. It's a little stricter than Python, but it teaches you exactly how computers work.

## Your first program

```cpp title="main.cpp"
#include <iostream>
using namespace std;

int main() {
    cout << "Hi, I'm Chí Code!" << endl;
    cout << 2 + 3 << endl;
    return 0;
}
```

Output:

```text
Hi, I'm Chí Code!
5
```

## Line by line

| Line | Meaning |
| --- | --- |
| `#include <iostream>` | "borrow" the input/output library for `cout`, `cin` |
| `using namespace std;` | write `cout` instead of `std::cout` |
| `int main() { ... }` | the **main function** — the program starts here |
| `cout << ...` | print to the screen (`<<` shows data flowing out) |
| `endl` | new line |
| `return 0;` | report that the program finished successfully |

> [!WARN]
> Every C++ statement ends with a **semicolon** `;`. Forgetting it is the most common beginner error.

## Compile and run

C++ must be **compiled** (translated to machine code) before it runs:

```bash
g++ main.cpp -o main
./main
```

> [!TIP]
> Beginners can use **Code::Blocks** or **Dev-C++** (compiler included, press F9 to run), or an online site such as onlinegdb.com.

## Comments

```cpp
// One-line comment
/* Multi-line
   comment */
```
