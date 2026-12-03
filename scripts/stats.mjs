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
    contributionsCollection {
      contributionCalendar {
        totalContributions
        weeks { contributionDays { date contributionCount } }
      }
    }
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

const res = await fetch('https://api.github.com/graphql', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
    'User-Agent': 'aayush-profile-stats',
  },
  body: JSON.stringify({ query, variables: { login } }),
});
const json = await res.json();
if (!res.ok || json.errors) {
  console.error('stats: GitHub API failed', json.errors || res.status);
  process.exit(1);
}

const user = json.data.user;
const calendar = user.contributionsCollection.contributionCalendar;
const weeks = calendar.weeks;
const days = weeks.flatMap((w) => w.contributionDays).sort((a, b) => a.date.localeCompare(b.date));
const activeDays = days.filter((d) => d.contributionCount > 0).length;

let longest = 0;
let run = 0;
for (const d of days) {
  run = d.contributionCount > 0 ? run + 1 : 0;
  longest = Math.max(longest, run);
}

let current = 0;
let idx = days.length - 1;
if (idx >= 0 && days[idx].contributionCount === 0) idx -= 1;
while (idx >= 0 && days[idx].contributionCount > 0) {
  current += 1;
  idx -= 1;
}

const repos = user.repositories;
const stars = repos.nodes.reduce((n, r) => n + r.stargazerCount, 0);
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
weeks.forEach((week, wi) => {
  for (const day of week.contributionDays) {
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
  const cells = weeks.map((week) => `${glyph(week.contributionDays[dow]?.contributionCount || 0)} `).join('');
  return `${label} ${cells}`.trimEnd();
});

const commitsBlock = [
  `<p align="center"><strong>${calendar.totalContributions.toLocaleString('en-US')}</strong> contributions &nbsp;·&nbsp; <strong>${current}</strong>-day current streak &nbsp;·&nbsp; <strong>${longest}</strong>-day longest &nbsp;·&nbsp; <strong>${activeDays}</strong> active days</p>`,
  '',
  `<p align="center"><sub>Public + private contributions · ${repos.totalCount} public repos · ${stars} stars · refreshed daily</sub></p>`,
  '',
  '```text',
  `    ${monthChars.join('').trimEnd()}`,
  ...heatRows,
  '    · none   ░ 1–2   ▒ 3–5   ▓ 6–9   █ 10+',
  '```',
].join('\n');

let readme = readFileSync(join(root, 'README.md'), 'utf8');
for (const [name, body] of [['LANGUAGES', languagesBlock], ['COMMITS', commitsBlock]]) {
  const start = `<!-- ${name}:START -->`;
  const end = `<!-- ${name}:END -->`;
  const re = new RegExp(`${start}[\\s\\S]*?${end}`);
  if (!re.test(readme)) {
    console.error(`stats: missing ${name} markers in README.md`);
    process.exit(1);
  }
  readme = readme.replace(re, `${start}\n${body}\n${end}`);
}
writeFileSync(join(root, 'README.md'), readme);

console.log(
  `stats: ${calendar.totalContributions} contributions, ${current}d current, ${longest}d longest, ${activeDays} active days, ${repos.totalCount} repos, ${stars} stars`
);
