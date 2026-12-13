import React, { useState } from 'react';
import { X, Trash2, Tag, ShieldCheck, ShoppingBag } from 'lucide-react';
import { POLICY } from '../data/legal';
import { useI18n } from '../i18n';
import { locCourse } from '../i18n/data';

export default function CartDrawer({
  isOpen,
  onClose,
  cartCourses,
  onRemoveItem,
  onCheckout,
  onOpenLegal,
}) {
  const { t, lang, money } = useI18n();
  const [couponInput, setCouponInput] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [couponMsg, setCouponMsg] = useState('');
  const [agreed, setAgreed] = useState(false);

  if (!isOpen) return null;

  const subtotal = cartCourses.reduce((sum, c) => sum + c.price, 0);
  const discount = discountApplied ? Math.round(subtotal * 0.2) : 0;
  const total = subtotal - discount;

  const handleApplyCoupon = () => {
    if (couponInput.trim().toUpperCase() === 'CHICODE20') {
      setDiscountApplied(true);
      setCouponMsg('ok');
    } else {
      setDiscountApplied(false);
      setCouponMsg('bad');
    }
  };

  return (
    <div className="fixed inset-0 z-[70] flex justify-end bg-slate-950/75 backdrop-blur-sm" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-[#0F172A] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-sky-400" />
            <h2 className="text-base font-extrabold text-white">
              {t('cart.title', { n: cartCourses.length })}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label={t('common.close')}
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 space-y-3 overflow-y-auto p-6">
          {cartCourses.length === 0 ? (
            <div className="py-16 text-center">
              <ShoppingBag className="mx-auto h-10 w-10 text-slate-700" />
              <p className="mt-3 text-sm font-bold text-slate-300">{t('cart.empty')}</p>
              <p className="mt-1 text-xs text-slate-500">
                {t('cart.emptySub')}
              </p>
            </div>
          ) : (
            cartCourses.map((c) => locCourse(c, lang)).map((course) => (
              <div
                key={course.id}
                className="flex items-start justify-between gap-3 rounded-2xl border border-slate-800 bg-[#0B1120] p-4"
              >
                <div>
                  <span className="text-[11px] font-semibold text-sky-400">
                    {course.category}
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-white">{course.title}</h3>
                  <p className="mt-2 text-sm font-extrabold text-emerald-400">
                    {money(course.price)}
                  </p>
                </div>
                <button
                  onClick={() => onRemoveItem(course.id)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-500/15 hover:text-rose-400"
                  aria-label={t('cart.remove')}
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Checkout Footer */}
        {cartCourses.length > 0 && (
          <div className="border-t border-slate-800 bg-[#0B1120] p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-6">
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
              <button
                onClick={handleApplyCoupon}
                className="rounded-xl border border-sky-500/40 bg-sky-500/15 px-4 text-xs font-bold text-sky-300 hover:bg-sky-500/25"
              >
                {t('cart.apply')}
              </button>
            </div>
            {couponMsg && (
              <p
                className={`mt-2 text-xs ${
                  discountApplied ? 'text-emerald-400' : 'text-amber-400'
                }`}
              >
                {couponMsg === 'ok' ? t('cart.couponOk') : t('cart.couponBad')}
              </p>
            )}

            <div className="mt-4 space-y-2 border-t border-slate-800 pt-4 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>{t('cart.subtotal')}</span>
                <span>{money(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>{t('cart.discount')}</span>
                  <span>-{money(discount)}</span>
                </div>
              )}
              <div className="flex justify-between pt-1 text-base font-extrabold text-white">
                <span>{t('cart.total')}</span>
                <span className="text-sky-400">{money(total)}</span>
              </div>
              <p className="text-[11px] text-slate-500">
                {POLICY.pricesIncludeTax ? t('cart.taxIncluded') + ' ' : ''}{t('cart.deliveryNote')}
              </p>
            </div>

            <label className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-300">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 accent-sky-500"
              />
              <span>
                {t('cart.agreePre')}{' '}
                <button type="button" onClick={() => onOpenLegal('dieu-khoan')} className="font-semibold text-sky-400 underline-offset-2 hover:underline">{t('legal.terms')}</button>,{' '}
                <button type="button" onClick={() => onOpenLegal('hoan-tien')} className="font-semibold text-sky-400 underline-offset-2 hover:underline">{t('legal.refund')}</button> {t('common.and')}{' '}
                <button type="button" onClick={() => onOpenLegal('bao-mat')} className="font-semibold text-sky-400 underline-offset-2 hover:underline">{t('legal.privacy')}</button>.
              </span>
            </label>

            <button
              disabled={!agreed}
              onClick={() => {
                if (!agreed) return;
                onCheckout();
                setAgreed(false);
                setCouponInput('');
                setDiscountApplied(false);
                setCouponMsg('');
              }}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100"
            >
              <ShieldCheck className="h-4 w-4" />
              {t('cart.checkout')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
