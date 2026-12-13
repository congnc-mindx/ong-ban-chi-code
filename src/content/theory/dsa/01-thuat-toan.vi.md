---
title: Thuật toán là gì?
summary: Thuật toán là các bước rõ ràng để giải một bài toán; cấu trúc dữ liệu là cách sắp xếp dữ liệu để dùng cho tiện.
concept: intro
minutes: 6
---

## Thuật toán = công thức nấu ăn

Một **thuật toán** là danh sách **các bước rõ ràng, có thứ tự** để giải quyết một việc. Công thức nấu mì cũng là thuật toán:

1. Đun sôi 400ml nước.
2. Cho mì và gói gia vị vào.
3. Đợi 3 phút.
4. Tắt bếp, đổ ra bát.

Một thuật toán tốt phải:

- **Rõ ràng**: ai làm theo cũng ra cùng kết quả.
- **Có điểm dừng**: không chạy mãi mãi.
- **Đúng**: giải được bài toán.

## Ví dụ: tìm số lớn nhất

Bằng lời: *Nhớ số đầu tiên là "lớn nhất". Xem lần lượt từng số; nếu số nào lớn hơn thì nhớ số đó. Hết danh sách thì số đang nhớ là đáp án.*

```python run
diem = [7, 9, 4, 10, 8]

lon_nhat = diem[0]
for d in diem:
    if d > lon_nhat:
        lon_nhat = d

print("Điểm cao nhất:", lon_nhat)
```

## Cấu trúc dữ liệu = cách xếp đồ

Tưởng tượng tủ quần áo: xếp **lộn xộn** thì tìm một chiếc áo rất lâu; **chia ngăn** gọn gàng thì lấy ngay.

**Cấu trúc dữ liệu** là cách **sắp xếp dữ liệu** trong máy tính sao cho thêm, tìm, xoá được nhanh.

| Cấu trúc | Giống như | Bài |
| --- | --- | --- |
| Danh sách (mảng) | hàng ghế đánh số | Bài 3 |
| Ngăn xếp (stack) | chồng đĩa | Bài 4 |
| Hàng đợi (queue) | xếp hàng mua vé | Bài 4 |
| Bảng băm (dict) | danh bạ điện thoại | Bài 8 |

> [!NOTE]
> Các đề thi **Tin học trẻ** và học sinh giỏi Tin đều xoay quanh thuật toán và cấu trúc dữ liệu. Bắt đầu từ những bài này là chuẩn bị rất tốt!
