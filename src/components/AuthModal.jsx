import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, Sparkles, Eye, EyeOff, Loader2, ArrowLeft, MailCheck, Info, AtSign, XCircle } from 'lucide-react';
import { useI18n } from '../i18n';
import {
  registerWithIdentifier,
  loginWithIdentifier,
  loginWithGoogle,
  sendResetEmail,
  authErrorKey,
  isUsernameTaken,
  normalizeUsername,
  USERNAME_RE,
} from '../firebase';

const base = import.meta.env.BASE_URL;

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
  'w-full rounded-xl border border-slate-700 bg-canvas px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20';

// mode: 'login' | 'register' | null (đóng). Mặc định mở tab Đăng nhập.
export default function AuthModal({ mode, onModeChange, onClose, onSuccess, onOpenLegal, onLocalLogin, isCloud }) {
  const { t } = useI18n();
  const [view, setView] = useState(mode || 'login'); // login | register | reset
  const [idFocus, setIdFocus] = useState(false);
  const [identifier, setIdentifier] = useState(''); // email HOẶC username (cả đăng nhập lẫn đăng ký)
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [busy, setBusy] = useState(null); // 'email' | 'google' | null
  const [error, setError] = useState('');
  const [resetSent, setResetSent] = useState(false);
  const [nameState, setNameState] = useState(''); // '' | checking | ok | taken | invalid

  useEffect(() => {
    if (mode) {
      setView(mode);
      setError('');
      setResetSent(false);
    }
  }, [mode]);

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

  // Đăng ký bằng username: kiểm tra tên còn trống (đợi ngừng gõ 400ms)
  const isEmailId = identifier.includes('@');
  useEffect(() => {
    if (view !== 'register' || identifier.includes('@')) return setNameState('');
    const u = normalizeUsername(identifier);
    if (!u) return setNameState('');
    if (!USERNAME_RE.test(u)) return setNameState('invalid');
    if (!isCloud) return setNameState('ok');
    setNameState('checking');
    const timer = setTimeout(() => {
      isUsernameTaken(u)
        .then((taken) => setNameState(taken ? 'taken' : 'ok'))
        .catch(() => setNameState(''));
    }, 400);
    return () => clearTimeout(timer);
  }, [identifier, view, isCloud]);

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
    if (!identifier.trim()) return setError(t('auth.errNeedId'));
    if (view === 'register') {
      if (nameState === 'invalid') return setError(t('auth.errUsernameInvalid'));
      if (nameState === 'taken') return setError(t('auth.errUsernameTaken'));
      if (!agreed) return setError(t('auth.errAgree'));
    }
    if (view !== 'reset' && password.length < 6) return setError(t('auth.errWeakPassword'));

    if (!isCloud) {
      if (view === 'reset') return setResetSent(true);
      const handle = normalizeUsername(identifier.split('@')[0]).replace(/[^a-z0-9_.]/g, '') || 'ban';
      const u = { name: handle, username: handle, email: isEmailId ? identifier.trim() : '' };
      onLocalLogin(u);
      return onSuccess(u);
    }

    setBusy('email');
    try {
      if (view === 'reset') {
        await sendResetEmail(identifier);
        setResetSent(true);
      } else {
        const u = view === 'register' ? await registerWithIdentifier(identifier, password) : await loginWithIdentifier(identifier, password);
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
      const u = { name: 'Công Dev', username: 'congdev', email: 'cong@ongbanchicode.vn' };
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

  const nameHint = {
    checking: <span className="text-slate-400">{t('auth.usernameChecking')}</span>,
    ok: <span className="flex items-center gap-1 text-emerald-400"><CheckCircle2 className="h-3.5 w-3.5" />{t('auth.usernameOk')}</span>,
    taken: <span className="flex items-center gap-1 text-rose-400"><XCircle className="h-3.5 w-3.5" />{t('auth.errUsernameTaken')}</span>,
    invalid: <span className="text-amber-300">{t('auth.usernameRule')}</span>,
  }[nameState] || <span className="text-slate-500">{t('auth.regHint')}</span>;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/80 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={view === 'register' ? t('auth.register') : t('auth.login')}
    >
      {/* Chiều cao cố định để chuyển tab không bị nhảy */}
      <div className="animate-sheet-up relative grid h-[min(620px,92dvh)] w-full grid-cols-1 overflow-hidden rounded-t-3xl border border-slate-800 bg-surface shadow-2xl sm:h-[min(560px,92dvh)] sm:max-w-[46rem] sm:rounded-3xl md:grid-cols-[17rem_1fr]">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/80 text-slate-400 hover:text-white"
          aria-label={t('common.close')}
        >
          <X className="h-4 w-4" />
        </button>

        {/* Bảng thương hiệu (máy tính) */}
        <div className="relative hidden flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-sky-600 via-blue-700 to-navy p-7 text-center md:flex">
          <div className="pointer-events-none absolute -top-16 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-sky-300/30 blur-3xl" />
          <img src={`${base}avatar.png`} alt="Ông Bạn Chí Code" className="relative h-32 w-32 rounded-[2rem] shadow-2xl ring-4 ring-white/15" />
          <p className="relative mt-5 text-lg font-extrabold leading-snug text-white">Ông Bạn Chí Code</p>
          <p className="relative mt-1 text-xs italic text-sky-100/90">“{t('brand.motto')}”</p>
          <ul className="relative mt-6 space-y-2 text-left text-[11px] font-medium text-sky-50">
            {[t('auth.perk1'), t('auth.perk2'), t('auth.perk3')].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <div className="flex flex-col overflow-y-auto overscroll-contain px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3 sm:px-8 sm:py-7">
          <div className="mx-auto mb-3 h-1.5 w-10 shrink-0 rounded-full bg-slate-700 sm:hidden" aria-hidden />
          {/* my-auto: căn form vào giữa cột theo chiều dọc */}
          <div className="my-auto w-full">

          {view === 'reset' ? (
            <div>
              <button type="button" onClick={() => switchView('login')} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white">
                <ArrowLeft className="h-3.5 w-3.5" /> {t('auth.backToLogin')}
              </button>
              <h2 className="mt-4 text-xl font-extrabold text-white">{t('auth.resetTitle')}</h2>
              <p className="mt-1 text-sm text-slate-400">{t('auth.resetSub')}</p>
            </div>
          ) : (
            <>
              <div className="mb-4 flex items-center gap-3 pr-10 md:hidden">
                <img src={`${base}avatar.png`} alt="" className="h-11 w-11 rounded-xl" />
                <div>
                  <p className="text-base font-extrabold text-white">{view === 'login' ? t('auth.welcomeBack') : t('auth.mobileTitle')}</p>
                  <p className="text-[11px] italic text-slate-400">{t('auth.slogan')}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 rounded-xl border border-slate-800 bg-canvas p-1 text-xs font-bold sm:text-[13px]">
                {[
                  ['login', t('auth.login')],
                  ['register', t('auth.register')],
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
            </>
          )}

          {!isCloud && (
            <p className="mt-3 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-[11px] leading-relaxed text-amber-200">
              <Info className="mt-px h-3.5 w-3.5 shrink-0" />
              {t('auth.localMode')}
            </p>
          )}

          {view === 'reset' && resetSent ? (
            <div className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-sm text-emerald-100">
              <MailCheck className="mb-2 h-6 w-6 text-emerald-300" />
              {t('auth.resetSent', { email: identifier })}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
              <div>
                <div className="relative">
                  <AtSign className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                  <input
                    aria-label={t('auth.identifier')}
                    type="text"
                    inputMode="email"
                    autoComplete={view === 'register' ? 'email' : 'username'}
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value.replace(/\s/g, ''))}
                    onFocus={() => setIdFocus(true)}
                    onBlur={() => setIdFocus(false)}
                    placeholder={t('auth.identifier')}
                    className={`${inputCls} pl-10`}
                  />
                  {/* Gợi ý nổi (không đẩy bố cục): đang gõ email → username sẽ tự tạo */}
                  {view === 'register' && idFocus && identifier && (isEmailId || nameHint) && (
                    <div role="status" className="absolute left-0 right-0 top-full z-20 mt-2 animate-[pop_.15s_ease-out] rounded-xl border border-sky-500/40 bg-elevated px-3 py-2 text-[11px] leading-snug shadow-xl shadow-black/40">
                      <span className="absolute -top-1.5 left-6 h-3 w-3 rotate-45 border-l border-t border-sky-500/40 bg-elevated" />
                      {isEmailId ? <span className="relative flex items-center gap-1.5 text-sky-200"><Info className="h-3.5 w-3.5 shrink-0" />{t('auth.regEmailHint')}</span> : <span className="relative">{nameHint}</span>}
                    </div>
                  )}
                </div>
              </div>

              {view !== 'reset' && (
                <div className="relative">
                  <input
                    aria-label={t('auth.password')}
                    type={showPw ? 'text' : 'password'}
                    autoComplete={view === 'register' ? 'new-password' : 'current-password'}
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={view === 'register' ? `${t('auth.password')} (${t('auth.pwHint').toLowerCase()})` : t('auth.password')}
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
              )}

              {view === 'login' && (
                <div className="flex justify-end">
                  <button type="button" onClick={() => switchView('reset')} className="text-xs font-semibold text-sky-400 hover:underline">
                    {t('auth.forgot')}
                  </button>
                </div>
              )}

              {view === 'register' && (
                <label className="flex cursor-pointer items-start gap-2.5 text-[11px] leading-relaxed text-slate-400">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-sky-500" />
                  <span>
                    {t('auth.agreePre')}{' '}
                    <button type="button" onClick={() => onOpenLegal('dieu-khoan')} className="font-semibold text-sky-400 hover:underline">{t('legal.terms')}</button>{' '}
                    {t('common.and')}{' '}
                    <button type="button" onClick={() => onOpenLegal('bao-mat')} className="font-semibold text-sky-400 hover:underline">{t('legal.privacyShort')}</button>.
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
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60"
              >
                {busy === 'email' && <Loader2 className="h-4 w-4 animate-spin" />}
                {view === 'register' ? (
                  <>
                    <Sparkles className="h-4 w-4" /> {t('auth.submitRegister')}
                  </>
                ) : view === 'login' ? (
                  t('auth.login')
                ) : (
                  t('auth.sendReset')
                )}
              </button>
            </form>
          )}

          {view !== 'reset' && (
            <>
              <div className="my-4 flex items-center gap-3">
                <span className="h-px flex-1 bg-slate-800" />
                <span className="text-[11px] text-slate-500">{t('auth.or')}</span>
                <span className="h-px flex-1 bg-slate-800" />
              </div>
              <button
                type="button"
                onClick={handleGoogle}
                disabled={!!busy}
                className="flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-700 bg-white py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100 disabled:opacity-60"
              >
                {busy === 'google' ? <Loader2 className="h-4 w-4 animate-spin" /> : <GoogleIcon />}
                {t('auth.google')}
              </button>
            </>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
