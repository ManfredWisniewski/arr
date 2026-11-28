---
sidebar_position: 4
---

# Page templates

Templates live in `src/components/templates/`. The `template:` value in a
page's markdown front matter selects one via
`registry.tsx`; an unknown or absent value falls back to the **default**
article render (`<article class="page">` wrapping the body).

Every template receives `TemplateProps`:

| Prop | Contents |
|---|---|
| `page` | the `pages` document (`title`, `meta`, `content`, `markdownRaw`, `slideOptions`, …) |
| `renderBody(content)` | renders Lexical content with the upload/figure/link converters applied |
| `searchParams` | raw query params (used by `jobs-list` filters) |

Each template stamps a `data-template` attribute on its root `<article>`
so theme CSS can target a template.

## Registry

| `template:` | Purpose | Renders | Reads |
|---|---|---|---|
| *(default)* | Plain article fallback | `<article class="page">` + body | `page.content` |
| `contact` | Contact page with demo form | `TextBlock`, `FormField`s, `Checkbox`, submit `Button`, body | `page.meta.description`, `page.title` |
| `dashboard` | App-shell demo dashboard | `TextBlock`, `FilterBar`, `CardGrid` of `DashboardWidget`s, `DataTable`, `NotificationList`, `Timeline`, body | `structures` doc `dashboard` (`widgets`, `table`, `notifications`, `steps`) |
| `docs` | Docs layout | `Breadcrumb` from the page path, `Sidebar` nav, `TextBlock`, `Tabs`, `Pagination`, body | `structures` doc `navigation`, `page.path` |
| `features` | Feature-grid page | `LeadSection`, `CardGrid` of `Card`s, body | `structures` doc `features` (`items[]`) |
| `jobs-list` | Public job list | body intro, GET filter form, `<ul>` of job links | `jobs` collection (published, sorted `-datePosted`), `searchParams` `q`/`category`/`employmentType`/`location` |
| `journey` | Scroll-driven parallax history | `JourneyScene` backdrop + one `.journey-stage` card per `h2` section of the body | `page.content` (split at h2 headings) |
| `landing` | Landing page | `PageHero` (title + meta description + hero media), body | `page.content` — a leading upload node = hero media |
| `pricing` | Pricing page | `LeadSection`, `CardGrid` of `PricingCard`s, `Accordion` FAQ, body | `structures` doc `pricing` (`plans[]`, `faq[]`) |
| `showcase` | Component gallery (live preview) | `Heading` + `ComponentShowcase` — every atom/molecule/organism with fixture props | `theme` global logo as media fixture |
| `slide` | Embedded slide deck | `SlideDeck` (reveal.js) | `page.markdownRaw` (HedgeDoc slide body), `page.slideOptions` |
| `styleguide` | Per-site living styleguide | `Heading`, body, `ColorSwatch` groups per token family, `TypePreview` specimens, rendered elements (h1–h6, paragraph, pre, lists, table, blockquote), `ComponentShowcase` | `theme` global logo as media fixture |

Notes:

- `structures` reads are draft-aware (the same draft flag the page
  renderer uses) and fail soft — a missing doc renders the template
  without its data section.
- `jobs-list` is also rendered as the `basePath` fallback in
  `[[...path]]`, not only as a page template.
- `landing`'s hero convention: if the markdown body *starts* with an
  `![]()` image, that image becomes the hero media and is removed from
  the body; an image further down stays in the body and no hero media
  is shown.

## Adding a template

1. Create `src/components/templates/<name>.tsx` exporting a
   `TemplateProps` component; keep markup semantic + CSS-var driven
   (`data-template="<name>"` on the root).
2. Export it from `src/components/templates/index.ts`.
3. Register it under its `template:` name in `registry.tsx` — the name
   is the contract with the content front matter.
4. Add any structural styles to `biti` `tokens/shell.css` under the
   template's class prefix, rebuild + redeploy the image for the code
   change, and push the theme for the CSS.
