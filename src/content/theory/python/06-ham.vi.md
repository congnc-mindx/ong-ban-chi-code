---
title: Hàm với def
summary: Tự tạo "lệnh riêng" bằng def, truyền tham số và trả kết quả với return.
chapter: Chương 2 · Điều khiển luồng & hàm
concept: functions
minutes: 7
---

## Tạo hàm bằng def

```python run
def chao_hoi():
    print("Xin chào!")
    print("Chúc bạn học vui!")

chao_hoi()
chao_hoi()
```

Giống `if`, dòng `def` kết thúc bằng dấu `:` và thân hàm phải thụt lề.

## Tham số và giá trị mặc định

```python run
def chao(ten, loi_chuc="học vui"):
    print(f"Chào {ten}, chúc bạn {loi_chuc}!")

chao("Minh")
chao("Hạnh", "thi tốt")
```

`loi_chuc` có giá trị mặc định nên khi gọi có thể bỏ qua.

## return: trả kết quả

```python run
def tinh_tien(gia, so_luong):
    return gia * so_luong

tong = tinh_tien(25000, 3)
print(f"Tổng: {tong}đ")
```

> [!NOTE]
> Hàm không có `return` sẽ trả về `None` (nghĩa là "không có gì").

## Trả về nhiều giá trị

Python cho phép trả nhiều giá trị một lúc, rất tiện:

```python run
def thong_ke(danh_sach):
    return min(danh_sach), max(danh_sach), sum(danh_sach) / len(danh_sach)

thap, cao, tb = thong_ke([7, 9, 5.5, 8])
print(f"Thấp nhất {thap}, cao nhất {cao}, trung bình {tb}")
```

## Ví dụ: máy tính chia tiền

```python run
def chia_tien(tong_tien, so_nguoi):
    moi_nguoi = tong_tien / so_nguoi
    return round(moi_nguoi)

print(chia_tien(350000, 4))  # 87500
```

> [!TIP]
> Mỗi hàm chỉ nên làm **một việc** và đặt tên bằng động từ: `tinh_tong`, `kiem_tra_mat_khau`. Code sẽ dễ đọc và dễ sửa hơn rất nhiều.
