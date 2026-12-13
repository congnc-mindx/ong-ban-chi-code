import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { MESSAGES } from './messages';

// =============================================================
//  ĐA NGÔN NGỮ (vi / en)
//  - Lần đầu vào web: tự chọn theo ngôn ngữ trình duyệt
//    (trình duyệt tiếng Việt → vi, còn lại → en).
//  - Khi người dùng tự đổi bằng nút VI/EN, lựa chọn được lưu lại.
//  - Thêm chữ mới: thêm cùng một khóa vào cả MESSAGES.vi và MESSAGES.en.
// =============================================================

export const LOCALES = [
  { id: 'vi', label: 'Tiếng Việt', short: 'VI', flag: '🇻🇳' },
  { id: 'en', label: 'English', short: 'EN', flag: '🇬🇧' },
];
const LANG_KEY = 'obcc_lang';

export function detectBrowserLang() {
  try {
    const list = navigator.languages?.length ? navigator.languages : [navigator.language];
    for (const l of list) {
      const code = String(l || '').toLowerCase();
      if (code.startsWith('vi')) return 'vi';
      if (code.startsWith('en')) return 'en';
    }
  } catch {
    // ignore
  }
  return 'en';
}

function initialLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    if (saved === 'vi' || saved === 'en') return saved;
  } catch {
    // ignore
  }
  return detectBrowserLang();
}

const I18nContext = createContext(null);

function format(str, vars) {
  if (!vars) return str;
  return str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  const setLang = (l) => {
    setLangState(l);
    try {
      localStorage.setItem(LANG_KEY, l);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(() => {
    const dict = MESSAGES[lang] || MESSAGES.vi;
    const t = (key, vars) => {
      const s = dict[key] ?? MESSAGES.vi[key] ?? key;
      return typeof s === 'string' ? format(s, vars) : s;
    };
    // Chọn bản theo ngôn ngữ cho dữ liệu dạng { vi: ..., en: ... }
    const pick = (obj) => (obj && typeof obj === 'object' && ('vi' in obj || 'en' in obj) ? obj[lang] ?? obj.vi : obj);
    const money = (n) => (lang === 'vi' ? `${n.toLocaleString('vi-VN')}đ` : `${n.toLocaleString('en-US')} ₫`);
    const num = (n) => n.toLocaleString(lang === 'vi' ? 'vi-VN' : 'en-US');
    const date = (iso) => {
      const d = new Date(iso);
      if (Number.isNaN(d.getTime())) return iso;
      return d.toLocaleDateString(lang === 'vi' ? 'vi-VN' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });
    };
    return { lang, setLang, t, pick, money, num, date };
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
