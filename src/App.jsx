import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
const CoursesPage = lazy(() => import('./components/CoursesPage'));
const PracticePage = lazy(() => import('./components/PracticePage'));
const AccountPage = lazy(() => import('./components/AccountPage'));
import AuthModal from './components/AuthModal';
import CartDrawer from './components/CartDrawer';
import CourseDetailModal from './components/CourseDetailModal';
import DesignSystemModal from './components/DesignSystemModal';
const LegalPage = lazy(() => import('./components/LegalPage'));
const BlogPage = lazy(() => import('./components/blog/BlogPage'));
const BlogPostPage = lazy(() => import('./components/blog/BlogPostPage'));
const TheoryPage = lazy(() => import('./components/theory/TheoryPage'));
const TheoryLessonPage = lazy(() => import('./components/theory/TheoryLessonPage'));
import { getCourses } from './data/courses';
import { useCms } from './cms/store';
import { coursesVisible } from './cms/coursesFlag';
import CoursesHidden from './components/CoursesHidden';
import { LANGUAGES } from './data/languages';
import { parseHash, navigate } from './router';
import { ADMIN_EMAIL } from './cms/api';
import { useViewAs } from './admin/viewAs';
import ViewAsBar from './admin/ViewAsBar';
import { useI18n } from './i18n';
import { useLearner } from './store/useLearner';
import MobileTabBar from './components/MobileTabBar';
import FeedbackModal from './components/FeedbackModal';
import PlaygroundFab from './components/PlaygroundFab';

// Trang quản trị tải riêng (người xem thường không phải tải phần này)
const AdminPage = lazy(() => import('./admin/AdminPage'));
const CourseLearnPage = lazy(() => import('./components/learn/CourseLearnPage'));
const RoadmapPage = lazy(() => import('./components/pages/RoadmapPage'));
const PlaygroundPage = lazy(() => import('./components/pages/PlaygroundPage'));
const LeaderboardPage = lazy(() => import('./components/pages/LeaderboardPage'));
const AboutPage = lazy(() => import('./components/pages/AboutPage'));


export default function App() {
  const { t } = useI18n();
  const [route, setRoute] = useState(() => parseHash());
  const activePage = route.page; // home | courses | theory | practice | blog | account | legal | admin
  const legalId = activePage === 'legal' ? route.params[0] || 'gioi-thieu' : 'gioi-thieu';
  const selectedLanguageId =
    activePage === 'practice' && LANGUAGES.some((l) => l.id === route.params[0]) ? route.params[0] : null;

  const cms = useCms(); // vẽ lại toàn trang khi nội dung từ trang Quản trị được tải về
  const showCourses = coursesVisible(cms.site);
  const learner = useLearner();
  const { user: realUser, progress, streak } = learner;
  const realIsAdmin = (realUser?.authEmail || '').toLowerCase() === ADMIN_EMAIL;
  // Quản trị xem web với vai trò khác (Khách / Học viên / Học viên Pro) — chỉ đổi hiển thị
  const viewAs = useViewAs();
  const previewing = realIsAdmin && !!viewAs && activePage !== 'admin';
  const user = previewing && viewAs === 'guest' ? null : realUser;
  const { xp, solvedIds, readLessonIds } = progress;
  const ownedCourseIds = previewing ? (viewAs === 'buyer' ? getCourses().map((c) => c.id) : []) : progress.ownedCourseIds;
  const [cartIds, setCartIds] = useState([]);

  const [authMode, setAuthMode] = useState(null); // null | 'login' | 'register'
  const [cartOpen, setCartOpen] = useState(false);
  const [detailCourse, setDetailCourse] = useState(null);
  const [designSystemOpen, setDesignSystemOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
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
    const key = { home: 'meta.home', courses: 'nav.courses', theory: 'nav.theory', practice: 'nav.practice', blog: 'nav.blog', account: 'nav.account', admin: 'nav.admin', roadmap: 'nav.roadmap', playground: 'nav.playground', leaderboard: 'nav.leaderboard', about: 'nav.about' }[activePage];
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
    if (activePage === 'account' || activePage === 'admin') navigate('home');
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
  const isAdmin = realIsAdmin && !previewing;

  // Tài khoản quản trị không dùng phần học: đăng nhập xong vào thẳng trang quản trị
  const prevUid = useRef(undefined);
  useEffect(() => {
    if (!learner.authReady) return;
    const before = prevUid.current;
    prevUid.current = realUser?.uid || null;
    if (!realIsAdmin || previewing) return;
    const justLoggedIn = before === null && realUser;
    if (justLoggedIn || activePage === 'account') navigate('admin');
  }, [learner.authReady, realUser, realIsAdmin, previewing, activePage]);

  // Tài khoản bị quản trị khóa: đã tự đăng xuất, báo cho người dùng
  useEffect(() => {
    if (learner.lockedNotice) showToast(t('toast.locked'));
  }, [learner.lockedNotice]); // eslint-disable-line react-hooks/exhaustive-deps

  const fallback = <div className="min-h-[60vh]" aria-busy="true" />;

  const authModal = (
    <AuthModal
      mode={authMode}
      onModeChange={setAuthMode}
      onLocalLogin={learner.localLogin}
      isCloud={learner.isCloud}
      onClose={() => setAuthMode(null)}
      onSuccess={handleAuthSuccess}
      onOpenLegal={handleOpenLegal}
    />
  );

  // Trang học khóa video: giao diện riêng toàn màn hình (kiểu Udemy)
  // Khóa học đang ẩn: người đã mua và quản trị vẫn vào học được
  const learnHidden = activePage === 'learn' && !showCourses && !isAdmin && !ownedCourseIds.includes(route.params[0]);
  if (activePage === 'learn' && !learnHidden)
    return (
      <div className="min-h-[100dvh] bg-canvas text-slate-100">
        <Suspense fallback={fallback}>
          <CourseLearnPage
            courseId={route.params[0]}
            lectureId={route.params[1]}
            user={user}
            profileName={user?.name || user?.username || 'Học viên'}
            ownedCourseIds={ownedCourseIds}
            isAdmin={isAdmin}
            inCart={cartIds.includes(route.params[0])}
            onBuy={() => {
              const c = getCourses().find((x) => x.id === route.params[0]);
              if (c) handleAddToCart(c);
              setCartOpen(true);
            }}
            onOpenCart={() => setCartOpen(true)}
            onOpenAuth={openLogin}
          />
        </Suspense>
        {previewing && <ViewAsBar role={viewAs} />}
        {authModal}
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
        {toast && (
          <div className="fixed bottom-5 left-4 right-4 z-[60] rounded-2xl border border-sky-500/40 bg-surface px-5 py-3 text-center text-xs font-bold text-sky-200 shadow-2xl md:left-auto md:right-5 md:text-left">
            {toast}
          </div>
        )}
      </div>
    );

  // Trang quản trị: giao diện riêng toàn màn hình, không header/footer của website
  if (activePage === 'admin')
    return (
      <div className="min-h-[100dvh] bg-canvas text-slate-100">
        <Suspense fallback={fallback}>
          <AdminPage tab={route.params[0] || ''} user={realUser} authReady={learner.authReady} onOpenAuth={openLogin} onLogout={handleLogout} />
        </Suspense>
        {authModal}
      </div>
    );

  return (
    <div className="flex min-h-screen flex-col bg-canvas pb-[calc(4rem+env(safe-area-inset-bottom))] text-slate-100 lg:pb-0">
      <Navbar
        activePage={activePage}
        user={user}
        authReady={learner.authReady}
        syncState={learner.syncState}
        onOpenAuth={openLogin}
        onLogout={handleLogout}
        isAdmin={isAdmin}
        canPreview={realIsAdmin}
        viewAs={previewing ? viewAs : null}
        onOpenFeedback={() => setFeedbackOpen(true)}
        cartCount={cartIds.length}
        onOpenCart={() => setCartOpen(true)}
        xp={xp}
        streak={streak}
        showCart={showCourses}
        showMyCourses={showCourses || ownedCourseIds.length > 0 || (learner.orders || []).length > 0}
      />

      <main className="flex-1">
        <Suspense fallback={fallback}>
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

        {(learnHidden || (activePage === 'courses' && !showCourses)) && <CoursesHidden />}
        {activePage === 'courses' && showCourses && (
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
        {activePage === 'roadmap' && <RoadmapPage params={route.params} progress={learner.progress} ownedCourseIds={ownedCourseIds} />}
        {activePage === 'playground' && <PlaygroundPage params={route.params} />}
        {activePage === 'leaderboard' && (
          <LeaderboardPage user={user} progress={learner.progress} streak={learner.streak} onOpenAuth={openLogin} onSetHideRank={learner.setHideRank} />
        )}
        {activePage === 'about' && <AboutPage user={user} params={route.params} />}

        {activePage === 'account' && (
          <AccountPage
            tab={route.params[0] || ''}
            user={user}
            authReady={learner.authReady}
            progress={progress}
            syncState={learner.syncState}
            orders={learner.orders}
            onSaveProfile={learner.saveProfile}
            onDeleteAccount={async () => {
              await learner.deleteAccount();
              navigate('home');
              showToast(t('acc.deleted'));
            }}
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
        </Suspense>
      </main>

      <Footer
        hideFollow={activePage === 'about'}
        onNavigate={handleNavigate}
        onOpenLegal={handleOpenLegal}
        onOpenDesignSystem={() => setDesignSystemOpen(true)}
      />

      {/* Modals & Drawers */}
      <MobileTabBar activePage={activePage} />

      {authModal}

      <CourseDetailModal
        course={detailCourse}
        isOwned={detailCourse ? ownedCourseIds.includes(detailCourse.id) : false}
        inCart={detailCourse ? cartIds.includes(detailCourse.id) : false}
        onClose={() => setDetailCourse(null)}
        onAddToCart={handleAddToCart}
        onLearn={(id) => {
          setDetailCourse(null);
          navigate('learn', id);
        }}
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

      <PlaygroundFab activePage={activePage} />
      {previewing && <ViewAsBar role={viewAs} />}
      <FeedbackModal open={feedbackOpen} onClose={() => setFeedbackOpen(false)} user={user} />

      <DesignSystemModal isOpen={designSystemOpen} onClose={() => setDesignSystemOpen(false)} />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-4 right-4 z-[60] rounded-2xl text-center lg:bottom-24 lg:left-auto lg:right-6 lg:text-left border border-sky-500/40 bg-surface px-5 py-3 text-xs font-bold text-sky-200 shadow-2xl shadow-sky-950/80">
          {toast}
        </div>
      )}
    </div>
  );
}
