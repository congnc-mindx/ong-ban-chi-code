---
title: Biến — điểm số, mạng sống, thời gian
summary: Tạo biến để đếm điểm, mạng và thời gian; dùng khối phép toán để tính.
concept: variables
minutes: 7
---

## Biến là chiếc hộp có tên

Muốn trò chơi **nhớ** điểm số, bạn cần một **biến**: chiếc hộp có tên `Điểm`, bên trong chứa một con số có thể thay đổi.

Vào nhóm **Các biến số** → **Tạo một biến** → đặt tên `Điểm`.

```scratch title="Hứng sao được điểm"
event: khi bấm vào 🏁
variable: đặt [Điểm] thành (0)
control: lặp lại mãi
  control: nếu <đang chạm [Ngôi sao]?> thì
    variable: thay đổi [Điểm] một lượng (1)
    sound: phát âm thanh [Ting]
    control: đợi (0.5) giây
  end
end
```

| Khối | Tác dụng |
| --- | --- |
| *đặt [Điểm] thành (0)* | gán giá trị — thường đặt lại khi bắt đầu game |
| *thay đổi [Điểm] một lượng (1)* | cộng thêm (số âm là trừ đi) |
| *hiện / ẩn biến* | bật tắt ô hiển thị trên sân khấu |

## Phép toán

Nhóm **Các phép toán** (màu xanh lá) giúp tính toán và so sánh:

```scratch title="Đồng hồ đếm ngược"
event: khi bấm vào 🏁
variable: đặt [Thời gian] thành (30)
control: lặp lại cho đến khi <(Thời gian) = (0)>
  control: đợi (1) giây
  variable: thay đổi [Thời gian] một lượng (-1)
end
looks: nói (kết hợp [Hết giờ! Điểm: ] (Điểm))
control: dừng [tất cả]
```

> [!NOTE]
> Khối **tròn** (như `(Điểm)`) là **giá trị** — đặt được vào ô số. Khối **lục giác** là **đúng/sai** — đặt vào điều kiện.

## Số ngẫu nhiên

*lấy ngẫu nhiên từ (1) đến (10)* giúp game không bao giờ lặp lại y hệt: vị trí sao rơi, tốc độ quái vật...
