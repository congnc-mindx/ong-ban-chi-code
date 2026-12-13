---
title: Box Model — mọi thứ đều là chiếc hộp
summary: Hiểu content, padding, border, margin để căn khoảng cách không còn "đoán mò".
concept: boxmodel
minutes: 6
---

## Mỗi phần tử là một chiếc hộp

Trình duyệt coi mọi phần tử như một chiếc hộp gồm 4 lớp, từ trong ra ngoài:

1. **content** — nội dung (chữ, ảnh).
2. **padding** — đệm bên trong, giữa nội dung và viền.
3. **border** — đường viền.
4. **margin** — khoảng cách bên ngoài, đẩy các hộp khác ra xa.

> [!TIP]
> Nghĩ tới một bức tranh đóng khung: tranh là **content**, phần giấy trắng quanh tranh là **padding**, khung gỗ là **border**, khoảng tường trống giữa các bức tranh là **margin**.

```html preview
<style>
  .hop {
    background: #e0f2fe;
    padding: 20px;
    border: 4px solid #0ea5e9;
    margin: 16px;
    font-family: sans-serif;
  }
</style>

<div class="hop">Padding 20px, viền 4px, margin 16px</div>
<div class="hop">Hộp thứ hai bị margin đẩy xuống</div>
```

Thử sửa `padding` và `margin` để thấy khác biệt.

## Viết tắt 4 cạnh

| Cách viết | Nghĩa |
| --- | --- |
| `padding: 10px;` | 4 cạnh đều 10px |
| `padding: 10px 20px;` | trên-dưới 10px, trái-phải 20px |
| `padding: 5px 10px 15px 20px;` | trên, phải, dưới, trái (theo chiều kim đồng hồ) |

## box-sizing: border-box

Mặc định, `width: 200px` chỉ tính phần content, cộng thêm padding và border là hộp **to hơn** 200px. Rất dễ vỡ bố cục!

```css
* {
  box-sizing: border-box;
}
```

> [!NOTE]
> Dòng trên khiến `width` tính luôn cả padding và border. Hầu như mọi dự án đều đặt nó ngay đầu file CSS.

## Căn giữa một khối

```css
.khung {
  width: 600px;
  margin: 0 auto; /* trên-dưới 0, trái-phải tự chia đều */
}
```
