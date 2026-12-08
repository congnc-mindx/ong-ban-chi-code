import React, { useState } from 'react';
import { X, Terminal, CheckCircle2, Sparkles } from 'lucide-react';

export default function AuthModal({ isOpen, onClose, onSuccess, onOpenLegal }) {
  const [mode, setMode] = useState('register'); // register | login
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const displayName =
      mode === 'register'
        ? name.trim() || 'Bạn Chí Code'
        : (email.split('@')[0] || 'Bạn Chí Code');
    onSuccess({
      name: displayName,
      email: email.trim() || 'demo@ongbanchicode.vn',
    });
  };

  const handleDemoLogin = () => {
    onSuccess({
      name: 'Công Dev',
      email: 'cong@ongbanchicode.vn',
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl border border-slate-800 bg-[#0F172A] shadow-2xl md:grid-cols-12">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/80 text-slate-400 hover:text-white"
          aria-label="Đóng"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Brand Panel */}
        <div className="hidden flex-col justify-between bg-gradient-to-br from-sky-600 via-blue-700 to-slate-900 p-8 md:col-span-5 md:flex">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <Terminal className="h-6 w-6 text-white" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold leading-tight text-white">
              Bắt đầu hành trình lập trình cùng Ông Bạn Chí Code
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-sky-100/85">
              Một tài khoản duy nhất để luyện code 5 ngôn ngữ, lưu điểm XP và học toàn bộ khóa học Pro.
            </p>
          </div>

          <ul className="space-y-2.5 text-xs font-medium text-sky-50">
            {[
              'Chấm code trực tiếp trên trình duyệt',
              'Đồng bộ Streak & Góc học tập',
              'Tặng mã CHICODE20 giảm 20% khóa Pro',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Right Form Panel */}
        <div className="p-6 sm:p-8 md:col-span-7">
          <div className="flex w-fit rounded-xl border border-slate-800 bg-[#0B1120] p-1 text-xs font-bold">
            <button
              type="button"
              onClick={() => setMode('register')}
              className={`rounded-lg px-4 py-2 transition ${
                mode === 'register'
                  ? 'bg-sky-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Tạo tài khoản miễn phí
            </button>
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`rounded-lg px-4 py-2 transition ${
                mode === 'login'
                  ? 'bg-sky-500 text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Đã có tài khoản
            </button>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {mode === 'register' && (
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-slate-300">
                  Tên hiển thị của bạn
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Chí Công"
                  className="w-full rounded-xl border border-slate-700 bg-[#0B1120] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                />
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ban@gmail.com"
                className="w-full rounded-xl border border-slate-700 bg-[#0B1120] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-slate-300">Mật khẩu</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-700 bg-[#0B1120] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
              />
            </div>

            {mode === 'register' && (
              <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                <input
                  type="checkbox"
                  required
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-sky-500"
                />
                <span>
                  Tôi đồng ý với{' '}
                  <button type="button" onClick={() => onOpenLegal('dieu-khoan')} className="font-semibold text-sky-400 hover:underline">Điều khoản sử dụng</button>{' '}
                  và cho phép xử lý dữ liệu cá nhân theo{' '}
                  <button type="button" onClick={() => onOpenLegal('bao-mat')} className="font-semibold text-sky-400 hover:underline">Chính sách bảo vệ dữ liệu cá nhân</button>.
                </span>
              </label>
            )}

            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110"
            >
              {mode === 'register' ? 'Bắt đầu học miễn phí' : 'Tiếp tục vào học'}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3">
            <span className="h-px flex-1 bg-slate-800" />
            <span className="text-[11px] text-slate-500">hoặc trải nghiệm nhanh</span>
            <span className="h-px flex-1 bg-slate-800" />
          </div>

          <button
            type="button"
            onClick={handleDemoLogin}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 py-2.5 text-xs font-bold text-sky-300 transition hover:bg-sky-500/20"
          >
            <Sparkles className="h-4 w-4" />
            Vào nhanh bằng tài khoản Demo
          </button>
        </div>
      </div>
    </div>
  );
}
