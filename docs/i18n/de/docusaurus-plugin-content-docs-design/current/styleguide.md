---
sidebar_position: 2
---

# Styleguide

Der **Styleguide** ist ein Seiten-Template pro Site, das einen lebenden
Styleguide für die jeweils ausliefernde Site rendert: deren Farbtokens,
Typografie und Kern-Elemente, gefolgt von der vollständigen
Komponenten-Galerie.

Da der gesamte Look einer Site Daten sind — das `theme`-Global enthält
das aus biti-Designtokens gebaute `cssLight`/`cssDark` — rendert eine
einzige Implementierung für jede Site korrekt. Die `/styleguide`-Seite
jeder Site zeigt *ihr eigenes* Theme, kein hartcodiertes.

## Was er zeigt

In dieser Reihenfolge:

1. **Intro** — der Seitentitel plus der Markdown-Body, den die Autoren
   geschrieben haben (`renderBody`).
2. **Farben** — alle Token-Familien des Themes als `ColorSwatch`-Gruppen:
   Brand Primary/Secondary/Tertiary, Feedback Negative/Positive/Warning,
   die Neutral-Familien (Black, Gray Soft, Gray Strong, White) und die
   Typografie-Farben (`--typography-body`, `--typography-heading`, …).
3. **Typografie** — `TypePreview`-Schriftmuster für die drei Typefaces
   (Body, Display, Heading) inklusive Zeichensatz-Probe
   (`Ää Öö Üü ß Áá …`), dann echt gerenderte Elemente: Headings h1–h6,
   ein Fließtext-Absatz mit Inline-Link, `<pre>`, ungeordnete/geordnete
   Listen, eine Tabelle und ein Blockquote — schlichtes semantisches
   HTML, nativ vom Theme-CSS gestylt.
4. **Komponenten** — dieselbe `ComponentShowcase`-Galerie, die auch das
   `showcase`-Template rendert.

Es gibt keine duplizierten Dark-Mode-Swatches: der Theme-Toggle der
Site schaltet auf dieser Seite wie überall live zwischen hell/dunkel um.

## Fixture-Links

Jeder Link, den das Template rendert — das Inline-Link-Schriftmuster,
die Showcase-Fixtures, Breadcrumb-/Pagination-/Nav-Beispiele — ist ein
`#`-Fragment-Link (`#elemente`, `#seite-2`, …). Kein Klick auf der
Seite führt weg; die Fragmente existieren nur, um die Link-Styles zu
demonstrieren. Das gilt auch für die eingebettete `ComponentShowcase`,
einschließlich ihres *External-Link*-Beispiels, das auf ein Fragment
zeigt und damit den Link-Style zeigt, ohne die Seite tatsächlich zu
verlassen.

## In eine Site einbinden

Markdown-Seite im Content-Repository anlegen, mit
`template: styleguide` im Frontmatter:

```markdown
---
template: styleguide
meta_title: Styleguide — Beispiel-Site
meta_description: Lebender Styleguide der Beispiel-Site.
---

# Styleguide

Optionaler Intro-Text oberhalb der Abschnitte.
```

Content wie üblich pushen — die Seite erscheint unter ihrem Pfad (z. B.
`/styleguide` bzw. `/de/styleguide` für die deutsche Variante). Die
Aufnahme in die Navigation ist optional; die Demo lässt sie bewusst
außen vor.

## Styleguide vs. Showcase

- **styleguide** — Tokens + Typografie + Elemente + Komponenten *im
  Kontext*: beantwortet „Wie sieht diese Site aus, wie fühlt sie sich an?"
- **showcase** — reine Komponenten-Galerie: beantwortet „Welche
  Komponenten existieren und welche Props nehmen sie?"

Beide rendern aus denselben Theme-Daten und widersprechen sich daher nie.
