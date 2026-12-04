// Generates the animated hero, stack ticker and footer used by the profile README.
// Run after copy changes: node scripts/generate-banners.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'assets');
mkdirSync(out, { recursive: true });

const themes = {
  dark: {
    bg: '#0b0c0e',
    card: '#121316',
    surface: '#0e0f12',
    border: '#26282d',
    text: '#f0eee9',
    muted: '#9a9ca3',
    dim: '#6b6e75',
    accent: '#e0603f',
    accent2: '#d9a441',
    sage: '#7d9b92',
    onAccent: '#0b0c0e',
    grid: '#ffffff',
    gridOpacity: '0.035',
    paper: '#f0eee9',
    glowA: '0.20',
    glowB: '0.10',
    glowC: '0.07',
    sheen: '0.30',
  },
  light: {
    bg: '#f1e7d1',
    card: '#f7efdd',
    surface: '#fbf5e7',
    border: '#d9c8a6',
    text: '#292721',
    muted: '#6d675f',
    dim: '#938b7d',
    accent: '#b54a2c',
    accent2: '#8a6a25',
    sage: '#4f6f69',
    onAccent: '#ffffff',
    grid: '#292721',
    gridOpacity: '0.055',
    paper: '#fbf5e7',
    glowA: '0.16',
    glowB: '0.10',
    glowC: '0.07',
    sheen: '0.22',
  },
};

const mark = `M826.5 704.3C821.2 705.5 813.7 699.0 809.1 696.4C793.8 688.0 778.5 679.7 763.1 671.4C747.9 663.2 732.6 655.2 717.5 647C700 637.5 683.3 628.5 668.3 615.1C648.1 597.0 635.2 573.1 621.4 550.1C615.6 540.3 609.4 530.6 603.8 520.7C591.0 498.0 577.4 475.8 564.1 453.4C561.1 448.3 554.6 433.0 548.5 432.7C540.9 432.3 534.5 448.7 531.0 454.4C516.5 478.1 503 502.4 488.9 526.4C471.0 556.9 454.7 590.6 429.0 615.5C402.8 640.9 364.6 655.2 332.5 672.0C317.2 680.1 301.9 688.0 286.7 696.2C282.2 698.6 273.2 705.1 268.5 704.5C266.4 700.6 269 698.0 271.0 694.5C274.3 688.7 277.4 682.8 280.4 676.9C294.6 649.7 309.4 622.7 324.4 595.9C374.1 506.9 422.9 417.3 472.9 328.4C480.1 315.6 487.4 302.8 494.4 289.9C498.6 282.3 502.2 273.8 507.2 266.7C515.8 254.4 530.6 246.1 545.6 245.4C584.0 243.8 595.1 280.5 610.6 307.9C638.5 357.1 666.5 406.3 693.6 455.9C704.8 476.3 716.6 496.5 727.4 517.1C738.1 537.2 749.5 557.0 760.5 577C775.2 603.7 789.4 630.7 804.0 657.5C810.2 668.7 816.2 680 822.3 691.2C824.5 695.2 828.9 699.9 826.5 704.3ZM865.5 805.8C859.9 804.9 846.4 792.6 840.8 788.7C824.0 776.7 806.4 766.0 788.2 756.3C735.8 728.0 677.5 710.1 618.5 702.1C522.8 689.2 422.3 702.8 334.2 742.6C308.8 754.1 284.2 767.9 261.2 783.7C254.0 788.7 246.7 793.9 239.7 799.2C236.5 801.6 233.4 804.9 229.5 805.9C228.2 801.9 230.4 798.2 231.7 794.3C235.2 784.5 240.1 774.9 245.7 766.2C269.9 729.1 309.4 704.3 349.3 686.8C479 630.0 634.7 629.8 761.7 694.8C796.4 712.5 831.4 735.7 851.4 770.1C856.0 777.9 860.0 785.9 863.1 794.4C864.5 798.2 866.5 801.8 865.5 805.8Z`;

const hero = (t) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="460" viewBox="0 0 1200 460" fill="none" role="img" aria-labelledby="title desc">
  <title id="title">Aayush Neupane — Aayush NP — web and game developer from Jhapa, Nepal</title>
  <desc id="desc">An animated editorial banner. The name Aayush Neupane, aliases Aayush NP and aayushnp. A cycling line of roles and a live terminal card listing whoami, stack and freelance status.</desc>
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .serif { font-family: Georgia, "Times New Roman", serif; }
    .sans { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif; }
    .aurora-a { animation: driftA 26s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center; }
    .aurora-b { animation: driftB 32s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center; }
    .aurora-c { animation: driftC 38s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center; }
    .float { animation: float 9s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    .sheen { animation: sheen 9s cubic-bezier(.45,.05,.25,1) infinite; }
    .role { opacity: 0; animation-duration: 15s; animation-iteration-count: infinite; animation-timing-function: cubic-bezier(.2,.7,.2,1); }
    .r1 { animation-name: r1; }
    .r2 { animation-name: r2; }
    .r3 { animation-name: r3; }
    .cursor { animation: blink 1.15s steps(1) infinite; }
    .pulse { animation: pulse 2.4s ease-out infinite; transform-box: fill-box; transform-origin: center; }
    .pulse-dot { animation: pulseDot 2.4s ease-out infinite; transform-box: fill-box; transform-origin: center; }
    .cmd { opacity: 0; animation: cmdType 18s linear infinite; }
    .out { opacity: 0; animation: outIn 18s linear infinite; }
    .d1 { animation-delay: 0s; }
    .d2 { animation-delay: .9s; }
    .d3 { animation-delay: 2.4s; }
    .d4 { animation-delay: 3.3s; }
    .d5 { animation-delay: 4.8s; }
    .d6 { animation-delay: 5.7s; }
    .bar { animation: signal 2.2s ease-in-out infinite alternate; }
    .scan { animation: scan 7s cubic-bezier(.45,.05,.25,1) infinite; }
    .draw { stroke-dasharray: 660; stroke-dashoffset: 660; animation: draw 1.5s .35s cubic-bezier(.2,.7,.2,1) forwards; }
    @keyframes driftA { from { transform: translate(0,0) scale(1); } to { transform: translate(46px,-22px) scale(1.08); } }
    @keyframes driftB { from { transform: translate(0,0) scale(1); } to { transform: translate(-38px,16px) scale(1.1); } }
    @keyframes driftC { from { transform: translate(0,0) scale(1); } to { transform: translate(24px,20px) scale(.94); } }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
    @keyframes sheen { 0%, 58% { transform: translateX(0); } 78%, 100% { transform: translateX(1240px); } }
    @keyframes r1 { 0%,30% { opacity: 1 } 33%,100% { opacity: 0 } }
    @keyframes r2 { 0%,30% { opacity: 0 } 33%,63% { opacity: 1 } 66%,100% { opacity: 0 } }
    @keyframes r3 { 0%,63% { opacity: 0 } 66%,96% { opacity: 1 } 100% { opacity: 0 } }
    @keyframes blink { 0%,49% { opacity: 1 } 50%,100% { opacity: 0 } }
    @keyframes pulse { 0% { opacity: .5; transform: scale(.7); } 70%,100% { opacity: 0; transform: scale(2.4); } }
    @keyframes pulseDot { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
    @keyframes cmdType { 0%,3% { opacity: 0; clip-path: inset(0 100% 0 0); } 10%,94% { opacity: 1; clip-path: inset(0 0 0 0); } 100% { opacity: 0; clip-path: inset(0 0 0 0); } }
    @keyframes outIn { 0%,12% { opacity: 0; transform: translateY(4px); } 19%,94% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; } }
    @keyframes signal { from { opacity: .22; } to { opacity: .9; } }
    @keyframes scan { 0%, 55% { transform: translateX(0); opacity: 0; } 60% { opacity: .5; } 78%, 100% { transform: translateX(760px); opacity: 0; } }
    @keyframes draw { to { stroke-dashoffset: 0; } }
    @media (prefers-reduced-motion: reduce) {
      .aurora-a, .aurora-b, .aurora-c, .float, .sheen, .pulse, .pulse-dot, .bar, .scan, .draw { animation: none; }
      .role { animation: none; opacity: 0; }
      .r1 { opacity: 1; }
      .cursor { animation: none; opacity: 1; }
      .cmd, .out { animation: none; opacity: 1; clip-path: none; transform: none; }
      .draw { stroke-dashoffset: 0; }
    }
  </style>
  <defs>
    <pattern id="grid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M44 0H0V44" fill="none" stroke="${t.grid}" stroke-opacity="${t.gridOpacity}" />
    </pattern>
    <radialGradient id="glowA" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="${t.glowA}" />
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glowB" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${t.accent2}" stop-opacity="${t.glowB}" />
      <stop offset="1" stop-color="${t.accent2}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="glowC" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${t.sage}" stop-opacity="${t.glowC}" />
      <stop offset="1" stop-color="${t.sage}" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="nameFill" x1="72" y1="160" x2="620" y2="230" gradientUnits="userSpaceOnUse">
      <stop offset="0" stop-color="${t.text}" />
      <stop offset="1" stop-color="${t.text}" stop-opacity=".82" />
    </linearGradient>
    <linearGradient id="sheenFill" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${t.text}" stop-opacity="0" />
      <stop offset=".5" stop-color="${t.accent}" stop-opacity="${t.sheen}" />
      <stop offset="1" stop-color="${t.text}" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="scanFill" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="${t.accent}" stop-opacity="0" />
      <stop offset=".5" stop-color="${t.accent}" stop-opacity=".07" />
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0" />
    </linearGradient>
    <mask id="nameMask">
      <text x="70" y="224" class="serif" font-size="90" letter-spacing="-2" fill="#ffffff">Aayush Neupane</text>
    </mask>
    <clipPath id="terminalClip">
      <rect x="770" y="104" width="358" height="270" rx="14" />
    </clipPath>
  </defs>

  <rect width="1200" height="460" fill="${t.bg}" />
  <rect width="1200" height="460" fill="url(#grid)" />
  <g class="aurora-a"><ellipse cx="1050" cy="30" rx="390" ry="235" fill="url(#glowA)" /></g>
  <g class="aurora-b"><ellipse cx="500" cy="470" rx="420" ry="200" fill="url(#glowB)" /></g>
  <g class="aurora-c"><ellipse cx="120" cy="20" rx="300" ry="180" fill="url(#glowC)" /></g>

  <g opacity=".045" transform="translate(790 -30) scale(.46)">
    <path d="${mark}" transform="matrix(1.2 0.0 0.0 1.2 -86.0 -134.7)" fill="${t.accent}" fill-rule="evenodd" />
  </g>

  <g class="float">
    <path d="M1130 300v42M1152 321h-44" stroke="${t.dim}" stroke-opacity=".3" />
  </g>
  <path d="M1108 62h20M1118 52v20" stroke="${t.dim}" stroke-opacity=".35" />
  <text x="1188" y="304" class="mono" font-size="9" letter-spacing="2" fill="${t.dim}" text-anchor="middle" transform="rotate(90 1188 304)">27.03°N 87.87°E</text>

  <rect x="72" y="42" width="6" height="6" fill="${t.accent}" />
  <text x="90" y="49" class="mono" font-size="11" letter-spacing="2.8" fill="${t.muted}">AAYUSH NEUPANE — PORTFOLIO</text>
  <g>
    <circle cx="966" cy="46" r="4" fill="${t.accent}" />
    <circle cx="966" cy="46" r="4" fill="none" stroke="${t.accent}" stroke-width="1.2" class="pulse" />
    <text x="1128" y="50" class="mono" font-size="10" letter-spacing="2" fill="${t.accent}" text-anchor="end">OPEN FOR FREELANCE</text>
  </g>
  <line x1="72" y1="76" x2="1128" y2="76" stroke="${t.border}" />

  <rect x="72" y="112" width="34" height="2" fill="${t.accent}" />
  <text x="118" y="118" class="mono" font-size="10.5" letter-spacing="3.1" fill="${t.muted}">WEB &amp; GAME DEVELOPER</text>
  <text x="1128" y="118" class="mono" font-size="10.5" letter-spacing="2.2" fill="${t.dim}" text-anchor="end">JHAPA, NEPAL — UTC+05:45</text>

  <text x="70" y="224" class="serif" font-size="90" letter-spacing="-2" fill="url(#nameFill)">Aayush Neupane</text>
  <g mask="url(#nameMask)">
    <rect x="-300" y="130" width="210" height="130" fill="url(#sheenFill)" class="sheen" />
  </g>
  <line x1="72" y1="248" x2="740" y2="248" stroke="${t.accent}" stroke-opacity=".55" class="draw" />
  <circle cx="740" cy="248" r="2.5" fill="${t.accent}" />
  <circle cx="740" cy="248" r="2.5" fill="none" stroke="${t.accent}" class="pulse" />

  <text x="72" y="276" class="mono" font-size="12" letter-spacing="2" fill="${t.dim}"><tspan fill="${t.accent}" font-weight="700">AAYUSH NP</tspan><tspan>  ·  AAYUSHNP  ·  AAYUSHNP.COM</tspan></text>

  <text x="72" y="304" class="mono" font-size="14" fill="${t.accent}">▍</text>
  <text x="92" y="304" class="mono role r1" font-size="14" fill="${t.muted}">building websites with react + typescript<tspan class="cursor" fill="${t.accent}">▍</tspan></text>
  <text x="92" y="304" class="mono role r2" font-size="14" fill="${t.muted}">building games with unity<tspan class="cursor" fill="${t.accent}">▍</tspan></text>
  <text x="92" y="304" class="mono role r3" font-size="14" fill="${t.muted}">open for freelance — jhapa, nepal<tspan class="cursor" fill="${t.accent}">▍</tspan></text>

  <g class="float">
    <rect x="72" y="332" width="282" height="34" rx="17" fill="${t.card}" stroke="${t.border}" />
    <circle cx="92" cy="349" r="3.5" fill="${t.accent}" />
    <circle cx="92" cy="349" r="3.5" fill="none" stroke="${t.accent}" stroke-width="1.2" class="pulse" />
    <text x="106" y="353" class="mono" font-size="10" letter-spacing="1.8" fill="${t.muted}">SHIPPING — SAJILO DAMAK</text>
    <rect x="298" y="341" width="44" height="16" rx="8" fill="${t.accent}" fill-opacity=".14" />
    <text x="320" y="352" class="mono" font-size="8" letter-spacing="1" fill="${t.accent}" text-anchor="middle">LIVE</text>
  </g>

  <g>
    <rect x="770" y="104" width="358" height="270" rx="14" fill="${t.card}" stroke="${t.border}" />
    <rect x="770" y="104" width="358" height="270" rx="14" fill="url(#scanFill)" opacity=".5" />
    <g clip-path="url(#terminalClip)">
      <rect x="740" y="104" width="90" height="270" fill="${t.accent}" opacity=".04" class="scan" />
    </g>
    <circle cx="792" cy="126" r="3.5" fill="${t.dim}" />
    <circle cx="806" cy="126" r="3.5" fill="${t.dim}" />
    <circle cx="820" cy="126" r="3.5" fill="${t.accent}" />
    <text x="840" y="130" class="mono" font-size="10.5" letter-spacing="1.4" fill="${t.dim}">aayush@portfolio</text>
    <text x="1106" y="130" class="mono" font-size="9" letter-spacing="1.4" fill="${t.dim}" text-anchor="end">zsh</text>
    <line x1="770" y1="146" x2="1128" y2="146" stroke="${t.border}" />

    <g class="cmd d1"><text x="792" y="176" class="mono" font-size="12.5" fill="${t.accent}">$ <tspan fill="${t.dim}">whoami</tspan></text></g>
    <g class="out d2"><text x="792" y="198" class="mono" font-size="12.5" fill="${t.text}">aayush neupane</text></g>
    <g class="cmd d3"><text x="792" y="226" class="mono" font-size="12.5" fill="${t.accent}">$ <tspan fill="${t.dim}">stack</tspan></text></g>
    <g class="out d4"><text x="792" y="248" class="mono" font-size="12.5" fill="${t.text}">react · typescript · unity</text></g>
    <g class="cmd d5"><text x="792" y="276" class="mono" font-size="12.5" fill="${t.accent}">$ <tspan fill="${t.dim}">status</tspan></text></g>
    <g class="out d6">
      <circle cx="798" cy="294" r="3.5" fill="${t.accent}" />
      <circle cx="798" cy="294" r="3.5" fill="none" stroke="${t.accent}" stroke-width="1.1" class="pulse" />
      <text x="808" y="298" class="mono" font-size="12.5" fill="${t.text}">open for freelance</text>
      <rect x="950" y="287" width="7" height="12" fill="${t.accent}" class="cursor" />
    </g>

    <line x1="792" y1="322" x2="1106" y2="322" stroke="${t.border}" />
    <text x="792" y="350" class="mono" font-size="8" letter-spacing="2" fill="${t.dim}">SIGNAL</text>
    ${Array.from({ length: 26 }, (_, i) => {
      const h = 4 + ((i * 7) % 13);
      return `<rect x="${850 + i * 7}" y="${354 - h}" width="3" height="${h}" rx="1.5" fill="${t.accent}" fill-opacity=".7" class="bar" style="animation-delay:${(i * -0.17).toFixed(2)}s" />`;
    }).join('\n    ')}
    <text x="1106" y="350" class="mono" font-size="8" letter-spacing="1.4" fill="${t.accent}" text-anchor="end">● LIVE</text>
  </g>

  <line x1="72" y1="402" x2="1128" y2="402" stroke="${t.border}" />
  <text x="72" y="428" class="mono" font-size="10.5" letter-spacing="2.3" fill="${t.dim}">REACT · TYPESCRIPT · SUPABASE · UNITY · ESP32</text>
  <text x="1128" y="428" class="mono" font-size="10.5" letter-spacing="2.3" fill="${t.dim}" text-anchor="end">AAYUSHNP.COM ↗</text>
</svg>
`;

const stackWords = [
  'REACT', 'TYPESCRIPT', 'NEXT.JS', 'THREE.JS', 'UNITY', 'SUPABASE', 'POSTGRESQL',
  'TAILWIND', 'NODE.JS', 'PRISMA', 'GSAP', 'FRAMER MOTION', 'ESP32', 'FIGMA', 'VITE', 'CLOUDFLARE',
];

const STACK_START = 220;
const STACK_CHAR = 8.6;
const stackLayout = (() => {
  let cursor = STACK_START;
  return stackWords.map((word) => {
    const x = cursor;
    const dotX = Math.round(x + word.length * STACK_CHAR + 14);
    cursor = dotX + 7 + 22;
    return { word, x: Math.round(x), dotX };
  });
})();
const stackWidth = Math.round(stackLayout[stackLayout.length - 1].dotX + 7 + 22 - STACK_START);

const stackCopy = (t, offset) =>
  stackLayout
    .map(
      (item, i) =>
        `<text x="${item.x + offset}" y="56" class="mono" font-size="12" letter-spacing="1.2" fill="${i % 4 === 2 ? t.accent : t.muted}">${item.word}</text>` +
        `<text x="${item.dotX + offset}" y="56" class="mono" font-size="12" fill="${t.dim}">·</text>`
    )
    .join('\n      ');

const stack = (t) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="92" viewBox="0 0 1200 92" fill="none" role="img" aria-label="Stack: ${stackWords.join(', ')}">
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .marquee { animation: slide 65s linear infinite; }
    @keyframes slide { to { transform: translateX(-${stackWidth}px); } }
    @media (prefers-reduced-motion: reduce) { .marquee { animation: none; } }
  </style>
  <defs>
    <clipPath id="trackClip"><rect x="196" y="0" width="956" height="92" /></clipPath>
    <linearGradient id="edgeFade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0" />
      <stop offset=".04" stop-color="#ffffff" stop-opacity="1" />
      <stop offset=".96" stop-color="#ffffff" stop-opacity="1" />
      <stop offset="1" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
    <mask id="fadeMask"><rect x="196" y="0" width="956" height="92" fill="url(#edgeFade)" /></mask>
  </defs>
  <rect x=".5" y=".5" width="1199" height="91" rx="14" fill="${t.card}" stroke="${t.border}" />
  <rect x="28" y="34" width="5" height="5" fill="${t.accent}" />
  <text x="44" y="40" class="mono" font-size="11" letter-spacing="2.8" fill="${t.text}">TOOLKIT</text>
  <text x="44" y="58" class="mono" font-size="8" letter-spacing="1.8" fill="${t.dim}">DAILY DRIVERS</text>
  <line x1="168" y1="24" x2="168" y2="68" stroke="${t.border}" />
  <g clip-path="url(#trackClip)" mask="url(#fadeMask)">
    <g class="marquee">
      ${stackCopy(t, 0)}
      ${stackCopy(t, stackWidth)}
    </g>
  </g>
</svg>
`;

const footer = (t) => `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="210" viewBox="0 0 1200 210" fill="none" role="img" aria-label="Let's build something. aayushnp.com — open for freelance, replies within 24 hours.">
  <style>
    .mono { font-family: ui-monospace, "SF Mono", "Cascadia Code", Menlo, Consolas, monospace; }
    .serif { font-family: Georgia, "Times New Roman", serif; }
    .float { animation: float 5s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
    .pulse { animation: pulse 2.6s ease-out infinite; transform-box: fill-box; transform-origin: center; }
    .pulse-dot { animation: pulseDot 2.6s ease-out infinite; transform-box: fill-box; transform-origin: center; }
    .shine { animation: shine 6s cubic-bezier(.45,.05,.25,1) infinite; }
    .drift { animation: drift 18s ease-in-out infinite alternate; transform-box: fill-box; transform-origin: center; }
    .draw { animation: draw 1.4s .3s cubic-bezier(.2,.7,.2,1) forwards; }
    @keyframes float { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-5px); } }
    @keyframes pulse { 0% { opacity: .5; transform: scale(.7); } 70%,100% { opacity: 0; transform: scale(2.6); } }
    @keyframes pulseDot { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
    @keyframes shine { 0%, 62% { transform: translateX(-340px); } 84%, 100% { transform: translateX(340px); } }
    @keyframes drift { from { transform: translate(0,0) scale(1); } to { transform: translate(-36px,18px) scale(1.12); } }
    @keyframes draw { to { stroke-dashoffset: 0; } }
    @media (prefers-reduced-motion: reduce) {
      .float, .pulse, .pulse-dot, .shine, .drift, .draw { animation: none; }
      .draw { stroke-dashoffset: 0; }
    }
  </style>
  <defs>
    <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stop-color="${t.accent}" stop-opacity=".22" />
      <stop offset="1" stop-color="${t.accent}" stop-opacity="0" />
    </radialGradient>
    <pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r="1" fill="${t.grid}" fill-opacity=".09" />
    </pattern>
    <clipPath id="btnClip"><rect x="866" y="70" width="286" height="64" rx="32" /></clipPath>
    <linearGradient id="btnShine" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#ffffff" stop-opacity="0" />
      <stop offset=".5" stop-color="#ffffff" stop-opacity=".22" />
      <stop offset="1" stop-color="#ffffff" stop-opacity="0" />
    </linearGradient>
  </defs>
  <rect x=".5" y=".5" width="1199" height="209" rx="18" fill="${t.card}" stroke="${t.border}" />
  <rect x=".5" y=".5" width="1199" height="209" rx="18" fill="url(#dots)" />
  <g class="drift"><ellipse cx="1040" cy="190" rx="330" ry="170" fill="url(#glow)" /></g>
  <text x="48" y="46" class="mono" font-size="10" letter-spacing="3" fill="${t.accent}">NEXT</text>
  <line x1="48" y1="60" x2="48" y2="60" stroke="${t.accent}" />
  <line x1="48" y1="60" x2="610" y2="60" stroke="${t.accent}" stroke-opacity=".4" class="draw" stroke-dasharray="562" stroke-dashoffset="562" />
  <text x="46" y="118" class="serif" font-size="52" letter-spacing="-.8" fill="${t.text}">Let's build something.</text>
  <circle cx="50" cy="151" r="3.5" fill="${t.accent}" />
  <circle cx="50" cy="151" r="3.5" fill="none" stroke="${t.accent}" stroke-width="1.2" class="pulse" />
  <text x="62" y="155" class="mono" font-size="9.5" letter-spacing="2" fill="${t.dim}">OPEN FOR FREELANCE · REPLIES ~24H</text>
  <text x="48" y="185" class="mono" font-size="9.5" letter-spacing="1.8" fill="${t.dim}">WEB · GAMES · HARDWARE — JHAPA, NEPAL</text>

  <rect x="866" y="70" width="286" height="64" rx="32" fill="${t.accent}" />
  <g clip-path="url(#btnClip)">
    <rect x="866" y="70" width="100" height="64" fill="url(#btnShine)" class="shine" />
  </g>
  <text x="1000" y="108" class="mono" font-size="12" letter-spacing="1.8" fill="${t.onAccent}" text-anchor="middle">AAYUSHNP.COM</text>
  <g class="float"><text x="1114" y="107" class="mono" font-size="15" fill="${t.onAccent}">↗</text></g>
  <text x="1152" y="185" class="mono" font-size="8" letter-spacing="1.5" fill="${t.dim}" text-anchor="end">EST. 2022 — STILL SHIPPING</text>
</svg>
`;

for (const [name, t] of Object.entries(themes)) {
  writeFileSync(join(out, `hero-${name}.svg`), hero(t));
  writeFileSync(join(out, `stack-${name}.svg`), stack(t));
  writeFileSync(join(out, `footer-${name}.svg`), footer(t));
}

console.log('generated hero, stack and footer -> assets/');
