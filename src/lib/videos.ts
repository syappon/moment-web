// YouTube の新着。ビルドのたびに公式の RSS から取り、毎日の自動公開で新しくなる
import { artists } from '../data/artists';
import { absolute } from './url';

export interface Video { id: string; title: string; date: string; thumb: string }
export type Videos = Record<string, Video[]>;

const COUNT = 3;
const get = async (url: string, method = 'GET') => {
  const res = await fetch(url, { method, signal: AbortSignal.timeout(10_000) });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res;
};
const decode = (s: string) =>
  s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&apos;', "'").replaceAll('&amp;', '&');

/** 大きい画像は無い動画もあるので、あるときだけ使う */
const thumb = async (id: string) => {
  const large = `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;
  return get(large, 'HEAD').then(() => large, () => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`);
};

async function feed(channel: string): Promise<Video[]> {
  const xml = await (await get(`https://www.youtube.com/feeds/videos.xml?channel_id=${channel}`)).text();
  const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)].map(([, e]) => {
    const pick = (re: RegExp) => e.match(re)?.[1] ?? '';
    return { id: pick(/<yt:videoId>([\w-]+)</), title: decode(pick(/<title>([^<]*)</)), date: pick(/<published>(\d{4}-\d\d-\d\d)/), short: e.includes('/shorts/') };
  });
  const latest = entries.filter((v) => v.id && !v.short).slice(0, COUNT);
  return Promise.all(latest.map(async ({ id, title, date }) => ({ id, title, date, thumb: await thumb(id) })));
}

async function load(): Promise<Videos> {
  // 取れなかった人の分は、公開中のサイトにある前回の一覧を使う
  let last: Promise<Videos> | undefined;
  const previous = () => (last ??= get(absolute('videos.json')).then((r) => r.json()).catch(() => ({})));
  const list = await Promise.all(
    artists.map(async (a): Promise<[string, Video[]]> => {
      if (!a.channel) return [a.id, []];
      try {
        return [a.id, await feed(a.channel)];
      } catch (e) {
        console.warn(`[videos] ${a.name} の新着を取れませんでした。前回の一覧を使います: ${(e as Error).message}`);
        return [a.id, (await previous())[a.id] ?? []];
      }
    }),
  );
  console.log(`[videos] ${list.map(([id, v]) => `${id} ${v.length}`).join(' / ')}`);
  return Object.fromEntries(list);
}

let cache: Promise<Videos> | undefined;
export const videos = () => (cache ??= load());
