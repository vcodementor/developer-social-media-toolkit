#!/usr/bin/env node
// Says which brand files are in use, whether the brand is set up, and which colors are hard to read. It changes nothing, except with `use NAME`, which picks the brand for this folder.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Saved brands: `default` is the user's first one, and the others are in brands/NAME.
const savedFolder = (name, home) => resolve(home, '.dev-social-toolkit', name === 'default' ? 'brand' : `brands/${name}`);
export function savedBrands(home = homedir()) {
  const others = resolve(home, '.dev-social-toolkit/brands');
  return ['default', ...(existsSync(others) ? readdirSync(others).sort() : [])].filter((name) => existsSync(savedFolder(name, home)));
}

const choicesFile = (home) => resolve(home, '.dev-social-toolkit/chosen.json');
const choices = (home) => (existsSync(choicesFile(home)) ? JSON.parse(readFileSync(choicesFile(home), 'utf8')) : {});
export const chosenBrand = (cwd = process.cwd(), home = homedir()) => choices(home)[resolve(cwd)];

// `project` drops the choice, so the order without one applies again.
// shortcut: one choice for each folder, so two jobs at once in the same folder share it; add a --brand flag if that happens.
export function useBrand(name, cwd = process.cwd(), home = homedir()) {
  const names = [...savedBrands(home), 'project'];
  if (!names.includes(name)) throw new Error(`No brand named "${name}". Choose from: ${names.join(', ')}`);
  const all = choices(home);
  if (name === 'project') delete all[resolve(cwd)];
  else all[resolve(cwd)] = name;
  mkdirSync(resolve(home, '.dev-social-toolkit'), { recursive: true });
  writeFileSync(choicesFile(home), JSON.stringify(all, null, 2));
}

// The brand chosen for this folder wins, then the project's own, then the user's, then the blank starter, which has plain colors and no name.
export function brandFile(name, cwd = process.cwd(), home = homedir()) {
  const chosen = chosenBrand(cwd, home);
  return [...(chosen ? [resolve(savedFolder(chosen, home), name)] : []), resolve(cwd, 'brand', name), resolve(savedFolder('default', home), name)]
    .find((file) => existsSync(file)) ?? resolve(import.meta.dirname, '../templates/brand', name);
}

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
  const blocks = [...css.matchAll(/([^{}]*)\{([^{}]*)\}/g)];
  const has = (theme) => blocks.some(([, selector]) => selector.includes(`[data-theme="${theme}"]`));
  for (const theme of ['dark', 'light']) if (!has(theme)) problems.push(`style.css has no ${theme} look, [data-theme="${theme}"]`);
  const looks = ['dark', 'light'].filter(has);
  // An older style.css has one look without a name.
  for (const look of looks.length ? looks : ['only']) {
    // A look takes what it doesn't set from :root, as in the browser.
    const rules = blocks.filter(([, selector]) => selector.includes(':root') || selector.includes(`[data-theme="${look}"]`)).map(([, , body]) => body).join(';');
    const value = (name) => [...rules.matchAll(new RegExp(`--${name}\\s*:\\s*([^;]+)`, 'g'))].at(-1)?.[1].trim();
    for (const name of ['bg', 'surface', 'text', 'muted', 'accent', 'font', 'mono']) {
      if (!value(name)) problems.push(`${look} look: style.css has no --${name}`);
    }
    // 4.5 is the WCAG minimum for normal text, and 3 for large text, which is where the accent is used.
    for (const [front, back, least] of [['text', 'bg', 4.5], ['text', 'surface', 4.5], ['muted', 'bg', 4.5], ['accent', 'bg', 3]]) {
      const colors = [value(front), value(back)];
      if (colors.includes(undefined)) continue;
      if (!colors.every((color) => /^#(?:[\da-f]{3}|[\da-f]{6})$/i.test(color))) problems.push(`${look} look: can't check --${front} on --${back}: write both as #rrggbb`);
      else if (contrast(...colors) < least) problems.push(`${look} look: --${front} on --${back} is hard to read: contrast ${contrast(...colors).toFixed(1)}, needs ${least}`);
    }
  }
  return { ready: /^- \*\*Name:\*\*[ \t]*\S/m.test(voice), problems };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [command, name] = process.argv.slice(2);
  if (command === 'use') {
    try {
      useBrand(name);
    } catch (error) {
      console.error(error.message);
      process.exit(1);
    }
  }
  const [style, voice] = ['style.css', 'voice.md'].map((name) => brandFile(name));
  const { ready, problems } = checkBrand(readFileSync(style, 'utf8'), readFileSync(voice, 'utf8'));
  console.log(ready ? 'READY' : 'NOT SET UP: voice.md has no name');
  console.log(`Look:  ${style}\nVoice: ${voice}`);
  console.log(`Saved: ${savedBrands().join(', ') || 'none'}\nChosen here before: ${chosenBrand() ?? 'none'}`);
  for (const problem of problems) console.log(`FIX ${problem}`);
}
