import raw from '../data/netflix-serials.json';

export interface Serial {
  slug: string;
  sakhtvUrl: string;
  name: string;
  ename: string;
  year: number | null;
  kpId: string | null;
  kpRating: number | null;
  imdbId: string | null;
  imdbRating: number | null;
  poster: string | null;
  backdrop: string | null;
  about: string;
}

const data = raw as { count: number; serials: Serial[] };

export const serials: Serial[] = data.serials;

export function getSerial(slug: string): Serial | undefined {
  return serials.find((s) => s.slug === slug);
}

/** Зеркала Кинопоиска — ссылки вида <base><kpId>/ (по шаблону prmt/links.md). */
export const KINOPOISK_MIRRORS: Array<[string, string]> = [
  ['Kinopoisk', 'https://kinopoisk.ru/series/'],
  ['Kinopoisk Gold', 'https://kinopoisk.gold/series/'],
  ['Kinopoisk Film', 'https://kinopoisk.film/series/'],
  ['Kinopoisk GG', 'https://kinopoisk.gg/series/'],
  ['Kinopoisk CX', 'https://kinopoisk.cx/series/'],
  ['Kinopoisk K', 'https://kinopoiskkK.ru/series/'],
  ['Kinopoisk VIP', 'https://kinopoisk.vip/series/'],
  ['Kinopoisk CFD', 'https://kinopoisk.cfd/series/'],
];

export function mirrorUrl(base: string, kpId: string): string {
  return `${base}${kpId}/`;
}

export function pageUrl(slug: string): string {
  return `/serial/${slug}/`;
}

export function truncate(s: string, max = 160): string {
  if (s.length <= max) return s;
  return `${s.slice(0, max - 1).replace(/[\s,.;:!?]+$/, '')}…`;
}
