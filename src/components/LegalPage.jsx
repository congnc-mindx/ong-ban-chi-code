import React, { useEffect } from 'react';
import { FileText, ChevronRight, Info } from 'lucide-react';
import { LEGAL_DOCS, legalDoc, ownerRows, OWNER } from '../data/legal';
import { useI18n } from '../i18n';

// Ô thông tin còn trống hiện "Đang cập nhật" màu vàng để chủ website dễ nhận ra.
export function Value({ v }) {
  return v ? <>{v}</> : <span className="text-amber-400">Đang cập nhật</span>;
}

export function OwnerTable() {
  return (
    <dl className="grid grid-cols-1 gap-x-6 gap-y-3 rounded-2xl border border-slate-800 bg-[#0B1120] p-5 text-sm sm:grid-cols-[200px_1fr]">
      {ownerRows().map(([k, v]) => (
        <React.Fragment key={k}>
          <dt className="font-semibold text-slate-400">{k}</dt>
          <dd className="text-slate-100"><Value v={v} /></dd>
        </React.Fragment>
      ))}
      <dt className="font-semibold text-slate-400">Tên miền</dt>
      <dd className="text-slate-100">{OWNER.domain}</dd>
    </dl>
  );
}

function OwnerShort() {
  return (
    <p>
      Chủ sở hữu và đơn vị xử lý dữ liệu: <Value v={OWNER.name} />. Địa chỉ: <Value v={OWNER.address} />.
      Email: <Value v={OWNER.email} />. Điện thoại: <Value v={OWNER.phone} />.
    </p>
  );
}

function Block({ item }) {
  if (item === '__OWNER_TABLE__') return <OwnerTable />;
  if (item === '__OWNER_SHORT__') return <OwnerShort />;
  if (typeof item === 'string') return <p>{item}</p>;
  return (
    <ul className="list-disc space-y-1.5 pl-5 marker:text-sky-500">
      {item.list.map(li => <li key={li}>{li}</li>)}
    </ul>
  );
}

export default function LegalPage({ docId, onOpenDoc }) {
  const { t, lang } = useI18n();
  const doc = legalDoc(docId);
  useEffect(() => { document.title = `${doc.title} · ${OWNER.brand}`; }, [doc]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]">
        {/* Danh mục chính sách */}
        <nav aria-label="Chính sách" className="lg:sticky lg:top-24 lg:self-start">
          <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Chính sách & thông tin</p>
          <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {LEGAL_DOCS.map(d => (
              <li key={d.id} className="shrink-0">
                <button
                  onClick={() => onOpenDoc(d.id)}
                  aria-current={d.id === doc.id ? 'page' : undefined}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                    d.id === doc.id
                      ? 'bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  {d.short}
                  <ChevronRight className="hidden h-3.5 w-3.5 lg:block" />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Nội dung */}
        <article className="rounded-3xl border border-slate-800 bg-[#0F172A] p-6 sm:p-10">
          {lang !== 'vi' && (
            <p lang="en" className="mb-6 flex items-start gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-xs leading-relaxed text-sky-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0" />
              {t('legal.viOnly')}
            </p>
          )}
          <div lang="vi" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
              <FileText className="h-5 w-5" />
            </div>
            <h1 className="text-xl font-extrabold text-white sm:text-2xl">{doc.title}</h1>
          </div>
          <div lang="vi" className="mt-8 space-y-8 text-sm leading-relaxed text-slate-300">
            {doc.sections.map(s => (
              <section key={s.heading} className="space-y-3">
                <h2 className="text-base font-bold text-white">{s.heading}</h2>
                {s.body.map((item, i) => <Block key={i} item={item} />)}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
}
