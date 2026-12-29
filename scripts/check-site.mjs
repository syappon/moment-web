// ビルド済みの dist を点検する。問題があれば一覧を出して失敗で終わる: npm run build && npm run check
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'node-html-parser';

const dist = path.resolve('dist');
const files = fs.readdirSync(dist, { recursive: true }).map(String);
const errors = [];
const pages = new Map();

const sitemapFiles = files.filter((f) => /^sitemap-\d+\.xml$/.test(f));
const sitemap = sitemapFiles.flatMap((f) => [...fs.readFileSync(path.join(dist, f), 'utf8').matchAll(/<loc>([^<]+)/g)].map((m) => m[1]));
if (!sitemap.length) {
  console.error('サイトマップがありません。先に npm run build を実行してください');
  process.exit(1);
}
const home = sitemap.toSorted((a, b) => a.length - b.length)[0]; // トップページのURL = 公開先
const homeUrl = new URL(home);

/** 完全なURLから dist の中のファイルを求める。公開先の外なら null */
const toFile = (url) => {
  if (url.origin !== homeUrl.origin || !url.pathname.startsWith(homeUrl.pathname)) return null;
  const rel = decodeURIComponent(url.pathname.slice(homeUrl.pathname.length));
  return rel === '' || rel.endsWith('/') ? `${rel}index.html` : rel;
};
const exists = (f) => f !== null && fs.existsSync(path.join(dist, f)) && fs.statSync(path.join(dist, f)).isFile();

for (const f of files.filter((f) => f.endsWith('.html'))) {
  // Search Console の所有権の確認ファイル。ページではないので、決まった1行だけかを見る
  if (/^google[0-9a-f]+\.html$/.test(f)) {
    if (fs.readFileSync(path.join(dist, f), 'utf8').trim() !== `google-site-verification: ${f}`) errors.push(`${f}: 所有権の確認ファイルの中身が違います`);
    continue;
  }
  const root = parse(fs.readFileSync(path.join(dist, f), 'utf8'));
  pages.set(f, { root, url: new URL(f.replace(/index\.html$/, ''), home) });
}

const titles = new Map();
const descriptions = new Map();
for (const [f, { root, url }] of pages) {
  const bad = (msg) => errors.push(`${f}: ${msg}`);
  const attr = (sel, name) => root.querySelector(sel)?.getAttribute(name)?.trim();
  const noindex = attr('meta[name="robots"]', 'content')?.includes('noindex');

  const title = root.querySelector('title')?.text.trim();
  // 転送だけのページは、行き先があるかだけを見る
  const refresh = attr('meta[http-equiv="refresh"]', 'content')?.match(/url=(.+)/i)?.[1];
  if (refresh) {
    if (!exists(toFile(new URL(refresh, url.href)))) bad(`転送先がありません: ${refresh}`);
    continue;
  }

  if (!title) bad('タイトルがありません');
  if (!attr('html', 'lang')) bad('lang がありません');

  if (noindex) {
    if (sitemap.includes(url.href)) bad('検索対象外なのにサイトマップに載っています');
  } else {
    const desc = attr('meta[name="description"]', 'content');
    if (!desc) bad('説明がありません');
    else if (desc.length < 40 || desc.length > 160) bad(`説明が ${desc.length} 文字です（40〜160文字に）`);
    if (titles.has(title)) bad(`タイトルが ${titles.get(title)} と同じです`);
    if (descriptions.has(desc)) bad(`説明が ${descriptions.get(desc)} と同じです`);
    titles.set(title, f);
    descriptions.set(desc, f);

    const canonical = attr('link[rel="canonical"]', 'href');
    if (canonical !== url.href) bad(`canonical が違います: ${canonical}（正しくは ${url.href}）`);
    if (!sitemap.includes(url.href)) bad('サイトマップに載っていません');
    const h1 = root.querySelectorAll('h1').length;
    if (h1 !== 1) bad(`h1 が ${h1} 個あります`);
    const og = attr('meta[property="og:image"]', 'content');
    if (!og || !URL.canParse(og) || !exists(toFile(new URL(og)))) bad(`共有用の画像がありません: ${og}`);
    if (!root.querySelector('script[type="application/ld+json"]')) bad('構造化データがありません');
  }

  for (const s of root.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const data = JSON.parse(s.text);
      if (data['@context'] !== 'https://schema.org') bad('構造化データの @context が違います');
      for (const node of data['@graph'] ?? [data]) {
        if (!node['@type'] || !(node.name || node['@id'])) bad(`構造化データに種類か名前がありません: ${JSON.stringify(node).slice(0, 80)}`);
        if (node['@type'] === 'MusicAlbum' && node.numTracks !== node.track?.length) bad('構造化データの曲数が合いません');
      }
    } catch (e) {
      bad(`構造化データが読めません: ${e.message}`);
    }
  }

  const inDialog = (el) => el.closest('dialog');
  for (const img of root.querySelectorAll('img')) {
    if (img.getAttribute('alt') === undefined) bad(`代替文がない画像: ${img.getAttribute('src')}`);
    if (!img.getAttribute('src') && !inDialog(img)) bad('src のない画像があります');
  }

  const refs = root.querySelectorAll('[href], [src]').map((el) => el.getAttribute('href') ?? el.getAttribute('src'));
  const srcset = root.querySelectorAll('[srcset]').flatMap((el) => el.getAttribute('srcset').split(',').map((s) => s.trim().split(/\s+/)[0]));
  for (const ref of new Set([...refs, ...srcset])) {
    if (!URL.canParse(ref, url.href)) { bad(`リンクの形が正しくありません: ${ref}`); continue; }
    const target = new URL(ref, url.href);
    if (!/^https?:$/.test(target.protocol)) continue;
    if (target.origin !== homeUrl.origin) continue; // 外部サイトは見に行かない
    const file = toFile(target);
    if (!exists(file)) bad(`リンク切れ: ${ref}`);
    else if (target.hash && pages.has(file) && !pages.get(file).root.getElementById(decodeURIComponent(target.hash.slice(1)))) bad(`飛び先がありません: ${ref}`);
  }
}
for (const u of sitemap) if (!exists(toFile(new URL(u)))) errors.push(`サイトマップのURLにページがありません: ${u}`);

if (errors.length) {
  console.error(`問題が ${errors.length} 件あります\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`問題なし（${pages.size} ページ、公開先 ${home}）`);
