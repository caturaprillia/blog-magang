# DESIGN.md — catur@kumtura

## Identity
- **Brand:** catur@kumtura
- **Tagline:** 19 Weeks of Learning & Growing
- **Organization:** Kumtura Digital Solutions
- **Direction:** Editorial personal journal with structured archival discipline. Oxford Navy (`#14213D`) from `logo-mark.svg` anchors navigation, headings, and dark bands; Warm Amber (`#FBBF24`) serves as the single deliberate brand accent on dark surfaces, active indicators, and key CTAs.

## Color System
| Token | Value | Role |
|---|---|---|
| `--color-navy` | `#14213D` | Primary identity (from `logo-mark.svg`), navbar, footer, headings |
| `--color-steel` | `#253659` | Secondary interactive surfaces, hover states, sub-anchors |
| `--color-accent` | `#FBBF24` | Deliberate brand accent (`@` mark, active nav, hero bullets, dark-surface primary CTA) |
| `--color-soft-blue` | `#E6ECF5` | Subtle neutral-navy highlights, badges, checklist chips |
| `--color-bg` | `#F6F7F9` | Main page canvas |
| `--color-surface` | `#FFFFFF` | Cards, reading sheets, structured panels |
| `--color-text` | `#334155` | Body copy |
| `--color-muted` | `#556275` | Captions, dates, secondary metadata (WCAG AA on white/off-white) |
| `--color-border` | `#DCE2EC` | Hairline rules and card dividers |

## Typography
- **Display & Headings:** `Plus Jakarta Sans` (weights 600, 700, 800)
- **Body Copy:** `Inter` (weights 400, 500, 600)
- **Metadata & Day Codes:** `DM Mono` (weights 400, 500) — used for `DAY 01`–`DAY 16`, dates, category tags, and timeline indices.

## Radii & Elevation
- **Radius scale:** `4px` (mono badges, inline tags), `8px` (buttons, inputs), `12px` (cards, figures). No uniform pill shapes.
- **Elevation:** Flat by default with `1px solid var(--color-border)`. Subtle shadow (`0 8px 24px rgba(20, 39, 70, 0.08)`) reserved strictly for interactive card hover and sticky header separation. No glows, no glassmorphism stacks, no background grids.

## Rhythm & Composition
- **Hero:** Full-bleed photographic hero rotating images from `public/images/hero/` with a Deep Navy directional scrim (`#0E1C34` / `#142746`) for WCAG AA+ readability, paired with minimal slideshow controls.
- **Internship Overview:** Horizontal ledger strip (Organization, Duration, Focus Areas, Completion) instead of identical icon boxes.
- **Featured Journal:** Asymmetric lead feature card + two compact side entries so hierarchy is visible.
- **Learning Overview:** Editorial two-column index list with hairline dividers rather than copy-paste feature cards.
- **Closing:** Compact Deep Navy editorial band with a single clear CTA to `/journal`.
- **Footer:** Two-zone layout (Brand statement on the left, concise navigation links on the right, copyright strip below). No padded 4-column template.

## Copywriting & Accessibility Guardrails
- No emoji in UI chrome, headings, or prose.
- Direct, specific Indonesian/English technical prose grounded in real internship tasks.
- WCAG AA contrast across all text/surface pairs, keyboard-accessible mobile drawer, visible `:focus-visible` outlines, and `prefers-reduced-motion` support.
