# Implementation Plan — Beto.Creative Portfolio

A clean, static, self-hostable Swiss/editorial portfolio website for **Beto.Creative** (Rusu Robert-Emanuel), an independent conceptual and interdisciplinary visual artist based in Iași, Romania.

## 1. Project Overview & Editorial Direction

- **Goal**: Recreate and complete the editorial portfolio structure inspired by the reference Framer layout cadence—translating its 3-column micro-header rhythm (`SECTION | YEAR | BETO.CREATIVE`), stacked hero luminance ramp, custom **AMF** logo mark, staggered project grid, hairline-divided timeline/practice tables, visual journal, and editorial footer—into a clean, zero-dependency-bloat static Astro site.
- **Visual System**: High-contrast dark editorial palette matching the reference site (`#000000` canvas, `#0D0D0D` / `#161616` surfaces, `#FFFFFF` primary ink, `#8C8C8C` muted ink, `#1F1F1F` hairlines, solid `#FFFFFF` accent band & hover-inverted pill CTAs). Wireframe circular ring removed per user direction; uploaded white AMF logo (`public/assets/graphics/amf-logo-white.png`) integrated. Zero mention of Framer anywhere in the UI.
- **Single Source of Truth**: All editable artist copy, projects, exhibitions, education, practice, awards, media slots, and links live in `src/data/portfolio.json` (scaffolded in Phase 2, populated with exact real data in Phase 3).
- **Portability**: Full subpath safety via `withBase(...)` so the exact same codebase deploys cleanly to a GitHub Pages subpath (`/<repo-name>/`) and a root-domain Docker/Nginx home server (`/`).

## 2. Folder Structure

```text
beto-portfolio/
├── astro.config.mjs                # Static output, SITE_URL & BASE_PATH aware, sitemap
├── package.json
├── tsconfig.json
├── implementation_plan.md
├── ASSET_REPLACEMENT_GUIDE.md
├── scripts/
│   └── generate-placeholders.mjs   # Deterministic generator for 27 monochrome SVGs
├── public/
│   ├── favicon.svg                 # Minimal geometric emblem
│   └── assets/
│       ├── graphics/
│       │   └── amf-logo-white.png  # User-supplied white AMF logo (1994x2000 RGBA)
│       ├── portrait/
│       │   └── beto-portrait.svg   # 4:5 (BIO)
│       ├── projects/               # 7 paired 4:3 covers (P01-A/B … P07-A/B)
│       ├── exhibitions/            # 4 paired 4:3 covers (E01-A/B … E04-A/B)
│       └── motion/                 # 3 16:9 poster/video placeholders (MOTION-01…03)
├── src/
│   ├── styles/
│   │   └── global.css              # Tailwind v4 + dark @theme tokens + self-hosted fonts
│   ├── utils/
│   │   └── url.ts                  # withBase(path) helper
│   ├── types/
│   │   └── portfolio.ts            # TypeScript schema matching portfolio.json
│   ├── data/
│   │   ├── portfolio.json          # Scaffolded Phase 2 -> Real data Phase 3
│   │   └── portfolio.ts            # Typed loader + isPlaceholderUrl helper
│   ├── layouts/
│   │   └── BaseLayout.astro        # Phase 2
│   ├── components/                 # Phase 2
│   │   ├── SectionHeader.astro
│   │   ├── Navbar.astro
│   │   ├── VideoSlot.astro
│   │   ├── ProjectCard.astro
│   │   ├── ExhibitionCard.astro
│   │   ├── Marquee.astro
│   │   └── Footer.astro
│   └── pages/
│       ├── index.astro             # Phase 2 full 11-section Home
│       ├── gallery.astro           # Phase 2 filterable gallery
│       ├── 404.astro               # Phase 2 custom 404 (/404.html)
│       ├── work/[slug].astro       # Phase 2 project detail route
│       └── exhibition/[slug].astro # Phase 2 exhibition detail route
├── .github/workflows/
│   └── deploy-pages.yml            # Added in Phase 5
├── Dockerfile                      # Added in Phase 5
├── nginx.conf                      # Added in Phase 5
├── docker-compose.yml              # Added in Phase 5
├── .dockerignore                   # Added in Phase 5
└── .gitignore                      # Added in Phase 5
```

## 3. Design Tokens

| Token | Value | Usage |
| --- | --- | --- |
| `--color-bg` | `#000000` | Primary page canvas (matches reference site) |
| `--color-surface` | `#0D0D0D` | Cards, subtle dark frames |
| `--color-surface-alt` | `#161616` | Elevated secondary dark surfaces |
| `--color-ink` | `#FFFFFF` | Primary display/body text, solid keyword band, inverted hover fills |
| `--color-muted` | `#8C8C8C` | Secondary descriptions, dates, micro-labels |
| `--color-subtle` | `#525252` | Tertiary stepped hero ramp |
| `--color-dim` | `#262626` | Lowest luminance stepped hero text |
| `--color-border` | `#1F1F1F` | `1px` structural hairlines & table dividers |
| `--color-border-strong` | `#333333` | Emphasized dark borders |
| `--font-sans` | `'Inter Variable', ui-sans-serif, system-ui, sans-serif` | Display headings & editorial body (self-hosted via `@fontsource-variable/inter`) |
| `--font-mono` | `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` | Micro-labels, indices, corner tags (self-hosted via `@fontsource/jetbrains-mono`) |

- **Gutters & Rhythm**: Fluid outer horizontal padding `clamp(1rem, 2.5vw, 2rem)`, `1px solid #1F1F1F` dividers framing every section's 3-column micro-header, generous vertical section spacing.
- **Media & Controls**: Rounded corners (`12px`) on media frames, full-pill outlined buttons (`border: 1px solid #FFFFFF`) that invert smoothly to `#FFFFFF` fill with `#000000` text on hover.

## 4. Routes Plan (Phase 2)

1. `/` — Full 11-section editorial Home:
   1. Sticky minimal `Navbar` (`Beto.Creative`, quick links `Home`, `Gallery`, `Work`, `Contact`, location/role micro-label)
   2. Hero / Marquee (`Web.Portfolio` stepped ramp, `Beto.Creative` display/marquee, geometric ring + starburst marks, metadata row)
   3. Short Bio (`beto-portrait.svg`, artist statement, `Contact` pill, Instagram link)
   4. Selected Projects (`Projects`, `2025 — 26`, intro, `SEE WORKS`, staggered dual-image grid linking to `/work/[slug]`)
   5. Education (`2023 — present`, two-column hairline timeline rows)
   6. Foreword (`2025 — 26`, `VideoSlot`, conceptual statement, `SEE WORKS`)
   7. Practice / Experience (`Experience. Practice`, hairline-separated rows)
   8. Awards & Visual Archive (`The Creative` recognition, horizontal geometric strip, archive/collaborator count)
   9. Craft / Visual Showcase (responsive strip combining `VideoSlot` frames and geometric stills)
   10. Visual Journal — Exhibitions (cards linking to `/exhibition/[slug]`)
   11. Final Section / Footer (compact thumbnail strip, bio, `Back To Top`, Quick Links, Networks, copyable email with inline `Copied` state, copyright `2025 — 26 Beto.Creative`)
2. `/work/[slug]` — Project detail page for all 7 projects with media gallery (`-a`/`-b`), metadata, summary, and prev/next navigation.
3. `/exhibition/[slug]` — Exhibition detail page for all 4 exhibitions with date, tag, gallery, excerpt, and back link.
4. `/gallery` — Filterable/scannable grid of all projects and exhibitions.
5. `/404.html` — Minimal styled 404 matching the site design (`src/pages/404.astro`).

## 5. Geometric Placeholder & Custom Graphics Strategy

- All 29 SVGs are lightweight, standalone monochrome vectors generated deterministically by `scripts/generate-placeholders.mjs` with zero external fonts or URLs.
- Corner identifiers use system monospace stacks (`BIO`, `P01-A`, `P01-B`, …, `E04-B`, `MOTION-01`…`MOTION-03`).
- Paired assets (`-a.svg` vs `-b.svg`) invert contrast and transform geometry:
  - `-a.svg`: light `#F4F4F4` background with `#0B0B0B` architectural/geometric composition.
  - `-b.svg`: inverted `#0B0B0B` dark background with `#FAFAFA` rotated/shifted composition so hover swaps are unmistakable during local QA.
- Two editable hero/editorial marks (`hero-ring.svg` wireframe orbital torus and `hero-starburst.svg` 4-point rayburst) mirror the structural motifs of the reference layout and can be customized before/during Phase 2.
- Motion slots (`foreword-slot.svg`, `craft-slot-1.svg`, `craft-slot-2.svg`) use `16:9` aspect ratio as poster/placeholder frames until `.mp4`/`.webm` reels are supplied.

## 6. Animation & Interaction Plan (Phase 4)

- **Smooth Scroll**: `Lenis` synchronized cleanly with `GSAP ScrollTrigger` via `gsap.ticker`.
- **Marquees**: Continuous horizontal loops for hero/section display titles (`Beto.Creative`, `Exhibitions`) that decelerate gracefully on hover.
- **Scroll Reveals**: Staggered `power3.out` reveals for section headings, hairlines, and table rows triggered on enter.
- **Hover States**: Dual-image (`-a` / `-b`) crossfade + subtle scale (`1.03`) on project and exhibition cards; pill button color inversion.
- **Copy Email**: One-click clipboard copy with inline `Copied` state (no browser alerts).
- **Reduced Motion**: Respect `@media (prefers-reduced-motion: reduce)` and `matchMedia` in JS—disabling Lenis smooth wheel hijacking, continuous marquee animation, and heavy scroll transforms.

## 7. Execution Phases & Verification Gates

- **Phase 1 — Scaffold, URL Utility & Geometric Test Images**: `implementation_plan.md`, Astro/Tailwind/GSAP/Lenis setup, `astro.config.mjs`, `src/utils/url.ts`, 29 standalone monochrome SVGs, `ASSET_REPLACEMENT_GUIDE.md`, Phase 1 smoke-test page, `withBase` & SVG & build verification (`/` and `/beto-portfolio`).
- **Phase 2 — Layout, Components & Dynamic Routes**: `BaseLayout.astro`, 6 core components, all 5 routes wired through `withBase(...)`, build check.
- **Phase 3 — Populate Real Data**: Exact `src/data/portfolio.json` dataset (keeping `TODO_` placeholders explicit), full link/asset integrity check.
- **Phase 4 — Motion, Interactions, SEO & Responsive QA**: Lenis+GSAP sync, marquees, reduced motion, clipboard copy, SEO/OG/sitemap, `1440px` desktop & `390px` mobile visual QA.
- **Phase 5 — GitHub Pages Preview & Docker Deployment Package**: `.gitignore`, `.github/workflows/deploy-pages.yml`, `Dockerfile`, `nginx.conf`, `docker-compose.yml`, `.dockerignore`, root & subpath build verification, final handoff checklist.
