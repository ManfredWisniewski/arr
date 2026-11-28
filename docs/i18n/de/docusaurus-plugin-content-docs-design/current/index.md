---
sidebar_position: 1
slug: /
---

# Design

Wie arr die visuelle Ebene rendert — von den Token-Quellen bis zur
ausgelieferten Seite. Zielgruppe: Entwickler und Designer, die an Themes,
Templates und Komponenten arbeiten.

## Ebenen

```text
biti/tokens/src/<theme>/*.tokens.json (DTCG, in Figma gepflegt/exportiert)
   └─ Terrazzo-Build ─► biti/tokens/build/css/<theme>-light|dark.css (+ shell.css)
        └─ make theme ─► Payload `theme`-Global (cssLight/cssDark, Fonts, Logo)
             └─ <head> injiziert :root / [data-theme="dark"] CSS-Variablen
                  └─ src/components (Atoms → Molecules → Organisms)
                       └─ src/components/templates (Seiten-Layouts, registry.tsx)
                            └─ Markdown-Seiten (Frontmatter `template:`)
```

- **Tokens** — gemeinsame DTCG-Quellen im `biti`-Submodule, kompiliert
  zu CSS Custom Properties. Siehe [Tokens und Theming](tokens-and-theming.md).
- **Komponenten** — React-Komponenten unter `src/components/`,
  organisiert nach Atomic Design: `atoms/` (unteilbare Primitive),
  `molecules/` (Zusammensetzungen aus Atoms), `organisms/`
  (eigenständige Abschnitte aus Molecules). Siehe
  [Komponenten](components/atoms.md).
- **Templates** — Seiten-Layouts, pro Seite über Markdown-Frontmatter
  gewählt (`template: landing`). Siehe [Seiten-Templates](page-templates.md).
- **Content-Blöcke** — Markdown-Konstrukte, die als spezielle Blöcke
  rendern (eigene Tags, Code, Tabellen, Media). Siehe
  [Content-Blöcke](content-blocks.md).

## Styling-Vertrag

Komponenten stylen **ausschließlich** über semantische Klassen plus
`var(--…)`-Theme-Variablen — keine hartcodierten Farben oder Maße, kein
Tailwind in `src/components`. Das gepushte Theme-CSS (kompilierte Tokens
plus `shell.css`) ist das einzige site-spezifische Styling; Klassennamen
sind der Vertrag zwischen Markup und Theme (`biti` AGENTS.md:
„niemals Farben oder Style-Werte erfinden — immer ein bestehendes Token
verwenden").

## Änderungszyklus

- Token-Änderung: DTCG-Quellen bearbeiten →
  `npm --prefix biti/tokens run preview` → `make theme` — geht ohne
  Image-Rebuild live.
- Komponenten-/Template-Änderung: `src/components/**` bearbeiten →
  Commit → Image-Rebuild → Redeploy.
