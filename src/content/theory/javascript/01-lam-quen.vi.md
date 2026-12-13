---
title: Làm quen JavaScript & dòng code đầu tiên
summary: JavaScript là gì, chạy ở đâu và cách in chữ ra màn hình bằng console.log.
concept: intro
minutes: 5
---

## JavaScript là gì?

Nếu trang web là một ngôi nhà thì **HTML** là khung nhà, **CSS** là sơn và nội thất, còn **JavaScript** là hệ thống điện: bấm công tắc thì đèn sáng, bấm nút thì menu mở ra.

JavaScript (viết tắt **JS**) chạy sẵn trong mọi trình duyệt, nên bạn không cần cài gì cũng học được. Ngoài web, JS còn dùng để làm server (Node.js), app điện thoại và cả game nhỏ.

## Dòng code đầu tiên

Lệnh `console.log()` in ra bất cứ thứ gì bạn đặt trong ngoặc. Bấm **Chạy thử** để xem kết quả:

```js title="hello.js" run
console.log("Xin chào, mình là Chí Code!");
console.log(2 + 3);
console.log("Năm nay là", 2026);
```

- Chữ phải nằm trong dấu nháy: `"..."` hoặc `'...'`.
- Số thì viết thẳng, JS tự tính toán.
- Có thể in nhiều thứ một lúc, ngăn cách bằng dấu phẩy.

> [!TIP]
> Trên trình duyệt, nhấn **F12** → tab **Console** để gõ thử JavaScript trực tiếp. Đây là "sân tập" miễn phí của mọi lập trình viên web.

## Chú thích (comment)

Dòng bắt đầu bằng `//` là ghi chú cho người đọc, máy sẽ bỏ qua:

```js run
// Dòng này không chạy
console.log("Dòng này thì có"); // ghi chú cuối dòng cũng được
```

## Ghi nhớ nhanh

| Bạn muốn | Viết |
| --- | --- |
| In ra màn hình | `console.log(...)` |
| Ghi chú một dòng | `// ghi chú` |
| Kết thúc câu lệnh | dấu `;` (nên có cho gọn gàng) |
