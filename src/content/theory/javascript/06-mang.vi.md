---
title: Mảng — cất nhiều thứ vào một chỗ
summary: Dùng mảng (array) để lưu danh sách, lấy phần tử theo vị trí, thêm/bớt và duyệt qua từng phần tử.
concept: list
minutes: 7
---

## Mảng giống một hàng tủ đựng đồ

Thay vì tạo 5 biến `diem1`, `diem2`, `diem3`... bạn chỉ cần **một mảng** chứa cả 5 điểm. Mỗi ô trong mảng có một **số thứ tự (chỉ số)**, đếm **từ 0**.

```js run
let traiCay = ["táo", "chuối", "xoài"];

console.log(traiCay[0]);      // ô đầu tiên
console.log(traiCay[2]);      // ô thứ ba
console.log(traiCay.length);  // có bao nhiêu phần tử
```

> [!WARN]
> Ô đầu tiên là `[0]` chứ không phải `[1]`. Mảng có 3 phần tử thì chỉ số cuối là `2`.

## Thêm, bớt, sửa

```js run
let balo = ["sách", "bút"];

balo.push("thước");     // thêm vào cuối
balo.unshift("nước");   // thêm vào đầu
console.log(balo);

balo[1] = "vở";         // sửa ô số 1
let boRa = balo.pop();  // lấy ra phần tử cuối
console.log("Bỏ ra:", boRa);
console.log(balo);
```

## Duyệt mảng bằng vòng lặp

```js run
let diem = [8, 9.5, 7, 10];
let tong = 0;

for (const d of diem) {
  tong += d;
}

console.log("Tổng:", tong);
console.log("Trung bình:", tong / diem.length);
```

`for...of` lấy lần lượt **từng phần tử** — dễ đọc hơn vòng `for` có chỉ số.

## Một vài lệnh hay dùng

```js run
let so = [5, 2, 9, 1];

console.log(so.includes(9));   // có số 9 không?
console.log(so.indexOf(2));    // số 2 nằm ở ô nào?
console.log(so.join(" - "));   // nối thành chuỗi
console.log([...so].sort((a, b) => a - b)); // sắp xếp tăng dần
```

> [!TIP]
> Viết `sort((a, b) => a - b)` khi sắp xếp **số**. Nếu chỉ viết `sort()`, JS sắp theo kiểu chữ nên `10` sẽ đứng trước `9`.

## Ghi nhớ

| Muốn | Viết |
| --- | --- |
| Tạo mảng | `[1, 2, 3]` |
| Lấy phần tử | `mang[0]` |
| Số phần tử | `mang.length` |
| Thêm cuối / bỏ cuối | `push()` / `pop()` |
| Kiểm tra có không | `includes()` |
