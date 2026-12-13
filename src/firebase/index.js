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

function toUser(fbUser) {
  if (!fbUser) return null;
  return {
    uid: fbUser.uid,
    name: fbUser.displayName || (fbUser.email || '').split('@')[0] || 'Bạn Chí Code',
    email: fbUser.email || '',
    photoURL: fbUser.photoURL || '',
    createdAt: fbUser.metadata?.creationTime || '',
  };
}

export async function watchUser(callback) {
  const fb = await getFirebase();
  if (!fb) return () => {};
  return fb.authMod.onAuthStateChanged(fb.auth, (u) => callback(toUser(u)));
}

export async function registerWithEmail(name, email, password) {
  const { auth, authMod } = await getFirebase();
  const cred = await authMod.createUserWithEmailAndPassword(auth, email, password);
  if (name) await authMod.updateProfile(cred.user, { displayName: name });
  return { ...toUser(cred.user), name: name || toUser(cred.user).name };
}

export async function loginWithEmail(email, password) {
  const { auth, authMod } = await getFirebase();
  const cred = await authMod.signInWithEmailAndPassword(auth, email, password);
  return toUser(cred.user);
}

export async function loginWithGoogle() {
  const { auth, authMod } = await getFirebase();
  const provider = new authMod.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  const cred = await authMod.signInWithPopup(auth, provider);
  return toUser(cred.user);
}

export async function sendResetEmail(email) {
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
  };
  return map[code] || 'auth.errGeneric';
}
