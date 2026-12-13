---
title: Câu điều kiện if / else
summary: Giúp chương trình biết tự quyết định "nếu… thì…" như con người.
concept: conditions
minutes: 6
---

## Nếu trời mưa thì mang ô

Mỗi ngày bạn ra quyết định kiểu: *nếu trời mưa thì mang ô, không thì thôi*. Code cũng vậy, và từ khóa là `if` (nếu) và `else` (không thì).

```js run
const troiMua = true;

if (troiMua) {
  console.log("Nhớ mang ô nhé!");
} else {
  console.log("Đi chơi thôi!");
}
```

Đổi `true` thành `false` rồi chạy lại để xem kết quả khác.

## Phép so sánh

| Ký hiệu | Nghĩa | Ví dụ đúng |
| --- | --- | --- |
| `===` | bằng (cả giá trị lẫn kiểu) | `5 === 5` |
| `!==` | khác | `3 !== 4` |
| `>` / `<` | lớn hơn / nhỏ hơn | `10 > 2` |
| `>=` / `<=` | lớn hơn hoặc bằng / nhỏ hơn hoặc bằng | `8 >= 8` |

> [!WARN]
> Dùng `===` thay vì `==`. Dấu `==` tự đổi kiểu nên `"5" == 5` lại ra `true`, rất dễ gây lỗi khó tìm.

## Nhiều trường hợp với else if

```js run
const diem = 7.5;

if (diem >= 8) {
  console.log("Giỏi");
} else if (diem >= 6.5) {
  console.log("Khá");
} else if (diem >= 5) {
  console.log("Trung bình");
} else {
  console.log("Cố gắng thêm nhé");
}
```

JS kiểm tra từ trên xuống, gặp điều kiện đúng **đầu tiên** thì chạy khối đó rồi bỏ qua phần còn lại.

## Kết hợp điều kiện: && và ||

- `&&` (và): cả hai đều đúng.
- `||` (hoặc): chỉ cần một cái đúng.

```js run
const tuoi = 15;
const coVe = true;

if (tuoi >= 13 && coVe) {
  console.log("Mời bạn vào rạp!");
}

const laCuoiTuan = false;
const laNgayLe = true;
if (laCuoiTuan || laNgayLe) {
  console.log("Được nghỉ!");
}
```

> [!TIP]
> Viết tắt cho if/else đơn giản: `const ketQua = diem >= 5 ? "Đạt" : "Chưa đạt";` (gọi là toán tử ba ngôi).
