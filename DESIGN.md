# DESIGN.md: Simulasi & Analisis TPA OTO BAPPENAS

## Design Read
Reading this as: interactive TPA OTO BAPPENAS tryout and diagnostic analytics workspace for Indonesian test-takers preparing for graduate admission, scholarship, or civil-service selection, in an expressive dynamic study-dashboard style ("Dasbor Belajar Dinamis"), dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Product Identity
- Product title: **TPA OTO BAPPENAS** (typographic wordmark, subtitle `Simulasi & Analisis`, no fabricated logo mark per R-23).
- Content source: `Simulasi-TPA-OTO-BAPPENAS.pdf` (250 questions total: 90 Verbal, 100 Numerik, 60 Penalaran, with official explanations and explicit verification notes where source errata exist).
- Identity motif: Hexagonal index stamp (referencing the geometric cover of the official simulation booklet) paired with crisp score-scale rulers (200 to 800 BAPPENAS scale) and tabular metric numerals.

## Color System (R-01, R-21, R-25, R-29)
Active palette capped at 2 core colors + 1 accent + warm neutrals. Supports both Light Mode (default for long reading focus) and Dark Mode (working toggle persisted in `localStorage`). Every pair verified with WCAG 2.1 contrast calculation (>= 4.5:1 text, >= 3.0:1 interactive UI borders).

### Light Mode
- Canvas: `#F5F2EB` (warm paper tone to reduce glare during 90-minute reading blocks)
- Surface: `#FFFFFF` | Secondary surface: `#EAE5DA`
- Ink primary: `#141923` (17.60:1 on surface) | Ink secondary: `#4A5264` (7.83:1 on surface)
- Core 1 (Academic Cobalt): `#1B3B6F` (11.04:1 on white, 9.88:1 on canvas) for primary structural headers, active tab states, and score ruler anchors
- Core 2 (Mastery Emerald): `#125C47` (7.93:1 on white) and tint `#E4F4EE` with `#0E4E3B` text (8.51:1) for verified correct answers and readiness attainment
- Single Accent (Vermilion Terracotta): `#B53B16` (5.83:1 with white text, 5.21:1 on canvas) used strictly at focal moments: primary launch CTA, active timer warning, and wrong-answer diagnostics
- Semantic Review Flag (Amber): `#7A4D00` on `#FEF4D8` (6.63:1), always paired with flag icon and "Ragu-ragu" label
- Interactive borders: `#847E72` on surface (4.03:1)

### Dark Mode
- Canvas: `#11151D` | Surface: `#1A202C` | Secondary surface: `#232B3A`
- Ink primary: `#F2EFE9` (14.22:1 on surface) | Ink secondary: `#B2BAC8` (8.35:1 on surface)
- Core 1 (Cobalt): `#8AB6FF` text (7.94:1 on surface), `#26539C` filled surfaces with `#FFFFFF` text (7.50:1)
- Core 2 (Emerald): `#4CD9AC` text (9.19:1), tint `#122E26` with `#6EE7C0` text (9.59:1)
- Single Accent (Terracotta): `#FF8E6B` text (7.25:1), `#B53B16` primary CTA fill with `#FFFFFF` text (5.83:1)
- Semantic Review Flag: `#F5C451` on `#33260B` (9.06:1)
- Interactive borders: `#6B778D` on surface (3.61:1)

## Typography (R-06)
- Display & scores: `Fraunces` (fallback `"Iowan Old Style", Georgia, serif`) to give diagnostic scores and section headlines distinct editorial authority rather than generic SaaS sans-serif.
- Body & question prose: `Plus Jakarta Sans` (fallback `"Avenir Next", -apple-system, BlinkMacSystemFont, sans-serif`) for high Indonesian diacritic and reading-passage legibility at 65ch line length.
- Timers, score scales, tables, and numerical sequences: `IBM Plex Mono` (fallback `ui-monospace, Menlo, monospace`) with `font-variant-numeric: tabular-nums` so numbers align vertically and timers never jitter.
- Fluid scale using `clamp()` so text scales gracefully across phone, tablet, laptop, and 200% zoom.

## Composition, Radius & Motion (R-05, R-11, R-12, R-19)
- RHYTHM 3 (varied sections):
  1. Dashboard top band: asymmetric 7:5 split pairing the focal BAPPENAS 200-800 score gauge and launch control with proportional subtest readiness bands (90 / 100 / 60 questions).
  2. Topic drill explorer: dense interactive filterable matrix + custom quiz composer (not equal feature cards).
  3. Session history band: chronological progress chart + interactive session rows (honest empty state before first completed run).
  4. Exam workspace: distraction-reduced reading canvas (max 68ch) with contextual passage drawer and collapsible question navigator.
  5. Analysis studio: executive score ruler, question-driven SVG charts (accuracy per subtopic, time vs accuracy diagnostics, subtest balance), auto-generated weak-topic drill buttons, and filterable Pembahasan inspector.
- Radius hierarchy: `4px` for matrix cells and key chips, `8px` for panels and option rows, `12px` for primary focal containers. Zero pill-shaped cards or inputs.
- Shadow & elevation: flat bordered panels by default; subtle elevation shadow reserved strictly for sticky topbar, active modals, and mobile navigator drawer.
- Motion (MOTION 2): smooth 180-280ms panel transitions, gauge arc draw on analysis load, hover/active press feedback on answer rows, zero endless loops or pulsing dots. Respects `prefers-reduced-motion: reduce`.
- Icons: custom inline SVG glyphs crafted strictly for functional meaning (timer, flag, check, cross, sun/moon, chevron, chart, book, filter), never decorative emojis or sparkle icons.
