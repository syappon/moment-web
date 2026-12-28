import { artist, artists } from '../data/artists';
import type { Release } from '../data/releases';
import { releases } from '../data/releases';
import { site } from '../data/site';
import { absolute } from './url';

const circleId = () => absolute() + '#moment';
export const person = (id: string) => {
  const a = artist(id);
  const url = absolute(`artists/${a.id}/`);
  return { '@type': 'MusicGroup', '@id': `${url}#artist`, name: a.name, url, description: a.bio, sameAs: a.links.map((l) => l.url) };
};

export const circle = () => ({
  '@type': 'MusicGroup',
  '@id': circleId(),
  name: site.name,
  url: absolute(),
  description: site.description,
  image: absolute('og.jpg'),
  genre: [...new Set(releases.flatMap((r) => r.genres))],
  member: artists.map((a) => person(a.id)),
});

export const website = () => ({
  '@type': 'WebSite',
  '@id': absolute() + '#website',
  name: site.name,
  url: absolute(),
  inLanguage: 'ja',
  publisher: { '@id': circleId() },
});

export const album = (r: Release) => ({
  '@type': 'MusicAlbum',
  '@id': absolute(`works/${r.slug}/`) + '#album',
  name: r.title,
  url: absolute(`works/${r.slug}/`),
  description: r.description,
  image: absolute('og.jpg'),
  datePublished: r.date,
  albumReleaseType: 'https://schema.org/EPRelease',
  genre: r.genres,
  byArtist: { '@type': 'MusicGroup', '@id': circleId(), name: site.name },
  sameAs: [r.soundcloudUrl, `https://www.youtube.com/watch?v=${r.youtubeId}`],
  numTracks: r.tracks.length,
  track: r.tracks.map((t, i) => ({
    '@type': 'MusicRecording',
    position: i + 1,
    name: t.title,
    genre: t.genres,
    byArtist: { '@type': 'MusicGroup', '@id': absolute(`artists/${t.artist}/`) + '#artist', name: artist(t.artist).name },
  })),
});
