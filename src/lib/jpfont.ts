// 日本語の書体。Noto Sans JP から artists.ts、releases.ts、site.ts で使っている文字だけを切り出すので、文章を変えても自動で追いつく。
// ほかの場所に日本語を出すときは、下の used に足す
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import subsetFont from 'subset-font';
import { artists } from '../data/artists';
import { releases } from '../data/releases';
import { site } from '../data/site';

const used = JSON.stringify([artists, releases, site]).match(/[\u3000-\u30ff\u3400-\u9fff\uff00-\uffef]/g) ?? [];
const text = [...new Set(used)].sort().join('');

/** 使う文字が変わると変わる印。古い書体がブラウザに残るのを防ぐ */
export const jpVersion = createHash('sha256').update(text).digest('hex').slice(0, 8);

export const jpFont = async () =>
  subsetFont(await readFile('node_modules/@expo-google-fonts/noto-sans-jp/400Regular/NotoSansJP_400Regular.ttf'), text, {
    targetFormat: 'woff2',
    preserveNameIds: [0, 13, 14], // 著作権とライセンス（OFL）の表記を残す
  });
