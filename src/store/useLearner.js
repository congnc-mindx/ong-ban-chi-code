import { useCallback, useEffect, useRef, useState } from 'react';
import {
  isFirebaseConfigured,
  watchUser,
  loadProgress,
  saveProgress,
  logoutFirebase,
  ensureUsername,
  updateProfileInfo,
  createOrder,
  loadOrders,
  changeUsername,
  requestEmailChange,
  syncUsernameEmail,
  syncLeaderboard,
  removeLeaderboard,
  deleteMyAccount,
} from '../firebase';

// =============================================================
//  KHO DỮ LIỆU NGƯỜI HỌC
//  - Đã cấu hình Firebase: đăng nhập thật, tiến độ lưu ở Firestore users/{uid}
//    (đồng bộ mọi thiết bị) và có bản sao trên trình duyệt.
//  - Chưa cấu hình: "chế độ thử", mọi thứ lưu trong localStorage.
//  - Tiến độ làm khi chưa đăng nhập được gộp vào tài khoản ở lần đăng nhập sau.
// =============================================================

const LOCAL_KEY = 'obcc_state_v2';
const LEGACY_KEY = 'obcc_state_v1';

export const EMPTY_PROGRESS = {
  xp: 0,
  streak: 0,
  lastActive: '',
  activity: {}, // { 'YYYY-MM-DD': số hoạt động trong ngày }
  xpDays: {}, // { 'YYYY-MM-DD': XP kiếm được trong ngày } — cho bảng xếp hạng tuần
  hideRank: false, // ẩn khỏi bảng xếp hạng
  solvedIds: [],
  readLessonIds: [],
  ownedCourseIds: [],
};

export function dayKey(d = new Date()) {
  const z = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}
function addDays(key, n) {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}

// Streak hiển thị: chỉ còn giữ nếu hôm nay hoặc hôm qua có học
// Tuần bắt đầu từ thứ Hai. XP tuần = tổng XP các ngày từ thứ Hai đến hôm nay.
export function weekStart(d = new Date()) {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return dayKey(x);
}
export function weekStats(p) {
  const start = weekStart();
  const weekXp = Object.entries(p.xpDays || {}).reduce((s, [k, v]) => (k >= start ? s + v : s), 0);
  return { weekXp, weekStart: start };
}

export function liveStreak(p) {
  const today = dayKey();
  return p.lastActive === today || p.lastActive === addDays(today, -1) ? p.streak : 0;
}

function sanitize(p = {}) {
  return {
    xp: Number.isFinite(p.xp) ? Math.max(0, Math.round(p.xp)) : 0,
    streak: Number.isFinite(p.streak) ? p.streak : 0,
    lastActive: typeof p.lastActive === 'string' ? p.lastActive : '',
    activity: p.activity && typeof p.activity === 'object' ? p.activity : {},
    xpDays: p.xpDays && typeof p.xpDays === 'object' ? p.xpDays : {},
    hideRank: !!p.hideRank,
    solvedIds: Array.isArray(p.solvedIds) ? p.solvedIds : [],
    readLessonIds: Array.isArray(p.readLessonIds) ? p.readLessonIds : [],
    ownedCourseIds: Array.isArray(p.ownedCourseIds) ? p.ownedCourseIds : [],
  };
}

// Gộp tiến độ khách vào tài khoản: hợp các danh sách, cộng hoạt động theo ngày
function mergeProgress(cloud, local) {
  const union = (a, b) => Array.from(new Set([...(a || []), ...(b || [])]));
  const activity = { ...cloud.activity };
  for (const [k, v] of Object.entries(local.activity || {})) activity[k] = (activity[k] || 0) + v;
  const xpDays = { ...(cloud.xpDays || {}) };
  for (const [k, v] of Object.entries(local.xpDays || {})) xpDays[k] = (xpDays[k] || 0) + v;
  const newer = (local.lastActive || '') > (cloud.lastActive || '') ? local : cloud;
  return {
    xp: cloud.xp + local.xp,
    streak: Math.max(newer.streak, 0),
    lastActive: newer.lastActive,
    activity,
    xpDays,
    hideRank: !!cloud.hideRank,
    solvedIds: union(cloud.solvedIds, local.solvedIds),
    readLessonIds: union(cloud.readLessonIds, local.readLessonIds),
    ownedCourseIds: union(cloud.ownedCourseIds, local.ownedCourseIds),
  };
}

function readLocal() {
  try {
    const raw = localStorage.getItem(LOCAL_KEY);
    if (raw) return JSON.parse(raw);
    const legacy = localStorage.getItem(LEGACY_KEY);
    if (legacy) {
      const l = JSON.parse(legacy);
      return { user: isFirebaseConfigured ? null : l.user || null, guest: sanitize({ ...l, xp: 0, streak: 0 }) };
    }
  } catch {
    // ignore
  }
  return {};
}

function writeLocal(state) {
  try {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(state));
  } catch {
    // ignore
  }
}

export function useLearner() {
  const initial = useRef(readLocal()).current;
  const [user, setUser] = useState(isFirebaseConfigured ? null : initial.user || null);
  const [authReady, setAuthReady] = useState(!isFirebaseConfigured);
  const [syncState, setSyncState] = useState('idle'); // idle | loading | saving | saved | error
  const [lockedNotice, setLockedNotice] = useState(0);
  const [progress, setProgress] = useState(() =>
    sanitize(isFirebaseConfigured ? initial.guest : initial.user ? initial.account : initial.guest)
  );
  const [orders, setOrders] = useState(() => (isFirebaseConfigured ? [] : initial.orders || []));
  const guestRef = useRef(sanitize(initial.guest));
  const loadedUid = useRef(null);
  const saveTimer = useRef(null);

  // ---- Theo dõi đăng nhập Firebase ----
  useEffect(() => {
    if (!isFirebaseConfigured) return undefined;
    let unsub = () => {};
    let alive = true;
    watchUser(async (fbUser) => {
      if (!alive) return;
      if (!fbUser) {
        loadedUid.current = null;
        setUser(null);
        setOrders([]);
        setProgress(guestRef.current);
        setAuthReady(true);
        return;
      }
      setUser(fbUser);
      setSyncState('loading');
      try {
        const raw = (await loadProgress(fbUser.uid)) || {};
        if (raw.locked) {
          // Quản trị đã khóa tài khoản này
          await logoutFirebase();
          setLockedNotice(Date.now());
          return;
        }
        let username = raw.username || '';
        if (!username) username = await ensureUsername(fbUser); // đăng nhập Google lần đầu
        else syncUsernameEmail(username, fbUser.uid, fbUser.authEmail).catch(() => {});
        setUser({ ...fbUser, username, name: raw.displayName || fbUser.name, bio: raw.bio || '' });
        const cloud = sanitize({ ...raw, ownedCourseIds: raw.ownedCourseIds || [] });
        loadOrders(fbUser.uid).then(setOrders).catch(() => {});
        const guest = guestRef.current;
        const hasGuestWork = guest.xp > 0 || guest.solvedIds.length || guest.readLessonIds.length;
        const merged = hasGuestWork ? mergeProgress(cloud, guest) : cloud;
        if (hasGuestWork) {
          guestRef.current = sanitize({});
        }
        loadedUid.current = fbUser.uid;
        setProgress(merged);
        if (hasGuestWork) await saveProgress(fbUser.uid, { ...merged, email: fbUser.email });
        setSyncState('saved');
      } catch {
        loadedUid.current = fbUser.uid;
        setSyncState('error');
      }
      setAuthReady(true);
    }).then((u) => {
      unsub = u;
    });
    return () => {
      alive = false;
      unsub();
    };
  }, []);

  // ---- Lưu: localStorage ngay, Firestore sau 800ms (gộp nhiều thay đổi) ----
  useEffect(() => {
    if (!authReady) return;
    if (!user) guestRef.current = progress;
    writeLocal({
      user: isFirebaseConfigured ? null : user,
      guest: guestRef.current,
      account: !isFirebaseConfigured && user ? progress : undefined,
      orders: !isFirebaseConfigured ? orders : undefined,
    });
    if (!isFirebaseConfigured || !user || loadedUid.current !== user.uid) return;
    clearTimeout(saveTimer.current);
    setSyncState('saving');
    saveTimer.current = setTimeout(() => {
      saveProgress(user.uid, { ...progress, email: user.email })
        .then(() => {
          setSyncState('saved');
          // Bảng xếp hạng công khai: chỉ tên hiển thị, username, XP, streak
          const entry = { name: user.name || user.username || 'Học viên', username: user.username || '', xp: progress.xp, streak: liveStreak(progress), ...weekStats(progress) };
          return progress.hideRank ? removeLeaderboard(user.uid) : syncLeaderboard(user.uid, entry);
        })
        .catch(() => setSyncState('error'));
    }, 800);
  }, [progress, user, authReady, orders]);

  // Ghi nhận một hoạt động: cộng XP, cập nhật streak & bản đồ nhiệt
  const recordActivity = useCallback((xpGain, patch = (p) => p) => {
    setProgress((prev) => {
      const today = dayKey();
      let { streak, lastActive } = prev;
      if (lastActive !== today) {
        streak = lastActive === addDays(today, -1) ? streak + 1 : 1;
        lastActive = today;
      }
      const activity = { ...prev.activity, [today]: (prev.activity[today] || 0) + 1 };
      const xpDays = { ...prev.xpDays, [today]: (prev.xpDays[today] || 0) + xpGain };
      const xpCut = addDays(today, -60);
      for (const k of Object.keys(xpDays)) if (k < xpCut) delete xpDays[k];
      // Chỉ giữ 1 năm gần nhất cho gọn
      const cutoff = addDays(today, -370);
      for (const k of Object.keys(activity)) if (k < cutoff) delete activity[k];
      return patch({ ...prev, xp: prev.xp + xpGain, streak, lastActive, activity, xpDays });
    });
  }, []);

  const markSolved = useCallback(
    (exerciseId, xp) => {
      if (progress.solvedIds.includes(exerciseId)) return false;
      recordActivity(xp, (p) => ({ ...p, solvedIds: [...p.solvedIds, exerciseId] }));
      return true;
    },
    [progress.solvedIds, recordActivity]
  );

  const toggleLessonRead = useCallback(
    (lessonId) => {
      if (progress.readLessonIds.includes(lessonId)) {
        setProgress((p) => ({ ...p, readLessonIds: p.readLessonIds.filter((id) => id !== lessonId) }));
        return false;
      }
      recordActivity(10, (p) => ({ ...p, readLessonIds: [...p.readLessonIds, lessonId] }));
      return true;
    },
    [progress.readLessonIds, recordActivity]
  );

  // Đặt đơn chuyển khoản → đơn "chờ xác nhận". Khóa học chỉ mở khi chủ web xác nhận.
  const placeOrder = useCallback(
    async (order) => {
      const full = { ...order, uid: user.uid, email: user.email || '', username: user.username || '' };
      if (isFirebaseConfigured) await createOrder(full);
      setOrders((prev) => [{ ...full, status: 'pending', createdAt: new Date().toISOString() }, ...prev]);
      return full;
    },
    [user]
  );

  // Lưu hồ sơ. Trả về { emailSent } nếu đã gửi thư xác nhận đổi email.
  const saveProfile = useCallback(
    async ({ displayName, bio, username = user.username, email = user.email }) => {
      let nextUsername = user.username;
      const result = {};
      if (isFirebaseConfigured) {
        if (username && username !== user.username) {
          nextUsername = await changeUsername(user.uid, user.username, username, user.authEmail);
        }
        const name = displayName.trim() || nextUsername || user.name;
        await updateProfileInfo(user.uid, { displayName: name, bio: bio.trim() });
        if (email.trim() && email.trim() !== user.email) {
          await requestEmailChange(email.trim());
          result.emailSent = email.trim();
        }
        setUser((u) => ({ ...u, name, bio: bio.trim(), username: nextUsername }));
      } else {
        nextUsername = username || user.username;
        setUser((u) => ({ ...u, name: displayName.trim() || nextUsername, bio: bio.trim(), username: nextUsername, email: email.trim() }));
      }
      return result;
    },
    [user]
  );

  // Chế độ thử (chưa có Firebase): đăng nhập giả lập
  const localLogin = useCallback((u) => {
    setUser({ uid: 'local', createdAt: new Date().toISOString(), photoURL: '', bio: '', ...u });
    setProgress((p) => p);
  }, []);

  // Xóa vĩnh viễn tài khoản đang đăng nhập (và tiến độ trên máy này)
  const deleteAccount = useCallback(async () => {
    if (isFirebaseConfigured) await deleteMyAccount(user?.username);
    try {
      localStorage.removeItem(LOCAL_KEY);
    } catch {
      /* bị chặn */
    }
    guestRef.current = sanitize({});
    setProgress(sanitize({}));
    setUser(null);
  }, [user]);

  const setHideRank = useCallback((hide) => setProgress((p) => ({ ...p, hideRank: !!hide })), []);

  const logout = useCallback(async () => {
    if (isFirebaseConfigured) await logoutFirebase();
    else {
      setUser(null);
      setProgress(sanitize({}));
      guestRef.current = sanitize({});
    }
  }, []);

  return {
    user,
    authReady,
    syncState,
    progress,
    streak: liveStreak(progress),
    markSolved,
    toggleLessonRead,
    orders,
    placeOrder,
    saveProfile,
    localLogin,
    logout,
    setHideRank,
    deleteAccount,
    lockedNotice,
    isCloud: isFirebaseConfigured,
  };
}
