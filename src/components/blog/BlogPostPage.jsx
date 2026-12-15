import React, { useEffect, useState } from 'react';
import { ArrowLeft, Clock, CalendarDays, Link2, Check, Info, GraduationCap, Code2 } from 'lucide-react';
import { getPost, getAllPosts } from '../../content/blog';
import { useI18n } from '../../i18n';
import { hrefFor } from '../../router';
import Markdown from '../content/Markdown';
import { Toc, ReadingProgress } from '../content/Toc';
import { FacebookIcon } from '../SocialIcons';
import BlogThumb from './BlogThumb';
import { coverClass } from './covers';
import { AuthorChip } from './Author';
import { PostCard } from './BlogPage';

export default function BlogPostPage({ slug }) {
  const { t, lang, date } = useI18n();
  const post = getPost(slug, lang);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    document.title = post ? `${post.title} · Blog Ông Bạn Chí Code` : 'Blog · Ông Bạn Chí Code';
  }, [post]);

  if (!post) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <p className="text-xl font-extrabold text-white">{t('blog.notFound')}</p>
        <a href={hrefFor('blog')} className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 hover:text-sky-300">
          <ArrowLeft className="h-4 w-4" /> {t('blog.back')}
        </a>
      </div>
    );
  }

  const url = window.location.href;
  const related = getAllPosts(lang)
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => b.tags.filter((x) => post.tags.includes(x)).length - a.tags.filter((x) => post.tags.includes(x)).length)
    .slice(0, 3);

  const copyLink = () => {
    navigator.clipboard?.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div>
      <ReadingProgress />
      {/* Header */}
      <header className="relative overflow-hidden border-b border-slate-800/80 bg-grid-pattern">
        <div className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 pb-10 pt-8 sm:px-6 lg:px-8">
          <a href={hrefFor('blog')} className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 transition hover:text-sky-300">
            <ArrowLeft className="h-3.5 w-3.5" /> {t('blog.back')}
          </a>
          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tg) => (
              <span key={tg} className="rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 text-xs font-semibold text-sky-300">
                #{tg}
              </span>
            ))}
          </div>
          <h1 className="mt-4 text-3xl font-extrabold leading-[1.2] tracking-tight text-white sm:text-4xl lg:text-5xl">{post.title}</h1>
          {post.description && <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">{post.description}</p>}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <AuthorChip size="lg" />
            <div className="flex items-center gap-4 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <CalendarDays className="h-3.5 w-3.5 text-sky-400" />
                {date(post.date)}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-sky-400" />
                {t('blog.readMinutes', { n: post.readMinutes })}
              </span>
            </div>
          </div>
        </div>
        {post.image ? <BlogThumb post={post} size="lg" className="aspect-[21/9] max-h-[420px] w-full" /> : <div className={`h-1.5 ${coverClass(post.cover)}`} />}
      </header>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-10 sm:px-6 lg:px-8 xl:grid-cols-[1fr_minmax(0,48rem)_1fr]">
        <div className="hidden xl:block" />
        <article className="min-w-0">
          {post.fallback && (
            <p className="mb-6 flex items-start gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-xs leading-relaxed text-sky-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              {t('content.fallback')}
            </p>
          )}
          <div lang={post.locale}>
            <Markdown blocks={post.blocks} />
          </div>

          {/* Share */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-surface px-5 py-4">
            <p className="text-sm font-bold text-white">{t('blog.share')}</p>
            <div className="flex gap-2">
              <button
                onClick={copyLink}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-200 hover:border-sky-500/40 hover:text-white"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Link2 className="h-3.5 w-3.5" />}
                {copied ? t('md.copied') : t('blog.copyLink')}
              </button>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-200 hover:border-blue-500/50 hover:text-blue-300"
              >
                <FacebookIcon className="h-3.5 w-3.5" /> Facebook
              </a>
            </div>
          </div>

          {/* CTA */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a href={hrefFor('theory')} className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-surface p-5 transition hover:border-sky-500/40">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                <GraduationCap className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-white group-hover:text-sky-300">{t('blog.ctaTheory')}</span>
                <span className="block text-xs text-slate-400">{t('blog.ctaTheorySub')}</span>
              </span>
            </a>
            <a href={hrefFor('practice')} className="group flex items-center gap-4 rounded-2xl border border-slate-800 bg-surface p-5 transition hover:border-emerald-500/40">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                <Code2 className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-sm font-bold text-white group-hover:text-emerald-300">{t('blog.ctaPractice')}</span>
                <span className="block text-xs text-slate-400">{t('blog.ctaPracticeSub')}</span>
              </span>
            </a>
          </div>
        </article>

        <aside className="hidden xl:block">
          <div className="sticky top-24">
            <Toc headings={post.headings} />
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="border-t border-slate-800/80 bg-surface/40">
          <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
            <h2 className="text-xl font-extrabold text-white">{t('blog.related')}</h2>
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
