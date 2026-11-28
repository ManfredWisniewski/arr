---
sidebar_position: 4
---

# Seiten-Templates

Templates liegen in `src/components/templates/`. Der `template:`-Wert im
Markdown-Frontmatter einer Seite wählt eines über `registry.tsx`; ein
unbekannter oder fehlender Wert fällt auf das **default**-Article-Render
zurück (`<article class="page">` um den Body).

Jedes Template erhält `TemplateProps`:

| Prop | Inhalt |
|---|---|
| `page` | das `pages`-Dokument (`title`, `meta`, `content`, `markdownRaw`, `slideOptions`, …) |
| `renderBody(content)` | rendert Lexical-Content mit den Upload-/Figure-/Link-Convertern |
| `searchParams` | rohe Query-Params (genutzt von den `jobs-list`-Filtern) |

Jedes Template setzt ein `data-template`-Attribut auf sein
Root-`<article>`, damit Theme-CSS ein Template adressieren kann.

## Registry

| `template:` | Zweck | Rendert | Liest |
|---|---|---|---|
| *(default)* | schlichter Article-Fallback | `<article class="page">` + Body | `page.content` |
| `contact` | Kontaktseite mit Demo-Formular | `TextBlock`, `FormField`s, `Checkbox`, Submit-`Button`, Body | `page.meta.description`, `page.title` |
| `dashboard` | App-Shell-Demo-Dashboard | `TextBlock`, `FilterBar`, `CardGrid` aus `DashboardWidget`s, `DataTable`, `NotificationList`, `Timeline`, Body | `structures`-Dokument `dashboard` (`widgets`, `table`, `notifications`, `steps`) |
| `docs` | Doku-Layout | `Breadcrumb` aus dem Seitenpfad, `Sidebar`-Nav, `TextBlock`, `Tabs`, `Pagination`, Body | `structures`-Dokument `navigation`, `page.path` |
| `features` | Feature-Grid-Seite | `LeadSection`, `CardGrid` aus `Card`s, Body | `structures`-Dokument `features` (`items[]`) |
| `jobs-list` | öffentliche Jobliste | Body-Intro, GET-Filterformular, `<ul>` mit Job-Links | `jobs`-Collection (published, sortiert `-datePosted`), `searchParams` `q`/`category`/`employmentType`/`location` |
| `journey` | scrollgetriebene Parallax-Historie | `JourneyScene`-Backdrop + eine `.journey-stage`-Karte pro `h2`-Abschnitt des Bodys | `page.content` (an h2-Headings geteilt) |
| `landing` | Landingpage | `PageHero` (Titel + Meta-Description + Hero-Media), Body | `page.content` — ein führender Upload-Node = Hero-Media |
| `pricing` | Preisseite | `LeadSection`, `CardGrid` aus `PricingCard`s, `Accordion`-FAQ, Body | `structures`-Dokument `pricing` (`plans[]`, `faq[]`) |
| `showcase` | Komponenten-Galerie (Live-Vorschau) | `Heading` + `ComponentShowcase` — jedes Atom/Molecule/Organism mit Fixture-Props | `theme`-Global-Logo als Media-Fixture |
| `slide` | eingebettetes Slide-Deck | `SlideDeck` (reveal.js) | `page.markdownRaw` (HedgeDoc-Slide-Body), `page.slideOptions` |
| `styleguide` | lebender Styleguide pro Site | `Heading`, Body, `ColorSwatch`-Gruppen pro Token-Familie, `TypePreview`-Schriftmuster, gerenderte Elemente (h1–h6, Absatz, pre, Listen, Tabelle, Blockquote), `ComponentShowcase` | `theme`-Global-Logo als Media-Fixture |

Hinweise:

- `structures`-Reads sind draft-aware (dasselbe Draft-Flag wie der
  Seiten-Renderer) und failen weich — ein fehlendes Dokument rendert
  das Template ohne dessen Datenabschnitt.
- `jobs-list` wird auch als `basePath`-Fallback in `[[...path]]`
  gerendert, nicht nur als Seiten-Template.
- `landing`-Hero-Konvention: *beginnt* der Markdown-Body mit einem
  `![]()`-Bild, wird es zum Hero-Media und aus dem Body entfernt; ein
  Bild weiter unten bleibt im Body, und es wird kein Hero-Media
  angezeigt.

## Ein Template hinzufügen

1. `src/components/templates/<name>.tsx` anlegen, das eine
   `TemplateProps`-Komponente exportiert; Markup semantisch +
   CSS-Var-getrieben halten (`data-template="<name>"` auf dem Root).
2. Aus `src/components/templates/index.ts` exportieren.
3. Unter seinem `template:`-Namen in `registry.tsx` registrieren — der
   Name ist der Vertrag mit dem Content-Frontmatter.
4. Strukturelle Styles in `biti` `tokens/shell.css` unter dem
   Klassenpräfix des Templates ergänzen; für die Code-Änderung Image
   rebuilden + redeployen und für das CSS das Theme pushen.
