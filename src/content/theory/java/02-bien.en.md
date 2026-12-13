---
title: Variables, data types & Scanner
summary: Declare typed variables, tell primitives from String and read input with Scanner.
concept: variables
minutes: 7
---

## Declaring variables

Like C++, Java needs the **type** before the name:

```java
int age = 13;
double score = 9.5;
boolean isStudying = true;
char grade = 'A';
String name = "Minh";   // String starts with a capital S
```

| Type | Stores | Example |
| --- | --- | --- |
| `int` | whole number | `42` |
| `long` | big whole number | `9000000000L` |
| `double` | decimal | `3.14` |
| `boolean` | true/false | `true` |
| `char` | 1 character | `'A'` |
| `String` | text | `"Chí Code"` |

> [!NOTE]
> `int`, `double`, `boolean` and `char` are **primitive types** (lowercase). `String` is a **class** (capitalised), so it has handy methods such as `name.length()` and `name.toUpperCase()`.

## var: let Java infer the type

Since Java 10 you can write `var` when the type is obvious:

```java
var count = 3;          // Java infers int
var greeting = "Hello"; // Java infers String
```

## Reading input with Scanner

```java
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("What's your name? ");
        String name = sc.nextLine();
        System.out.print("How old are you? ");
        int age = sc.nextInt();
        System.out.println("Hi " + name + ", age " + age + "!");
    }
}
```

| Method | Reads |
| --- | --- |
| `nextLine()` | a whole line of text |
| `nextInt()` | a whole number |
| `nextDouble()` | a decimal number |

> [!WARN]
> As in C++, `7 / 2` gives `3` because both are integers. Write `7.0 / 2` to get `3.5`.

## Joining strings

`+` both adds numbers and joins strings: `"Score: " + 9` becomes `"Score: 9"`. For nicer formatting, use `String.format("%.1f", score)`.
