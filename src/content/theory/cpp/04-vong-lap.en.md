---
title: for, while loops & arrays
summary: Repeat with for and while, and store many values in arrays and vectors.
concept: loops
minutes: 7
---

## The for loop

```cpp
for (int i = 1; i <= 5; i++) {
    cout << "Round " << i << endl;
}
```

Three parts: **initialise** `int i = 1` → **condition** `i <= 5` → **step** `i++`.

## Sum from 1 to n

```cpp
int n;
cin >> n;
long long total = 0;
for (int i = 1; i <= n; i++) {
    total += i;
}
cout << total;
```

## while and do-while

```cpp
int n = 1234, digits = 0;
while (n > 0) {
    n /= 10;
    digits++;
}
cout << digits; // 4
```

`do { ... } while (condition);` runs **at least once** before checking — handy for menus that ask the user.

## Arrays and vectors

An array stores many values of the same type, indexed from **0**:

```cpp
int scores[5] = {7, 9, 6, 8, 10};
cout << scores[0]; // 7
```

A `vector` is a "stretchy array" you can grow and shrink — contest programmers use it all the time:

```cpp
#include <vector>

vector<int> list = {4, 8, 15};
list.push_back(16);            // add to the end
for (int x : list) {           // visit each item
    cout << x << " ";
}
cout << "\nThere are " << list.size() << " items";
```

> [!WARN]
> Reading `scores[5]` when the array has 5 items (indexes 0→4) goes **out of bounds**. C++ won't warn you clearly — you get garbage values or a crash.

## break and continue

- `break`: leave the loop.
- `continue`: skip the rest of this round.
