import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  ChevronDown,
  ShoppingCart,
  Play,
  Clock,
  BookOpen,
  Star,
} from 'lucide-react';

export default function CourseDetailModal({
  course,
  isOwned,
  inCart,
  onClose,
  onAddToCart,
  onStartLanguage,
}) {
  const [openModuleIdx, setOpenModuleIdx] = useState(0);

  if (!course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
      <div className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-800 bg-[#0F172A] shadow-2xl">
        {/* Header gradient */}
        <div className={`relative bg-gradient-to-br ${course.accent} p-6`}>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950/50 text-white hover:bg-slate-950/80"
          >
            <X className="h-4 w-4" />
          </button>
          <span className="rounded-lg bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-white">
            {course.category} • {course.level}
          </span>
          <h2 className="mt-3 pr-10 text-xl font-extrabold text-white sm:text-2xl">
            {course.title}
          </h2>
          <div className="mt-3 flex flex-wrap gap-4 text-xs font-semibold text-white/90">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5" /> {course.lessons} bài học
            </span>
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" /> {course.rating} (
              {course.students.toLocaleString('vi-VN')} học viên)
            </span>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400">
              Bạn sẽ làm được gì sau khóa học?
            </h3>
            <ul className="mt-3 space-y-2">
              {course.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Syllabus Accordion */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-sky-400">
              Nội dung chương trình học
            </h3>
            <div className="mt-3 space-y-2.5">
              {course.syllabus.map((mod, idx) => {
                const open = openModuleIdx === idx;
                return (
                  <div
                    key={mod.module}
                    className="overflow-hidden rounded-xl border border-slate-800 bg-[#0B1120]"
                  >
                    <button
                      onClick={() => setOpenModuleIdx(open ? -1 : idx)}
                      className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-bold text-white"
                    >
                      <span>{mod.module}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform ${
                          open ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {open && (
                      <ul className="space-y-2 border-t border-slate-800/80 px-4 py-3 text-xs text-slate-300">
                        {mod.items.map((lesson, i) => (
                          <li key={lesson} className="flex items-center gap-2">
                            <span className="font-mono text-sky-400">0{i + 1}.</span>
                            {lesson}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex items-center justify-between border-t border-slate-800 bg-[#0B1120] px-6 py-4">
          <div>
            {course.price === 0 ? (
              <span className="text-xl font-extrabold text-emerald-400">Miễn phí</span>
            ) : (
              <div className="flex items-baseline gap-2">
                <span className="text-xl font-extrabold text-white">
                  {course.price.toLocaleString('vi-VN')}đ
                </span>
                <span className="text-xs text-slate-500 line-through">
                  {course.originalPrice.toLocaleString('vi-VN')}đ
                </span>
              </div>
            )}
          </div>

          {isOwned || course.price === 0 ? (
            <button
              onClick={() => {
                onClose();
                onStartLanguage(course.languageId);
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400"
            >
              <Play className="h-4 w-4 fill-current" />
              Vào học ngay
            </button>
          ) : inCart ? (
            <span className="inline-flex items-center gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-5 py-2.5 text-sm font-bold text-sky-300">
              <CheckCircle2 className="h-4 w-4" />
              Đã ở trong giỏ
            </span>
          ) : (
            <button
              onClick={() => {
                onAddToCart(course);
                onClose();
              }}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-glow"
            >
              <ShoppingCart className="h-4 w-4" />
              Thêm vào giỏ hàng
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
