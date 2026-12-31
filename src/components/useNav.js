import { useCms } from '../cms/store';
import { DEFAULT_NAV } from '../data/nav';
import { coursesVisible } from '../cms/coursesFlag';

// Menu đang dùng: bản sửa trong #/admin (cms/site.nav) hoặc mặc định
export function useNav() {
  const cms = useCms();
  const nav = Array.isArray(cms.site?.nav) && cms.site.nav.length ? cms.site.nav : DEFAULT_NAV;
  const on = coursesVisible(cms.site);
  const isCourse = (i) => i.page === 'courses' || /#\/khoa-hoc(\/|$)/.test(i.href || '');
  return nav
    .filter((i) => !i.hidden && (on || !isCourse(i)))
    .map((i) => (on || !i.children ? i : { ...i, children: i.children.filter((c) => !isCourse(c)) }))
    .filter((i) => !i.children || i.children.length > 0);
}
