# PHASE 0: THE PRIMORDIAL GENESIS — REPORT
**Project:** The Dewaart (`dewa/`)
**Date:** 2026-05-10
**Status:** ✅ COMPLETE — Foundation Ready for Phase 1

---

## 1. SYSTEM ARCHITECTURE

```
dewa/
├── src/
│   ├── app/
│   │   ├── favicon.ico
│   │   ├── globals.css          ← Divine Palette + Tailwind v4 @theme tokens
│   │   ├── layout.tsx           ← Root layout with Nav, metadata, Google Fonts
│   │   └── page.tsx             ← Hero + Five Sacred Traditions preview
│   │
│   ├── components/
│   │   ├── shared/
│   │   │   ├── Button.tsx       ← CVA variants: gold | ghost | cyan | text
│   │   │   ├── Nav.tsx          ← Scroll-aware header + mobile menu
│   │   │   ├── Footer.tsx       ← Country links + site nav
│   │   │   └── index.ts
│   │   │
│   │   └── sanctuary/
│   │       ├── SanctuaryCanvas.tsx  ← R3F canvas (gold sphere, ENV, orbit)
│   │       └── index.ts
│   │
│   ├── hooks/
│   │   ├── useScrollProgress.ts     ← Normalised 0–1 scroll value
│   │   ├── useSanctuaryStore.ts     ← Zustand: activeCountry + isImmersive
│   │   └── index.ts
│   │
│   ├── lib/
│   │   └── constants/
│   │       ├── countries.ts         ← 5-country metadata (IN/NP/MM/TH/BT)
│   │       ├── site.ts              ← SITE config + NAV_LINKS
│   │       └── index.ts
│   │
│   └── styles/
│       └── (global tokens live in globals.css via @theme)
│
├── next.config.ts
├── tsconfig.json
├── postcss.config.mjs
├── package.json
└── PHASE_0_GENESIS_REPORT.md
```

---

## 2. TECH SPECS — Installed Versions

| Library | Version | Role |
|---|---|---|
| `next` | **16.2.6** | Framework — App Router |
| `react` | **19.2.4** | UI Runtime |
| `react-dom` | **19.2.4** | DOM Renderer |
| `typescript` | **5.x** | Type Safety |
| `tailwindcss` | **4.x** | Utility CSS (CSS-native config) |
| `framer-motion` | **12.38.0** | Animations & Transitions |
| `gsap` | **3.15.0** | Timeline Animations (Phase 1+) |
| `three` | **0.184.0** | 3D Engine |
| `@react-three/fiber` | **9.6.1** | React bindings for Three.js |
| `@react-three/drei` | **10.7.7** | R3F helpers (Environment, OrbitControls, etc.) |
| `zustand` | **5.0.13** | Global State Management |
| `class-variance-authority` | **0.7.1** | Component variant system (CVA) |

---

## 3. DESIGN TOKEN DOCUMENTATION

### 3.1 The Divine Palette

Defined in `src/app/globals.css` using Tailwind v4's `@theme inline` directive — tokens are available as CSS custom properties AND as Tailwind utility classes (`bg-deep-obsidian`, `text-electric-gold`, etc.).

#### Background Layers (Dark Void System)
| Token | Hex | Usage |
|---|---|---|
| `--color-void` | `#050505` | Deepest background (footer, modal overlays) |
| `--color-deep-obsidian` | `#0A0A0A` | Primary page background |
| `--color-slate-gray` | `#1A1A1A` | Surface / card backgrounds |
| `--color-surface` | `#111111` | Elevated surfaces |
| `--color-surface-elevated` | `#1E1E1E` | Hovered/active surfaces |

#### Accent Colors
| Token | Hex | Usage |
|---|---|---|
| `--color-electric-gold` | `#D4AF37` | Primary accent — CTAs, titles, borders |
| `--color-electric-gold-muted` | `#A08828` | Secondary gold, disabled states |
| `--color-electric-gold-bright` | `#F0C84A` | Hover highlights |
| `--color-cyan-focus` | `#00FFFF` | Focus rings, interactive highlights |
| `--color-cyan-dim` | `#00CCCC` | Dimmed cyan for secondary accents |

#### Text Scale
| Token | Hex | Usage |
|---|---|---|
| `--color-text-primary` | `#F5F5F0` | Headings, body copy |
| `--color-text-secondary` | `#A0A0A0` | Nav links, captions |
| `--color-text-muted` | `#555555` | Descriptions, subtitles |
| `--color-text-gold` | `#D4AF37` | Gold-tone labels |

#### Structural
| Token | Hex | Usage |
|---|---|---|
| `--color-border-subtle` | `#2A2A2A` | Dividers, card borders |
| `--color-border-gold` | `#D4AF3740` | Translucent gold borders |

### 3.2 Typography System

Two typefaces loaded via `next/font/google` (zero layout shift, self-hosted):

#### Cormorant Garamond (`--font-serif`)
- **Weights:** 300, 400, 500, 600, 700 + Italic variants
- **Usage:** All display headings, hero type, country names
- **Personality:** Authority, grace, antiquity — commands reverence
- **Scale:** Hero at 108px / Section heads at 48–72px

#### Inter (`--font-sans`)
- **Weights:** 300, 400, 500, 600
- **Usage:** Navigation, body copy, labels, tracking-spaced uppercase overlines
- **Personality:** Precision, minimal, Ableton-like neutrality
- **Pattern:** Extreme letter-spacing (`tracking-[0.3–0.5em]`) + uppercase for labels

### 3.3 Motion Design Language

- **Entry curve:** `[0.16, 1, 0.3, 1]` — fast settle, no bounce (Expo-Out feel)
- **Stagger:** 120ms per element for list reveals
- **Hover:** `scale(1.02)` on buttons, color transitions at 300ms
- **Scroll indicator:** Pulsing `scaleY` on gold line, 2s loop

### 3.4 Country Accent Colors

Each of the 5 sacred origins has its own accent for visual identity:

| Country | Accent |
|---|---|
| India (IN) | `#FF6B35` — Saffron Flame |
| Nepal (NP) | `#C0392B` — Crimson Sacred |
| Myanmar (MM) | `#F39C12` — Golden Pagoda |
| Thailand (TH) | `#27AE60` — Emerald Kingdom |
| Bhutan (BT) | `#8E44AD` — Thunder Dragon Violet |

---

## 4. NEXT STEPS — TRANSITION TO PHASE 1

### Phase 1: "The Portal to Divinity" (Landing Page)

The foundation is ready. The following must be built in Phase 1:

#### 4.1 Immersive Hero
- [ ] Full-viewport video/canvas background (R3F particle field or WebGL shader)
- [ ] GSAP `ScrollTrigger` for cinematic reveal sections
- [ ] Parallax text layers using Framer Motion `useScroll` + `useTransform`

#### 4.2 Collections Preview
- [ ] Masonry/grid layout for artwork cards (art-direction responsive)
- [ ] Hover: artwork zoom + gold overlay with title reveal
- [ ] Filter bar by country code (using `useSanctuaryStore`)

#### 4.3 Country Portals
- [ ] Full-page route per country (`/origins/[code]`)
- [ ] Country-specific color theme (swap CSS custom properties via `data-country`)
- [ ] Transition: morphing gold line between sections (GSAP)

#### 4.4 SanctuaryCanvas Upgrade
- [ ] Replace placeholder sphere with HDR-lit artifact pedestal
- [ ] Add `Spotlight` with gold gobo for museum-quality lighting
- [ ] `useGLTF` loader ready for actual sculpture meshes (Phase 2)

#### 4.5 Performance
- [ ] `next/image` for all artwork with `priority` on above-fold
- [ ] Route-based code splitting (already provided by App Router)
- [ ] Lighthouse target: Performance ≥ 90, LCP < 2.5s

---

## ARCHITECT'S NOTE

The Primordial Genesis is complete. Every structural decision made in Phase 0 is **intentional and load-bearing**:

- Tailwind v4's `@theme inline` means design tokens live in CSS — no JavaScript config to manage, no build-time token generation. Swap a hex value and the entire system responds.
- The CVA `Button` is the DNA of all interactive elements — add `variant="cyan"` for tech-adjacent actions, `variant="gold"` for primary sacred actions.
- `useSanctuaryStore` is intentionally thin — it will be the single truth for which country "owns" the current viewport, driving color-theme swaps, canvas skybox changes, and ambient audio in Phase 3.
- R3F `SanctuaryCanvas` is currently a placeholder — its architecture (Canvas → Suspense → Environment → Mesh) is correct and production-scalable.

**The sanctuary breathes. Phase 1 can begin.**
