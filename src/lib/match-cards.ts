// View model for match cards: the cover (a photo of the match, or both players side by side at that age),
// the pairing and how it ended.
import { getEntry } from 'astro:content';
import { finalists, verdict } from './match-view';
import { half } from './format';
import { matchUrl, type Match } from './content';
import { responsive } from './images';
import { pick, t, type Lang } from '../i18n/ui';

export async function matchCard(match: Match, lang: Lang) {
  const m = match.data;
  const pair = finalists(m);
  const cover = await Promise.all((m.cover ?? []).map(async ({ photo: ref, focus, zoom }) => {
    const photo = await getEntry(ref);
    if (!photo) throw new Error(`Cover photo not found: ${ref.id} (${match.id})`);
    // Half-width portraits need fewer pixels than a full-width match photo.
    const image = await responsive(photo.data.file, (m.cover?.length ?? 1) > 1 ? [240, 420] : [420, 720]);
    return { ...image, focus: focus ?? photo.data.focus, zoom, alt: pick(photo.data.alt, lang) };
  }));
  const winner = m.players.find((p) => p.id === m.winner);
  const loser = pair && winner ? (pair.a.id === winner.id ? pair.b : pair.a) : null;
  const line = (table: Record<string, number> | undefined) =>
    winner && loser && table ? `${half(table[winner.id] ?? 0)}–${half(table[loser.id] ?? 0)}` : '';
  const rapid = line(m.tiebreak);
  const score = [line(m.score), rapid && t(lang, 'card.tiebreak').replace('{score}', rapid)].filter(Boolean).join(' ');
  return {
    id: match.id,
    href: matchUrl(lang, match.id),
    year: m.year,
    // Two-player entries (matches, the 1975 forfeit, the 1998 knockout final) show the pairing; tournaments the venue.
    title: pair ? `${pair.a.short} – ${pair.b.short}` : m.players.length === 2 ? m.players.map((p) => p.short).join(' – ') : pick(m.site, lang),
    // Shown in place of a picture when no photo from those years exists.
    names: m.players.slice(0, 2).map((p) => p.short),
    result: [verdict(m, lang), score].filter(Boolean).join(' '),
    cover,
  };
}
