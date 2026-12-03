// Generates the GitHub stats cards used by the profile README.
// Run: GITHUB_TOKEN=... node scripts/stats.mjs
// The scheduled workflow (.github/workflows/stats.yml) runs this daily.
import { mkdirSync, writeFileSync } from 'node:fs';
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
  .map(([name, bytes]) => {
    const color =
      repos.nodes
        .flatMap((r) => r.languages.edges)
        .find((e) => e.node.name === name)?.node.color || '#888888';
    return { name, bytes, pct: (bytes / totalBytes) * 100, color };
  });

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
          const dow = new Date(`${day.date}T00:00:00Z`).getUTCDay();
          const x = cellX + wi * pitch;
          const y = cellY + dow * pitch;
          const o = levelOpacity(day.contributionCount);
          return `<rect x="${x}" y="${y}" width="15" height="15" rx="3" fill="${level(day.contributionCount, t.accent, t.empty)}" fill-opacity="${o}" />`;
        })
        .join('')
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400" viewBox="0 0 1200 400" fill="none" role="img" aria-label="${calendar.totalContributions} public and private contributions in the last year. Current streak ${current} days, longest streak ${longest} days.">
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .serif { font-family: Georgia, "Times New Roman", serif; }
    .sans { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
  </style>
  <rect x="0.5" y="0.5" width="1199" height="399" rx="18" fill="${t.bg}" stroke="${t.border}" />
  <text x="48" y="48" class="mono" font-size="11" letter-spacing="2.6" fill="${t.accent}">CONTRIBUTIONS — PUBLIC + PRIVATE, LAST 12 MONTHS</text>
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

const languagesCard = (t) => {
  const rows = languages
    .map((l, i) => {
      const y = 100 + i * 42;
      const w = Math.max(4, (l.pct / 100) * 820);
      return `<text x="48" y="${y + 10}" class="mono" font-size="12" letter-spacing="1" fill="${t.text}">${esc(l.name.toUpperCase())}</text>
  <rect x="210" y="${y}" width="820" height="10" rx="5" fill="${t.border}" />
  <rect x="210" y="${y}" width="${w}" height="10" rx="5" fill="${l.color}" fill-opacity="0.9" />
  <text x="1152" y="${y + 10}" class="mono" font-size="12" fill="${t.muted}" text-anchor="end">${l.pct.toFixed(1)}%</text>`;
    })
    .join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="320" viewBox="0 0 1200 320" fill="none" role="img" aria-label="Languages by code in public repositories: ${languages.map((l) => `${l.name} ${l.pct.toFixed(1)} percent`).join(', ')}">
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
  </style>
  <rect x="0.5" y="0.5" width="1199" height="319" rx="18" fill="${t.bg}" stroke="${t.border}" />
  <text x="48" y="48" class="mono" font-size="11" letter-spacing="2.6" fill="${t.accent}">LANGUAGES — BY CODE IN PUBLIC REPOS</text>
  <text x="1152" y="48" class="mono" font-size="10" letter-spacing="1.6" fill="${t.dim}" text-anchor="end">${repos.totalCount} REPOS · ${stars} STARS</text>
  ${rows}
</svg>
`;
};

for (const [name, theme] of Object.entries(themes)) {
  writeFileSync(join(out, `commits-${name}.svg`), commitsCard(theme));
  writeFileSync(join(out, `languages-${name}.svg`), languagesCard(theme));
}

console.log(
  `stats: ${calendar.totalContributions} contributions, ${current}d current streak, ${longest}d longest, ${activeDays} active days, ${repos.totalCount} repos, ${stars} stars -> assets/`
);
