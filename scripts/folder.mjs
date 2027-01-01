#!/usr/bin/env node
// Creates the folder for one piece of content, laid out as folders.md says, and prints its path.
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

export const assets = ['images', 'voiceover', 'music', 'video', 'animation', '3d'];

export const slug = (text) => text.normalize('NFC').toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, '-').slice(0, 60).replace(/^-+|-+$/g, '');

export function createFolder(base, name, parts, today = new Date()) {
  const title = slug(name);
  const folders = parts.map((part) => (assets.includes(part) ? join('assets', part) : slug(part)));
  if (!title || folders.includes('')) throw new Error('Names need at least one letter or number.');
  const pad = (number) => String(number).padStart(2, '0');
  const stem = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}-${title}`;
  const output = resolve(base, 'output');
  mkdirSync(output, { recursive: true });
  // mkdir without "recursive" fails if the folder exists, so earlier work is never reused.
  for (let number = 1; ; number++) {
    const folder = join(output, number === 1 ? stem : `${stem}-${number}`);
    try {
      mkdirSync(folder);
    } catch (error) {
      if (error.code === 'EEXIST') continue;
      throw error;
    }
    for (const part of ['source', ...folders]) mkdirSync(join(folder, part), { recursive: true });
    return folder;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [name, ...parts] = process.argv.slice(2);
  if (!name) {
    console.error(`Usage: folder.mjs "CONTENT NAME" [PLATFORM or ASSET]...\nAssets: ${assets.join(', ')}`);
    process.exitCode = 2;
  } else {
    try {
      console.log(createFolder(process.cwd(), name, parts));
    } catch (error) {
      console.error(error.message);
      process.exitCode = 1;
    }
  }
}
