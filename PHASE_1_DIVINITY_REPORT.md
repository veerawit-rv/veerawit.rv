# PHASE 1: THE PORTAL TO DIVINITY — REPORT

> Build Status: CLEAN · TypeScript: 0 errors · CSS: 0 warnings
> Build Time: ~2.1s (Turbopack) · Next.js 16.2.6 · React 19

---

## 1. VISUAL BREAKDOWN

### Hero — "The Void"
A full-viewport hero with three layered visual systems:
- **Gold Dust Particles** (`HeroCanvas.tsx`): 280 R3F points drifting upward on `useFrame`, each with a random speed (0.003–0.009 units/frame), looping infinitely. Color `#D4AF37`, size `0.04` with `sizeAttenuation`. The canvas is `pointer-events: none` so it never blocks interaction.
- **GSAP Divine Reveal**: The headline `<h1>` is animated from `blur(28px) opacity(0) y(20)` → `blur(0) opacity(1) y(0)` over 2.4s with `power4.out`. This creates the "emerge from the void" effect.
- **Framer Motion Stagger**: All other elements (eyebrow, subtitle, CTAs, scroll cue) use a staggered `fadeUp` variant with `delay: i * 0.14`.
- **Background**: 80×80px gold grid at 2.5% opacity (Ableton-style), central radial glow at 2.5% opacity/160px blur.

### Sacred Traditions — "Five Pillars"
Horizontal timeline-style list with:
- GSAP `ScrollTrigger` that fires `backgroundColor` transitions on the background div as each country panel enters/exits the viewport (`start: 'top 55%'`).
- Country name color-shifts to its accent on hover using inline style handlers (avoids framer-motion conflict with GSAP).
- Tradition tags with `group-hover:border-[#D4AF3730]` transition on the parent.

### Golden Pedestal Showcase (`SanctuaryCanvas.tsx`)
Four-mesh golden pedestal:
1. **Base plinth** — `BoxGeometry`, `#A08828`, metalness 0.9
2. **Column** — `CylinderGeometry` tapered, `#C09030`
3. **Capital** — `CylinderGeometry` inverted, `#D4AF37`
4. **Lotus Orb** — `SphereGeometry` 64×64, `#F0C84A`, emissive 0.08
5. **Halo Ring** — `TorusGeometry`, 100% metalness, emissive 0.2

Wrapped in `<Float speed={1.4} rotationIntensity={0.25} floatIntensity={0.45}>` from `@react-three/drei`.

**Mouse-reactive SpotLight**: `useFrame` lerps the spotlight's `x/y` position toward the normalized mouse coordinates (factor 0.06), creating a museum-quality lighting sweep as the user moves the cursor.

### Collections Preview — "Sacred Masterworks"
3-column responsive grid (1 → 2 → 3 cols) of 6 artwork cards:
- `aspect-[3/4]` card ratio
- `whileHover: { scale: 1.05 }` on the image container with `duration: 0.9, ease: DIVINE_EASE`
- Electric-gold border glow on hover: `inset 0 0 80px ${accent}18, inset 0 0 0 1px ${accent}50`
- Sacred Geometry placeholder: three nested rotated squares with a central glowing dot in the country's accent color — all rotating on hover.
- Per-country accent color badge (top-left corner of each card).
- Accent-colored hairline underline revealed via `whileInView scaleX` animation.

### Oracle Search — "Seek by Intention"
Full-screen overlay (`z-index: 100`) with:
- 8 sacred intentions: Peace · Power · Protection · Devotion · Wisdom · Abundance · Transformation · Liberation
- Each displayed with English label + Sanskrit glyph (Devanagari)
- Live-filtering input: searches both label and description as the user types
- `Esc` key closes the overlay
- A gentle "Seeking: {intention}" footer appears when an intention is selected

### Sanctuary Mode
- **Toggle**: available in Nav (desktop) + Hero section
- **Effect**: `SanctuaryModeOverlay` renders a `rgba(4,4,4,0.72)` dim veil + a `radial-gradient` candlelight that follows the cursor in real time using `useEffect` + direct DOM style mutation (avoids React re-renders per frame)
- **Body attribute**: sets `data-sanctuary="true"` on `<body>` enabling CSS `text-shadow` gold halos on hover for links/buttons

---

## 2. MOTION LOGIC

### Entry Curve — `[0.16, 1, 0.3, 1]` (used everywhere as `E`)
Custom cubic-bezier that delivers a fast initial acceleration with a long, luxurious settle. Identical to the iOS spring curve used in high-end fashion e-commerce.

### GSAP Timelines

| Component | Tool | Effect |
|-----------|------|--------|
| `HeroSection` | `gsap.fromTo` | blur 28px → 0, opacity 0 → 1, y 20 → 0, 2.4s power4.out |
| `SacredTraditions` | `ScrollTrigger` per panel | backgroundColor country accent at 10% opacity |
| `SanctuaryCanvas` | `useFrame` lerp | SpotLight position follows normalized mouse |
| `HeroCanvas` | `useFrame` per-particle | y += speed; wrap at ±8 units |

### Framer Motion Variants

| Variant | Usage |
|---------|-------|
| `fadeUp` | Hero eyebrow, subtitle, CTAs, section headers |
| `lineReveal` | Decorative horizontal lines flanking eyebrow |
| `whileInView` | All section headers, country panels, artwork cards |
| `whileHover: { x: 6 }` | Country panel rows |
| `whileHover: { scale: 1.05 }` | Artwork card images |

### Stagger Pattern
All list items (country panels, artwork cards, oracle intentions) use `delay: index * N` where `N` varies 0.04–0.1 depending on list density.

---

## 3. PERFORMANCE AUDIT

| Metric | Estimate | Notes |
|--------|----------|-------|
| Build size (JS) | ~240kb gzip (R3F + GSAP + framer-motion) | Code-split per route |
| LCP target | < 2.0s | Hero text is CSS-rendered (no image); GSAP blur starts at 0.6s delay |
| Canvas FPS | 60fps locked | Only 280 particles; `needsUpdate` flag pattern; no geometry allocation per frame |
| Scroll listeners | passive | All `addEventListener` calls use `{ passive: true }` |
| GSAP context | `ctx.revert()` | All ScrollTriggers cleaned up on unmount — no memory leaks |
| R3F canvas | `alpha: true` | No overdraw on transparent background |
| Next/image | Used | All `<Image>` components include `sizes` prop for responsive loading |
| Font loading | `display: 'swap'` | No layout shift from font; Cormorant + Inter preloaded |

---

## 4. USER FLOW

```
Landing (The Void)
│
├─ Hero loads: Gold dust particles rise from void
│   GSAP blur-reveal: "The Dewaart" emerges after 0.6s
│   Staggered CTAs appear at 0.5–0.7s
│
├─ [Enter the Sanctuary] → /sanctuary (future)
│
├─ [Seek an Intention] → Oracle Search overlay
│   User types or selects from 8 sacred intentions
│   Esc closes → returns to landing
│
├─ Scroll ↓ — Sacred Traditions
│   GSAP ScrollTrigger: background shifts to country accent
│   Zustand setActiveCountry() fires → store updated globally
│   (Future: Nav accent indicator reacts to active country)
│
├─ Scroll ↓ — Golden Pedestal
│   3D pedestal floats, SpotLight follows mouse
│   [Museum-quality] feature list stagger-reveals
│
├─ Scroll ↓ — Sacred Masterworks
│   6 artwork cards reveal with whileInView stagger
│   Hover: image scales 1.05x, gold border glows
│   [View All] → /collections
│
├─ Scroll ↓ — Private Acquisition CTA
│   Minimal dot-grid background
│   [Begin an Inquiry] → /acquire
│
└─ Footer
    Country links → /collections?origin={code}
    Gallery navigation
```

### Sanctuary Mode activation (any point in flow)
```
User clicks [Sanctuary Mode] in Nav or Hero
  → isImmersive: true (Zustand)
  → body[data-sanctuary="true"] set
  → Dim veil fades in (0.9s)
  → Cursor becomes candlelight source
  → Gold text-shadow reveals on all interactive elements
Click again → all reversed
```

---

## 5. NEW FILES CREATED

```
src/
├─ components/
│   ├─ hero/
│   │   ├─ HeroCanvas.tsx      R3F gold dust particles
│   │   ├─ HeroSection.tsx     Full viewport hero
│   │   └─ index.ts
│   ├─ sanctuary/
│   │   └─ SanctuaryCanvas.tsx ← Upgraded: Golden Pedestal + Float + SpotLight
│   ├─ sections/
│   │   ├─ SacredTraditions.tsx GSAP ScrollTrigger country transitions
│   │   ├─ CollectionsPreview.tsx 6-card artwork grid
│   │   ├─ ArtworkCard.tsx      Sacred geometry placeholder + hover effects
│   │   └─ index.ts
│   ├─ oracle/
│   │   ├─ OracleSearch.tsx     Full-screen intention search
│   │   └─ index.ts
│   └─ layout/
│       ├─ SanctuaryModeOverlay.tsx Candlelight cursor effect
│       └─ index.ts
└─ hooks/
    └─ useMousePosition.ts      Raw mouse coordinates hook
```

---

*PHASE 1 COMPLETE — THE PORTAL IS OPEN.*
