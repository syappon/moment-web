export interface Artist {
  id: string;
  name: string;
  links: { label: string; url: string }[];
}

export const artists: Artist[] = [
  {
    id: 'mejiro',
    name: 'Mejiro',
    links: [
      { label: 'SoundCloud', url: 'https://soundcloud.com/mejiro' },
      { label: 'YouTube', url: 'https://www.youtube.com/@mejir0_' },
      { label: 'X', url: 'https://x.com/mejir0_' },
    ],
  },
  {
    id: 'juicebeats',
    name: 'Juicebeats',
    links: [
      { label: 'SoundCloud', url: 'https://soundcloud.com/juicebeats' },
      { label: 'YouTube', url: 'https://www.youtube.com/@Juicebeats_56' },
      { label: 'Instagram', url: 'https://www.instagram.com/juicebeats_/' },
    ],
  },
  {
    id: 'roopepe',
    name: 'Roopepe',
    links: [
      { label: 'SoundCloud', url: 'https://soundcloud.com/roopepe' },
      { label: 'YouTube（Nekoshokudo）', url: 'https://www.youtube.com/@Nekoshokudo09' },
      { label: 'X', url: 'https://x.com/roopepe09' },
    ],
  },
  {
    id: 'syappon',
    name: 'syappon',
    links: [
      { label: 'Website', url: 'https://syappon-music.com' },
      { label: 'SoundCloud', url: 'https://soundcloud.com/syappon' },
    ],
  },
];

export function artist(id: string): Artist {
  const found = artists.find((a) => a.id === id);
  if (!found) throw new Error(`artists.ts に ${id} がありません`);
  return found;
}
