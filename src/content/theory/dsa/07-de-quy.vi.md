---
title: Đệ quy — hàm tự gọi chính nó
summary: Chia bài toán thành phiên bản nhỏ hơn của chính nó, luôn có điểm dừng — qua giai thừa, đếm ngược và Fibonacci.
concept: recursion
minutes: 7
---

## Búp bê Nga

Mở một con búp bê Matryoshka, bên trong có con **nhỏ hơn**, mở tiếp lại có con nhỏ hơn nữa... cho đến **con nhỏ nhất** không mở được.

**Đệ quy** cũng vậy: một hàm **tự gọi chính nó** với bài toán **nhỏ hơn**, cho đến khi gặp trường hợp **đơn giản nhất** thì dừng.

## Đếm ngược

```python run
def dem_nguoc(n):
    if n == 0:                 # điểm dừng
        print("🚀 Phóng!")
        return
    print(n)
    dem_nguoc(n - 1)           # tự gọi với bài toán nhỏ hơn

dem_nguoc(5)
```

Mọi hàm đệ quy đều có **2 phần**:

1. **Điểm dừng** (trường hợp cơ sở): đủ nhỏ để trả lời ngay.
2. **Bước đệ quy**: gọi lại chính mình với dữ liệu nhỏ hơn.

> [!WARN]
> Quên điểm dừng → hàm gọi mãi không thôi → chương trình báo lỗi **RecursionError**. Giống búp bê không bao giờ hết!

## Giai thừa

`5! = 5 × 4 × 3 × 2 × 1`. Để ý: `5! = 5 × 4!` — bài toán lớn chứa bài toán nhỏ hơn!

```python run
def giai_thua(n):
    if n <= 1:
        return 1
    return n * giai_thua(n - 1)

for i in range(1, 7):
    print(f"{i}! = {giai_thua(i)}")
```

## Dãy Fibonacci

Mỗi số bằng tổng hai số trước: 1, 1, 2, 3, 5, 8, 13...

```python run
def fib(n):
    if n <= 2:
        return 1
    return fib(n - 1) + fib(n - 2)

print([fib(i) for i in range(1, 13)])
```

> [!NOTE]
> Cách viết trên đẹp nhưng **tính lặp lại rất nhiều lần** — thử `fib(35)` sẽ thấy chậm. Lên cấp cao hơn bạn sẽ học cách "nhớ kết quả" (quy hoạch động) để chạy nhanh như chớp.
