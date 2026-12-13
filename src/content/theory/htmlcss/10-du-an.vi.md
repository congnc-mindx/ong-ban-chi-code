---
title: Dự án — Trang giới thiệu bản thân
summary: Ghép HTML, CSS, Flexbox, Grid và responsive thành một trang hồ sơ cá nhân hoàn chỉnh.
concept: project
minutes: 10
---

## Mục tiêu

Làm trang **"Về mình"** gồm: ảnh đại diện, lời chào, sở thích dạng thẻ và nút liên hệ. Trang phải đẹp trên cả điện thoại.

```html preview
<style>
  * { box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; margin: 0; background: #f1f5f9; color: #0f172a; }
  .dau {
    display: flex; align-items: center; gap: 16px;
    padding: 24px; background: linear-gradient(135deg, #0ea5e9, #6366f1); color: white;
  }
  .avatar {
    width: 72px; height: 72px; border-radius: 50%;
    background: white; display: grid; place-items: center; font-size: 36px;
  }
  .dau h1 { margin: 0; font-size: 22px; }
  .dau p { margin: 4px 0 0; opacity: .9; }
  .noi-dung { padding: 20px; }
  .the-ds {
    display: grid; gap: 12px;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  }
  .the {
    background: white; padding: 16px; border-radius: 14px;
    box-shadow: 0 2px 8px rgba(0,0,0,.06); transition: transform .2s;
  }
  .the:hover { transform: translateY(-4px); }
  .the b { display: block; font-size: 26px; }
  .nut {
    display: inline-block; margin-top: 16px; padding: 10px 18px;
    background: #0ea5e9; color: white; text-decoration: none;
    border-radius: 999px; font-weight: bold;
  }
  @media (max-width: 400px) {
    .dau { flex-direction: column; text-align: center; }
  }
</style>

<header class="dau">
  <div class="avatar">🧑‍💻</div>
  <div>
    <h1>Xin chào, mình là Minh!</h1>
    <p>Học sinh lớp 7 · Thích code và chơi game</p>
  </div>
</header>

<main class="noi-dung">
  <h2>Sở thích</h2>
  <div class="the-ds">
    <div class="the"><b>🎮</b>Làm game Scratch</div>
    <div class="the"><b>🐍</b>Học Python</div>
    <div class="the"><b>⚽</b>Đá bóng</div>
    <div class="the"><b>🎨</b>Vẽ tranh</div>
  </div>
  <a class="nut" href="#">📩 Liên hệ với mình</a>
</main>
```

## Bạn đã dùng những gì?

| Kiến thức | Ở đâu trong dự án |
| --- | --- |
| Thẻ HTML ngữ nghĩa | `header`, `main`, `h1`, `a` |
| Box model | `padding`, `border-radius`, `box-sizing` |
| Flexbox | phần đầu trang (ảnh + lời chào) |
| Grid | các thẻ sở thích |
| Hiệu ứng | `transition` + `:hover` nâng thẻ lên |
| Responsive | `@media` xếp dọc trên màn hẹp |

## Tự làm của riêng bạn

1. Đổi tên, emoji, màu nền chuyển màu theo phong cách của bạn.
2. Thêm mục **"Dự án của mình"** với ảnh chụp màn hình.
3. Đưa trang lên mạng miễn phí bằng **GitHub Pages** (xem bài blog hướng dẫn trên website).
