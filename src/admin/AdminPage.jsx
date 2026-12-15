import React, { useState } from 'react';
import { LayoutDashboard, Home, BookOpen, Newspaper, GraduationCap, MessageSquareQuote, Type, QrCode, Receipt, ShieldAlert, Loader2, MailCheck, ExternalLink, LogOut, Menu, X, Users, MessageCircleHeart, Eye } from 'lucide-react';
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
import MembersAdmin from './MembersAdmin';
import FeedbackAdmin from './FeedbackAdmin';
import MenuAdmin from './MenuAdmin';
import ThemeToggle from '../components/ThemeToggle';
import { VIEW_ROLES, setViewAs } from './viewAs';
import { navigate } from '../router';

// =============================================================
//  TRANG QUẢN TRỊ  #/admin
//  Chỉ tài khoản chicongnguyen.dev@gmail.com (email đã xác minh) vào được.
//  Mọi thay đổi lưu lên Firestore và hiện ngay trên web, không cần sửa code.
// =============================================================

const TABS = [
  { id: '', label: 'Tổng quan', icon: LayoutDashboard },
  { id: 'trang-chu', label: 'Trang chủ', icon: Home, el: HomeBuilder },
  { id: 'menu', label: 'Menu', icon: Menu, el: MenuAdmin },
  { id: 'khoa-hoc', label: 'Khóa học', icon: BookOpen, el: CoursesAdmin },
  { id: 'blog', label: 'Blog', icon: Newspaper, el: PostsAdmin },
  { id: 'ly-thuyet', label: 'Lý thuyết', icon: GraduationCap, el: LessonsAdmin },
  { id: 'cam-nhan', label: 'Cảm nhận', icon: MessageSquareQuote, el: TestimonialsAdmin },
  { id: 'chu-giao-dien', label: 'Chữ giao diện', icon: Type, el: TextsAdmin },
  { id: 'thanh-toan', label: 'Thanh toán', icon: QrCode, el: PaymentAdmin },
  { id: 'don-hang', label: 'Đơn hàng', icon: Receipt, el: OrdersAdmin },
  { id: 'thanh-vien', label: 'Thành viên', icon: Users, el: MembersAdmin },
  { id: 'gop-y', label: 'Góp ý', icon: MessageCircleHeart, el: FeedbackAdmin },
];

// Màn hình toàn trang (chưa đăng nhập / chưa có quyền) — không có header của website
function Gate({ icon: Icon, title, children }) {
  return (
    <div className="flex min-h-[100dvh] flex-col items-center justify-center bg-canvas px-4 py-10 text-center">
      <a href={hrefFor('home')} className="mb-10 flex items-center gap-3">
        <img src={`${import.meta.env.BASE_URL}avatar.png`} alt="" className="h-10 w-10 rounded-xl" />
        <span className="text-left leading-tight">
          <span className="block text-base font-extrabold text-white">
            Ông Bạn <span className="text-sky-400">Chí Code</span>
          </span>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Quản trị</span>
        </span>
      </a>
      <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-surface p-8">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
          <Icon className="h-6 w-6" />
        </div>
        <h1 className="mt-5 text-xl font-extrabold text-white">{title}</h1>
        <div className="mt-2 space-y-4 text-sm leading-relaxed text-slate-400">{children}</div>
      </div>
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
          <a key={label} href={hrefFor('admin', tab)} className="rounded-2xl border border-slate-800 bg-surface p-5 transition hover:border-sky-500/40">
            <p className="text-xs text-slate-400">{label}</p>
            <p className="mt-1 text-3xl font-extrabold text-white">{n}</p>
          </a>
        ))}
      </div>
      <Card title="Xem web như người dùng">
        <p className="-mt-2 mb-4 text-xs text-slate-400">
          Chọn một vai trò để xem website đúng như người đó thấy (menu, nút mua, khóa học bị khóa…). Chỉ đổi hiển thị trên máy này, không đổi dữ liệu thật. Thanh màu vàng ở cuối trang giúp đổi vai trò hoặc thoát.
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {Object.entries(VIEW_ROLES).map(([id, r]) => (
            <button
              key={id}
              onClick={() => {
                setViewAs(id);
                navigate('home');
              }}
              className="flex items-center gap-3 rounded-xl border border-slate-800 bg-canvas px-4 py-3 text-left text-sm font-semibold text-slate-200 transition hover:border-amber-400/50 hover:text-white"
            >
              <Eye className="h-4 w-4 shrink-0 text-amber-400" />
              {r.vi}
            </button>
          ))}
        </div>
      </Card>
      <Card title="Bắt đầu nhanh">
        <ul className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
          {TABS.slice(1).map((t) => (
            <li key={t.id}>
              <a href={hrefFor('admin', t.id)} className="flex items-center gap-3 rounded-xl border border-slate-800 bg-canvas px-4 py-3 text-slate-200 transition hover:border-sky-500/40 hover:text-white">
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

function Brand() {
  return (
    <a href={hrefFor('admin')} className="flex min-w-0 items-center gap-3">
      <img src={`${import.meta.env.BASE_URL}avatar.png`} alt="" className="h-9 w-9 shrink-0 rounded-xl" />
      <span className="min-w-0 leading-tight">
        <span className="block truncate text-sm font-extrabold text-white">
          Ông Bạn <span className="text-sky-400">Chí Code</span>
        </span>
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Quản trị website</span>
      </span>
    </a>
  );
}

function UserBox({ user, onLogout }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-canvas p-2.5">
      {user.photoURL ? (
        <img src={user.photoURL} alt="" referrerPolicy="no-referrer" className="h-8 w-8 shrink-0 rounded-full object-cover" />
      ) : (
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-sky-500/20 text-xs font-bold text-sky-300">{(user.name || 'A')[0]}</span>
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-xs font-bold text-white">{user.name}</p>
        <p className="truncate text-[10px] text-slate-500">{user.authEmail}</p>
      </div>
      <button onClick={onLogout} title="Đăng xuất" aria-label="Đăng xuất" className="rounded-lg p-2 text-slate-400 transition hover:bg-rose-500/10 hover:text-rose-300">
        <LogOut className="h-4 w-4" />
      </button>
    </div>
  );
}

export default function AdminPage({ tab = '', user, authReady, onOpenAuth, onLogout }) {
  const [badges, setBadges] = useState({});
  const [verifySent, setVerifySent] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  if (!isFirebaseConfigured)
    return (
      <Gate icon={ShieldAlert} title="Chưa kết nối Firebase">
        <p>Trang quản trị lưu nội dung lên Firestore, cần điền cấu hình Firebase vào file .env trước.</p>
      </Gate>
    );
  if (!authReady)
    return (
      <div className="flex min-h-[100dvh] items-center justify-center text-slate-400">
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
        <a href={hrefFor('home')} className="inline-block text-sky-300 hover:underline">← Về trang chủ</a>
      </Gate>
    );
  if (!user.emailVerified)
    return (
      <Gate icon={MailCheck} title="Xác minh email quản trị">
        <p>Để bảo vệ trang quản trị, email {ADMIN_EMAIL} cần được xác minh. Bấm gửi thư, mở hộp thư, bấm link rồi đăng xuất và đăng nhập lại.</p>
        <p className="text-xs">Hoặc đăng xuất rồi đăng nhập bằng “Tiếp tục với Google” với email này — Google đã xác minh sẵn.</p>
        <div className="flex justify-center gap-2">
          <Btn onClick={onLogout}>Đăng xuất</Btn>
          <Btn variant="primary" disabled={verifySent} onClick={() => sendVerification().then(() => setVerifySent(true))}>
            {verifySent ? 'Đã gửi thư xác minh' : 'Gửi thư xác minh'}
          </Btn>
        </div>
      </Gate>
    );

  const active = TABS.find((t) => t.id === tab) || TABS[0];
  const Panel = active.el;

  const nav = (
    <nav className="space-y-1" aria-label="Quản trị" onClick={() => setMenuOpen(false)}>
      {TABS.map((t) => (
        <a
          key={t.id || 'overview'}
          href={hrefFor('admin', t.id)}
          aria-current={t === active ? 'page' : undefined}
          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${t === active ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30' : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'}`}
        >
          <t.icon className="h-4 w-4 shrink-0" />
          {t.label}
          {badges[t.id] > 0 && <span className="ml-auto rounded-full bg-amber-500 px-1.5 text-[10px] font-bold text-slate-950">{badges[t.id]}</span>}
        </a>
      ))}
    </nav>
  );

  const sidebarFoot = (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <a href={hrefFor('home')} target="_blank" rel="noreferrer" className="flex flex-1 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-400 transition hover:bg-slate-800/60 hover:text-white">
          <ExternalLink className="h-4 w-4" /> Xem website
        </a>
        <ThemeToggle />
      </div>
      <label className="flex items-center gap-2 rounded-xl px-3 py-1.5 text-sm font-semibold text-slate-400">
        <Eye className="h-4 w-4 shrink-0" />
        <select
          value=""
          onChange={(e) => {
            if (!e.target.value) return;
            setViewAs(e.target.value);
            navigate('home');
          }}
          className="min-w-0 flex-1 cursor-pointer bg-transparent text-sm font-semibold text-slate-400 focus:outline-none"
          aria-label="Xem web với vai trò"
        >
          <option value="">Xem web như…</option>
          {Object.entries(VIEW_ROLES).map(([id, r]) => (
            <option key={id} value={id}>{r.vi}</option>
          ))}
        </select>
      </label>
      <UserBox user={user} onLogout={onLogout} />
    </div>
  );

  return (
    <div className="min-h-[100dvh] bg-canvas lg:grid lg:grid-cols-[clamp(220px,15vw,300px)_minmax(0,1fr)]">
      {/* Sidebar cố định (máy tính) */}
      <aside className="sticky top-0 hidden h-[100dvh] flex-col gap-6 border-r border-slate-800/80 bg-panel p-4 lg:flex">
        <Brand />
        <div className="min-h-0 flex-1 overflow-y-auto">{nav}</div>
        {sidebarFoot}
      </aside>

      {/* Thanh trên + menu trượt (điện thoại, máy tính bảng) */}
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-3 border-b border-slate-800/80 bg-canvas/90 px-4 pt-[env(safe-area-inset-top)] backdrop-blur-xl lg:hidden">
        <Brand />
        <button onClick={() => setMenuOpen(true)} aria-label="Mở menu" className="rounded-xl border border-slate-800 p-2 text-slate-300">
          <Menu className="h-5 w-5" />
        </button>
      </header>
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button className="absolute inset-0 bg-black/60" aria-label="Đóng menu" onClick={() => setMenuOpen(false)} />
          <aside className="absolute inset-y-0 left-0 flex w-[min(300px,85vw)] flex-col gap-6 border-r border-slate-800 bg-panel p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between gap-2">
              <Brand />
              <button onClick={() => setMenuOpen(false)} aria-label="Đóng menu" className="rounded-lg p-2 text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">{nav}</div>
            {sidebarFoot}
          </aside>
        </div>
      )}

      <main className="min-w-0 px-4 py-6 sm:px-6 lg:px-8 2xl:px-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-sky-400">Quản trị website</p>
            <h1 className="text-2xl font-extrabold text-white">{active.label}</h1>
          </div>
        </div>
        {Panel ? <Panel onCount={(n) => setBadges((b) => ({ ...b, [active.id]: n }))} /> : <Overview />}
      </main>
    </div>
  );
}
