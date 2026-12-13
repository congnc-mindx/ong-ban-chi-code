---
title: Dự án nhỏ — Danh sách việc cần làm
summary: Ghép biến, mảng, hàm, DOM và sự kiện thành một ứng dụng To-do hoàn chỉnh.
concept: project
minutes: 10
---

## Mục tiêu

Làm một ứng dụng **To-do**: gõ việc cần làm → bấm Thêm → việc hiện ra danh sách → bấm vào để đánh dấu xong. Dùng lại mọi thứ đã học:

- **Mảng** lưu danh sách việc
- **Object** cho từng việc `{ ten, xong }`
- **Hàm** vẽ lại danh sách
- **DOM + sự kiện** để tương tác

## Toàn bộ code

Bấm **Xem kết quả**, thử thêm vài việc rồi bấm vào chúng:

```html preview
<style>
  body { font-family: sans-serif; }
  li { cursor: pointer; padding: 4px 0; }
  li.xong { text-decoration: line-through; color: #94a3b8; }
</style>

<h3>📝 Việc cần làm</h3>
<input id="o" placeholder="VD: Làm bài tập Toán">
<button id="them">Thêm</button>
<ul id="ds"></ul>
<p id="dem"></p>

<script>
  const viec = [];

  function veLai() {
    const ds = document.querySelector("#ds");
    ds.innerHTML = "";
    viec.forEach((v, i) => {
      const li = document.createElement("li");
      li.textContent = v.ten;
      if (v.xong) li.classList.add("xong");
      li.addEventListener("click", () => {
        viec[i].xong = !viec[i].xong;
        veLai();
      });
      ds.appendChild(li);
    });
    const conLai = viec.filter((v) => !v.xong).length;
    document.querySelector("#dem").textContent = `Còn ${conLai} việc chưa xong`;
  }

  document.querySelector("#them").addEventListener("click", () => {
    const o = document.querySelector("#o");
    const ten = o.value.trim();
    if (ten === "") return;
    viec.push({ ten, xong: false });
    o.value = "";
    veLai();
  });

  veLai();
</script>
```

## Hiểu luồng chạy

1. Người dùng bấm **Thêm** → thêm object mới vào mảng `viec`.
2. Gọi `veLai()` → xoá danh sách cũ, tạo lại `<li>` cho từng việc.
3. Bấm vào một việc → đảo `xong` thành `true/false` → lại gọi `veLai()`.

> [!TIP]
> Ý tưởng "**dữ liệu thay đổi → vẽ lại giao diện**" chính là cách React (thư viện làm nên website này) hoạt động.

## Tự nâng cấp

- Thêm nút ❌ để xoá một việc (gợi ý: `viec.splice(i, 1)`).
- Cho phép nhấn **Enter** để thêm (sự kiện `keydown`, kiểm tra `e.key === "Enter"`).
- Đếm thêm số việc **đã xong**.
