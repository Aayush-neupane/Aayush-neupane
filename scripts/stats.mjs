// Refreshes the text stats in README.md.
// Run: GITHUB_TOKEN=... node scripts/stats.mjs
// The scheduled workflow (.github/workflows/stats.yml) runs this daily.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const token = process.env.GITHUB_TOKEN;
const login = process.env.GITHUB_LOGIN || 'Aayush-neupane';
if (!token) {
  console.error('stats: GITHUB_TOKEN is required');
  process.exit(1);
}

const query = `
query($login: String!) {
  user(login: $login) {
    repositories(first: 100, ownerAffiliations: OWNER, privacy: PUBLIC, isFork: false) {
      totalCount
      nodes {
        stargazerCount
        languages(first: 10, orderBy: {field: SIZE, direction: DESC}) {
          edges { size node { name } }
        }
      }
    }
  }
}
`;

const [res, contributionsRes] = await Promise.all([
  fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'aayush-profile-stats',
    },
    body: JSON.stringify({ query, variables: { login } }),
  }),
  fetch(`https://github.com/users/${login}/contributions`, {
    headers: { 'User-Agent': 'aayush-profile-stats' },
  }),
]);

const json = await res.json();
if (!res.ok || json.errors) {
  console.error('stats: GitHub API failed', json.errors || res.status);
  process.exit(1);
}
if (!contributionsRes.ok) {
  console.error('stats: contribution calendar failed', contributionsRes.status);
  process.exit(1);
}

const user = json.data.user;
const repos = user.repositories;
const stars = repos.nodes.reduce((n, r) => n + r.stargazerCount, 0);

const html = await contributionsRes.text();
const dateCells = [...html.matchAll(/<td[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*>/g)].map((m) => m[1]);
const tooltips = [...html.matchAll(/<tool-tip[^>]*for="contribution-day-component[^"]*"[^>]*>([\s\S]*?)<\/tool-tip>/g)].map(
  (m) => m[1]
);
if (dateCells.length !== tooltips.length || dateCells.length < 300) {
  console.error(`stats: unexpected contribution calendar (${dateCells.length} cells, ${tooltips.length} tooltips)`);
  process.exit(1);
}

const countByDate = new Map();
for (let i = 0; i < dateCells.length; i += 1) {
  const text = tooltips[i].replace(/\s+/g, ' ').trim();
  const match = text.match(/^(No|\d+)\s+contributions?\s+on\s/);
  if (!match) {
    console.error('stats: unexpected tooltip', text);
    process.exit(1);
  }
  countByDate.set(dateCells[i], match[1] === 'No' ? 0 : Number(match[1]));
}

const sortedDates = [...countByDate.keys()].sort();
const start = new Date(`${sortedDates[0]}T00:00:00Z`);
const end = new Date(`${sortedDates[sortedDates.length - 1]}T00:00:00Z`);
const allDays = [];
for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
  const key = d.toISOString().slice(0, 10);
  allDays.push({ date: key, contributionCount: countByDate.get(key) || 0 });
}

const totalContributions = allDays.reduce((n, d) => n + d.contributionCount, 0);
const activeDays = allDays.filter((d) => d.contributionCount > 0).length;

let longest = 0;
let run = 0;
for (const d of allDays) {
  run = d.contributionCount > 0 ? run + 1 : 0;
  longest = Math.max(longest, run);
}

let current = 0;
let idx = allDays.length - 1;
if (idx >= 0 && allDays[idx].contributionCount === 0) idx -= 1;
while (idx >= 0 && allDays[idx].contributionCount > 0) {
  current += 1;
  idx -= 1;
}

const weeks = [];
let week = [];
for (let i = 0; i < start.getUTCDay(); i += 1) week.push({ contributionCount: 0 });
for (const day of allDays) {
  week.push(day);
  if (week.length === 7) {
    weeks.push({ contributionDays: week });
    week = [];
  }
}
if (week.length) {
  while (week.length < 7) week.push({ contributionCount: 0 });
  weeks.push({ contributionDays: week });
}

const languageBytes = new Map();
for (const repo of repos.nodes) {
  for (const edge of repo.languages.edges) {
    languageBytes.set(edge.node.name, (languageBytes.get(edge.node.name) || 0) + edge.size);
  }
}
const totalBytes = [...languageBytes.values()].reduce((a, b) => a + b, 0) || 1;
const languages = [...languageBytes.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 5)
  .map(([name, bytes]) => ({ name, pct: (bytes / totalBytes) * 100 }));

const barWidth = 40;
const nameWidth = Math.max(...languages.map((l) => l.name.length), 6);
const languageLines = languages.map((l) => {
  const filled = Math.round((l.pct / 100) * barWidth);
  const bar = '█'.repeat(filled) + '░'.repeat(barWidth - filled);
  return `${l.name.padEnd(nameWidth)}  ${bar}  ${l.pct.toFixed(1).padStart(4)}%`;
});
const languagesBlock = ['```text', ...languageLines, '```'].join('\n');

const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const monthChars = Array(weeks.length * 2).fill(' ');
let lastMonthWeek = -10;
weeks.forEach((w, wi) => {
  for (const day of w.contributionDays) {
    if (!day.date) continue;
    const date = new Date(`${day.date}T00:00:00Z`);
    if (date.getUTCDate() === 1 && wi - lastMonthWeek >= 4) {
      const label = monthNames[date.getUTCMonth()];
      for (let i = 0; i < 3; i += 1) monthChars[wi * 2 + i] = label[i];
      lastMonthWeek = wi;
      break;
    }
  }
});

const glyph = (n) => (n === 0 ? '·' : n <= 2 ? '░' : n <= 5 ? '▒' : n <= 9 ? '▓' : '█');
const heatRows = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((label, dow) => {
  const cells = weeks.map((w) => `${glyph(w.contributionDays[dow]?.contributionCount || 0)} `).join('');
  return `${label} ${cells}`.trimEnd();
});

const commitsBlock = [
  `<p align="center"><strong>${totalContributions.toLocaleString('en-US')}</strong> contributions &nbsp;·&nbsp; <strong>${current}</strong>-day current streak &nbsp;·&nbsp; <strong>${longest}</strong>-day longest &nbsp;·&nbsp; <strong>${activeDays}</strong> active days</p>`,
  '',
  `<p align="center"><sub>Public contributions · ${repos.totalCount} public repos · ${stars} stars · refreshed daily</sub></p>`,
  '',
  '```text',
  `    ${monthChars.join('').trimEnd()}`,
  ...heatRows,
  '    · none   ░ 1–2   ▒ 3–5   ▓ 6–9   █ 10+',
  '```',
].join('\n');

let readme = readFileSync(join(root, 'README.md'), 'utf8');
for (const [name, body] of [['LANGUAGES', languagesBlock], ['COMMITS', commitsBlock]]) {
  const startMarker = `<!-- ${name}:START -->`;
  const endMarker = `<!-- ${name}:END -->`;
  const re = new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`);
  if (!re.test(readme)) {
    console.error(`stats: missing ${name} markers in README.md`);
    process.exit(1);
  }
  readme = readme.replace(re, `${startMarker}\n${body}\n${endMarker}`);
}
writeFileSync(join(root, 'README.md'), readme);

console.log(
  `stats: ${totalContributions} contributions, ${current}d current, ${longest}d longest, ${activeDays} active days, ${repos.totalCount} repos, ${stars} stars`
);
