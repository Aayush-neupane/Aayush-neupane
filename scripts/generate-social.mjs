// Generates the tiny social link cards used by the Elsewhere section.
// Run after changing handles: node scripts/generate-social.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets', 'social');
mkdirSync(out, { recursive: true });

const themes = {
  dark: {
    bg: '#121316', border: '#26282d', text: '#f0eee9', muted: '#9a9ca3', dim: '#6b6e75',
    accent: '#e0603f', accent2: '#d9a441', sage: '#7d9b92',
  },
  light: {
    bg: '#f7efdd', border: '#d9c8a6', text: '#292721', muted: '#6d675f', dim: '#938b7d',
    accent: '#b54a2c', accent2: '#8a6a25', sage: '#4f6f69',
  },
};

const socials = [
  { file: 'github', label: 'GITHUB', mono: 'GH', tone: 'text' },
  { file: 'linkedin', label: 'LINKEDIN', mono: 'in', tone: 'sage' },
  { file: 'facebook', label: 'FACEBOOK', mono: 'f', tone: 'accent' },
  { file: 'instagram', label: 'INSTAGRAM', mono: 'IG', tone: 'accent2' },
  { file: 'whatsapp', label: 'WHATSAPP', mono: 'WA', tone: 'sage' },
  { file: 'email', label: 'EMAIL', mono: '@', tone: 'accent' },
];

const card = (s, t) => `<svg xmlns="http://www.w3.org/2000/svg" width="132" height="72" viewBox="0 0 132 72" fill="none" role="img" aria-label="${s.label}">
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .pulse { animation: pulse 3.2s ease-out infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: .3; } }
    @media (prefers-reduced-motion: reduce) { .pulse { animation: none; } }
  </style>
  <rect x=".5" y=".5" width="131" height="71" rx="12" fill="${t.bg}" stroke="${t.border}" />
  <rect x="12" y="16" width="32" height="32" rx="8" fill="${t[s.tone]}" fill-opacity=".14" />
  <text x="28" y="37" class="mono" font-size="11" font-weight="700" fill="${t[s.tone]}" text-anchor="middle">${s.mono}</text>
  <text x="54" y="32" class="mono" font-size="9" letter-spacing="1.2" fill="${t.text}">${s.label}</text>
  <text x="54" y="45" class="mono" font-size="6.3" letter-spacing="1" fill="${t.dim}">OPEN ↗</text>
  <circle cx="118" cy="18" r="2.5" fill="${t[s.tone]}" class="pulse" />
  <line x1="54" y1="55" x2="108" y2="55" stroke="${t[s.tone]}" stroke-opacity=".3" />
</svg>
`;

for (const [name, t] of Object.entries(themes)) {
  for (const s of socials) {
    writeFileSync(join(out, `${s.file}-${name}.svg`), card(s, t));
  }
}

console.log(`generated ${socials.length * 2} social cards -> assets/social/`);
