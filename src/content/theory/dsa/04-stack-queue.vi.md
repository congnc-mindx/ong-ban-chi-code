---
title: Ngăn xếp và hàng đợi
summary: Stack vào sau ra trước như chồng đĩa; Queue vào trước ra trước như xếp hàng mua vé.
concept: stack-queue
minutes: 7
---

## Ngăn xếp (Stack) — chồng đĩa

Rửa xong đĩa nào thì **đặt lên trên cùng**. Lấy đĩa cũng lấy **cái trên cùng**. Đĩa vào **sau** lại ra **trước** — gọi là **LIFO** (*Last In, First Out*).

```python run
chong_dia = []

chong_dia.append("đĩa 1")   # đặt lên (push)
chong_dia.append("đĩa 2")
chong_dia.append("đĩa 3")
print("Chồng đĩa:", chong_dia)

print("Lấy ra:", chong_dia.pop())   # lấy trên cùng (pop)
print("Lấy ra:", chong_dia.pop())
print("Còn lại:", chong_dia)
```

Stack có ở khắp nơi: nút **Undo (Ctrl+Z)**, nút **Back** của trình duyệt.

## Ứng dụng: nút Hoàn tác

```python run
van_ban = ""
lich_su = []

for chu in ["Xin", " chào", " các", " bạn"]:
    lich_su.append(van_ban)     # lưu trạng thái cũ
    van_ban += chu
print("Đang gõ:", van_ban)

van_ban = lich_su.pop()         # Ctrl+Z
print("Sau Undo:", van_ban)
van_ban = lich_su.pop()         # Ctrl+Z lần nữa
print("Sau Undo:", van_ban)
```

## Hàng đợi (Queue) — xếp hàng mua vé

Ai đến **trước** được phục vụ **trước** — **FIFO** (*First In, First Out*).

```python run
from collections import deque

hang = deque()
hang.append("An")      # vào cuối hàng
hang.append("Bình")
hang.append("Chi")

print("Phục vụ:", hang.popleft())   # người đầu hàng
print("Phục vụ:", hang.popleft())
print("Còn chờ:", list(hang))
```

> [!NOTE]
> Dùng `deque` thay cho list vì `list.pop(0)` phải dịch cả hàng (O(n)), còn `deque.popleft()` chỉ O(1).

| | Stack 🥞 | Queue 🎟️ |
| --- | --- | --- |
| Quy tắc | Vào sau, ra trước | Vào trước, ra trước |
| Thêm | `append()` | `append()` |
| Lấy | `pop()` | `popleft()` |
| Ví dụ | Undo, nút Back | máy in, hàng chờ game online |
