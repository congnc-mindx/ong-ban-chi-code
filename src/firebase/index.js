import { firebaseConfig, isFirebaseConfigured } from './config';

// Firebase chỉ được tải khi đã cấu hình (giữ trang nhẹ khi chưa dùng).
let services = null;

export function getFirebase() {
  if (!isFirebaseConfigured) return Promise.resolve(null);
  if (!services) {
    services = (async () => {
      const [{ initializeApp }, authMod, fsMod] = await Promise.all([
        import('firebase/app'),
        import('firebase/auth'),
        import('firebase/firestore'),
      ]);
      const app = initializeApp(firebaseConfig);
      const auth = authMod.getAuth(app);
      auth.useDeviceLanguage();
      const db = fsMod.getFirestore(app);
      return { app, auth, db, authMod, fsMod };
    })();
  }
  return services;
}

export { isFirebaseConfigured };

// ---------- Tài khoản ----------

// Đăng ký chỉ bằng username: Firebase cần email nên dùng email "giả" nội bộ,
// người học có thể thêm email thật sau trong "Chỉnh sửa hồ sơ".
export const SYNTHETIC_DOMAIN = 'users.ongbanchicode.invalid';
export const isSyntheticEmail = (e) => String(e || '').endsWith(`@${SYNTHETIC_DOMAIN}`);

function toUser(fbUser) {
  if (!fbUser) return null;
  const email = isSyntheticEmail(fbUser.email) ? '' : fbUser.email || '';
  return {
    uid: fbUser.uid,
    name: fbUser.displayName || email.split('@')[0] || 'Bạn Chí Code',
    email,
    authEmail: fbUser.email || '',
    emailVerified: !!fbUser.emailVerified,
    photoURL: fbUser.photoURL || '',
    createdAt: fbUser.metadata?.creationTime || '',
  };
}

export async function watchUser(callback) {
  const fb = await getFirebase();
  if (!fb) return () => {};
  return fb.authMod.onAuthStateChanged(fb.auth, (u) => callback(toUser(u)));
}

// ---------- Username (đăng nhập bằng email HOẶC username, giống GitHub) ----------
// usernames/{username} = { uid, email } — chỉ đọc từng tên (get), không liệt kê được.

export const USERNAME_RE = /^[a-z0-9](?:[a-z0-9_.]{1,18})[a-z0-9]$/;
export const normalizeUsername = (u) => String(u || '').trim().toLowerCase().replace(/^@/, '');

function appError(code) {
  const e = new Error(code);
  e.code = code;
  return e;
}

export async function isUsernameTaken(username) {
  const { db, fsMod } = await getFirebase();
  const snap = await fsMod.getDoc(fsMod.doc(db, 'usernames', normalizeUsername(username)));
  return snap.exists();
}

async function claimUsername(username, uid, authEmail) {
  const { db, fsMod } = await getFirebase();
  await fsMod.setDoc(fsMod.doc(db, 'usernames', username), { uid, email: authEmail });
  await fsMod.setDoc(
    fsMod.doc(db, 'users', uid),
    { username, displayName: username, email: isSyntheticEmail(authEmail) ? '' : authEmail },
    { merge: true }
  );
}

// Đăng ký bằng MỘT ô: email HOẶC username (+ mật khẩu)
export async function registerWithIdentifier(identifier, password) {
  const id = String(identifier || '').trim();
  const { auth, authMod } = await getFirebase();
  if (id.includes('@')) {
    const cred = await authMod.createUserWithEmailAndPassword(auth, id, password);
    const username = await ensureUsername(toUser(cred.user));
    if (username) await authMod.updateProfile(cred.user, { displayName: username });
    return { ...toUser(cred.user), name: username || toUser(cred.user).name, username };
  }
  const username = normalizeUsername(id);
  if (!USERNAME_RE.test(username)) throw appError('app/username-invalid');
  if (await isUsernameTaken(username)) throw appError('app/username-taken');
  const cred = await authMod.createUserWithEmailAndPassword(auth, `${username}@${SYNTHETIC_DOMAIN}`, password);
  try {
    await claimUsername(username, cred.user.uid, cred.user.email);
    await authMod.updateProfile(cred.user, { displayName: username });
  } catch (err) {
    await cred.user.delete().catch(() => {});
    throw err?.code === 'permission-denied' ? appError('app/username-taken') : err;
  }
  return { ...toUser(cred.user), name: username, username };
}

// Đổi username: giữ chỗ tên mới → cập nhật hồ sơ → trả tên cũ
export async function changeUsername(uid, oldName, rawNew, authEmail) {
  const next = normalizeUsername(rawNew);
  if (next === oldName) return next;
  if (!USERNAME_RE.test(next)) throw appError('app/username-invalid');
  if (await isUsernameTaken(next)) throw appError('app/username-taken');
  const { db, fsMod } = await getFirebase();
  await fsMod.setDoc(fsMod.doc(db, 'usernames', next), { uid, email: authEmail });
  await fsMod.setDoc(fsMod.doc(db, 'users', uid), { username: next }, { merge: true });
  if (oldName) await fsMod.deleteDoc(fsMod.doc(db, 'usernames', oldName)).catch(() => {});
  return next;
}

// Thêm/đổi email: Firebase gửi thư xác nhận, bấm link xong email mới có hiệu lực
export async function requestEmailChange(newEmail) {
  const { auth, authMod } = await getFirebase();
  await authMod.verifyBeforeUpdateEmail(auth.currentUser, newEmail.trim());
}

// Sau khi email đổi xong: cập nhật bảng username → email để đăng nhập bằng username vẫn chạy
export async function syncUsernameEmail(username, uid, authEmail) {
  if (!username) return;
  const { db, fsMod } = await getFirebase();
  const ref = fsMod.doc(db, 'usernames', username);
  const snap = await fsMod.getDoc(ref);
  if (snap.exists() && snap.data().uid === uid && snap.data().email !== authEmail) {
    await fsMod.setDoc(ref, { uid, email: authEmail });
    await fsMod.setDoc(fsMod.doc(db, 'users', uid), { email: isSyntheticEmail(authEmail) ? '' : authEmail }, { merge: true });
  }
}

export async function loginWithIdentifier(identifier, password) {
  const id = String(identifier || '').trim();
  let email = id;
  if (!id.includes('@')) {
    const { db, fsMod } = await getFirebase();
    const snap = await fsMod.getDoc(fsMod.doc(db, 'usernames', normalizeUsername(id)));
    if (!snap.exists()) throw appError('auth/invalid-credential');
    email = snap.data().email;
  }
  const { auth, authMod } = await getFirebase();
  const cred = await authMod.signInWithEmailAndPassword(auth, email, password);
  return toUser(cred.user);
}

// Tài khoản Google: tự tạo username từ email nếu chưa có
export async function ensureUsername(user) {
  const base = normalizeUsername((user.email || 'ban').split('@')[0]).replace(/[^a-z0-9_.]/g, '').slice(0, 14).replace(/^[._]+|[._]+$/g, '') || 'ban';
  const padded = base.length < 3 ? `${base}code` : base;
  for (let i = 0; i < 6; i++) {
    const candidate = i === 0 ? padded : `${padded}${Math.floor(100 + Math.random() * 900)}`;
    try {
      if (await isUsernameTaken(candidate)) continue;
      await claimUsername(candidate, user.uid, user.authEmail || user.email);
      return candidate;
    } catch {
      // thử tên khác
    }
  }
  return '';
}

export async function updateProfileInfo(uid, { displayName, bio }) {
  const { auth, authMod, db, fsMod } = await getFirebase();
  if (auth.currentUser && displayName) await authMod.updateProfile(auth.currentUser, { displayName });
  await fsMod.setDoc(fsMod.doc(db, 'users', uid), { displayName, bio }, { merge: true });
}

// ---------- Đơn hàng chuyển khoản: orders/{code} ----------
export async function createOrder(order) {
  const { db, fsMod } = await getFirebase();
  await fsMod.setDoc(fsMod.doc(db, 'orders', order.code), { ...order, status: 'pending', createdAt: fsMod.serverTimestamp() });
}

export async function loadOrders(uid) {
  const { db, fsMod } = await getFirebase();
  const q = fsMod.query(fsMod.collection(db, 'orders'), fsMod.where('uid', '==', uid));
  const snap = await fsMod.getDocs(q);
  return snap.docs
    .map((d) => ({ ...d.data(), createdAt: d.data().createdAt?.toDate?.().toISOString() || '' }))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function loginWithGoogle() {
  const { auth, authMod } = await getFirebase();
  const provider = new authMod.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await authMod.signInWithPopup(auth, provider);
  return toUser(cred.user);
}

export async function sendResetEmail(identifier) {
  const id = String(identifier || '').trim();
  let email = id;
  if (!id.includes('@')) {
    const { db, fsMod } = await getFirebase();
    const snap = await fsMod.getDoc(fsMod.doc(db, 'usernames', normalizeUsername(id)));
    email = snap.exists() ? snap.data().email : '';
  }
  if (!email || isSyntheticEmail(email)) throw appError('auth/missing-email');
  const { auth, authMod } = await getFirebase();
  await authMod.sendPasswordResetEmail(auth, email);
}

export async function logoutFirebase() {
  const fb = await getFirebase();
  if (fb) await fb.authMod.signOut(fb.auth);
}

// ---------- Tiến độ học tập: users/{uid} ----------

export async function loadProgress(uid) {
  const { db, fsMod } = await getFirebase();
  const snap = await fsMod.getDoc(fsMod.doc(db, 'users', uid));
  return snap.exists() ? snap.data() : null;
}

export async function saveProgress(uid, data) {
  const { db, fsMod } = await getFirebase();
  // ownedCourseIds chỉ chủ web được sửa (sau khi xác nhận chuyển khoản), không gửi từ trình duyệt
  // eslint-disable-next-line no-unused-vars
  const { ownedCourseIds, ...rest } = data;
  data = rest;
  await fsMod.setDoc(
    fsMod.doc(db, 'users', uid),
    { ...data, updatedAt: fsMod.serverTimestamp() },
    { merge: true }
  );
}

// Mã lỗi Firebase → khóa thông báo trong i18n
export function authErrorKey(err) {
  const code = err?.code || '';
  const map = {
    'auth/email-already-in-use': 'auth.errEmailInUse',
    'auth/invalid-email': 'auth.errInvalidEmail',
    'auth/weak-password': 'auth.errWeakPassword',
    'auth/invalid-credential': 'auth.errWrongLogin',
    'auth/wrong-password': 'auth.errWrongLogin',
    'auth/user-not-found': 'auth.errWrongLogin',
    'auth/too-many-requests': 'auth.errTooMany',
    'auth/network-request-failed': 'auth.errNetwork',
    'auth/popup-closed-by-user': 'auth.errPopupClosed',
    'auth/cancelled-popup-request': 'auth.errPopupClosed',
    'auth/popup-blocked': 'auth.errPopupBlocked',
    'auth/unauthorized-domain': 'auth.errDomain',
    'auth/operation-not-allowed': 'auth.errNotEnabled',
    'app/username-taken': 'auth.errUsernameTaken',
    'app/username-invalid': 'auth.errUsernameInvalid',
    'permission-denied': 'auth.errGeneric',
    'auth/requires-recent-login': 'auth.errRecentLogin',
    'auth/missing-email': 'auth.errNoEmail',
  };
  return map[code] || 'auth.errGeneric';
}

export async function sendVerification() {
  const { auth, authMod } = await getFirebase();
  if (auth.currentUser) await authMod.sendEmailVerification(auth.currentUser);
}

// ---------- Góp ý: feedback/{id} (ai cũng gửi được, chỉ quản trị đọc) ----------
export async function submitFeedback({ kind, message, email, page, uid, username, name = '' }) {
  const { db, fsMod } = await getFirebase();
  await fsMod.addDoc(fsMod.collection(db, 'feedback'), {
    kind,
    name: String(name || '').slice(0, 60),
    message: String(message).slice(0, 2000),
    email: String(email || '').slice(0, 120),
    page: String(page || '').slice(0, 200),
    uid: uid || '',
    username: username || '',
    status: 'new',
    createdAt: fsMod.serverTimestamp(),
  });
}

// ---------- Bảng xếp hạng: leaderboard/{uid} (công khai, chủ tài khoản tự ghi) ----------
export async function syncLeaderboard(uid, entry) {
  const { db, fsMod } = await getFirebase();
  await fsMod.setDoc(fsMod.doc(db, 'leaderboard', uid), {
    name: String(entry.name || '').slice(0, 60),
    username: String(entry.username || '').slice(0, 30),
    xp: Math.max(0, Math.round(entry.xp || 0)),
    weekXp: Math.max(0, Math.round(entry.weekXp || 0)),
    weekStart: entry.weekStart || '',
    streak: Math.max(0, Math.round(entry.streak || 0)),
    updatedAt: fsMod.serverTimestamp(),
  });
}

export async function removeLeaderboard(uid) {
  const { db, fsMod } = await getFirebase();
  await fsMod.deleteDoc(fsMod.doc(db, 'leaderboard', uid));
}

export async function loadLeaderboard(field = 'xp', max = 100) {
  const { db, fsMod } = await getFirebase();
  const snap = await fsMod.getDocs(fsMod.query(fsMod.collection(db, 'leaderboard'), fsMod.orderBy(field, 'desc'), fsMod.limit(max)));
  const out = [];
  snap.forEach((d) => out.push({ uid: d.id, ...d.data() }));
  return out;
}

// ---------- Xóa tài khoản của chính mình ----------
// Firebase chỉ cho xóa khi vừa đăng nhập gần đây (~5 phút): kiểm tra trước để
// không xóa dữ liệu rồi mới phát hiện không xóa được tài khoản.
export async function deleteMyAccount(username) {
  const { auth, authMod, db, fsMod } = await getFirebase();
  const me = auth.currentUser;
  if (!me) throw Object.assign(new Error('not-signed-in'), { code: 'auth/no-current-user' });
  const last = Date.parse(me.metadata?.lastSignInTime || '') || 0;
  if (Date.now() - last > 4.5 * 60 * 1000) throw Object.assign(new Error('recent-login'), { code: 'auth/requires-recent-login' });

  const uid = me.uid;
  const delWhere = async (col) => {
    const snap = await fsMod.getDocs(fsMod.query(fsMod.collection(db, col), fsMod.where('uid', '==', uid)));
    await Promise.all(snap.docs.map((d) => fsMod.deleteDoc(d.ref).catch(() => {})));
  };
  await Promise.all([delWhere('course_notes'), delWhere('course_comments'), delWhere('course_progress')]).catch(() => {});
  await fsMod.deleteDoc(fsMod.doc(db, 'leaderboard', uid)).catch(() => {});
  if (username) await fsMod.deleteDoc(fsMod.doc(db, 'usernames', username)).catch(() => {});
  await fsMod.deleteDoc(fsMod.doc(db, 'users', uid)).catch(() => {});
  await authMod.deleteUser(me);
}
