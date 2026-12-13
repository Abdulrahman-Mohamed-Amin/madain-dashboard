# Madain dashboard — design system

All styling flows from `tokens.css`. Components never use raw hex values.

| File | What lives there |
|---|---|
| `tokens.css` | Colour scales (brand teal, copper, gray, semantic), roles, type scale, spacing, radius, shadows, motion |
| `base.css` | Reset, typography, focus ring, scrollbars, `animate-in` |
| `components.css` | `ds-` components (see below) |
| `layout.css` | Page shell, page header, grids, form layout, media cards |
| `vendor.css` | SweetAlert2 / Notyf / PrimeNG theming |
| `legacy.css` | Old class names (`main_button`, `table-modern`, …) mapped to tokens for pages not yet migrated |

## Colour roles
- **Primary (teal `--brand-700`)** — primary buttons, active states, links, focus.
- **Accent (copper `--copper-500`)** — the sidebar's active indicator and a few highlights only.
- **Module colours** — each section has its own tile colour: projects = teal, services = copper, news = violet, partners = green, units = blue (`ds-tile--projects` …).
- **Semantic** — success / warning / danger / info, each with `-50` (background) and `-700` (text).

## Components
| Class | Variants |
|---|---|
| `ds-btn` | `--primary` `--accent` `--soft` `--ghost` `--danger` · `--sm` `--lg` `--block` `--icon` |
| `ds-card` | `__head` `__title` `__sub` `__body` `__foot` · `--hover` |
| `ds-badge` | `--brand` `--copper` `--success` `--warning` `--danger` `--violet` `--glass` `--dot` |
| `ds-tile` | `--sm` `--lg` · module tones |
| `ds-field` `ds-label` `ds-input` `ds-hint` `ds-error` `ds-input-icon` | invalid state is automatic via Angular's `ng-invalid.ng-touched` |
| `ds-tabs` / `ds-tab` | `is-active`, `__flag`, `__alert` |
| `ds-segment` | `is-active`, `--block` |
| `ds-toolbar` `ds-stat` `ds-empty` `ds-skeleton` `ds-table` `ds-thumb` `ds-kbd` | |

## Layout
- `ds-page` wraps every screen (max width + entrance animation).
- `ds-page-head` (or the `<app-page-header>` component) — crumbs, module tile, title, count badge, actions.
- `ds-grid--stats` / `--cards` / `--2`, `ds-form-layout` (main + sticky 360px aside).

## Shared Angular components (`src/app/shared`)
- `app-page-header`, `app-empty-state`, `app-field-error`
- `app-media-picker` — one image **or** one video, drag & drop, preview, type/size checks
- `app-content-form` — bilingual editor (AR/EN tabs) + publish panel + media; used by services and news
- `app-content-list` — search, image/video filter, grid/list views, skeletons
