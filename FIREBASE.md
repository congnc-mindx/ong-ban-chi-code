# Kết nối Firebase (đăng nhập + lưu tiến độ học)

Khi chưa kết nối, web chạy ở **chế độ thử**: đăng nhập giả lập, tiến độ chỉ lưu trên trình duyệt (hộp đăng nhập hiện dòng chữ vàng "Chế độ thử"). Làm 6 bước dưới đây (~10 phút) để có tài khoản thật, đồng bộ mọi thiết bị.

## 1. Tạo dự án
1. Vào https://console.firebase.google.com → **Add project** (Thêm dự án), đặt tên ví dụ `ong-ban-chi-code`. Google Analytics: tắt cũng được.

## 2. Thêm ứng dụng Web và lấy cấu hình
1. Trong dự án, bấm biểu tượng **`</>`** (Web) → đặt tên app → **Register app** (không cần chọn Firebase Hosting).
2. Firebase hiện một đoạn `const firebaseConfig = { apiKey: ..., ... }`. Giữ trang này để copy ở bước 6.

## 3. Bật đăng nhập
**Build → Authentication → Get started → Sign-in method**:
- **Email/Password** → Enable → Save.
- **Google** → Enable → chọn email hỗ trợ → Save.

Rồi vào tab **Settings → Authorized domains** → **Add domain** → thêm `congnc-mindx.github.io`
(đã có sẵn `localhost` để chạy thử trên máy).

## 4. Tạo cơ sở dữ liệu Firestore
**Build → Firestore Database → Create database** → chọn vị trí `asia-southeast1 (Singapore)` → chọn **Start in production mode**.

## 5. Dán quy tắc bảo mật
Trong Firestore → tab **Rules** → xóa hết, dán toàn bộ nội dung file `firestore.rules` ở thư mục gốc dự án → **Publish**.
Quy tắc này đảm bảo mỗi người chỉ đọc/ghi được tiến độ của chính mình.

## 6. Dán cấu hình vào dự án
Ở thư mục gốc, sao chép `.env.example` thành `.env` và điền giá trị từ bước 2:

```bash
cp .env.example .env
```

```env
VITE_FIREBASE_API_KEY=AIza...
VITE_FIREBASE_AUTH_DOMAIN=ong-ban-chi-code.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=ong-ban-chi-code
VITE_FIREBASE_STORAGE_BUCKET=ong-ban-chi-code.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=1234567890
VITE_FIREBASE_APP_ID=1:1234567890:web:abc123
```

Chạy thử `npm run dev`, đăng ký một tài khoản. Sau đó commit **cả file `.env`** và push — GitHub Actions sẽ build với cấu hình này.

> Các giá trị trên là cấu hình web công khai (website Firebase nào cũng lộ chúng trong trình duyệt), không phải mật khẩu. Dữ liệu được bảo vệ bởi Firestore Rules ở bước 5.

## Dữ liệu được lưu ở đâu?
Mỗi người dùng có một tài liệu `users/{uid}` trong Firestore:

| Trường | Nội dung |
| --- | --- |
| `xp`, `streak`, `lastActive` | điểm XP, chuỗi ngày học, ngày học gần nhất |
| `activity` | số hoạt động theo ngày (vẽ bản đồ nhiệt) |
| `solvedIds` | bài luyện code đã giải |
| `readLessonIds` | bài lý thuyết đã đánh dấu hiểu |
| `ownedCourseIds` | khóa học đã mở (chỉ chủ web sửa) |
| `username`, `displayName`, `bio` | hồ sơ |

Tiến độ làm khi **chưa đăng nhập** sẽ tự gộp vào tài khoản ở lần đăng nhập đầu tiên.

## Xác nhận đơn chuyển khoản (mở khóa khóa học)
1. Đặt ảnh QR của bạn vào `public/payment/qr.png` và điền thông tin tài khoản trong `src/data/payment.js`.
2. Người mua quét QR, chuyển khoản với **nội dung = mã đơn** (vd `OBCC7K2QX`) rồi bấm "Tôi đã chuyển khoản" → web tạo tài liệu `orders/OBCC7K2QX` trạng thái `pending`.
3. Khi tiền về, mở **Firestore → Data**:
   - `orders/<mã đơn>` → sửa trường `status` thành `paid`.
   - Xem trường `uid` của đơn → mở `users/<uid>` → thêm/sửa trường `ownedCourseIds` (kiểu **array**) và thêm id khóa học trong `items` của đơn (vd `react-tailwind-pro-03`).
4. Người mua tải lại trang là thấy khóa học đã mở.

> Trình duyệt **không thể** tự ghi `ownedCourseIds` hay đổi `status` đơn — quy tắc trong `firestore.rules` chặn việc đó. Sau mỗi lần cập nhật dự án, nhớ dán lại nội dung `firestore.rules` vào Firestore → Rules → Publish.

## Username
Đăng ký chỉ cần **email hoặc username** + mật khẩu; đăng nhập bằng email **hoặc** username. Đăng ký bằng username thì tài khoản dùng email nội bộ `…@users.ongbanchicode.invalid` (không gửi thư được) cho tới khi người học thêm email thật trong "Chỉnh sửa hồ sơ" (Firebase gửi thư xác nhận). Đăng ký bằng email thì username được tạo tự động và đổi được trong hồ sơ. Bảng `usernames/{username}` lưu `{ uid, email }` để tra email khi đăng nhập bằng username (chỉ đọc được từng tên, không liệt kê được). Đăng nhập Google lần đầu sẽ tự tạo username từ email. Tên hiển thị và giới thiệu sửa ở trang tài khoản → "Chỉnh sửa hồ sơ".


## Trang quản trị (#/admin)

- Tài khoản quản trị: **chicongnguyen.dev@gmail.com** (email phải được xác minh — đăng nhập bằng Google là xong).
- Sau khi cập nhật code: Firebase Console → Firestore → **Rules** → dán lại nội dung `firestore.rules` → **Publish**.
- Mở `https://<tên>.github.io/ong-ban-chi-code/#/admin` hoặc menu tài khoản → “Quản trị website”.
- Nội dung sửa trong admin lưu ở các collection `cms`, `cms_courses`, `cms_posts`, `cms_lessons`; bản gốc trong code vẫn giữ, nút “Về bản gốc” xóa bản sửa.
- Ảnh: dán link ảnh công khai (chưa dùng Firebase Storage).
