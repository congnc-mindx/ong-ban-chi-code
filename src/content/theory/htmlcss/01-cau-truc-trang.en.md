---
title: The structure of an HTML page
summary: What HTML is, how tags work and the standard skeleton of every web page.
concept: intro
minutes: 6
---

## HTML is the skeleton

**HTML** (HyperText Markup Language) isn't a programming language but a **markup** language: you use **tags** to tell the browser "this is a heading", "this is a paragraph", "this is an image".

```html preview
<h1>Hello!</h1>
<p>This is my very first web page.</p>
```

Press **Edit** to change the text — the result below updates instantly.

## Opening and closing tags

```html
<p>Content sits between the opening and closing tag</p>
```

- `<p>` is the **opening tag**, `</p>` is the **closing tag** (with `/`).
- Some tags don't need closing, such as `<img>`, `<br>` and `<input>`.

## The standard skeleton

Every `.html` file should have this skeleton:

```html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My page</title>
  </head>
  <body>
    <h1>Hello!</h1>
  </body>
</html>
```

| Part | Role |
| --- | --- |
| `<!DOCTYPE html>` | says this is HTML5 |
| `<head>` | backstage info: tab title, encoding, CSS |
| `<meta charset="UTF-8">` | shows every character correctly |
| `<body>` | everything the visitor sees |

> [!TIP]
> In VS Code, type `!` and press **Tab** to generate this skeleton automatically.

## Attributes

Tags can carry **attributes** with extra information, written inside the opening tag:

```html preview
<a href="https://www.youtube.com/@ongbanchicode">Chí Code's YouTube channel</a>
```

`href` tells the link where to go.
