# Bakyson — Design System Specification (LOCKED)

> **Status:** Locked. All palette, typography, and component decisions are final.
> Items marked **[PENDING CLIENT]** require real assets from the client (media, email, phone).
> This file is the single source of truth for visual design, component behaviour, and layout rules.
> It overrides `design-system/bakyson/MASTER.md` where the two conflict.

---

## 1. Brand Identity (LOCKED)

| Element | Specification | Status |
|---------|---------------|--------|
| Primary colour | `#f3694f` (Vivid Red) | ✅ Locked |
| Neutral dark | `#0A0A0A` (Black) | ✅ Locked |
| Neutral light | `#FFFFFF` (White) | ✅ Locked |
| Wacaco shell neutrals (hero only) | Canvas `#d6dad8`, surface `#f4f5f4`, ink `#373a39`, frame `#161717` | ✅ Locked (hero shell only) |
| Typography | Inter (400, 500, 600, 700) via `next/font/google` | ✅ Locked |
| Logo asset | `public/images/logo/bakyson-logo.svg` — ONLY logo file | ✅ Locked |
| Logo instances | Exactly 1 in the hero header (no stacked duplicate) | ✅ Locked |
| Forbidden | Text "BAKYSON" as logo, text monograms, emoji as icons, orange `#FF6B00` | ✅ Locked |

**Palette decision:** Vivid Red `#f3694f` + Black `#0A0A0A` + White `#FFFFFF`. Orange `#FF6B00` is removed from the entire codebase. Multi-colored service cards are removed.

---

## 2. Colour Tokens (LOCKED)

All tokens live in `src/app/globals.css`. These are the only colours permitted in the codebase.

| Token | Hex | CSS Variable | Role |
|-------|-----|--------------|------|
| `--color-primary` | `#f3694f` | Primary brand (Vivid Red) | CTAs, links, active states |
| `--color-primary-foreground` | `#FFFFFF` | Text on primary | White text on red |
| `--color-accent` | `#f3694f` | CTA accent | Same as primary |
| `--color-background` | `#FFFFFF` | Page background | White |
| `--color-foreground` | `#0A0A0A` | Body text | Black |
| `--color-secondary` | `#F5F5F5` | Secondary surfaces | Off-white |
| `--color-muted` | `#F3F4F6` | Muted backgrounds | Light gray |
| `--color-muted-foreground` | `#6B7280` | Muted text | Dark gray |
| `--color-border` | `#D1D5DB` | Borders | Light gray border |
| `--color-destructive` | `#DC2626` | Errors / destructive | Red (standard) |
| `--color-ring` | `#f3694f` | Focus rings | Vivid Red |
| `--color-card` | `#FFFFFF` | Card background | White |
| `--color-card-foreground` | `#0A0A0A` | Card text | Black |

### Hero shell (Wacaco — hero only, does not leak)

| Token | Hex | Role |
|-------|-----|------|
| `--hero-shell-bg` | `#f4f5f4` | Device shell surface |
| `--hero-shell-border` | `#161717` | Device shell frame (5–6px) |
| `--hero-shell-ink` | `#373a39` | Hero shell text/icons |
| `--hero-shell-shadow` | `0 24px 70px rgba(0,0,0,0.14)` | Device shell shadow |

---

## 3. Typography (LOCKED)

| Role | Font | Weights | Usage |
|------|------|---------|-------|
| Body / headings | Inter | 400, 500, 600, 700 | All text |
| Mono | ui-monospace, SFMono-Regular, monospace | — | Code, technical data |

- Imported via `next/font/google` with `variable: "--font-sans"`.
- `text-rendering: optimizeLegibility`, antialiased.
- `prefers-reduced-motion` respected (animations reduced to 0.01ms).

---

## 4. Spacing, Radius, Shadows, Motion (LOCKED)

### Spacing tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | 4px / 0.25rem | Tight gaps |
| `--space-sm` | 8px / 0.5rem | Icon gaps |
| `--space-md` | 16px / 1rem | Standard padding |
| `--space-lg` | 24px / 1.5rem | Section padding |
| `--space-xl` | 32px / 2rem | Large gaps |
| `--space-2xl` | 48px / 3rem | Section margins |
| `--space-3xl` | 64px / 4rem | Hero padding |

### Radius

| Token | Value | Usage |
|-------|-------|-------|
| `--radius` | 0.5rem | Default component radius |
| Hero shell | 26–32px | Outer device shell |
| Cards | 24px | Section cards |
| Buttons | full / pill | CTAs |

### Shadows

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | 0 1px 2px rgba(0,0,0,0.05) | Subtle lift |
| `--shadow-md` | 0 4px 6px rgba(0,0,0,0.1) | Cards, buttons |
| `--shadow-lg` | 0 10px 15px rgba(0,0,0,0.1) | Modals, dropdowns |
| `--shadow-xl` | 0 20px 25px rgba(0,0,0,0.15) | Hero images |
| Hero shell | 0 24px 70px rgba(0,0,0,0.14) | Device shell |

### Motion

| Token | Value | Usage |
|-------|-------|-------|
| `--duration-fast` | 150ms | Micro-interactions |
| `--duration-base` | 200ms | Standard transitions |
| `--duration-slow` | 300ms | Slower overlays |
| `--ease-standard` | cubic-bezier(0.4, 0, 0.2, 1) | Standard ease |

---

## 5. Hero Specification (BINDING — preserve structure)

The client explicitly rejected a simplified split hero and demanded the **Wacaco / Minipresso reference layout**. The structure below is binding. The 2026-11-30 pass fixed the visual execution (headline scale, notch fit, logo duplication, detail-card contrast) without changing the layout concept.

### 5.1 Required structure

1. **Outer device shell** — rounded rectangle (26–32px radius), **no border**, large soft shadow, centred on a `#d6dad8` canvas.
2. **Top header row** — logo (left) · pill navigation (centred) · dark pill CTA with circular arrow badge (right); mobile: compact CTA + hamburger drawer.
3. **Hero stage** — two overlapping layers:
   - **Top-left editorial block inside the notch:** thumbnail chip + red dot + vertical name + slide counter, then a display headline (from `heroData.headline`), subhead, one filled red primary CTA, one underlined secondary CTA, and slide dots + pause control.
   - **Main media layer:** full-stage image masked by SVG `clipPath` with a notch (top-left cut) and diagonal cut (bottom-right).
4. **Bottom-right diagonal feature card** — a black triangle clipped parallel to the main diagonal, showing a detail image and a short caption, separated from the main media by a white gutter.
5. **Mobile fallback** — editorial block, rounded image card, and a dark detail strip. No overlays.
6. **No video, no play-button overlay, no loading spinners, no download UI.**

### 5.2 Implementation rules

- The main mask is computed in `HeroMainPlaceholder.tsx` from the measured stage size via `ResizeObserver`; exact circular-arc fillets (R = 34px) at all 7 vertices, including the concave reflex corner.
- The clip is applied by the `.hero-main-clip` utility in `globals.css` only at `min-width: 1024px`; mobile uses a plain 24px rounded card.
- The detail card uses `clip-path: polygon(100% 0, 100% 100%, 0 100%)` at `31.5%W × 44%H`, creating a gutter parallel to the main diagonal.
- The notch is **responsive**: `0.505W × 0.455H` below 1280px, and `0.39W × 0.48H` at ≥1280px where the copy has room and the image should fill the space beside it. The JS ratio in `HeroMainPlaceholder.tsx` and the `xl:w-[39%]` class on the editorial block must stay in sync — if they drift, the clip and the column misalign.
- Stage heights: `lg:h-[660px] xl:h-[700px]`.
- Media: **images only** (`mediaType: 'image'`). No video element, no play overlay, no download UI.
- Auto-advance every 7000 ms; dots jump to a slide and reset the timer; the pause control stops rotation; `prefers-reduced-motion` disables auto-advance.
- The headline must be rendered at display size (`clamp(26px, 2.75vw, 36px)`) — it is the hero's focal point.
- Placeholder photography is rendered through a **true duotone** (`#hero-duotone-filter`, an SVG `feComponentTransfer` mapping luminance from near-black to `#f3694f`). This keeps random placeholder photos inside the locked palette. Do not replace it with a flat colour overlay — that washes the image out. Keep the filter when real brand media arrives only if the client wants the treatment.

### 5.3 Logo rule — HARD CONSTRAINT

- `public/images/logo/bakyson-logo.svg` is the ONLY logo.
- Appears **exactly once** in the hero header. Do **not** repeat it in the editorial lockup; the 2026-11-30 pass removed the stacked duplicate because it read as a bug.
- Never render "BAKYSON" as text in place of the logo.
- Global `SiteHeader` hidden on `/` to avoid duplicating the hero header/logo.
- No text monograms.

---

## 6. Component Specifications

### Buttons

| Variant | Background | Text | Border | Radius | Usage |
|---------|-----------|------|--------|--------|-------|
| Primary | `#f3694f` | White | None | Full / pill | Main CTAs |
| Secondary | Transparent | `#f3694f` | 1px `#f3694f` | Full / pill | Secondary actions |
| Ghost | Transparent | `#0A0A0A` | None | Rounded | Tertiary actions |

- Hover: darken by ~10%, transition 150–300ms.
- `cursor-pointer` on all clickable elements.
- Visible focus ring (2px `#f3694f`) for keyboard navigation.

### Cards

- Background: white
- Border: 1px `#D1D5DB`
- Radius: 24px
- Padding: 24px (mobile) / 32px (desktop)
- Shadow: `--shadow-md`, hover `--shadow-lg`
- Transition: all 200ms ease

### Inputs

- Padding: 12px 16px
- Border: 1px `#D1D5DB`
- Radius: 8px / 0.5rem
- Focus: 2px ring `#f3694f`, no outline

### Dialogs / Toast

- Radix Dialog + Toast primitives.
- Backdrop blur, visible focus states.
- Toast: positioned bottom-right.

---

## 7. Layout & Responsive Rules

| Breakpoint | Prefix | Usage |
|------------|--------|-------|
| Mobile | default | 375px and up |
| Tablet | `sm:` | 640px and up |
| Desktop | `lg:` | 1024px and up |
| Wide | `xl:` | 1280px and up |

- Hero masks only at `>= 1024px`; mobile uses rounded fallbacks.
- No horizontal scroll at 375 / 768 / 1024 / 1440.
- No content hidden behind fixed navbars.
- Skip-to-content link present (`#main-content`).

---

## 8. Accessibility Targets

| Target | Specification |
|--------|---------------|
| WCAG contrast | 4.5:1 minimum for normal text, 3:1 for large text |
| Focus states | Visible focus ring on all interactive elements |
| Keyboard navigation | All functions operable via keyboard |
| ARIA | `aria-label`, `aria-current`, `role="alert"` where appropriate |
| Reduced motion | `prefers-reduced-motion` disables animations |
| Skip link | Present and visible on focus |

---

## 9. Anti-Patterns (Do Not Use)

- ❌ Emojis as icons — use SVG (lucide-react)
- ❌ Text "BAKYSON" as logo or decorative monogram
- ❌ Dark mode by default (light mode only)
- ❌ Orange `#FF6B00` anywhere in the codebase
- ❌ Multi-coloured service cards or section accents
- ❌ Layout-shifting hovers (avoid scale transforms that shift layout)
- ❌ Low contrast text (< 4.5:1)
- ❌ Instant state changes (always use transitions 150–300ms)
- ❌ Invisible focus states
- ❌ Multiple logos on homepage (max 2)

---

## 10. Pre-Delivery Checklist

- [ ] No emojis used as icons
- [ ] All icons from lucide-react
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150–300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
- [ ] Homepage hero shows exactly one logo instance
- [ ] No text "BAKYSON" used as logo anywhere
- [ ] No `#FF6B00` orange anywhere in codebase
- [ ] Palette is Vivid Red `#f3694f` + Black `#0A0A0A` + White `#FFFFFF`
- [ ] `npm run lint` passes
- [ ] `npm run build` passes
