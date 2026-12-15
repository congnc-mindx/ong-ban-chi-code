import { isFirebaseConfigured, getFirebase } from '../firebase';

// =============================================================
//  DỮ LIỆU KHI HỌC KHÓA VIDEO
//   course_progress/{uid}__{courseId}  { uid, courseId, done[], saved[], last, pos{}, updatedAt }
//   course_notes/{id}                  ghi chú riêng tư theo thời điểm video
//   course_comments/{id}               hỏi đáp công khai theo bài giảng
//  Chưa đăng nhập / chưa có Firebase: tiến độ + ghi chú lưu trong máy (localStorage).
// =============================================================

const LS = (courseId) => `obcc_learn_${courseId}`;
const cloud = (uid) => isFirebaseConfigured && !!uid;

function readLocal(courseId) {
  try {
    return JSON.parse(localStorage.getItem(LS(courseId))) || {};
  } catch {
    return {};
  }
}
function writeLocal(courseId, data) {
  try {
    localStorage.setItem(LS(courseId), JSON.stringify(data));
  } catch {
    /* hết dung lượng / bị chặn */
  }
}

const EMPTY = { done: [], saved: [], last: '', pos: {} };

// ---------- Tiến độ ----------
export async function loadCourseProgress(uid, courseId) {
  if (!cloud(uid)) return { ...EMPTY, ...readLocal(courseId).progress };
  const { db, fsMod } = await getFirebase();
  const snap = await fsMod.getDoc(fsMod.doc(db, 'course_progress', `${uid}__${courseId}`));
  return { ...EMPTY, ...(snap.exists() ? snap.data() : {}) };
}

export async function saveCourseProgress(uid, courseId, p) {
  const data = { done: p.done, saved: p.saved, last: p.last, pos: p.pos };
  if (!cloud(uid)) {
    writeLocal(courseId, { ...readLocal(courseId), progress: data });
    return;
  }
  const { db, fsMod } = await getFirebase();
  await fsMod.setDoc(fsMod.doc(db, 'course_progress', `${uid}__${courseId}`), {
    ...data,
    uid,
    courseId,
    updatedAt: fsMod.serverTimestamp(),
  });
}

// ---------- Ghi chú ----------
export async function listNotes(uid, courseId) {
  if (!cloud(uid)) return readLocal(courseId).notes || [];
  const { db, fsMod } = await getFirebase();
  const q = fsMod.query(fsMod.collection(db, 'course_notes'), fsMod.where('uid', '==', uid), fsMod.where('courseId', '==', courseId));
  const snap = await fsMod.getDocs(q);
  const out = [];
  snap.forEach((d) => out.push({ id: d.id, ...d.data(), createdAt: d.data().createdAt?.toMillis?.() || Date.now() }));
  return out;
}

export async function addNote(uid, courseId, note) {
  const data = { courseId, lectureId: note.lectureId, t: Math.floor(note.t || 0), text: note.text.slice(0, 2000) };
  if (!cloud(uid)) {
    const local = readLocal(courseId);
    const n = { ...data, id: `n${Date.now()}`, createdAt: Date.now() };
    writeLocal(courseId, { ...local, notes: [...(local.notes || []), n] });
    return n;
  }
  const { db, fsMod } = await getFirebase();
  const ref = await fsMod.addDoc(fsMod.collection(db, 'course_notes'), { ...data, uid, createdAt: fsMod.serverTimestamp() });
  return { ...data, uid, id: ref.id, createdAt: Date.now() };
}

export async function updateNote(uid, courseId, id, text) {
  if (!cloud(uid)) {
    const local = readLocal(courseId);
    writeLocal(courseId, { ...local, notes: (local.notes || []).map((n) => (n.id === id ? { ...n, text } : n)) });
    return;
  }
  const { db, fsMod } = await getFirebase();
  await fsMod.updateDoc(fsMod.doc(db, 'course_notes', id), { text: text.slice(0, 2000) });
}

export async function removeNote(uid, courseId, id) {
  if (!cloud(uid)) {
    const local = readLocal(courseId);
    writeLocal(courseId, { ...local, notes: (local.notes || []).filter((n) => n.id !== id) });
    return;
  }
  const { db, fsMod } = await getFirebase();
  await fsMod.deleteDoc(fsMod.doc(db, 'course_notes', id));
}

// ---------- Hỏi đáp ----------
export const commentsEnabled = isFirebaseConfigured;

export async function listComments(courseId) {
  if (!isFirebaseConfigured) return [];
  const { db, fsMod } = await getFirebase();
  const snap = await fsMod.getDocs(fsMod.query(fsMod.collection(db, 'course_comments'), fsMod.where('courseId', '==', courseId)));
  const out = [];
  snap.forEach((d) => out.push({ id: d.id, ...d.data(), createdAt: d.data().createdAt?.toMillis?.() || Date.now() }));
  return out;
}

export async function addComment({ uid, name, courseId, lectureId, parentId = '', text, instructor = false }) {
  const { db, fsMod } = await getFirebase();
  const data = { uid, name: String(name || 'Học viên').slice(0, 60), courseId, lectureId, parentId, text: text.slice(0, 2000), instructor };
  const ref = await fsMod.addDoc(fsMod.collection(db, 'course_comments'), { ...data, createdAt: fsMod.serverTimestamp() });
  return { ...data, id: ref.id, createdAt: Date.now() };
}

export async function removeComment(id) {
  const { db, fsMod } = await getFirebase();
  await fsMod.deleteDoc(fsMod.doc(db, 'course_comments', id));
}
