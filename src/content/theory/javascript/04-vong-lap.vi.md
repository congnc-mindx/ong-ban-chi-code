---
title: Vòng lặp for & while
summary: Bảo máy tính làm đi làm lại một việc mà không phải chép code nhiều lần.
concept: loops
minutes: 7
---

## Vì sao cần vòng lặp?

Cô giáo phạt chép "Em sẽ không nói chuyện" 100 lần. Con người thì mỏi tay, còn máy tính chỉ cần **một vòng lặp**.

## Vòng lặp for

```js run
for (let i = 1; i <= 5; i++) {
  console.log(`Lần thứ ${i}: Em sẽ không nói chuyện`);
}
```

Ba phần trong ngoặc của `for`:

1. `let i = 1` — **bắt đầu** đếm từ 1.
2. `i <= 5` — **còn đúng** thì còn lặp.
3. `i++` — sau mỗi vòng, **tăng** i thêm 1.

## Duyệt qua một danh sách

Cách hay dùng nhất là `for...of`, đọc từng phần tử trong mảng:

```js run
const monHoc = ["Toán", "Văn", "Tin học"];

for (const mon of monHoc) {
  console.log("Hôm nay học", mon);
}
```

## Vòng lặp while

`while` lặp **chừng nào** điều kiện còn đúng. Hợp khi bạn không biết trước phải lặp bao nhiêu lần:

```js run
let tien = 100000;
let soNgay = 0;

while (tien >= 30000) {
  tien -= 30000; // mỗi ngày tiêu 30 nghìn
  soNgay++;
}
console.log(`Đủ tiêu ${soNgay} ngày, còn dư ${tien}đ`);
```

> [!WARN]
> Nếu điều kiện của `while` không bao giờ sai, chương trình sẽ lặp mãi và treo trình duyệt. Luôn nhớ thay đổi biến bên trong vòng lặp.

## break và continue

- `break`: dừng hẳn vòng lặp.
- `continue`: bỏ qua lượt hiện tại, sang lượt tiếp theo.

```js run
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue; // bỏ số chẵn
  if (i > 7) break;          // quá 7 thì dừng
  console.log(i);
}
```
