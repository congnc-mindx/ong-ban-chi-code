// =============================================================
//  THANH TOÁN CHUYỂN KHOẢN BẰNG MÃ QR
//  1. Ảnh QR ngân hàng nằm ở: public/payment/qr.jpg
//     (tên khác thì sửa qrImage bên dưới).
//  2. Điền thông tin tài khoản để người mua chép lại khi cần.
//  Người mua chuyển khoản với NỘI DUNG = mã đơn (vd OBCC7K2QX). Bạn kiểm tra
//  tiền về, rồi xác nhận đơn trong trang quản trị #/admin → Đơn hàng.
// =============================================================

export const PAYMENT = {
  qrImage: 'payment/qr.jpg', // nằm trong thư mục public/ (VietQR · NAPAS)
  bankName: 'BIDV - PGD Thanh Xuân Bắc',
  accountNumber: '2152901867',
  accountName: 'NGUYEN CHI CONG',
  note: '', // ghi chú thêm (tùy chọn)
};

export function newOrderCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let s = '';
  for (let i = 0; i < 6; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `OBCC${s}`;
}
