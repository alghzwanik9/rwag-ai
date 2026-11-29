# Design System: Rwaq AI (منصة رِواق للتصميم المعماري)

## 1. Visual Theme & Atmosphere
A restrained, gallery-airy dark architectural studio interface built for Arabic RTL spatial design. The atmosphere blends warm Saudi contemporary luxury with engineering precision — dark onyx surfaces let 3D rooms, 8K renders, and travertine/walnut materials command full visual focus without UI noise.

- **Density:** 4/10 (Gallery Airy on `/`, Balanced Cockpit 6/10 on `/studio` and `/studio2d`)
- **Variance:** 7/10 (Full-bleed editorial framing, asymmetric dock placement)
- **Motion:** 6/10 (Hardware-accelerated CSS transforms, smooth scroll-linked crossfades, zero main-thread WebGL blocking on `/`)

## 2. Color Palette & Roles
- **Deep Onyx** (`#14171D`) — Primary canvas and studio ground (never pure `#000000`)
- **Elevated Slate** (`#1B1F27`) — Floating docks, panels, modals, and secondary surfaces
- **Warm Ivory** (`#F7F5F0`) — Primary typography, display headings, and outlined display strokes
- **Muted Stone** (`#98A1B0`) — Secondary metadata, labels, and captions
- **Hairline Whisper** (`rgba(247, 245, 240, 0.12)`) — Structural 1px borders and dock dividers
- **Warm Brass Gold** (`#B8864B`) — Singular primary accent for CTAs, active tabs, and focus rings
- **SBC Emerald** (`#1E6B52`) — Semantic engineering verification only (Saudi Building Code SBC 201 pass states)

## 3. Typography Rules
- **Display (Arabic):** `Noto Kufi Arabic` — Track-tight, weight-driven hierarchy (`700`–`800`), paired with `.rwaq-text-outline` (`1.5px #F7F5F0` stroke) for editorial contrast
- **Body (Arabic):** `IBM Plex Sans Arabic` — Relaxed leading (`1.6`–`1.8`), max 65 characters per line
- **Mono (Technical / SAR / Metrics):** `IBM Plex Mono` — Strictly LTR (`dir="ltr"`) for all SAR prices, dimensions (`6.2m × 4.8m`), and SBC clearances (`1.12m >= 0.90m`)
- **Banned:** `Inter`, generic serif fonts, and light-gray-on-white low-contrast text

## 4. Component Stylings
- **Floating Docks (`RoomPresetsBar`, `SceneToolbar`, `TourControls`):** Single-row rounded pills (`rounded-full`), `bg-[#14171D]/92`, `backdrop-blur-xl`, 1px whisper border, zero multi-row wrapping over the 3D canvas
- **Buttons:** Flat solid Warm Brass (`#B8864B`) with `#14171D` ink for primary CTAs; ghost/slate pills for secondary actions; subtle tactile `active:scale-95` push feedback; `cursor-pointer` on every interactive control
- **Cards:** Used only for distinct selectable entities (projects, showroom rooms, catalog items, BOQ summaries); generous `rounded-2xl` / `rounded-3xl` corners with subtle border highlight on hover

## 5. Layout Principles
- Full-bleed edge-to-edge canvas on `/` (`min-h-[100svh]`) and `/studio` (`fixed top-16 inset-x-0 bottom-0`)
- Zero overlapping docks — every floating control occupies a dedicated edge zone (`top-3`, `bottom-6`, `right-4`, `left-0`)
- Strict RTL alignment (`dir="rtl"`) with zero horizontal overflow (`scrollWidth <= innerWidth`)

## 6. Motion & Interaction
- Animate exclusively via `transform` and `opacity` (60fps GPU compositing)
- Scroll-driven opacity crossfades and gentle Ken Burns scale on `/`
- Respect `prefers-reduced-motion: reduce` globally

## 7. Anti-Patterns (Banned)
- No AI purple/blue neon accents or `#4A90E2` legacy blue buttons
- No pure black (`#000000`) backgrounds
- No multi-row bloated floating toolbars blocking the 3D viewport
- No heavy `.glb` / WebGL blocking on the public landing page (`/`)
- No horizontal RTL overflow (`left: -9999px` offscreen templates)
- No marketing filler copy obscuring architectural photography
