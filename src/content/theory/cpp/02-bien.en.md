---
title: Variables, data types & input with cin
summary: Declare typed variables, read keyboard input and do calculations.
concept: variables
minutes: 7
---

## Declaring variables: type + name

Unlike Python, C++ makes you write the **data type** before the name. Each box holds one kind of thing:

```cpp
int age = 13;             // whole number
double score = 9.5;       // decimal number
char grade = 'A';         // one character (single quotes)
bool isStudying = true;   // true / false
string name = "Minh";     // text (needs #include <string>)
```

| Type | Stores | Example |
| --- | --- | --- |
| `int` | whole number | `42` |
| `long long` | very large whole number | `9000000000` |
| `double` | decimal number | `3.14` |
| `char` | 1 character | `'A'` |
| `bool` | true/false | `true` |
| `string` | text | `"Chí Code"` |

> [!TIP]
> Contest problems often use huge numbers. Above about 2 billion, use `long long` instead of `int` to avoid **overflow**.

## Reading input with cin

`cin >>` reads from the keyboard into a variable (the arrows show data flowing **into** it):

```cpp
#include <iostream>
using namespace std;

int main() {
    int a, b;
    cout << "Enter two numbers: ";
    cin >> a >> b;
    cout << "Sum = " << a + b << endl;
    return 0;
}
```

## Operators

| Operation | Example | Result |
| --- | --- | --- |
| `+ - *` | `3 + 2 * 4` | `11` |
| `/` with two ints | `7 / 2` | `3` (decimal dropped!) |
| `/` with a decimal | `7.0 / 2` | `3.5` |
| `%` | `7 % 2` | `1` |

> [!WARN]
> `7 / 2` gives `3` because both are `int`. To get `3.5`, make at least one a decimal: `7.0 / 2` or `(double)a / b`.

## Constants

```cpp
const double PI = 3.14159;
// PI = 3; // ❌ error: constants can't change
```
