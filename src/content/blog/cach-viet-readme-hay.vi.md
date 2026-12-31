---
title: Viết README sao cho người ta muốn mở dự án của bạn
description: Code hay mà README trống thì ít ai bấm vào xem. Công thức 7 phần, ví dụ trước và sau, kèm công cụ tạo README ngay trong bài.
date: 2026-12-31
tags: [Git & GitHub, Mẹo học]
cover: amber
---

Bạn làm xong một con game, đẩy lên GitHub rồi gửi link cho bạn bè. Họ bấm vào và thấy một danh sách file: `main.py`, `utils.py`, `test2.py`. Không ai biết đây là gì, chạy ra sao. Họ đóng tab.

Code của bạn không dở. Nó chỉ thiếu một lời chào. Lời chào đó tên là **README**.

## README là gì?

README là file `README.md` đặt ở thư mục gốc của dự án. Khi ai đó mở repo, GitHub tự hiện nội dung file này ngay bên dưới danh sách file. Đuôi `.md` là **Markdown**, cách viết chữ có định dạng rất đơn giản: `#` là tiêu đề, `-` là gạch đầu dòng, `**đậm**` là in đậm.

Hãy coi README như **tờ giấy dán trên hộp đồ chơi**. Trước khi mở hộp, người ta muốn biết bên trong là gì, chơi thế nào, cần thêm pin không.

README phục vụ ba người:

- **Người lạ** ghé qua, chỉ cho bạn vài giây để hiểu dự án.
- **Bạn cùng nhóm**, cần chạy được code mà không phải nhắn hỏi.
- **Chính bạn** sáu tháng nữa, khi đã quên sạch mình từng làm gì.

## Trước và sau

Đây là README hay gặp nhất:

```text title="README.md (trước)"
# game
game python cua minh
```

Còn đây là cùng dự án đó, thêm khoảng mười phút viết:

```text title="README.md (sau)"
# Rắn Săn Mồi

Game rắn săn mồi viết bằng Python, có bảng kỷ lục
và ba mức độ khó.

![Màn hình chơi game](anh/choi-game.png)

## Chạy thử

Cần có Python 3.10 trở lên.

~~~bash
git clone https://github.com/ten-ban/ran-san-moi.git
cd ran-san-moi
pip install pygame
python main.py
~~~

## Cách chơi

- Phím mũi tên: đổi hướng
- Phím P: tạm dừng
```

Code không đổi dòng nào, nhưng dự án thứ hai trông đáng để thử hơn hẳn.

## Công thức 7 phần

Không có mẫu nào đúng cho mọi dự án. Bảy phần dưới đây xếp theo thứ tự người đọc cần, ba phần đầu là bắt buộc.

### 1. Tên và một câu giới thiệu

Một câu nói được **nó là gì** và **dành cho ai**. Thử đọc to cho một người không biết code. Nếu họ hỏi lại "là sao?" thì viết lại.

| Chưa rõ | Rõ hơn |
| --- | --- |
| "Dự án cuối khóa của mình" | "Web tính điểm trung bình môn cho học sinh cấp 2" |
| "App dùng React, Tailwind, Vite" | "Sổ ghi việc cần làm, dùng được cả khi mất mạng" |

### 2. Ảnh hoặc link xem thử

Một tấm ảnh thuyết phục nhanh hơn ba đoạn văn. Có bản chạy trên mạng thì đặt link ngay trên cùng. Chưa có thì làm theo bài [đưa website lên GitHub Pages](#/blog/dua-website-len-github-pages).

### 3. Cách cài và chạy

Viết từng lệnh theo đúng thứ tự, kể cả bước bạn thấy "ai chẳng biết". Ghi rõ cần cài sẵn gì, phiên bản bao nhiêu.

> [!TIP]
> Cách kiểm tra tốt nhất: clone dự án vào một thư mục mới và chỉ làm đúng những gì README viết. Vướng ở đâu thì README thiếu ở đó. Nhờ một người bạn thử trên máy họ thì càng tốt.

### 4. Cách dùng

Phím bấm, các bước chính, một ví dụ nhập vào và kết quả ra. Phần mềm cần đăng nhập thì tạo tài khoản dùng thử riêng.

> [!WARN]
> Đừng bao giờ ghi mật khẩu thật hay khóa API vào README. Repo công khai thì cả thế giới đọc được. Lỡ ghi rồi thì đổi khóa ngay, xem [cẩm nang cứu hộ Git](#/ly-thuyet/git/cuu-ho).

### 5. Bạn học được gì

Phần này ít người viết mà lại rất đáng viết, nhất là khi dự án nằm trong hồ sơ xin học hay xin việc. Vài dòng là đủ: vì sao bạn làm, chỗ khó nhất là gì, bạn giải quyết ra sao, định làm gì tiếp.

### 6. Lời cảm ơn

Làm nhóm thì ghi tên và link của từng người. Có dùng hình ảnh, nhạc, hay làm theo video hướng dẫn thì ghi nguồn. Ghi nguồn không làm bạn kém giỏi đi, nó cho thấy bạn tử tế.

### 7. Giấy phép

Giấy phép cho người khác biết họ được làm gì với code của bạn. Không có giấy phép thì mặc định bạn giữ bản quyền, người khác xem được nhưng không có quyền tự ý dùng lại. Muốn cho mọi người dùng thoải mái, nhiều dự án chọn **MIT**. Trang [choosealicense.com](https://choosealicense.com) giải thích từng loại bằng lời dễ hiểu. Chọn xong thì thêm file `LICENSE` vào thư mục gốc và ghi tên giấy phép trong README.

## Tạo README của bạn ngay tại đây

Bấm **Sửa code**, điền thông tin dự án rồi bấm **Chạy thử**. Copy phần kết quả vào file `README.md`.

```js title="tao-readme.js" run
const duAn = {
  ten: "Rắn Săn Mồi",
  gioiThieu: "Game rắn săn mồi viết bằng Python, có bảng kỷ lục.",
  linkXemThu: "",                    // có thì dán link vào
  anh: "anh/choi-game.png",
  canCo: "Python 3.10 trở lên",
  lenhChay: ["pip install pygame", "python main.py"],
  cachDung: ["Phím mũi tên: đổi hướng", "Phím P: tạm dừng"],
  hocDuoc: "Mình học được cách dùng vòng lặp game và lưu điểm ra file.",
  camOn: ["Âm thanh lấy từ freesound.org"],
  giayPhep: "MIT",
};

function taoReadme(d) {
  const phan = [`# ${d.ten}`, d.gioiThieu];
  const muc = (tieuDe, noiDung) => noiDung && phan.push(`## ${tieuDe}`, noiDung);
  const gach = (ds) => ds.map((x) => `- ${x}`).join("\n");

  if (d.linkXemThu) phan.push(`[Xem thử tại đây](${d.linkXemThu})`);
  if (d.anh) phan.push(`![Ảnh ${d.ten}](${d.anh})`);
  muc("Chạy thử", `Cần có: ${d.canCo}\n\n~~~bash\n${d.lenhChay.join("\n")}\n~~~`);
  muc("Cách dùng", gach(d.cachDung));
  muc("Mình học được gì", d.hocDuoc);
  muc("Cảm ơn", gach(d.camOn));
  muc("Giấy phép", d.giayPhep);
  return phan.join("\n\n");
}

console.log(taoReadme(duAn));
```

Công cụ chỉ dựng khung. Phần khiến người ta nhớ dự án của bạn vẫn là những câu bạn tự viết.

## Thêm khi dự án lớn hơn

- **Mục lục**: khi README dài quá hai màn hình. GitHub cũng tự tạo sẵn một mục lục từ các tiêu đề.
- **Huy hiệu (badge)**: những nhãn nhỏ cho biết phiên bản, bài kiểm thử có qua không. Tạo ở [shields.io](https://shields.io). Ba cái là đẹp, mười cái là rối.
- **Cách đóng góp**: khi muốn người khác cùng làm. Ghi cách báo lỗi, cách mở Pull Request, hoặc tách ra file `CONTRIBUTING.md`.
- **Cách chạy kiểm thử**: một lệnh là đủ, giúp người khác tin rằng sửa xong không làm hỏng chỗ khác.

## Năm lỗi hay gặp

| Lỗi | Sửa |
| --- | --- |
| Ảnh không hiện | dùng đường dẫn tương đối như `anh/demo.png`, không dùng `C:\Users\...` |
| Lệnh cài đã cũ | sửa cách chạy thì sửa README trong cùng commit |
| Kể lể công nghệ ngay đầu bài | nói nó giúp được gì trước, công nghệ để sau |
| Một khối chữ dày đặc | chia tiêu đề, gạch đầu dòng, câu ngắn |
| Để nguyên README mẫu của công cụ tạo dự án | xóa đi, viết lại từ câu giới thiệu |

## Viết tiếng Việt hay tiếng Anh?

Tùy người đọc. Bài tập lớp, công cụ cho người Việt thì tiếng Việt là hợp lý nhất. Muốn lập trình viên nước ngoài dùng hoặc góp code thì viết tiếng Anh. Muốn cả hai, làm thêm file `README.en.md` rồi đặt link ở đầu README chính.

## Bắt tay làm luôn

Mở dự án gần nhất của bạn và tự hỏi ba câu:

1. Người lạ đọc 10 giây có biết nó làm gì không?
2. Bạn cùng lớp có tự chạy được không?
3. Có tấm ảnh nào không?

Câu nào trả lời "không" thì sửa câu đó trước. Hai mươi phút hôm nay đáng giá hơn một README hoàn hảo mà bạn cứ hẹn mãi.

Viết xong thì commit cho đúng kiểu nhé: `docs: viết lại README`. Chưa rõ vì sao lại là `docs`, xem bài [viết commit message cho người đọc](#/ly-thuyet/git/commit-message).

---

*Bài viết lấy cảm hứng từ* [How to Write a Good README File for Your GitHub Project](https://www.freecodecamp.org/news/how-to-write-a-good-readme-file/) *của Hillary Nyakundi trên freeCodeCamp.*
