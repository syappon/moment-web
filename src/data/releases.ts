export interface Track {
  title: string;
  artist: string; // artists.ts の id
  genres: string[];
  start: number; // XFD の中で始まる位置（秒）
}

export interface Release {
  slug: string;
  title: string;
  date: string; // YYYY-MM-DD
  event: string;
  booth: string;
  summary: string;
  description: string;
  genres: string[];
  youtubeId: string;
  soundcloudUrl: string;
  boothUrl: string; // BOOTH の商品URL。空の間は「準備中」と出す
  tracks: Track[];
}

// 新しい作品は先頭に足す（トップページには先頭の作品が出る）
export const releases: Release[] = [
  {
    slug: 'nightscape-ep',
    title: 'Nightscape EP',
    date: '2026-10-25',
    event: 'M3-2026秋',
    booth: 'G-21b',
    summary: '夜の都心をテーマにした、momentの1作目。4人による5曲を収録しています。',
    description:
      '音楽サークルmomentの1作目「Nightscape EP」。夜の都心をテーマに、プログレッシブハウス、ヒップホップ、シティポップ、ローファイ、ボタニカの5曲を収録。M3-2026秋で発表。',
    genres: ['Chillout', 'Lo-fi', 'Progressive House', 'Hip Hop', 'City Pop', 'Botanica'],
    youtubeId: 'VT9u4-TqV_4',
    soundcloudUrl: 'https://soundcloud.com/syappon/sets/nightscape',
    boothUrl: '',
    tracks: [
      { title: 'Chasing', artist: 'mejiro', genres: ['Progressive House'], start: 0 },
      { title: 'plume', artist: 'juicebeats', genres: ['Hip Hop'], start: 52 },
      { title: 'tokyoMidnight', artist: 'syappon', genres: ['City Pop'], start: 100 },
      { title: 'seaside', artist: 'juicebeats', genres: ['Hip Hop', 'Lo-fi'], start: 158 },
      { title: 'Stuck in My Frame', artist: 'roopepe', genres: ['Botanica'], start: 209 },
    ],
  },
];
