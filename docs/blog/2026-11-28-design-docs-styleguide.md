---
slug: design-docs-styleguide
title: Design docs and a living per-site Styleguide
authors: [trurl]
tags: [release, docs, design]
---

The documentation gains a top-level **Design** section, and every site
can now carry a living **Styleguide** page that renders its own theme —
colors, typography, elements and the full component gallery — straight
from the site's real design tokens.

{/*truncate*/}

What is included:

- **Design section** (`/docs/design/`, English and German) — how the
  design system fits together: biti design tokens and theming (themes,
  fonts, light/dark), the page templates available to content markdown,
  the content blocks authors can use, and a component reference covering
  every atom, molecule and organism.
- **`styleguide` page template** — a markdown page with
  `template: styleguide` in its front matter is all a site needs. The
  page renders color swatch groups for every token family, typography
  specimens for the theme's typefaces, real rendered elements (headings
  h1–h6, paragraphs, lists, tables) and the component showcase — always
  in the site's *own* theme, because the theme is data, not code. The
  theme toggle switches light/dark live.
- **Fixture-safe showcase** — every link inside the styleguide and the
  component gallery is a `#` fragment link, so exploring the page never
  navigates away.
- **Outfit** replaces Inter as the display/heading typeface of the wit
  theme — in the tokens, on the sites and in these docs.

The demo content repository carries `/styleguide` pages in English and
German as a reference; adding one to any other site is a one-file
content change.
