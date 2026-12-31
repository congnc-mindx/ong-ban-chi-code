import { getFirebase } from '../firebase';

// =============================================================
//  NỘI DUNG WEBSITE LƯU TRÊN FIRESTORE (sửa trong #/admin)
//   cms/site            văn bản giao diện, bố cục trang chủ, cảm nhận, thanh toán
//   cms_courses/{id}    khóa học
//   cms_posts/{slug}    bài blog
//   cms_lessons/{track__slug}  bài lý thuyết
//  Ai cũng đọc được; chỉ tài khoản quản trị (ADMIN_EMAIL) được ghi.
// =============================================================

export const ADMIN_EMAIL = 'chicongnguyen.dev@gmail.com';

export async function loadCms() {
  const fb = await getFirebase();
  if (!fb) return null;
  const { db, fsMod } = fb;
  const all = async (name) => {
    const snap = await fsMod.getDocs(fsMod.collection(db, name));
    const out = {};
    snap.forEach((d) => {
      const { updatedAt, ...rest } = d.data();
      out[d.id] = rest;
    });
    return out;
  };
  const [siteSnap, courses, posts, lessonsRaw] = await Promise.all([
    fsMod.getDoc(fsMod.doc(db, 'cms', 'site')),
    all('cms_courses'),
    all('cms_posts'),
    all('cms_lessons'),
  ]);
  const lessons = {};
  for (const [id, l] of Object.entries(lessonsRaw)) lessons[id.replace('__', '/')] = l;
  const site = siteSnap.exists() ? siteSnap.data() : {};
  delete site.updatedAt;
  return { site, courses, posts, lessons };
}

async function put(path, data, merge = false) {
  const { db, fsMod } = await getFirebase();
  await fsMod.setDoc(fsMod.doc(db, ...path), { ...data, updatedAt: fsMod.serverTimestamp() }, { merge });
}

async function del(path) {
  const { db, fsMod } = await getFirebase();
  await fsMod.deleteDoc(fsMod.doc(db, ...path));
}

// Firestore không nhận giá trị undefined
const clean = (o) => JSON.parse(JSON.stringify(o));

// Ghi đè toàn bộ tài liệu cms/site (truyền bản đầy đủ đã ghép sẵn)
// Chỉ ghi một công tắc, không đụng phần còn lại của cms/site
export const saveSiteFlag = (key, value) => put(['cms', 'site'], { [key]: value }, true);
export const saveSite = (site) => put(['cms', 'site'], clean(site));
export const saveCourse = (id, data) => put(['cms_courses', id], clean(data));
export const removeCourseDoc = (id) => del(['cms_courses', id]);
export const savePost = (slug, data) => put(['cms_posts', slug], clean(data));
export const removePostDoc = (slug) => del(['cms_posts', slug]);
export const saveLesson = (key, data) => put(['cms_lessons', key.replace('/', '__')], clean(data));
export const removeLessonDoc = (key) => del(['cms_lessons', key.replace('/', '__')]);

// ---------- Đơn hàng (quản trị) ----------
export async function loadAllOrders() {
  const { db, fsMod } = await getFirebase();
  const snap = await fsMod.getDocs(fsMod.collection(db, 'orders'));
  return snap.docs
    .map((d) => ({ ...d.data(), createdAt: d.data().createdAt?.toDate?.().toISOString() || '' }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

// Xác nhận đã nhận tiền: đơn → paid, mở khóa khóa học trong tài khoản người mua
export async function confirmOrder(order) {
  const { db, fsMod } = await getFirebase();
  const batch = fsMod.writeBatch(db);
  batch.update(fsMod.doc(db, 'orders', order.code), { status: 'paid', paidAt: fsMod.serverTimestamp() });
  batch.set(
    fsMod.doc(db, 'users', order.uid),
    { ownedCourseIds: fsMod.arrayUnion(...(order.items || []).map((i) => i.id)) },
    { merge: true }
  );
  await batch.commit();
}

export async function cancelOrder(order) {
  const { db, fsMod } = await getFirebase();
  await fsMod.updateDoc(fsMod.doc(db, 'orders', order.code), { status: 'cancelled' });
}

// ---------- Thành viên: users/{uid} ----------
export async function loadMembers() {
  const { db, fsMod } = await getFirebase();
  const snap = await fsMod.getDocs(fsMod.collection(db, 'users'));
  const out = [];
  snap.forEach((d) => {
    const u = d.data();
    out.push({
      uid: d.id,
      username: u.username || '',
      displayName: u.displayName || '',
      email: u.email || '',
      bio: u.bio || '',
      xp: u.xp || 0,
      streak: u.streak || 0,
      lastActive: u.lastActive || '',
      solved: (u.solvedIds || []).length,
      read: (u.readLessonIds || []).length,
      ownedCourseIds: u.ownedCourseIds || [],
      locked: !!u.locked,
      lockReason: u.lockReason || '',
      updatedAt: u.updatedAt?.toMillis?.() || 0,
    });
  });
  return out;
}

export async function setMemberCourses(uid, ownedCourseIds) {
  const { db, fsMod } = await getFirebase();
  await fsMod.setDoc(fsMod.doc(db, 'users', uid), { ownedCourseIds }, { merge: true });
}

export async function setMemberLocked(uid, locked, lockReason = '') {
  const { db, fsMod } = await getFirebase();
  await fsMod.setDoc(fsMod.doc(db, 'users', uid), { locked, lockReason: locked ? lockReason : '' }, { merge: true });
}

// ---------- Góp ý: feedback/{id} ----------
export async function loadFeedback() {
  const { db, fsMod } = await getFirebase();
  const snap = await fsMod.getDocs(fsMod.query(fsMod.collection(db, 'feedback'), fsMod.orderBy('createdAt', 'desc'), fsMod.limit(300)));
  const out = [];
  snap.forEach((d) => {
    const f = d.data();
    out.push({ id: d.id, ...f, createdAt: f.createdAt?.toMillis?.() || 0 });
  });
  return out;
}

export async function setFeedbackStatus(id, status) {
  const { db, fsMod } = await getFirebase();
  await fsMod.updateDoc(fsMod.doc(db, 'feedback', id), { status });
}

export async function deleteFeedback(id) {
  const { db, fsMod } = await getFirebase();
  await fsMod.deleteDoc(fsMod.doc(db, 'feedback', id));
}

// Xóa hồ sơ thành viên (dữ liệu trên Firestore). Tài khoản đăng nhập phải xóa
// trong Firebase Console → Authentication (trình duyệt không có quyền này).
export async function deleteMemberData(m) {
  const { db, fsMod } = await getFirebase();
  const delWhere = async (col) => {
    const snap = await fsMod.getDocs(fsMod.query(fsMod.collection(db, col), fsMod.where('uid', '==', m.uid)));
    await Promise.all(snap.docs.map((d) => fsMod.deleteDoc(d.ref)));
  };
  await delWhere('course_comments').catch(() => {});
  await fsMod.deleteDoc(fsMod.doc(db, 'leaderboard', m.uid)).catch(() => {});
  if (m.username) await fsMod.deleteDoc(fsMod.doc(db, 'usernames', m.username)).catch(() => {});
  await fsMod.deleteDoc(fsMod.doc(db, 'users', m.uid));
}
