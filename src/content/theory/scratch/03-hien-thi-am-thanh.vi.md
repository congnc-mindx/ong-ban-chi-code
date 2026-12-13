---
title: Hiển thị, trang phục và âm thanh
summary: Đổi trang phục để tạo hoạt hình, nói và nghĩ, đổi kích thước, hiệu ứng màu và phát âm thanh.
concept: looks
minutes: 6
---

## Hoạt hình = đổi trang phục thật nhanh

Mỗi nhân vật có nhiều **trang phục** (costume) — giống các trang của sách lật. Đổi trang phục liên tục sẽ tạo cảm giác **chuyển động**.

```scratch title="Mèo bước đi"
event: khi bấm vào 🏁
control: lặp lại mãi
  motion: di chuyển (10) bước
  looks: trang phục kế tiếp
  control: đợi (0.2) giây
  motion: nếu chạm cạnh, bật lại
end
```

## Nói và nghĩ

```scratch title="Hội thoại"
event: khi bấm vào 🏁
looks: nói [Hôm nay học Scratch nhé!] trong (2) giây
looks: nghĩ [Hmm... làm game gì đây?] trong (2) giây
```

## Kích thước và hiệu ứng

```scratch title="Phép thuật biến hình"
event: khi nhân vật này được bấm
looks: thay đổi kích thước một lượng (20)
looks: thay đổi hiệu ứng [màu] một lượng (25)
sound: phát âm thanh [Pop]
```

| Khối | Tác dụng |
| --- | --- |
| *hiện* / *ẩn* | cho nhân vật xuất hiện hoặc biến mất |
| *đặt kích thước thành (100)%* | về kích thước gốc |
| *xóa hiệu ứng đồ họa* | trở lại màu ban đầu |
| *chuyển phông nền thành...* | đổi cảnh (sân khấu) |

> [!TIP]
> Bấm tab **Trang phục** hoặc **Âm thanh** (phía trên bảng khối) để vẽ trang phục mới hoặc thu âm giọng của chính bạn.
