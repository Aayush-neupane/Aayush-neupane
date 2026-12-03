// Generates the project cards used by the profile README. Run after editing
// the project list: node scripts/generate-cards.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets', 'projects');
mkdirSync(out, { recursive: true });

const projects = [
  {
    id: '11',
    category: 'WEB APP',
    title: 'Pana',
    desc: [
      'Zero-code website builder: pick a designed',
      'site, drop in content, tune variants, publish',
      'in minutes.',
    ],
    stack: 'NEXT.JS · REACT · TYPESCRIPT · PRISMA',
  },
  {
    id: '7',
    category: 'MARKETPLACE',
    title: 'Sajilo Damak',
    desc: [
      'Damak-only services marketplace: verified pros,',
      'direct booking, quote requests and ward-level',
      'coverage.',
    ],
    stack: 'REACT · TYPESCRIPT · EXPRESS · POSTGRESQL',
  },
  {
    id: '1',
    category: 'CLIENT WORK',
    title: 'Crystal Cabin',
    desc: [
      'Booking site for a Canadian detailing business:',
      'packages, a proof-of-work gallery, and a',
      'scheduling flow.',
    ],
    stack: 'REACT · TYPESCRIPT · NODE.JS · GSAP',
  },
  {
    id: '3',
    category: 'ED-TECH',
    title: 'Excurion',
    desc: [
      'Virtual classroom with live lessons and an',
      'infinite collaborative whiteboard, built to',
      'stay out of the way.',
    ],
    stack: 'REACT · TYPESCRIPT · TLDRAW',
  },
  {
    id: '9',
    category: 'GAME / 3D',
    title: 'AURORA Cube',
    desc: [
      'Interactive 3D Rubik’s Cube studio: scrambles,',
      'step-by-step solve guide, timer and statistics.',
    ],
    stack: 'REACT · THREE.JS · TYPESCRIPT · ZUSTAND',
  },
  {
    id: '114',
    category: 'TOOL',
    title: 'Signature',
    desc: [
      'Draw a signature, download a cropped,',
      'transparent PNG. Everything stays local.',
    ],
    stack: 'CANVAS · VANILLA JS',
  },
];

const themes = {
  dark: { bg: '#121316', border: '#26282d', text: '#f0eee9', muted: '#9a9ca3', dim: '#6b6e75', accent: '#e0603f' },
  light: { bg: '#f7efdd', border: '#d9c8a6', text: '#292721', muted: '#6d675f', dim: '#938b7d', accent: '#b54a2c' },
};

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const card = (p, i, t) => `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="360" viewBox="0 0 600 360" fill="none" role="img" aria-label="${esc(p.title)} — ${esc(p.category)}. ${esc(p.desc.join(' '))}">
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .serif { font-family: Georgia, "Times New Roman", serif; }
    .sans { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
  </style>
  <rect x="0.5" y="0.5" width="599" height="359" rx="18" fill="${t.bg}" stroke="${t.border}" />
  <rect x="40" y="40" width="26" height="2" fill="${t.accent}" />
  <text x="78" y="46" class="mono" font-size="10" letter-spacing="2.4" fill="${t.accent}">${esc(p.category)}</text>
  <text x="560" y="46" class="mono" font-size="11" letter-spacing="1.6" fill="${t.dim}" text-anchor="end">0${i + 1} / 06</text>
  <text x="38" y="120" class="serif" font-size="40" letter-spacing="-0.6" fill="${t.text}">${esc(p.title)}</text>
${p.desc
  .map(
    (line, n) =>
      `  <text x="40" y="${160 + n * 26}" class="sans" font-size="15" fill="${t.muted}">${esc(line)}</text>`
  )
  .join('\n')}
  <line x1="40" y1="248" x2="560" y2="248" stroke="${t.border}" />
  <text x="40" y="278" class="mono" font-size="11" letter-spacing="1" fill="${t.muted}">${esc(p.stack)}</text>
  <text x="560" y="278" class="mono" font-size="10" letter-spacing="1.6" fill="${t.accent}" text-anchor="end">CASE STUDY ↗</text>
  <rect x="40" y="330" width="30" height="2" fill="${t.accent}" />
</svg>
`;

for (const [themeName, theme] of Object.entries(themes)) {
  projects.forEach((p, i) => {
    writeFileSync(join(out, `${p.id}-${themeName}.svg`), card(p, i, theme));
  });
}

console.log(`generated ${projects.length * 2} project cards -> assets/projects/`);
