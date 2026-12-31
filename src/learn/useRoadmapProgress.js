import { useCallback, useEffect, useRef, useState } from 'react';
import { loadCourseProgress, saveCourseProgress } from './store';

// =============================================================
//  TIẾN ĐỘ LỘ TRÌNH: dùng chung chỗ lưu với tiến độ khóa video
//  (course_progress/{uid}__roadmap) nên không cần đổi Firestore Rules.
//    done[]  chủ đề đã xong      saved[]  chủ đề đang học
//    pos{}   'skip' = bỏ qua, 'todo' = tự đặt lại thành chưa học
//    last    "lộ-trình/chủ-đề" mở gần nhất
//  Chưa đăng nhập thì lưu trên máy, đăng nhập lần đầu sẽ được chuyển vào tài khoản.
// =============================================================

const KEY = 'roadmap';
const EMPTY = { done: [], saved: [], last: '', pos: {} };
const clean = (d) => ({ done: d?.done || [], saved: d?.saved || [], last: d?.last || '', pos: d?.pos || {} });
const hasMarks = (p) => p.done.length + p.saved.length + Object.keys(p.pos).length > 0;

export function useRoadmapProgress(uid) {
  const [p, setP] = useState(EMPTY);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const cur = useRef(EMPTY);
  const timer = useRef(null);
  const loaded = useRef(false); // chưa đọc được tiến độ cũ thì không ghi, tránh ghi đè

  const set = (v) => {
    cur.current = v;
    setP(v);
  };

  useEffect(() => {
    let alive = true;
    loaded.current = false;
    setReady(false);
    setFailed(false);
    set(EMPTY);
    (async () => {
      let data = clean(await loadCourseProgress(uid, KEY));
      if (uid && !hasMarks(data)) {
        const local = clean(await loadCourseProgress(null, KEY));
        if (hasMarks(local)) {
          await saveCourseProgress(uid, KEY, local);
          await saveCourseProgress(null, KEY, EMPTY);
          data = clean(await loadCourseProgress(uid, KEY));
          if (!hasMarks(data)) data = local;
        }
      }
      if (alive) {
        set(data);
        loaded.current = true;
        setReady(true);
      }
    })().catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [uid]);

  // Gom nhiều lần bấm liên tiếp thành một lần ghi
  const flush = useCallback(() => {
    if (!timer.current) return;
    clearTimeout(timer.current);
    timer.current = null;
    saveCourseProgress(uid, KEY, cur.current)
      .then(() => setFailed(false))
      .catch(() => setFailed(true));
  }, [uid]);
  const save = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(flush, 600);
  }, [flush]);
  useEffect(() => {
    const onHide = () => document.visibilityState === 'hidden' && flush();
    document.addEventListener('visibilitychange', onHide);
    return () => {
      document.removeEventListener('visibilitychange', onHide);
      flush();
    };
  }, [flush]);

  const setStatus = useCallback(
    (id, status) => {
      if (!loaded.current) return;
      const c = cur.current;
      const pos = { ...c.pos };
      delete pos[id];
      if (status === 'skip' || status === 'todo') pos[id] = status;
      set({
        ...c,
        done: c.done.filter((x) => x !== id).concat(status === 'done' ? id : []),
        saved: c.saved.filter((x) => x !== id).concat(status === 'learning' ? id : []),
        pos,
      });
      save();
    },
    [save]
  );

  const setLast = useCallback(
    (last) => {
      if (!loaded.current || cur.current.last === last) return;
      set({ ...cur.current, last });
      save();
    },
    [save]
  );

  return { p, ready, failed, setStatus, setLast };
}
