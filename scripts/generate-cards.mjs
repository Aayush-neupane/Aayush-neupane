// Generates the animated project cards used by the profile README.
// Run after editing the project list: node scripts/generate-cards.mjs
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
    domain: 'pana.aayushnp.com',
    desc: [
      'Zero-code website builder: pick a designed',
      'site, drop in content, tune variants, publish',
      'in minutes.',
    ],
    stack: 'NEXT.JS · REACT · TYPESCRIPT · PRISMA',
    preview: 'pana',
  },
  {
    id: '7',
    category: 'MARKETPLACE',
    title: 'Sajilo Damak',
    domain: 'sajilodamak.com',
    desc: [
      'Damak-only services marketplace: verified pros,',
      'direct booking, quote requests and ward-level',
      'coverage.',
    ],
    stack: 'REACT · TYPESCRIPT · EXPRESS · POSTGRESQL',
    preview: 'sajilo',
  },
  {
    id: '1',
    category: 'CLIENT WORK',
    title: 'Crystal Cabin',
    domain: 'crystalcabindetailing.ca',
    desc: [
      'Booking site for a Canadian detailing business:',
      'packages, a proof-of-work gallery, and a',
      'scheduling flow.',
    ],
    stack: 'REACT · TYPESCRIPT · NODE.JS · GSAP',
    preview: 'crystal',
  },
  {
    id: '3',
    category: 'ED-TECH',
    title: 'Excurion',
    domain: 'excurion.com',
    desc: [
      'Virtual classroom with live lessons and an',
      'infinite collaborative whiteboard, built to',
      'stay out of the way.',
    ],
    stack: 'REACT · TYPESCRIPT · TLDRAW',
    preview: 'excurion',
  },
  {
    id: '9',
    category: 'GAME / 3D',
    title: 'AURORA Cube',
    domain: 'cube-sim.aayushnp.com',
    desc: [
      'Interactive 3D Rubik’s Cube studio: scrambles,',
      'step-by-step solve guide, timer and statistics.',
    ],
    stack: 'REACT · THREE.JS · TYPESCRIPT · ZUSTAND',
    preview: 'aurora',
  },
  {
    id: '114',
    category: 'TOOL',
    title: 'Signature',
    domain: 'signature.aayushnp.com',
    desc: [
      'Draw a signature, download a cropped,',
      'transparent PNG. Everything stays local.',
    ],
    stack: 'CANVAS · VANILLA JS',
    preview: 'signature',
  },
];

const themes = {
  dark: {
    bg: '#121316',
    surface: '#0e0f12',
    card: '#17181c',
    border: '#26282d',
    text: '#f0eee9',
    muted: '#9a9ca3',
    dim: '#6b6e75',
    accent: '#e0603f',
    accent2: '#d9a441',
    sage: '#7d9b92',
  },
  light: {
    bg: '#f7efdd',
    surface: '#fbf5e7',
    card: '#f1e7d1',
    border: '#d9c8a6',
    text: '#292721',
    muted: '#6d675f',
    dim: '#938b7d',
    accent: '#b54a2c',
    accent2: '#8a6a25',
    sage: '#4f6f69',
  },
};

const esc = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

const previews = {
  pana: (t) => `
    <rect x="46" y="64" width="40" height="136" rx="5" fill="${t.card}" stroke="${t.border}" />
    <rect x="56" y="76" width="20" height="14" rx="3" fill="${t.accent}" fill-opacity=".75" />
    <rect x="56" y="98" width="20" height="14" rx="3" fill="${t.text}" fill-opacity=".12" />
    <rect x="56" y="120" width="20" height="14" rx="3" fill="${t.text}" fill-opacity=".12" />
    <rect x="56" y="142" width="20" height="14" rx="3" fill="${t.text}" fill-opacity=".12" />
    <rect x="56" y="170" width="20" height="20" rx="10" fill="${t.card}" stroke="${t.border}" />
    <path d="M66 176v8M62 180h8" stroke="${t.accent}" stroke-width="1.2" />

    <rect x="98" y="64" width="296" height="136" rx="5" fill="${t.card}" stroke="${t.border}" />
    <line x1="98" y1="84" x2="394" y2="84" stroke="${t.border}" />
    <circle cx="110" cy="74" r="2" fill="${t.accent}" />
    <rect x="118" y="72" width="24" height="4" rx="2" fill="${t.text}" fill-opacity=".14" />
    <rect x="330" y="72" width="18" height="4" rx="2" fill="${t.text}" fill-opacity=".1" />
    <rect x="354" y="72" width="18" height="4" rx="2" fill="${t.text}" fill-opacity=".1" />

    <rect x="114" y="96" width="130" height="12" rx="3" fill="${t.text}" fill-opacity=".2" />
    <rect x="114" y="114" width="96" height="7" rx="3" fill="${t.text}" fill-opacity=".1" />
    <rect x="114" y="127" width="112" height="7" rx="3" fill="${t.text}" fill-opacity=".1" />
    <rect x="114" y="148" width="54" height="14" rx="7" fill="${t.accent}" />
    <text x="141" y="158" class="mono" font-size="6" letter-spacing=".8" fill="${t.bg}" text-anchor="middle">PUBLISH</text>

    <rect x="252" y="92" width="130" height="72" rx="4" fill="${t.accent}" fill-opacity=".08" stroke="${t.accent}" stroke-opacity=".55" stroke-dasharray="3 3" />
    <path d="M266 152l20-28 14 18 12-12 20 22z" fill="${t.accent}" fill-opacity=".35" />
    <circle cx="300" cy="110" r="7" fill="${t.accent}" fill-opacity=".5" />

    <g class="float">
      <path d="M276 154l0 15 4.5-4 3 6.5 3-1.4-3-6.3h6z" fill="${t.text}" stroke="${t.card}" stroke-width="1" />
      <rect x="288" y="164" width="30" height="11" rx="5.5" fill="${t.accent}" />
      <text x="303" y="172" class="mono" font-size="6" fill="${t.bg}" text-anchor="middle">DRAG</text>
    </g>

    <rect x="406" y="64" width="146" height="136" rx="5" fill="${t.card}" stroke="${t.border}" />
    <text x="418" y="80" class="mono" font-size="6.5" letter-spacing="1.4" fill="${t.dim}">STYLE</text>
    <rect x="418" y="88" width="20" height="20" rx="4" fill="${t.accent}" />
    <rect x="442" y="88" width="20" height="20" rx="4" fill="${t.accent2}" />
    <rect x="466" y="88" width="20" height="20" rx="4" fill="${t.sage}" />
    <rect x="490" y="88" width="20" height="20" rx="4" fill="${t.text}" fill-opacity=".18" />
    <rect x="416" y="86" width="24" height="24" rx="6" fill="none" stroke="${t.accent}" stroke-opacity=".7" />

    <text x="418" y="128" class="mono" font-size="6" fill="${t.dim}">RADIUS</text>
    <line x1="418" y1="138" x2="532" y2="138" stroke="${t.border}" />
    <circle cx="458" cy="138" r="3.5" fill="${t.accent}" />
    <text x="418" y="154" class="mono" font-size="6" fill="${t.dim}">SPACE</text>
    <line x1="418" y1="164" x2="532" y2="164" stroke="${t.border}" />
    <circle cx="500" cy="164" r="3.5" fill="${t.accent}" />
    <rect x="418" y="176" width="76" height="16" rx="8" fill="${t.accent}" fill-opacity=".14" />
    <text x="456" y="187" class="mono" font-size="6.5" letter-spacing="1" fill="${t.accent}" text-anchor="middle">VARIANT B</text>
  `,

  sajilo: (t) => `
    <rect x="46" y="64" width="330" height="26" rx="13" fill="${t.card}" stroke="${t.border}" />
    <circle cx="62" cy="77" r="4.5" fill="none" stroke="${t.dim}" stroke-width="1.3" />
    <line x1="65.5" y1="80.5" x2="69" y2="84" stroke="${t.dim}" stroke-width="1.3" />
    <text x="78" y="81" class="mono" font-size="7" letter-spacing=".6" fill="${t.muted}">plumber in damak</text>
    <rect x="198" y="70" width="5" height="12" fill="${t.accent}" class="blink" />
    <rect x="338" y="70" width="26" height="14" rx="7" fill="${t.accent}" />
    <text x="351" y="79.5" class="mono" font-size="6" fill="${t.bg}" text-anchor="middle">GO</text>

    ${[
      { x: 46, label: 'Plumbing', tag: 'BOOK', hot: false },
      { x: 162, label: 'Electrical', tag: 'TOP', hot: true },
      { x: 278, label: 'Cleaning', tag: 'NEW', hot: false },
    ]
      .map(
        (c) => `
    <rect x="${c.x}" y="104" width="108" height="66" rx="6" fill="${t.card}" stroke="${c.hot ? t.accent : t.border}" stroke-opacity="${c.hot ? '.8' : '1'}" />
    <circle cx="${c.x + 18}" cy="122" r="9" fill="${c.hot ? t.accent : t.text}" fill-opacity="${c.hot ? '.18' : '.08'}" />
    <path d="M${c.x + 14} 122h8M${c.x + 18} 118v8" stroke="${c.hot ? t.accent : t.dim}" stroke-width="1.4" />
    <text x="${c.x + 34}" y="120" class="mono" font-size="6.4" letter-spacing=".6" fill="${t.muted}">${c.label.toUpperCase()}</text>
    <rect x="${c.x + 14}" y="138" width="64" height="4" rx="2" fill="${t.text}" fill-opacity=".1" />
    <rect x="${c.x + 14}" y="148" width="46" height="4" rx="2" fill="${t.text}" fill-opacity=".07" />
    <rect x="${c.x + 14}" y="158" width="34" height="8" rx="4" fill="${c.hot ? t.accent : t.text}" fill-opacity="${c.hot ? '.16' : '.06'}" />
    <text x="${c.x + 31}" y="164" class="mono" font-size="5" letter-spacing=".8" fill="${c.hot ? t.accent : t.dim}" text-anchor="middle">${c.tag}</text>
    `
      )
      .join('')}

    <rect x="400" y="64" width="152" height="136" rx="6" fill="${t.card}" stroke="${t.border}" />
    <path d="M400 92h152M400 120h152M400 148h152M432 64v136M464 64v136M496 64v136M528 64v136" stroke="${t.text}" stroke-opacity=".05" />
    <path d="M414 176c18-20 34-18 42-38s30-28 52-30 28 14 34 32" fill="none" stroke="${t.accent}" stroke-opacity=".45" stroke-width="1.2" stroke-dasharray="3 4" />
    <g class="float">
      <circle cx="474" cy="112" r="12" fill="${t.accent}" fill-opacity=".14" />
      <circle cx="474" cy="112" r="12" fill="none" stroke="${t.accent}" stroke-opacity=".35" class="ping" />
      <path d="M474 98c-6.6 0-12 5.2-12 11.7 0 8.4 12 19.3 12 19.3s12-10.9 12-19.3c0-6.5-5.4-11.7-12-11.7z" fill="${t.accent}" />
      <circle cx="474" cy="110" r="4" fill="${t.surface}" />
    </g>
    <text x="476" y="148" class="mono" font-size="7" letter-spacing="1.4" fill="${t.muted}" text-anchor="middle">DAMAK</text>
    <rect x="414" y="164" width="84" height="18" rx="9" fill="${t.card}" stroke="${t.border}" />
    <circle cx="426" cy="173" r="2.5" fill="${t.sage}" />
    <text x="436" y="176" class="mono" font-size="5.6" letter-spacing=".8" fill="${t.muted}">VERIFIED PROS</text>
  `,

  crystal: (t) => `
    <path d="M46 200L190 64M110 212L254 64M174 212L318 64M238 212L382 64M302 212L446 64M366 212L510 64M430 212L574 64" stroke="${t.text}" stroke-opacity=".035" />
    <text x="48" y="78" class="mono" font-size="6.5" letter-spacing="1.6" fill="${t.dim}">CRYSTAL CABIN — DETAILING</text>
    <g>
      <path d="M150 176c0-9 7-16 16-16h20l22-28c3-4 8-6 13-6h82c6 0 11 2 15 7l20 27h28c14 0 25 11 25 25v5c0 6-5 10-11 10H161c-6 0-11-5-11-11z" fill="${t.text}" fill-opacity=".07" stroke="${t.text}" stroke-opacity=".24" />
      <path d="M214 132l17-22c2-3 5-4 8-4h30v26z" fill="${t.surface}" stroke="${t.text}" stroke-opacity=".18" />
      <path d="M280 106h26c3 0 6 1 8 4l16 22h-50z" fill="${t.surface}" stroke="${t.text}" stroke-opacity=".18" />
      <line x1="161" y1="160" x2="499" y2="160" stroke="${t.text}" stroke-opacity=".1" />
      <circle cx="214" cy="188" r="17" fill="${t.surface}" stroke="${t.text}" stroke-opacity=".26" />
      <circle cx="214" cy="188" r="7" fill="${t.text}" fill-opacity=".2" />
      <circle cx="452" cy="188" r="17" fill="${t.surface}" stroke="${t.text}" stroke-opacity=".26" />
      <circle cx="452" cy="188" r="7" fill="${t.text}" fill-opacity=".2" />
      <rect x="476" y="154" width="22" height="8" rx="4" fill="${t.accent}" fill-opacity=".55" />
      <rect x="484" y="98" width="10" height="5" rx="2.5" fill="${t.accent}" fill-opacity=".6" />
    </g>
    <g class="shine-car">
      <path d="M210 158l46-52h22l-52 58z" fill="${t.text}" fill-opacity=".06" />
      <path d="M300 158l34-42h12l-30 42z" fill="${t.text}" fill-opacity=".05" />
    </g>
    <g class="twinkle">
      <path d="M186 84l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="${t.accent2}" />
    </g>
    <g class="twinkle t2">
      <path d="M512 78l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z" fill="${t.accent}" />
    </g>
    <g class="twinkle t3">
      <path d="M528 148l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${t.sage}" />
    </g>

    <rect x="424" y="64" width="126" height="62" rx="7" fill="${t.card}" stroke="${t.border}" />
    <text x="438" y="82" class="mono" font-size="6" letter-spacing="1.4" fill="${t.accent}">FULL DETAIL</text>
    <text x="438" y="98" class="serif" font-size="16" fill="${t.text}">$180</text>
    <rect x="438" y="106" width="58" height="10" rx="5" fill="${t.accent}" />
    <text x="467" y="113.5" class="mono" font-size="5.4" letter-spacing=".8" fill="${t.bg}" text-anchor="middle">BOOK NOW</text>

    <text x="48" y="192" class="mono" font-size="6" letter-spacing="1.4" fill="${t.dim}">CERAMIC · PAINT · INTERIOR</text>
  `,

  excurion: (t) => `
    <rect x="46" y="64" width="340" height="136" rx="6" fill="${t.card}" stroke="${t.border}" />
    <path d="M46 92h340M46 120h340M46 148h340M78 64v136M110 64v136M142 64v136M174 64v136M206 64v136M238 64v136M270 64v136M302 64v136M334 64v136M366 64v136" stroke="${t.text}" stroke-opacity=".04" />

    <g transform="rotate(-3 113 119)">
      <rect x="76" y="90" width="74" height="58" rx="3" fill="${t.accent}" fill-opacity=".16" stroke="${t.accent}" stroke-opacity=".4" />
      <rect x="86" y="102" width="48" height="4" rx="2" fill="${t.accent}" fill-opacity=".6" />
      <rect x="86" y="112" width="54" height="3" rx="1.5" fill="${t.text}" fill-opacity=".16" />
      <rect x="86" y="120" width="40" height="3" rx="1.5" fill="${t.text}" fill-opacity=".12" />
    </g>
    <g transform="rotate(2 198 102)">
      <rect x="166" y="76" width="64" height="52" rx="3" fill="${t.accent2}" fill-opacity=".16" stroke="${t.accent2}" stroke-opacity=".4" />
      <rect x="176" y="88" width="38" height="4" rx="2" fill="${t.accent2}" fill-opacity=".6" />
      <rect x="176" y="98" width="44" height="3" rx="1.5" fill="${t.text}" fill-opacity=".16" />
    </g>
    <g transform="rotate(-2 282 124)">
      <rect x="246" y="96" width="72" height="56" rx="3" fill="${t.sage}" fill-opacity=".16" stroke="${t.sage}" stroke-opacity=".4" />
      <rect x="256" y="108" width="46" height="4" rx="2" fill="${t.sage}" fill-opacity=".65" />
      <rect x="256" y="118" width="50" height="3" rx="1.5" fill="${t.text}" fill-opacity=".16" />
      <rect x="256" y="126" width="34" height="3" rx="1.5" fill="${t.text}" fill-opacity=".12" />
    </g>

    <circle cx="212" cy="172" r="15" fill="${t.accent}" />
    <circle cx="212" cy="172" r="15" fill="none" stroke="${t.accent}" class="pulse" />
    <path d="M208 165l11 7-11 7z" fill="${t.bg}" />

    <g class="cur-a">
      <path d="M126 148l0 14 4-3.6 2.8 6 2.8-1.3-2.8-5.9h5.6z" fill="${t.text}" stroke="${t.card}" stroke-width=".8" />
      <rect x="136" y="157" width="18" height="9" rx="4.5" fill="${t.accent}" />
      <text x="145" y="164" class="mono" font-size="5" fill="${t.bg}" text-anchor="middle">AY</text>
    </g>
    <g class="cur-b">
      <path d="M318 130l0 14 4-3.6 2.8 6 2.8-1.3-2.8-5.9h5.6z" fill="${t.text}" stroke="${t.card}" stroke-width=".8" />
      <rect x="328" y="139" width="18" height="9" rx="4.5" fill="${t.accent2}" />
      <text x="337" y="146" class="mono" font-size="5" fill="${t.bg}" text-anchor="middle">MS</text>
    </g>

    <rect x="400" y="64" width="152" height="136" rx="6" fill="${t.card}" stroke="${t.border}" />
    <text x="414" y="82" class="mono" font-size="6.5" letter-spacing="1.4" fill="${t.dim}">IN THIS ROOM</text>
    <rect x="496" y="70" width="42" height="16" rx="8" fill="${t.accent}" fill-opacity=".14" />
    <circle cx="506" cy="78" r="2.5" fill="${t.accent}" />
    <circle cx="506" cy="78" r="2.5" fill="none" stroke="${t.accent}" class="pulse" />
    <text x="514" y="81" class="mono" font-size="5.6" letter-spacing=".8" fill="${t.accent}">LIVE</text>

    ${[
      ['AY', 'Aayush', t.accent],
      ['MS', 'Maya', t.accent2],
      ['RK', 'Rohan', t.sage],
    ]
      .map(
        ([ini, name, color], i) => `
    <circle cx="420" cy="${104 + i * 26}" r="8" fill="${color}" fill-opacity=".18" />
    <text x="420" y="${107 + i * 26}" class="mono" font-size="5.4" fill="${color}" text-anchor="middle">${ini}</text>
    <text x="434" y="${107 + i * 26}" class="mono" font-size="6.4" fill="${t.muted}">${name}</text>
    <rect x="486" y="${101 + i * 26}" width="46" height="4" rx="2" fill="${t.text}" fill-opacity=".07" />
    `
      )
      .join('')}

    <line x1="414" y1="170" x2="538" y2="170" stroke="${t.border}" />
    <text x="414" y="186" class="mono" font-size="6" letter-spacing="1" fill="${t.dim}">TOGETHER · 24 MIN</text>
  `,

  aurora: (t) => `
    <ellipse cx="286" cy="150" rx="120" ry="60" fill="${t.accent}" fill-opacity=".06" />
    <ellipse cx="286" cy="150" rx="126" ry="36" fill="none" stroke="${t.accent}" stroke-opacity=".18" stroke-dasharray="2 5" />
    <text x="48" y="80" class="mono" font-size="6.5" letter-spacing="1.6" fill="${t.dim}">AURORA / 3×3</text>

    <g class="cube">
      <polygon points="286,82 353,110 286,138 219,110" fill="${t.accent2}" fill-opacity=".26" stroke="${t.accent2}" stroke-opacity=".6" />
      <polygon points="219,110 286,138 286,189 219,161" fill="${t.accent}" fill-opacity=".22" stroke="${t.accent}" stroke-opacity=".55" />
      <polygon points="353,110 286,138 286,189 353,161" fill="${t.sage}" fill-opacity=".2" stroke="${t.sage}" stroke-opacity=".5" />

      <path d="M264 92L331 120M242 101L309 129M241 129L308 157M263 138L330 166M308 92L241 120M330 101L263 129M331 129L264 157M309 138L242 166"
        stroke="${t.bg}" stroke-opacity=".4" />
      <polygon points="286,110 308,119 286,128 264,119" fill="${t.accent2}" fill-opacity=".55" />
      <polygon points="242,129 264,138 264,160 242,151" fill="${t.accent}" fill-opacity=".5" />
      <polygon points="308,147 330,138 330,160 308,169" fill="${t.sage}" fill-opacity=".45" />
    </g>

    <g class="twinkle"><circle cx="176" cy="88" r="1.6" fill="${t.accent2}" /></g>
    <g class="twinkle t2"><circle cx="404" cy="170" r="1.6" fill="${t.sage}" /></g>
    <g class="twinkle t3"><circle cx="164" cy="174" r="1.2" fill="${t.accent}" /></g>

    <rect x="420" y="64" width="132" height="120" rx="6" fill="${t.card}" stroke="${t.border}" />
    <text x="434" y="82" class="mono" font-size="6" letter-spacing="1.2" fill="${t.dim}">TIMER</text>
    <text x="432" y="110" class="serif" font-size="26" fill="${t.text}">42.18</text>
    <line x1="434" y1="120" x2="538" y2="120" stroke="${t.border}" />
    <text x="434" y="136" class="mono" font-size="6" fill="${t.dim}">MOVES</text>
    <text x="534" y="136" class="mono" font-size="7" fill="${t.text}" text-anchor="end">18</text>
    <text x="434" y="152" class="mono" font-size="6" fill="${t.dim}">BEST</text>
    <text x="534" y="152" class="mono" font-size="7" fill="${t.accent}" text-anchor="end">31.04</text>
    <rect x="434" y="164" width="72" height="12" rx="6" fill="${t.accent}" fill-opacity=".14" />
    <text x="470" y="172.5" class="mono" font-size="5.4" letter-spacing=".8" fill="${t.accent}" text-anchor="middle">SCRAMBLE</text>

    <text x="48" y="186" class="mono" font-size="6" letter-spacing="1.2" fill="${t.dim}">R · U · F · L · B · D</text>
  `,

  signature: (t) => `
    <rect x="46" y="64" width="508" height="26" rx="6" fill="${t.card}" stroke="${t.border}" />
    <text x="58" y="81" class="mono" font-size="6.5" letter-spacing="1.4" fill="${t.accent}">SIGNATURE STUDIO</text>
    <circle cx="196" cy="77" r="5" fill="${t.accent}" />
    <circle cx="212" cy="77" r="5" fill="${t.accent2}" />
    <circle cx="228" cy="77" r="5" fill="${t.sage}" />
    <rect x="204" y="72" width="5" height="5" rx="1" fill="${t.surface}" />
    <line x1="264" y1="70" x2="264" y2="84" stroke="${t.border}" />
    <text x="276" y="81" class="mono" font-size="6" fill="${t.dim}">BRUSH 3PX</text>
    <rect x="454" y="69" width="88" height="17" rx="8.5" fill="${t.accent}" />
    <text x="498" y="80" class="mono" font-size="6" letter-spacing="1" fill="${t.bg}" text-anchor="middle">DOWNLOAD PNG</text>

    <rect x="46" y="98" width="356" height="102" rx="6" fill="${t.card}" stroke="${t.border}" />
    <path d="M62 116h324M62 136h324M62 156h324M62 176h324M92 98v102M152 98v102M212 98v102M272 98v102M332 98v102" stroke="${t.text}" stroke-opacity=".035" />
    <line x1="62" y1="170" x2="386" y2="170" stroke="${t.accent}" stroke-opacity=".25" stroke-dasharray="3 4" />
    <path class="sig" pathLength="1" d="M78 162C96 122 112 104 126 112C140 120 136 150 128 158C120 166 112 152 120 136C128 120 146 96 160 108C174 120 164 148 176 156C188 164 202 132 214 120C226 108 232 132 238 150C244 168 258 160 270 142C282 124 292 104 306 112C320 120 314 150 330 154C346 158 360 132 376 120C392 108 404 132 418 146C432 160 450 150 466 132"
      fill="none" stroke="${t.accent}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" />
    <circle cx="466" cy="132" r="3.4" fill="${t.accent}" />

    <rect x="418" y="98" width="136" height="102" rx="6" fill="${t.card}" stroke="${t.border}" />
    <text x="430" y="114" class="mono" font-size="6" letter-spacing="1.2" fill="${t.dim}">EXPORT</text>
    <rect x="430" y="122" width="112" height="36" rx="4" fill="${t.surface}" stroke="${t.border}" />
    <path d="M446 148c7-12 13-18 19-14s7 10 13 4 11-11 18-6 10 10 16 2 12-6 18-2" fill="none" stroke="${t.accent}" stroke-width="1.4" stroke-linecap="round" />
    <text x="430" y="174" class="mono" font-size="5.8" fill="${t.dim}">PNG · 1600×600</text>
    <circle cx="432" cy="186" r="2" fill="${t.sage}" />
    <text x="440" y="188.5" class="mono" font-size="5.4" fill="${t.muted}">TRANSPARENT</text>
  `,
};

const extraStyles = {
  pana: '',
  sajilo: `.ping { animation: ping 2.6s ease-out infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes ping { 0% { opacity: .8; transform: scale(.6); } 100% { opacity: 0; transform: scale(2.2); } }`,
  crystal: `.shine-car { animation: carShine 7s ease-in-out infinite; }
    @keyframes carShine { 0%, 55% { opacity: 0; transform: translateX(-80px); } 70% { opacity: 1; } 85%, 100% { opacity: 0; transform: translateX(120px); } }
    .twinkle { animation: twinkle 3.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    .t2 { animation-delay: -1.2s; }
    .t3 { animation-delay: -2.3s; }
    @keyframes twinkle { 0%, 100% { opacity: .25; transform: scale(.8); } 50% { opacity: 1; transform: scale(1.15); } }`,
  excurion: `.cur-a { animation: curA 9s ease-in-out infinite; }
    .cur-b { animation: curB 11s ease-in-out infinite; }
    @keyframes curA { 0%, 100% { transform: translate(0,0); } 30% { transform: translate(28px,-16px); } 65% { transform: translate(12px,10px); } }
    @keyframes curB { 0%, 100% { transform: translate(0,0); } 35% { transform: translate(-26px,12px); } 70% { transform: translate(-8px,-14px); } }`,
  aurora: `.cube { animation: cube 9s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    @keyframes cube { 0%, 100% { transform: translateY(0) rotate(-1deg); } 50% { transform: translateY(-6px) rotate(1.5deg); } }
    .twinkle { animation: twinkle 3s ease-in-out infinite; }
    .t2 { animation-delay: -1s; }
    .t3 { animation-delay: -2s; }
    @keyframes twinkle { 0%, 100% { opacity: .2; } 50% { opacity: 1; } }`,
  signature: `.sig { stroke-dasharray: 1; stroke-dashoffset: 1; animation: sign 9s cubic-bezier(.45,.05,.25,1) infinite; }
    @keyframes sign {
      0%, 6% { stroke-dashoffset: 1; opacity: 0; }
      8% { opacity: 1; }
      42%, 82% { stroke-dashoffset: 0; opacity: 1; }
      92%, 100% { stroke-dashoffset: 0; opacity: 0; }
    }`,
};

const commonStyle = `
  .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
  .serif { font-family: Georgia, "Times New Roman", serif; }
  .sans { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
  .float { animation: float 6s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
  .pulse { animation: pulse 2.6s ease-out infinite; transform-box: fill-box; transform-origin: center; }
  .blink { animation: blink 1.2s steps(1) infinite; }
  .sweep { animation: sweep 9s cubic-bezier(.45,.05,.25,1) infinite; }
  @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-4px); } }
  @keyframes pulse { 0% { opacity: .55; transform: scale(.7); } 70%,100% { opacity: 0; transform: scale(2.4); } }
  @keyframes blink { 0%,49% { opacity: 1; } 50%,100% { opacity: 0; } }
  @keyframes sweep { 0%, 55% { transform: translateX(0); opacity: 0; } 60% { opacity: .7; } 82%, 100% { transform: translateX(760px); opacity: 0; } }
  @media (prefers-reduced-motion: reduce) {
    .float, .pulse, .blink, .sweep, .ping, .shine-car, .twinkle, .cur-a, .cur-b, .cube, .sig { animation: none; }
    .blink { opacity: 1; }
    .sig { stroke-dashoffset: 0; opacity: 1; }
  }
`;

const card = (p, i, t) => `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="420" viewBox="0 0 600 420" fill="none" role="img" aria-label="${esc(p.title)} — ${esc(p.category)}. ${esc(p.desc.join(' '))}">
  <style>
    ${commonStyle}
    ${extraStyles[p.preview]}
  </style>
  <defs>
    <linearGradient id="sweepGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="0" />
      <stop offset=".5" stop-color="${t.accent}" stop-opacity=".08" />
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0" />
    </linearGradient>
    <clipPath id="windowClip"><rect x="33" y="53" width="534" height="158" rx="9" /></clipPath>
  </defs>

  <rect x="0.5" y="0.5" width="599" height="419" rx="18" fill="${t.bg}" stroke="${t.border}" />
  <ellipse cx="480" cy="60" rx="190" ry="120" fill="${t.accent}" fill-opacity=".05" />

  <rect x="32" y="28" width="536" height="184" rx="10" fill="${t.surface}" stroke="${t.border}" />
  <circle cx="48" cy="40" r="3" fill="${t.dim}" />
  <circle cx="60" cy="40" r="3" fill="${t.dim}" />
  <circle cx="72" cy="40" r="3" fill="${t.accent}" />
  <text x="88" y="43" class="mono" font-size="7.5" letter-spacing=".8" fill="${t.dim}">${esc(p.domain)}</text>
  <text x="548" y="43" class="mono" font-size="8" fill="${t.dim}" text-anchor="end">↗</text>
  <line x1="32" y1="52" x2="568" y2="52" stroke="${t.border}" />

  <g clip-path="url(#windowClip)">
    ${previews[p.preview](t)}
    <rect x="-170" y="53" width="170" height="158" fill="url(#sweepGrad)" class="sweep" />
  </g>

  <rect x="32" y="238" width="20" height="2" fill="${t.accent}" />
  <text x="62" y="243" class="mono" font-size="9" letter-spacing="2.2" fill="${t.accent}">${esc(p.category)}</text>
  <text x="568" y="243" class="mono" font-size="9" letter-spacing="1.4" fill="${t.dim}" text-anchor="end">0${i + 1} / 06</text>

  <text x="30" y="291" class="serif" font-size="38" letter-spacing="-.6" fill="${t.text}">${esc(p.title)}</text>
  ${p.desc
    .map(
      (line, n) =>
        `  <text x="32" y="${316 + n * 22}" class="sans" font-size="14" fill="${t.muted}">${esc(line)}</text>`
    )
    .join('\n')}

  <line x1="32" y1="372" x2="568" y2="372" stroke="${t.border}" />
  <text x="32" y="396" class="mono" font-size="9.5" letter-spacing=".9" fill="${t.muted}">${esc(p.stack)}</text>
  <text x="568" y="396" class="mono" font-size="9" letter-spacing="1.3" fill="${t.accent}" text-anchor="end">CASE STUDY ↗</text>
</svg>
`;

for (const [name, theme] of Object.entries(themes)) {
  projects.forEach((p, i) => {
    writeFileSync(join(out, `${p.id}-${name}.svg`), card(p, i, theme));
  });
}

console.log(`generated ${projects.length * 2} project cards -> assets/projects/`);
