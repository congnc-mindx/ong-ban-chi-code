---
title: for & while loops
summary: Tell the computer to repeat a task without copying the same code again and again.
concept: loops
minutes: 7
---

## Why loops?

A teacher asks you to write "I will not talk in class" 100 times. Humans get tired; a computer just needs **one loop**.

## The for loop

```js run
for (let i = 1; i <= 5; i++) {
  console.log(`Time ${i}: I will not talk in class`);
}
```

The three parts inside `for (...)`:

1. `let i = 1` — **start** counting at 1.
2. `i <= 5` — keep looping **while this is true**.
3. `i++` — after each round, **add** 1 to i.

## Looping over a list

The most common way is `for...of`, which reads each item in an array:

```js run
const subjects = ["Maths", "Literature", "Computing"];

for (const subject of subjects) {
  console.log("Today we study", subject);
}
```

## The while loop

`while` repeats **as long as** its condition is true. Use it when you don't know in advance how many rounds you need:

```js run
let money = 100000;
let days = 0;

while (money >= 30000) {
  money -= 30000; // spend 30k per day
  days++;
}
console.log(`Enough for ${days} days, ${money} left`);
```

> [!WARN]
> If a `while` condition never becomes false, the loop runs forever and freezes the browser. Always change something inside the loop.

## break and continue

- `break`: stop the loop completely.
- `continue`: skip this round and go to the next.

```js run
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue; // skip even numbers
  if (i > 7) break;          // stop after 7
  console.log(i);
}
```
