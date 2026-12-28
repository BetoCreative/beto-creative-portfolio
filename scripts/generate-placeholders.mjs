import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.resolve(__dirname, '../public');

const MONO_FONT = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

const LIGHT = {
  bg: '#F4F4F4',
  surface: '#FFFFFF',
  ink: '#0B0B0B',
  muted: '#737373',
  hairline: '#D4D4D4',
  soft: '#E5E5E5',
};

const DARK = {
  bg: '#0B0B0B',
  surface: '#161616',
  ink: '#FAFAFA',
  muted: '#A3A3A3',
  hairline: '#2A2A2A',
  soft: '#222222',
};

function writeSvg(relPath, content) {
  const outPath = path.join(publicDir, relPath);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, `${content.trim()}\n`, 'utf8');
}

function cornerTag(label, w, h, p, size = 18) {
  const pad = 28;
  return `
  <g font-family="${MONO_FONT}" font-size="${size}" letter-spacing="0.14em" fill="${p.muted}">
    <text x="${pad}" y="${h - pad}">${label}</text>
  </g>`.trim();
}

function frameSvg({ width, height, label, palette, body, showCrosshair = true }) {
  const cx = width / 2;
  const cy = height / 2;
  const crosshair = showCrosshair
    ? `
  <g stroke="${palette.hairline}" stroke-width="1">
    <line x1="28" y1="28" x2="${width - 28}" y2="28" />
    <line x1="${cx - 12}" y1="${cy}" x2="${cx + 12}" y2="${cy}" />
    <line x1="${cx}" y1="${cy - 12}" x2="${cx}" y2="${cy + 12}" />
  </g>`.trim()
    : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${label}">
  <rect width="${width}" height="${height}" fill="${palette.bg}" />
  ${crosshair}
  ${body}
  ${cornerTag(label, width, height, palette, width >= 1400 ? 20 : 18)}
</svg>`;
}

// 1. Favicon (64x64)
writeSvg(
  'favicon.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="Beto.Creative mark">
  <rect width="64" height="64" fill="#0B0B0B" rx="10" />
  <rect x="10" y="10" width="44" height="44" fill="none" stroke="#FAFAFA" stroke-width="2" />
  <circle cx="32" cy="32" r="14" fill="none" stroke="#FAFAFA" stroke-width="2" />
  <line x1="32" y1="10" x2="32" y2="54" stroke="#FAFAFA" stroke-width="1.5" stroke-opacity="0.45" />
  <line x1="10" y1="32" x2="54" y2="32" stroke="#FAFAFA" stroke-width="1.5" stroke-opacity="0.45" />
  <circle cx="32" cy="32" r="4" fill="#FAFAFA" />
</svg>`
);

// 2. Portrait (4:5, 800x1000)
writeSvg(
  'assets/portrait/beto-portrait.svg',
  frameSvg({
    width: 800,
    height: 1000,
    label: 'BIO',
    palette: LIGHT,
    body: `
  <g fill="none" stroke="${LIGHT.hairline}" stroke-width="1.5">
    <rect x="100" y="110" width="600" height="780" />
    <line x1="400" y1="110" x2="400" y2="890" />
    <line x1="100" y1="500" x2="700" y2="500" />
    <circle cx="400" cy="430" r="240" />
    <circle cx="400" cy="430" r="175" />
  </g>
  <path d="M 400 190 A 240 240 0 0 0 400 670 Z" fill="${LIGHT.ink}" />
  <circle cx="400" cy="430" r="88" fill="${LIGHT.bg}" stroke="${LIGHT.ink}" stroke-width="2" />
  <path d="M 400 342 A 88 88 0 0 1 400 518 Z" fill="${LIGHT.ink}" />
  <rect x="200" y="710" width="400" height="120" rx="60" fill="none" stroke="${LIGHT.ink}" stroke-width="2" />
  <rect x="200" y="710" width="200" height="120" rx="60" fill="${LIGHT.ink}" />
    `,
  })
);

// 3. Geometric Motif Library for 4:3 (1200x900) Paired Cards
const motifs = {
  // Split circles + vertical slice
  splitCircles: (p, variant) =>
    variant === 'a'
      ? `
  <g>
    <circle cx="490" cy="450" r="210" fill="${p.ink}" />
    <circle cx="710" cy="450" r="210" fill="none" stroke="${p.ink}" stroke-width="3" />
    <line x1="600" y1="140" x2="600" y2="760" stroke="${p.ink}" stroke-width="2" />
    <rect x="572" y="422" width="56" height="56" fill="${p.bg}" stroke="${p.ink}" stroke-width="2" />
    <circle cx="490" cy="450" r="56" fill="${p.bg}" />
  </g>`
      : `
  <g transform="rotate(90 600 450)">
    <circle cx="490" cy="450" r="210" fill="none" stroke="${p.ink}" stroke-width="3" />
    <circle cx="710" cy="450" r="210" fill="${p.ink}" />
    <line x1="600" y1="160" x2="600" y2="740" stroke="${p.muted}" stroke-width="2" />
    <circle cx="710" cy="450" r="64" fill="${p.bg}" />
  </g>
  <rect x="330" y="180" width="540" height="540" fill="none" stroke="${p.hairline}" stroke-width="1.5" />`,

  // Nested squares / rotated diamond
  nestedSquares: (p, variant) =>
    variant === 'a'
      ? `
  <g>
    <rect x="340" y="190" width="520" height="520" fill="none" stroke="${p.ink}" stroke-width="2.5" />
    <rect x="405" y="255" width="390" height="390" fill="${p.ink}" />
    <rect x="470" y="320" width="260" height="260" fill="${p.bg}" />
    <rect x="535" y="385" width="130" height="130" fill="${p.ink}" />
    <line x1="340" y1="190" x2="860" y2="710" stroke="${p.hairline}" stroke-width="1.5" />
  </g>`
      : `
  <g transform="rotate(45 600 450)">
    <rect x="390" y="240" width="420" height="420" fill="none" stroke="${p.ink}" stroke-width="2.5" />
    <rect x="455" y="305" width="290" height="290" fill="${p.ink}" />
    <rect x="520" y="370" width="160" height="160" fill="${p.bg}" />
    <circle cx="600" cy="450" r="36" fill="${p.ink}" />
  </g>`,

  // Architectural grid bars
  gridBars: (p, variant) => {
    if (variant === 'a') {
      const bars = [140, 290, 440, 360, 520, 220, 400, 180]
        .map((bh, i) => {
          const x = 220 + i * 100;
          const y = 700 - bh;
          const fill = i % 2 === 0 ? p.ink : 'none';
          return `<rect x="${x}" y="${y}" width="64" height="${bh}" fill="${fill}" stroke="${p.ink}" stroke-width="2" />`;
        })
        .join('\n    ');
      return `<g>\n    ${bars}\n    <line x1="180" y1="700" x2="1020" y2="700" stroke="${p.ink}" stroke-width="2" />\n  </g>`;
    }
    const bars = [480, 260, 560, 340, 200, 500]
      .map((bw, i) => {
        const y = 200 + i * 86;
        const fill = i % 2 === 1 ? p.ink : 'none';
        return `<rect x="260" y="${y}" width="${bw}" height="52" fill="${fill}" stroke="${p.ink}" stroke-width="2" />`;
      })
      .join('\n    ');
    return `<g>\n    ${bars}\n    <line x1="260" y1="160" x2="260" y2="740" stroke="${p.ink}" stroke-width="2" />\n  </g>`;
  },

  // Concentric acoustic rings
  concentricRings: (p, variant) => {
    const radii = [60, 110, 160, 210, 260, 310];
    if (variant === 'a') {
      const circles = radii
        .map(
          (r, i) =>
            `<circle cx="600" cy="450" r="${r}" fill="none" stroke="${p.ink}" stroke-width="${i % 2 === 0 ? 3 : 1.5}" />`
        )
        .join('\n    ');
      return `<g>\n    ${circles}\n    <circle cx="600" cy="450" r="24" fill="${p.ink}" />\n  </g>`;
    }
    const ellipses = radii
      .map(
        (r, i) =>
          `<ellipse cx="600" cy="450" rx="${r * 1.15}" ry="${r * 0.45}" transform="rotate(-18 600 450)" fill="none" stroke="${p.ink}" stroke-width="${i % 2 === 0 ? 3 : 1.5}" />`
      )
      .join('\n    ');
    return `<g>\n    ${ellipses}\n    <circle cx="600" cy="450" r="34" fill="${p.ink}" />\n  </g>`;
  },

  // Half-disc horizon
  halfDisc: (p, variant) =>
    variant === 'a'
      ? `
  <g>
    <path d="M 320 510 A 280 280 0 0 1 880 510 Z" fill="${p.ink}" />
    <path d="M 360 550 A 240 240 0 0 0 840 550" fill="none" stroke="${p.ink}" stroke-width="2" />
    <path d="M 420 590 A 180 180 0 0 0 780 590" fill="none" stroke="${p.muted}" stroke-width="1.5" />
    <line x1="200" y1="510" x2="1000" y2="510" stroke="${p.ink}" stroke-width="2.5" />
  </g>`
      : `
  <g>
    <path d="M 320 390 A 280 280 0 0 0 880 390 Z" fill="${p.ink}" />
    <path d="M 360 350 A 240 240 0 0 1 840 350" fill="none" stroke="${p.ink}" stroke-width="2" />
    <line x1="200" y1="390" x2="1000" y2="390" stroke="${p.ink}" stroke-width="2.5" />
    <circle cx="600" cy="540" r="56" fill="none" stroke="${p.ink}" stroke-width="2" />
  </g>`,

  // Diagonal slash & kinetic capsules
  diagonalSlash: (p, variant) =>
    variant === 'a'
      ? `
  <g>
    <line x1="240" y1="730" x2="960" y2="170" stroke="${p.ink}" stroke-width="34" stroke-linecap="square" />
    <circle cx="410" cy="300" r="95" fill="none" stroke="${p.ink}" stroke-width="2.5" />
    <circle cx="790" cy="600" r="95" fill="${p.ink}" />
    <line x1="240" y1="170" x2="960" y2="730" stroke="${p.hairline}" stroke-width="1.5" />
  </g>`
      : `
  <g>
    <line x1="240" y1="170" x2="960" y2="730" stroke="${p.ink}" stroke-width="34" stroke-linecap="square" />
    <rect x="700" y="210" width="180" height="180" fill="${p.ink}" />
    <rect x="320" y="510" width="180" height="180" fill="none" stroke="${p.ink}" stroke-width="2.5" />
    <circle cx="600" cy="450" r="42" fill="${p.bg}" stroke="${p.ink}" stroke-width="2.5" />
  </g>`,

  // Stacked rounded capsules
  roundedCapsules: (p, variant) =>
    variant === 'a'
      ? `
  <g>
    <rect x="280" y="220" width="640" height="120" rx="60" fill="${p.ink}" />
    <rect x="280" y="390" width="640" height="120" rx="60" fill="none" stroke="${p.ink}" stroke-width="2.5" />
    <rect x="280" y="560" width="420" height="120" rx="60" fill="${p.ink}" />
    <circle cx="860" cy="620" r="60" fill="none" stroke="${p.ink}" stroke-width="2.5" />
  </g>`
      : `
  <g>
    <rect x="290" y="160" width="120" height="580" rx="60" fill="none" stroke="${p.ink}" stroke-width="2.5" />
    <rect x="460" y="160" width="120" height="390" rx="60" fill="${p.ink}" />
    <rect x="630" y="350" width="120" height="390" rx="60" fill="${p.ink}" />
    <rect x="800" y="160" width="120" height="580" rx="60" fill="none" stroke="${p.ink}" stroke-width="2.5" />
  </g>`,

  // Crossed portals / aperture
  aperture: (p, variant) =>
    variant === 'a'
      ? `
  <g>
    <rect x="300" y="190" width="600" height="520" rx="260" fill="none" stroke="${p.ink}" stroke-width="2.5" />
    <rect x="390" y="250" width="420" height="400" rx="200" fill="${p.ink}" />
    <circle cx="600" cy="450" r="95" fill="${p.bg}" />
    <line x1="200" y1="450" x2="1000" y2="450" stroke="${p.hairline}" stroke-width="1.5" />
  </g>`
      : `
  <g>
    <rect x="340" y="150" width="520" height="600" rx="260" fill="${p.ink}" />
    <rect x="420" y="230" width="360" height="440" rx="180" fill="${p.bg}" />
    <circle cx="600" cy="450" r="90" fill="${p.ink}" />
    <line x1="600" y1="100" x2="600" y2="800" stroke="${p.hairline}" stroke-width="1.5" />
  </g>`,

  // Modular 3x3 matrix
  dotMatrix: (p, variant) => {
    const items = [];
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        const cx = 360 + c * 240;
        const cy = 240 + r * 210;
        const isFilled = variant === 'a' ? (r + c) % 2 === 0 : (r + c) % 2 === 1;
        if (isFilled) {
          items.push(`<circle cx="${cx}" cy="${cy}" r="66" fill="${p.ink}" />`);
        } else {
          items.push(`<rect x="${cx - 56}" y="${cy - 56}" width="112" height="112" fill="none" stroke="${p.ink}" stroke-width="2.5" />`);
        }
      }
    }
    return `<g>${items.join('\n    ')}</g>`;
  },

  // Isometric overlapping planes
  planes: (p, variant) =>
    variant === 'a'
      ? `
  <g>
    <polygon points="320,330 600,190 880,330 600,470" fill="none" stroke="${p.ink}" stroke-width="2.5" />
    <polygon points="320,450 600,310 880,450 600,590" fill="${p.ink}" />
    <polygon points="320,570 600,430 880,570 600,710" fill="none" stroke="${p.ink}" stroke-width="2.5" />
  </g>`
      : `
  <g>
    <polygon points="300,260 540,180 540,640 300,720" fill="${p.ink}" />
    <polygon points="480,260 720,180 720,640 480,720" fill="none" stroke="${p.ink}" stroke-width="2.5" />
    <polygon points="660,260 900,180 900,640 660,720" fill="${p.ink}" fill-opacity="0.88" />
  </g>`,

  // Quarter-arc composition
  quarterArcs: (p, variant) =>
    variant === 'a'
      ? `
  <g>
    <path d="M 320 200 L 600 200 A 280 280 0 0 1 320 480 Z" fill="${p.ink}" />
    <path d="M 880 700 L 600 700 A 280 280 0 0 1 880 420 Z" fill="${p.ink}" />
    <rect x="320" y="200" width="560" height="500" fill="none" stroke="${p.ink}" stroke-width="2" />
    <circle cx="600" cy="450" r="78" fill="none" stroke="${p.ink}" stroke-width="2.5" />
  </g>`
      : `
  <g>
    <path d="M 880 200 L 600 200 A 280 280 0 0 0 880 480 Z" fill="${p.ink}" />
    <path d="M 320 700 L 600 700 A 280 280 0 0 0 320 420 Z" fill="${p.ink}" />
    <rect x="320" y="200" width="560" height="500" fill="none" stroke="${p.ink}" stroke-width="2" />
    <circle cx="600" cy="450" r="78" fill="${p.ink}" />
  </g>`,
};

// 7 Projects (14 files)
const projects = [
  { slug: 'identitati-fragmentate', code: 'P01', motif: 'splitCircles' },
  { slug: 'surogat', code: 'P02', motif: 'nestedSquares' },
  { slug: 'common-borders', code: 'P03', motif: 'gridBars' },
  { slug: 'aural', code: 'P04', motif: 'concentricRings' },
  { slug: 'ziua-in-care-ai-voie-sa-visezi', code: 'P05', motif: 'halfDisc' },
  { slug: 'libera', code: 'P06', motif: 'diagonalSlash' },
  { slug: 'echo-child', code: 'P07', motif: 'roundedCapsules' },
];

for (const proj of projects) {
  writeSvg(
    `assets/projects/${proj.slug}-a.svg`,
    frameSvg({
      width: 1200,
      height: 900,
      label: `${proj.code}-A`,
      palette: LIGHT,
      body: motifs[proj.motif](LIGHT, 'a'),
    })
  );
  writeSvg(
    `assets/projects/${proj.slug}-b.svg`,
    frameSvg({
      width: 1200,
      height: 900,
      label: `${proj.code}-B`,
      palette: DARK,
      body: motifs[proj.motif](DARK, 'b'),
    })
  );
}

// 4 Exhibitions (8 files)
const exhibitions = [
  { slug: 'new-media-district-2026', code: 'E01', motif: 'aperture' },
  { slug: 'volumens-valencia-2026', code: 'E02', motif: 'dotMatrix' },
  { slug: 'ars-electronica-2026', code: 'E03', motif: 'planes' },
  { slug: 'fits-sibiu-2026', code: 'E04', motif: 'quarterArcs' },
];

for (const ex of exhibitions) {
  writeSvg(
    `assets/exhibitions/${ex.slug}-a.svg`,
    frameSvg({
      width: 1200,
      height: 900,
      label: `${ex.code}-A`,
      palette: LIGHT,
      body: motifs[ex.motif](LIGHT, 'a'),
    })
  );
  writeSvg(
    `assets/exhibitions/${ex.slug}-b.svg`,
    frameSvg({
      width: 1200,
      height: 900,
      label: `${ex.code}-B`,
      palette: DARK,
      body: motifs[ex.motif](DARK, 'b'),
    })
  );
}

// 3 Motion Slots (16:9, 1600x900)
const motionSlots = [
  {
    file: 'foreword-slot.svg',
    label: 'MOTION-01',
    palette: DARK,
    body: `
  <g stroke="${DARK.hairline}" stroke-width="1.5" fill="none">
    <line x1="80" y1="450" x2="1520" y2="450" />
    <rect x="80" y="90" width="1440" height="720" />
    <circle cx="800" cy="450" r="260" />
    <circle cx="800" cy="450" r="180" />
    <circle cx="800" cy="450" r="100" />
  </g>
  <polygon points="765,390 765,510 865,450" fill="${DARK.ink}" />
  <g fill="${DARK.ink}" opacity="0.25">
    <rect x="130" y="420" width="12" height="60" />
    <rect x="160" y="380" width="12" height="140" />
    <rect x="190" y="400" width="12" height="100" />
    <rect x="1398" y="400" width="12" height="100" />
    <rect x="1428" y="380" width="12" height="140" />
    <rect x="1458" y="420" width="12" height="60" />
  </g>
  <g font-family="${MONO_FONT}" font-size="18" letter-spacing="0.16em" fill="${DARK.muted}" text-anchor="end">
    <text x="1500" y="130">16:9 REEL PLACEHOLDER</text>
  </g>`,
  },
  {
    file: 'craft-slot-1.svg',
    label: 'MOTION-02',
    palette: LIGHT,
    body: `
  <g stroke="${LIGHT.ink}" stroke-width="2" fill="none">
    <rect x="80" y="90" width="1440" height="720" stroke="${LIGHT.hairline}" />
    <ellipse cx="800" cy="450" rx="520" ry="200" />
    <ellipse cx="800" cy="450" rx="400" ry="150" transform="rotate(14 800 450)" />
    <ellipse cx="800" cy="450" rx="280" ry="100" transform="rotate(-14 800 450)" />
  </g>
  <circle cx="800" cy="450" r="64" fill="${LIGHT.ink}" />
  <polygon points="786,426 786,474 826,450" fill="${LIGHT.bg}" />
  <g font-family="${MONO_FONT}" font-size="18" letter-spacing="0.16em" fill="${LIGHT.muted}" text-anchor="end">
    <text x="1500" y="130">16:9 CRAFT 01</text>
  </g>`,
  },
  {
    file: 'craft-slot-2.svg',
    label: 'MOTION-03',
    palette: DARK,
    body: `
  <g stroke="${DARK.hairline}" stroke-width="1.5" fill="none">
    <rect x="80" y="90" width="1440" height="720" />
  </g>
  <g fill="${DARK.ink}">
    <rect x="260" y="340" width="220" height="220" rx="110" fill="none" stroke="${DARK.ink}" stroke-width="2.5" />
    <rect x="530" y="290" width="540" height="320" rx="160" fill="none" stroke="${DARK.ink}" stroke-width="2.5" />
    <rect x="1120" y="340" width="220" height="220" rx="110" fill="none" stroke="${DARK.ink}" stroke-width="2.5" />
  </g>
  <circle cx="800" cy="450" r="68" fill="${DARK.ink}" />
  <polygon points="786,426 786,474 826,450" fill="${DARK.bg}" />
  <g font-family="${MONO_FONT}" font-size="18" letter-spacing="0.16em" fill="${DARK.muted}" text-anchor="end">
    <text x="1500" y="130">16:9 CRAFT 02</text>
  </g>`,
  },
];

for (const m of motionSlots) {
  writeSvg(
    `assets/motion/${m.file}`,
    frameSvg({
      width: 1600,
      height: 900,
      label: m.label,
      palette: m.palette,
      body: m.body,
      showCrosshair: false,
    })
  );
}

console.log('Generated 27 standalone monochrome SVG assets.');
