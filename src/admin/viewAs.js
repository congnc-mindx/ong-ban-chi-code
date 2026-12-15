import { useEffect, useState } from 'react';

// =============================================================
//  XEM WEB VỚI VAI TRÒ KHÁC (chỉ tài khoản quản trị)
//   guest   — khách chưa đăng nhập
//   learner — học viên đã đăng nhập, chưa mua khóa nào
//   buyer   — học viên đã mua mọi khóa học
//  Chỉ đổi cách hiển thị trên trình duyệt của quản trị; không đổi dữ liệu thật.
// =============================================================

export const VIEW_ROLES = {
  guest: { vi: 'Khách (chưa đăng nhập)', short: 'Khách' },
  learner: { vi: 'Học viên chưa mua khóa', short: 'Học viên' },
  buyer: { vi: 'Học viên đã mua mọi khóa', short: 'Học viên Pro' },
};

const KEY = 'obcc_view_as';
const subs = new Set();

export function getViewAs() {
  try {
    const v = localStorage.getItem(KEY);
    return VIEW_ROLES[v] ? v : null;
  } catch {
    return null;
  }
}

export function setViewAs(role) {
  try {
    if (role) localStorage.setItem(KEY, role);
    else localStorage.removeItem(KEY);
  } catch {
    /* bị chặn */
  }
  subs.forEach((f) => f(role || null));
}

export function useViewAs() {
  const [role, set] = useState(getViewAs);
  useEffect(() => {
    subs.add(set);
    const onStorage = (e) => e.key === KEY && set(getViewAs());
    window.addEventListener('storage', onStorage);
    return () => {
      subs.delete(set);
      window.removeEventListener('storage', onStorage);
    };
  }, []);
  return role;
}
