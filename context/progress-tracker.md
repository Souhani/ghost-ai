# Progress Tracker

Update this file after every meaningful implementation
change.

## Current Phase

- In Progress

## Current Goal

- Feature 02: Editor Chrome (Navbar + Sidebar shell)

## Completed

- Feature 02: Editor Chrome
  - `components/editor/editor-navbar.tsx` — fixed-height navbar, sidebar toggle (PanelLeftOpen/PanelLeftClose), left/center/right sections, dark bg + bottom border
  - `components/editor/project-sidebar.tsx` — floating overlay (z-40, fixed), slides from left via CSS transform, Tabs (My Projects / Shared) with empty placeholders, full-width New Project button
  - Dialog pattern: existing globals.css color tokens ready for future dialogs; no new dialogs built yet

- Feature 01: Design System
  - `components.json` — shadcn/ui configured (new-york style, Tailwind v4, CSS variables)
  - `app/globals.css` — full dark theme: shadcn semantic vars + project design tokens, `@theme inline` for Tailwind utilities
  - `lib/utils.ts` — `cn()` helper (clsx + tailwind-merge)
  - `components/ui/` — Button, Card, Dialog, Input, Tabs, Textarea, ScrollArea generated via shadcn CLI

## In Progress

- None.

## Next Up

- Feature 03 (TBD — see feature-specs/)

## Open Questions

- None.

## Architecture Decisions

- shadcn/ui with Tailwind v4: using `@theme inline` in globals.css to map CSS vars to Tailwind utilities; no tailwind.config.js needed for theming.
- Dark-only theme: all CSS variables defined in `:root` only — no `.dark` class or `prefers-color-scheme` handling.
- shadcn variable names (`--background`, `--primary`, etc.) are mapped to the project's dark palette so generated components match the visual language without post-install modification.
- `cn()` uses clsx + tailwind-merge (both already installed as deps).

## Session Notes

- Project uses Next.js 16.2.6 (React 19), Tailwind v4, shadcn 4.8, lucide-react 1.16.
- All fonts (Geist Sans/Mono) applied via CSS vars in layout.tsx.
- tsconfig paths: `@/*` → `./` (project root).
- `components/ui/*` files must NOT be modified after generation — use shadcn CLI to regenerate if needed.
