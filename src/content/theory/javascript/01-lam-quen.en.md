---
title: Meet JavaScript & your first line of code
summary: What JavaScript is, where it runs, and how to print text with console.log.
concept: intro
minutes: 5
---

## What is JavaScript?

If a web page is a house, **HTML** is the frame, **CSS** is the paint and furniture, and **JavaScript** is the electrical system: flip a switch and the light turns on, click a button and the menu opens.

JavaScript (**JS** for short) runs in every browser, so you can start without installing anything. Beyond the web, JS also powers servers (Node.js), mobile apps and small games.

## Your first line of code

`console.log()` prints whatever you put inside the brackets. Press **Run** to see the result:

```js title="hello.js" run
console.log("Hi, I'm Chí Code!");
console.log(2 + 3);
console.log("This year is", 2026);
```

- Text must be inside quotes: `"..."` or `'...'`.
- Numbers are written as they are, and JS does the maths.
- You can print several things at once, separated by commas.

> [!TIP]
> In your browser, press **F12** → **Console** tab to type JavaScript directly. It's every web developer's free playground.

## Comments

A line starting with `//` is a note for humans; the computer skips it:

```js run
// This line does not run
console.log("This one does"); // a note at the end of a line works too
```

## Cheat sheet

| You want to | Write |
| --- | --- |
| Print to the screen | `console.log(...)` |
| Write a one-line note | `// note` |
| End a statement | `;` (recommended for tidiness) |
