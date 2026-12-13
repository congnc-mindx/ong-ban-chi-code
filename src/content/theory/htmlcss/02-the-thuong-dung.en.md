---
title: The most useful HTML tags
summary: Headings, paragraphs, lists, links, images and buttons — enough to build most web pages.
concept: tags
minutes: 7
---

## Headings and paragraphs

There are 6 heading levels, from `<h1>` (largest) to `<h6>` (smallest):

```html preview
<h1>Main heading</h1>
<h2>Sub-heading</h2>
<p>A normal paragraph with <strong>bold</strong> and <em>italic</em> text.</p>
```

> [!TIP]
> Use only **one** `<h1>` per page. Google uses it to understand what your page is about.

## Lists

```html preview
<p>To-do today:</p>
<ul>
  <li>Learn HTML</li>
  <li>Solve 1 coding exercise</li>
</ul>

<p>How to make noodles:</p>
<ol>
  <li>Boil water</li>
  <li>Add the noodles</li>
  <li>Wait 3 minutes</li>
</ol>
```

- `<ul>`: bullet list (unordered).
- `<ol>`: numbered list (ordered).
- `<li>`: each item.

## Links and images

```html preview
<a href="https://www.python.org" target="_blank">Python home page</a>
<br />
<img src="https://placehold.co/240x120/0ea5e9/ffffff?text=Chi+Code" alt="Example image" />
```

- `target="_blank"` opens the link in a new tab.
- `alt` describes the image; it shows when the image fails and lets screen-reader users hear it.

## Buttons and inputs

```html preview
<input type="text" placeholder="Enter your name" />
<button>Send</button>
```

## Grouping: div and span

- `<div>`: a block "box" that takes a full row, used for layout.
- `<span>`: a small inline box for styling a few words.

> [!NOTE]
> HTML5 has **semantic** tags like `<header>`, `<nav>`, `<main>` and `<footer>`. They behave like `<div>` but have meaningful names — good for SEO and for anyone reading your code.
