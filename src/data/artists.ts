import type { IconName } from '../lib/icons';

export interface Artist {
  id: string;
  name: string;
  /** 紹介文。公開プロフィールなどで確かめた事実だけを書く（出典はコメントに残す） */
  bio: string;
  /** トップページに出す、短い紹介。改行してよい所で区切る */
  short: string[];
  /** 個人ページの上に出す写真（photos.ts の id） */
  photo: string;
  /** YouTube のチャンネルID（UC から始まる）。個人ページのプレイヤーに使う */
  channel?: string;
  /** チャンネルのトップに固定している動画の ID。無ければ最新の動画が出る */
  video?: string;
  /** 個人ページの名前と曲名を、ターミナル風の書体にする */
  mono?: boolean;
  links: { icon: IconName; label: string; url: string }[];
}

export const artists: Artist[] = [
  {
    id: 'mejiro',
    name: 'Mejiro',
    // 出典: omoidelabel.bandcamp.com/album/sphere、indiegrab.jp/news/72940
    bio: 'プログレッシブハウスやコンプレクストロを手がける。TEMPLIME「Sphere」（OMOIDE LABEL）にリミックスで参加。',
    short: ['プログレッシブハウス、', 'コンプレクストロ。'],
    photo: 'orange',
    channel: 'UCvT_nCd2wug9-Vts21h5TCQ',
    links: [
      { icon: 'soundcloud', label: 'SoundCloud', url: 'https://soundcloud.com/mejiro' },
      { icon: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@mejir0_' },
      { icon: 'x', label: 'X', url: 'https://x.com/mejir0_' },
    ],
  },
  {
    id: 'juicebeats',
    name: 'Juicebeats',
    // 出典: soundcloud.com/juicebeats_56
    bio: 'ヒップホップのトラックメイカー。ローファイやエモーショナルなビートを作る。momentでは写真も担当。',
    short: ['ヒップホップの', 'トラックメイカー。', '写真も担当。'],
    photo: 'taxi',
    channel: 'UCviGZpl2fWJK-AG7DRfvW9w',
    links: [
      { icon: 'soundcloud', label: 'SoundCloud', url: 'https://soundcloud.com/juicebeats_56' },
      { icon: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@Juicebeats_56' },
      { icon: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/juicebeats_/' },
    ],
  },
  {
    id: 'roopepe',
    name: 'Roopepe',
    // 出典: roopepe09.booth.pm、towanouta.com/nekoshokudo
    bio: 'サークル「ねこしょくどう」を主宰し、バンドサウンドの東方アレンジを発表。アルバムに「アトリエにて」「猫に誘われて」など。',
    short: ['「ねこしょくどう」主宰。', 'バンドサウンドの', '東方アレンジ。'],
    photo: 'viaduct',
    channel: 'UCzdsVlA0KWYV-OOmne_LNHQ',
    video: '8cJ5LfLC-rM', // 【東方Vocal】遠い星を望む
    links: [
      { icon: 'soundcloud', label: 'SoundCloud', url: 'https://soundcloud.com/roopepe' },
      { icon: 'youtube', label: 'YouTube（Nekoshokudo）', url: 'https://www.youtube.com/@Nekoshokudo09' },
      { icon: 'x', label: 'X', url: 'https://x.com/roopepe09' },
      { icon: 'cart', label: 'BOOTH', url: 'https://roopepe09.booth.pm/' },
    ],
  },
  {
    id: 'syappon',
    name: 'syappon',
    // 出典: note.com/syappon、audiostock.jp/artists/48805
    bio: 'フリーBGM作家、個人ゲーム開発者。エレクトロニカ、8ビット、オーケストラなどを幅広く手がけ、Audiostockで200曲以上を販売中。',
    short: ['フリーBGM作家、', '個人ゲーム開発者。'],
    photo: 'scramble',
    channel: 'UC2Hyl9bnGjpehW9VHOPjPgA',
    video: 'VT9u4-TqV_4', // Nightscape EP の XFD
    mono: true,
    links: [
      { icon: 'syappon', label: 'Website', url: 'https://syappon-music.com' },
      { icon: 'soundcloud', label: 'SoundCloud', url: 'https://soundcloud.com/syappon' },
      { icon: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@syappon' },
      { icon: 'cart', label: 'Audiostock', url: 'https://audiostock.jp/artists/48805' },
    ],
  },
];

export function artist(id: string): Artist {
  const found = artists.find((a) => a.id === id);
  if (!found) throw new Error(`artists.ts に ${id} がありません`);
  return found;
}
