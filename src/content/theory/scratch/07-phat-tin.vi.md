---
title: Phát tin — các nhân vật nói chuyện với nhau
summary: Dùng phát tin và khi nhận tin để phối hợp nhiều nhân vật, chuyển cảnh và kết thúc game.
concept: events
minutes: 6
---

## Vấn đề

Khi game kết thúc, **nhiều** nhân vật cần cùng làm một việc: quái vật dừng lại, phông nền đổi thành "Game Over", nhạc tắt... Làm sao để chúng biết?

## Phát tin = hô to cho cả lớp nghe

Một nhân vật **phát tin** "thua", mọi nhân vật đang **chờ tin** "thua" sẽ cùng phản ứng.

```scratch title="Nhân vật chính"
event: khi bấm vào 🏁
control: lặp lại mãi
  control: nếu <đang chạm [Quái vật]?> thì
    event: phát tin [thua]
  end
end
```

```scratch title="Sân khấu"
event: khi nhận được [thua]
looks: chuyển phông nền thành [Game Over]
sound: dừng mọi âm thanh
```

```scratch title="Quái vật"
event: khi nhận được [thua]
looks: ẩn
```

## Chuyển màn chơi

```scratch title="Cổng qua màn"
event: khi bấm vào 🏁
control: đợi cho đến khi <đang chạm [Mèo]?>
event: phát tin [màn 2] và đợi
looks: nói [Chào mừng đến màn 2!] trong (2) giây
```

> [!TIP]
> Đặt tên tin nhắn rõ ràng như `bắt đầu`, `thua`, `thắng`, `màn 2`. Game càng lớn, bạn càng cảm ơn bản thân vì điều này!

| Khối | Tác dụng |
| --- | --- |
| *phát tin [ ]* | gửi tin rồi chạy tiếp ngay |
| *phát tin [ ] và đợi* | gửi tin, đợi mọi người xử lý xong mới chạy tiếp |
| *khi nhận được [ ]* | khối mũ: bắt đầu khi có tin |
