---
title: Xử lý chuỗi
summary: Ghép chuỗi bằng template string, cắt, tìm, đổi hoa thường và tách chuỗi thành mảng.
concept: strings
minutes: 6
---

## Template string — ghép chữ dễ như điền vào chỗ trống

Dùng dấu huyền `` ` `` và `${...}` để chèn biến vào giữa câu:

```js run
let ten = "Minh";
let diem = 9;

console.log("Bạn " + ten + " được " + diem + " điểm"); // cách cũ
console.log(`Bạn ${ten} được ${diem} điểm`);           // cách mới, gọn hơn
console.log(`Nếu thêm 1 điểm: ${diem + 1}`);           // tính toán ngay bên trong
```

## Các lệnh hay dùng

```js run
let cau = "Học lập trình thật vui";

console.log(cau.length);             // số ký tự
console.log(cau.toUpperCase());      // VIẾT HOA
console.log(cau.includes("vui"));    // có chữ "vui" không?
console.log(cau.slice(0, 3));        // cắt từ ô 0 đến trước ô 3
console.log(cau.replace("vui", "hay"));
```

## Tách và nối

```js run
let danhSach = "táo,cam,ổi";
let mang = danhSach.split(",");   // chuỗi → mảng
console.log(mang);

console.log(mang.join(" | "));    // mảng → chuỗi
```

## Dọn khoảng trắng khi người dùng nhập

```js run
let nhap = "   chicode@gmail.com   ";
console.log(`[${nhap.trim()}]`);
```

> [!TIP]
> Luôn `trim()` dữ liệu người dùng gõ vào ô nhập (email, tên đăng nhập) trước khi kiểm tra. Rất nhiều lỗi "sai mật khẩu" chỉ vì thừa một dấu cách!

## Thử thách nhỏ

Đếm xem trong câu có bao nhiêu chữ `a`:

```js run
let cau = "Ba ba ăn cá ở ao";
let dem = 0;
for (const kyTu of cau.toLowerCase()) {
  if (kyTu === "a") dem++;
}
console.log("Số chữ a:", dem);
```
