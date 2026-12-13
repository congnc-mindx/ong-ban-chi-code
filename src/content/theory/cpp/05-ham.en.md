---
title: Functions in C++
summary: Write functions with return types, pass parameters and understand pass-by-reference with &.
concept: functions
minutes: 7
---

## Anatomy of a function

```cpp
returnType functionName(type param1, type param2) {
    // body
    return result;
}
```

```cpp
#include <iostream>
using namespace std;

int add(int a, int b) {
    return a + b;
}

bool isEven(int n) {
    return n % 2 == 0;
}

int main() {
    cout << add(2, 3) << endl;     // 5
    cout << isEven(7) << endl;     // 0 (false)
    return 0;
}
```

> [!NOTE]
> A function must be written (or declared) **above** where it's called, usually above `main()`.

## Functions with no result: void

```cpp
void greet(string name) {
    cout << "Hi " << name << "!" << endl;
}
```

## Pass by value vs. by reference

By default C++ **copies** the value into the function, so changes inside don't affect the original. Add `&` to work on the original variable:

```cpp
void addOne(int &x) {
    x++;
}

int main() {
    int score = 9;
    addOne(score);
    cout << score; // 10
}
```

> [!TIP]
> The built-in `swap(a, b)` uses exactly this reference trick to swap two variables.

## Example: prime check

```cpp
bool isPrime(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}
```

Checking up to the square root of `n` (`i * i <= n`) is enough — a classic contest optimisation.
