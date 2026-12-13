---
title: Xử lý lỗi với try / except
summary: Giữ cho chương trình không "sập" khi người dùng nhập sai hoặc có sự cố bất ngờ.
chapter: Chương 4 · Viết chương trình thật
concept: errors
minutes: 7
---

## Vì sao cần xử lý lỗi?

Bạn hỏi tuổi, người dùng lại gõ `"mười ba"`. Không xử lý thì chương trình dừng ngay với `ValueError`. Với `try / except`, bạn **bắt** lỗi đó và phản ứng lịch sự:

```python run
nhap = "mười ba"   # thử đổi thành "13"

try:
    tuoi = int(nhap)
    print(f"Sang năm bạn {tuoi + 1} tuổi")
except ValueError:
    print("Bạn hãy nhập tuổi bằng số nhé!")
```

## Cấu trúc đầy đủ

```python run
def chia(a, b):
    try:
        kq = a / b
    except ZeroDivisionError:
        print("Không chia được cho 0")
    except TypeError:
        print("Chỉ chia được số với số")
    else:
        print("Kết quả:", kq)      # chạy khi KHÔNG có lỗi
    finally:
        print("— xong phép chia —") # luôn chạy

chia(10, 2)
chia(10, 0)
chia(10, "hai")
```

| Khối | Chạy khi |
| --- | --- |
| `try` | luôn thử chạy trước |
| `except Loi` | xảy ra đúng loại lỗi đó |
| `else` | không có lỗi nào |
| `finally` | lúc nào cũng chạy (dọn dẹp, đóng file…) |

## Lấy thông tin lỗi

```python run
try:
    ds = [1, 2, 3]
    print(ds[10])
except IndexError as e:
    print("Lỗi rồi:", e)
```

## Hỏi lại đến khi nhập đúng

Mẫu rất hay dùng — kết hợp `while True`, `try` và `break`:

```python
while True:
    try:
        so = int(input("Nhập một số nguyên: "))
        break
    except ValueError:
        print("Chưa đúng, thử lại nhé!")
print("Bạn đã nhập", so)
```

## Tự báo lỗi với raise

```python run
def dat_tuoi(tuoi):
    if tuoi < 0:
        raise ValueError("Tuổi không thể âm")
    return tuoi

try:
    dat_tuoi(-5)
except ValueError as e:
    print("Bắt được:", e)
```

> [!WARN]
> Tránh viết `except:` trống không. Nó nuốt **mọi** lỗi, kể cả lỗi gõ sai tên biến, khiến bạn không biết chương trình hỏng ở đâu. Luôn ghi rõ loại lỗi muốn bắt.
