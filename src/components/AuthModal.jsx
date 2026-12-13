import React, { useEffect, useState } from 'react';
import { X, Terminal, CheckCircle2, Sparkles, Eye, EyeOff, Loader2, ArrowLeft, MailCheck, Info } from 'lucide-react';
import { useI18n } from '../i18n';
import {
  registerWithEmail,
  loginWithEmail,
  loginWithGoogle,
  sendResetEmail,
  authErrorKey,
} from '../firebase';

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
    </svg>
  );
}

const inputCls =
  'w-full rounded-xl border border-slate-700 bg-[#0B1120] px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20';

// mode: 'login' | 'register' | null (đóng). Nút "Đăng nhập" mở 'login',
// nút "Bắt đầu miễn phí" mở 'register'.
export default function AuthModal({ mode, onModeChange, onClose, onSuccess, onOpenLegal, onLocalLogin, isCloud }) {
  const { t } = useI18n();
  const [view, setView] = useState(mode || 'register'); // login | register | reset
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(null); // 'email' | 'google' | null
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);

  useEffect(() => {
    if (mode) {
      setView(mode);
      setError('');
      setResetSent(false);
    }
  }, [mode]);

  // Khóa cuộn trang nền + đóng bằng Esc
  useEffect(() => {
    if (!mode) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mode, onClose]);

  if (!mode) return null;

  const switchView = (v) => {
    setView(v);
    setError('');
    setResetSent(false);
    if (v !== 'reset') onModeChange?.(v);
  };

  const fail = (err) => setError(t(authErrorKey(err)));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (view === 'register' && !agreed) return setError(t('auth.errAgree'));
    if (view !== 'reset' && password.length < 6) return setError(t('auth.errWeakPassword'));

    // Chế độ thử: chưa cấu hình Firebase
    if (!isCloud) {
      if (view === 'reset') return setResetSent(true);
      const u = {
        name: view === 'register' ? name.trim() || 'Bạn Chí Code' : email.split('@')[0] || 'Bạn Chí Code',
        email: email.trim(),
      };
      onLocalLogin(u);
      return onSuccess(u);
    }

    setBusy('email');
    try {
      if (view === 'reset') {
        await sendResetEmail(email.trim());
        setResetSent(true);
      } else {
        const u =
          view === 'register'
            ? await registerWithEmail(name.trim(), email.trim(), password)
            : await loginWithEmail(email.trim(), password);
        onSuccess(u);
      }
    } catch (err) {
      fail(err);
    } finally {
      setBusy(null);
    }
  };

  const handleGoogle = async () => {
    setError('');
    if (!isCloud) {
      const u = { name: 'Công Dev', email: 'cong@ongbanchicode.vn' };
      onLocalLogin(u);
      return onSuccess(u);
    }
    setBusy('google');
    try {
      onSuccess(await loginWithGoogle());
    } catch (err) {
      fail(err);
    } finally {
      setBusy(null);
    }
  };

  const tabs = (
    <div className="grid grid-cols-2 rounded-xl border border-slate-800 bg-[#0B1120] p-1 text-xs font-bold sm:w-fit sm:text-[13px]">
      {[
        ['register', t('auth.register')],
        ['login', t('auth.login')],
      ].map(([id, label]) => (
        <button
          key={id}
          type="button"
          onClick={() => switchView(id)}
          aria-pressed={view === id}
          className={`rounded-lg px-4 py-2.5 transition ${view === id ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'}`}
        >
          {label}
        </button>
      ))}
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/80 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={view === 'login' ? t('auth.login') : t('auth.register')}
    >
      {/*
        Chiều cao cố định (sm+) và tối thiểu (điện thoại) để khi chuyển giữa
        "Tạo tài khoản" và "Đăng nhập" hộp thoại không bị nhảy.
      */}
      <div className="animate-sheet-up relative grid h-[92dvh] w-full grid-cols-1 overflow-hidden rounded-t-3xl border border-slate-800 bg-[#0F172A] shadow-2xl sm:h-[min(680px,92dvh)] sm:max-w-3xl sm:rounded-3xl md:grid-cols-12">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/80 text-slate-400 hover:text-white"
          aria-label={t('common.close')}
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Brand Panel (máy tính) */}
        <div className="hidden flex-col justify-between bg-gradient-to-br from-sky-600 via-blue-700 to-slate-900 p-8 md:col-span-5 md:flex">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 backdrop-blur">
              <Terminal className="h-6 w-6 text-white" />
            </div>
            <h2 className="mt-5 text-2xl font-extrabold leading-tight text-white">{t('auth.title')}</h2>
            <p className="mt-2 text-xs leading-relaxed text-sky-100/85">{t('auth.sub')}</p>
          </div>
          <ul className="space-y-2.5 text-xs font-medium text-sky-50">
            {[t('auth.perk1'), t('auth.perk2'), t('auth.perk3')].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <div className="overflow-y-auto overscroll-contain px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-3 sm:min-h-0 sm:p-8 md:col-span-7">
          {/* tay cầm kéo của bottom sheet */}
          <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-700 sm:hidden" aria-hidden />

          {view === 'reset' ? (
            <div>
              <button type="button" onClick={() => switchView('login')} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white">
                <ArrowLeft className="h-3.5 w-3.5" /> {t('auth.backToLogin')}
              </button>
              <h2 className="mt-5 text-xl font-extrabold text-white">{t('auth.resetTitle')}</h2>
              <p className="mt-1.5 text-sm text-slate-400">{t('auth.resetSub')}</p>
            </div>
          ) : (
            <>
              <div className="mb-5 pr-10 md:hidden">
                <p className="text-lg font-extrabold text-white">{view === 'login' ? t('auth.welcomeBack') : t('auth.mobileTitle')}</p>
                <p className="mt-0.5 text-xs text-slate-400">{t('auth.sub')}</p>
              </div>
              {tabs}
            </>
          )}

          {!isCloud && (
            <p className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-[11px] leading-relaxed text-amber-200">
              <Info className="mt-px h-3.5 w-3.5 shrink-0" />
              {t('auth.localMode')}
            </p>
          )}

          {view !== 'reset' && (
            <>
              <button
                type="button"
                onClick={handleGoogle}
                disabled={!!busy}
                className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-700 bg-white py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100 disabled:opacity-60"
              >
                {busy === 'google' ? <Loader2 className="h-4 w-4 animate-spin" /> : <GoogleIcon />}
                {t('auth.google')}
              </button>
              <div className="my-5 flex items-center gap-3">
                <span className="h-px flex-1 bg-slate-800" />
                <span className="text-[11px] text-slate-500">{t('auth.orEmail')}</span>
                <span className="h-px flex-1 bg-slate-800" />
              </div>
            </>
          )}

          {view === 'reset' && resetSent ? (
            <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-sm text-emerald-100">
              <MailCheck className="mb-2 h-6 w-6 text-emerald-300" />
              {t('auth.resetSent', { email })}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className={`space-y-4 ${view === 'reset' ? 'mt-6' : ''}`} noValidate>
              {view === 'register' && (
                <div>
                  <label htmlFor="auth-name" className="mb-1.5 block text-xs font-semibold text-slate-300">{t('auth.name')}</label>
                  <input id="auth-name" type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder={t('auth.namePh')} className={inputCls} />
                </div>
              )}

              <div>
                <label htmlFor="auth-email" className="mb-1.5 block text-xs font-semibold text-slate-300">Email</label>
                <input id="auth-email" type="email" inputMode="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ban@gmail.com" className={inputCls} />
              </div>

              {view !== 'reset' && (
                <div>
                  <div className="mb-1.5 flex items-center justify-between">
                    <label htmlFor="auth-pw" className="block text-xs font-semibold text-slate-300">{t('auth.password')}</label>
                    {view === 'login' && (
                      <button type="button" onClick={() => switchView('reset')} className="text-xs font-semibold text-sky-400 hover:underline">
                        {t('auth.forgot')}
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <input
                      id="auth-pw"
                      type={showPw ? 'text' : 'password'}
                      autoComplete={view === 'register' ? 'new-password' : 'current-password'}
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={view === 'register' ? t('auth.pwHint') : '••••••••'}
                      className={`${inputCls} pr-11`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPw((v) => !v)}
                      aria-label={showPw ? t('auth.hidePw') : t('auth.showPw')}
                      className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-white"
                    >
                      {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              )}

              {view === 'register' && (
                <label className="flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-sky-500" />
                  <span>
                    {t('auth.agreePre')}{' '}
                    <button type="button" onClick={() => onOpenLegal('dieu-khoan')} className="font-semibold text-sky-400 hover:underline">{t('legal.terms')}</button>{' '}
                    {t('auth.agreeMid')}{' '}
                    <button type="button" onClick={() => onOpenLegal('bao-mat')} className="font-semibold text-sky-400 hover:underline">{t('legal.privacy')}</button>.
                  </span>
                </label>
              )}

              {error && (
                <p role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={!!busy}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60"
              >
                {busy === 'email' && <Loader2 className="h-4 w-4 animate-spin" />}
                {view === 'register' ? (
                  <>
                    <Sparkles className="h-4 w-4" /> {t('auth.submitRegister')}
                  </>
                ) : view === 'login' ? (
                  t('auth.submitLogin')
                ) : (
                  t('auth.sendReset')
                )}
              </button>

              {view !== 'reset' && (
                <p className="text-center text-xs text-slate-400">
                  {view === 'login' ? t('auth.noAccount') : t('auth.haveAccount')}{' '}
                  <button type="button" onClick={() => switchView(view === 'login' ? 'register' : 'login')} className="font-bold text-sky-400 hover:underline">
                    {view === 'login' ? t('auth.register') : t('auth.login')}
                  </button>
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
