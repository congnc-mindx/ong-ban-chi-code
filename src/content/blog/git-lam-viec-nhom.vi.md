---
title: "Git trong nhóm: phần khó nhất không nằm ở câu lệnh"
description: Thuộc hết lệnh Git mà nhóm vẫn rối? Bảy nguyên tắc của người dẫn nhóm, và bộ luật tối thiểu dùng được ngay từ ngày mai.
date: 2026-12-30
tags: [Git & GitHub, Làm việc nhóm]
cover: violet
---

Gần như ai học Git cũng bắt đầu bằng danh sách lệnh: `add`, `commit`, `push`, `pull`. Học một buổi là xong. Thế mà vào làm nhóm vẫn loạn: người này đè bài người kia, đêm trước hạn nộp ngồi gỡ conflict, web hỏng mà không biết do ai.

Lý do là Git chỉ là công cụ. Cái nhóm thiếu là **thỏa thuận với nhau về cách dùng nó**. Dưới đây là bảy nguyên tắc mình cho là đáng giữ nhất, dù nhóm bạn là ba học sinh làm bài tập hay một đội lập trình đi làm.

## 1. Nhánh main là lời hứa

`main` là lời hứa: *"Lấy bản này về, chắc chắn chạy được."* Khi lời hứa còn giữ, ai cũng yên tâm bắt đầu việc mới từ đó. Khi `main` hỏng, cả nhóm dừng lại cùng lúc.

Vì vậy đừng để ai push thẳng vào `main`, **kể cả trưởng nhóm**. Trưởng nhóm mà phá luật "vì gấp quá" thì tuần sau luật không còn nữa. Tốt nhất là bật khóa nhánh trên GitHub để máy giữ luật thay người.

## 2. Nhánh sống càng lâu, gộp càng đau

Một nhánh làm hai ngày thì `main` mới thay đổi chút ít. Một nhánh làm ba tuần thì `main` đã là một dự án khác. Conflict lớn thường bắt nguồn từ **chia việc quá to**, chứ ít khi do Git.

Khi nhận một việc nghe chừng cả tuần, hãy cắt nhỏ:

- giao diện trước, chưa cần nút chạy thật,
- rồi phần xử lý,
- rồi phần báo lỗi.

Mỗi mẩu một PR, gộp được ngay khi xong.

## 3. Người viết PR phải phục vụ người đọc PR

Bạn viết code ba tiếng, người duyệt chỉ có mười phút. Mô tả càng mơ hồ thì họ càng dễ bấm duyệt cho qua, và lúc đó review chỉ còn là thủ tục.

Ba câu là đủ: *làm gì, vì sao, kiểm tra bằng cách nào*. Sửa giao diện thì thêm ảnh. Trước khi mời người khác, tự đọc lại PR của mình một lượt.

## 4. Review là để dạy nhau

Nhóm yếu dùng review để bắt bẻ. Nhóm mạnh dùng review để người mới học nhanh hơn và để không phần nào chỉ một người hiểu.

> "Chỗ này sai." khác rất xa với "Danh sách rỗng thì dòng này bị lỗi, bạn thử xem?"

Câu thứ hai chỉ ra vấn đề, cho cách kiểm tra lại, và người nhận vẫn muốn mở PR tiếp theo. Cũng đừng ngâm PR của bạn mình: để hai ngày không ai xem thì người ta sẽ dồn việc, PR lại to ra, và quay về nguyên tắc số 2.

## 5. Lịch sử commit là lá thư gửi người gác đêm

Hãy tưởng tượng 11 giờ đêm, trang web hỏng, một người mở `git log` tìm nguyên nhân. Họ thấy mười dòng "update", "fix", "fix tiếp". Họ phải đọc từng dòng code.

Nếu họ thấy `perf(anh): chỉ tải ảnh khi cuộn tới` ngay trước giờ ảnh biến mất, họ biết phải nhìn vào đâu. Quy ước `feat`, `fix`, `docs` trông có vẻ hình thức, nhưng nó mua lại rất nhiều thời gian lúc bạn mệt nhất.

## 6. Có quyền xóa lịch sử không có nghĩa là nên xóa

`git push -f` và `rebase` là đồ nghề tốt **trên nhánh của riêng bạn**. Trên nhánh chung, chúng làm bài của người khác biến mất.

Đã lên nhánh chung rồi thì dùng `git revert`: thêm một commit đảo ngược, ai cũng thấy chuyện gì đã xảy ra. Thừa nhận sai lầm công khai trong lịch sử tốt hơn giấu nó đi.

## 7. Quy trình phải nhỏ hơn nhóm

Rất nhiều nhóm ba người chép nguyên Git Flow: `main`, `develop`, `feature`, `release`, `hotfix`. Rồi mỗi lần sửa một chữ phải gộp qua ba nhánh, sau hai tuần ai cũng chán và bỏ hết.

Git Flow hợp với phần mềm **phát hành theo phiên bản**, như app hay game có bản 1.0, 1.1. Với website cập nhật liên tục, một nhánh `main` cộng các nhánh ngắn là đủ. Chính tác giả Git Flow cũng [khuyên như vậy](https://nvie.com/posts/a-successful-git-branching-model/) từ năm 2020.

> [!TIP]
> Chỉ thêm luật khi nhóm đã vấp đúng vấn đề mà luật đó giải quyết. Luật thêm "cho chuyên nghiệp" là luật bị quên đầu tiên.

## Bộ luật tối thiểu cho ngày mai

1. Không push thẳng vào `main`.
2. Một việc, một nhánh, một PR.
3. Trước khi tạo nhánh: về `main` và `git pull`.
4. PR có một người khác duyệt, trả lời trong ngày.
5. Commit viết theo mẫu `loại: mô tả`.
6. Có conflict thì hỏi người viết đoạn kia.
7. Mật khẩu, khóa API không bao giờ vào Git. Lỡ rồi thì đổi khóa trước, dọn sau.

Bảy dòng, dán lên đầu nhóm chat là chạy được.

## Khi có chuyện, hỏi "vì sao" trước "ai"

Sẽ có ngày ai đó làm hỏng `main`. Câu hỏi đầu tiên của người dẫn nhóm nên là *"Vì sao quy trình để chuyện này lọt qua?"*. Hỏi "ai làm" trước thì lần sau người ta sẽ giấu. Hỏi "vì sao" thì lần sau nhóm có thêm một chốt chặn.

Git giữ lịch sử của code. Còn cách nhóm đối xử với nhau lúc code hỏng mới quyết định nhóm có đi xa được không.

---

Muốn học từng lệnh với ví dụ cụ thể? Mình đã soạn 11 bài [Git & làm việc nhóm](#/ly-thuyet/git), từ commit đầu tiên đến bài thực chiến ba người, có cả [cẩm nang cứu hộ khi lỡ tay](#/ly-thuyet/git/cuu-ho). Rủ cả nhóm học chung nhé!
