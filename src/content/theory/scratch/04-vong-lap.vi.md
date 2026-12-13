---
title: Vòng lặp — làm đi làm lại
summary: Dùng lặp lại N lần, lặp lại mãi và lặp lại cho đến khi để khỏi kéo cùng một khối nhiều lần.
concept: loops
minutes: 6
---

## Vì sao cần vòng lặp?

Muốn mèo vẽ hình vuông, bạn phải *đi 100 bước, xoay 90 độ* — **4 lần**. Thay vì kéo 8 khối, dùng **một vòng lặp**:

```scratch title="Vẽ hình vuông"
event: khi bấm vào 🏁
pen: xóa tất cả
pen: đặt bút xuống
control: lặp lại (4)
  motion: di chuyển (100) bước
  motion: xoay ↻ (90) độ
end
pen: nhấc bút lên
```

> [!NOTE]
> Khối **Bút vẽ** nằm trong phần **Tiện ích mở rộng** (nút xanh dưới cùng bên trái).

## Ba loại vòng lặp

| Khối | Chạy bao nhiêu lần |
| --- | --- |
| *lặp lại (10)* | đúng 10 lần |
| *lặp lại mãi* | không bao giờ dừng (cho đến khi bấm 🛑) |
| *lặp lại cho đến khi < >* | đến khi điều kiện đúng thì dừng |

## Bông hoa từ hình vuông

Lồng vòng lặp trong vòng lặp:

```scratch title="Bông hoa"
event: khi bấm vào 🏁
pen: đặt bút xuống
control: lặp lại (12)
  control: lặp lại (4)
    motion: di chuyển (80) bước
    motion: xoay ↻ (90) độ
  end
  motion: xoay ↻ (30) độ
end
```

12 hình vuông × xoay 30° = vừa tròn **360°**.

## Thử thách

Đổi số để vẽ **tam giác** (gợi ý: 3 cạnh, mỗi lần xoay 120°) và **ngôi sao** (5 cạnh, xoay 144°).
