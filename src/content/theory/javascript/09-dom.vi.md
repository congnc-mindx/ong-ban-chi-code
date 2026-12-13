---
title: DOM — JavaScript điều khiển trang web
summary: Tìm phần tử trên trang bằng querySelector rồi đổi chữ, màu sắc, thêm phần tử mới.
concept: dom
minutes: 8
---

## DOM là gì?

Khi trình duyệt đọc file HTML, nó dựng thành một **cây** các phần tử gọi là **DOM**. JavaScript có thể "với tay" vào cây này để **đổi chữ, đổi màu, thêm, xoá** bất kỳ thứ gì trên trang.

## Bước 1: Tìm phần tử

```js
document.querySelector("#tieu-de");   // tìm theo id
document.querySelector(".nut");       // phần tử đầu tiên có class "nut"
document.querySelectorAll("li");      // tất cả thẻ <li>
```

Cách viết bên trong giống hệt bộ chọn của CSS.

## Bước 2: Thay đổi nó

Bấm **Xem kết quả** để thấy trang web bị JavaScript thay đổi:

```html preview
<h2 id="tieu-de">Chào bạn!</h2>
<p class="mo-ta">Dòng này sẽ đổi màu.</p>

<script>
  const tieuDe = document.querySelector("#tieu-de");
  tieuDe.textContent = "JavaScript vừa sửa tiêu đề 🎉";

  const moTa = document.querySelector(".mo-ta");
  moTa.style.color = "crimson";
  moTa.style.fontWeight = "bold";
</script>
```

| Thuộc tính | Dùng để |
| --- | --- |
| `textContent` | đổi chữ bên trong |
| `style.xxx` | đổi CSS (viết kiểu `fontSize`, không có gạch ngang) |
| `classList.add("x")` | thêm class CSS |
| `classList.toggle("x")` | bật/tắt class |

## Bước 3: Tạo phần tử mới

```html preview
<ul id="ds"></ul>

<script>
  const ds = document.querySelector("#ds");
  const monHoc = ["Toán", "Tin", "Anh"];

  for (const mon of monHoc) {
    const li = document.createElement("li");
    li.textContent = "Môn " + mon;
    ds.appendChild(li);
  }
</script>
```

> [!NOTE]
> Đây chính là cách các trang như YouTube hiển thị danh sách video: dữ liệu là **mảng**, JavaScript tạo **một phần tử cho mỗi mục**.
