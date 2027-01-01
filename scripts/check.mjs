#!/usr/bin/env node
// Checks finished files against a platform's limits in platforms.json.
import { execFileSync } from 'node:child_process';
import { readFileSync, statSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const platforms = JSON.parse(readFileSync(new URL('../platforms.json', import.meta.url), 'utf8'));

export function findPlatform(name) {
  const wanted = name.toLowerCase();
  const key = Object.keys(platforms).find((k) =>
    k === wanted || platforms[k].name.toLowerCase() === wanted || platforms[k].aliases?.includes(wanted));
  return key && platforms[key];
}

// X counts every link as 23 characters, and emoji and CJK characters as 2.
export function countChars(text, counting) {
  if (counting !== 'x') return text.length;
  const single = (c) => c <= 4351 || (c >= 8192 && c <= 8205) || (c >= 8208 && c <= 8223) || (c >= 8242 && c <= 8247);
  return [...text.replace(/https?:\/\/\S+/g, 'x'.repeat(23))]
    .reduce((sum, char) => sum + (single(char.codePointAt(0)) ? 1 : 2), 0);
}

export function checkText(text, rule) {
  const problems = [];
  const body = text.trim();
  if (!body) problems.push('is empty');
  if (rule.maxChars !== undefined) {
    const count = countChars(body, rule.counting);
    if (count > rule.maxChars) problems.push(`has ${count} characters, ${count - rule.maxChars} over the limit of ${rule.maxChars}`);
  }
  if (rule.maxHashtags !== undefined) {
    const count = (body.match(/(?<![\p{L}\p{N}_&/])#[\p{L}\p{N}_]*\p{L}[\p{L}\p{N}_]*/gu) ?? []).length;
    if (count > rule.maxHashtags) problems.push(`has ${count} hashtags, over the limit of ${rule.maxHashtags}`);
  }
  if (rule.maxTags !== undefined) {
    const tags = /^---\n[\s\S]*?^tags:[ \t]*(.*)$[\s\S]*?^---$/m.exec(body)?.[1];
    const count = tags?.split(',').filter((tag) => tag.trim()).length ?? 0;
    if (!count) problems.push('has no "tags: one, two" line in its front matter');
    if (count > rule.maxTags) problems.push(`has ${count} tags, over the limit of ${rule.maxTags}`);
  }
  return problems;
}

function checkMedia(file, rule) {
  const problems = [];
  const info = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0',
    '-show_entries', 'stream=width,height:format=duration', '-of', 'json', file], { encoding: 'utf8' }));
  const { width, height } = info.streams[0] ?? {};
  const seconds = Number(info.format.duration ?? 0);
  const megabytes = statSync(file).size / 1e6;
  if (!rule.sizes.includes(`${width}x${height}`)) problems.push(`is ${width}x${height}, not ${rule.sizes.join(' or ')}`);
  if (rule.maxSeconds && seconds > rule.maxSeconds) problems.push(`is ${seconds.toFixed(1)} seconds, over the limit of ${rule.maxSeconds}`);
  if (rule.maxMB && megabytes > rule.maxMB) problems.push(`is ${megabytes.toFixed(1)} MB, over the limit of ${rule.maxMB}`);
  return problems;
}

function main([name, kind, ...files]) {
  const platform = name && findPlatform(name);
  const rule = platform?.[kind];
  if (!files.length || typeof rule !== 'object' || Array.isArray(rule)) {
    const kinds = platform && Object.keys(platform).filter((k) => typeof platform[k] === 'object' && k !== 'aliases');
    console.error(`Usage: check.mjs PLATFORM KIND FILE...\n${platform
      ? `Kinds for ${platform.name}: ${kinds.join(', ')}`
      : `Platforms: ${Object.keys(platforms).join(', ')}`}`);
    return 2;
  }
  let failed = false;
  const report = (label, problems) => {
    failed ||= problems.length > 0;
    console.log(problems.length ? `FAIL ${label} ${problems.join('; ')}` : `OK   ${label}`);
  };
  if (rule.maxFiles && files.length > rule.maxFiles) report(`${files.length} files`, [`are over the limit of ${rule.maxFiles}`]);
  for (const file of files) report(file, rule.sizes ? checkMedia(file, rule) : checkText(readFileSync(file, 'utf8'), rule));
  return failed ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv.slice(2));
