#!/usr/bin/env node
// Builds a video's sound track with ffmpeg: the voice, soft sound effects at given times, and optional music under the voice.
import { spawnSync } from 'node:child_process';
import { parseArgs } from 'node:util';

const USAGE = `Usage: mix.mjs OUT.m4a --seconds 30 [--voice voice.mp3] [--music music.mp3] [--sfx whoosh@0,pop@2.4,click@5,ding@12]`;

// Each effect is generated here, so there is nothing to license.
const SFX = {
  whoosh: 'anoisesrc=d=0.4:c=pink:a=0.5,highpass=f=400,lowpass=f=3000,afade=t=in:d=0.25,afade=t=out:st=0.25:d=0.15',
  pop: 'sine=f=520:d=0.09,afade=t=out:d=0.09',
  click: 'anoisesrc=d=0.02:c=white:a=0.4,highpass=f=2500',
  ding: 'sine=f=1320:d=0.6,afade=t=out:d=0.6:curve=exp',
};

function fail(message) {
  console.error(`${message}\n${USAGE}`);
  process.exit(1);
}

let args;
try {
  args = parseArgs({ allowPositionals: true, options: { seconds: { type: 'string' }, voice: { type: 'string' }, music: { type: 'string' }, sfx: { type: 'string' } } });
} catch (error) {
  fail(error.message);
}
const { values: { seconds, voice, music, sfx }, positionals: [output] } = args;
if (!output || !(Number(seconds) > 0)) fail('Give the output file and --seconds.');
const cues = (sfx ? sfx.split(',') : []).map((cue) => {
  const [name, at] = cue.split('@');
  if (!Object.hasOwn(SFX, name) || !(Number(at) >= 0) || !at) fail(`Bad sound effect "${cue}". Use ${Object.keys(SFX).join(', ')}, then @ and a time in seconds.`);
  return { name, ms: Math.round(Number(at) * 1000) };
});
if (!voice && !music && !cues.length) fail('Nothing to mix.');

const format = 'aformat=sample_rates=48000:channel_layouts=stereo';
const inputs = [];
const graph = [];
const mixed = [];
const add = (...input) => { inputs.push(...input); return inputs.filter((part) => part === '-i').length - 1; };
if (voice) {
  graph.push(`[${add('-i', voice)}]${format}${music ? ',asplit[voice][key]' : '[voice]'}`);
  mixed.push('[voice]');
}
if (music) {
  const index = add('-stream_loop', '-1', '-i', music);
  graph.push(`[${index}]${format},volume=${voice ? 0.15 : 0.5},afade=t=out:st=${Math.max(0, seconds - 1.5)}:d=1.5[bed]`);
  if (voice) graph.push('[bed][key]sidechaincompress=threshold=0.03:ratio=6:release=400[music]'); // the music dips while the voice speaks
  mixed.push(voice ? '[music]' : '[bed]');
}
cues.forEach(({ name, ms }, n) => {
  graph.push(`[${add('-f', 'lavfi', '-i', SFX[name])}]${format},volume=0.3,adelay=${ms}:all=1[s${n}]`);
  mixed.push(`[s${n}]`);
});
graph.push(`${mixed.join('')}amix=inputs=${mixed.length}:duration=longest:normalize=0,alimiter=limit=0.95,apad[out]`);

const made = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', graph.join(';'),
  '-map', '[out]', '-t', seconds, '-c:a', 'aac', '-b:a', '192k', output], { stdio: 'inherit' });
if (made.status !== 0) process.exit(1);
console.log(output);
