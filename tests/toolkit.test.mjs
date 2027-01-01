import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { checkBrand, contrast } from '../scripts/brand.mjs';
import { checkText, countChars, findPlatform } from '../scripts/check.mjs';
import { createFolder } from '../scripts/folder.mjs';
import { scoreText } from '../scripts/score.mjs';
import { sources } from '../scripts/trends.mjs';

const root = join(import.meta.dirname, '..');
const out = mkdtempSync(join(tmpdir(), 'devsocial-'));
after(() => rmSync(out, { recursive: true }));
const run = (script, ...args) => spawnSync('node', [join(root, 'scripts', script), ...args], { encoding: 'utf8' });

test('finds a platform by key, name or alias', () => {
  assert.equal(findPlatform('Twitter').name, 'X');
  assert.equal(findPlatform('dev.to').name, 'DEV');
  assert.equal(findPlatform('nowhere'), undefined);
});

test('counts the way X does', () => {
  assert.equal(countChars(`a https://example.com/${'x'.repeat(200)}`, 'x'), 25);
  assert.equal(countChars('😀', 'x'), 2);
});

test('reports text over its limits', () => {
  assert.deepEqual(checkText('a'.repeat(280), { maxChars: 280 }), []);
  assert.match(checkText('a'.repeat(281), { maxChars: 280 })[0], /1 over/);
  assert.match(checkText('#one #two', { maxHashtags: 1 })[0], /2 hashtags/);
  assert.deepEqual(checkText('C# fixes issue #42', { maxHashtags: 0 }), []);
  assert.match(checkText('---\ntags: a, b, c\n---\nHi', { maxTags: 2 })[0], /3 tags/);
  assert.match(checkText('No front matter', { maxTags: 2 })[0], /no "tags/);
});

test('scores AI-sounding writing, and leaves plain writing and code alone', () => {
  const ai = scoreText("In today's fast-paced world, caching is a game-changer.\n\nIt’s not just fast, it’s seamless.\n\nThe result? Let's dive in.");
  assert.ok(ai.score >= 50, `scored ${ai.score}`);
  assert.deepEqual([...new Set(ai.found.map(({ line }) => line))], [1, 3, 5]);
  const plain = scoreText('Our orders query took 4 seconds. I ran EXPLAIN and saw a full scan, so I added an index on customer_id. Now it takes 12 ms, but writes are a little slower.');
  assert.equal(plain.score, 0);
  assert.equal(scoreText('---\ntitle: Delve\n---\n```js\ndelve();\n```\n> a game-changer\n\nUse `leverage` here.').score, 0);
  assert.equal(scoreText('').words, 0);
});

test('renders slides and a PDF that pass the check', () => {
  const slides = join(out, 'slides');
  const made = run('render.mjs', 'image', join(root, 'templates/image.html'), slides, '--size', '1080x1350', '--pdf', join(out, 'c.pdf'));
  assert.equal(made.status, 0, made.stderr);
  const files = readdirSync(slides).map((name) => join(slides, name));
  assert.equal(files.length, 2);
  assert.equal(run('check.mjs', 'instagram', 'carousel', ...files).status, 0);
  assert.equal(run('check.mjs', 'instagram', 'story', ...files).status, 1);
});

test('renders a video that passes the check', () => {
  const video = join(out, 'reel.mp4');
  const made = run('render.mjs', 'video', join(root, 'templates/video.html'), video, '--size', '1080x1920', '--seconds', '1', '--fps', '10');
  assert.equal(made.status, 0, made.stderr);
  const checked = run('check.mjs', 'instagram', 'reel', video);
  assert.equal(checked.status, 0, checked.stdout + checked.stderr);
});

test('renders three.js, with the brand colors', () => {
  const folder = join(out, '3d');
  const made = run('render.mjs', 'image', join(root, 'templates/3d.html'), folder, '--size', '320x320');
  assert.equal(made.status, 0, made.stderr);
  const pixels = spawnSync('ffmpeg', ['-v', 'error', '-i', join(folder, '01.png'), '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-']).stdout;
  let accent = 0;
  for (let i = 0; i < pixels.length; i += 3) if (pixels[i] > 150 && pixels[i + 1] > 80 && pixels[i + 2] < 60) accent++;
  assert.ok(accent > 50, `only ${accent} pixels have the accent color`);
});

test('every tool says what it is for and how to get it', () => {
  for (const [name, tool] of Object.entries(JSON.parse(readFileSync(join(root, 'tools.json'), 'utf8')))) {
    assert.ok(tool.for && (tool.install || tool.manual), name);
    assert.ok(tool.required || tool.without, `${name} doesn't say what happens without it`);
  }
});

test('gives every piece of content its own folder', () => {
  const day = new Date(2027, 0, 1);
  const first = createFolder(out, 'JWT: in 30 seconds!', ['instagram', 'images', '3d'], day);
  assert.equal(first, join(out, 'output', '2027-01-01-jwt-in-30-seconds'));
  for (const part of ['source', 'instagram', 'assets/images', 'assets/3d']) assert.ok(existsSync(join(first, part)), part);
  assert.ok(!existsSync(join(first, 'assets/music')));
  assert.equal(createFolder(out, 'JWT in 30 seconds', [], day), `${first}-2`);
  assert.equal(createFolder(out, '../../etc', ['../x'], day), join(out, 'output', '2027-01-01-etc'));
  assert.match(createFolder(out, 'हिन्दी रील', [], day), /2027-01-01-हिन्दी-रील$/);
  assert.throws(() => createFolder(out, '!!!', [], day));
});

test('knows when the brand is set up, and finds colors that are hard to read', () => {
  const style = readFileSync(join(root, 'brand/style.css'), 'utf8');
  assert.ok(Math.abs(contrast('#000', '#ffffff') - 21) < 0.01);
  assert.deepEqual(checkBrand(style, '- **Name:**\n- **Handle:** @me'), { ready: false, problems: [] });
  assert.equal(checkBrand(style, '- **Name:** Asha').ready, true);
  assert.match(checkBrand(style.replace('#f5f2ea', '#333333'), '').problems[0], /--text on --bg is hard to read/);
  assert.match(checkBrand(style.replace('--accent', '--other'), '').problems[0], /no --accent/);
});

test('every skill that makes content checks the brand first', () => {
  for (const name of ['write-post', 'write-blog', 'write-script', 'make-image', 'make-video', 'make-3d']) {
    assert.ok(readFileSync(join(root, 'skills', name, 'SKILL.md'), 'utf8').includes('/scripts/brand.mjs'), name);
  }
});

test('every skill that saves files follows folders.md', () => {
  for (const name of readdirSync(join(root, 'skills')).filter((skill) => /^(write|make)-/.test(skill) && skill !== 'make-brand')) {
    assert.ok(readFileSync(join(root, 'skills', name, 'SKILL.md'), 'utf8').includes('/folders.md'), name);
  }
});

test('setup lists every command, skill and tool', () => {
  const setup = readFileSync(join(root, 'commands/setup.md'), 'utf8');
  const tools = JSON.parse(readFileSync(join(root, 'tools.json'), 'utf8'));
  const names = [
    ...readdirSync(join(root, 'commands')).map((file) => file.replace('.md', '')),
    ...readdirSync(join(root, 'skills')).filter((name) => !name.startsWith('.')),
    ...Object.entries(tools).flatMap(([name, { skills = [] }]) => [name, ...skills]),
  ];
  for (const name of names) assert.ok(setup.includes(`\`${name}\``), `setup.md doesn't list ${name}`);
});

test('exposes every workflow as a Copilot skill linked to its shared instructions', () => {
  const sharedInstructions = {
    'check-writing': 'skills/check-writing/SKILL.md',
    'create-auto': 'commands/auto.md',
    'create-content': 'commands/create.md',
    'find-trends': 'skills/find-trends/SKILL.md',
    'make-3d': 'skills/make-3d/SKILL.md',
    'make-brand': 'skills/make-brand/SKILL.md',
    'make-image': 'skills/make-image/SKILL.md',
    'make-video': 'skills/make-video/SKILL.md',
    'make-voice': 'skills/make-voice/SKILL.md',
    'show-tools': 'commands/setup.md',
    'write-blog': 'skills/write-blog/SKILL.md',
    'write-post': 'skills/write-post/SKILL.md',
    'write-script': 'skills/write-script/SKILL.md',
  };

  for (const [name, source] of Object.entries(sharedInstructions)) {
    const skill = readFileSync(join(root, '.github', 'skills', name, 'SKILL.md'), 'utf8');
    assert.match(skill, new RegExp(`^name: ${name}$`, 'm'));
    assert.ok(skill.includes(source), `${name} doesn't link to ${source}`);
  }

  assert.ok(readFileSync(join(root, '.github', 'copilot-instructions.md'), 'utf8').includes('repository root'));
});

test('builds trend searches that are safe for any topic', () => {
  const urls = Object.values(sources('C++ & Rust', 7, new Date('2027-01-08T00:00:00Z'))).map(({ url }) => new URL(url));
  assert.equal(urls[0].searchParams.get('query'), 'C++ & Rust');
  assert.equal(urls[1].searchParams.get('tag'), 'crust');
  assert.equal(urls[2].searchParams.get('q'), 'C++ & Rust created:>2027-01-01');
});
