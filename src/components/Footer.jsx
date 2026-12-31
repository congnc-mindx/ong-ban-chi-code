import React from 'react';
import { Palette, Mail, Phone, MapPin, Clock, MessageCircle, ArrowUpRight } from 'lucide-react';
import { OWNER, LEGAL_DOCS, ownerRows } from '../data/legal';
import { Value } from './LegalPage';
import { YoutubeIcon, TiktokIcon, FacebookIcon, GithubIcon } from './SocialIcons';
import { useI18n } from '../i18n';
import { hrefFor } from '../router';
import { useCoursesVisible } from '../cms/coursesFlag';

// Thứ tự hiển thị: Facebook → YouTube → TikTok → GitHub
const SOCIALS = [
  { id: 'facebook', name: 'Facebook', handleKey: 'footer.fbHandle', Icon: FacebookIcon, tone: 'hover:border-blue-500/50 hover:bg-blue-500/10 [&_.ic]:bg-blue-500/15 [&_.ic]:text-blue-400', icon: 'hover:bg-blue-500/20 hover:text-blue-400' },
  { id: 'youtube', name: 'YouTube', handleKey: 'footer.ytHandle', Icon: YoutubeIcon, tone: 'hover:border-rose-500/50 hover:bg-rose-500/10 [&_.ic]:bg-rose-500/15 [&_.ic]:text-rose-400', icon: 'hover:bg-rose-500/20 hover:text-rose-400' },
  { id: 'tiktok', name: 'TikTok', handleKey: 'footer.ttHandle', Icon: TiktokIcon, tone: 'hover:border-cyan-400/50 hover:bg-cyan-400/10 [&_.ic]:bg-cyan-400/15 [&_.ic]:text-cyan-300', icon: 'hover:bg-cyan-400/20 hover:text-cyan-300' },
  { id: 'github', name: 'GitHub', handleKey: 'footer.ghHandle', Icon: GithubIcon, tone: 'hover:border-slate-400/50 hover:bg-slate-400/10 [&_.ic]:bg-slate-400/15 [&_.ic]:text-slate-200', icon: 'hover:bg-slate-400/20 hover:text-white' },
];

const base = import.meta.env.BASE_URL;

// Chân trang theo yêu cầu công khai thông tin của Luật Thương mại điện tử 2025
// và Nghị định 248/2026/NĐ-CP: thông tin chủ sở hữu, liên hệ, đường dẫn tới các
// chính sách, biểu tượng đã thông báo Bộ Công Thương.
// Thẻ mạng xã hội dùng chung (footer + trang Giới thiệu), cùng thứ tự
export function SocialCards({ className = 'grid grid-cols-2 gap-3 lg:grid-cols-4' }) {
  const { t } = useI18n();
  const socials = SOCIALS.filter((s) => OWNER[s.id]);
  return (
            <div className={className}>
              {socials.map(({ id, name, handleKey, Icon, tone }) => (
                <a
                  key={id}
                  href={OWNER[id]}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-3 rounded-2xl border border-slate-800 bg-surface px-4 py-3 transition ${tone}`}
                >
                  <span className="ic flex h-9 w-9 shrink-0 items-center justify-center rounded-xl">
                    <Icon className="h-[18px] w-[18px]" />
                  </span>
                  <span className="min-w-0 flex-1 leading-tight">
                    <span className="block text-xs font-bold text-white">{name}</span>
                    <span className="block truncate text-[11px] text-slate-500">{t(handleKey)}</span>
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-600 transition group-hover:text-white" />
                </a>
              ))}
            </div>
  );
}

export default function Footer({ onOpenLegal, onOpenDesignSystem, hideFollow = false }) {
  const { t } = useI18n();
  const showCourses = useCoursesVisible();
  const year = new Date().getFullYear();
  const socials = SOCIALS.filter((s) => OWNER[s.id]);
  const link = 'text-left text-slate-400 transition hover:text-white';

  return (
    <footer className="border-t border-slate-800/80 bg-canvas text-xs text-slate-400">
      {/* Theo dõi kênh: YouTube, TikTok, Facebook */}
      {!hideFollow && socials.length > 0 && (
        <div className="border-b border-slate-800/80">
          <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
            <div>
              <p className="text-sm font-extrabold text-white">{t('footer.followTitle')}</p>
              <p className="mt-1 text-xs text-slate-400">{t('footer.followSub')}</p>
            </div>
            <SocialCards />
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.5fr_1fr_1.1fr_1.2fr] lg:px-8">
        {/* Thương hiệu + chủ sở hữu */}
        <div>
          <div className="flex items-center gap-2.5">
            <img src={base + 'avatar.png'} alt="" className="h-10 w-10 rounded-xl border border-slate-700" />
            <span className="text-sm font-bold text-slate-100">{OWNER.brand}</span>
          </div>
          <p className="mt-3 leading-relaxed">{t('footer.slogan')}</p>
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
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-200">{t('footer.explore')}</h3>
          <ul className="space-y-2.5">
            {[
              ['roadmap', 'nav.roadmap'],
              ['courses', 'nav.courses'],
              ['theory', 'nav.theory'],
              ['practice', 'nav.practice'],
              ['playground', 'nav.playground'],
              ['leaderboard', 'nav.leaderboard'],
              ['blog', 'nav.blog'],
              ['about', 'nav.about'],
            ].filter(([page]) => showCourses || page !== 'courses').map(([page, key]) => (
              <li key={page}><a href={hrefFor(page)} className={link}>{t(key)}</a></li>
            ))}
          </ul>
        </div>

        {/* Chính sách */}
        <div>
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-200">{t('footer.policies')}</h3>
          <ul className="space-y-2.5">
            {LEGAL_DOCS.filter(d => d.id !== 'gioi-thieu').map(d => (
              <li key={d.id}><button onClick={() => onOpenLegal(d.id)} className={link}>{d.short}</button></li>
            ))}
          </ul>
        </div>

        {/* Liên hệ */}
        <div>
          <h3 className="mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-200">{t('footer.contact')}</h3>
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
            {socials.map(({ id, name, Icon, icon }) => (
              <a key={id} href={OWNER[id]} target="_blank" rel="noopener noreferrer" aria-label={name} title={name} className={`flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 transition ${icon}`}>
                <Icon />
              </a>
            ))}
            {OWNER.zalo && <a href={/^https?:/.test(OWNER.zalo) ? OWNER.zalo : `https://zalo.me/${OWNER.zalo.replace(/\s/g, '')}`} target="_blank" rel="noopener noreferrer" aria-label="Zalo" className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 hover:bg-sky-500/20 hover:text-sky-400"><MessageCircle className="h-4 w-4" /></a>}
          </div>
          {OWNER.moitUrl && (
            <a href={OWNER.moitUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block" title="Đã thông báo Bộ Công Thương">
              <img src={base + OWNER.moitBadge} alt={t('footer.moit')} className="h-12 w-auto" />
            </a>
          )}
        </div>
      </div>

      <div className="border-t border-slate-800/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-[11px] text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {year} {OWNER.brand}{OWNER.name ? ` · ${OWNER.name}` : ''}. {t('footer.rights')}</p>
          <button onClick={onOpenDesignSystem} className="inline-flex items-center gap-1 hover:text-sky-400">
            <Palette className="h-3.5 w-3.5" /> {t('footer.designSystem')}
          </button>
        </div>
      </div>
    </footer>
  );
}
