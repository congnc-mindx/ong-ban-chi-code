---
title: Form — ô nhập, nút bấm, lựa chọn
summary: Tạo biểu mẫu đăng ký với input, label, select, checkbox và nút gửi.
concept: forms
minutes: 7
---

## Form dùng để làm gì?

Mọi chỗ bạn **gõ thông tin** trên web — đăng nhập, tìm kiếm, bình luận — đều là **form**.

```html preview
<form>
  <label for="ten">Họ tên</label><br>
  <input id="ten" type="text" placeholder="Nguyễn Văn A"><br><br>

  <label for="email">Email</label><br>
  <input id="email" type="email" placeholder="ban@gmail.com"><br><br>

  <label for="mk">Mật khẩu</label><br>
  <input id="mk" type="password"><br><br>

  <button type="submit">Đăng ký</button>
</form>
```

- `label` + `for` giúp bấm vào chữ là con trỏ nhảy vào ô.
- `type` quyết định ô nhập trông và hoạt động thế nào.

## Các loại ô nhập

```html preview
<p>Tuổi: <input type="number" min="6" max="18" value="12"></p>
<p>Ngày sinh: <input type="date"></p>
<p>Màu yêu thích: <input type="color" value="#0ea5e9"></p>
<p>Âm lượng: <input type="range" min="0" max="100"></p>

<p>Lớp:
  <select>
    <option>Lớp 6</option>
    <option>Lớp 7</option>
    <option>Lớp 8</option>
  </select>
</p>

<p>
  <label><input type="checkbox"> Tôi thích lập trình</label><br>
  <label><input type="radio" name="gt"> Nam</label>
  <label><input type="radio" name="gt"> Nữ</label>
</p>

<textarea rows="3" cols="30" placeholder="Lời nhắn..."></textarea>
```

> [!NOTE]
> Các ô `radio` có **cùng `name`** thì chỉ chọn được **một** trong nhóm.

## Bắt buộc nhập

Thêm `required`, trình duyệt sẽ tự nhắc nếu bỏ trống:

```html preview
<form>
  <input type="email" required placeholder="Email bắt buộc">
  <button>Gửi</button>
</form>
```

## Làm form đẹp hơn với CSS

```html preview
<style>
  .o {
    display: block; width: 100%; max-width: 280px;
    padding: 10px 12px; margin-bottom: 12px;
    border: 2px solid #cbd5e1; border-radius: 10px; font-size: 15px;
  }
  .o:focus { outline: none; border-color: #0ea5e9; }
  .nut {
    background: #0ea5e9; color: white; border: 0;
    padding: 10px 20px; border-radius: 10px; font-weight: bold; cursor: pointer;
  }
</style>
<input class="o" placeholder="Tên đăng nhập">
<input class="o" type="password" placeholder="Mật khẩu">
<button class="nut">Đăng nhập</button>
```
