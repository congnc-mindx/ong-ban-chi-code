import { useCms } from '../cms/store';
import { DEFAULT_NAV } from '../data/nav';

// Menu đang dùng: bản sửa trong #/admin (cms/site.nav) hoặc mặc định
export function useNav() {
  const cms = useCms();
  const nav = Array.isArray(cms.site?.nav) && cms.site.nav.length ? cms.site.nav : DEFAULT_NAV;
  return nav.filter((i) => !i.hidden);
}
