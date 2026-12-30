---
title: Thực chiến, ba người làm chung một website
summary: Bài tập nhóm trong một buổi, có cố tình tạo conflict, kèm nội quy nhóm và bảng lệnh để in ra.
chapter: Chương 3 · Cứu hộ & thực chiến
concept: project
minutes: 10
---

## Nhiệm vụ

Nhóm ba bạn làm trang giới thiệu lớp trong khoảng 90 phút. Không cần code giỏi, mục tiêu là đi trọn quy trình.

| Vai | Việc | Nhánh |
| --- | --- | --- |
| An (trưởng nhóm) | tạo repo, viết README, khóa `main` | `docs/readme` |
| Bình | trang thành viên | `feature/thanh-vien` |
| Chi | trang thư viện ảnh | `feature/thu-vien-anh` |

Chỉ có một mình? Clone repo vào hai thư mục khác nhau và đóng hai vai.

## Vòng 1: khởi động

1. An tạo repo công khai `web-lop` trên GitHub, tích **Add a README file**.
2. An vào **Settings → Collaborators** mời Bình và Chi.
3. An bật khóa nhánh `main`: phải có PR, cần một người duyệt.
4. Cả ba `git clone` về máy.

**Thử luật:** Bình cố tình sửa rồi push thẳng lên `main`. Nếu bị GitHub từ chối là khóa đã hoạt động. An là chủ repo nên có thể vẫn push được, trừ khi áp dụng luật cho cả quản trị viên.

Bình vừa commit nhầm vào `main`, vậy hãy dùng cách "Code nhầm nhánh" ở bài trước để sửa.

## Vòng 2: mỗi người một nhánh

```bash
git switch main
git pull
git switch -c feature/thanh-vien
# tạo file thanh-vien.html
git add thanh-vien.html
git commit -m "feat: thêm trang thành viên"
git push -u origin feature/thanh-vien
```

Mở PR, mời một bạn khác duyệt. Người duyệt phải để lại **ít nhất một góp ý và một lời khen**. Sửa theo góp ý, push lại, rồi gộp.

## Vòng 3: tạo conflict cho biết

1. Bình và Chi cùng tạo nhánh mới từ `main`, cùng sửa **dòng đầu tiên** của `README.md` theo hai kiểu khác nhau.
2. Gộp PR của Bình trước.
3. PR của Chi sẽ báo có conflict. Chi gõ `git fetch origin`, `git merge origin/main`, bàn với Bình rồi xử lý.

## Vòng 4: phát hành

An đánh dấu bản đầu tiên:

```bash
git switch main
git pull
git tag -a v1.0.0 -m "Bản đầu tiên"
git push origin v1.0.0
```

Muốn cả lớp cùng xem, làm theo bài [Đưa website lên mạng miễn phí với GitHub Pages](#/blog/dua-website-len-github-pages).

## Đạt khi

- `main` không có commit nào đi thẳng, tất cả qua PR.
- Mỗi bạn có ít nhất một PR được gộp và đã duyệt ít nhất một PR của người khác.
- Đọc `git log --oneline` hiểu được ai làm gì.
- Đã xử lý một conflict mà không ai mất bài.

## Nội quy nhóm một trang

Dán vào `CONTRIBUTING.md` của repo rồi sửa theo ý nhóm:

```text
1. main luôn chạy được. Không push thẳng vào main.
2. Một việc = một nhánh = một PR. Tên nhánh: feature/..., fix/...
3. Bắt đầu việc mới: git switch main, git pull, rồi mới tạo nhánh.
4. Commit theo mẫu  loại: mô tả  (feat, fix, docs, ...).
5. PR cần 1 người duyệt. Sửa giao diện phải có ảnh.
6. Trả lời PR của bạn trong ngày.
7. Có conflict thì hỏi người viết đoạn kia, không tự xóa.
8. Không force push nhánh chung. Không commit mật khẩu.
```

## Bảng lệnh bỏ túi

| Muốn | Gõ |
| --- | --- |
| Xem mình đang ở đâu | `git status` |
| Lấy bản mới nhất | `git pull` |
| Tạo nhánh | `git switch -c ten-nhanh` |
| Lưu mốc | `git add ten-file` rồi `git commit -m "..."` |
| Đẩy nhánh mới lên | `git push -u origin ten-nhanh` |
| Đưa main mới vào nhánh mình | `git fetch origin` rồi `git merge origin/main` |
| Rút khỏi conflict | `git merge --abort` |
| Đảo commit đã push | `git revert ma-commit` |
| Tìm lại commit bị mất | `git reflog` |

> [!TIP]
> Đọc thêm góc nhìn của người dẫn nhóm trong bài blog [Git trong nhóm: phần khó nhất không nằm ở câu lệnh](#/blog/git-lam-viec-nhom).
