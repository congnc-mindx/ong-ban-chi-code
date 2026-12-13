---
title: Dự án — Game hứng táo
summary: Ghép chuyển động, vòng lặp, điều kiện, biến và phát tin thành một trò chơi hoàn chỉnh.
concept: project
minutes: 12
---

## Luật chơi

Táo rơi từ trên trời xuống ở vị trí ngẫu nhiên. Người chơi điều khiển **cái giỏ** bằng phím mũi tên. Hứng được táo **+1 điểm**, để rơi **-1 mạng**. Hết 3 mạng là thua.

## Chuẩn bị

1. Xoá mèo, thêm nhân vật **Bowl** (giỏ) và **Apple** (táo).
2. Chọn phông nền tuỳ thích.
3. Tạo 2 biến: `Điểm` và `Mạng`.

## Kịch bản của Giỏ

```scratch title="Giỏ"
event: khi bấm vào 🏁
variable: đặt [Điểm] thành (0)
variable: đặt [Mạng] thành (3)
motion: đi tới x: (0) y: (-140)
control: lặp lại mãi
  control: nếu <phím [mũi tên phải] được bấm?> thì
    motion: thay đổi x một lượng (8)
  end
  control: nếu <phím [mũi tên trái] được bấm?> thì
    motion: thay đổi x một lượng (-8)
  end
end
```

## Kịch bản của Táo

```scratch title="Táo"
event: khi bấm vào 🏁
control: lặp lại mãi
  motion: đi tới x: (lấy ngẫu nhiên từ (-220) đến (220)) y: (170)
  control: lặp lại cho đến khi <<đang chạm [Bowl]?> hoặc <(tọa độ y) < (-170)>>
    motion: thay đổi y một lượng (-5)
  end
  control: nếu <đang chạm [Bowl]?> thì
    variable: thay đổi [Điểm] một lượng (1)
    sound: phát âm thanh [Chomp]
  control: nếu không thì
    variable: thay đổi [Mạng] một lượng (-1)
  end
  control: nếu <(Mạng) = (0)> thì
    event: phát tin [thua]
  end
end
```

## Kịch bản Sân khấu

```scratch title="Sân khấu"
event: khi nhận được [thua]
looks: chuyển phông nền thành [Game Over]
control: dừng [tất cả]
```

## Bạn đã dùng

| Kiến thức | Ở đâu |
| --- | --- |
| Tọa độ | vị trí giỏ, táo rơi từ y = 170 |
| Vòng lặp | giỏ nghe phím liên tục, táo rơi liên tục |
| Điều kiện | hứng trúng hay để rơi |
| Biến | điểm và mạng |
| Số ngẫu nhiên | táo rơi ở chỗ khác nhau |
| Phát tin | báo cho sân khấu khi thua |

## Nâng cấp

- Táo rơi **nhanh dần** khi điểm cao (thay `-5` bằng một biến `Tốc độ`).
- Thêm **quả bom**: hứng trúng là mất mạng.
- Chia sẻ game: bấm **Chia sẻ** trên Scratch để bạn bè cùng chơi.
