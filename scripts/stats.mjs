// Generates the contribution card used by the profile README.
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

const languageTotals = new Map();
for (const repo of repos.nodes) {
  for (const edge of repo.languages.edges) {
    const entry = languageTotals.get(edge.node.name) ?? {
      name: edge.node.name,
      color: edge.node.color,
      size: 0,
    };
    entry.size += edge.size;
    languageTotals.set(edge.node.name, entry);
  }
}
const languageTotal = [...languageTotals.values()].reduce((n, l) => n + l.size, 0);
const languages = [...languageTotals.values()]
  .sort((a, b) => b.size - a.size)
  .slice(0, 6)
  .map((l) => ({ ...l, pct: languageTotal ? (l.size / languageTotal) * 100 : 0 }));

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

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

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
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="360" viewBox="0 0 1200 360" fill="none" role="img" aria-label="Languages by code in public repositories: ${languages.map((l) => `${l.name} ${l.pct.toFixed(1)} percent`).join(', ')}">
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
  </style>
  <rect x="0.5" y="0.5" width="1199" height="359" rx="18" fill="${t.bg}" stroke="${t.border}" />
  <text x="48" y="48" class="mono" font-size="11" letter-spacing="2.6" fill="${t.accent}">LANGUAGES — BY CODE IN PUBLIC REPOS</text>
  <text x="1152" y="48" class="mono" font-size="10" letter-spacing="1.6" fill="${t.dim}" text-anchor="end">${repos.totalCount} REPOS · ${stars} STARS</text>
  ${rows}
</svg>
`;
};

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
    .map((week, wi) => {
      const days = week.contributionDays
        .map((day, di) => {
          const x = cellX + wi * pitch;
          const y = cellY + di * pitch;
          return `<rect x="${x}" y="${y}" width="15" height="15" rx="3" fill="${level(day.contributionCount, t.accent, t.empty)}" fill-opacity="${levelOpacity(day.contributionCount)}" />`;
        })
        .join('');
      return `<g class="col" style="animation-delay:${(wi * 0.055).toFixed(2)}s">${days}</g>`;
    })
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400" viewBox="0 0 1200 400" fill="none" role="img" aria-label="${calendar.totalContributions} contributions in the last year. Current streak ${current} days, longest streak ${longest} days.">
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .serif { font-family: Georgia, "Times New Roman", serif; }
    .col { opacity: 1; animation: cellIn .65s cubic-bezier(.2,.7,.2,1) backwards; }
    .stat { opacity: 1; animation: statIn .7s cubic-bezier(.2,.7,.2,1) backwards; }
    .s1 { animation-delay: .05s; }
    .s2 { animation-delay: .16s; }
    .s3 { animation-delay: .27s; }
    .s4 { animation-delay: .38s; }
    .pulse { animation: pulse 2.6s ease-out infinite; transform-box: fill-box; transform-origin: center; }
    .pulse-dot { animation: pulseDot 2.6s ease-out infinite; }
    .scan { animation: scan 9s cubic-bezier(.45,.05,.25,1) infinite; }
    .draw { stroke-dasharray: 120; stroke-dashoffset: 120; animation: draw 1.2s .5s cubic-bezier(.2,.7,.2,1) forwards; }
    @keyframes cellIn { from { transform: translateY(6px); } to { transform: translateY(0); } }
    @keyframes statIn { from { transform: translateY(7px); } to { transform: translateY(0); } }
    @keyframes pulse { 0% { opacity: .55; transform: scale(.7); } 70%,100% { opacity: 0; transform: scale(2.5); } }
    @keyframes pulseDot { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
    @keyframes scan { 0%, 58% { transform: translateX(0); opacity: 0; } 63% { opacity: .55; } 84%, 100% { transform: translateX(1180px); opacity: 0; } }
    @keyframes draw { to { stroke-dashoffset: 0; } }
    @media (prefers-reduced-motion: reduce) {
      .col, .stat { animation: none; opacity: 1; }
      .pulse, .pulse-dot, .scan, .draw { animation: none; }
      .draw { stroke-dashoffset: 0; }
    }
  </style>
  <defs>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${t.accent}" stop-opacity=".14" />
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="scanGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="0" />
      <stop offset=".5" stop-color="${t.accent}" stop-opacity=".14" />
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0" />
    </linearGradient>
    <clipPath id="graphClip"><rect x="60" y="202" width="1048" height="150" /></clipPath>
  </defs>
  <rect x="0.5" y="0.5" width="1199" height="399" rx="18" fill="${t.bg}" stroke="${t.border}" />
  <ellipse cx="1050" cy="20" rx="260" ry="150" fill="url(#glow)" />
  <text x="48" y="48" class="mono" font-size="11" letter-spacing="2.6" fill="${t.accent}">CONTRIBUTIONS — LAST 12 MONTHS</text>
  <text x="1152" y="48" class="mono" font-size="10" letter-spacing="1.6" fill="${t.dim}" text-anchor="end">UPDATED ${updated}</text>

  <g class="stat s1">
    <text x="46" y="130" class="serif" font-size="62" letter-spacing="-1" fill="${t.text}">${calendar.totalContributions}</text>
    <text x="48" y="158" class="mono" font-size="11" letter-spacing="2" fill="${t.muted}">CONTRIBUTIONS</text>
    <line x1="48" y1="143" x2="168" y2="143" stroke="${t.accent}" stroke-opacity=".5" class="draw" />
  </g>

  <g class="stat s2">
    <circle cx="548" cy="118" r="3" fill="${t.accent}" />
    <circle cx="548" cy="118" r="3" fill="none" stroke="${t.accent}" stroke-width="1.1" class="pulse" />
    <text x="560" y="126" class="serif" font-size="34" fill="${t.text}">${current}</text>
    <text x="560" y="150" class="mono" font-size="10" letter-spacing="1.8" fill="${t.muted}">CURRENT STREAK</text>
  </g>

  <g class="stat s3">
    <text x="760" y="126" class="serif" font-size="34" fill="${t.text}">${longest}</text>
    <text x="760" y="150" class="mono" font-size="10" letter-spacing="1.8" fill="${t.muted}">LONGEST STREAK</text>
  </g>

  <g class="stat s4">
    <text x="960" y="126" class="serif" font-size="34" fill="${t.text}">${activeDays}</text>
    <text x="960" y="150" class="mono" font-size="10" letter-spacing="1.8" fill="${t.muted}">ACTIVE DAYS</text>
  </g>

  ${monthLabels.map((m) => `<text x="${m.x}" y="190" class="mono" font-size="9" letter-spacing="1" fill="${t.dim}">${m.label}</text>`).join('')}
  <text x="48" y="238" class="mono" font-size="9" fill="${t.dim}">MON</text>
  <text x="48" y="276" class="mono" font-size="9" fill="${t.dim}">WED</text>
  <text x="48" y="314" class="mono" font-size="9" fill="${t.dim}">FRI</text>

  <g clip-path="url(#graphClip)">
    ${cells}
    <rect x="-140" y="202" width="140" height="150" fill="url(#scanGrad)" class="scan" />
  </g>

  <text x="48" y="370" class="mono" font-size="10" letter-spacing="1.6" fill="${t.dim}">${repos.totalCount} PUBLIC REPOS · ${stars} STARS</text>
  <text x="1000" y="370" class="mono" font-size="9" fill="${t.dim}">LESS</text>
  ${[0, 1, 4, 8, 12].map((n, i) => `<rect x="${1040 + i * 18}" y="360" width="12" height="12" rx="2" fill="${level(n, t.accent, t.empty)}" fill-opacity="${levelOpacity(n)}" />`).join('')}
  <text x="1130" y="370" class="mono" font-size="9" fill="${t.dim}">MORE</text>
</svg>
`;
};

for (const [name, theme] of Object.entries(themes)) {
  writeFileSync(join(out, `commits-${name}.svg`), commitsCard(theme));
  writeFileSync(join(out, `languages-${name}.svg`), languagesCard(theme));
}

console.log(
  `stats: ${calendar.totalContributions} contributions, ${current}d current, ${longest}d longest, ${activeDays} active days, ${repos.totalCount} repos, ${stars} stars -> assets/commits-*.svg`
);
