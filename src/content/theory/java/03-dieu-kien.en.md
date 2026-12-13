---
title: if / else & switch
summary: Branch with if, compare strings the right way and use the modern switch.
concept: conditions
minutes: 6
---

## if / else if / else

```java
double score = 7.5;

if (score >= 8) {
    System.out.println("Excellent");
} else if (score >= 6.5) {
    System.out.println("Good");
} else if (score >= 5) {
    System.out.println("Pass");
} else {
    System.out.println("Keep trying");
}
```

Operators are the same as in C++ and JavaScript: `==`, `!=`, `>`, `<`, `>=`, `<=`, `&&` (and), `||` (or), `!` (not).

## Comparing strings: use equals

> [!WARN]
> With `String`, **don't use `==`**. It checks whether two variables point to the same place in memory, so two identical strings can still give `false`.

```java
String password = sc.nextLine();

if (password.equals("chicode")) {
    System.out.println("Logged in");
}

// Ignore upper/lower case:
if (password.equalsIgnoreCase("CHICODE")) { /* ... */ }
```

## Modern switch (Java 14+)

Written with arrows `->`, no `break` needed, and it can return a value:

```java
int day = 3;
String name = switch (day) {
    case 1 -> "Monday";
    case 2 -> "Tuesday";
    case 6, 7 -> "Weekend";
    default -> "Another day";
};
System.out.println(name);
```

> [!TIP]
> The ternary operator for short if/else: `String result = score >= 5 ? "Pass" : "Fail";`
