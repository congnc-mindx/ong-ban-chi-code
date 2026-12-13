import React, { useState } from 'react';
import { LayoutDashboard, Home, BookOpen, Newspaper, GraduationCap, MessageSquareQuote, Type, QrCode, Receipt, ShieldAlert, Loader2, MailCheck, ExternalLink } from 'lucide-react';
import { hrefFor } from '../router';
import { ADMIN_EMAIL } from '../cms/api';
import { isFirebaseConfigured, sendVerification } from '../firebase';
import { useCms } from '../cms/store';
import { getCourses } from '../data/courses';
import { listPostSlugs } from '../content/blog';
import { listLessonKeys } from '../content/theory';
import { Btn, Card } from './ui';
import HomeBuilder from './HomeBuilder';
import CoursesAdmin from './CoursesAdmin';
import PostsAdmin from './PostsAdmin';
import LessonsAdmin from './LessonsAdmin';
import TextsAdmin from './TextsAdmin';
import TestimonialsAdmin from './TestimonialsAdmin';
import PaymentAdmin from './PaymentAdmin';
import OrdersAdmin from './OrdersAdmin';

// =============================================================
//  TRANG QUẢN TRỊ  #/admin
//  Chỉ tài khoản chicongnguyen.dev@gmail.com (email đã xác minh) vào được.
//  Mọi thay đổi lưu lên Firestore và hiện ngay trên web, không cần sửa code.
// =============================================================

const TABS = [
  { id: '', label: 'Tổng quan', icon: LayoutDashboard },
  { id: 'trang-chu', label: 'Trang chủ', icon: Home, el: HomeBuilder },
  { id: 'khoa-hoc', label: 'Khóa học', icon: BookOpen, el: CoursesAdmin },
  { id: 'blog', label: 'Blog', icon: Newspaper, el: PostsAdmin },
  { id: 'ly-thuyet', label: 'Lý thuyết', icon: GraduationCap, el: LessonsAdmin },
  { id: 'cam-nhan', label: 'Cảm nhận', icon: MessageSquareQuote, el: TestimonialsAdmin },
  { id: 'chu-giao-dien', label: 'Chữ giao diện', icon: Type, el: TextsAdmin },
  { id: 'thanh-toan', label: 'Thanh toán', icon: QrCode, el: PaymentAdmin },
  { id: 'don-hang', label: 'Đơn hàng', icon: Receipt, el: OrdersAdmin },
];

function Gate({ icon: Icon, title, children }) {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
        <Icon className="h-6 w-6" />
      </div>
      <h1 className="mt-5 text-xl font-extrabold text-white">{title}</h1>
      <div className="mt-2 space-y-4 text-sm leading-relaxed text-slate-400">{children}</div>
    </div>
  );
}

function Overview() {
  const cms = useCms();
  const stats = [
    ['Khóa học', getCourses().length, 'khoa-hoc'],
    ['Bài blog', listPostSlugs().length, 'blog'],
    ['Bài lý thuyết', listLessonKeys().length, 'ly-thuyet'],
    ['Chữ đã sửa', Object.keys(cms.site?.texts?.vi || {}).length + Object.keys(cms.site?.texts?.en || {}).length, 'chu-giao-dien'],
  ];
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(([label, n, tab]) => (
          <a key={label} href={hrefFor('admin', tab)} className="rounded-2xl border border-slate-800 bg-[#0F172A] p-5 transition hover:border-sky-500/40">
            <p className="text-xs text-slate-400">{label}</p>
            <p className="mt-1 text-3xl font-extrabold text-white">{n}</p>
          </a>
        ))}
      </div>
      <Card title="Bắt đầu nhanh">
        <ul className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
          {TABS.slice(1).map((t) => (
            <li key={t.id}>
              <a href={hrefFor('admin', t.id)} className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0B1120] px-4 py-3 text-slate-200 transition hover:border-sky-500/40 hover:text-white">
                <t.icon className="h-4 w-4 text-sky-400" />
                {t.label}
              </a>
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Cách hoạt động">
        <ul className="list-disc space-y-1.5 pl-5 text-xs leading-relaxed text-slate-400">
          <li>Sửa xong bấm <b className="text-white">Lưu & đăng</b> — người xem thấy thay đổi ở lần mở trang tiếp theo.</li>
          <li>Nội dung gốc trong code vẫn giữ nguyên; bản sửa ở đây được ưu tiên. Nút <b className="text-white">Về bản gốc</b> xóa bản sửa.</li>
          <li>Ảnh: dán đường link ảnh (Google Drive công khai, Imgur, GitHub…) vào bài viết hoặc ô ảnh.</li>
        </ul>
      </Card>
    </div>
  );
}

export default function AdminPage({ tab = '', user, authReady, onOpenAuth }) {
  const [pending, setPending] = useState(null);
  const [verifySent, setVerifySent] = useState(false);

  if (!isFirebaseConfigured)
    return (
      <Gate icon={ShieldAlert} title="Chưa kết nối Firebase">
        <p>Trang quản trị lưu nội dung lên Firestore, cần kết nối Firebase trước (xem FIREBASE.md).</p>
      </Gate>
    );
  if (!authReady)
    return (
      <div className="flex justify-center py-32 text-slate-400">
        <Loader2 className="h-5 w-5 animate-spin" />
      </div>
    );
  if (!user)
    return (
      <Gate icon={ShieldAlert} title="Đăng nhập tài khoản quản trị">
        <p>Đăng nhập bằng {ADMIN_EMAIL} (nên dùng “Tiếp tục với Google”).</p>
        <Btn variant="primary" onClick={onOpenAuth}>Đăng nhập</Btn>
      </Gate>
    );
  if ((user.authEmail || '').toLowerCase() !== ADMIN_EMAIL)
    return (
      <Gate icon={ShieldAlert} title="Không có quyền truy cập">
        <p>Tài khoản này không phải tài khoản quản trị.</p>
      </Gate>
    );
  if (!user.emailVerified)
    return (
      <Gate icon={MailCheck} title="Xác minh email quản trị">
        <p>Để bảo vệ trang quản trị, email {ADMIN_EMAIL} cần được xác minh. Bấm gửi thư, mở hộp thư, bấm link rồi đăng xuất và đăng nhập lại.</p>
        <p className="text-xs">Hoặc đăng xuất rồi đăng nhập bằng “Tiếp tục với Google” với email này — Google đã xác minh sẵn.</p>
        <Btn variant="primary" disabled={verifySent} onClick={() => sendVerification().then(() => setVerifySent(true))}>
          {verifySent ? 'Đã gửi thư xác minh' : 'Gửi thư xác minh'}
        </Btn>
      </Gate>
    );

  const active = TABS.find((t) => t.id === tab) || TABS[0];
  const Panel = active.el;

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-sky-400">Quản trị website</p>
          <h1 className="text-2xl font-extrabold text-white">{active.label}</h1>
        </div>
        <a href={hrefFor('home')} target="_blank" rel="noreferrer">
          <Btn>
            <ExternalLink className="h-3.5 w-3.5" /> Xem website
          </Btn>
        </a>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[200px_minmax(0,1fr)]">
        <nav className="-mx-4 flex gap-1 overflow-x-auto px-4 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:px-0 lg:pb-0 lg:sticky lg:top-20 lg:self-start" aria-label="Quản trị">
          {TABS.map((t) => (
            <a
              key={t.id || 'overview'}
              href={hrefFor('admin', t.id)}
              aria-current={t === active ? 'page' : undefined}
              className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${t === active ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30' : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'}`}
            >
              <t.icon className="h-4 w-4" />
              {t.label}
              {t.id === 'don-hang' && pending > 0 && <span className="ml-auto rounded-full bg-amber-500 px-1.5 text-[10px] font-bold text-slate-950">{pending}</span>}
            </a>
          ))}
        </nav>
        <div className="min-w-0">{Panel ? <Panel onCount={setPending} /> : <Overview />}</div>
      </div>
    </div>
  );
}
