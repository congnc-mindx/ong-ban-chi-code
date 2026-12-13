import React, { useState, useEffect, Suspense, lazy } from 'react';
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
import { getCourses } from './data/courses';
import { useCms } from './cms/store';
import { LANGUAGES } from './data/languages';
import { parseHash, navigate } from './router';
import { useI18n } from './i18n';
import { useLearner } from './store/useLearner';
import MobileTabBar from './components/MobileTabBar';

// Trang quản trị tải riêng (người xem thường không phải tải phần này)
const AdminPage = lazy(() => import('./admin/AdminPage'));


export default function App() {
  const { t } = useI18n();
  const [route, setRoute] = useState(() => parseHash());
  const activePage = route.page; // home | courses | theory | practice | blog | account | legal | admin
  const legalId = activePage === 'legal' ? route.params[0] || 'gioi-thieu' : 'gioi-thieu';
  const selectedLanguageId =
    activePage === 'practice' && LANGUAGES.some((l) => l.id === route.params[0]) ? route.params[0] : null;

  const cms = useCms(); // vẽ lại toàn trang khi nội dung từ trang Quản trị được tải về
  const learner = useLearner();
  const { user, progress, streak } = learner;
  const { xp, solvedIds, ownedCourseIds, readLessonIds } = progress;
  const [cartIds, setCartIds] = useState([]);

  const [authMode, setAuthMode] = useState(null); // null | 'login' | 'register'
  const [cartOpen, setCartOpen] = useState(false);
  const [detailCourse, setDetailCourse] = useState(null);
  const [designSystemOpen, setDesignSystemOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const openLogin = () => setAuthMode('login');

  // Mỗi trang có đường dẫn riêng (#/blog/..., #/ly-thuyet/...), nút Back hoạt động bình thường.
  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash());
      setCartOpen(false);
      setAuthMode(null);
      setDetailCourse(null);
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Tiêu đề tab mặc định (các trang blog, lý thuyết, chính sách tự đặt tiêu đề riêng)
  useEffect(() => {
    if (['blog', 'theory', 'legal'].includes(activePage) && route.params.length) return;
    const key = { home: 'meta.home', courses: 'nav.courses', theory: 'nav.theory', practice: 'nav.practice', blog: 'nav.blog', account: 'nav.account', admin: 'nav.admin' }[activePage];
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
    setAuthMode(null);
    showToast(t('toast.welcome', { name: userData.name }));
  };

  const handleLogout = async () => {
    await learner.logout();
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

  const handleRequireLogin = () => {
    setCartOpen(false);
    openLogin();
    showToast(t('toast.loginToBuy'));
  };

  const handlePlaceOrder = async (order) => {
    const placed = await learner.placeOrder(order);
    setCartIds([]);
    return placed;
  };

  const handleMarkSolved = (exerciseId, rewardXp) => {
    if (learner.markSolved(exerciseId, rewardXp)) showToast(t('toast.solved', { xp: rewardXp }));
  };

  const handleToggleLessonRead = (lessonId) => {
    if (learner.toggleLessonRead(lessonId)) showToast(t('toast.lessonRead'));
  };

  const cartCourses = getCourses().filter((c) => cartIds.includes(c.id));

  return (
    <div className="flex min-h-screen flex-col bg-[#0B1120] pb-[calc(4rem+env(safe-area-inset-bottom))] text-slate-100 md:pb-0">
      <Navbar
        activePage={activePage}
        user={user}
        authReady={learner.authReady}
        syncState={learner.syncState}
        onOpenAuth={openLogin}
        onLogout={handleLogout}
        cartCount={cartIds.length}
        onOpenCart={() => setCartOpen(true)}
        xp={xp}
        streak={streak}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            layout={cms.site?.home?.sections}
            user={user}
            onOpenAuth={openLogin}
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

        {activePage === 'admin' && (
          <Suspense fallback={<div className="py-32 text-center text-sm text-slate-500">…</div>}>
            <AdminPage tab={route.params[0] || ''} user={user} authReady={learner.authReady} onOpenAuth={openLogin} />
          </Suspense>
        )}

        {activePage === 'account' && (
          <AccountPage
            tab={route.params[0] || ''}
            user={user}
            authReady={learner.authReady}
            progress={progress}
            syncState={learner.syncState}
            orders={learner.orders}
            onSaveProfile={learner.saveProfile}
            xp={xp}
            streak={streak}
            solvedIds={solvedIds}
            ownedCourseIds={ownedCourseIds}
            readLessonIds={readLessonIds}
            onOpenAuth={openLogin}
            onStartLanguage={handleStartLanguage}
            onLogout={handleLogout}
          />
        )}
      </main>

      {activePage !== 'admin' && <Footer
        onNavigate={handleNavigate}
        onOpenLegal={handleOpenLegal}
        onOpenDesignSystem={() => setDesignSystemOpen(true)}
      />}

      {/* Modals & Drawers */}
      {activePage !== 'admin' && <MobileTabBar activePage={activePage} />}

      <AuthModal
        mode={authMode}
        onModeChange={setAuthMode}
        onLocalLogin={learner.localLogin}
        isCloud={learner.isCloud}
        onClose={() => setAuthMode(null)}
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
        user={user}
        onRequireLogin={handleRequireLogin}
        onPlaceOrder={handlePlaceOrder}
        onOpenLegal={handleOpenLegal}
      />

      <DesignSystemModal isOpen={designSystemOpen} onClose={() => setDesignSystemOpen(false)} />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-4 right-4 z-[60] rounded-2xl text-center md:bottom-5 md:left-auto md:right-5 md:text-left border border-sky-500/40 bg-[#0F172A] px-5 py-3 text-xs font-bold text-sky-200 shadow-2xl shadow-sky-950/80">
          {toast}
        </div>
      )}
    </div>
  );
}
