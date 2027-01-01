#!/usr/bin/env node
// Says which brand files are in use, whether the brand is set up, and which colors are hard to read. It changes nothing.
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const luminance = (hex) => {
  const full = hex.length === 4 ? hex.replace(/[^#]/g, '$&$&') : hex;
  const [r, g, b] = [1, 3, 5].map((at) => parseInt(full.slice(at, at + 2), 16) / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrast = (one, two) => {
  const [low, high] = [luminance(one), luminance(two)].sort((a, b) => a - b);
  return (high + 0.05) / (low + 0.05);
};

export function checkBrand(style, voice) {
  const problems = [];
  const css = style.replace(/\/\*[\s\S]*?\*\//g, '');
  const value = (name) => new RegExp(`--${name}\\s*:\\s*([^;}]+)`).exec(css)?.[1].trim();
  for (const name of ['bg', 'surface', 'text', 'muted', 'accent', 'font', 'mono']) {
    if (!value(name)) problems.push(`style.css has no --${name}`);
  }
  // 4.5 is the WCAG minimum for normal text, and 3 for large text, which is where the accent is used.
  for (const [front, back, least] of [['text', 'bg', 4.5], ['text', 'surface', 4.5], ['muted', 'bg', 4.5], ['accent', 'bg', 3]]) {
    const colors = [value(front), value(back)];
    if (colors.includes(undefined)) continue;
    if (!colors.every((color) => /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(color))) problems.push(`can't check --${front} on --${back}: write both as #rrggbb`);
    else if (contrast(...colors) < least) problems.push(`--${front} on --${back} is hard to read: contrast ${contrast(...colors).toFixed(1)}, needs ${least}`);
  }
  return { ready: /^- \*\*Name:\*\*[ \t]*\S/m.test(voice), problems };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [style, voice] = ['style.css', 'voice.md'].map((name) => {
    const own = resolve('brand', name);
    return existsSync(own) ? own : resolve(import.meta.dirname, '../brand', name);
  });
  const { ready, problems } = checkBrand(readFileSync(style, 'utf8'), readFileSync(voice, 'utf8'));
  console.log(ready ? 'READY' : 'NOT SET UP: voice.md has no name');
  console.log(`Look:  ${style}\nVoice: ${voice}`);
  for (const problem of problems) console.log(`FIX ${problem}`);
}
