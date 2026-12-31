import React, { useEffect, useState } from 'react';
import { Mail, MapPin, Send, Loader2, CheckCircle2, ChevronDown, Heart, Target, Sparkles, GraduationCap, Code2, BookOpen, Layers } from 'lucide-react';
import { useI18n } from '../../i18n';
import { hrefFor } from '../../router';
import { OWNER } from '../../data/legal';
import { THEORY_TRACKS, getTrackLessons } from '../../content/theory';
import { LANGUAGES } from '../../data/languages';
import { getCourses } from '../../data/courses';
import { useCoursesVisible } from '../../cms/coursesFlag';
import { isFirebaseConfigured, submitFeedback } from '../../firebase';
import { SocialCards } from '../Footer';

// =============================================================
//  GIỚI THIỆU & LIÊN HỆ  #/gioi-thieu
//  Câu chuyện kênh, con số thật lấy từ nội dung web, kênh mạng xã hội,
//  câu hỏi thường gặp và form liên hệ (lưu vào feedback, xem trong #/admin → Góp ý).
// =============================================================

const TXT = {
  vi: {
    eyebrow: 'Về Ông Bạn Chí Code',
    title: 'Học code như có một ông bạn ngồi cạnh',
    intro:
      'Ông Bạn Chí Code bắt đầu từ những video ngắn dạy tin học, lập trình cho học sinh. Website này gom mọi thứ về một chỗ: bài lý thuyết dễ hiểu, bài tập chấm điểm tự động và khóa học video — để bạn tự tay làm ra sản phẩm, không học vẹt.',
    slogan: 'Ông bạn Chí Code, giúp mấy ní dốt, chỉ dạy ý tốt!',
    m1: 'Dễ hiểu trước, đúng chuẩn sau',
    m1d: 'Ví dụ đời thường, ngôn ngữ của học sinh — hiểu bản chất rồi mới đi sâu.',
    m2: 'Học đi đôi với làm',
    m2d: 'Bài nào cũng có code chạy được ngay, có bài tập và dự án nhỏ.',
    m3: 'Ai cũng bắt đầu được',
    m3d: 'Phần lớn nội dung miễn phí, không cần cài đặt, chỉ cần trình duyệt.',
    stats: ['chủ đề lý thuyết', 'bài lý thuyết', 'bài luyện code', 'khóa học'],
    follow: 'Theo dõi kênh',
    followSub: 'Video ngắn mỗi ngày — mẹo tin học, lập trình, AI.',
    faqTitle: 'Câu hỏi thường gặp',
    faq: [
      ['Website có miễn phí không?', 'Toàn bộ lý thuyết, luyện code, sân chơi code và các khóa có nhãn "Miễn phí" đều miễn phí. Chỉ các khóa Pro mới cần mua.'],
      ['Bao nhiêu tuổi thì học được?', 'Scratch phù hợp từ lớp 3. Python, HTML & CSS, JavaScript phù hợp từ lớp 6. Các bài đều viết cho học sinh cấp 2 cũng hiểu được.'],
      ['Có cần cài phần mềm gì không?', 'Không. Mọi ví dụ và bài tập chạy ngay trên trình duyệt, kể cả trên điện thoại. Riêng GameMaker, Qt Designer, Git bạn cần cài để làm sản phẩm thật.'],
      ['Mua khóa học thế nào?', 'Thêm khóa vào giỏ, quét mã QR chuyển khoản với nội dung là mã đơn. Ông Bạn xác nhận xong, khóa học tự mở trong tài khoản của bạn.'],
      ['Tiến độ học có bị mất không?', 'Khi đăng nhập, tiến độ, XP, ghi chú được lưu trên máy chủ và đồng bộ mọi thiết bị.'],
      ['Tôi muốn gợi ý bài học mới?', 'Gửi qua form liên hệ bên dưới hoặc nút góp ý trên thanh menu — mọi ý kiến đều được đọc.'],
    ],
    contactTitle: 'Liên hệ',
    contactSub: 'Hợp tác, mở lớp, góp ý nội dung hay chỉ muốn chào hỏi — cứ nhắn nhé!',
    name: 'Tên của bạn',
    email: 'Email để nhận trả lời',
    message: 'Bạn muốn nhắn gì?',
    send: 'Gửi tin nhắn',
    sent: 'Đã gửi! Ông Bạn sẽ trả lời qua email sớm nhất có thể.',
    error: 'Chưa gửi được, bạn thử lại hoặc gửi email trực tiếp nhé.',
    owner: 'Chủ sở hữu',
    start: 'Bắt đầu học',
    paths: 'Xem lộ trình',
  },
  en: {
    eyebrow: 'About Ông Bạn Chí Code',
    title: 'Learn to code like a friend is sitting next to you',
    intro:
      'Ông Bạn Chí Code started as short videos teaching computing and coding to students. This site brings it all together: easy theory, auto-graded exercises and video courses — so you build real things instead of memorising.',
    slogan: 'Your coding buddy — plain lessons, good ideas!',
    m1: 'Clear first, rigorous next',
    m1d: 'Everyday examples in plain words — understand the idea, then go deeper.',
    m2: 'Learn by doing',
    m2d: 'Every lesson has runnable code, exercises and small projects.',
    m3: 'Anyone can start',
    m3d: 'Most content is free and runs in the browser — nothing to install.',
    stats: ['theory topics', 'theory lessons', 'practice exercises', 'courses'],
    follow: 'Follow the channel',
    followSub: 'Daily short videos — computing, coding and AI tips.',
    faqTitle: 'FAQ',
    faq: [
      ['Is the site free?', 'All theory, practice, the playground and courses labelled "Free" are free. Only Pro courses are paid.'],
      ['What age is it for?', 'Scratch suits age 8+. Python, HTML & CSS and JavaScript suit age 11+. Lessons are written so middle-schoolers can follow.'],
      ['Do I need to install anything?', 'No. Examples and exercises run in the browser, even on phones. GameMaker, Qt Designer and Git need installing to build real apps.'],
      ['How do I buy a course?', 'Add it to the cart and scan the bank QR with the order code as the transfer note. Once confirmed, the course unlocks in your account.'],
      ['Will I lose my progress?', 'When logged in, progress, XP and notes are stored online and synced across devices.'],
      ['Can I suggest new lessons?', 'Use the contact form below or the feedback button in the menu — every message is read.'],
    ],
    contactTitle: 'Contact',
    contactSub: 'Partnerships, classes, content ideas or just saying hi — drop a message!',
    name: 'Your name',
    email: 'Email for the reply',
    message: 'Your message',
    send: 'Send message',
    sent: 'Sent! You will get a reply by email as soon as possible.',
    error: 'Could not send — please try again or email directly.',
    owner: 'Owner',
    start: 'Start learning',
    paths: 'See learning paths',
  },
};


// Chữ thay khi phần Khóa học đang ẩn
const NO_COURSE = {
  vi: {
    intro: 'Ông Bạn Chí Code bắt đầu từ những video ngắn dạy tin học, lập trình cho học sinh. Website này gom mọi thứ về một chỗ: bài lý thuyết dễ hiểu, bài tập chấm điểm tự động và lộ trình học từng bước — để bạn tự tay làm ra sản phẩm, không học vẹt.',
    free: 'Có. Toàn bộ lý thuyết, luyện code và sân chơi code đều miễn phí.',
  },
  en: {
    intro: 'Ông Bạn Chí Code started as short videos teaching computing and coding to students. This site brings it all together: easy theory, auto-graded exercises and step-by-step paths — so you build real things instead of memorising.',
    free: 'Yes. All theory, coding practice and the playground are free.',
  },
};

export default function AboutPage({ user, params = [] }) {
  const { lang, num } = useI18n();
  const T = (k) => (TXT[lang] || TXT.vi)[k];
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', message: '' });
  const [state, setState] = useState('idle');

  // #/gioi-thieu/lien-he → cuộn tới form liên hệ
  useEffect(() => {
    if (params[0] !== 'lien-he') return undefined;
    const t = setTimeout(() => document.getElementById('lien-he')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150);
    return () => clearTimeout(t);
  }, [params[0]]); // eslint-disable-line react-hooks/exhaustive-deps

  const showCourses = useCoursesVisible();
  const HIDDEN = NO_COURSE[lang] || NO_COURSE.vi;
  const intro = showCourses ? T('intro') : HIDDEN.intro;
  // Câu 1 nói về giá, câu 4 nói về mua khóa học
  const faq = showCourses ? T('faq') : T('faq').filter((_, i) => i !== 3).map((x, i) => (i === 0 ? [x[0], HIDDEN.free] : x));
  const stats = [
    THEORY_TRACKS.length,
    THEORY_TRACKS.reduce((s, tr) => s + getTrackLessons(tr.id, lang).length, 0),
    LANGUAGES.reduce((s, l) => s + (l.exercises?.length || 0), 0),
    ...(showCourses ? [getCourses().length] : []),
  ];
  const statIcons = [Layers, GraduationCap, Code2, BookOpen];

  const send = async (e) => {
    e.preventDefault();
    if (!isFirebaseConfigured) {
      window.location.href = `mailto:${OWNER.email}?subject=${encodeURIComponent(`[Liên hệ] ${form.name}`)}&body=${encodeURIComponent(form.message)}`;
      return;
    }
    setState('sending');
    try {
      await submitFeedback({ kind: 'contact', name: form.name.trim(), email: form.email.trim(), message: form.message.trim(), page: '#/gioi-thieu', uid: user?.uid, username: user?.username });
      setState('done');
    } catch {
      setState('error');
    }
  };

  const input = 'w-full rounded-xl border border-slate-800 bg-canvas px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none';

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-800/80">
        <div className="absolute inset-0 bg-grid-pattern opacity-60" aria-hidden />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8 lg:py-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-sky-400">{T('eyebrow')}</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight text-white sm:text-5xl">{T('title')}</h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">{intro}</p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-sm font-bold text-sky-300">
              <Sparkles className="h-4 w-4" /> {T('slogan')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={hrefFor('theory')} className="rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-glow">{T('start')}</a>
              <a href={hrefFor('roadmap')} className="rounded-xl border border-slate-700 px-5 py-3 text-sm font-bold text-slate-200 hover:border-sky-500/50">{T('paths')}</a>
            </div>
          </div>
          <div className="mx-auto flex flex-col items-center text-center">
            <img src={`${import.meta.env.BASE_URL}avatar.png`} alt="Ông Bạn Chí Code" className="h-44 w-44 rounded-[2.5rem] shadow-2xl shadow-sky-500/20 ring-4 ring-sky-500/30 sm:h-56 sm:w-56" />
            <p className="mt-5 text-lg font-extrabold text-white">{OWNER.name}</p>
            <p className="flex items-center gap-1.5 text-sm text-slate-400">
              <MapPin className="h-3.5 w-3.5" /> {OWNER.address}
            </p>
          </div>
        </div>
      </section>

      {/* Con số */}
      <section className={`mx-auto grid max-w-7xl gap-4 px-4 py-12 sm:px-6 lg:px-8 ${showCourses ? 'grid-cols-2 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-3'}`}>
        {stats.map((n, i) => {
          const Icon = statIcons[i];
          return (
            <div key={i} className="rounded-2xl border border-slate-800 bg-surface p-5">
              <Icon className="h-5 w-5 text-sky-400" />
              <p className="mt-3 text-3xl font-black text-white">{num(n)}</p>
              <p className="text-sm text-slate-400">{T('stats')[i]}</p>
            </div>
          );
        })}
      </section>

      {/* Sứ mệnh */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 pb-14 sm:px-6 md:grid-cols-3 lg:px-8">
        {[
          [Heart, T('m1'), T('m1d'), 'text-rose-400 bg-rose-500/15'],
          [Code2, T('m2'), T('m2d'), 'text-emerald-300 bg-emerald-500/15'],
          [Target, T('m3'), T('m3d'), 'text-amber-400 bg-amber-500/15'],
        ].map(([Icon, title, desc, tone]) => (
          <div key={title} className="rounded-2xl border border-slate-800 bg-surface p-6">
            <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${tone}`}>
              <Icon className="h-5 w-5" />
            </span>
            <h3 className="mt-4 text-base font-extrabold text-white">{title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{desc}</p>
          </div>
        ))}
      </section>

      {/* FAQ + Liên hệ */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h2 className="text-2xl font-extrabold text-white">{T('faqTitle')}</h2>
          <div className="mt-6 space-y-2.5">
            {faq.map(([q, a], i) => (
              <div key={q} className="overflow-hidden rounded-2xl border border-slate-800 bg-surface">
                <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left text-sm font-bold text-white">
                  {q}
                  <ChevronDown className={`h-4 w-4 shrink-0 text-slate-400 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && <p className="border-t border-slate-800 px-5 py-4 text-sm leading-relaxed text-slate-300">{a}</p>}
              </div>
            ))}
          </div>
        </div>

        <div id="lien-he" className="scroll-mt-24">
          <h2 className="text-2xl font-extrabold text-white">{T('contactTitle')}</h2>
          <p className="mt-1 text-sm text-slate-400">{T('contactSub')}</p>
          <div className="mt-6 rounded-3xl border border-slate-800 bg-surface p-6">
            {state === 'done' ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-400" />
                <p className="mt-4 text-sm font-semibold text-white">{T('sent')}</p>
              </div>
            ) : (
              <form onSubmit={send} className="space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <input required maxLength={60} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={T('name')} className={input} />
                  <input required type="email" maxLength={120} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder={T('email')} className={input} />
                </div>
                <textarea required minLength={5} maxLength={2000} rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={T('message')} className={`${input} resize-y`} />
                {state === 'error' && <p className="text-xs text-rose-400">{T('error')}</p>}
                <button type="submit" disabled={state === 'sending'} className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-glow disabled:opacity-60">
                  {state === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />} {T('send')}
                </button>
              </form>
            )}
            <div className="mt-6 space-y-2 border-t border-slate-800 pt-5 text-sm text-slate-300">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{T('owner')}</p>
              <p className="font-bold text-white">{OWNER.name}</p>
              <a href={`mailto:${OWNER.email}`} className="flex items-center gap-2 hover:text-sky-300">
                <Mail className="h-4 w-4 text-sky-400" /> {OWNER.email}
              </a>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-sky-400" /> {OWNER.address}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Theo dõi kênh — luôn ở cuối trang, ngay trước footer (cùng kiểu & thứ tự với footer) */}
      <section className="border-t border-slate-800/80 bg-surface/60 py-14">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <h2 className="text-2xl font-extrabold text-white">{T('follow')}</h2>
            <p className="mt-1 text-sm text-slate-400">{T('followSub')}</p>
          </div>
          <SocialCards />
        </div>
      </section>
    </div>
  );
}
