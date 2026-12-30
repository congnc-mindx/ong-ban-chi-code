---
title: Git Flow, GitHub Flow và chọn cái nào
summary: Hiểu main, develop, feature, release, hotfix. Và biết khi nào nhóm bạn không cần đến chúng.
chapter: Chương 2 · Git theo nhóm
concept: gitflow
minutes: 10
---

## Khi một nhánh chính là chưa đủ

Bạn làm một ứng dụng có người dùng thật. Bản 1.0 đang chạy, bản 1.1 đang làm dở, và khách vừa báo lỗi nặng ở bản 1.0. Cần chỗ riêng cho từng việc.

**Git Flow** là cách chia nhánh do Vincent Driessen đề xuất năm 2010 cho đúng tình huống này.

![Sơ đồ Git Flow với năm loại nhánh](git/git-flow.svg "Hai nhánh sống mãi là main và develop, ba loại còn lại xong việc thì xóa")

## Năm loại nhánh

| Nhánh | Chứa gì | Tách từ | Gộp vào |
| --- | --- | --- | --- |
| `main` | bản người dùng đang chạy | | |
| `develop` | code mới nhất cho bản kế tiếp | `main` | |
| `feature/...` | một tính năng | `develop` | `develop` |
| `release/...` | bản sắp phát hành, chỉ sửa lỗi | `develop` | `main` và `develop` |
| `hotfix/...` | vá lỗi gấp cho bản đang chạy | `main` | `main` và `develop` |

Cách nhớ: **main là quầy bán hàng, develop là bếp**. Món mới nấu trong bếp, nếm xong mới bưng ra quầy. Khách kêu món bị mặn thì sửa ngay tại quầy, rồi nhớ **dặn lại bếp**.

## Một lần vá gấp

```bash
git switch main
git pull
git switch -c hotfix/1.0.1
# sửa lỗi, chạy thử...
git commit -am "fix: không đăng nhập được khi tên có dấu"

git switch main
git merge --no-ff hotfix/1.0.1
git tag -a v1.0.1 -m "Vá lỗi đăng nhập"

git switch develop
git merge --no-ff hotfix/1.0.1
git branch -d hotfix/1.0.1
git push origin main develop v1.0.1
```

Ở nhóm có khóa nhánh, hai lần merge ở trên được thay bằng hai Pull Request.

> [!WARN]
> Lỗi kinh điển là vá ở `main` rồi quên gộp về `develop`. Tháng sau phát hành bản mới, lỗi cũ sống lại. Nếu lúc đó đang có nhánh `release/...`, hãy gộp bản vá vào nhánh release, nó sẽ theo về `develop` sau.

## GitHub Flow, bản gọn cho đa số nhóm

Chỉ có `main` và các nhánh ngắn. Đó chính là quy trình bảy bước bạn đã học:

`main` → tạo nhánh → commit → Pull Request → review → gộp vào `main` → đưa lên mạng.

## Chọn cái nào?

| Tình huống | Nên dùng |
| --- | --- |
| Bài tập nhóm, web cá nhân, web lớp | GitHub Flow |
| Website cập nhật liên tục | GitHub Flow |
| App, game phát hành theo phiên bản 1.0, 1.1 | Git Flow |
| Phải nuôi nhiều phiên bản cùng lúc | Git Flow |

Năm 2020, chính tác giả Git Flow [viết thêm lời nhắn](https://nvie.com/posts/a-successful-git-branching-model/): nhóm nào đưa phần mềm lên liên tục thì nên chọn cách đơn giản hơn như GitHub Flow.

> [!TIP]
> Nhóm 3 đến 5 người mới học, hãy bắt đầu bằng GitHub Flow. Khi nào thấy đau thật sự vì thiếu `develop` hay `release` thì thêm vào. Quy trình sinh ra để phục vụ nhóm, không phải ngược lại.
