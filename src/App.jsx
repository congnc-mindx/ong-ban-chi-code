import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import CoursesPage from './components/CoursesPage';
import PracticePage from './components/PracticePage';
import AccountPage from './components/AccountPage';
import AuthModal from './components/AuthModal';
import CartDrawer from './components/CartDrawer';
import CourseDetailModal from './components/CourseDetailModal';
import DesignSystemModal from './components/DesignSystemModal';
import LegalPage from './components/LegalPage';
import BlogPage from './components/blog/BlogPage';
import BlogPostPage from './components/blog/BlogPostPage';
import TheoryPage from './components/theory/TheoryPage';
import TheoryLessonPage from './components/theory/TheoryLessonPage';
import { COURSES } from './data/courses';
import { LANGUAGES } from './data/languages';
import { parseHash, navigate } from './router';
import { useI18n } from './i18n';

const STORAGE_KEY = 'obcc_state_v1';

export default function App() {
  const { t } = useI18n();
  const [route, setRoute] = useState(() => parseHash());
  const activePage = route.page; // home | courses | theory | practice | blog | account | legal
  const legalId = activePage === 'legal' ? route.params[0] || 'gioi-thieu' : 'gioi-thieu';
  const selectedLanguageId =
    activePage === 'practice' && LANGUAGES.some((l) => l.id === route.params[0]) ? route.params[0] : null;

  const [user, setUser] = useState(null);
  const [xp, setXp] = useState(180);
  const [streak, setStreak] = useState(7);
  const [solvedIds, setSolvedIds] = useState([]);
  const [ownedCourseIds, setOwnedCourseIds] = useState([]);
  const [readLessonIds, setReadLessonIds] = useState([]);
  const [cartIds, setCartIds] = useState([]);

  const [authOpen, setAuthOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [detailCourse, setDetailCourse] = useState(null);
  const [designSystemOpen, setDesignSystemOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Load persisted state
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.user) setUser(parsed.user);
        if (typeof parsed.xp === 'number') setXp(parsed.xp);
        if (typeof parsed.streak === 'number') setStreak(parsed.streak);
        if (Array.isArray(parsed.solvedIds)) setSolvedIds(parsed.solvedIds);
        if (Array.isArray(parsed.ownedCourseIds)) setOwnedCourseIds(parsed.ownedCourseIds);
        if (Array.isArray(parsed.readLessonIds)) setReadLessonIds(parsed.readLessonIds);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Save state
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ user, xp, streak, solvedIds, ownedCourseIds, readLessonIds })
      );
    } catch {
      // ignore
    }
  }, [user, xp, streak, solvedIds, ownedCourseIds, readLessonIds]);

  // Mỗi trang có đường dẫn riêng (#/blog/..., #/ly-thuyet/...), nút Back hoạt động bình thường.
  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      setCartOpen(false);
      setAuthOpen(false);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Tiêu đề tab mặc định (các trang blog, lý thuyết, chính sách tự đặt tiêu đề riêng)
  useEffect(() => {
    if (['blog', 'theory', 'legal'].includes(activePage) && route.params.length) return;
    const key = { home: 'meta.home', courses: 'nav.courses', theory: 'nav.theory', practice: 'nav.practice', blog: 'nav.blog', account: 'nav.account' }[activePage];
    document.title = activePage === 'home' ? t('meta.home') : `${t(key)} · Ông Bạn Chí Code`;
  }, [activePage, route.params.length, t]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3200);
  };

  const handleOpenLegal = (id) => navigate('legal', id);
  const handleNavigate = (page) => navigate(page);
  const handleStartLanguage = (langId) => navigate('practice', langId);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setAuthOpen(false);
    showToast(t('toast.welcome', { name: userData.name }));
  };

  const handleLogout = () => {
    setUser(null);
    if (activePage === 'account') navigate('home');
    showToast(t('toast.logout'));
  };

  const handleAddToCart = (course) => {
    if (!cartIds.includes(course.id)) {
      setCartIds((prev) => [...prev, course.id]);
      showToast(t('toast.addedToCart'));
    }
  };

  const handleRemoveCartItem = (courseId) => {
    setCartIds((prev) => prev.filter((id) => id !== courseId));
  };

  const handleCheckout = () => {
    setOwnedCourseIds((prev) => Array.from(new Set([...prev, ...cartIds])));
    setCartIds([]);
    setCartOpen(false);
    if (user) navigate('account', 'khoa-hoc');
    showToast(t('toast.checkout'));
  };

  const handleMarkSolved = (exerciseId, rewardXp) => {
    if (!solvedIds.includes(exerciseId)) {
      setSolvedIds((prev) => [...prev, exerciseId]);
      setXp((prev) => prev + rewardXp);
      showToast(t('toast.solved', { xp: rewardXp }));
    }
  };

  const handleToggleLessonRead = (lessonId) => {
    if (readLessonIds.includes(lessonId)) {
      setReadLessonIds((prev) => prev.filter((id) => id !== lessonId));
    } else {
      setReadLessonIds((prev) => [...prev, lessonId]);
      setXp((prev) => prev + 10);
      showToast(t('toast.lessonRead'));
    }
  };

  const cartCourses = COURSES.filter((c) => cartIds.includes(c.id));

  return (
    <div className="flex min-h-screen flex-col bg-[#0B1120] text-slate-100">
      <Navbar
        activePage={activePage}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
        onLogout={handleLogout}
        cartCount={cartIds.length}
        onOpenCart={() => setCartOpen(true)}
        xp={xp}
        streak={streak}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            user={user}
            onOpenAuth={() => setAuthOpen(true)}
            onNavigate={handleNavigate}
            onStartLanguage={handleStartLanguage}
            onSelectCourse={(course) => setDetailCourse(course)}
          />
        )}

        {activePage === 'courses' && (
          <CoursesPage
            ownedCourseIds={ownedCourseIds}
            cartIds={cartIds}
            onAddToCart={handleAddToCart}
            onSelectCourse={(course) => setDetailCourse(course)}
            onStartLanguage={handleStartLanguage}
          />
        )}

        {activePage === 'theory' &&
          (route.params[0] ? (
            <TheoryLessonPage
              trackId={route.params[0]}
              lessonSlug={route.params[1]}
              readLessonIds={readLessonIds}
              onToggleRead={handleToggleLessonRead}
              onStartLanguage={handleStartLanguage}
            />
          ) : (
            <TheoryPage readLessonIds={readLessonIds} />
          ))}

        {activePage === 'practice' && (
          <PracticePage
            selectedLanguageId={selectedLanguageId}
            onSelectLanguage={(id) => (id ? navigate('practice', id) : navigate('practice'))}
            solvedIds={solvedIds}
            onMarkSolved={handleMarkSolved}
          />
        )}

        {activePage === 'blog' &&
          (route.params[0] ? <BlogPostPage slug={route.params[0]} /> : <BlogPage />)}

        {activePage === 'legal' && <LegalPage docId={legalId} onOpenDoc={handleOpenLegal} />}

        {activePage === 'account' && (
          <AccountPage
            tab={route.params[0] || ''}
            user={user}
            xp={xp}
            streak={streak}
            solvedIds={solvedIds}
            ownedCourseIds={ownedCourseIds}
            readLessonIds={readLessonIds}
            onOpenAuth={() => setAuthOpen(true)}
            onStartLanguage={handleStartLanguage}
            onLogout={handleLogout}
          />
        )}
      </main>

      <Footer
        onNavigate={handleNavigate}
        onOpenLegal={handleOpenLegal}
        onOpenDesignSystem={() => setDesignSystemOpen(true)}
      />

      {/* Modals & Drawers */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onSuccess={handleAuthSuccess}
        onOpenLegal={handleOpenLegal}
      />

      <CourseDetailModal
        course={detailCourse}
        isOwned={detailCourse ? ownedCourseIds.includes(detailCourse.id) : false}
        inCart={detailCourse ? cartIds.includes(detailCourse.id) : false}
        onClose={() => setDetailCourse(null)}
        onAddToCart={handleAddToCart}
        onStartLanguage={handleStartLanguage}
      />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartCourses={cartCourses}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={handleCheckout}
        onOpenLegal={handleOpenLegal}
      />

      <DesignSystemModal isOpen={designSystemOpen} onClose={() => setDesignSystemOpen(false)} />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-2xl border border-sky-500/40 bg-[#0F172A] px-5 py-3 text-xs font-bold text-sky-200 shadow-2xl shadow-sky-950/80">
          {toast}
        </div>
      )}
    </div>
  );
}
