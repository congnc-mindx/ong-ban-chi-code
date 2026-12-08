import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './components/HomePage';
import CoursesPage from './components/CoursesPage';
import PracticePage from './components/PracticePage';
import DashboardPage from './components/DashboardPage';
import AuthModal from './components/AuthModal';
import CartDrawer from './components/CartDrawer';
import CourseDetailModal from './components/CourseDetailModal';
import DesignSystemModal from './components/DesignSystemModal';
import LegalPage from './components/LegalPage';
import { COURSES } from './data/courses';

const STORAGE_KEY = 'obcc_state_v1';
const LEGAL_HASH = '#/chinh-sach/';
const legalFromHash = () => (location.hash.startsWith(LEGAL_HASH) ? location.hash.slice(LEGAL_HASH.length) : null);

export default function App() {
  const [activePage, setActivePage] = useState(() => (legalFromHash() ? 'legal' : 'home')); // home | courses | practice | dashboard | legal
  const [legalId, setLegalId] = useState(() => legalFromHash() || 'gioi-thieu');
  const [selectedLanguageId, setSelectedLanguageId] = useState(null);

  const [user, setUser] = useState(null);
  const [xp, setXp] = useState(180);
  const [streak, setStreak] = useState(7);
  const [solvedIds, setSolvedIds] = useState([]);
  const [ownedCourseIds, setOwnedCourseIds] = useState([]);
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
        JSON.stringify({ user, xp, streak, solvedIds, ownedCourseIds })
      );
    } catch {
      // ignore
    }
  }, [user, xp, streak, solvedIds, ownedCourseIds]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(null), 3200);
  };

  // Trang chính sách có đường dẫn riêng (…/#/chinh-sach/bao-mat) để gửi cho khách
  // và cho cơ quan quản lý khi kiểm tra hồ sơ thông báo website.
  useEffect(() => {
    const onHash = () => {
      const id = legalFromHash();
      if (id) { setLegalId(id); setActivePage('legal'); }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const handleOpenLegal = (id) => {
    setLegalId(id);
    setActivePage('legal');
    setCartOpen(false);
    setAuthOpen(false);
    history.replaceState(null, '', LEGAL_HASH + id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (page) => {
    if (location.hash.startsWith(LEGAL_HASH)) history.replaceState(null, '', location.pathname + location.search);
    if (page === 'practice') {
      // Khi nhấn "Luyện code" trên thanh điều hướng, luôn hiển thị màn hình chọn ngôn ngữ trước
      setSelectedLanguageId(null);
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartLanguage = (langId) => {
    setSelectedLanguageId(langId);
    setActivePage('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setAuthOpen(false);
    showToast(`Chào mừng ${userData.name} gia nhập Ông Bạn Chí Code!`);
  };

  const handleLogout = () => {
    setUser(null);
    showToast('Đã đăng xuất tài khoản.');
  };

  const handleAddToCart = (course) => {
    if (!cartIds.includes(course.id)) {
      setCartIds((prev) => [...prev, course.id]);
      showToast(`Đã thêm "${course.title}" vào giỏ hàng.`);
    }
  };

  const handleRemoveCartItem = (courseId) => {
    setCartIds((prev) => prev.filter((id) => id !== courseId));
  };

  const handleCheckout = () => {
    setOwnedCourseIds((prev) => Array.from(new Set([...prev, ...cartIds])));
    setCartIds([]);
    setCartOpen(false);
    setActivePage('dashboard');
    showToast('Thanh toán thành công! Khóa học đã được mở khóa trong Góc học tập.');
  };

  const handleMarkSolved = (exerciseId, rewardXp) => {
    if (!solvedIds.includes(exerciseId)) {
      setSolvedIds((prev) => [...prev, exerciseId]);
      setXp((prev) => prev + rewardXp);
      showToast(`Xuất sắc! Bạn nhận được +${rewardXp} XP.`);
    }
  };

  const cartCourses = COURSES.filter((c) => cartIds.includes(c.id));

  return (
    <div className="flex min-h-screen flex-col bg-[#0B1120] text-slate-100">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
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

        {activePage === 'practice' && (
          <PracticePage
            selectedLanguageId={selectedLanguageId}
            onSelectLanguage={setSelectedLanguageId}
            solvedIds={solvedIds}
            onMarkSolved={handleMarkSolved}
          />
        )}

        {activePage === 'legal' && (
          <LegalPage docId={legalId} onOpenDoc={handleOpenLegal} />
        )}

        {activePage === 'dashboard' && (
          <DashboardPage
            user={user}
            xp={xp}
            streak={streak}
            solvedIds={solvedIds}
            ownedCourseIds={ownedCourseIds}
            onOpenAuth={() => setAuthOpen(true)}
            onStartLanguage={handleStartLanguage}
            onNavigate={handleNavigate}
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

      <DesignSystemModal
        isOpen={designSystemOpen}
        onClose={() => setDesignSystemOpen(false)}
      />

      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-2xl border border-sky-500/40 bg-[#0F172A] px-5 py-3 text-xs font-bold text-sky-200 shadow-2xl shadow-sky-950/80">
          {toast}
        </div>
      )}
    </div>
  );
}
