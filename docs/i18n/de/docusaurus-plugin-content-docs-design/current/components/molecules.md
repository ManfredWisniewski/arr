# Molecules

Zusammensetzungen aus Atoms in `src/components/molecules/`. „Client"
markiert `'use client'`-Komponenten; alles andere sind
Server-Komponenten.

| Komponente | Datei | Zweck | Zentrale Props | Typ |
|---|---|---|---|---|
| `Accordion` | `accordion.tsx` | aufklappbare Abschnitte via natives `<details>` | `items[]` (`AccordionItem`) | server |
| `Alert` | `alert.tsx` | kontextuelle Meldung mit Icon + optionalem Schließen | `tone`, `dismissible` | client |
| `AuthorLine` | `author-line.tsx` | Byline — Agent-Avatar + Name, linkt auf `/blog/<slug>` | `name`, `avatarUrl`, `href` | server |
| `Breadcrumb` | `breadcrumb.tsx` | Breadcrumb-Pfad, letztes Item ist aktuell | `items[]` (`BreadcrumbItem`) | server |
| `ButtonGroup` | `button-group.tsx` | Reihe verwandter Buttons | `items[]`, `label` | server |
| `CardHeader` / `CardBody` / `CardFooter` / `CardMedia` | `card-section.tsx` | komponierbare Card-Teile für eigene Card-Layouts | `icon`, `title`, `subtext`, `lead` (Header); `alt`, `src` (Media) | server |
| `Checkbox` | `checkbox.tsx` | Single-Choice-Checkbox, controlled oder uncontrolled | `label`, `name`, `checked`/`defaultChecked`, `indeterminate` | client |
| `Chip` / `ChipSet` | `chips.tsx` | M3-Chips (assist/filter/input/suggestion) + Gruppen-Container | `variant`, `icon`, `selected`, `onSelect`, `onRemove` | client |
| `CheckboxGroup` / `RadioGroup` | `choice-group.tsx` | Optionsgruppen unter gemeinsamem Label | `label`, `options[]`, `values`, `onChange` | client |
| `ConsentSettingsButton` | `consent-settings-button.tsx` | Footer-Button, der das Consent-Preferences-Modal erneut öffnet (D12) | — | client |
| `Dropdown` | `dropdown.tsx` | `<details>`-getriggertes Menü | `items[]`, `label`, `align` | server |
| `FabMenu` | `fab-menu.tsx` | FAB-Speed-Dial mit Mini-Aktionen | `items[]` (`FabMenuItem`), `icon` | client |
| `Figure` | `figure.tsx` | `figure`/`img`/`figcaption` — vom Lexical-Upload-Converter genutzt | `media` | server |
| `IconBox` | `icon-box.tsx` | Icon in einer Box | `name`, `variant` (`soft`/`outline`) | server |
| `IconButton` | `icon-button.tsx` | `.btn` mit führendem/abschließendem Icon (nicht der M3-Icon-Button der Atoms) | `icon`, `iconPosition`, `variant`, `href` | server |
| `InfoText` | `info-text.tsx` | Icon links, Text rechts — Hinweiszeile | `icon` | server |
| `InputGroup` | `input-group.tsx` | Input mit Prefix-/Suffix-Addons | `prefix`, `suffix` | server |
| `MediaObject` | `media-object.tsx` | Media links + Textblock rechts | `mediaSrc`, `mediaAlt`, `title`, `actions` | server |
| `MermaidDiagram` / `renderMermaid` | `mermaid.tsx` | rendert ` ```mermaid `-Fenced-Blocks clientseitig | `diagram` | client |
| `NavCaret` | `nav-caret.tsx` | Split-Submenü-Trigger für Nicht-Hover-Navigation | `label` | client |
| `NavList` / `mapNavItems` | `nav-item.tsx` | Navbar-Markup per shell.css-Navbar-Vertrag; mappt das `navigation`-Struktur-Dokument | `items[]` (`NavItem`), `brand`, `primary` | server |
| `Pagination` | `pagination.tsx` | Prev/Next + nummerierte Seitenlinks | `current`, `total`, `hrefFor` | server |
| `Pill` | `pill.tsx` | Tag-/Kategorie-Pill, Link oder Toggle | `href`, `active`, `icon` | server |
| `Radio` | `radio.tsx` | einzelnes Radio-Input | `label`, `name`, `value`, `checked`/`defaultChecked` | client |
| `SearchField` | `search-field.tsx` | Such-Input + Submit-Button | `name`, `placeholder` | server |
| `SegmentedButtonSet` / `SegmentedButton` | `segmented-button.tsx` | M3-verbundene Buttons, Single-/Multi-Selection | `multi`, `value`, `orientation`, `onChange` | client |
| `SplitButton` | `split-button.tsx` | Primäraktion + Chevron-Menü | `action`, `items[]`, `label`, `variant` | server |
| `Tabs` | `tabs.tsx` | Tablist + Panels | `items[]` (`TabItem`), `variant`, `defaultIndex` | client |
| `TagInput` | `tag-input.tsx` | Tag-Editor — Enter fügt hinzu, Pill-× entfernt | `tags`, `onChange`, `name` | client |
| `TextBlock` | `text-block.tsx` | Eyebrow + Heading + Lead + Body-Gruppe | `eyebrow`, `title`, `lead`, `align`, `level` | server |
| `Toast` | `toast.tsx` | Eck-Benachrichtigung, auto-dismissing | `tone`, `duration`, `onClose` | client |
| `Toggle` | `toggle.tsx` | Ein/Aus-Schalter (`role="switch"`) | `label`, `name`, `checked`/`defaultChecked` | client |
| `Toolbar` | `toolbar.tsx` | gruppierte Aktionszeile | `variant` (`docked`/`floating`) | server |
| `UserMenu` | `user-menu.tsx` | Avatar + Name/Rolle-Trigger mit User-Dropdown | `name`, `role`, `src`, `items[]`, `badge` | server |

## Live-Vorschau

Siehe [Atoms → Live-Vorschau](atoms.md#live-vorschau) — die
Showcase-Galerie und die Demo-Dateien decken jedes Molecule ab.

## Eine Komponente hinzufügen

Gleiche Konvention wie Atoms: Datei in `src/components/molecules/`,
Barrel-Export in `molecules/index.ts`, Fixture in
`component-showcase.tsx`, Styles in `biti` `tokens/shell.css`.
