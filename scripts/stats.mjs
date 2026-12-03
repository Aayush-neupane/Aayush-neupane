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
          edges { size node { name color } }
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
    const name = edge.node.name;
    languageBytes.set(name, (languageBytes.get(name) || 0) + edge.size);
  }
}
const totalBytes = [...languageBytes.values()].reduce((a, b) => a + b, 0) || 1;
const languages = [...languageBytes.entries()]
  .sort((a, b) => b[1] - a[1])
  .slice(0, 5)
  .map(([name, bytes]) => ({
    name,
    bytes,
    pct: (bytes / totalBytes) * 100,
    color: repos.nodes.flatMap((r) => r.languages.edges).find((e) => e.node.name === name)?.node.color || '#888888',
  }));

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

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const level = (n, accent, empty) => (n ? accent : empty);
const levelOpacity = (n) => (n === 0 ? 1 : n < 3 ? 0.25 : n < 6 ? 0.5 : n < 10 ? 0.75 : 1);

const monthNames = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
const monthLabels = [];
let lastLabel = -10;
weeks.forEach((week, wi) => {
  for (const day of week.contributionDays) {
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
    .map((week, wi) =>
      week.contributionDays
        .map((day, di) => {
          const x = cellX + wi * pitch;
          const y = cellY + di * pitch;
          return `<rect x="${x}" y="${y}" width="15" height="15" rx="3" fill="${level(day.contributionCount, t.accent, t.empty)}" fill-opacity="${levelOpacity(day.contributionCount)}" />`;
        })
        .join('')
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400" viewBox="0 0 1200 400" fill="none" role="img" aria-label="${calendar.totalContributions} contributions in the last year. Current streak ${current} days, longest streak ${longest} days.">
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .serif { font-family: Georgia, "Times New Roman", serif; }
  </style>
  <rect x="0.5" y="0.5" width="1199" height="399" rx="18" fill="${t.bg}" stroke="${t.border}" />
  <text x="48" y="48" class="mono" font-size="11" letter-spacing="2.6" fill="${t.accent}">CONTRIBUTIONS — LAST 12 MONTHS</text>
  <text x="1152" y="48" class="mono" font-size="10" letter-spacing="1.6" fill="${t.dim}" text-anchor="end">UPDATED ${updated}</text>

  <text x="46" y="130" class="serif" font-size="62" letter-spacing="-1" fill="${t.text}">${calendar.totalContributions}</text>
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

for (const [name, theme] of Object.entries(themes)) {
  writeFileSync(join(out, `commits-${name}.svg`), commitsCard(theme));
}

const languageLines = languages
  .map((l) => {
    const filled = Math.round((l.pct / 100) * 40);
    const bar = '█'.repeat(filled) + '░'.repeat(40 - filled);
    return `${l.name.padEnd(Math.max(...languages.map((x) => x.name.length), 6))}  ${bar}  ${l.pct.toFixed(1).padStart(4)}%`;
  })
  .join('\n');
const languagesBlock = ['```text', ...languageLines.split('\n'), '```'].join('\n');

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

console.log(
  `stats: ${calendar.totalContributions} contributions, ${current}d current, ${longest}d longest, ${activeDays} active days, ${repos.totalCount} repos, ${stars} stars -> assets/commits-*.svg`
);
