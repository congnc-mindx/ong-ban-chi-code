---
title: If / else conditions
summary: Let your program make "if… then…" decisions, just like you do.
concept: conditions
minutes: 6
---

## If it rains, take an umbrella

Every day you decide things like *if it rains, take an umbrella; otherwise, don't*. Code works the same way with `if` and `else`.

```js run
const isRaining = true;

if (isRaining) {
  console.log("Don't forget your umbrella!");
} else {
  console.log("Let's go out!");
}
```

Change `true` to `false` and run it again.

## Comparison operators

| Symbol | Meaning | True example |
| --- | --- | --- |
| `===` | equal (value and type) | `5 === 5` |
| `!==` | not equal | `3 !== 4` |
| `>` / `<` | greater / less than | `10 > 2` |
| `>=` / `<=` | greater / less than or equal | `8 >= 8` |

> [!WARN]
> Use `===` instead of `==`. Double equals converts types, so `"5" == 5` is `true` — a classic source of sneaky bugs.

## Several cases with else if

```js run
const score = 7.5;

if (score >= 8) {
  console.log("Excellent");
} else if (score >= 6.5) {
  console.log("Good");
} else if (score >= 5) {
  console.log("Pass");
} else {
  console.log("Keep trying");
}
```

JS checks from top to bottom and runs the **first** block whose condition is true, skipping the rest.

## Combining conditions: && and ||

- `&&` (and): both must be true.
- `||` (or): at least one must be true.

```js run
const age = 15;
const hasTicket = true;

if (age >= 13 && hasTicket) {
  console.log("Welcome to the cinema!");
}

const isWeekend = false;
const isHoliday = true;
if (isWeekend || isHoliday) {
  console.log("Day off!");
}
```

> [!TIP]
> Shortcut for a simple if/else: `const result = score >= 5 ? "Pass" : "Fail";` (the ternary operator).
