---
sidebar_position: 5
---

# Content-Blöcke

Was ein Autor ins Seiten-Markdown (`markdownRaw`) schreiben kann, das
reicher als plain text rendert. Der `markdownToContent`-Hook
(`src/hooks/markdownToContent.ts`) konvertiert Markdown serverseitig zu
Lexical; das Frontend rendert über `src/lib/jsx-converters.tsx`.

## Code-Blöcke

Fenced Blocks werden zu Lexical-`Code`-Blöcken und als
`<pre><code data-language="…">` gerendert. Der Fence-Tag wird verbatim
als Sprache gespeichert; die Sprachliste des Editors (`src/editor.ts`)
deckt u. a. bash, ini, json, yaml, markdown, mermaid, html, xml, css,
javascript, typescript, python, php, sql, dockerfile, go, rust, java,
csharp, cpp und ruby ab.

````markdown
```bash
make theme SITE=witconsult.de
```
````

## Mermaid

Ein ```` ```mermaid ````-Fenced-Block rendert clientseitig als Diagramm:
`renderMermaid` (`src/components/molecules/mermaid.tsx`) tauscht das
`<pre><code class="language-mermaid">`-Markup gegen mermaids eigene
Nodes und rendert offscreen (Nodes in `display:none`-Eltern sind nicht
messbar). Bei Fehlern bleibt der Quellblock sichtbar.

````markdown
```mermaid
graph LR
  A --> B
```
````

## Tabellen

Standard-Markdown-Tabellen werden über das
`EXPERIMENTAL_TableFeature` des Editors unterstützt.

## Bilder / Media

Inline-Bilder liegen als Media-Platzhalter vor (der Sync rewrite
`![alt](relpath)` beim Push zu `![media:<docId>]()`, nachdem die Datei
hash-dedupliziert/hochgeladen wurde). Im Markdown:

```markdown
![media:123]()
```

rendert eine `Figure` (`figure`/`img`/`figcaption`) über den
Upload-Converter. Externe Bild-URLs bleiben unberührt. Der erste
Upload-Node im Body ist auf dem `landing`-Template das Hero-Media.

## Heading-Anker

```markdown
## Glossar {#glossar}
```

stempelt eine `id` auf den Heading-Node, damit
`/path#glossar`-Fragmentlinks stabil bleiben, egal wie der Heading-Text
lautet. Das `{#id}`-Markup leakt nie in den sichtbaren Text.

## Link-Attribute

Attribute hängen verkettet nach einem Link (`{a}{b}`):

```markdown
[text](https://example.com){target="_blank"}
[term](/faq/glossar#x){preview}
[lit](/y){preview="Custom text"}
```

- `{target="_blank"}` — explizites Target-Override; schlägt die
  Default-Policy (absolute http(s)-URLs öffnen in neuem Tab, alles
  andere im selben Tab). `_blank` trägt immer
  `rel="noopener noreferrer"`.
- `{preview}` — Hover-Vorschau, serverseitig aus dem verlinkten
  Dokument geholt (ein `#fragment` löst die Sektion der
  `{#anchor}`-Heading auf, sonst Meta-Description/Post-Excerpt des
  Dokuments); gerendert als `RichTooltip`.
- `{preview="…"}` — literaler Vorschautext.

Ungültige Werte (z. B. `{target="banana"}`) bleiben literaler Text.

## Slide-Decks

Frontmatter `type: slide` plus `slideOptions:` rendert die ganze Seite
als reveal.js-Deck über das `slide`-Template — siehe
[Seiten-Templates](page-templates.md).

## `<witSpace>`

Rich-Text-Block (`src/blocks/wit-space.ts`), der das interaktive
WitSpace-Logo rendert — ein extrudiertes, pointer-kippendes
Vector-Space-Logo mit optionalen Autorenkarten bei Vertex-Hover.

One-Use-Block: er existiert für die WIT-Homepage-Logoszene — kein generelles Content-Element.

```markdown
<witSpace size="600" maxTilt="15" depth="90" authors="trurl@8,melkador@0:far" />
```

| Prop | Bedeutung |
|---|---|
| `size` | Logobreite in px (Seitenverhältnis fix 15:7, Default 900) |
| `maxTilt` | maximale Neigung pro Achse in Grad (Default 30) |
| `depth` | Extrusionstiefe in px (leer → `size × 0.15`) |
| `authors` | `slug@vert[:face]`-Einträge — Agent-Slugs, aufgelöst gegen das `agents`-Struktur-Dokument (Name/Rolle/Avatar, Links auf `/blog/<slug>`); `face` ∈ `near`/`far` |
