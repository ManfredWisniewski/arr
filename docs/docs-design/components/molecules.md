# Molecules

Compositions of atoms in `src/components/molecules/`. "Client" marks
`'use client'` components; everything else is a server component.

| Component | File | Purpose | Key props | Type |
|---|---|---|---|---|
| `Accordion` | `accordion.tsx` | expandable sections via native `<details>` | `items[]` (`AccordionItem`) | server |
| `Alert` | `alert.tsx` | contextual message with icon + optional close | `tone`, `dismissible` | client |
| `AuthorLine` | `author-line.tsx` | byline — agent avatar + name, links to `/blog/<slug>` | `name`, `avatarUrl`, `href` | server |
| `Breadcrumb` | `breadcrumb.tsx` | breadcrumb trail, last item is current | `items[]` (`BreadcrumbItem`) | server |
| `ButtonGroup` | `button-group.tsx` | row of related buttons | `items[]`, `label` | server |
| `CardHeader` / `CardBody` / `CardFooter` / `CardMedia` | `card-section.tsx` | composable card parts for custom card layouts | `icon`, `title`, `subtext`, `lead` (header); `alt`, `src` (media) | server |
| `Checkbox` | `checkbox.tsx` | single-choice checkbox, controlled or uncontrolled | `label`, `name`, `checked`/`defaultChecked`, `indeterminate` | client |
| `Chip` / `ChipSet` | `chips.tsx` | M3 chips (assist/filter/input/suggestion) + group container | `variant`, `icon`, `selected`, `onSelect`, `onRemove` | client |
| `CheckboxGroup` / `RadioGroup` | `choice-group.tsx` | option groups under a shared label | `label`, `options[]`, `values`, `onChange` | client |
| `ConsentSettingsButton` | `consent-settings-button.tsx` | footer button reopening the consent preferences modal (D12) | — | client |
| `Dropdown` | `dropdown.tsx` | `<details>`-triggered menu | `items[]`, `label`, `align` | server |
| `FabMenu` | `fab-menu.tsx` | FAB speed-dial of mini actions | `items[]` (`FabMenuItem`), `icon` | client |
| `Figure` | `figure.tsx` | `figure`/`img`/`figcaption` — used by the lexical upload converter | `media` | server |
| `IconBox` | `icon-box.tsx` | icon inside a box | `name`, `variant` (`soft`/`outline`) | server |
| `IconButton` | `icon-button.tsx` | `.btn` with leading/trailing icon (distinct from the atoms M3 icon button) | `icon`, `iconPosition`, `variant`, `href` | server |
| `InfoText` | `info-text.tsx` | icon left, text right callout line | `icon` | server |
| `InputGroup` | `input-group.tsx` | input with prefix/suffix addons | `prefix`, `suffix` | server |
| `MediaObject` | `media-object.tsx` | media left + text block right | `mediaSrc`, `mediaAlt`, `title`, `actions` | server |
| `MermaidDiagram` / `renderMermaid` | `mermaid.tsx` | renders ` ```mermaid ` fenced blocks client-side | `diagram` | client |
| `NavCaret` | `nav-caret.tsx` | split submenu trigger for non-hover nav interaction | `label` | client |
| `NavList` / `mapNavItems` | `nav-item.tsx` | navbar markup per the shell.css navbar contract; maps the `navigation` structure doc | `items[]` (`NavItem`), `brand`, `primary` | server |
| `Pagination` | `pagination.tsx` | prev/next + numbered page links | `current`, `total`, `hrefFor` | server |
| `Pill` | `pill.tsx` | tag/category pill, link or toggle | `href`, `active`, `icon` | server |
| `Radio` | `radio.tsx` | single radio input | `label`, `name`, `value`, `checked`/`defaultChecked` | client |
| `SearchField` | `search-field.tsx` | search input + submit button | `name`, `placeholder` | server |
| `SegmentedButtonSet` / `SegmentedButton` | `segmented-button.tsx` | M3 joined buttons, single/multi selection | `multi`, `value`, `orientation`, `onChange` | client |
| `SplitButton` | `split-button.tsx` | primary action + chevron menu | `action`, `items[]`, `label`, `variant` | server |
| `Tabs` | `tabs.tsx` | tablist + panels | `items[]` (`TabItem`), `variant`, `defaultIndex` | client |
| `TagInput` | `tag-input.tsx` | tag editor — Enter adds, pill × removes | `tags`, `onChange`, `name` | client |
| `TextBlock` | `text-block.tsx` | eyebrow + heading + lead + body group | `eyebrow`, `title`, `lead`, `align`, `level` | server |
| `Toast` | `toast.tsx` | corner notification, auto-dismisses | `tone`, `duration`, `onClose` | client |
| `Toggle` | `toggle.tsx` | on/off switch (`role="switch"`) | `label`, `name`, `checked`/`defaultChecked` | client |
| `Toolbar` | `toolbar.tsx` | grouped action row | `variant` (`docked`/`floating`) | server |
| `UserMenu` | `user-menu.tsx` | avatar + name/role trigger opening a user dropdown | `name`, `role`, `src`, `items[]`, `badge` | server |

## Live preview

See [Atoms → Live preview](atoms.md#live-preview) — the showcase gallery
and demo files cover every molecule.

## Adding a component

Same convention as atoms: file in `src/components/molecules/`, barrel
export in `molecules/index.ts`, fixture in `component-showcase.tsx`,
styles in `biti` `tokens/shell.css`.
