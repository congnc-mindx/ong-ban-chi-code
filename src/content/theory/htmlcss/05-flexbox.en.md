---
title: Flexbox — line things up neatly
summary: Use display flex to arrange items in a row, centre them and space them evenly with a few lines of CSS.
concept: flexbox
minutes: 7
---

## The problem: putting boxes side by side

By default `<div>`s stack from top to bottom. To place them side by side, like a menu bar or a row of product cards, use **Flexbox**.

```html preview
<style>
  .row {
    display: flex;
    gap: 12px;
    font-family: sans-serif;
  }
  .cell {
    background: #0ea5e9;
    color: white;
    padding: 16px 20px;
    border-radius: 10px;
  }
</style>

<div class="row">
  <div class="cell">One</div>
  <div class="cell">Two</div>
  <div class="cell">Three</div>
</div>
```

Just add `display: flex` to the **parent**, and the children line up in a row. `gap` adds space between them.

## Horizontal alignment: justify-content

| Value | Result |
| --- | --- |
| `flex-start` | pushed to the left (default) |
| `center` | gathered in the middle |
| `flex-end` | pushed to the right |
| `space-between` | first and last touch the edges, the rest spread evenly |
| `space-around` | equal space around each item |

## Vertical alignment: align-items

```html preview
<style>
  .bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #0f172a;
    color: white;
    padding: 12px 20px;
    border-radius: 12px;
    font-family: sans-serif;
  }
  .btn {
    background: #10b981;
    padding: 8px 14px;
    border-radius: 8px;
  }
</style>

<div class="bar">
  <strong>Chí Code</strong>
  <span class="btn">Sign up</span>
</div>
```

> [!TIP]
> Centring something perfectly inside a box — the classic web question — takes just 3 lines:
> `display: flex; justify-content: center; align-items: center;`

## Changing direction and wrapping

- `flex-direction: column;` — stack vertically instead.
- `flex-wrap: wrap;` — move to a new row when space runs out (great on phones).
- `flex: 1;` on a child — that child grows to fill the remaining space.

> [!NOTE]
> **justify-content** works along the main axis (horizontal in `row`), **align-items** along the cross axis (vertical in `row`). Switch to `column` and the axes swap.
