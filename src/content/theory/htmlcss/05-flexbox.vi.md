---
title: Flexbox — xếp hàng thẳng tắp
summary: Dùng display flex để xếp ngang, căn giữa và chia đều khoảng cách chỉ với vài dòng CSS.
concept: flexbox
minutes: 7
---

## Vấn đề: xếp các ô nằm ngang

Mặc định các `<div>` xếp chồng từ trên xuống. Muốn chúng nằm cạnh nhau như thanh menu hay hàng thẻ sản phẩm, hãy dùng **Flexbox**.

```html preview
<style>
  .hang {
    display: flex;
    gap: 12px;
    font-family: sans-serif;
  }
  .o {
    background: #0ea5e9;
    color: white;
    padding: 16px 20px;
    border-radius: 10px;
  }
</style>

<div class="hang">
  <div class="o">Một</div>
  <div class="o">Hai</div>
  <div class="o">Ba</div>
</div>
```

Chỉ cần `display: flex` trên **hộp cha**, các hộp con tự xếp ngang. `gap` tạo khoảng cách giữa chúng.

## Căn theo chiều ngang: justify-content

| Giá trị | Kết quả |
| --- | --- |
| `flex-start` | dồn về bên trái (mặc định) |
| `center` | dồn vào giữa |
| `flex-end` | dồn về bên phải |
| `space-between` | hai ô đầu-cuối sát mép, còn lại chia đều |
| `space-around` | khoảng trống đều quanh mỗi ô |

## Căn theo chiều dọc: align-items

```html preview
<style>
  .thanh {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #0f172a;
    color: white;
    padding: 12px 20px;
    border-radius: 12px;
    font-family: sans-serif;
  }
  .nut {
    background: #10b981;
    padding: 8px 14px;
    border-radius: 8px;
  }
</style>

<div class="thanh">
  <strong>Chí Code</strong>
  <span class="nut">Đăng ký</span>
</div>
```

> [!TIP]
> Căn giữa một thứ vào chính giữa hộp — câu hỏi kinh điển của dân web — chỉ cần 3 dòng:
> `display: flex; justify-content: center; align-items: center;`

## Đổi hướng và xuống dòng

- `flex-direction: column;` — xếp dọc thay vì ngang.
- `flex-wrap: wrap;` — hết chỗ thì tự xuống hàng (rất hợp cho giao diện điện thoại).
- `flex: 1;` đặt trên hộp con — hộp đó giãn ra chiếm phần trống còn lại.

> [!NOTE]
> **justify-content** đi theo trục chính (ngang khi `row`), **align-items** đi theo trục phụ (dọc khi `row`). Đổi sang `column` thì hai trục đổi chỗ cho nhau.
