// Generates the About, Stack board and Now section cards.
// Run after copy changes: node scripts/generate-sections.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets');
mkdirSync(out, { recursive: true });

const portrait = readFileSync(join(out, 'portrait.jpg')).toString('base64');

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const themes = {
  dark: {
    bg: '#121316', surface: '#0e0f12', card: '#17181c', border: '#26282d',
    text: '#f0eee9', muted: '#9a9ca3', dim: '#6b6e75',
    accent: '#e0603f', accent2: '#d9a441', sage: '#7d9b92',
    grid: '#ffffff', gridOpacity: '0.035', glow: '0.14',
  },
  light: {
    bg: '#f7efdd', surface: '#fbf5e7', card: '#f1e7d1', border: '#d9c8a6',
    text: '#292721', muted: '#6d675f', dim: '#938b7d',
    accent: '#b54a2c', accent2: '#8a6a25', sage: '#4f6f69',
    grid: '#292721', gridOpacity: '0.055', glow: '0.12',
  },
};

const about = (t) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="360" viewBox="0 0 1200 360" fill="none" role="img" aria-labelledby="title desc">
  <title id="title">About Aayush Neupane — portrait, location and freelance status</title>
  <desc id="desc">A designed about card with a portrait of Aayush Neupane, the line "Turning ideas into things people can actually use", his aliases, location, timezone and open-for-freelance status.</desc>
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .serif { font-family: Georgia, "Times New Roman", serif; }
    .sans { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
    .spin { animation: spin 34s linear infinite; transform-origin: 190px 180px; }
    .orbit { animation: spin 16s linear infinite reverse; transform-origin: 190px 180px; }
    .orbit-dot { animation: spin 20s linear infinite; transform-origin: 190px 180px; }
    .pulse { animation: pulse 2.6s ease-out infinite; transform-box: fill-box; transform-origin: center; }
    .pulse-dot { animation: pulseDot 2.6s ease-out infinite; }
    .drift { animation: drift 22s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center; }
    .float { animation: float 7s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes spin { to { transform: rotate(360deg); } }
    @keyframes pulse { 0% { opacity: .55; transform: scale(.7); } 70%,100% { opacity: 0; transform: scale(2.4); } }
    @keyframes pulseDot { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
    @keyframes drift { from { transform: translate(0,0) scale(1); } to { transform: translate(26px,-14px) scale(1.08); } }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
    @media (prefers-reduced-motion: reduce) {
      .spin, .orbit, .orbit-dot, .pulse, .pulse-dot, .drift, .float { animation: none; }
    }
  </style>
  <defs>
    <clipPath id="cardClip"><rect x=".5" y=".5" width="1199" height="359" rx="18" /></clipPath>
    <clipPath id="photoClip"><circle cx="190" cy="180" r="118" /></clipPath>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="${t.grid}" stroke-opacity="${t.gridOpacity}" />
    </pattern>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="${t.glow}" />
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette" cx="0.5" cy="0.5" r="0.5">
      <stop offset=".62" stop-color="${t.bg}" stop-opacity="0" />
      <stop offset="1" stop-color="${t.bg}" stop-opacity=".6" />
    </radialGradient>
  </defs>

  <rect x=".5" y=".5" width="1199" height="359" rx="18" fill="${t.bg}" stroke="${t.border}" />
  <g clip-path="url(#cardClip)">
    <rect width="1200" height="360" fill="url(#grid)" />
    <g class="drift"><ellipse cx="190" cy="180" rx="300" ry="230" fill="url(#glow)" /></g>
    <path d="M352 64v232" stroke="${t.border}" />
  </g>

  <circle cx="190" cy="180" r="140" stroke="${t.border}" />
  <circle cx="190" cy="180" r="134" stroke="${t.accent}" stroke-opacity=".3" stroke-dasharray="3 11" class="spin" />
  <circle cx="190" cy="180" r="140" stroke="${t.accent}" stroke-width="1.4" stroke-linecap="round" stroke-dasharray="90 790" class="orbit" />
  <circle cx="190" cy="180" r="118" fill="${t.card}" />
  <image x="72" y="62" width="236" height="236" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClip)" href="data:image/jpeg;base64,${portrait}" />
  <circle cx="190" cy="180" r="118" fill="url(#vignette)" />
  <circle cx="190" cy="180" r="118" stroke="${t.text}" stroke-opacity=".14" />
  <g class="orbit-dot"><circle cx="190" cy="40" r="3.5" fill="${t.accent}" /></g>
  <g class="float"><path d="M330 84h14M337 77v14" stroke="${t.accent}" stroke-opacity=".6" /></g>
  <g class="float" style="animation-delay:-3s"><path d="M44 250h10M49 245v10" stroke="${t.dim}" stroke-opacity=".6" /></g>

  <text x="368" y="84" class="mono" font-size="10.5" letter-spacing="3" fill="${t.accent}">ABOUT / 01</text>
  <text x="366" y="150" class="serif" font-size="44" letter-spacing="-.8" fill="${t.text}">Turning ideas into things</text>
  <text x="366" y="202" class="serif" font-size="44" letter-spacing="-.8" fill="${t.text}">people can actually use.</text>
  <path d="M368 224h48" stroke="${t.accent}" stroke-width="2" />

  <text x="368" y="256" class="mono" font-size="10.5" letter-spacing="1.6" fill="${t.muted}">AAYUSH NEUPANE · AAYUSH NP · AAYUSHNP</text>

  <g>
    <rect x="368" y="276" width="150" height="28" rx="14" fill="${t.card}" stroke="${t.border}" />
    <text x="382" y="294" class="mono" font-size="8.5" letter-spacing="1.4" fill="${t.muted}">JHAPA, NEPAL</text>
    <rect x="530" y="276" width="120" height="28" rx="14" fill="${t.card}" stroke="${t.border}" />
    <text x="544" y="294" class="mono" font-size="8.5" letter-spacing="1.4" fill="${t.muted}">UTC+05:45</text>
    <rect x="662" y="276" width="178" height="28" rx="14" fill="${t.card}" stroke="${t.border}" />
    <circle cx="678" cy="290" r="3.2" fill="${t.accent}" />
    <circle cx="678" cy="290" r="3.2" fill="none" stroke="${t.accent}" stroke-width="1.1" class="pulse" />
    <text x="690" y="294" class="mono" font-size="8.5" letter-spacing="1.4" fill="${t.accent}">OPEN FOR FREELANCE</text>
  </g>

  <path d="M48 318h84" stroke="${t.accent}" stroke-opacity=".4" />
  <text x="48" y="312" class="mono" font-size="9" letter-spacing="1.8" fill="${t.dim}">27.03°N / 87.87°E</text>
  <text x="1152" y="312" class="mono" font-size="9" letter-spacing="1.8" fill="${t.dim}" text-anchor="end">AAYUSHNP.COM ↗</text>
</svg>
`;

const groups = [
  {
    n: '01',
    name: 'Frontend',
    icon: 'code',
    items: [
      ['React', 'Home base'],
      ['TypeScript', 'Mistakes caught early'],
      ['Next.js', 'SEO and speed'],
      ['Tailwind CSS', 'I think in utilities'],
      ['Framer Motion', 'Motion that feels right'],
      ['GSAP', 'Scroll choreography'],
    ],
  },
  {
    n: '02',
    name: 'Backend & Data',
    icon: 'data',
    items: [
      ['Node.js', 'APIs, scripts, realtime'],
      ['Express', 'Small, fast servers'],
      ['PostgreSQL', 'Where data lives'],
      ['Supabase', 'Auth + Postgres'],
      ['Prisma', 'Typed queries'],
      ['Neon', 'Serverless Postgres'],
    ],
  },
  {
    n: '03',
    name: 'Tools',
    icon: 'tool',
    items: [
      ['Git', 'Commit early, often'],
      ['Vite', 'Instant reloads'],
      ['Figma', 'Layouts before code'],
      ['Linux', 'Daily driver'],
      ['Docker', 'Reproducible environments'],
      ['Cloudflare', 'Where this site lives'],
    ],
  },
  {
    n: '04',
    name: 'Games & Hardware',
    icon: 'play',
    items: [
      ['Unity / C#', 'Game-dev era'],
      ['Three.js', '3D on the web'],
      ['Python', 'Scripts and automation'],
      ['ESP32 / IoT', 'Hardware that blinks'],
      ['tldraw', 'Infinite whiteboards'],
      ['Recharts', 'Data worth seeing'],
    ],
  },
];

const icon = (name, t, x, y) => {
  const paths = {
    code: `<path d="M9 7L4 12l5 5M15 7l5 5-5 5" />`,
    data: `<ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />`,
    tool: `<path d="M14.5 6.5a4 4 0 0 0-5.2 5.2L5 16l3 3 4.3-4.3a4 4 0 0 0 5.2-5.2l-2.4 2.4-2.4-2.4z" />`,
    play: `<rect x="4" y="8" width="16" height="9" rx="4.5" /><path d="M8 11v3M6.5 12.5h3" /><circle cx="16" cy="12" r=".8" /><circle cx="18" cy="14" r=".8" />`,
  };
  return `<g transform="translate(${x} ${y})" stroke="${t.accent}" stroke-opacity=".55" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</g>`;
};

const stackBoard = (t) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="560" viewBox="0 0 1200 560" fill="none" role="img" aria-label="Stack: Frontend — React, TypeScript, Next.js, Tailwind CSS, Framer Motion, GSAP. Backend and data — Node.js, Express, PostgreSQL, Supabase, Prisma, Neon. Tools — Git, Vite, Figma, Linux, Docker, Cloudflare. Games and hardware — Unity / C#, Three.js, Python, ESP32 / IoT, tldraw, Recharts.">
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .serif { font-family: Georgia, "Times New Roman", serif; }
    .sans { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
    .pulse { animation: pulse 2.8s ease-out infinite; transform-box: fill-box; transform-origin: center; }
    .pulse-dot { animation: pulseDot 2.8s ease-out infinite; }
    .scan { animation: scan 11s cubic-bezier(.45,.05,.25,1) infinite; }
    .float { animation: float 6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes pulse { 0% { opacity: .55; transform: scale(.7); } 70%,100% { opacity: 0; transform: scale(2.6); } }
    @keyframes pulseDot { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
    @keyframes scan { 0%, 55% { transform: translateX(0); opacity: 0; } 62% { opacity: .6; } 86%, 100% { transform: translateX(1200px); opacity: 0; } }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
    @media (prefers-reduced-motion: reduce) { .pulse, .pulse-dot, .scan, .float { animation: none; } }
  </style>
  <defs>
    <clipPath id="boardClip"><rect x=".5" y=".5" width="1199" height="559" rx="18" /></clipPath>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M40 0H0V40" fill="none" stroke="${t.grid}" stroke-opacity="${t.gridOpacity}" />
    </pattern>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${t.accent}" stop-opacity=".1" />
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="scanGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="0" />
      <stop offset=".5" stop-color="${t.accent}" stop-opacity=".06" />
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0" />
    </linearGradient>
  </defs>

  <rect x=".5" y=".5" width="1199" height="559" rx="18" fill="${t.bg}" stroke="${t.border}" />
  <g clip-path="url(#boardClip)">
    <rect width="1200" height="560" fill="url(#grid)" />
    <ellipse cx="1080" cy="30" rx="300" ry="180" fill="url(#glow)" />
    <rect x="-140" y="0" width="140" height="560" fill="url(#scanGrad)" class="scan" />
  </g>

  <rect x="48" y="36" width="6" height="6" fill="${t.accent}" />
  <text x="66" y="43" class="mono" font-size="11" letter-spacing="2.8" fill="${t.text}">STACK / 2026</text>
  <text x="1152" y="43" class="mono" font-size="9" letter-spacing="1.8" fill="${t.dim}" text-anchor="end">24 TOOLS · FOUR LAYERS</text>
  <line x1="48" y1="66" x2="1152" y2="66" stroke="${t.border}" />
  <g class="float"><path d="M1120 40h12M1126 34v12" stroke="${t.dim}" stroke-opacity=".5" /></g>

  ${groups
    .map((g, gi) => {
      const x = 48 + gi * 288;
      const items = g.items
        .map(
          ([name, sub], i) => `
    <text x="${x}" y="${184 + i * 54}" class="sans" font-size="16.5" font-weight="600" fill="${t.text}">${esc(name)}</text>
    <text x="${x}" y="${200 + i * 54}" class="mono" font-size="9" letter-spacing=".4" fill="${t.muted}">${esc(sub)}</text>
    <line x1="${x}" y1="${218 + i * 54}" x2="${x + 240}" y2="${218 + i * 54}" stroke="${t.border}" />`
        )
        .join('');
      return `<g>
    <rect x="${x}" y="94" width="6" height="6" fill="${t.accent}" />
    <circle cx="${x + 3}" cy="97" r="3" fill="none" stroke="${t.accent}" stroke-width="1.1" class="pulse" style="animation-delay:${gi * -.6}s" />
    <text x="${x + 16}" y="103" class="mono" font-size="9.5" letter-spacing="2" fill="${t.accent}">${g.n}</text>
    <text x="${x - 2}" y="136" class="serif" font-size="24" letter-spacing="-.3" fill="${t.text}">${esc(g.name)}</text>
    ${icon(g.icon, t, x + 214, 84)}
    <line x1="${x}" y1="154" x2="${x + 44}" y2="154" stroke="${t.accent}" stroke-width="2" />
    ${items}
  </g>`;
    })
    .join('\n  ')}

  <line x1="48" y1="516" x2="1152" y2="516" stroke="${t.border}" />
  <text x="48" y="542" class="mono" font-size="9" letter-spacing="1.6" fill="${t.dim}">THE TOOLS THAT KEEP SHOWING UP IN MY REPOS</text>
  <text x="1152" y="542" class="mono" font-size="9" letter-spacing="1.6" fill="${t.dim}" text-anchor="end">REACT → UNITY → ESP32</text>
</svg>
`;

const aperture = (t) => {
  const blades = Array.from({ length: 6 }, (_, i) => {
    const a = (i * 60 * Math.PI) / 180;
    const x = (Math.cos(a) * 14).toFixed(2);
    const y = (Math.sin(a) * 14).toFixed(2);
    return `<path d="M0 0L${x} ${y}" stroke="${t.accent}" stroke-opacity=".45" />`;
  }).join('');
  return `<g transform="translate(1088 172)">
    <circle r="26" stroke="${t.accent}" stroke-opacity=".2" />
    <circle r="20" stroke="${t.accent}" stroke-opacity=".35" />
    <g class="aperture">${blades}</g>
    <circle r="5" fill="${t.accent}" fill-opacity=".3" />
  </g>`;
};

const now = (t) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="300" viewBox="0 0 1200 300" fill="none" role="img" aria-labelledby="title desc">
  <title id="title">Now — shipping Sajilo Damak, learning offensive security, photographing Jhapa</title>
  <desc id="desc">Current focus card: shipping Sajilo Damak, a services marketplace; learning offensive-security basics; off the clock, photography around Jhapa. Open for freelance, replies within about 24 hours.</desc>
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .serif { font-family: Georgia, "Times New Roman", serif; }
    .sans { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
    .pulse { animation: pulse 2.6s ease-out infinite; transform-box: fill-box; transform-origin: center; }
    .pulse-dot { animation: pulseDot 2.6s ease-out infinite; }
    .blink { animation: blink 1.2s steps(1) infinite; }
    .aperture { animation: aperture 22s linear infinite; transform-origin: 0 0; }
    .shimmer { animation: shimmer 4.5s ease-in-out infinite; }
    .drift { animation: drift 20s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center; }
    @keyframes pulse { 0% { opacity: .55; transform: scale(.7); } 70%,100% { opacity: 0; transform: scale(2.5); } }
    @keyframes pulseDot { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
    @keyframes blink { 0%,49% { opacity: 1; } 50%,100% { opacity: 0; } }
    @keyframes aperture { to { transform: rotate(360deg); } }
    @keyframes shimmer { 0%,100% { opacity: .55; } 50% { opacity: 1; } }
    @keyframes drift { from { transform: translate(0,0) scale(1); } to { transform: translate(30px,-12px) scale(1.1); } }
    @media (prefers-reduced-motion: reduce) { .pulse, .pulse-dot, .blink, .aperture, .shimmer, .drift { animation: none; } .blink { opacity: 1; } }
  </style>
  <defs>
    <clipPath id="cardClip"><rect x=".5" y=".5" width="1199" height="299" rx="18" /></clipPath>
    <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1" fill="${t.grid}" fill-opacity=".08" />
    </pattern>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${t.accent}" stop-opacity=".12" />
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="bar" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${t.accent}" />
      <stop offset="1" stop-color="${t.accent2}" />
    </linearGradient>
  </defs>

  <rect x=".5" y=".5" width="1199" height="299" rx="18" fill="${t.bg}" stroke="${t.border}" />
  <g clip-path="url(#cardClip)">
    <rect width="1200" height="300" fill="url(#dots)" />
    <g class="drift"><ellipse cx="1030" cy="250" rx="300" ry="170" fill="url(#glow)" /></g>
  </g>

  <rect x="48" y="36" width="6" height="6" fill="${t.accent}" />
  <text x="66" y="43" class="mono" font-size="11" letter-spacing="2.8" fill="${t.text}">NOW / DEC 2026</text>
  <text x="1152" y="43" class="mono" font-size="9" letter-spacing="1.8" fill="${t.dim}" text-anchor="end">JHAPA, NEPAL · UTC+05:45</text>
  <line x1="48" y1="66" x2="1152" y2="66" stroke="${t.border}" />

  <line x1="408" y1="88" x2="408" y2="218" stroke="${t.border}" />
  <line x1="792" y1="88" x2="792" y2="218" stroke="${t.border}" />

  <g>
    <text x="48" y="98" class="mono" font-size="9" letter-spacing="2" fill="${t.accent}">SHIPPING</text>
    <text x="48" y="134" class="serif" font-size="26" letter-spacing="-.4" fill="${t.text}">Sajilo Damak</text>
    <text x="48" y="158" class="sans" font-size="11.5" fill="${t.muted}">a services marketplace for Damak</text>
    <rect x="48" y="180" width="300" height="4" rx="2" fill="${t.border}" />
    <rect x="48" y="180" width="216" height="4" rx="2" fill="url(#bar)" />
    <circle cx="264" cy="182" r="4" fill="${t.accent}" class="shimmer" />
    <text x="48" y="204" class="mono" font-size="8" letter-spacing="1.2" fill="${t.dim}">IN PROGRESS · 72%</text>
  </g>

  <g>
    <text x="432" y="98" class="mono" font-size="9" letter-spacing="2" fill="${t.accent}">LEARNING</text>
    <text x="432" y="134" class="serif" font-size="26" letter-spacing="-.4" fill="${t.text}">Offensive security</text>
    <text x="432" y="158" class="sans" font-size="11.5" fill="${t.muted}">labs · notes · fundamentals</text>
    <rect x="432" y="176" width="300" height="30" rx="6" fill="${t.card}" stroke="${t.border}" />
    <text x="446" y="195" class="mono" font-size="8.5" fill="${t.dim}">$ next →</text>
    <text x="500" y="195" class="mono" font-size="8.5" fill="${t.muted}">web fundamentals</text>
    <rect x="590" y="184" width="5" height="10" fill="${t.accent}" class="blink" />
    <text x="432" y="220" class="mono" font-size="8" letter-spacing="1.2" fill="${t.dim}">ALWAYS A STUDENT</text>
  </g>

  <g>
    <text x="816" y="98" class="mono" font-size="9" letter-spacing="2" fill="${t.accent}">OFF THE CLOCK</text>
    <text x="816" y="134" class="serif" font-size="26" letter-spacing="-.4" fill="${t.text}">Photography</text>
    <text x="816" y="158" class="sans" font-size="11.5" fill="${t.muted}">streets, skies and gardens around Jhapa</text>
    <text x="816" y="204" class="mono" font-size="8" letter-spacing="1.2" fill="${t.dim}">ONE FRAME AT A TIME</text>
    ${aperture(t)}
  </g>

  <line x1="48" y1="238" x2="1152" y2="238" stroke="${t.border}" />
  <circle cx="52" cy="266" r="3.2" fill="${t.accent}" />
  <circle cx="52" cy="266" r="3.2" fill="none" stroke="${t.accent}" stroke-width="1.1" class="pulse" />
  <text x="64" y="270" class="mono" font-size="8.5" letter-spacing="1.6" fill="${t.muted}">OPEN FOR FREELANCE · REPLIES ~24H</text>
  <text x="1152" y="270" class="mono" font-size="9" letter-spacing="1.6" fill="${t.accent}" text-anchor="end">AAYUSHNP.COM ↗</text>
</svg>
`;

for (const [name, t] of Object.entries(themes)) {
  writeFileSync(join(out, `about-${name}.svg`), about(t));
  writeFileSync(join(out, `stack-board-${name}.svg`), stackBoard(t));
  writeFileSync(join(out, `now-${name}.svg`), now(t));
}

console.log('generated about, stack board and now -> assets/');
