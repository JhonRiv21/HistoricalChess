// Checks the color pairs of src/styles/tokens.css against WCAG 2.2 in the four reading modes and both boards.
// Usage: node scripts/check-contrast.mjs
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/tokens.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
const blocks = [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)].map(([, selector, body]) => ({
  conditions: [...selector.matchAll(/\[data-(\w+)='(\w+)'\]/g)].map(([, key, value]) => [key, value]),
  tokens: Object.fromEntries([...body.matchAll(/--([\w-]+):\s*(#[0-9a-f]{6})/gi)].map(([, name, hex]) => [name, hex])),
}));

const resolve = (state) => Object.assign({}, ...blocks
  .filter((b) => b.conditions.every(([key, value]) => state[key] === value))
  .sort((a, b) => a.conditions.length - b.conditions.length)
  .map((b) => b.tokens));

const luminance = (hex) => [1, 3, 5]
  .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

const TEXT = ['ink', 'ink-2', 'ink-3', 'accent-text', 'warn', 'bad', 'worst', 'brilliant', 'great', 'best'];
const pairs = [
  ...TEXT.flatMap((fg) => ['bg', 'surface'].map((bg) => [fg, bg, 4.5])),
  ...['ink', 'ink-2'].map((fg) => [fg, 'surface-2', 4.5]),
  ['accent-ink', 'accent', 4.5], ['band-ink', 'band', 4.5], ['accent', 'band', 3],
  ['cell-white-ink', 'cell-white', 4.5], ['cell-black-ink', 'cell-black', 4.5], ['accent-ink', 'accent', 4.5],
  ['line-strong', 'bg', 3], ['line-strong', 'surface', 3],
  ['series-won', 'bg', 3], ['series-lost', 'bg', 3], ['series-won', 'surface', 3], ['series-lost', 'surface', 3],
  ['hatch-ink', 'cell-black', 3], ['sq-l', 'sq-d', 3],
];

let failures = 0;
for (const mode of ['light', 'dark']) for (const contrast of ['normal', 'high']) for (const board of ['blue', 'green']) {
  const tokens = resolve({ mode, contrast, board });
  for (const [fg, bg, min] of pairs) {
    // High contrast aims for AAA on text.
    const target = contrast === 'high' && min === 4.5 ? 7 : min;
    const value = ratio(tokens[fg], tokens[bg]);
    if (value < target) { failures++; console.log(`${mode}/${contrast}/${board}: ${fg} on ${bg} = ${value.toFixed(2)} (needs ${target})`); }
  }
}
console.log(failures ? `${failures} pairs below target` : 'All pairs pass');
process.exitCode = failures ? 1 : 0;
