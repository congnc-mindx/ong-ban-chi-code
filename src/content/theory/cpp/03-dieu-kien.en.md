---
title: if / else & switch
summary: Branch your program with if, else if, else and switch.
concept: conditions
minutes: 6
---

## if / else if / else

The condition goes in round brackets `( )`, the block in curly braces `{ }`:

```cpp
double score;
cin >> score;

if (score >= 8) {
    cout << "Excellent";
} else if (score >= 6.5) {
    cout << "Good";
} else if (score >= 5) {
    cout << "Pass";
} else {
    cout << "Keep trying";
}
```

## Comparison and logic operators

| Symbol | Meaning |
| --- | --- |
| `==`, `!=` | equal, not equal |
| `>`, `<`, `>=`, `<=` | greater / less |
| `&&` | and |
| `\|\|` | or |
| `!` | not |

```cpp
int year;
cin >> year;
if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
    cout << year << " is a leap year";
}
```

> [!WARN]
> Don't confuse `=` (assign) with `==` (compare). `if (x = 5)` compiles, is always true and even changes x!

## switch: choose by exact value

When you compare one variable against many exact values, `switch` is tidier than a chain of ifs:

```cpp
int day;
cin >> day;
switch (day) {
    case 1: cout << "Monday"; break;
    case 2: cout << "Tuesday"; break;
    case 7: cout << "Sunday"; break;
    default: cout << "Another day";
}
```

> [!NOTE]
> Without `break`, C++ "falls through" into the next `case`. Always end each `case` with `break`.
