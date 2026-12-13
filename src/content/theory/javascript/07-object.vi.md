---
title: Object — hồ sơ của một thứ
summary: Gom nhiều thông tin về một đối tượng vào object, đọc và sửa bằng tên thuộc tính.
concept: dict
minutes: 7
---

## Object giống một tấm thẻ học sinh

Mảng đánh số từng ô. Còn **object** đặt **tên** cho từng ô: tên, tuổi, lớp... Mỗi cặp `tên: giá trị` gọi là một **thuộc tính**.

```js run
let hocSinh = {
  ten: "Lan",
  tuoi: 13,
  lop: "7A",
  thichCode: true,
};

console.log(hocSinh.ten);       // dùng dấu chấm
console.log(hocSinh["lop"]);    // hoặc ngoặc vuông
```

## Sửa, thêm, xoá thuộc tính

```js run
let nhanVat = { ten: "Hiệp sĩ", mau: 100 };

nhanVat.mau = 80;          // sửa
nhanVat.vuKhi = "kiếm";    // thêm mới
delete nhanVat.vuKhi;      // xoá

console.log(nhanVat);
```

## Object chứa hàm: phương thức

Object không chỉ lưu dữ liệu mà còn có thể **làm việc**:

```js run
let meo = {
  ten: "Mướp",
  keu() {
    console.log(this.ten + " kêu: Meo meo!");
  },
};

meo.keu();
```

`this` nghĩa là "chính object này".

## Mảng chứa object — cách lưu dữ liệu phổ biến nhất

```js run
let lop = [
  { ten: "An", diem: 8 },
  { ten: "Bình", diem: 9.5 },
  { ten: "Chi", diem: 7 },
];

for (const hs of lop) {
  console.log(`${hs.ten}: ${hs.diem} điểm`);
}
```

> [!NOTE]
> Dữ liệu trên hầu hết website (danh sách sản phẩm, bài viết, bình luận) đều có dạng **mảng các object** như trên.

## Duyệt mọi thuộc tính

```js run
let sach = { ten: "Dế Mèn", tacGia: "Tô Hoài", nam: 1941 };

for (const [khoa, giaTri] of Object.entries(sach)) {
  console.log(khoa, "→", giaTri);
}
```
