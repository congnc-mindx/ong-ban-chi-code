import React from 'react';
import {
  ArrowRight,
  Code2,
  CheckCircle2,
  Sparkles,
  Play,
  ShieldCheck,
  Users,
  Trophy,
  BookOpen,
  Star,
  Zap,
} from 'lucide-react';
import { COURSES } from '../data/courses';
import { LANGUAGES } from '../data/languages';

export default function HomePage({
  user,
  onOpenAuth,
  onNavigate,
  onStartLanguage,
  onSelectCourse,
}) {
  const featuredCourses = COURSES.slice(0, 3);

  const handlePrimaryCTA = () => {
    if (user) {
      onNavigate('practice');
    } else {
      onOpenAuth();
    }
  };

  return (
    <div className="relative overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative border-b border-slate-800/80 bg-grid-pattern">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24">
          {/* Left copy */}
          <div className="lg:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300">
              <Sparkles className="h-3.5 w-3.5" />
              Nền tảng học lập trình tương tác + Lộ trình thực chiến
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Học lập trình cùng{' '}
              <span className="bg-gradient-to-r from-sky-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                Ông Bạn Chí Code
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Không học lý thuyết suông. Chọn ngôn ngữ yêu thích, gõ code trực tiếp trên trình duyệt với hệ thống chấm test tự động, tích lũy XP mỗi ngày và bứt tốc sự nghiệp qua các khóa học Pro thực chiến.
            </p>

            {/* Dual CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={handlePrimaryCTA}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.98]"
              >
                <Zap className="h-4 w-4" />
                {user ? 'Vào luyện code ngay' : 'Bắt đầu miễn phí'}
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                onClick={() => onNavigate('practice')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-bold text-slate-200 transition hover:border-sky-500/50 hover:bg-slate-800 hover:text-white"
              >
                <Code2 className="h-4 w-4 text-sky-400" />
                Code thử ngay (5 ngôn ngữ)
              </button>
            </div>

            {/* Trust Stats */}
            <div className="mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-slate-800/90 pt-7">
              <div>
                <p className="text-2xl font-extrabold text-white">15.000+</p>
                <p className="text-xs font-medium text-slate-400">Học viên đang luyện</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-sky-400">200+</p>
                <p className="text-xs font-medium text-slate-400">Bài tập chấm tự động</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-emerald-400">4.9/5</p>
                <p className="text-xs font-medium text-slate-400">Đánh giá khóa học</p>
              </div>
            </div>
          </div>

          {/* Right: Interactive-look Code Terminal Card */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-800 bg-[#0F172A]/95 p-1 shadow-2xl shadow-sky-950/50">
              <div className="flex items-center justify-between rounded-t-xl border-b border-slate-800 bg-slate-900/90 px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 font-mono text-xs text-slate-400">
                    chicode-ide.js
                  </span>
                </div>
                <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  3/3 Passed • 2ms
                </span>
              </div>

              <div className="p-5 font-mono text-xs leading-6 sm:text-[13px]">
                <pre className="overflow-x-auto text-slate-200">
                  <code>
                    <span className="text-sky-400">function</span>{' '}
                    <span className="text-amber-300">tinhTongDonHang</span>(giaGoc, giam) {'{\n'}
                    {'  '}
                    <span className="text-slate-500">// Áp dụng mã CHICODE20 cực mượt</span>
                    {'\n'}
                    {'  '}
                    <span className="text-sky-400">return</span> Math.
                    <span className="text-emerald-300">round</span>(giaGoc * (1 - giam / 100));
                    {'\n}\n\n'}
                    <span className="text-slate-500">// Kết quả Test Case #1</span>
                    {'\n'}
                    <span className="text-emerald-400">✔</span> tinhTongDonHang(500000, 20) ==={' '}
                    <span className="text-sky-300">400000</span>
                  </code>
                </pre>

                <div className="mt-5 flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <CheckCircle2 className="h-5 w-5 text-emerald-400" />
                    <div>
                      <p className="font-sans text-xs font-bold text-emerald-300">
                        Vượt qua toàn bộ Test Cases!
                      </p>
                      <p className="font-sans text-[11px] text-emerald-200/70">
                        +50 XP • Giữ vững chuỗi học tập
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => onStartLanguage('javascript')}
                    className="inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 font-sans text-xs font-bold text-slate-950 transition hover:bg-emerald-400"
                  >
                    <Play className="h-3 w-3 fill-current" />
                    Thử ngay
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* QUICK LANGUAGE PICKER STRIP */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
              Chọn ngôn ngữ bạn muốn chinh phục
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
              Bắt đầu luyện code chỉ sau 1 cú nhấp chuột
            </h2>
          </div>
          <button
            onClick={() => onNavigate('practice')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 transition hover:text-sky-300"
          >
            Xem tất cả ngôn ngữ
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {LANGUAGES.map((lang) => (
            <button
              key={lang.id}
              onClick={() => onStartLanguage(lang.id)}
              className={`group flex flex-col justify-between rounded-2xl border border-slate-800 bg-[#0F172A] p-5 text-left transition duration-200 hover:-translate-y-1 ${lang.glowColor}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-sm font-extrabold ${lang.badgeColor}`}
                  >
                    {lang.shortTag}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {lang.totalExercises} bài tập
                  </span>
                </div>
                <h3 className="mt-4 text-base font-bold text-white group-hover:text-sky-300">
                  {lang.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-400">
                  {lang.tagline}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-sky-400">
                Luyện ngay <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* VALUE PROPOSITION PILLARS */}
      <section className="border-y border-slate-800/80 bg-[#0F172A]/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
              Vì sao học viên chọn Ông Bạn Chí Code?
            </h2>
            <p className="mt-3 text-sm text-slate-400 sm:text-base">
              Thiết kế tối ưu theo hành trình người học lập trình thực tế: học xong hiểu bản chất, có sản phẩm mang đi xin việc.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                icon: Code2,
                title: 'Học đến đâu, thực hành đến đó',
                desc: 'IDE 3 khung trực quan với gợi ý mở dần từng bước giúp bạn tự giải được bài thay vì chép đáp án.',
              },
              {
                icon: Trophy,
                title: 'Gamification giữ lửa mỗi ngày',
                desc: 'Tích điểm XP, duy trì chuỗi Streak và theo dõi bản đồ nhiệt 12 tuần ngay trong Góc học tập.',
              },
              {
                icon: ShieldCheck,
                title: 'Lộ trình Pro gắn dự án thật',
                desc: 'Các khóa học trả phí đi sâu vào kiến trúc dự án React, Tailwind, Python AI và phỏng vấn thực chiến.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl border border-slate-800 bg-[#0B1120] p-6 transition hover:border-sky-500/30"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED COURSES PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-400">
              Khóa học nổi bật
            </p>
            <h2 className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
              Từ nền tảng miễn phí đến dự án Pro
            </h2>
          </div>
          <button
            onClick={() => onNavigate('courses')}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 hover:text-sky-300"
          >
            Khám phá toàn bộ khóa học
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredCourses.map((course) => (
            <div
              key={course.id}
              onClick={() => onSelectCourse(course)}
              className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] transition duration-200 hover:-translate-y-1 hover:border-sky-500/40"
            >
              <div className={`relative h-32 bg-gradient-to-br ${course.accent} p-5`}>
                <span className="inline-block rounded-lg bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
                  {course.tag}
                </span>
                <p className="mt-4 font-mono text-xs font-semibold text-white/90">
                  {course.category} • {course.lessons} bài học
                </p>
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="text-base font-bold text-white group-hover:text-sky-300">
                    {course.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                    {course.shortDesc}
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-slate-800 pt-4">
                  <div className="flex items-center gap-1 text-xs font-semibold text-amber-400">
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    {course.rating}
                    <span className="ml-1 text-slate-500">({course.students.toLocaleString('vi-VN')})</span>
                  </div>
                  <span className="text-sm font-extrabold text-sky-400">
                    {course.price === 0 ? 'Miễn phí' : `${course.price.toLocaleString('vi-VN')}đ`}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* BOTTOM CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-sky-500/30 bg-gradient-to-r from-slate-900 via-[#0F172A] to-sky-950/70 p-8 sm:p-12">
          <div className="relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-400">
                <Users className="h-4 w-4" />
                Mã ưu đãi cho thành viên mới: CHICODE20 (-20%)
              </div>
              <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                Sẵn sàng viết dòng code đầu tiên hôm nay chưa?
              </h2>
              <p className="mt-2 text-sm text-slate-300">
                Tạo tài khoản trong 10 giây để lưu toàn bộ tiến độ luyện tập, điểm XP và mở khóa kho bài tập miễn phí.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handlePrimaryCTA}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-sky-400"
              >
                {user ? 'Mở Góc học tập' : 'Bắt đầu miễn phí ngay'}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                onClick={() => onNavigate('courses')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3.5 text-sm font-bold text-white hover:border-sky-500/40"
              >
                <BookOpen className="h-4 w-4 text-sky-400" />
                Xem khóa học
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
