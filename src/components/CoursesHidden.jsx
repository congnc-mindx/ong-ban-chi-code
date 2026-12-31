import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';
import { useI18n } from '../i18n';
import { hrefFor } from '../router';

// Hiện khi mở link cũ của phần Khóa học trong lúc phần này đang ẩn
export default function CoursesHidden() {
  const { t, pick } = useI18n();
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400">
        <BookOpen className="h-6 w-6" />
      </span>
      <h1 className="mt-5 text-2xl font-extrabold text-white">{pick({ vi: 'Khóa học đang tạm ẩn', en: 'Courses are not available right now' })}</h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-400">
        {pick({ vi: 'Trong lúc chờ, bạn xem lý thuyết và luyện code miễn phí nhé.', en: 'Meanwhile, the theory lessons and coding practice are free to use.' })}
      </p>
      <a href={hrefFor('theory')} className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-bold text-white shadow-glow">
        {t('nav.theory')} <ArrowRight className="h-4 w-4" />
      </a>
    </div>
  );
}
