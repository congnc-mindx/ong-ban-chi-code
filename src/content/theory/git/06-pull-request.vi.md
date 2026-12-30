---
title: Pull Request và cách review code tử tế
summary: Viết PR để người khác duyệt nhanh, góp ý mà không làm nhau buồn, và khóa nhánh main cho an toàn.
chapter: Chương 2 · Git theo nhóm
concept: pull-request
minutes: 9
---

## Pull Request là gì?

**Pull Request (PR)** là lời đề nghị: *"Nhánh của mình xong rồi, mọi người xem giúp, ổn thì gộp vào nhé."* GitLab gọi là *Merge Request*, cùng một ý.

PR không chỉ để bắt lỗi. Nó còn giúp cả nhóm biết phần của nhau, để một bạn nghỉ ốm thì việc vẫn chạy.

## Một PR dễ duyệt

1. **Nhỏ.** Một PR làm một việc. PR 50 dòng được đọc kỹ, PR 2.000 dòng thường chỉ nhận được câu "ok".
2. **Tự xem trước.** Mở tab **Files changed**, đọc như thể code của người khác. Bạn sẽ tự tìm ra dòng `console.log` bỏ quên.
3. **Mô tả rõ.** Làm gì, vì sao, kiểm tra bằng cách nào.
4. **Có ảnh** nếu sửa giao diện. Một ảnh trước và sau bằng mười dòng giải thích.

## Mẫu PR dùng luôn

Tạo file `.github/pull_request_template.md`, từ đó mỗi PR mới tự có sẵn khung này:

```text
## Việc đã làm
- Thêm trang liên hệ có form gửi tin nhắn

## Vì sao
Closes #12

## Cách kiểm tra
1. Mở trang Liên hệ
2. Bỏ trống ô email rồi bấm Gửi, phải thấy báo lỗi

## Ảnh màn hình
(kéo thả ảnh vào đây nếu có sửa giao diện)

## Tự kiểm tra
- [ ] Đã chạy thử trên máy
- [ ] Đã xem lại tab Files changed
- [ ] Không có mật khẩu, khóa API trong code
```

> [!TIP]
> Viết `Closes #12` trong mô tả thì khi PR được gộp vào nhánh mặc định, GitHub tự đóng issue số 12.

## Khi bạn là người review

Đọc theo thứ tự từ quan trọng đến ít quan trọng:

1. Code có làm **đúng việc** không? Trường hợp ô trống, số âm, mất mạng thì sao?
2. Có chỗ nào **nguy hiểm** không? Lộ mật khẩu, xóa nhầm dữ liệu?
3. Người khác đọc có **hiểu** không? Tên biến, hàm có rõ không?
4. Chuyện dấu cách, dấu chấm phẩy: để công cụ tự định dạng lo.

Góp ý vào **code**, không vào **người**:

| Đừng viết | Nên viết |
| --- | --- |
| "Sao lại viết ngu thế này?" | "Chỗ này nếu danh sách rỗng thì bị lỗi, mình thêm kiểm tra nhé?" |
| "Sai rồi." | "Mình bấm Gửi khi mất mạng thì trang đứng im, bạn thử xem có bị không?" |
| "Sửa lại đi." | "Góp ý nhỏ, không bắt buộc: tên `tinhTong` sẽ rõ hơn `xuLy`." |

Ghi rõ điều nào **bắt buộc**, điều nào chỉ là gợi ý. Và khi thấy đoạn hay, hãy khen.

## Khi bạn là người được góp ý

- Người ta nhận xét đoạn code, không nhận xét bạn.
- Không đồng ý thì nói lý do. Trao đổi quá ba lượt vẫn chưa xong thì gọi nhau nói chuyện năm phút.
- Sửa xong thì push tiếp lên **đúng nhánh đó**, PR tự cập nhật. Rồi nhắn lại một câu "Đã sửa, bạn xem lại giúp mình".

## Khóa nhánh main

Luật chỉ nằm trên giấy thì sẽ có ngày bị quên. Hãy để GitHub giữ luật giúp: **Settings → Branches** (hoặc **Rules → Rulesets**), thêm luật cho `main`:

- bắt buộc có Pull Request trước khi gộp,
- cần ít nhất một người duyệt,
- không cho force push.

> [!NOTE]
> Với tài khoản GitHub miễn phí, tính năng này chỉ có ở repo **công khai**. Repo riêng tư cần gói trả phí, còn không thì cả nhóm tự giữ lời với nhau.
