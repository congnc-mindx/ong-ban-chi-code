import React, { useEffect, useState } from 'react';
import { X, Trash2, Tag, ShieldCheck, ShoppingBag, ArrowLeft, Copy, Check, QrCode, Loader2, Clock, CheckCircle2 } from 'lucide-react';
import { POLICY } from '../data/legal';
import { PAYMENT as PAYMENT_FILE, newOrderCode } from '../data/payment';
import { useCms } from '../cms/store';
import { useI18n } from '../i18n';
import { locCourse } from '../i18n/data';
import { hrefFor } from '../router';

const base = import.meta.env.BASE_URL;

// Thông tin thanh toán: bản sửa trong Quản trị → Thanh toán ghi đè file src/data/payment.js
function usePayment() {
  const cms = useCms();
  const over = Object.fromEntries(Object.entries(cms.site?.payment || {}).filter(([, v]) => v));
  return { ...PAYMENT_FILE, ...over };
}

function CopyRow({ label, value, mono = true }) {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);
  if (!value) return null;
  return (
    <div className="flex items-center justify-between gap-3 border-b border-slate-800/70 py-2.5 last:border-0">
      <span className="text-xs text-slate-400">{label}</span>
      <button
        type="button"
        onClick={() => {
          navigator.clipboard?.writeText(String(value));
          setCopied(true);
          setTimeout(() => setCopied(false), 1200);
        }}
        className={`flex min-w-0 items-center gap-1.5 text-right text-sm font-bold text-white hover:text-sky-300 ${mono ? 'font-mono' : ''}`}
        title={t('md.copy')}
      >
        <span className="truncate">{value}</span>
        {copied ? <Check className="h-3.5 w-3.5 shrink-0 text-emerald-400" /> : <Copy className="h-3.5 w-3.5 shrink-0 text-slate-500" />}
      </button>
    </div>
  );
}

function QrImage() {
  const { t } = useI18n();
  const PAYMENT = usePayment();
  const src = /^https?:/.test(PAYMENT.qrImage) ? PAYMENT.qrImage : base + PAYMENT.qrImage;
  const [failed, setFailed] = useState(false);
  if (failed)
    return (
      <div className="flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-600 bg-slate-900 p-6 text-center">
        <QrCode className="h-10 w-10 text-slate-600" />
        <p className="text-xs text-slate-400">{t('pay.qrMissing')}</p>
        <code className="text-[11px] text-sky-300">public/{PAYMENT.qrImage}</code>
      </div>
    );
  return (
    <img
      src={src}
      alt={t('pay.qrAlt')}
      onError={() => setFailed(true)}
      className="aspect-square w-full rounded-2xl bg-white object-contain p-3"
    />
  );
}

// Giỏ hàng 3 bước: cart → pay (QR chuyển khoản) → done (đơn chờ xác nhận)
export default function CartDrawer({ isOpen, onClose, cartCourses, onRemoveItem, user, onRequireLogin, onPlaceOrder, onOpenLegal }) {
  const { t, lang, money } = useI18n();
  const PAYMENT = usePayment();
  const [couponInput, setCouponInput] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [couponMsg, setCouponMsg] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [step, setStep] = useState('cart');
  const [orderCode, setOrderCode] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [placed, setPlaced] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen && step === 'done') return;
    if (!isOpen) {
      setStep('cart');
      setError('');
    }
  }, [isOpen, step]);

  if (!isOpen) return null;

  const courses = cartCourses.map((c) => locCourse(c, lang));
  const subtotal = courses.reduce((sum, c) => sum + c.price, 0);
  const discount = discountApplied ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal - discount;

  const handleApplyCoupon = () => {
    const ok = couponInput.trim().toUpperCase() === 'CHICODE20';
    setDiscountApplied(ok);
    setCouponMsg(ok ? 'ok' : 'bad');
  };

  const goPay = () => {
    if (!agreed) return;
    if (!user) {
      onRequireLogin();
      return;
    }
    setOrderCode((c) => c || newOrderCode());
    setStep('pay');
  };

  const confirmTransfer = async () => {
    setBusy(true);
    setError('');
    try {
      const order = await onPlaceOrder({
        code: orderCode,
        items: courses.map((c) => ({ id: c.id, title: c.title, price: c.price })),
        amount: total,
      });
      setPlaced(order);
      setStep('done');
      setAgreed(false);
      setCouponInput('');
      setDiscountApplied(false);
      setCouponMsg('');
      setOrderCode('');
    } catch {
      setError(t('pay.error'));
    } finally {
      setBusy(false);
    }
  };

  const title = step === 'pay' ? t('pay.title') : step === 'done' ? t('pay.doneTitle') : t('cart.title', { n: courses.length });

  return (
    <div className="fixed inset-0 z-[70] flex justify-end bg-slate-950/75 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-[#0F172A] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-800 px-5 py-4 pt-[calc(1rem+env(safe-area-inset-top))] sm:px-6">
          <div className="flex min-w-0 items-center gap-2">
            {step === 'pay' ? (
              <button onClick={() => setStep('cart')} aria-label={t('pay.back')} className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-300 hover:text-white">
                <ArrowLeft className="h-4 w-4" />
              </button>
            ) : (
              <ShoppingBag className="h-5 w-5 text-sky-400" />
            )}
            <h2 className="truncate text-base font-extrabold text-white">{title}</h2>
          </div>
          <button onClick={onClose} aria-label={t('common.close')} className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:text-white">
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Thanh bước */}
        {step !== 'done' && courses.length > 0 && (
          <div className="flex items-center gap-2 border-b border-slate-800 px-5 py-3 text-[11px] font-bold sm:px-6">
            {[
              ['cart', t('pay.step1')],
              ['pay', t('pay.step2')],
              ['done', t('pay.step3')],
            ].map(([id, label], i) => {
              const idx = ['cart', 'pay', 'done'].indexOf(step);
              const active = i <= idx;
              return (
                <React.Fragment key={id}>
                  {i > 0 && <span className={`h-px flex-1 ${active ? 'bg-sky-500' : 'bg-slate-800'}`} />}
                  <span className={`flex items-center gap-1.5 ${active ? 'text-sky-300' : 'text-slate-500'}`}>
                    <span className={`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${active ? 'bg-sky-500 text-slate-950' : 'bg-slate-800'}`}>{i + 1}</span>
                    {label}
                  </span>
                </React.Fragment>
              );
            })}
          </div>
        )}

        {/* ===== BƯỚC 3: ĐÃ ĐẶT ĐƠN ===== */}
        {step === 'done' ? (
          <div className="flex flex-1 flex-col items-center justify-center overflow-y-auto p-6 text-center">
            <img src={`${base}avatar.png`} alt="" className="h-20 w-20 rounded-2xl border border-slate-700" />
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300">
              <Clock className="h-3.5 w-3.5" /> {t('pay.pending')}
            </div>
            <h3 className="mt-3 text-lg font-extrabold text-white">{t('pay.thanks')}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{t('pay.doneSub', { hours: POLICY.activationHours })}</p>
            {placed && (
              <div className="mt-5 w-full rounded-2xl border border-slate-800 bg-[#0B1120] px-4 py-1 text-left">
                <CopyRow label={t('pay.orderCode')} value={placed.code} />
                <CopyRow label={t('pay.amount')} value={money(placed.amount)} mono={false} />
              </div>
            )}
            <a
              href={hrefFor('account', 'khoa-hoc')}
              onClick={onClose}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-glow"
            >
              {t('pay.viewOrders')}
            </a>
          </div>
        ) : step === 'pay' ? (
          /* ===== BƯỚC 2: QUÉT QR ===== */
          <div className="flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6">
            <div className="mx-auto max-w-[18rem]">
              <QrImage />
            </div>
            <p className="mt-4 text-center text-xs text-slate-400">{t('pay.scan')}</p>

            <div className="mt-5 rounded-2xl border border-sky-500/30 bg-sky-500/5 px-4 py-1">
              <CopyRow label={t('pay.amount')} value={money(total)} mono={false} />
              <CopyRow label={t('pay.content')} value={orderCode} />
              <CopyRow label={t('pay.bank')} value={PAYMENT.bankName} mono={false} />
              <CopyRow label={t('pay.accountNumber')} value={PAYMENT.accountNumber} />
              <CopyRow label={t('pay.accountName')} value={PAYMENT.accountName} mono={false} />
            </div>

            <p className="mt-4 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2.5 text-xs leading-relaxed text-amber-100">
              {t('pay.contentNote', { code: orderCode })}
            </p>
            {PAYMENT.note && <p className="mt-3 text-xs text-slate-400">{PAYMENT.note}</p>}
          </div>
        ) : (
          /* ===== BƯỚC 1: GIỎ HÀNG ===== */
          <div className="flex-1 space-y-3 overflow-y-auto overscroll-contain p-5 sm:p-6">
            {courses.length === 0 ? (
              <div className="py-16 text-center">
                <img src={`${base}avatar.png`} alt="" className="mx-auto h-16 w-16 rounded-2xl border border-slate-700 opacity-80" />
                <p className="mt-4 text-sm font-bold text-slate-300">{t('cart.empty')}</p>
                <p className="mt-1 text-xs text-slate-500">{t('cart.emptySub')}</p>
                <a href={hrefFor('courses')} onClick={onClose} className="mt-4 inline-block text-xs font-bold text-sky-400 hover:text-sky-300">
                  {t('home.viewCourses')} →
                </a>
              </div>
            ) : (
              courses.map((course) => (
                <div key={course.id} className="flex items-start justify-between gap-3 rounded-2xl border border-slate-800 bg-[#0B1120] p-4">
                  <div className="flex min-w-0 gap-3">
                    <span className={`h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br ${course.accent}`} />
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold text-sky-400">{course.category}</span>
                      <h3 className="mt-0.5 text-sm font-bold leading-snug text-white">{course.title}</h3>
                      <p className="mt-1.5 text-sm font-extrabold text-emerald-400">{money(course.price)}</p>
                    </div>
                  </div>
                  <button onClick={() => onRemoveItem(course.id)} className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-500/15 hover:text-rose-400" aria-label={t('cart.remove')}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* Footer */}
        {step !== 'done' && courses.length > 0 && (
          <div className="border-t border-slate-800 bg-[#0B1120] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-6">
            {step === 'cart' && (
              <>
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500" />
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      placeholder={t('cart.couponPh')}
                      className="w-full rounded-xl border border-slate-700 bg-[#0F172A] py-2 pl-9 pr-3 font-mono text-xs uppercase text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"
                    />
                  </div>
                  <button onClick={handleApplyCoupon} className="rounded-xl border border-sky-500/40 bg-sky-500/15 px-4 text-xs font-bold text-sky-300 hover:bg-sky-500/25">
                    {t('cart.apply')}
                  </button>
                </div>
                {couponMsg && <p className={`mt-2 text-xs ${discountApplied ? 'text-emerald-400' : 'text-amber-400'}`}>{couponMsg === 'ok' ? t('cart.couponOk') : t('cart.couponBad')}</p>}
              </>
            )}

            <div className={`space-y-2 text-xs ${step === 'cart' ? 'mt-4 border-t border-slate-800 pt-4' : ''}`}>
              {step === 'cart' && (
                <div className="flex justify-between text-slate-400">
                  <span>{t('cart.subtotal')}</span>
                  <span>{money(subtotal)}</span>
                </div>
              )}
              {discount > 0 && step === 'cart' && (
                <div className="flex justify-between text-emerald-400">
                  <span>{t('cart.discount')}</span>
                  <span>-{money(discount)}</span>
                </div>
              )}
              <div className="flex justify-between pt-1 text-base font-extrabold text-white">
                <span>{t('cart.total')}</span>
                <span className="text-sky-400">{money(total)}</span>
              </div>
              {step === 'cart' && (
                <p className="text-[11px] text-slate-500">
                  {POLICY.pricesIncludeTax ? t('cart.taxIncluded') + ' ' : ''}
                  {t('pay.activationNote', { hours: POLICY.activationHours })}
                </p>
              )}
            </div>

            {step === 'cart' ? (
              <>
                <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-300">
                  <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-sky-500" />
                  <span>
                    {t('cart.agreePre')}{' '}
                    <button type="button" onClick={() => onOpenLegal('dieu-khoan')} className="font-semibold text-sky-400 hover:underline">{t('legal.terms')}</button>,{' '}
                    <button type="button" onClick={() => onOpenLegal('hoan-tien')} className="font-semibold text-sky-400 hover:underline">{t('legal.refund')}</button> {t('common.and')}{' '}
                    <button type="button" onClick={() => onOpenLegal('bao-mat')} className="font-semibold text-sky-400 hover:underline">{t('legal.privacy')}</button>.
                  </span>
                </label>
                <button
                  disabled={!agreed}
                  onClick={goPay}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <QrCode className="h-4 w-4" />
                  {user ? t('pay.toPayment') : t('pay.loginToPay')}
                </button>
              </>
            ) : (
              <>
                {error && <p role="alert" className="mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">{error}</p>}
                <button
                  disabled={busy}
                  onClick={confirmTransfer}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60"
                >
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                  {t('pay.iPaid')}
                </button>
                <p className="mt-2 flex items-center justify-center gap-1 text-center text-[11px] text-slate-500">
                  <CheckCircle2 className="h-3 w-3" /> {t('pay.iPaidNote')}
                </p>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
