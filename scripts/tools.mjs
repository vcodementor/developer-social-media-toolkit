#!/usr/bin/env node
// Lists the tools in tools.json, and whether each one is ready on this computer. It changes nothing.
import { execFileSync } from 'node:child_process';
import { accessSync, constants, existsSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { delimiter, join } from 'node:path';

const tools = JSON.parse(readFileSync(new URL('../tools.json', import.meta.url), 'utf8'));
const claude = (...args) => {
  try {
    return execFileSync('claude', args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 60_000 });
  } catch {
    return null;
  }
};
const onPath = (name) => process.env.PATH.split(delimiter).some((folder) => {
  try {
    accessSync(join(folder, name), constants.X_OK);
    return true;
  } catch {
    return false;
  }
});
let plugins = null;
try {
  plugins = JSON.parse(claude('plugin', 'list', '--json'));
} catch { /* reported as unknown below */ }

function status(tool) {
  if (tool.command) return onPath(tool.command) ? 'ready' : 'missing';
  if (tool.manual) return 'by hand';
  if (tool.connection) {
    const details = claude('mcp', 'get', tool.connection);
    if (details === null) return 'missing';
    return /connected/i.test(details) && !/failed|needs auth/i.test(details) ? 'ready' : 'added, not connected';
  }
  const copied = tool.skills?.every((skill) => existsSync(join(homedir(), '.claude/skills', skill, 'SKILL.md')));
  if (copied) return 'ready';
  if (!plugins) return 'unknown';
  // The same plugin can come from another marketplace, so only the name has to match.
  const copies = plugins.filter(({ id }) => id.split('@')[0] === tool.plugin.split('@')[0]);
  if (copies.some(({ enabled }) => enabled)) return 'ready';
  return copies.length ? 'turned off' : 'missing';
}

for (const [name, tool] of Object.entries(tools)) {
  const state = status(tool);
  console.log(`${state.padEnd(21)}${name}: ${tool.for}`);
  if (state === 'ready') continue;
  const steps = state === 'turned off' ? [`claude plugin enable ${plugins.find(({ id }) => id.split('@')[0] === tool.plugin.split('@')[0]).id}`] : [...(tool.install ?? []), tool.manual, tool.then];
  for (const step of steps.filter(Boolean)) console.log(`${' '.repeat(23)}${step}`);
  if (tool.without) console.log(`${' '.repeat(23)}Without it: ${tool.without}`);
}
