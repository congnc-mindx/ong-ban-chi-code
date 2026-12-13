---
title: The Box Model — everything is a box
summary: Understand content, padding, border and margin so spacing stops being guesswork.
concept: boxmodel
minutes: 6
---

## Every element is a box

The browser treats every element as a box with 4 layers, from the inside out:

1. **content** — the text or image.
2. **padding** — inner space between the content and the border.
3. **border** — the outline.
4. **margin** — outer space that pushes other boxes away.

> [!TIP]
> Think of a framed picture: the picture is the **content**, the white mat around it is the **padding**, the wooden frame is the **border**, and the wall space between frames is the **margin**.

```html preview
<style>
  .box {
    background: #e0f2fe;
    padding: 20px;
    border: 4px solid #0ea5e9;
    margin: 16px;
    font-family: sans-serif;
  }
</style>

<div class="box">Padding 20px, border 4px, margin 16px</div>
<div class="box">The second box is pushed down by the margin</div>
```

Try changing `padding` and `margin` to see the difference.

## Shorthand for 4 sides

| Code | Meaning |
| --- | --- |
| `padding: 10px;` | all 4 sides 10px |
| `padding: 10px 20px;` | top-bottom 10px, left-right 20px |
| `padding: 5px 10px 15px 20px;` | top, right, bottom, left (clockwise) |

## box-sizing: border-box

By default `width: 200px` only counts the content; add padding and border and the box ends up **wider** than 200px. Layouts break easily!

```css
* {
  box-sizing: border-box;
}
```

> [!NOTE]
> This makes `width` include padding and border. Almost every project puts it at the top of the CSS file.

## Centring a block

```css
.container {
  width: 600px;
  margin: 0 auto; /* 0 top-bottom, left-right split automatically */
}
```
