import React from 'react';
import { Terminal, Palette, Mail, Phone, MapPin, Clock, Youtube, Facebook, MessageCircle } from 'lucide-react';
import { OWNER, LEGAL_DOCS, ownerRows } from '../data/legal';
import { Value } from './LegalPage';

const base = import.meta.env.BASE_URL;

// Chân trang theo yêu cầu công khai thông tin của Luật Thương mại điện tử 2025
// và Nghị định 248/2026/NĐ-CP: thông tin chủ sở hữu, liên hệ, đường dẫn tới các
// chính sách, biểu tượng đã thông báo Bộ Công Thương.
export default function Footer({ onNavigate, onOpenLegal, onOpenDesignSystem }) {
  const year = new Date().getFullYear();
  const link = 'text-left text-slate-400 transition hover:text-white';

  return (
    <footer className="border-t border-slate-800/80 bg-[#0B1120] text-xs text-slate-400">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.5fr_1fr_1.1fr_1.2fr] lg:px-8">
        {/* Thương hiệu + chủ sở hữu */}
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/20 text-sky-400">
              <Terminal className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold text-slate-100">{OWNER.brand}</span>
          </div>
          <p className="mt-3 leading-relaxed">Ông bạn chỉ code, còn lại bạn tự làm nhé! Học lập trình thực chiến và luyện code tương tác.</p>
          <dl className="mt-4 space-y-1.5 leading-relaxed">
            {ownerRows().filter(([k]) => !['Điện thoại', 'Email', 'Loại hình'].includes(k) && !k.startsWith('Địa chỉ')).map(([k, v]) => (
              <div key={k}>
                <dt className="inline font-semibold text-slate-300">{k}: </dt>
                <dd className="inline"><Value v={v} /></dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Khám phá */}
        <div>
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-200">Khám phá</h3>
          <ul className="space-y-2.5">
            <li><button onClick={() => onNavigate('home')} className={link}>Trang chủ</button></li>
            <li><button onClick={() => onNavigate('courses')} className={link}>Khóa học</button></li>
            <li><button onClick={() => onNavigate('practice')} className={link}>Luyện code</button></li>
            <li><button onClick={() => onNavigate('dashboard')} className={link}>Góc học tập</button></li>
            <li><button onClick={() => onOpenLegal('gioi-thieu')} className={link}>Giới thiệu</button></li>
          </ul>
        </div>

        {/* Chính sách */}
        <div>
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-200">Chính sách</h3>
          <ul className="space-y-2.5">
            {LEGAL_DOCS.filter(d => d.id !== 'gioi-thieu').map(d => (
              <li key={d.id}><button onClick={() => onOpenLegal(d.id)} className={link}>{d.short}</button></li>
            ))}
          </ul>
        </div>

        {/* Liên hệ */}
        <div>
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-200">Liên hệ</h3>
          <ul className="space-y-2.5 leading-relaxed">
            <li className="flex gap-2"><MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" /><Value v={OWNER.address} /></li>
            <li className="flex gap-2"><Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
              {OWNER.phone ? <a href={`tel:${OWNER.phone.replace(/\s/g, '')}`} className="hover:text-white">{OWNER.phone}</a> : <Value />}
            </li>
            <li className="flex gap-2"><Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />
              {OWNER.email ? <a href={`mailto:${OWNER.email}`} className="break-all hover:text-white">{OWNER.email}</a> : <Value />}
            </li>
            {OWNER.supportHours && <li className="flex gap-2"><Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400" />{OWNER.supportHours}</li>}
          </ul>
          <div className="mt-4 flex gap-2">
            {OWNER.youtube && <a href={OWNER.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 hover:bg-rose-500/20 hover:text-rose-400"><Youtube className="h-4 w-4" /></a>}
            {OWNER.facebook && <a href={OWNER.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 hover:bg-sky-500/20 hover:text-sky-400"><Facebook className="h-4 w-4" /></a>}
            {OWNER.zalo && <a href={/^https?:/.test(OWNER.zalo) ? OWNER.zalo : `https://zalo.me/${OWNER.zalo.replace(/\s/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label="Zalo" className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 hover:bg-sky-500/20 hover:text-sky-400"><MessageCircle className="h-4 w-4" /></a>}
          </div>
          {OWNER.moitUrl && (
            <a href={OWNER.moitUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block" title="Đã thông báo Bộ Công Thương">
              <img src={base + OWNER.moitBadge} alt="Đã thông báo Bộ Công Thương" className="h-12 w-auto" />
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-slate-800/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-[11px] text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {year} {OWNER.brand}{OWNER.name ? ` · ${OWNER.name}` : ''}. Bảo lưu mọi quyền.</p>
          <button onClick={onOpenDesignSystem} className="inline-flex items-center gap-1 hover:text-sky-400">
            <Palette className="h-3.5 w-3.5" /> Design System (Nội bộ)
          </button>
        </div>
      </div>
    </footer>
  );
}
