import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { checkText, countChars, findPlatform } from '../scripts/check.mjs';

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
