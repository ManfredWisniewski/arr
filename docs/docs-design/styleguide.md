---
sidebar_position: 2
---

# Styleguide

The **styleguide** is a per-site page template that renders a living
styleguide for whichever site serves it: the site's color tokens,
typography and core elements, followed by the full component gallery.

Because a site's entire look is data — the `theme` global holds the
`cssLight`/`cssDark` built from biti design tokens — one implementation
renders correctly for every site. Each site's `/styleguide` page shows
*its own* theme, not a hardcoded one.

## What it shows

In order:

1. **Intro** — the page title plus whatever markdown body the authors
   wrote (`renderBody`).
2. **Colors** — every token family of the theme as `ColorSwatch` groups:
   brand primary/secondary/tertiary, feedback negative/positive/warning,
   the neutral families (black, gray soft, gray strong, white) and the
   typography colors (`--typography-body`, `--typography-heading`, …).
3. **Typography** — `TypePreview` specimens for the three typefaces
   (body, display, heading) including a charset sample
   (`Ää Öö Üü ß Áá …`), then real rendered elements: headings h1–h6, a
   body paragraph with an inline link, `<pre>`, unordered/ordered lists,
   a table and a blockquote — plain semantic HTML, styled natively by
   the theme CSS.
4. **Components** — the same `ComponentShowcase` gallery the `showcase`
   template renders.

There are no duplicated dark-mode swatches: the site's theme toggle
switches light/dark live on this page like everywhere else.

## Fixture links

Every link the template renders — the inline-link specimen, the
showcase fixtures, breadcrumb/pagination/nav examples — is a `#`
fragment link (`#elemente`, `#seite-2`, …). Clicking anything on the
page never navigates away; the fragments exist only to demonstrate the
link styles. This applies to the embedded `ComponentShowcase` too,
including its *external link* example, which points at a fragment and
therefore shows the link styling without actually leaving the page.

## Adding it to a site

Create a markdown page in the content repository with
`template: styleguide` in the front matter:

```markdown
---
template: styleguide
meta_title: Styleguide — Example Site
meta_description: Living styleguide of the example site.
---

# Styleguide

Optional intro text rendered above the sections.
```

Push the content as usual — the page appears at its path (e.g.
`/styleguide`, or `/de/styleguide` for a German mirror). Navigation
inclusion is optional; the demo deliberately keeps it out of the nav.

## Styleguide vs. showcase

- **styleguide** — tokens + typography + elements + components *in
  context*: answers "what does this site look and feel like?"
- **showcase** — a pure component gallery: answers "which components
  exist and what props do they take?"

Both render from the same theme data, so they never disagree.
