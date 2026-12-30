---
title: Nhánh, vũ trụ song song của dự án
summary: Tạo nhánh, chuyển nhánh, gộp nhánh. Thử ý tưởng mới mà không sợ làm hỏng bản đang chạy.
chapter: Chương 1 · Git một mình
concept: branch
minutes: 7
---

## Vì sao cần nhánh?

Trang web đang chạy tốt. Bạn muốn thử một ý tưởng mất ba ngày. Ngày thứ hai có người báo lỗi gấp, trong khi code của bạn đang dở dang, chưa chạy được.

Với **nhánh**, việc dở nằm riêng một chỗ. Nhánh `main` vẫn sạch, sẵn sàng để sửa lỗi gấp.

![Hai nhánh tách ra từ main rồi gộp về](git/nhanh.svg "Mỗi chấm tròn là một commit. Việc của bạn và của bạn cùng nhóm nằm trên hai nhánh khác nhau")

## Bốn lệnh là đủ dùng

```bash
git switch -c feature/trang-lien-he    # tạo nhánh mới và chuyển sang
git switch main                        # quay về nhánh main
git merge feature/trang-lien-he        # gộp nhánh kia vào nhánh đang đứng
git branch -d feature/trang-lien-he    # xóa nhánh đã gộp xong
```

> [!NOTE]
> Nhiều tài liệu viết `git checkout -b ten-nhanh` và `git checkout ten-nhanh`. Kết quả giống hệt `git switch -c` và `git switch`. Lệnh `checkout` làm quá nhiều việc nên Git tách ra `switch` (chuyển nhánh) và `restore` (khôi phục file) cho đỡ nhầm. Cả hai cách đều dùng được.

## Làm thử từ đầu đến cuối

```bash
git switch -c feature/trang-lien-he
echo "<h1>Liên hệ</h1>" > lien-he.html
git add lien-he.html
git commit -m "Thêm trang liên hệ"
git switch main
```

Mở thư mục ra xem: file `lien-he.html` **biến mất**! Đừng hoảng, nó đang nằm bên nhánh kia. Gộp về là có lại:

```bash
git merge feature/trang-lien-he
```

```text
Updating b170126..11b309d
Fast-forward
 lien-he.html | 1 +
 1 file changed, 1 insertion(+)
```

**Fast-forward** nghĩa là `main` chưa có gì mới từ lúc bạn tách nhánh, nên Git chỉ cần kéo `main` tiến lên.

## Đặt tên nhánh

Tên tốt là tên người khác đọc vào biết bạn đang làm gì:

| Loại việc | Ví dụ |
| --- | --- |
| Tính năng mới | `feature/trang-lien-he` |
| Sửa lỗi | `fix/nut-gui-khong-bam-duoc` |
| Có mã công việc | `feature/WEB-12-trang-lien-he` |

Viết thường, không dấu, nối bằng gạch ngang. Tránh những tên như `test`, `abc`, `nhanh-cua-an`.

> [!TIP]
> Trước khi tạo nhánh, tự hỏi: "Mình đang đứng ở đâu?". Gõ `git status`, dòng đầu tiên sẽ trả lời. Tách nhánh từ sai chỗ là lỗi rất hay gặp khi làm nhóm.
