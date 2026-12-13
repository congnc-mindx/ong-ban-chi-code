---
title: Biến & kiểu dữ liệu
summary: Cất dữ liệu vào "chiếc hộp có dán nhãn" với let và const, và làm quen với các kiểu dữ liệu cơ bản.
concept: variables
minutes: 7
---

## Biến là chiếc hộp có dán nhãn

Hãy tưởng tượng bạn có những chiếc hộp. Mỗi hộp dán một cái nhãn (tên biến) và bên trong đựng một món đồ (giá trị). Khi cần, bạn gọi tên nhãn là lấy được món đồ.

```js run
let ten = "Minh";
let tuoi = 13;
console.log(ten, "năm nay", tuoi, "tuổi");

tuoi = 14; // sinh nhật xong, đổi đồ trong hộp
console.log("Sang năm:", tuoi);
```

## let hay const?

- `let`: hộp **đổi được** đồ bên trong.
- `const`: hộp **dán băng keo**, đặt vào rồi không đổi nữa.

```js run
const soNgayTrongTuan = 7;
// soNgayTrongTuan = 8; // ❌ Lỗi: không gán lại được const
console.log(soNgayTrongTuan);
```

> [!TIP]
> Mặc định hãy dùng `const`. Chỉ khi chắc chắn giá trị sẽ thay đổi mới dùng `let`. Còn `var` là cách viết cũ, bạn có thể bỏ qua.

## Các kiểu dữ liệu hay gặp

| Kiểu | Ví dụ | Dùng cho |
| --- | --- | --- |
| `string` (chuỗi) | `"Xin chào"` | chữ, tên, tin nhắn |
| `number` (số) | `42`, `9.5` | tuổi, điểm, giá tiền |
| `boolean` | `true`, `false` | đúng/sai, bật/tắt |
| `array` (mảng) | `[1, 2, 3]` | danh sách nhiều thứ |
| `object` | `{ ten: "Chí" }` | một "hồ sơ" có nhiều thông tin |

Muốn biết một giá trị thuộc kiểu gì? Dùng `typeof`:

```js run
console.log(typeof "Chí");  // string
console.log(typeof 9.5);    // number
console.log(typeof true);   // boolean
```

## Ghép chuỗi bằng template string

Dùng dấu backtick (phím ngay dưới Esc) và `${...}` để chèn biến vào câu, gọn hơn cộng chuỗi:

```js run
const ten = "Hạnh";
const diem = 9;
console.log(`Bạn ${ten} được ${diem} điểm, giỏi quá!`);
```

> [!WARN]
> `"5" + 2` ra `"52"` chứ không phải `7`, vì JS thấy chuỗi nên nối chữ. Muốn cộng số, đổi chuỗi sang số trước: `Number("5") + 2`.
