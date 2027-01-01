#!/usr/bin/env node
// Scores how AI-written an English text sounds, from 0 (no signs) to 100, and lists each sign with its line.
// It counts known habits of AI writing. It can't tell who wrote a text.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const signs = [
  [10, 'stock phrase', /\b(?:in today's (?:fast-paced|digital|ever-\w+)|(?:let's|let us) (?:dive|delve|explore|unpack)|deep dive into|(?:it's|it is) (?:worth noting|important to (?:note|remember))|in conclusion|at the end of the day|when it comes to|in the (?:world|realm) of|(?:excited|thrilled|happy) to (?:share|announce)|whether you're an? |look no further|stands as a testament|a testament to|navigat\w+ the (?:complexities|landscape)|the power of|here's the (?:thing|kicker)|let that sink in|buckle up)/gi],
  [8, 'overused word', /\b(?:delv(?:e|es|ed|ing)|tapestry|game[- ]chang(?:er|ers|ing)|seamless(?:ly)?|supercharg\w+|revolutioni[sz]\w+|cutting-edge|ever-evolving|unlock(?:s|ing)? (?:the|your|new)|unleash\w*|elevate (?:your|the)|harness(?:es|ing)? the|pivotal|multifaceted|meticulous(?:ly)?|plethora|myriad|paradigm shift|leverag(?:e|es|ing))\b/gi],
  [12, '"not X, but Y" line', /\b(?:(?:is|are|was|were)(?:n't| not)|it's not|not) (?:just|only|merely|simply|about)\b[^.!?\n]{1,80}?(?:[,;.—–-]\s*(?:it|this|that|they)(?:'s|'re| is| are)\b|,? but\b)/gi],
  [10, 'question for drama', /\b(?:the|my|our) (?:result|results|best part|catch|kicker|problem|answer|solution|takeaway|lesson)\?/gi],
  [6, 'emoji used as a bullet', /^[ \t]*(?:[-*] +)?\p{Extended_Pictographic}/gmu],
];

// Code, links, quotes and front matter aren't the writer's prose. Blanking them keeps the line numbers.
const blank = (match) => match.replace(/[^\n]/g, ' ');
const prose = (text) => text.replace(/\r\n/g, '\n').replace(/[‘’]/g, "'")
  .replace(/^---\n[\s\S]*?\n---(?=\n|$)/, blank)
  .replace(/^(```|~~~)[\s\S]*?^\1/gm, blank)
  .replace(/`[^`\n]+`|https?:\/\/[^\s)]+|^>.*$/gm, blank);

export function scoreText(text) {
  const body = prose(text);
  const words = body.match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu)?.length ?? 0;
  const found = [];
  for (const [points, sign, pattern] of signs) {
    for (const match of body.matchAll(pattern)) {
      const start = match.index + match[0].search(/\S/);
      found.push({ line: body.slice(0, start).split('\n').length, points, sign, text: match[0].trim() });
    }
  }

  const dashes = body.match(/—/g)?.length ?? 0;
  const extra = dashes - Math.max(1, Math.floor(words / 100));
  if (extra > 0) found.push({ points: extra * 4, sign: 'many long dashes', text: `${dashes} in ${words} words` });

  const lengths = body.split('\n').filter((line) => !/^\s*(?:[#|*-]|\d+\.)/.test(line)).join('\n')
    .split(/(?<=[.!?])\s+|\n{2,}/).map((sentence) => sentence.trim().split(/\s+/).filter(Boolean).length).filter(Boolean);
  if (lengths.length >= 8) {
    const mean = lengths.reduce((a, b) => a + b) / lengths.length;
    const spread = Math.sqrt(lengths.reduce((sum, n) => sum + (n - mean) ** 2, 0) / lengths.length) / mean;
    if (spread < 0.25) found.push({ points: Math.round(words / 10), sign: 'sentences all the same length', text: `about ${Math.round(mean)} words each` });
  }

  // Points per 100 words, so a long article isn't punished for its length. Short texts count as 100 words.
  const points = found.reduce((sum, item) => sum + item.points, 0);
  return { score: Math.min(100, Math.round((points * 100) / Math.max(words, 100))), words, found: found.sort((a, b) => (a.line ?? Infinity) - (b.line ?? Infinity)) };
}

function main(files) {
  if (!files.length) {
    console.error('Usage: score.mjs FILE...');
    return 2;
  }
  for (const file of files) {
    const { score, words, found } = scoreText(readFileSync(file, 'utf8'));
    if (!words) {
      console.log(`no score  ${file}: no prose to score`);
      continue;
    }
    const level = score < 20 ? 'few signs' : score < 50 ? 'some signs' : 'many signs';
    console.log(`${score}/100  ${file}: ${level} of AI writing${words < 50 ? ', but too short to judge well' : ''}`);
    for (const { line, sign, text } of found) console.log(`  ${line ? `line ${line}` : 'whole text'}: ${sign}: ${text}`);
  }
  return 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = main(process.argv.slice(2));
