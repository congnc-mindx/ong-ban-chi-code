---
title: Hàm (function)
summary: Đóng gói một việc thành "công thức" có tên để gọi lại bao nhiêu lần cũng được.
concept: functions
minutes: 7
---

## Hàm giống công thức nấu ăn

Công thức "pha trà sữa" ghi các bước một lần. Lần sau muốn pha, bạn chỉ cần nói "pha trà sữa" thay vì kể lại từng bước. **Hàm** trong code cũng vậy.

```js run
function chaoHoi() {
  console.log("Xin chào!");
  console.log("Chúc bạn học vui!");
}

chaoHoi(); // gọi hàm
chaoHoi(); // gọi lại lần nữa
```

## Tham số: nguyên liệu đầu vào

```js run
function chao(ten) {
  console.log(`Chào ${ten}, hôm nay học gì nào?`);
}

chao("Minh");
chao("Hạnh");
```

`ten` là **tham số**: chỗ trống chờ bạn điền khi gọi hàm.

## return: trả kết quả về

Hàm có thể tính toán rồi **trả** kết quả cho người gọi bằng `return`:

```js run
function tinhTien(gia, soLuong) {
  return gia * soLuong;
}

const tong = tinhTien(25000, 3);
console.log("Tổng tiền:", tong);
```

> [!NOTE]
> Gặp `return` là hàm kết thúc ngay. Những dòng bên dưới `return` trong cùng hàm sẽ không chạy.

## Arrow function: cách viết ngắn

```js run
const binhPhuong = (x) => x * x;
const cong = (a, b) => a + b;

console.log(binhPhuong(4)); // 16
console.log(cong(2, 3));    // 5
```

Arrow function rất hay gặp khi làm việc với mảng:

```js run
const diem = [4, 8, 6.5, 9];
const diemDat = diem.filter((d) => d >= 5);
console.log(diemDat); // [8, 6.5, 9]
```

> [!TIP]
> Đặt tên hàm bằng **động từ** mô tả việc nó làm: `tinhTong`, `kiemTraMatKhau`, `hienThongBao`. Đọc tên là hiểu hàm làm gì.
