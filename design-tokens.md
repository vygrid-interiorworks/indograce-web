# Design Tokens & Style Guide — Indograce Projects

## Color Tokens

Defined in [`app/globals.css`](file:///c:/Users/MADHAV%20MP/Desktop/studio%20vygrid/indograce.com/app/globals.css) as CSS custom properties and mapped to Tailwind v4 `@theme`.

| Token | Hex / Value | Usage |
|---|---|---|
| `--color-bg-base` | `#111418` | Deep charcoal steel — primary dark background |
| `--color-bg-raised` | `#181D23` | Raised panels, card containers, dialogs |
| `--color-bg-light` | `#F5F4F0` | High-contrast light sections (details, specs, privacy) |
| `--color-accent` | `#F5A623` | Safety amber — primary CTA button, active indicators, focus rings |
| `--color-accent-hover` | `#E09210` | Hover state for accent buttons |
| `--color-accent-muted` | `#3D2E0C` | Subtle icon badge backgrounds |
| `--color-text-primary` | `#EDEDE8` | High-readability off-white text |
| `--color-text-secondary` | `#9DAFC6` | Cool grey secondary text with slate/blue bias |
| `--color-text-on-accent` | `#111418` | Text on safety amber surfaces |
| `--color-border` | `rgba(255, 255, 255, 0.08)` | Subdued blueprint lines and card borders |
| `--color-border-strong` | `rgba(255, 255, 255, 0.18)` | Interactive borders and active outlines |

## Typography

| Family | Role | Weights |
|---|---|---|
| **Barlow Condensed** | Headlines, displays, logos | 400, 600, 700 |
| **Inter** | Body prose, data tables, navigation, inputs | 300, 400, 500, 600 |
| **Monospace** | Dimension lines, blueprint annotations | Regular, Medium |

### Type Scale

- **H1 (Hero Display)**: `clamp(3rem, 8vw, 5.5rem)` / leading: `0.92`
- **H2 (Section Header)**: `clamp(2.25rem, 5vw, 4rem)` / leading: `0.95`
- **H3 (Module / Card Header)**: `clamp(1.75rem, 3.5vw, 2.75rem)`
- **Body Large**: `18px / 1.65`
- **Body Base**: `16px / 1.6`
- **Dimension Label**: `11px / uppercase / tracking 0.12em`

## Spacing & Grid

- **Base Unit**: `8px` scale (`4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px`, `64px`, `80px`, `96px`, `128px`)
- **Max Container**: `1440px`
- **Gutter**: `clamp(1rem, 4vw, 2rem)` (minimum 16px side gutters guaranteed on all viewports)
- **Blueprint Grid**: `40px x 40px` subtle Cartesian grid motif

