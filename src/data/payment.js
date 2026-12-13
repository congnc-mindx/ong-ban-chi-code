// =============================================================
//  THANH TOÁN CHUYỂN KHOẢN BẰNG MÃ QR
//  1. Đặt ảnh QR ngân hàng/ví của bạn vào: public/payment/qr.png
//     (tên khác thì sửa qrImage bên dưới).
//  2. Điền thông tin tài khoản để người mua chép lại khi cần.
//  Người mua chuyển khoản với NỘI DUNG = mã đơn (vd OBCC7K2QX). Bạn kiểm tra
//  tiền về, rồi vào Firebase Console mở khóa (xem FIREBASE.md → "Xác nhận đơn").
// =============================================================

export const PAYMENT = {
  qrImage: 'payment/qr.png', // nằm trong thư mục public/
  bankName: '', // vd 'MB Bank'
  accountNumber: '', // vd '0123456789'
  accountName: '', // vd 'NGUYEN CHI CONG'
  note: '', // ghi chú thêm (tùy chọn)
};

export function newOrderCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `OBCC${s}`;
}
