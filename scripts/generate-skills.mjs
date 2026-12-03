// Generates the skills matrix used by the profile README.
// Run: node scripts/generate-skills.mjs
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const stacks = [
  {
    label: 'FRONTEND',
    items: [
      ['React', 'Home base. Almost everything starts here.'],
      ['TypeScript', 'Mistakes caught before users see them.'],
      ['Next.js', 'SEO and speed, when it matters.'],
      ['Tailwind CSS', 'I think in utilities now.'],
      ['Framer Motion', 'Why the site feels alive.'],
      ['GSAP', 'Scroll choreography, the fancy stuff.'],
    ],
  },
  {
    label: 'BACKEND & DATA',
    items: [
      ['Node.js', 'APIs, scripts, weekend experiments.'],
      ['Express', 'Small, fast servers, no ceremony.'],
      ['PostgreSQL', 'Where the data actually lives.'],
      ['Supabase', 'Auth and Postgres, no babysitting.'],
      ['Prisma', 'Typed queries I can trust.'],
      ['Neon', 'Serverless Postgres for side projects.'],
    ],
  },
  {
    label: 'TOOLS',
    items: [
      ['Git', 'Commit early, commit often.'],
      ['Vite', 'Instant reloads changed my workflow.'],
      ['Figma', 'Layouts happen before code does.'],
      ['Linux', 'Daily driver. The terminal is home.'],
      ['Docker', 'Works on my machine, and yours.'],
      ['Cloudflare', 'Where the portfolio lives.'],
    ],
  },
  {
    label: 'GAMES & HARDWARE',
    items: [
      ['Unity / C#', 'My game-dev era. Still love it.'],
      ['Three.js', '3D on the web, no plugin required.'],
      ['Python', 'Scripts, automation, quick ideas.'],
      ['ESP32 / IoT', 'Making hardware blink since 2024.'],
      ['tldraw', 'Infinite whiteboards that just work.'],
      ['Recharts', 'Data worth looking at twice.'],
    ],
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

const total = stacks.reduce((n, s) => n + s.items.length, 0);

const card = (t) => `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="520" viewBox="0 0 1000 520" fill="none" role="img" aria-label="Skills: ${stacks.map((s) => `${esc(s.label)}: ${esc(s.items.map((i) => i[0]).join(', '))}`).join('. ')}">
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .sans { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
  </style>
  <rect x="0.5" y="0.5" width="999" height="519" rx="18" fill="${t.bg}" stroke="${t.border}" />
  <text x="40" y="46" class="mono" font-size="11" letter-spacing="2.6" fill="${t.accent}">SKILLS — STACKS &amp; LANGUAGES</text>
  <text x="960" y="46" class="mono" font-size="10" letter-spacing="1.6" fill="${t.dim}" text-anchor="end">${stacks.length} DISCIPLINES · ${total} TOOLS</text>
  <text x="38" y="108" class="sans" font-size="32" font-weight="600" letter-spacing="-0.8" fill="${t.text}">The tools I actually reach for.</text>
  <text x="40" y="138" class="sans" font-size="13" fill="${t.muted}">No percentages, no progress bars — just the stacks behind the work below.</text>
${stacks
  .map((stack, ci) => {
    const x = 40 + ci * 236;
    const head = `  <text x="${x}" y="192" class="mono" font-size="11" letter-spacing="2" fill="${t.accent}">${esc(stack.label)}</text>
  <line x1="${x}" y1="206" x2="${x + 208}" y2="206" stroke="${t.border}" />
  <text x="${x + 208}" y="192" class="mono" font-size="10" fill="${t.dim}" text-anchor="end">0${stack.items.length}</text>`;
    const rows = stack.items
      .map(
        ([name, note], ri) => `  <text x="${x}" y="${242 + ri * 46}" class="sans" font-size="16" font-weight="600" fill="${t.text}">${esc(name)}</text>
  <text x="${x}" y="${260 + ri * 46}" class="sans" font-size="11" fill="${t.muted}">${esc(note)}</text>`
      )
      .join('\n');
    return `${head}\n${rows}`;
  })
  .join('\n')}
</svg>
`;

for (const [name, theme] of Object.entries(themes)) {
  writeFileSync(join(root, 'assets', `skills-${name}.svg`), card(theme));
}

console.log(`skills: ${stacks.length} stacks, ${total} tools -> assets/skills-*.svg`);
