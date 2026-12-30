---
title: Commit đầu tiên và ba khu vực của Git
summary: Hiểu vì sao phải git add rồi mới git commit, và đọc được git status, git diff, git log.
chapter: Chương 1 · Git một mình
concept: commit
minutes: 9
---

## Ba khu vực

![Ba khu vực của Git: thư mục làm việc, khu chuẩn bị, lịch sử commit](git/ba-khu-vuc.svg "git add đưa vào khu chuẩn bị, git commit lưu thành mốc")

Hãy tưởng tượng bạn đóng thùng hàng gửi đi:

1. **Thư mục làm việc**: đồ bày trên bàn, bạn đang sửa thoải mái.
2. **Khu chuẩn bị (staging)**: những món bạn đã chọn bỏ vào thùng.
3. **Lịch sử**: thùng đã dán băng keo, ghi nhãn, cất vào kho.

Có bước 2 vì trên bàn thường lẫn nhiều thứ. Bạn vừa sửa lỗi vừa thử màu mới, nhưng chỉ muốn gửi phần sửa lỗi.

## Làm thử

```bash
mkdir web-lop
cd web-lop
git init
echo "<h1>Lớp 8A</h1>" > index.html
git status
```

Git báo có file mới chưa được theo dõi:

```text
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	index.html
```

Cho vào thùng rồi dán nhãn:

```bash
git add index.html
git commit -m "Tạo trang chủ"
```

```text
[main (root-commit) 11ff99e] Tạo trang chủ
 1 file changed, 1 insertion(+)
 create mode 100644 index.html
```

`11ff99e` là mã của commit. Mã trên máy bạn sẽ khác, không sao cả.

## Nhìn lại trước khi lưu

Thêm một dòng `<p>Xin chào!</p>` vào cuối `index.html`, lưu lại rồi gõ:

```bash
git diff
```

```text
 <h1>Lớp 8A</h1>
+<p>Xin chào!</p>
```

Dấu `+` là dòng thêm, dấu `-` là dòng bớt. Bạn vừa tự kiểm tra bài của mình.

```bash
git add index.html
git commit -m "Thêm lời chào"
git log --oneline
```

```text
b170126 Thêm lời chào
11ff99e Tạo trang chủ
```

> [!TIP]
> Tập thói quen `git status` → `git diff` → `git add` → `git commit`. Người làm lâu năm vẫn gõ `git status` cả chục lần mỗi ngày, vì xem mất một giây còn sửa nhầm mất cả buổi.

## Commit bao nhiêu là vừa?

Mỗi commit nên là **một ý trọn vẹn**, kể được bằng một câu không có chữ "và".

| Nên | Không nên |
| --- | --- |
| "Sửa nút Gửi không bấm được" | "Sửa nút và đổi màu và thêm trang mới" |
| commit khi một phần nhỏ đã chạy | dồn cả tuần vào một commit |

Commit nhỏ thì khi có lỗi, bạn gỡ đúng phần hỏng mà không mất phần tốt.

## File không nên đưa vào Git

Tạo file tên `.gitignore` ở thư mục gốc:

```text
node_modules/
dist/
__pycache__/
.env
.DS_Store
```

> [!WARN]
> File `.env` chứa mật khẩu hay khóa API **không được** đưa lên Git. `.gitignore` chỉ có tác dụng với file **chưa từng** được commit. Lỡ commit rồi thì gõ `git rm --cached .env` để Git thôi theo dõi, và **đổi ngay mật khẩu đó** vì nó vẫn nằm trong lịch sử.
