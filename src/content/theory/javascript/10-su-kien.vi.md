---
title: Sự kiện — khi người dùng bấm, gõ, di chuột
summary: Dùng addEventListener để trang web phản ứng khi người dùng tương tác.
concept: events
minutes: 8
---

## Sự kiện là gì?

**Sự kiện** (event) là những việc xảy ra trên trang: bấm chuột, gõ phím, di chuột vào... Ta "dặn" JavaScript: *khi việc này xảy ra thì làm việc kia*.

```js
nut.addEventListener("click", () => {
  // việc cần làm khi bấm
});
```

## Nút đếm số lần bấm

```html preview
<button id="nut" style="font-size:18px;padding:8px 16px">Bấm tôi!</button>
<p id="kq">Bạn đã bấm 0 lần</p>

<script>
  let dem = 0;
  const nut = document.querySelector("#nut");
  const kq = document.querySelector("#kq");

  nut.addEventListener("click", () => {
    dem++;
    kq.textContent = `Bạn đã bấm ${dem} lần`;
  });
</script>
```

## Đọc chữ người dùng gõ

```html preview
<input id="o" placeholder="Gõ tên của bạn..." style="font-size:16px;padding:6px">
<h3 id="chao">Xin chào!</h3>

<script>
  const o = document.querySelector("#o");
  o.addEventListener("input", () => {
    document.querySelector("#chao").textContent = "Xin chào, " + o.value + "!";
  });
</script>
```

## Những sự kiện hay gặp

| Sự kiện | Xảy ra khi |
| --- | --- |
| `click` | bấm chuột |
| `input` | nội dung ô nhập thay đổi |
| `keydown` | nhấn một phím |
| `mouseenter` | di chuột vào |
| `submit` | gửi form |

## Bật/tắt chế độ tối chỉ với vài dòng

```html preview
<style>
  body.toi { background: #0f172a; color: white; }
</style>
<button id="doi">🌙 Đổi giao diện</button>
<p>Website của bạn cũng làm được như thế này.</p>

<script>
  document.querySelector("#doi").addEventListener("click", () => {
    document.body.classList.toggle("toi");
  });
</script>
```

> [!TIP]
> Công thức chung của mọi tính năng tương tác: **tìm phần tử → gắn sự kiện → thay đổi DOM**.
