import type { IconName } from '../lib/icons';

export interface Artist {
  id: string;
  name: string;
  links: { icon: IconName; label: string; url: string }[];
}

export const artists: Artist[] = [
  {
    id: 'mejiro',
    name: 'Mejiro',
    links: [
      { icon: 'soundcloud', label: 'SoundCloud', url: 'https://soundcloud.com/mejiro' },
      { icon: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@mejir0_' },
      { icon: 'x', label: 'X', url: 'https://x.com/mejir0_' },
    ],
  },
  {
    id: 'juicebeats',
    name: 'Juicebeats',
    links: [
      { icon: 'soundcloud', label: 'SoundCloud', url: 'https://soundcloud.com/juicebeats' },
      { icon: 'youtube', label: 'YouTube', url: 'https://www.youtube.com/@Juicebeats_56' },
      { icon: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/juicebeats_/' },
    ],
  },
  {
    id: 'roopepe',
    name: 'Roopepe',
    links: [
      { icon: 'soundcloud', label: 'SoundCloud', url: 'https://soundcloud.com/roopepe' },
      { icon: 'youtube', label: 'YouTube（Nekoshokudo）', url: 'https://www.youtube.com/@Nekoshokudo09' },
      { icon: 'x', label: 'X', url: 'https://x.com/roopepe09' },
    ],
  },
  {
    id: 'syappon',
    name: 'syappon',
    links: [
      { icon: 'syappon', label: 'Website', url: 'https://syappon-music.com' },
      { icon: 'soundcloud', label: 'SoundCloud', url: 'https://soundcloud.com/syappon' },
    ],
  },
];

export function artist(id: string): Artist {
  const found = artists.find((a) => a.id === id);
  if (!found) throw new Error(`artists.ts に ${id} がありません`);
  return found;
}
