// Read helpers and URLs for the news (src/content/news): one story per championship, grouped by champion.
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { getChampions } from './champions';
import { getMatches } from './content';
import { pick, type Lang } from '../i18n/ui';

export type News = CollectionEntry<'news'>;
export type NewsItem = Awaited<ReturnType<typeof newsItem>>;

const base = (lang: Lang) => (lang === 'es' ? 'noticias' : 'news');
export const newsIndexUrl = (lang: Lang) => `/${lang}/${base(lang)}/`;
export const newsUrl = (lang: Lang, id: string) => `/${lang}/${base(lang)}/${id}/`;

/** Newest first. */
export async function getNews() {
  const order = (await getMatches()).map((m) => m.id);
  return (await getCollection('news')).sort((a, b) => order.indexOf(b.data.match.id) - order.indexOf(a.data.match.id));
}

export const newsAbout = async (championId: string) =>
  (await getNews()).filter((n) => n.data.champions.some((c) => c.id === championId));

export const newsOfMatch = async (matchId: string) => (await getNews()).filter((n) => n.data.match.id === matchId);

/** What cards and headlines show. */
export async function newsItem(news: News, lang: Lang) {
  const [match, photo] = await Promise.all([getEntry(news.data.match), getEntry(news.data.photo)]);
  return {
    id: news.id,
    href: newsUrl(lang, news.id),
    year: match.data.year,
    title: pick(news.data.title, lang),
    lead: pick(news.data.lead, lang),
    photo,
  };
}

/** Every champion with the stories they lead, from the current one back to Steinitz. */
export async function newsByChampion(lang: Lang) {
  const all = await getNews();
  return Promise.all((await getChampions()).reverse().map(async (champion) => ({
    champion,
    photo: await getEntry(champion.data.photo),
    items: await Promise.all(all.filter((n) => n.data.champions[0]?.id === champion.id).map((n) => newsItem(n, lang))),
  })));
}

/** "Wikipedia y Mark Weeks": the publications behind a story, without page names. */
export function sourceNames(news: News, lang: Lang) {
  const names = [...new Set(news.data.sources.map((s) => s.label.split(/:| \(| – /)[0]!.trim()))];
  return new Intl.ListFormat(lang, { type: 'conjunction' }).format(names);
}

/** getStaticPaths helper shared by the /es/noticias and /en/news page files. */
export async function newsPaths() {
  return (await getNews()).map((news) => ({ params: { id: news.id }, props: { news } }));
}
