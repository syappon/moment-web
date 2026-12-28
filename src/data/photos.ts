import type { ImageMetadata } from 'astro';
import atrium from '../assets/photos/atrium.jpg';
import escalator from '../assets/photos/escalator.jpg';
import meijiDori from '../assets/photos/meiji-dori.jpg';
import orange from '../assets/photos/orange.jpg';
import scramble from '../assets/photos/scramble.jpg';
import shibuyaEast from '../assets/photos/shibuya-east.jpg';
import taxi from '../assets/photos/taxi.jpg';
import tokyoStation from '../assets/photos/tokyo-station.jpg';
import towerRecords from '../assets/photos/tower-records.jpg';
import viaduct from '../assets/photos/viaduct.jpg';
import zigzag from '../assets/photos/zigzag.jpg';

export interface Photo {
  id: string;
  src: ImageMetadata;
  alt: string;
}

export const photoCredit = 'Juicebeats';

export interface Album {
  release: string; // releases.ts の slug
  description: string; // 検索結果に出る説明
  photos: Photo[];
}

// 新しい作品は先頭に足す。写真ページの上に作品名のタブが並び、押すとその作品の写真に替わる
// 写真の1枚目は縦長にする。横長だと、スマホで上下に空きが出る。トップページには横長の写真だけが、この順で出る
export const albums: Album[] = [
  {
    release: 'nightscape-ep',
    description:
      '渋谷や東京駅など、夜の都心を撮影した11枚。音楽サークルmomentの1作目「Nightscape EP」と同じ夜を写した写真集です。撮影はJuicebeats。',
    photos: [
      { id: 'meiji-dori', src: meijiDori, alt: 'ビルの谷間を車のライトが流れる、夜の渋谷の大通り' },
      { id: 'scramble', src: scramble, alt: '高い場所から見下ろした夜の渋谷スクランブル交差点と、ビルの大型ビジョン' },
      { id: 'tower-records', src: towerRecords, alt: '暗い街並みに浮かぶタワーレコードの黄色い看板' },
      { id: 'zigzag', src: zigzag, alt: 'ビルの窓の奥で、階段のように折れ曲がって光る緑色の照明' },
      { id: 'orange', src: orange, alt: '下から見上げた、橙色に光るエスカレーターの底面と円を描く照明' },
      { id: 'escalator', src: escalator, alt: 'ガラスの向こうを斜めに横切る、手すりの光る黄色いエスカレーター' },
      { id: 'atrium', src: atrium, alt: '鏡張りの天井に映り込むエスカレーターと柱の灯り' },
      { id: 'shibuya-east', src: shibuyaEast, alt: '白く光る街頭ビジョンに照らされた、夜の渋谷駅前の交差点' },
      { id: 'tokyo-station', src: tokyoStation, alt: '雨に濡れた広場に灯りが映る、夜の東京駅前' },
      { id: 'taxi', src: taxi, alt: '夜の交差点を曲がるタクシーと、粒のような灯りをまとった歩道橋' },
      { id: 'viaduct', src: viaduct, alt: '蛍光灯に照らされた、高架の鉄骨が奥まで続く夜の風景' },
    ],
  },
];

export const photos = albums.flatMap((a) => a.photos);
