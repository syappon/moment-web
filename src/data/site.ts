import m3 from '../assets/banners/m3.gif';

export const site = {
  name: 'moment',
  // 検索結果や共有カードに出る説明
  description:
    'momentは、エレクトロニカを軸に、それぞれの得意なジャンルを織り込む音楽サークル。Mejiro、Juicebeats、Roopepe、syapponが参加する「Nightscape EP」を公開中。',
  // Bio ページの上に出す、サークルの紹介
  about: '2026年秋M3より旧友4人で集まり結成。エレクトロニカを主軸に各々の得意なジャンルを織り交ぜて作品を作っている。',
  // GoogleフォームのURL。空の間は、メールのアイコンを出さない
  contactFormUrl: '',
  // 全ページの一番下に出すバナー。画像は m3net.jp で配布している公式のもの
  banners: [{ image: m3, alt: 'M3 音系・メディアミックス同人即売会', url: 'https://www.m3net.jp/' }],
};
