import React, { useMemo, useState } from 'react';
import { Search, Newspaper, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { getAllPosts } from '../../content/blog';
import { useI18n } from '../../i18n';
import { hrefFor } from '../../router';
import { coverClass } from './covers';
import { AuthorChip } from './Author';

export default function BlogPage() {
  const { t, lang, date } = useI18n();
  const posts = getAllPosts(lang);
  const [search, setSearch] = useState('');
  const [tag, setTag] = useState(null);

  const tags = useMemo(() => Array.from(new Set(posts.flatMap((p) => p.tags))), [posts]);

  const filtered = posts.filter((p) => {
    const q = search.trim().toLowerCase();
    const matchQ = !q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
    const matchTag = !tag || p.tags.includes(tag);
    return matchQ && matchTag;
  });
  const showFeatured = !search && !tag && filtered.length > 0;
  const [featured, ...rest] = showFeatured ? filtered : [null, ...filtered];

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br from-[#0F172A] to-slate-900 p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300">
              <Newspaper className="h-3.5 w-3.5" />
              {t('blog.badge')}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{t('blog.title')}</h1>
            <p className="mt-2 text-sm text-slate-400 sm:text-base">{t('blog.sub')}</p>
          </div>
          <div className="relative w-full lg:w-80">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('blog.search')}
              className="w-full rounded-xl border border-slate-700 bg-[#0B1120] py-2.5 pl-10 pr-4 text-sm text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
            />
          </div>
        </div>

        {tags.length > 0 && (
          <div className="relative mt-6 flex flex-wrap gap-2 border-t border-slate-800 pt-5">
            <button
              onClick={() => setTag(null)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                !tag ? 'bg-sky-500 text-slate-950' : 'border border-slate-800 bg-[#0B1120] text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              {t('blog.allTags')}
            </button>
            {tags.map((tg) => (
              <button
                key={tg}
                onClick={() => setTag(tg === tag ? null : tg)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  tag === tg ? 'bg-sky-500 text-slate-950' : 'border border-slate-800 bg-[#0B1120] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                #{tg}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 && (
        <div className="mt-12 rounded-2xl border border-slate-800 bg-[#0F172A] py-16 text-center">
          <p className="text-base font-bold text-white">{t('blog.emptyTitle')}</p>
          <p className="mt-1 text-sm text-slate-400">{t('blog.emptySub')}</p>
        </div>
      )}

      {/* Featured post */}
      {featured && (
        <a
          href={hrefFor('blog', featured.slug)}
          className="group mt-8 grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-800 bg-[#0F172A] transition duration-200 hover:border-sky-500/40 lg:grid-cols-5"
        >
          <div className={`relative min-h-[180px] p-6 lg:col-span-2 ${coverClass(featured.cover)}`}>
            <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              {t('blog.latest')}
            </span>
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap gap-2">
              {featured.tags.map((tg) => (
                <span key={tg} className="rounded-lg bg-white/20 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur">
                  #{tg}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-3">
            <div>
              <h2 className="text-2xl font-extrabold leading-tight text-white group-hover:text-sky-300 sm:text-3xl">
                {featured.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{featured.description}</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
              <AuthorChip meta={`${date(featured.date)} • ${t('blog.readMinutes', { n: featured.readMinutes })}`} />
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-sky-400">
                {t('blog.read')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </div>
        </a>
      )}

      {/* Grid */}
      {rest.length > 0 && (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}

export function PostCard({ post }) {
  const { t, date } = useI18n();
  return (
    <a
      href={hrefFor('blog', post.slug)}
      className="group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-[#0F172A] transition duration-200 hover:-translate-y-1 hover:border-sky-500/40"
    >
      <div className={`relative h-32 p-5 ${coverClass(post.cover)}`}>
        <div className="flex items-center justify-between">
          {post.tags[0] && (
            <span className="rounded-lg bg-slate-950/65 px-2.5 py-1 text-xs font-bold text-white backdrop-blur">#{post.tags[0]}</span>
          )}
          {post.fallback && (
            <span className="rounded-lg bg-white/20 px-2 py-1 text-[10px] font-bold uppercase text-white backdrop-blur">{post.locale}</span>
          )}
        </div>
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <h3 className="text-base font-bold leading-snug text-white transition group-hover:text-sky-300">{post.title}</h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">{post.description}</p>
        </div>
        <div className="mt-5 flex items-center gap-4 border-t border-slate-800 pt-4 text-xs text-slate-500">
          <span>{date(post.date)}</span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5 text-sky-400" />
            {t('blog.readMinutes', { n: post.readMinutes })}
          </span>
        </div>
      </div>
    </a>
  );
}
