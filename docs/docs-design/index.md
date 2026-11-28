---
sidebar_position: 1
slug: /
---

# Design

How arr renders the visual layer — from token sources to a served page.
Audience: developers and designers working on themes, templates and
components.

## Layers

```text
biti/tokens/src/<theme>/*.tokens.json (DTCG, authored in Figma/exported)
   └─ Terrazzo build ─► biti/tokens/build/css/<theme>-light|dark.css (+ shell.css)
        └─ make theme ─► Payload `theme` global (cssLight/cssDark, fonts, logo)
             └─ <head> injects :root / [data-theme="dark"] CSS vars
                  └─ src/components (atoms → molecules → organisms)
                       └─ src/components/templates (page layouts, registry.tsx)
                            └─ markdown pages (front matter `template:`)
```

- **Tokens** — shared DTCG sources in the `biti` submodule, compiled to
  CSS custom properties. See [Tokens and theming](tokens-and-theming.md).
- **Components** — React components under `src/components/` organized by
  atomic design: `atoms/` (indivisible primitives), `molecules/`
  (compositions of atoms), `organisms/` (self-contained sections built
  from molecules). See [Components](components/atoms.md).
- **Templates** — page-level layouts selected per page via markdown front
  matter (`template: landing`). See [Page templates](page-templates.md).
- **Content blocks** — markdown constructs that render as special blocks
  (custom tags, code, tables, media). See [Content blocks](content-blocks.md).

## Styling contract

Components style **exclusively** via semantic classes plus
`var(--…)` theme variables — no hard-coded colors or dimensions, no
Tailwind in `src/components`. The pushed theme CSS (compiled tokens plus
`shell.css`) is the only site-specific styling; class names are the
contract between markup and theme (`biti` AGENTS.md:
"never invent colors or style values — always match an existing token").

## Change loop

- Token change: edit DTCG sources → `npm --prefix biti/tokens run preview`
  → `make theme` — goes live without an image rebuild.
- Component/template change: edit `src/components/**` → commit → image
  rebuild → redeploy.
