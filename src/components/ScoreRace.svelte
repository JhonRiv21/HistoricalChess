<script lang="ts">
  // Cumulative score per game for both players (classical games only). Red is the player who took the title.
  import { half } from '../lib/format';
  import { settings } from '../lib/settings.svelte';
  import { t, type Lang } from '../i18n/ui';

  interface Series { name: string; short: string; points: number[] } // cumulative, starting at 0
  interface Props {
    lang: Lang;
    a: Series;
    b: Series;
    won: 'a' | 'b';
    games: { round: number; label: string }[];
  }
  let { lang, a, b, won, games: list }: Props = $props();
  const series = $derived([[won === 'a' ? 'is-won' : 'is-lost', a], [won === 'b' ? 'is-won' : 'is-lost', b]] as const);

  const HEIGHT = 200;
  let width = $state(0);
  let hover: number | null = $state(null);

  const games = $derived(a.points.length - 1);
  const max = $derived(Math.max(1, Math.ceil(Math.max(a.points.at(-1) ?? 0, b.points.at(-1) ?? 0))));
  // Margins follow the reader's text size so the end labels never clip.
  const rem = $derived(16 * settings.scale);
  const endLabel = (player: Series) => `${player.short} ${half(player.points.at(-1) ?? 0)}`;
  const pad = $derived({ top: 18, right: Math.round(rem * (0.55 * Math.max(endLabel(a).length, endLabel(b).length) + 1)), bottom: Math.round(rem * 1.9), left: Math.round(rem * 2) });
  const innerW = $derived(Math.max(1, width - pad.left - pad.right));
  const innerH = $derived(HEIGHT - pad.top - pad.bottom);
  const x = (g: number) => pad.left + (g / Math.max(1, games)) * innerW;
  const y = (v: number) => pad.top + (1 - v / max) * innerH;
  // Level or nearly level scores: the two end labels move apart so they never overlap.
  const nudge = (player: Series) => {
    const other = player === a ? b : a;
    const gap = y(player.points.at(-1) ?? 0) - y(other.points.at(-1) ?? 0);
    if (Math.abs(gap) >= rem) return 0;
    const up = gap < 0 || (gap === 0 && player === (won === 'a' ? a : b));
    return ((rem - Math.abs(gap)) / 2) * (up ? -1 : 1);
  };
  const path = (points: number[]) => points.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join('');
  // Round tick steps: 1, 2, 5, 10… so labels land on numbers people read at a glance.
  const niceStep = (span: number, target: number) => [1, 2, 5, 10, 20, 50].find((s) => span / s <= target) ?? 100;
  const gridValues = $derived.by(() => {
    const stepY = niceStep(max, 4);
    return Array.from({ length: Math.floor(max / stepY) + 1 }, (_, i) => i * stepY);
  });
  const xTicks = $derived.by(() => {
    const stepX = niceStep(games, 6);
    const ticks = [1, ...Array.from({ length: Math.floor(games / stepX) }, (_, i) => (i + 1) * stepX)];
    return [...new Set(games - ticks.at(-1)! >= stepX / 2 ? [...ticks, games] : ticks)];
  });

  function onmove(event: PointerEvent) {
    const rect = (event.currentTarget as SVGElement).getBoundingClientRect();
    hover = Math.max(1, Math.min(games, Math.round(((event.clientX - rect.left - pad.left) / innerW) * games)));
  }
  const hovered = $derived(hover ? list.find((g) => g.round === hover) : undefined);
</script>

<div class="race">
  <div class="race-legend">
    {#each series as [cls, player] (cls)}
      <span class={`legend-item ${cls}`}><i class="legend-swatch"></i>{player.name}</span>
    {/each}
  </div>
  <div class="race-chart" bind:clientWidth={width}>
    {#if width && games > 0}
      <svg class="race-svg" {width} height={HEIGHT} viewBox={`0 0 ${width} ${HEIGHT}`} role="img"
        aria-label={`${t(lang, 'match.progress')}: ${a.short} ${half(a.points.at(-1) ?? 0)}, ${b.short} ${half(b.points.at(-1) ?? 0)}`}
        onpointermove={onmove} onpointerleave={() => (hover = null)}>
        {#each gridValues as v (v)}
          <line x1={pad.left} x2={pad.left + innerW} y1={y(v)} y2={y(v)} class="grid" />
          <text x={pad.left - 8} y={y(v) + 4} text-anchor="end" class="tick">{v}</text>
        {/each}
        {#each xTicks as g (g)}
          <text x={x(g)} y={HEIGHT - 8} text-anchor="middle" class="tick">{g}</text>
        {/each}
        {#each series as [cls, player] (cls)}
          <g class={cls}>
            <path d={path(player.points)} class="race-line" />
            <circle cx={x(games)} cy={y(player.points.at(-1) ?? 0)} r="4" class="race-end" />
            <text x={x(games) + 9} y={y(player.points.at(-1) ?? 0) + 4 + nudge(player)} class="race-label">{endLabel(player)}</text>
          </g>
        {/each}
        {#if hover}<line class="race-cursor" style="opacity:1" x1={x(hover)} x2={x(hover)} y1={pad.top} y2={pad.top + innerH} />{/if}
      </svg>
    {/if}
    {#if hover && hovered}
      <div class="chart-tip" role="status" style={`left:${Math.max(4, Math.min(width - 220, x(hover) - 110))}px;top:${pad.top + 8}px`}>
        <strong>{hovered.label}</strong>
        <span>{a.short} {half(a.points[hover] ?? 0)}, {b.short} {half(b.points[hover] ?? 0)}</span>
      </div>
    {/if}
  </div>
</div>
