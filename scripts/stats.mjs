// Generates the contribution card used by the profile README.
// Run: GITHUB_TOKEN=... node scripts/stats.mjs
// The scheduled workflow (.github/workflows/stats.yml) runs this daily.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets');
mkdirSync(out, { recursive: true });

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
          edges { size node { name color } }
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

const repos = json.data.user.repositories;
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
const days = [];
for (let d = new Date(start); d <= end; d.setUTCDate(d.getUTCDate() + 1)) {
  const key = d.toISOString().slice(0, 10);
  days.push({ date: key, contributionCount: countByDate.get(key) || 0 });
}

const totalContributions = days.reduce((n, d) => n + d.contributionCount, 0);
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

const weeks = [];
let week = [];
for (let i = 0; i < start.getUTCDay(); i += 1) week.push({ contributionCount: 0 });
for (const day of days) {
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

const updated = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();

const themes = {
  dark: {
    bg: '#121316', border: '#26282d', text: '#f0eee9', muted: '#9a9ca3', dim: '#6b6e75',
    accent: '#e0603f', empty: '#1c1d21',
  },
  light: {
    bg: '#f7efdd', border: '#d9c8a6', text: '#292721', muted: '#6d675f', dim: '#938b7d',
    accent: '#b54a2c', empty: '#e6d8ba',
  },
};

const level = (n, accent, empty) => (n ? accent : empty);
const levelOpacity = (n) => (n === 0 ? 1 : n < 3 ? 0.25 : n < 6 ? 0.5 : n < 10 ? 0.75 : 1);

const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const monthLabels = [];
let lastLabel = -10;
weeks.forEach((w, wi) => {
  for (const day of w.contributionDays) {
    if (!day.date) continue;
    const d = new Date(`${day.date}T00:00:00Z`);
    if (d.getUTCDate() === 1) {
      if (wi - lastLabel >= 3) {
        monthLabels.push({ x: 70 + wi * 19, label: monthNames[d.getUTCMonth()] });
        lastLabel = wi;
      }
      break;
    }
  }
});

const commitsCard = (t) => {
  const cellX = 70;
  const cellY = 210;
  const pitch = 19;
  const cells = weeks
    .map((w, wi) =>
      w.contributionDays
        .map((day, di) => {
          const x = cellX + wi * pitch;
          const y = cellY + di * pitch;
          return `<rect x="${x}" y="${y}" width="15" height="15" rx="3" fill="${level(day.contributionCount, t.accent, t.empty)}" fill-opacity="${levelOpacity(day.contributionCount)}" />`;
        })
        .join('')
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400" viewBox="0 0 1200 400" fill="none" role="img" aria-label="${totalContributions} public contributions in the last year. Current streak ${current} days, longest streak ${longest} days, ${activeDays} active days.">
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .serif { font-family: Georgia, "Times New Roman", serif; }
  </style>
  <rect x="0.5" y="0.5" width="1199" height="399" rx="18" fill="${t.bg}" stroke="${t.border}" />
  <text x="48" y="48" class="mono" font-size="11" letter-spacing="2.6" fill="${t.accent}">PUBLIC CONTRIBUTIONS — LAST 12 MONTHS</text>
  <text x="1152" y="48" class="mono" font-size="10" letter-spacing="1.6" fill="${t.dim}" text-anchor="end">UPDATED ${updated}</text>

  <text x="46" y="130" class="serif" font-size="62" letter-spacing="-1" fill="${t.text}">${totalContributions}</text>
  <text x="48" y="158" class="mono" font-size="11" letter-spacing="2" fill="${t.muted}">CONTRIBUTIONS</text>

  <text x="560" y="126" class="serif" font-size="34" fill="${t.text}">${current}</text>
  <text x="560" y="150" class="mono" font-size="10" letter-spacing="1.8" fill="${t.muted}">CURRENT STREAK</text>

  <text x="760" y="126" class="serif" font-size="34" fill="${t.text}">${longest}</text>
  <text x="760" y="150" class="mono" font-size="10" letter-spacing="1.8" fill="${t.muted}">LONGEST STREAK</text>

  <text x="960" y="126" class="serif" font-size="34" fill="${t.text}">${activeDays}</text>
  <text x="960" y="150" class="mono" font-size="10" letter-spacing="1.8" fill="${t.muted}">ACTIVE DAYS</text>

  ${monthLabels.map((m) => `<text x="${m.x}" y="190" class="mono" font-size="9" letter-spacing="1" fill="${t.dim}">${m.label}</text>`).join('')}
  <text x="48" y="238" class="mono" font-size="9" fill="${t.dim}">MON</text>
  <text x="48" y="276" class="mono" font-size="9" fill="${t.dim}">WED</text>
  <text x="48" y="314" class="mono" font-size="9" fill="${t.dim}">FRI</text>

  ${cells}

  <text x="48" y="370" class="mono" font-size="10" letter-spacing="1.6" fill="${t.dim}">${repos.totalCount} PUBLIC REPOS · ${stars} STARS</text>
  <text x="1000" y="370" class="mono" font-size="9" fill="${t.dim}">LESS</text>
  ${[0, 1, 4, 8, 12].map((n, i) => `<rect x="${1040 + i * 18}" y="360" width="12" height="12" rx="2" fill="${level(n, t.accent, t.empty)}" fill-opacity="${levelOpacity(n)}" />`).join('')}
  <text x="1130" y="370" class="mono" font-size="9" fill="${t.dim}">MORE</text>
</svg>
`;
};

const languageBytes = new Map();
for (const repo of repos.nodes) {
  for (const edge of repo.languages.edges) {
    const name = edge.node.name;
    languageBytes.set(name, (languageBytes.get(name) || 0) + edge.size);
  }
}
const totalBytes = [...languageBytes.values()].reduce((a, b) => a + b, 0) || 1;
const languageRows = [...languageBytes.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 5)
  .map(([name, bytes]) => ({ name, pct: (bytes / totalBytes) * 100 }));
const barWidth = 40;
const nameWidth = Math.max(...languageRows.map((l) => l.name.length), 6);
const languageLines = languageRows.map((l) => {
  const filled = Math.round((l.pct / 100) * barWidth);
  const bar = '█'.repeat(filled) + '░'.repeat(barWidth - filled);
  return `${l.name.padEnd(nameWidth)}  ${bar}  ${l.pct.toFixed(1).padStart(4)}%`;
});
const languagesBlock = ['```text', ...languageLines, '```'].join('\n');

let readme = readFileSync(join(root, 'README.md'), 'utf8');
{
  const startMarker = '<!-- LANGUAGES:START -->';
  const endMarker = '<!-- LANGUAGES:END -->';
  const re = new RegExp(`${startMarker}[\\s\\S]*?${endMarker}`);
  if (!re.test(readme)) {
    console.error('stats: missing LANGUAGES markers in README.md');
    process.exit(1);
  }
  readme = readme.replace(re, `${startMarker}\n${languagesBlock}\n${endMarker}`);
}
writeFileSync(join(root, 'README.md'), readme);

for (const [name, theme] of Object.entries(themes)) {
  writeFileSync(join(out, `commits-${name}.svg`), commitsCard(theme));
}

console.log(
  `stats: ${totalContributions} contributions, ${current}d current, ${longest}d longest, ${activeDays} active days, ${repos.totalCount} repos, ${stars} stars -> assets/commits-*.svg`
);
