---
title: Hàm mũi tên và map, filter, reduce
summary: Viết hàm gọn bằng mũi tên, biến đổi và lọc mảng không cần vòng lặp.
concept: comprehension
minutes: 8
---

## Hàm mũi tên — viết hàm thật gọn

```js run
// Cách thường
function nhanDoi(x) {
  return x * 2;
}

// Hàm mũi tên
const nhanDoi2 = (x) => x * 2;

console.log(nhanDoi(5), nhanDoi2(5));
```

Nếu thân hàm chỉ có **một biểu thức**, không cần `{}` và `return`.

## map — biến đổi từng phần tử

`map` giống chiếc máy: cho mảng vào, mỗi phần tử đi qua máy và ra một mảng mới.

```js run
let gia = [10000, 25000, 40000];
let giaGiam = gia.map((g) => g * 0.9);
console.log(giaGiam);
```

## filter — giữ lại những phần tử thoả điều kiện

```js run
let diem = [4, 9, 6.5, 3, 10, 8];
let dau = diem.filter((d) => d >= 5);
console.log("Các bài đạt:", dau);
```

## reduce — gộp cả mảng thành một giá trị

```js run
let gioHang = [12000, 30000, 8000];
let tong = gioHang.reduce((cong, gia) => cong + gia, 0);
console.log("Tổng tiền:", tong);
```

`cong` là "kết quả tạm", bắt đầu từ `0`, lần lượt cộng thêm từng `gia`.

## Kết hợp: dữ liệu thật

```js run
const lop = [
  { ten: "An", diem: 8 },
  { ten: "Bình", diem: 4 },
  { ten: "Chi", diem: 9.5 },
];

const tenHocSinhGioi = lop
  .filter((hs) => hs.diem >= 8)
  .map((hs) => hs.ten);

console.log(tenHocSinhGioi);
```

> [!NOTE]
> Viết nối chuỗi `.filter().map()` đọc như một câu: *lọc học sinh điểm ≥ 8, rồi lấy tên*. Lập trình viên React dùng cách này hằng ngày.

| Lệnh | Kết quả |
| --- | --- |
| `map` | mảng mới, **cùng số phần tử** |
| `filter` | mảng mới, **ít hơn hoặc bằng** |
| `reduce` | **một giá trị** |
| `find` | **phần tử đầu tiên** thoả điều kiện |
