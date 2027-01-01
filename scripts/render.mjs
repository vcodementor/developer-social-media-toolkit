#!/usr/bin/env node
// Renders an HTML page to PNG slides, a PDF carousel, or an MP4, using the installed Google Chrome.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { mkdir } from 'node:fs/promises';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { brandFile } from './brand.mjs';

const USAGE = `Usage:
  render.mjs image IN.html OUT_FOLDER --size 1080x1350 [--pdf OUT.pdf]
  render.mjs video IN.html OUT.mp4 --size 1080x1920 --seconds 20 [--fps 30] [--audio voice.m4a]
Add --theme dark or --theme light to choose the brand's look. Without it, the brand's default is used.
Add --local-files when the page itself loads files from disk, such as a 3D model.`;

function fail(message) {
  console.error(message);
  process.exit(1);
}

let args;
try {
  args = parseArgs({
    allowPositionals: true,
    options: {
      size: { type: 'string' },
      pdf: { type: 'string' },
      seconds: { type: 'string' },
      fps: { type: 'string', default: '30' },
      audio: { type: 'string' },
      theme: { type: 'string' },
      'local-files': { type: 'boolean', default: false },
    },
  });
} catch (error) {
  fail(`${error.message}\n${USAGE}`);
}
const { values, positionals: [mode, input, output] } = args;
const [width, height] = (/^(\d+)x(\d+)$/.exec(values.size ?? '') ?? []).slice(1).map(Number);
const seconds = Number(values.seconds);
const fps = Number(values.fps);
if (!['image', 'video'].includes(mode) || !input || !output || !width || !height) fail(USAGE);
if (values.theme && !['dark', 'light'].includes(values.theme)) fail(USAGE);
if (mode === 'video' && !(seconds > 0 && fps > 0)) fail(USAGE);
if (mode === 'video' && (width % 2 || height % 2)) fail('A video needs an even width and height.');

const brandStyle = brandFile('style.css');
const brandCss = readFileSync(brandStyle, 'utf8');
if (values.theme && !brandCss.includes(`[data-theme="${values.theme}"]`)) fail(`${brandStyle} has no ${values.theme} look. Add it with make-brand.`);

const { chromium } = await import('playwright-core').catch(() =>
  fail(`playwright-core is missing. Run: npm install --prefix "${resolve(import.meta.dirname, '..')}"`));
const browser = await chromium.launch({
  channel: 'chrome',
  args: values['local-files'] ? ['--allow-file-access-from-files'] : [],
}).catch((error) =>
  fail(`Could not start Google Chrome. Is it installed?\n${error.message}`));

try {
  const page = await browser.newPage({ viewport: { width, height } });
  page.on('pageerror', (error) => { throw error; });
  // The brand styles go first, so the page's own scripts can read them and its styles can override them.
  await page.addInitScript(({ css, theme }) => {
    new MutationObserver((_, observer) => {
      if (!document.head) return;
      observer.disconnect();
      if (theme) document.documentElement.dataset.theme = theme;
      const style = document.createElement('style');
      style.textContent = css;
      document.head.prepend(style);
    }).observe(document, { childList: true, subtree: true });
  }, { css: brandCss, theme: values.theme });
  // Chrome blocks modules from disk, so libraries are answered from node_modules under a made-up address.
  for (const [name, folder] of [['three', 'three'], ['gsap', 'gsap/dist']]) {
    await page.route(`https://toolkit.local/${name}/**`, (route) => route.fulfill({
      path: join(import.meta.dirname, '../node_modules', folder, new URL(route.request().url()).pathname.replace(`/${name}/`, '')),
      contentType: 'text/javascript',
      headers: { 'access-control-allow-origin': '*' },
    }));
  }
  await page.goto(pathToFileURL(resolve(input)).href, { waitUntil: 'load' });
  await page.evaluate(() => Promise.all([document.fonts.ready, window.ready]).then(() => {}));
  await (mode === 'image' ? renderImages(page) : renderVideo(page));
} finally {
  await browser.close();
}

async function renderImages(page) {
  const slides = await page.locator('.slide').all();
  if (!slides.length) throw new Error('The page has no element with class "slide".');
  await mkdir(output, { recursive: true });
  for (const [index, slide] of slides.entries()) {
    const overflow = await slide.evaluate((el) => el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1);
    if (overflow) console.warn(`Warning: the content of slide ${index + 1} doesn't fit and is cut off.`);
    const file = join(output, `${String(index + 1).padStart(2, '0')}.png`);
    await slide.screenshot({ path: file });
    console.log(file);
  }
  if (values.pdf) {
    await mkdir(dirname(resolve(values.pdf)), { recursive: true });
    await page.emulateMedia({ media: 'screen' });
    await page.pdf({ path: values.pdf, width: `${width}px`, height: `${height}px`, printBackground: true });
    console.log(values.pdf);
  }
}

async function renderVideo(page) {
  await mkdir(dirname(resolve(output)), { recursive: true });
  // Some platforms reject a video with no audio track, so a silent one is added.
  const audio = values.audio
    ? ['-i', values.audio, '-af', 'apad']
    : ['-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo'];
  const ffmpeg = spawn('ffmpeg', [
    '-y', '-loglevel', 'error',
    '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-',
    ...audio,
    '-map', '0:v', '-map', '1:a', '-t', String(seconds),
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-c:v', 'libx264', '-crf', '18', '-preset', 'medium',
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', output,
  ], { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((ok, no) => {
    ffmpeg.on('error', (error) => no(new Error(`Could not run ffmpeg: ${error.message}`)));
    ffmpeg.on('close', (code) => (code ? no(new Error(`ffmpeg stopped with code ${code}`)) : ok()));
  });
  done.catch(() => {}); // reported by the await or race below
  ffmpeg.stdin.on('error', () => {}); // a closed pipe means ffmpeg stopped, which `done` reports

  await page.evaluate(() => {
    window.__animations = document.getAnimations();
    window.__animations.forEach((animation) => animation.pause());
  });
  const frames = Math.round(seconds * fps);
  for (let frame = 0; frame < frames; frame++) {
    await page.evaluate((ms) => {
      window.__animations.forEach((animation) => { animation.currentTime = ms; });
      window.renderAt?.(ms);
    }, (frame * 1000) / fps);
    const image = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ffmpeg.stdin.write(image)) await Promise.race([once(ffmpeg.stdin, 'drain'), done]);
  }
  ffmpeg.stdin.end();
  await done;
  console.log(output);
}
