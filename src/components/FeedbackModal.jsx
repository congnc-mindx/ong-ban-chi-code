import React, { useEffect, useState } from 'react';
import { X, Send, CheckCircle2, Lightbulb, Bug, Heart, Loader2 } from 'lucide-react';
import { useI18n } from '../i18n';
import { isFirebaseConfigured, submitFeedback } from '../firebase';
import { OWNER } from '../data/legal';

// Biểu tượng phong bì có trái tim (nút Góp ý trên thanh menu)
export function MailHeartIcon({ className = 'h-[18px] w-[18px]' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <path d="M21 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7" />
      <path d="m3 7 9 6 9-6" />
      <path d="M20.4 15.6a1.7 1.7 0 0 0-2.4 0l-.3.3-.3-.3a1.7 1.7 0 1 0-2.4 2.4l2.7 2.6 2.7-2.6a1.7 1.7 0 0 0 0-2.4z" fill="currentColor" stroke="none" />
    </svg>
  );
}

const KINDS = [
  { id: 'idea', icon: Lightbulb, color: 'text-amber-400' },
  { id: 'bug', icon: Bug, color: 'text-rose-400' },
  { id: 'love', icon: Heart, color: 'text-pink-400' },
];

export default function FeedbackModal({ open, onClose, user }) {
  const { t } = useI18n();
  const [kind, setKind] = useState('idea');
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [state, setState] = useState('idle'); // idle | sending | done | error

  useEffect(() => {
    if (!open) return undefined;
    setState('idle');
    setEmail((e) => e || (user?.email && !String(user.email).endsWith('.invalid') ? user.email : ''));
    const esc = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open, user, onClose]);

  if (!open) return null;

  const send = async (e) => {
    e.preventDefault();
    const text = message.trim();
    if (text.length < 5) return;
    if (!isFirebaseConfigured) {
      // Chưa kết nối Firebase: mở ứng dụng email
      window.location.href = `mailto:${OWNER.email}?subject=${encodeURIComponent(`[Góp ý] ${t(`fb.kind.${kind}`)}`)}&body=${encodeURIComponent(text)}`;
      setState('done');
      return;
    }
    setState('sending');
    try {
      await submitFeedback({ kind, message: text, email: email.trim(), page: window.location.hash, uid: user?.uid, username: user?.username });
      setState('done');
      setMessage('');
    } catch {
      setState('error');
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="fb-title" className="w-full max-w-md animate-[pop_.18s_ease-out] rounded-t-3xl border border-slate-800 bg-surface p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:pb-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-500/15 text-pink-400">
              <MailHeartIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 id="fb-title" className="text-base font-extrabold text-white">{t('fb.title')}</h2>
              <p className="text-xs text-slate-400">{t('fb.sub')}</p>
            </div>
          </div>
          <button onClick={onClose} aria-label={t('common.close')} className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        {state === 'done' ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
            <p className="mt-4 text-base font-bold text-white">{t('fb.thanks')}</p>
            <p className="mt-1 text-sm text-slate-400">{t('fb.thanksSub')}</p>
            <button onClick={onClose} className="mt-6 rounded-xl border border-slate-700 px-5 py-2 text-sm font-bold text-slate-200 hover:border-sky-500/50">
              {t('common.close')}
            </button>
          </div>
        ) : (
          <form onSubmit={send} className="mt-5 space-y-4">
            <div className="grid grid-cols-3 gap-2">
              {KINDS.map(({ id, icon: Icon, color }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setKind(id)}
                  aria-pressed={kind === id}
                  className={`flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 text-xs font-bold transition ${
                    kind === id ? 'border-sky-500/60 bg-sky-500/10 text-white' : 'border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${color}`} />
                  {t(`fb.kind.${id}`)}
                </button>
              ))}
            </div>
            <textarea
              required
              minLength={5}
              maxLength={2000}
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t(`fb.ph.${kind}`)}
              className="w-full resize-none rounded-2xl border border-slate-800 bg-canvas px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t('fb.email')}
              className="w-full rounded-xl border border-slate-800 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none"
            />
            {state === 'error' && <p className="text-xs text-rose-400">{t('fb.error')}</p>}
            <button
              type="submit"
              disabled={state === 'sending' || message.trim().length < 5}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:opacity-50"
            >
              {state === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {t('fb.send')}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
