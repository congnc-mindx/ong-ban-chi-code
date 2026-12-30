---
title: Viết commit message cho người đọc
summary: Quy ước Conventional Commits với feat, fix, docs..., kèm công cụ chấm commit message chạy ngay trên web.
chapter: Chương 2 · Git theo nhóm
concept: commit-message
minutes: 8
---

## Lịch sử này giúp được gì cho bạn?

```text
a81c2f0 update
77be013 fix
0c9d1aa fix tiep
5e2b7c4 sua lai lan cuoi
```

Còn lịch sử này thì sao?

```text
a81c2f0 feat(lien-he): thêm form gửi tin nhắn
77be013 fix(lien-he): báo lỗi khi email để trống
0c9d1aa docs: hướng dẫn chạy dự án trên máy
5e2b7c4 perf(anh): nén ảnh bìa để trang tải nhanh hơn
```

Commit message viết cho **người mở nó ra lúc đang rối**: ba tháng nữa, khi web hỏng và cần tìm thủ phạm. Rất có thể người đó chính là bạn.

## Công thức Conventional Commits

```text
<loại>(phạm vi): <mô tả ngắn>

[phần thân: vì sao phải sửa]

[phần chân: mã công việc, thay đổi phá vỡ]
```

`loại` và `mô tả` là bắt buộc. `phạm vi`, thân và chân có thể bỏ.

| Loại | Dùng khi | Ví dụ |
| --- | --- | --- |
| `feat` | thêm tính năng | `feat: thêm nút đổi giao diện tối` |
| `fix` | sửa lỗi | `fix: nút Gửi không bấm được trên iPhone` |
| `docs` | sửa tài liệu | `docs: thêm cách cài đặt` |
| `style` | dấu cách, định dạng code | `style: thụt dòng lại file app.js` |
| `refactor` | viết lại cho gọn, chạy như cũ | `refactor: tách hàm kiểm tra email` |
| `perf` | chạy nhanh hơn | `perf: chỉ tải ảnh khi cuộn tới` |
| `test` | thêm, sửa bài kiểm thử | `test: thêm ca ô email trống` |
| `chore` | việc lặt vặt, cấu hình | `chore: cập nhật thư viện` |

> [!WARN]
> `style` rất hay bị hiểu nhầm. Nó nói về **cách trình bày code** (dấu cách, dấu chấm phẩy), không phải CSS. Đổi màu nút cho người dùng thấy thì là `feat` hoặc `fix`.

## Loại commit quyết định số phiên bản

Phiên bản thường có dạng `2.4.1`, lần lượt là **MAJOR.MINOR.PATCH**:

- `fix` làm tăng số cuối: 2.4.1 → 2.4.2
- `feat` làm tăng số giữa: 2.4.1 → 2.5.0
- thay đổi khiến người đang dùng phải sửa theo, đánh dấu bằng `!`, làm tăng số đầu: `feat!: đổi địa chỉ API` → 3.0.0

Viết đúng quy ước thì công cụ có thể tự tính phiên bản mới và tự soạn danh sách thay đổi.

## Thử chấm commit message của bạn

Bấm **Sửa code**, thay các câu trong danh sách rồi bấm **Chạy thử**:

```js title="cham-commit.js" run
const danhSach = [
  "update",
  "feat(lien-he): thêm form gửi tin nhắn",
  "Fix: nút gửi",
  "fix: báo lỗi khi email để trống",
  "feat!: đổi địa chỉ API",
];

const LOAI = ["feat", "fix", "docs", "style", "refactor", "perf", "test", "chore", "build", "ci"];

function cham(cau) {
  const khop = cau.match(/^(\w+)(\([^)]+\))?(!)?: (.+)$/);
  if (!khop) return "❌ chưa đúng dạng  loại: mô tả";
  const [, loai, , phaVo, moTa] = khop;
  if (!LOAI.includes(loai)) return `❌ loại "${loai}" không có trong danh sách (nhớ viết thường)`;
  if (moTa.length < 10) return "⚠️ mô tả ngắn quá, người khác đọc có hiểu không?";
  if (cau.length > 72) return "⚠️ hơi dài, chuyển bớt xuống phần thân";
  const tang = phaVo ? "MAJOR" : loai === "feat" ? "MINOR" : loai === "fix" ? "PATCH" : "không tăng";
  return `✅ tốt, phiên bản: ${tang}`;
}

for (const cau of danhSach) {
  console.log(cau);
  console.log("   " + cham(cau));
}
```

## Mẹo viết nhanh

- Thử ghép: *"Nếu gộp commit này thì nó sẽ..."* và viết tiếp phần sau.
- Phần thân trả lời **vì sao**. Còn **sửa gì** thì `git diff` đã cho thấy rồi.
- Tiếng Việt hay tiếng Anh đều được, miễn cả nhóm thống nhất một kiểu.
