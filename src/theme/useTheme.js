import { useCallback, useEffect, useState } from 'react';

// Giao diện sáng/tối: lưu lựa chọn trong máy, mặc định tối (phong cách gốc của web)
const KEY = 'obcc_theme';
const listeners = new Set();

function current() {
  return document.documentElement.classList.contains('light') ? 'light' : 'dark';
}

export function setTheme(next) {
  const root = document.documentElement;
  root.classList.add('theme-anim');
  root.classList.toggle('light', next === 'light');
  try {
    localStorage.setItem(KEY, next);
  } catch {
    /* trình duyệt chặn lưu: vẫn đổi trong phiên này */
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', next === 'light' ? '#F4F7FB' : '#111C3A');
  window.clearTimeout(setTheme._t);
  setTheme._t = window.setTimeout(() => root.classList.remove('theme-anim'), 400);
  listeners.forEach((fn) => fn(next));
}

export function useTheme() {
  const [theme, set] = useState(current);
  useEffect(() => {
    listeners.add(set);
    return () => listeners.delete(set);
  }, []);
  const toggle = useCallback(() => setTheme(current() === 'light' ? 'dark' : 'light'), []);
  return { theme, toggle };
}
