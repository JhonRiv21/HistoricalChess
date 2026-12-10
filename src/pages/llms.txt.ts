// llms.txt: a plain index of the site for AI assistants, built from the same content as the pages (https://llmstxt.org).
import type { APIRoute } from 'astro';
import { championUrl, getChampions } from '../lib/champions';
import { getMatches, matchUrl } from '../lib/content';
import { half } from '../lib/format';
import { verdict } from '../lib/match-view';

const firstSentence = (text: string) => text.match(/^.+?[.!?](\s|$)/)?.[0].trim() ?? text;

export const GET: APIRoute = async ({ site }) => {
  const url = (path: string) => new URL(path, site).href;
  const matches = await getMatches();
  const champions = await getChampions();

  const matchLines = matches.map((m) => {
    const d = m.data;
    const names = d.players.length === 2 ? d.players.map((p) => p.short).join('–') : d.players.map((p) => p.short).join(', ');
    const score = d.score ? ` (${Object.entries(d.score).map(([id, pts]) => `${d.players.find((p) => p.id === id)?.short ?? id} ${half(pts)}`).join(', ')})` : '';
    return `- [${d.year} ${names}](${url(matchUrl('en', m.id))}): ${verdict(d, 'en')}${score}. ${firstSentence(d.summary.en)} Spanish: ${url(matchUrl('es', m.id))}`;
  });
  const championLines = champions.map((c) => `- [${c.data.name}](${url(championUrl('en', c.id))}): world champion number ${c.data.order}, ${c.data.reign.en.endsWith('–') ? `since ${c.data.reign.en.slice(0, -1)}` : c.data.reign.en}. ${c.data.style.en}`);

  const body = [
    '# Historical Chess',
    '',
    `> Every World Chess Championship from 1886 to ${matches.at(-1)?.data.year}, game by game: results checked against Wikipedia, Mark Weeks and Edward Winter, freely licensed photos, and every game replayable with a precomputed Stockfish 17.1 analysis (depth 18). Bilingual: English under /en/, Spanish under /es/.`,
    '',
    'Each championship page has the score progression, the key moments and the list of games; each game page has the moves and the engine evaluation per move. Analysis data for a game is also available as JSON at /data/games/<championship>/<round>.json.',
    '',
    '## Championships',
    '',
    ...matchLines,
    '',
    '## World champions',
    '',
    ...championLines,
    '',
    '## Optional',
    '',
    `- [About the site, sources and photo licenses](${url('/en/about/')})`,
    `- [News: one story per championship](${url('/en/news/')})`,
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
