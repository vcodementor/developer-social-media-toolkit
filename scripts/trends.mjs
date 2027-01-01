#!/usr/bin/env node
// Finds what developers are engaging with on a topic, from public pages that need no key.
// Usage: trends.mjs "TOPIC" [--days 30]
import { pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';

const LIMIT = 8;

async function getJson(url) {
  const response = await fetch(url, { headers: { 'user-agent': 'content-toolkit' }, signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`answered ${response.status}`);
  return response.json();
}

export function sources(topic, days, now = new Date()) {
  const since = new Date(now - days * 86_400_000);
  const day = since.toISOString().slice(0, 10);
  const query = encodeURIComponent(topic);
  const tag = topic.toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
  return {
    'Hacker News': {
      url: `https://hn.algolia.com/api/v1/search?tags=story&hitsPerPage=50&query=${query}&numericFilters=created_at_i>${Math.floor(since / 1000)}`,
      read: (data) => data.hits.map((hit) => ({
        score: hit.points, text: `${hit.points} points, ${hit.num_comments} comments`, date: hit.created_at,
        title: hit.title, link: `https://news.ycombinator.com/item?id=${hit.objectID}`,
      })),
    },
    [`DEV, tag "${tag}"`]: {
      url: `https://dev.to/api/articles?per_page=50&top=${days}&tag=${encodeURIComponent(tag)}`,
      read: (data) => data.map((item) => ({
        score: item.positive_reactions_count, text: `${item.positive_reactions_count} reactions, ${item.comments_count} comments`, date: item.published_at,
        title: item.title, link: item.url,
      })),
    },
    'New GitHub repos': {
      url: `https://api.github.com/search/repositories?sort=stars&per_page=${LIMIT}&q=${query}+created:>${day}`,
      read: (data) => data.items.map((item) => ({
        score: item.stargazers_count, text: `${item.stargazers_count} stars`, date: item.created_at,
        title: `${item.full_name}: ${item.description ?? ''}`.slice(0, 140), link: item.html_url,
      })),
    },
  };
}

async function main() {
  const { values, positionals: [topic] } = parseArgs({ allowPositionals: true, options: { days: { type: 'string', default: '30' } } });
  const days = Number(values.days);
  if (!topic?.trim() || !(Number.isInteger(days) && days > 0)) {
    console.error('Usage: trends.mjs "TOPIC" [--days 30]');
    return 2;
  }
  const entries = Object.entries(sources(topic, days));
  const results = await Promise.allSettled(entries.map(async ([, source]) => source.read(await getJson(source.url))));
  results.forEach((result, index) => {
    console.log(`\n## ${entries[index][0]}, last ${days} days`);
    if (result.status === 'rejected') return console.log(`Couldn't be read: ${result.reason.message}`);
    const top = result.value.sort((a, b) => b.score - a.score).slice(0, LIMIT);
    if (!top.length) console.log('Nothing found.');
    for (const item of top) console.log(`- ${item.text}, ${item.date.slice(0, 10)}: ${item.title}\n  ${item.link}`);
  });
  return results.every((result) => result.status === 'rejected') ? 1 : 0;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) process.exitCode = await main();
