import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { loadCms } from './api';
import { isFirebaseConfigured } from '../firebase';
import { setCmsCourses } from '../data/courses';
import { setCmsPosts } from '../content/blog';
import { setCmsLessons } from '../content/theory';

// Nạp nội dung từ Firestore khi mở web. Dùng bản lưu trên trình duyệt để
// hiện ngay, rồi cập nhật bản mới ở nền.
const CACHE_KEY = 'obcc_cms_v1';
const EMPTY = { site: {}, courses: {}, posts: {}, lessons: {} };

function apply(data) {
  setCmsCourses(data.courses || {});
  setCmsPosts(data.posts || {});
  setCmsLessons(data.lessons || {});
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const CmsContext = createContext({ ...EMPTY, version: 0, reload: () => {} });

export function CmsProvider({ children }) {
  const [state, setState] = useState(() => {
    const cached = (isFirebaseConfigured && readCache()) || EMPTY;
    apply(cached);
    return { ...cached, version: 0 };
  });

  const reload = useCallback(async () => {
    if (!isFirebaseConfigured) return;
    try {
      const data = await loadCms();
      if (!data) return;
      apply(data);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(data));
      } catch {
        // ignore
      }
      setState((s) => ({ ...data, version: s.version + 1 }));
    } catch {
      // mất mạng / chưa có quyền: giữ nội dung hiện có
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return <CmsContext.Provider value={{ ...state, reload }}>{children}</CmsContext.Provider>;
}

export function useCms() {
  return useContext(CmsContext);
}
