# Portfolio Design System & Guidelines

Warm Ink Editorial Canvas — implementation reference for the current build.
The previous neo-brutalist rules (pure black/white, `shadow-hard` offsets) are retired and must not be reintroduced.

## 1. Visual language

Personal software-engineering portfolio for recruiters and clients. One editorial canvas with a 26px dot grid, oversized Space Grotesk display type, Instrument Serif italic section titles, and a single warm orange accent used for selection brackets, ticks, and active states.

## 2. Tokens (`tailwind.config.js`)

| Token | Value | Role |
| --- | --- | --- |
| `ink` | `#0B0A09` | Dark canvas |
| `ink-panel` | `#100E0C` | Dark cards and panels |
| `ink-raised` | `#16130F` | Dark pills, controls, inputs |
| `ink-inset` | `#1A1713` | Nested wells and avatars |
| `ink-deep` | `#080706` | Always-dark portrait stage |
| `paper` | `#F7F5F0` | Light canvas |
| `bone` | `#D8D2C6` | Labels and metadata on dark |
| `amber-400/500/600` | `#FF7A45 / #FF5A1F / #C2410C` | Accent scale (light mode uses 600) |
| `rounded-3xl` | `24px` | Showcase cards |
| `rounded-2xl` | `16px` | Inner panels and message bubbles |
| `rounded-xl` | `12px` | Inputs and credential boxes |
| `rounded-full` | `9999px` | Pills, nav dock, filter controls |

Card surfaces: `ink-panel` (dark) and `#FFFFFF` (light), with `border-neutral-200 dark:border-white/15`. Every dark surface uses the warm `ink-*` scale above; cool charcoal hexes (`#0F0F11`, `#121215`, `#141418`) are retired and must not be reintroduced. The legacy tokens (`obsidian`, `charcoal`, `graphite`, `surface`, `main`, `border`, `muted`, `primary`, `accent`, `figma`, `shadow-hard*`) have been removed from `tailwind.config.js`.

## 3. Contrast (measured)

| Pair | Ratio | Verdict |
| --- | --- | --- |
| `#F4F1EA` on `#0B0A09` | 17.5:1 | AAA |
| `#A3A3A3` on `#0B0A09` | 7.9:1 | AAA |
| `#D8D2C6` on `#0B0A09` | 13.1:1 | AAA |
| `#FF5A1F` on `#0B0A09` | 6.3:1 | AA |
| `#141210` on `#F7F5F0` | 17.2:1 | AAA |
| `#525252` (neutral-600) on `#F7F5F0` | 7.2:1 | AAA |
| `#C2410C` on `#F7F5F0` | 4.75:1 | AA |

`text-neutral-500` on paper is ~4.35:1 and is not allowed for text at small sizes. Always-dark panels (the About portrait print) must use dark-panel colors (`text-bone`, `text-amber-500`, `text-neutral-400`) with no `dark:` variant, because their background never changes with the theme.

## 4. Typography

- **Space Grotesk** (`font-display`): `PRINALDI` wordmark, statements, card titles.
- **Instrument Serif italic** (`font-serif`): section titles in Title Case.
- **Plus Jakarta Sans** (`font-sans`): body copy and every UI label. Labels use 10–11px, semibold, uppercase, with an orange tick.
- **JetBrains Mono** (`font-mono`): numerals only — section index, years, `FIG. 01`, metrics. Never prose labels.

## 5. Canvas, surfaces, and marking

- `.canvas-grid` paints the 26px dot grid (10% black light / 7% white dark).
- The Hero is sticky on `lg` and the following sections scroll inside an opaque curtain (`bg-paper dark:bg-ink canvas-grid`). Keep the curtain opaque and keep its shadow soft in light mode.
- The curtain's grid is phase-shifted in `App.tsx` so its dots continue the page grid across the rounded seam; re-run that alignment on resize and after fonts load.
- Section indices sit in two Figma-style corner brackets (top-left + bottom-right, 2px accent). The old `//` prefix is retired.

## 6. Sections

0. **Opening Monogram (`MonogramIntroStage`)** — unhurried scroll-driven SVG stroke trace of Prinaldi's 3-path geometric `P` logo with spring inertia, Warm Amber cursor ignition, expanding corner-bracket frame, and zoom-through hook seamlessly revealing the Hero (includes `Enter Direct` button and skips cleanly under `prefers-reduced-motion`).
1. **Hero** — full-bleed warm grainy WebGL smoke atmosphere (`HeroAtmosphere`), obsidian editorial signature plate with amber tick, 3-line kinetic headline pairing Space Grotesk with Instrument Serif italic, grounded project subcopy, tactile dual CTAs, curated 4-channel action row, and an edge-faded stack/artifact marquee anchored beside the `01` corner bracket. Navbar stays tucked during the monogram trace, sits transparent above the Hero, and transitions into a detached floating rounded bar as the `About` curtain rises.
2. **About** — competency pills, portrait print developing inside an always-dark panel, 3-line statement, field notes, academic credential box.
3. **Skills** — interactive tilted-squircle `TechToolDock` (spring magnification/push + project context readout) linked to the asymmetric 5-card matrix and domain tabs.
4. **Projects** — interactive WebGL/OGL `CircularProjectGallery` showcasing 9 collaborated live captures and device mockups across 5 shipped systems with wave distortion and click-to-inspect jumping, followed by a theme-aware search + category filter bar (`layoutId`), an Editorial Case-Study Bento (12-column flagship spread for KIRANI AGP + 2-column case grid for the remaining 4 systems) with unified browser/device chrome, `LIVE` demo links, architectural highlights, and a fullscreen Lightbox modal with Primary/Mockup toggle.
5. **Organizations** — framed HIMA TI card with role history and numbered programs.
6. **Contact** — availability card, copyable email, Web3Forms inquiry form with idle/loading/error/success states, 4-column archive footer.

## 7. Motion

Slow domain-warped atmospheric smoke shader with film grain, kinetic middle-line headline swap, edge-faded proof marquee (pauses on hover), portrait developing in 3D, interactive spring `TechToolDock` (parks on convergence), curved WebGL `CircularProjectGallery` (pauses off-screen), `layoutId` pill slides, floating navbar transition, and the sticky curtain transition. Continuous animations pause automatically via `IntersectionObserver` / `visibilitychange` when off-screen and respect `prefers-reduced-motion`.

## 8. Interaction rules

- Minimum 44px touch targets on primary controls.
- Theme preference lives in `localStorage.theme` and is applied inline in `index.html` before first paint; dark is the default.
- The guestbook drawer closes on Escape, locks body scroll, and reports load, empty, error, and success states explicitly.
