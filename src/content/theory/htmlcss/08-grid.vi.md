---
title: CSS Grid — chia lưới như bàn cờ
summary: Dùng display grid để chia trang thành hàng, cột và làm thư viện ảnh, bố cục trang.
concept: grid
minutes: 7
---

## Flexbox và Grid khác nhau thế nào?

- **Flexbox**: xếp theo **một hàng** (hoặc một cột).
- **Grid**: xếp theo **hàng và cột cùng lúc** — như bàn cờ, bảng tính.

## Lưới 3 cột

```html preview
<style>
  .luoi {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
    font-family: sans-serif;
  }
  .o { background: #6366f1; color: white; padding: 20px; border-radius: 10px; text-align: center; }
</style>
<div class="luoi">
  <div class="o">1</div><div class="o">2</div><div class="o">3</div>
  <div class="o">4</div><div class="o">5</div><div class="o">6</div>
</div>
```

`1fr` nghĩa là "**một phần** chỗ trống". Ba cột `1fr 1fr 1fr` chia đều; `2fr 1fr` thì cột đầu rộng gấp đôi.

> [!TIP]
> Viết gọn: `grid-template-columns: repeat(3, 1fr);`

## Ô chiếm nhiều cột

```html preview
<style>
  .trang {
    display: grid;
    grid-template-columns: 160px 1fr;
    gap: 8px;
    font-family: sans-serif;
  }
  .trang > div { padding: 14px; border-radius: 8px; color: white; }
  .dau { grid-column: span 2; background: #0ea5e9; }
  .ben { background: #64748b; }
  .chinh { background: #10b981; min-height: 80px; }
  .cuoi { grid-column: span 2; background: #334155; }
</style>
<div class="trang">
  <div class="dau">Đầu trang</div>
  <div class="ben">Menu bên</div>
  <div class="chinh">Nội dung chính</div>
  <div class="cuoi">Chân trang</div>
</div>
```

`grid-column: span 2` = ô này **chiếm 2 cột**.

## Thư viện ảnh tự co giãn

```html preview
<style>
  .anh {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
  .anh div { aspect-ratio: 1; border-radius: 10px; background: linear-gradient(135deg, #f59e0b, #ef4444); }
</style>
<div class="anh">
  <div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div>
</div>
```

Dòng `repeat(auto-fill, minmax(90px, 1fr))` nghĩa là: *xếp được bao nhiêu ô rộng ít nhất 90px thì xếp bấy nhiêu*. Thu nhỏ cửa sổ, số cột tự giảm!
