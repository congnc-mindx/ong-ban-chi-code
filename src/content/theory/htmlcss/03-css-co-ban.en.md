---
title: CSS basics — colouring your page
summary: How to write CSS, pick elements with selectors and change colours, sizes and fonts.
concept: css
minutes: 7
---

## CSS is the outfit

If HTML is the skeleton, **CSS** (Cascading Style Sheets) is the clothes and make-up: colours, font sizes, spacing and layout.

```html preview
<style>
  h1 {
    color: #0ea5e9;
    font-family: sans-serif;
  }
  p {
    color: #475569;
    font-size: 18px;
  }
</style>

<h1>Ông Bạn Chí Code</h1>
<p>I just code, the rest is up to you!</p>
```

## Anatomy of a CSS rule

```css
selector {
  property: value;
}
```

- **selector**: which elements to style.
- **property**: what to change (colour, size…).
- **value**: what to change it to. Each line ends with `;`.

## Three common selectors

| Selector | Write | Selects |
| --- | --- | --- |
| Tag | `p` | every `<p>` |
| Class | `.highlight` | every element with `class="highlight"` |
| ID | `#logo` | the one element with `id="logo"` |

```html preview
<style>
  .highlight {
    background: #fef3c7;
    padding: 4px 8px;
    border-radius: 6px;
  }
</style>

<p>Today we learn <span class="highlight">CSS selectors</span>!</p>
<p>A class can be reused <span class="highlight">many times</span>.</p>
```

> [!TIP]
> Prefer **classes**. An ID can only be used once per page, so it's hard to reuse.

## Common properties

| Property | Example |
| --- | --- |
| `color` | `color: red;` |
| `background` | `background: #0ea5e9;` |
| `font-size` | `font-size: 20px;` |
| `font-weight` | `font-weight: bold;` |
| `text-align` | `text-align: center;` |
| `border-radius` | `border-radius: 12px;` |

## Where does CSS go?

1. Inside a `<style>` tag in the `<head>` (as above).
2. In a **separate file** `style.css`, linked from HTML: `<link rel="stylesheet" href="style.css">` — the most common way.
