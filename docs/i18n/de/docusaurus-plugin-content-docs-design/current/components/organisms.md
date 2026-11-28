# Organisms

Eigenständige Abschnitte aus Molecules in
`src/components/organisms/`. „Client" markiert `'use client'`-Komponenten;
alles andere sind Server-Komponenten.

| Komponente | Datei | Zweck | Zentrale Props | Typ |
|---|---|---|---|---|
| `BadgeGroup` | `badge-group.tsx` | gelabelte Gruppe von Badge-/Pill-Items | `items[]`, `label` | server |
| `BlueprintPanel` | `blueprint-panel.tsx` | Schema-Panel — Millimeterpapier, Passmarken, Figure-Caption | `fig`, `captionBelow`, `cell` | server |
| `Card` / `CardGrid` | `card.tsx` | Content-Card (Icon, Media, Badge, Beschreibung, Link) + Auto-Fit-Grid | `title`, `description`, `href`, `icon`, `mediaSrc`, `linkLabel` | server |
| `Carousel` (+ `Content`/`Item`/`Previous`/`Next`) | `carousel.tsx` | Scroll-Snap-Carousel (M3 `multiBrowse`/`hero`/`fullScreen`) | `layout` | client |
| `ChatBubble` | `chat-bubble.tsx` | Chat-Nachrichteneinheit | `author`, `text`, `time`, `src`, `own` | server |
| `ConsentManager` | `consent-manager.tsx` | Cookie-Consent-Bootstrap, mountet das Banner, injiziert gtag bei Live-Accept | `gaId`, `privacyPath` | client |
| `DashboardWidget` | `dashboard-widget.tsx` | eigenständiges Panel — Header + Body + Footer | `title`, `actions`, `footer` | server |
| `DataTable` | `data-table.tsx` | semantische Datentabelle, Zellen akzeptieren React-Nodes | `columns[]`, `rows[]` | server |
| `Calendar` / `DatePicker` | `date-picker.tsx` | Monatsgrid-Kalender + Feld mit Dialog-Picker | `month`, `selected`, `onSelect`; `mode`, `value`, `onChange` | client |
| `Drawer` | `drawer.tsx` | `<dialog>`-Sheet an einer Kante, modal oder standard | `open`, `onClose`, `side`, `modal`, `title` | client |
| `FilterBar` | `filter-bar.tsx` | Filterzeile — SearchField + Selects + ButtonGroup + Pills-Slot | `searchPlaceholder`, `selects[]`, `buttons[]` | server |
| `FormField` | `form-field.tsx` | Label + Control + Hint/Error-Einheit | `as` (`input`/`textarea`/`select`), `label`, `hint`, `error`, `options` | server |
| `FormSection` | `form-section.tsx` | betitelte Feldgruppe + Aktions-Buttons | `title`, `lead`, `actions` | server |
| `Gear` | `gear.tsx` | animiertes Zahnrad-Outline-SVG (trurl-Machinist-Motiv) | `teeth`, `duration` | server |
| `JourneyScene` | `journey-scene.tsx` | scroll-gescrubbtes Parallax-Backdrop für das `journey`-Template | — | client |
| `LeadSection` | `lead-section.tsx` | Badges + TextBlock + Aktionen + optionales Media für Intros/CTAs | `title`, `eyebrow`, `lead`, `badges`, `actions[]`, `media`, `align` | server |
| `ListItem` / `ItemList` | `list-item.tsx` | reicher Listeneintrag + `<ul>`-Wrapper | `title`, `description`, `icon`, `action`, `href` | server |
| `LoginForm` | `login-form.tsx` | E-Mail/Passwort-Formular mit Remember-Checkbox | `title`, `lead`, `links[]` | server |
| `Modal` | `modal.tsx` | `<dialog>`-Modal — Fokus-Trap, Esc, Backdrop | `open`, `onClose`, `title`, `actions` | client |
| `NavigationBar` | `navigation-bar.tsx` | M3-Bottom-Navigation-Bar | `items[]` (`NavBarItem`) | server |
| `NavigationRail` (+ `Header`, `NavRailItem`) | `navigation-rail.tsx` | M3-vertikale Icon-Rail | `items[]` | server |
| `NotificationList` | `notification-list.tsx` | betitelte Liste alert-artiger Einträge | `items[]` (`NotificationItem`), `title` | server |
| `OnboardingStep` | `onboarding-step.tsx` | einzelner Schritt eines Multi-Step-Flows | `step`, `total`, `title`, `lead`, `media`, `actions` | server |
| `PageHero` | `page-hero.tsx` | Landing-Hero — Full-Bleed-Mediaband mit Message-Block | `media`, `page` | server |
| `PostList` / `postToCardItem` | `post-list.tsx` | paginiertes Archiv-Card-Grid für `posts` | `posts[]`, `agents[]`, `linkLabel` | server |
| `PressureGauge` | `pressure-gauge.tsx` | analoges Halbkreis-Manometer mit Rotzone | `value`, `label`, `unit`, `dangerFrom` | server |
| `PricingCard` | `pricing-card.tsx` | Pricing-Plan-Card | `name`, `price`, `period`, `badge`, `features[]`, `cta` | server |
| `RichTooltip` | `rich-tooltip.tsx` | Supporting-Text-Card bei Hover/Fokus (Link-Previews) | `content`, `headline`, `actions` | server |
| `SearchBar` / `SearchView` | `search-view.tsx` | Pill-Trigger + Fullscreen-Such-Overlay | `open`, `onClose`, `placeholder`, `inputProps` | client |
| `Sidebar` | `sidebar.tsx` | Navigationspanel mit gruppierten Sektionen | `sections[]` (`SidebarSection`) | server |
| `SiteFooter` | `site-footer.tsx` | Site-Footer — Nav-Spalten + Legal-Zeile aus dem `footer`-Struktur-Dokument | `footer`, `navItems`, `consentSettings` | server |
| `SiteHeader` | `site-header.tsx` | Site-Header per shell.css-Navbar-Vertrag | `logo`, `siteName`, `navItems` | server |
| `SlideDeck` | `slide-deck.tsx` | HedgeDoc-Slide-Dokument als eingebettetes reveal.js-Deck | `markdown`, `options` | client |
| `TimePicker` | `time-picker.tsx` | Feld + Dialog mit Text-Inputs oder Zifferblatt | `value`, `mode`, `onChange`, `label` | client |
| `Timeline` | `timeline.tsx` | vertikale Schritt-/Ereignis-Sequenz | `items[]` (`TimelineItem`) | server |
| `Tooltip` | `tooltip.tsx` | Pure-CSS-Kontexthinweis | `text`, `position` | server |
| `WitSpace` | `wit-space.tsx` | extrudiertes, pointer-kippendes Vector-Space-Logo mit Autorenkarten | `size`, `maxTilt`, `depth`, `authors[]` | client |
| `WitSpaceSmall` | `wit-space-small.tsx` | WitSpace ohne interaktive Overlays | `size`, `maxTilt`, `depth` | client |
| `WitCube` | `wit-cube.tsx` | Baseline-Referenzkopie von WitSpace (`wit-cube-*`-Klassen) | `size`, `maxTilt` | client |

## Live-Vorschau

Siehe [Atoms → Live-Vorschau](atoms.md#live-vorschau) — das
`showcase`-Template rendert jedes Organism mit Fixture-Props; der
`witSpace`-Markdown-Block rendert `WitSpace` in echten Seiten.

## Eine Komponente hinzufügen

Gleiche Konvention wie Atoms: Datei in `src/components/organisms/`,
Barrel-Export in `organisms/index.ts`, Fixture in
`component-showcase.tsx`, Styles in `biti` `tokens/shell.css`.
