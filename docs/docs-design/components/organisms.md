# Organisms

Self-contained sections built from molecules in
`src/components/organisms/`. "Client" marks `'use client'` components;
everything else is a server component.

| Component | File | Purpose | Key props | Type |
|---|---|---|---|---|
| `BadgeGroup` | `badge-group.tsx` | labeled group of badge/pill items | `items[]`, `label` | server |
| `BlueprintPanel` | `blueprint-panel.tsx` | schematic panel — graph paper, registration marks, figure caption | `fig`, `captionBelow`, `cell` | server |
| `Card` / `CardGrid` | `card.tsx` | content card (icon, media, badge, description, link) + auto-fit grid | `title`, `description`, `href`, `icon`, `mediaSrc`, `linkLabel` | server |
| `Carousel` (+ `Content`/`Item`/`Previous`/`Next`) | `carousel.tsx` | scroll-snap carousel (M3 `multiBrowse`/`hero`/`fullScreen`) | `layout` | client |
| `ChatBubble` | `chat-bubble.tsx` | chat message unit | `author`, `text`, `time`, `src`, `own` | server |
| `ConsentManager` | `consent-manager.tsx` | cookie-consent bootstrap, mounts the banner, injects gtag on live accept | `gaId`, `privacyPath` | client |
| `DashboardWidget` | `dashboard-widget.tsx` | self-contained panel — header + body + footer | `title`, `actions`, `footer` | server |
| `DataTable` | `data-table.tsx` | semantic data table, cells accept React nodes | `columns[]`, `rows[]` | server |
| `Calendar` / `DatePicker` | `date-picker.tsx` | month-grid calendar + field with dialog picker | `month`, `selected`, `onSelect`; `mode`, `value`, `onChange` | client |
| `Drawer` | `drawer.tsx` | `<dialog>` sheet anchored to an edge, modal or standard | `open`, `onClose`, `side`, `modal`, `title` | client |
| `FilterBar` | `filter-bar.tsx` | filter row — SearchField + Selects + ButtonGroup + pills slot | `searchPlaceholder`, `selects[]`, `buttons[]` | server |
| `FormField` | `form-field.tsx` | label + control + hint/error unit | `as` (`input`/`textarea`/`select`), `label`, `hint`, `error`, `options` | server |
| `FormSection` | `form-section.tsx` | titled group of fields + action buttons | `title`, `lead`, `actions` | server |
| `Gear` | `gear.tsx` | animated gear outline SVG (trurl machinist motif) | `teeth`, `duration` | server |
| `JourneyScene` | `journey-scene.tsx` | scroll-scrubbed parallax backdrop for the `journey` template | — | client |
| `LeadSection` | `lead-section.tsx` | badges + TextBlock + actions + optional media for intros/CTAs | `title`, `eyebrow`, `lead`, `badges`, `actions[]`, `media`, `align` | server |
| `ListItem` / `ItemList` | `list-item.tsx` | rich list entry + `<ul>` wrapper | `title`, `description`, `icon`, `action`, `href` | server |
| `LoginForm` | `login-form.tsx` | email/password form with remember checkbox | `title`, `lead`, `links[]` | server |
| `Modal` | `modal.tsx` | `<dialog>` modal — focus trap, Esc, backdrop | `open`, `onClose`, `title`, `actions` | client |
| `NavigationBar` | `navigation-bar.tsx` | M3 bottom navigation bar | `items[]` (`NavBarItem`) | server |
| `NavigationRail` (+ `Header`, `NavRailItem`) | `navigation-rail.tsx` | M3 vertical icon rail | `items[]` | server |
| `NotificationList` | `notification-list.tsx` | titled list of alert-style entries | `items[]` (`NotificationItem`), `title` | server |
| `OnboardingStep` | `onboarding-step.tsx` | single step of a multi-step flow | `step`, `total`, `title`, `lead`, `media`, `actions` | server |
| `PageHero` | `page-hero.tsx` | landing hero — full-bleed media band with message block | `media`, `page` | server |
| `PostList` / `postToCardItem` | `post-list.tsx` | paginated archive card grid for `posts` | `posts[]`, `agents[]`, `linkLabel` | server |
| `PressureGauge` | `pressure-gauge.tsx` | analog semicircular dial with red zone | `value`, `label`, `unit`, `dangerFrom` | server |
| `PricingCard` | `pricing-card.tsx` | pricing plan card | `name`, `price`, `period`, `badge`, `features[]`, `cta` | server |
| `RichTooltip` | `rich-tooltip.tsx` | supporting-text card on hover/focus (link previews) | `content`, `headline`, `actions` | server |
| `SearchBar` / `SearchView` | `search-view.tsx` | pill trigger + full-screen search overlay | `open`, `onClose`, `placeholder`, `inputProps` | client |
| `Sidebar` | `sidebar.tsx` | navigation panel with grouped sections | `sections[]` (`SidebarSection`) | server |
| `SiteFooter` | `site-footer.tsx` | site footer — nav columns + legal row from the `footer` structure doc | `footer`, `navItems`, `consentSettings` | server |
| `SiteHeader` | `site-header.tsx` | site header per the shell.css navbar contract | `logo`, `siteName`, `navItems` | server |
| `SlideDeck` | `slide-deck.tsx` | HedgeDoc slide document as embedded reveal.js deck | `markdown`, `options` | client |
| `TimePicker` | `time-picker.tsx` | field + dialog with text inputs or clock dial | `value`, `mode`, `onChange`, `label` | client |
| `Timeline` | `timeline.tsx` | vertical step/event sequence | `items[]` (`TimelineItem`) | server |
| `Tooltip` | `tooltip.tsx` | pure-CSS contextual hint | `text`, `position` | server |
| `WitSpace` | `wit-space.tsx` | extruded pointer-tilting vector-space logo with author cards | `size`, `maxTilt`, `depth`, `authors[]` | client |
| `WitSpaceSmall` | `wit-space-small.tsx` | WitSpace minus interactive overlays | `size`, `maxTilt`, `depth` | client |
| `WitCube` | `wit-cube.tsx` | baseline reference copy of WitSpace (`wit-cube-*` classes) | `size`, `maxTilt` | client |

## Live preview

See [Atoms → Live preview](atoms.md#live-preview) — the
`showcase` template renders every organism with fixture props; the
`witSpace` markdown block renders `WitSpace` inside real pages.

## Adding a component

Same convention as atoms: file in `src/components/organisms/`, barrel
export in `organisms/index.ts`, fixture in `component-showcase.tsx`,
styles in `biti` `tokens/shell.css`.
