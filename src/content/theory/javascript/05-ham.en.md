---
title: Functions
summary: Package a task into a named "recipe" you can reuse as many times as you like.
concept: functions
minutes: 7
---

## A function is like a recipe

A "bubble tea" recipe lists the steps once. Next time, you just say "make bubble tea" instead of repeating every step. **Functions** work the same way.

```js run
function greet() {
  console.log("Hello!");
  console.log("Have fun learning!");
}

greet(); // call the function
greet(); // and again
```

## Parameters: the ingredients

```js run
function sayHi(name) {
  console.log(`Hi ${name}, what are we learning today?`);
}

sayHi("Minh");
sayHi("Hạnh");
```

`name` is a **parameter**: a blank you fill in when you call the function.

## return: send the result back

A function can calculate something and **return** it to the caller:

```js run
function totalPrice(price, quantity) {
  return price * quantity;
}

const total = totalPrice(25000, 3);
console.log("Total:", total);
```

> [!NOTE]
> A function stops as soon as it hits `return`. Lines below it in the same function won't run.

## Arrow functions: the short form

```js run
const square = (x) => x * x;
const add = (a, b) => a + b;

console.log(square(4)); // 16
console.log(add(2, 3)); // 5
```

You'll see arrow functions a lot with arrays:

```js run
const scores = [4, 8, 6.5, 9];
const passed = scores.filter((s) => s >= 5);
console.log(passed); // [8, 6.5, 9]
```

> [!TIP]
> Name functions with a **verb** describing what they do: `calculateTotal`, `checkPassword`, `showMessage`. The name alone should tell you what it does.
