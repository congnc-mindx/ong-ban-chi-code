---
title: Variables & data types
summary: Store data in a "labelled box" with let and const, and meet the basic data types.
concept: variables
minutes: 7
---

## A variable is a labelled box

Imagine a set of boxes. Each box has a label (the variable name) and holds one item (the value). Call the label and you get the item.

```js run
let name = "Minh";
let age = 13;
console.log(name, "is", age, "years old");

age = 14; // after the birthday, swap what's in the box
console.log("Next year:", age);
```

## let or const?

- `let`: a box whose contents **can change**.
- `const`: a box **taped shut** — once filled, it stays the same.

```js run
const daysInWeek = 7;
// daysInWeek = 8; // ❌ Error: you can't reassign a const
console.log(daysInWeek);
```

> [!TIP]
> Use `const` by default. Switch to `let` only when you know the value will change. `var` is the old way and you can skip it.

## Common data types

| Type | Example | Used for |
| --- | --- | --- |
| `string` | `"Hello"` | text, names, messages |
| `number` | `42`, `9.5` | age, scores, prices |
| `boolean` | `true`, `false` | yes/no, on/off |
| `array` | `[1, 2, 3]` | a list of things |
| `object` | `{ name: "Chí" }` | a "profile" with several details |

Want to know a value's type? Use `typeof`:

```js run
console.log(typeof "Chí");  // string
console.log(typeof 9.5);    // number
console.log(typeof true);   // boolean
```

## Template strings

Use backticks (the key under Esc) and `${...}` to drop variables into a sentence — tidier than adding strings together:

```js run
const name = "Hạnh";
const score = 9;
console.log(`${name} scored ${score} points, amazing!`);
```

> [!WARN]
> `"5" + 2` gives `"52"`, not `7`, because JS sees a string and joins text. To add numbers, convert first: `Number("5") + 2`.
