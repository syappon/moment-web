/** サイト内のパス。公開先のフォルダ（base）を頭に付ける */
export const path = (p = '') => import.meta.env.BASE_URL.replace(/\/?$/, '/') + p.replace(/^\//, '');
/** https:// から始まる完全なURL */
export const absolute = (p = '') => new URL(path(p), import.meta.env.SITE).href;

export const dots = (iso: string) => iso.replaceAll('-', '.');
