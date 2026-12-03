// View model for the duel: both players side by side, their score and who took the title.
import { getEntry } from 'astro:content';
import { getPhotos, type Match, type Photo } from './content';
import { half } from './format';
import { finalists } from './match-view';
import { pick, t, type Lang } from '../i18n/ui';

interface Shot { photo: Photo; focus: string; zoom?: number }

/** The curated pair of portraits for the card when there is one; otherwise the best photo of each player. */
async function portraits(match: Match): Promise<(Shot | null)[]> {
  const d = match.data;
  const chosen: NonNullable<typeof d.portraits> | null =
    d.portraits ?? (d.cover?.length === 2 ? d.cover.map(({ photo, focus }) => ({ photo, focus })) : null);
  if (chosen) {
    return Promise.all(chosen.map(async ({ photo: ref, focus, zoom }) => {
      const photo = await getEntry(ref);
      if (!photo) throw new Error(`Portrait not found: ${ref.id} (${match.id})`);
      return { photo, focus: focus ?? photo.data.focus, zoom };
    }));
  }
  const photos = await getPhotos(d.photos);
  return d.players.map(({ id }) => {
    const photo = photos.find((p) => p.data.people.length === 1 && p.data.people[0] === id) ?? photos.find((p) => p.data.people.includes(id));
    return photo ? { photo, focus: photo.data.focus } : null;
  });
}

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

export async function duel(match: Match, lang: Lang) {
  const d = match.data;
  if (d.players.length !== 2) return null;
  const shots = await portraits(match);
  const scored = finalists(d) && d.score;
  return d.players.map((player, i) => {
    const won = d.winner === player.id;
    const title = d.kind === 'match' && player.role === 'champion' ? 'match.retains' : 'match.wins';
    return {
      id: player.id,
      name: player.name,
      short: player.short,
      detail: `${t(lang, `role.${player.role}`)}, ${pick(player.country, lang)}`,
      won,
      verdict: won ? capitalize(t(lang, title)) : null,
      score: scored ? half(d.score![player.id] ?? 0) : null,
      rapid: scored && d.tiebreak ? t(lang, 'duel.rapid').replace('{n}', half(d.tiebreak[player.id] ?? 0)) : null,
      shot: shots[i] ?? null,
    };
  });
}
