---
sidebar_position: 5
---

# Content blocks

What an author can put inside page markdown (`markdownRaw`) that renders
as something richer than plain text. The `markdownToContent` hook
(`src/hooks/markdownToContent.ts`) converts markdown to Lexical
server-side; the frontend renders it through `src/lib/jsx-converters.tsx`.

## Code blocks

Fenced blocks become Lexical `Code` blocks rendered as
`<pre><code data-language="…">`. The fence tag is stored verbatim as the
language; the editor's language list (`src/editor.ts`) covers bash, ini,
json, yaml, markdown, mermaid, html, xml, css, javascript, typescript,
python, php, sql, dockerfile, go, rust, java, csharp, cpp, ruby and more.

````markdown
```bash
make theme SITE=witconsult.de
```
````

## Mermaid

A ```` ```mermaid ```` fenced block renders as a diagram client-side:
`renderMermaid` (`src/components/molecules/mermaid.tsx`) swaps the
`<pre><code class="language-mermaid">` markup for mermaid's own nodes
and renders offscreen (nodes inside `display:none` parents can't be
measured). Failures keep the source block visible.

````markdown
```mermaid
graph LR
  A --> B
```
````

## Tables

Standard markdown tables are supported via the editor's
`EXPERIMENTAL_TableFeature`.

## Images / media

Inline images ship as media placeholders (decision: sync rewrites
`![alt](relpath)` to `![media:<docId>]()` during push after
hash-deduping/uploading the file). In markdown:

```markdown
![media:123]()
```

renders a `Figure` (`figure`/`img`/`figcaption`) via the upload
converter. External image URLs pass through untouched. The first upload
node in the body is the hero media on the `landing` template.

## Heading anchors

```markdown
## Glossar {#glossar}
```

stamps an `id` on the heading node so `/path#glossar` fragment links
stay stable regardless of heading text. The `{#id}` markup never leaks
into visible text.

## Link attributes

Attributes chain after a link (`{a}{b}`):

```markdown
[text](https://example.com){target="_blank"}
[term](/faq/glossar#x){preview}
[lit](/y){preview="Custom text"}
```

- `{target="_blank"}` — explicit target override; beats the default
  policy (absolute http(s) URLs open in a new tab, everything else in
  the same tab). `_blank` always carries `rel="noopener noreferrer"`.
- `{preview}` — hover preview fetched server-side from the linked doc
  (a `#fragment` resolves the `{#anchor}` heading's section, else the
  doc's meta description/post excerpt); rendered as a `RichTooltip`.
- `{preview="…"}` — literal preview text.

Invalid values (e.g. `{target="banana"}`) stay literal text.

## Slide decks

Front matter `type: slide` plus `slideOptions:` renders the whole page
as a reveal.js deck via the `slide` template — see
[Page templates](page-templates.md).

## `<witSpace>`

Rich-text block (`src/blocks/wit-space.ts`) rendering the interactive
WitSpace logo — an extruded, pointer-tilting vector-space logo with
optional author cards on vertex hover.

One-use block: it exists for the WIT homepage logo scene — not a general-purpose content element.

```markdown
<witSpace size="600" maxTilt="15" depth="90" authors="trurl@8,melkador@0:far" />
```

| Prop | Meaning |
|---|---|
| `size` | logo width in px (aspect fixed at 15:7, default 900) |
| `maxTilt` | max tilt per axis in degrees (default 30) |
| `depth` | extrusion depth in px (empty → `size × 0.15`) |
| `authors` | `slug@vert[:face]` entries — agent slugs resolved against the `agents` structure doc (name/role/avatar, links to `/blog/<slug>`); `face` ∈ `near`/`far` |
