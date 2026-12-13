// =============================================================
//  CẤU HÌNH FIREBASE — dán thông tin dự án Firebase của bạn vào đây
//  (Firebase Console → Project settings → Your apps → Web app → Config).
//
//  Các giá trị này KHÔNG phải mật khẩu: mọi website Firebase đều công khai
//  chúng trong trình duyệt. Dữ liệu được bảo vệ bằng Firestore Rules
//  (file firestore.rules ở thư mục gốc). Xem hướng dẫn trong FIREBASE.md.
//
//  Khi apiKey còn trống, web chạy ở "chế độ thử": đăng nhập giả lập và
//  tiến độ chỉ lưu trên trình duyệt.
// =============================================================

export const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

export const isFirebaseConfigured = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId);
