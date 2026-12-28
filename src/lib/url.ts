/** サイト内のパス。公開先のフォルダ（base）を頭に付ける */
export const path = (p = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + p.replace(/^\//, '');
/** https:// から始まる完全なURL */
export const absolute = (p = '') => new URL(path(p), import.meta.env.SITE).href;

export const clock = (sec: number) => `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
export const dateJa = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${y}年${m}月${d}日`;
};
