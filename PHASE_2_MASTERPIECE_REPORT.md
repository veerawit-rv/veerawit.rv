# PHASE 2: THE DIVINE MASTERPIECE & PRIVATE VAULT — REPORT

> Build Status: CLEAN · TypeScript: 0 errors · Pages: 13 static (8 SSG artwork pages)
> Build Time: ~2.2s (Turbopack) · Next.js 16.2.6

---

## 1. ARCHITECTURE — `/collections/[id]`

### Route Strategy

```
app/
├── collections/
│   ├── page.tsx                  ← Server Component (metadata + header)
│   ├── CollectionsClient.tsx     ← 'use client' (filter state + grid)
│   └── [id]/
│       ├── page.tsx              ← Server Component (generateMetadata + generateStaticParams)
│       └── MasterpieceClient.tsx ← 'use client' (interactive altar)
```

**Pattern:** Server Components handle metadata and static rendering; Client Components handle interactivity. This ensures:
- Full SSG prerendering for all 8 artwork pages at build time
- Dynamic `<title>` and OpenGraph metadata per artwork
- Zero hydration cost for static content
- `params` handled as `Promise<{ id: string }>` (Next.js 16 API)

### `generateStaticParams`

All 8 artworks are prerendered at build time:

| Route | Status |
|---|---|
| `/collections/shiva-nataraja-chola-bronze` | SSG |
| `/collections/green-tara-pala-gilt-copper` | SSG |
| `/collections/mandalay-buddha-lacquered-teak` | SSG |
| `/collections/sukhothai-walking-buddha` | SSG |
| `/collections/bhairava-thangka-drukpa` | SSG |
| `/collections/prajnaparamita-gilt-bronze` | SSG |
| `/collections/avalokiteshvara-medieval-stone` | SSG |
| `/collections/ganesha-vijayanagara-granite` | SSG |

---

## 2. THE MASTERPIECE STAGE — Enhanced 3D Lighting

### Material-Accurate Physics

The `MasterpieceStage` renders different material properties based on the artwork's `materialCategory`:

| Category | Metalness | Roughness | Effect |
|---|---|---|---|
| Bronze | 0.90 | 0.08 | Warm, deep reflection — reveals "the grain of metal" |
| Gilt | 0.95 | 0.04 | Ultra-specular gold — micro-reflections change dramatically with light angle |
| Stone | 0.04 | 0.80 | Diffuse, matte — side-lighting reveals surface texture |
| Wood | 0.00 | 0.90 | Fully diffuse — frontal vs side light shows "grain of wood" |
| Textile | 0.30 | 0.55 | Semi-specular — shows weave structure under raking light |

### Mouse-Reactive SpotLight (Enhanced)

Phase 2 dramatically increases lighting intensity and sharpness vs Phase 1:

| Parameter | Phase 1 | Phase 2 |
|---|---|---|
| SpotLight intensity | 5 | 10 (metal) / 6 (stone/wood) |
| Angle | 0.35 | 0.22 (tighter beam) |
| Penumbra | 0.90 (soft) | 0.55 (sharper shadows) |
| Shadow map | 1024px | 2048px (higher detail) |
| Mouse sensitivity | `factor 0.06` | `factor 0.07` |

The tighter spotlight angle + sharper penumbra means moving the cursor creates dramatic raking light that simulates a conservation specialist's torch sweeping across the surface — revealing material texture in real time.

### Geometry Forms by Material

```
Bronze/Gilt  → Icosahedron (multi-faceted divinity) on Golden Pedestal
Stone        → Octahedron (angular deity form)
Wood         → Icosahedron (carved form)
Textile      → Flat Plane with frame ring (thangka presentation)
```

---

## 3. INQUIRY FLOW LOGIC

### Four-Step Multi-Modal Journey

```
Step 1: Identity
  → Full Name, Email, Country, Phone (optional)
  → Validation: name + email required to advance

Step 2: Acquisition Intent (4 options)
  → Private Collection (investment)
  → Museum / Institution (public exhibition)
  → Active Worship (devotional use)
  → Sacred Gift (consecrated present)
  → Validation: selection required to advance

Step 3: Requirements & Ritual
  → Free-text notes (requirements, shipping, questions)
  → [Ritual of Consecration — พิธีเบิกเนตร] opt-in toggle
      Arranges traditional monk/priest consecration at destination

Step 4: Confirmation
  → Summary of all choices
  → "Our curatorial team will respond within 48 hours"
```

### State Management

```tsx
// Local state — inquiry data is ephemeral, not persisted
const [step, setStep] = useState<1|2|3|4>(1)
const [dir, setDir] = useState(1)       // ±1 for slide direction
const [data, setData] = useState<InquiryData>(INITIAL)
```

### Framer Motion Step Transitions

Each step slides in from the direction of travel:
- Forward: `x: 40 → 0` (enter), `x: 0 → -40` (exit)
- Backward: `x: -40 → 0` (enter), `x: 0 → 40` (exit)

---

## 4. THE COLLECTIONS EXPLORER

### Filter Bar (Ableton-style)

Thin, sticky horizontal filter bar with three filter dimensions:

- **Origin**: 5 country pills with per-country accent colors
- **Material**: Bronze · Stone · Wood · Textile · Gilt
- **Energy**: 8 Sanskrit-named intentions (from Oracle Search)

Filter state is local (`useState`) — URL params not implemented in this phase (future: searchParams for shareable filters).

### Load More with Gold-Thread Animation

```tsx
// Reveals 6 more items per click with 800ms simulated load
const loadMore = () => {
  setLoading(true)
  setTimeout(() => {
    setVisible((v) => Math.min(v + 6, artworks.length))
    setLoading(false)
  }, 800)
}
```

The `GoldLoader` animates a single gold thread sweep across a dark line — minimal, precise, luxurious.

---

## 5. SACRED COLLECTION (Wishlist)

Implemented as a persisted Zustand store:

```tsx
// localStorage key: 'dewaart-sacred-collection'
const useSacredCollection = create(persist(
  (set, get) => ({
    ids: [],
    add: (id) => ...,
    remove: (id) => ...,
    toggle: (id) => ...,  // used by SacredCollectionToggle
    has: (id) => get().ids.includes(id),
  }),
  { name: 'dewaart-sacred-collection' }
))
```

The `SacredCollectionToggle` appears on both the Collections grid card AND the Masterpiece detail page. State persists across sessions via localStorage.

---

## 6. SEO & DYNAMIC METADATA

Each artwork detail page generates:

```tsx
export async function generateMetadata({ params }) {
  const artwork = getArtworkById(id)
  return {
    title: artwork.title,                          // "<h1>" = page title
    description: artwork.description,              // 160-char SEO description
    openGraph: {
      title: `${artwork.title} — The Dewaart`,
      description: `${century} · ${material} · ${origin}. ${description}`,
      type: 'website',
    },
    twitter: { card: 'summary_large_image', ... }
  }
}
```

---

## 7. PROVENANCE TIMELINE

An animated vertical spine with event nodes. The final node (current owner: The Dewaart) glows in the country's accent color with `box-shadow`. Each entry reveals on scroll with `whileInView { x: -16 → 0 }`.

Typical provenance chain: **Origin → Colonial/Transition Period → 20th-Century Collection → The Dewaart**

---

## 8. WHITE-GLOVE SERVICE SECTION

6 services displayed in a `3×2` grid:

1. Expert Museum-Grade Crating
2. Climate-Controlled Transport
3. Installation & Display Guidance
4. Scholarly Documentation Package
5. Post-Acquisition Support
6. **Ritual of Consecration — พิธีเบิกเนตร** ← highlighted with accent border

The **พิธีเบิกเนตร** (Eye-Opening Ceremony) service is The Dewaart's key differentiator — it transforms a luxury purchase into a sacred act.

---

## 9. NEW FILES CREATED

```
src/
├── lib/
│   └── data/
│       ├── artworks.ts           8 full artworks with provenance, attributes, energy tags
│       └── index.ts
├── hooks/
│   └── useSacredCollection.ts    Persisted Zustand wishlist
├── app/
│   ├── collections/
│   │   ├── page.tsx              Server Component — collections header
│   │   └── CollectionsClient.tsx Client — filter state + grid
│   └── collections/[id]/
│       ├── page.tsx              Server Component — generateMetadata + generateStaticParams
│       └── MasterpieceClient.tsx Client — full altar layout
└── components/
    ├── collections/
    │   ├── FilterBar.tsx         Ableton-style sticky filter
    │   ├── CollectionsGrid.tsx   Grid with Load More + gold loader
    │   ├── MasterpieceStage.tsx  Material-accurate R3F with dramatic SpotLight
    │   ├── SacredAttributes.tsx  Animated SVG icons + attributes grid
    │   ├── ProvenanceTimeline.tsx Vertical scroll-reveal timeline
    │   ├── InquiryModal.tsx      4-step modal with consecration opt-in
    │   ├── WhiteGloveSection.tsx Service grid with Ritual of Consecration highlight
    │   ├── SacredCollectionToggle.tsx Animated diamond wishlist button
    │   └── index.ts
    └── ui/
        ├── GoldLoader.tsx        Gold thread sweep animation
        └── index.ts
```

---

## 10. USER FLOW — THE COMPLETE JOURNEY

```
Landing (Phase 1)
│
├─ [View All] or Navigation → /collections
│   FilterBar: filter by Origin / Material / Energy
│   CollectionsGrid: 6 shown, Load More reveals 3 more per click
│   Gold thread animates during load
│   Click any card → /collections/[id]
│
└─ /collections/[id] — THE ALTAR
    ├─ Left panel: 3D MasterpieceStage (sticky on desktop)
    │   Move cursor → SpotLight follows → material reveals
    ├─ Right panel: scrollable detail
    │   Title, century, energy tags
    │   [Begin Inquiry] → 4-step InquiryModal
    │   [Add to Sacred Collection] → persisted wishlist
    │   Curatorial notes, symbolism, dimensions
    ├─ Sacred Attributes grid (SVG icons, scroll-reveal)
    ├─ Provenance Timeline (vertical, scroll-reveal)
    ├─ White-Glove Services (with Ritual of Consecration)
    └─ [Return to the Collection]
```

---

*PHASE 2 COMPLETE — THE HEART OF THE PROJECT BEATS.*
*The Portal is open. The Altar is lit. The Private Vault awaits.*
