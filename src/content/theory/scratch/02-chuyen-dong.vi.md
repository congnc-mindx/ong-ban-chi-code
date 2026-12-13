---
title: Chuyển động và tọa độ
summary: Di chuyển, xoay, lướt và hiểu tọa độ x, y trên sân khấu Scratch.
concept: motion
minutes: 7
---

## Sân khấu là một tờ giấy kẻ ô

Sân khấu rộng **480** và cao **360**. Điểm chính giữa là **(x: 0, y: 0)**.

- **x** tăng khi đi sang **phải**, giảm khi sang **trái** (từ -240 đến 240).
- **y** tăng khi đi **lên**, giảm khi đi **xuống** (từ -180 đến 180).

## Các khối chuyển động hay dùng

```scratch title="Đi dạo quanh sân khấu"
event: khi bấm vào 🏁
motion: đi tới x: (0) y: (0)
motion: lướt trong (1) giây tới x: (150) y: (100)
motion: xoay ↻ (90) độ
motion: lướt trong (1) giây tới x: (-150) y: (-100)
motion: thay đổi x một lượng (20)
```

| Khối | Tác dụng |
| --- | --- |
| *di chuyển (10) bước* | đi theo hướng đang quay mặt |
| *đi tới x: y:* | dịch ngay lập tức đến một điểm |
| *lướt trong (1) giây tới...* | di chuyển mượt đến một điểm |
| *xoay ↻ (15) độ* | quay theo chiều kim đồng hồ |
| *thay đổi x một lượng (10)* | dịch ngang 10 đơn vị |

## Điều khiển bằng bàn phím

```scratch title="Bấm mũi tên để di chuyển"
event: khi bấm phím [mũi tên phải]
motion: thay đổi x một lượng (10)

event: khi bấm phím [mũi tên trái]
motion: thay đổi x một lượng (-10)
```

> [!NOTE]
> Một nhân vật có thể có **nhiều kịch bản** cùng lúc, mỗi kịch bản bắt đầu bằng một khối mũ riêng.

## Thử thách

Thêm hai kịch bản cho phím **mũi tên lên** và **mũi tên xuống** (gợi ý: dùng *thay đổi y một lượng*).
