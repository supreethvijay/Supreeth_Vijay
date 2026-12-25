# Portfolio Design & Engineering Standards

These rules always apply to every change made in this repository.

## 1. Always Responsive Across All Devices
- Every component, layout, and interaction must work cleanly from **compact phones (320px)** through **mobile portrait/landscape**, **tablets/iPads (744px+)**, **laptops**, and **ultrawide/4K displays**.
- Respect notched/mobile viewports with `100dvh` fallbacks and `env(safe-area-inset-*)` spacing.
- Ensure touch targets are comfortably tappable (`>= 44px`), avoid horizontal overflow (use `overflow-x: clip` rather than `overflow: hidden` on ancestors of `position: sticky` elements), and hide pointer-only hover UI on touch/mobile devices (`@media (hover: none), (pointer: coarse)`).

## 2. No Slop Designs — Intentional Craft Only
- Never produce generic AI-template layouts, gratuitous neon glows, cliché gradient blobs, repetitive card grids, stock buzzword copy, or visual clutter.
- Follow **Supreeth's Design System** established in `css/tokens.css`:
  - **Surfaces & Palette:** Warm paper studio surface (`#f8f4ec`) with the **8px / 80px Figma grid** and rulers (`css/canvas-stage.css`), charcoal ink (`#111113` / `#24211c`), muted ink (`#6b6b73`), nocturnal dark (`#0e0b09` / `#111018`), brand indigo-purple (`#5c4ae1`), warm apricot (`#ff9d5c`), and frosted-glass pill surfaces.
  - **Typography:** System UI Sans (`--font`), `Open Sans` (`--font-case`), `Anton` (`--font-display`), and `Caveat` (`--font-hand`) with fluid `clamp()` sizing and tight display tracking.
  - **Spacing Rhythm:** Align spacing, padding, and layouts to the **8px base unit** (`--grid-unit: 8px`).
- Keep motion purposeful, crisp, and respectful of `prefers-reduced-motion: reduce` and `prefers-reduced-transparency: reduce`.

## 3. Build Only What Is Requested
- Do not add unrequested sections, placeholder projects, extra widgets, or speculative features. Build strictly what the user asks for, keeping existing structure and files clean.

## 4. Zero-Dependency Reliability
- Keep the site pure **HTML, modular CSS (`css/`), and Vanilla JS (`js/modules/`)** so it runs seamlessly both locally (`file://`) and deployed on GitHub Pages.
- Keep SVG gradient/clip `url(#...)` references inline inside the SVG markup rather than in external `.css` files so they resolve identically over `file://` and `https://`.
