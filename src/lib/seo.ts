// Search and sharing metadata: the image shown when a page is shared, and schema.org data that search
// engines and AI assistants read to know what each page is about.
import { getImage } from 'astro:assets';
import { photoAsset } from './content';
import { t, type Lang } from '../i18n/ui';

export type JsonLd = Record<string, unknown>;
export interface Crumb { name: string; path: string }

/** Photo for pages without one of their own. */
const DEFAULT_SHARE_PHOTO = 'fischer-1972.jpg';
const AUTHOR = { '@type': 'Person', name: 'Jhon Rivero' };

/** 1200×630 JPEG cut from a site photo: the size social networks and chat apps expect. */
export async function shareImage(file = DEFAULT_SHARE_PHOTO) {
  const image = await getImage({ src: photoAsset(file), width: 1200, height: 630, fit: 'cover', format: 'jpg', quality: 78 });
  return image.src;
}

const abs = (path: string, site: URL) => new URL(path, site).href;

export function websiteLd(lang: Lang, site: URL): JsonLd {
  return {
    '@type': 'WebSite',
    '@id': abs(`/${lang}/#website`, site),
    name: t(lang, 'site.name'),
    url: abs(`/${lang}/`, site),
    description: t(lang, 'site.tagline'),
    inLanguage: lang,
    author: AUTHOR,
  };
}

/** Home first, then each level down to the current page. */
export function breadcrumbLd(lang: Lang, site: URL, crumbs: Crumb[]): JsonLd {
  const all = [{ name: t(lang, 'site.name'), path: `/${lang}/` }, ...crumbs];
  return {
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.path, site) })),
  };
}

export function sportsEventLd(input: {
  name: string; description: string; path: string; site: URL; image: string;
  start?: string; end?: string; place: string; players: string[];
}): JsonLd {
  return {
    '@type': 'SportsEvent',
    name: input.name,
    description: input.description,
    url: abs(input.path, input.site),
    image: abs(input.image, input.site),
    sport: 'Chess',
    ...(input.start ? { startDate: input.start } : {}),
    ...(input.end ? { endDate: input.end } : {}),
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: input.place },
    competitor: input.players.map((name) => ({ '@type': 'Person', name })),
  };
}

export function personLd(input: {
  name: string; description: string; path: string; site: URL; image: string;
  born: string; died?: string; country: string; award: string;
}): JsonLd {
  return {
    '@type': 'Person',
    name: input.name,
    description: input.description,
    url: abs(input.path, input.site),
    image: abs(input.image, input.site),
    birthDate: input.born,
    ...(input.died ? { deathDate: input.died } : {}),
    nationality: input.country,
    award: input.award,
    knowsAbout: 'Chess',
  };
}

export function articleLd(input: { headline: string; description: string; path: string; site: URL; image: string; lang: Lang; about: string }): JsonLd {
  return {
    '@type': 'NewsArticle',
    headline: input.headline,
    description: input.description,
    url: abs(input.path, input.site),
    image: abs(input.image, input.site),
    inLanguage: input.lang,
    author: AUTHOR,
    publisher: { '@type': 'Organization', name: t(input.lang, 'site.name') },
    about: { '@type': 'SportsEvent', name: input.about },
  };
}
