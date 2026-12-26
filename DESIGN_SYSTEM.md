# Campfire Lantern 2.0

A flat, calm, keyboard-first design system for developer tools, used by **TAPA**. Dark is the default theme. Light uses exactly the same structure, only the palette changes.

Live gallery with every foundation and component, copyable code and theme/accent/RTL switches: [`preview/index.html`](preview/index.html). Class and script reference: [`COMPONENTS.md`](COMPONENTS.md). A full app built from it: [`preview/app.html`](preview/app.html).

## 1. Principles

1. **Flat.** No cards, no boxed panels, almost no shadows. Structure comes from space and thin 1px lines. Shadows are for popovers, menus and dialogs only.
2. **One line, one job.** Between two stacked sections there is exactly one divider. Never draw a border on both the bottom of one block and the top of the next.
3. **Dividers do not touch the sides.** Rules sit inside the content padding, they are not edge to edge.
4. **Colour with purpose.** Neutrals do most of the work. Colour marks: the accent (active tab underline, focus, primary action), HTTP methods, status, and variables.
5. **Editorial hierarchy.** Page = small uppercase eyebrow, bold tight title, one muted line.
6. **Visible focus.** Every editable field gets a clear focus treatment (accent ring and a faint accent tint). The address bar is the reference.
7. **Keyboard first.** Every control is reachable by keyboard, every menu and dialog is arrow-key navigable, every shortcut is shown next to the thing it triggers. The app captures all shortcuts: no browser or webview default may fire.
8. **Confirm anything big.** Actions that send many requests, delete data, overwrite or export secrets always ask first. The safe choice has the initial focus.
9. **Motion is subtle.** 160ms ease-out, small distances (menus rise 6px, dialogs scale from .985). Respect `prefers-reduced-motion`.

## 2. Colour

Tokens live in `tokens/tokens.css` (`--cl-*`). Canvas is the app shell and sidebar, surface is the main workspace.

| Token | Dark | Light |
| :-- | :-- | :-- |
| `--cl-canvas` | `#131417` | `#f6f7fa` |
| `--cl-surface` | `#1a1b1f` | `#ffffff` |
| `--cl-sunken` | `#222328` | `#eef0f5` |
| `--cl-ink` | `#f3f4f6` | `#14192b` |
| `--cl-muted` | `#9ca3af` | `#586079` |
| `--cl-line` | `#2a2b30` | `#e3e6ee` |
| `--cl-line-strong` | `#3b3c43` | `#cdd2df` |

**Accent** (`--cl-accent`, `-soft`, `-ink`, plus `--cl-send-a/-b` for the primary button gradient). Presets, set with `data-accent` on the root: `blue` (default), `indigo`, `flame`, `emerald`, `ocean`, `berry`, `rose`, `teal`, `amber`, `lime`, `slate`, `cyan`. Each has dark and light values. The primary action is a filled gradient button, never black.

**Workspace colour.** Optional `--cl-workspace` on the root. When set, the status bar uses it so people never mix two workspaces up. When unset the status bar keeps its default look.

**Methods:** GET teal, QUERY sky, POST orange, PUT blue, PATCH violet, DELETE rose. **Status:** ok, warn, danger, info. **Code:** `--cl-syn-key/-string/-number/-boolean`. Code sits on the app background, never on a tinted block. **Waterfall phases:** `--cl-phase-dns/-tcp/-tls/-ttfb/-download`.

**Soft and ink pairs.** Every status, identity and method colour has a `-soft` (tinted background) and `-ink` (readable text on that background) companion, for example `--cl-ok`, `--cl-ok-soft`, `--cl-ok-ink`. Use soft plus ink for badges and callouts; use the base colour for dots, bars and icons.

**Layout metrics.** `--cl-titlebar-h` 38px, `--cl-statusbar-h` 28px, `--cl-sidebar-w` 268px, `--cl-pad` 26px, `--cl-gap` 20px. `--cl-shadow-sm/-popover/-modal` are the only shadows.

Navigation dots use `--cl-violet`, `--cl-teal`, `--cl-rose`, `--cl-flame` for identity only.

## 3. Typography

- UI: **Plus Jakarta Sans** (variable). Code, URLs, verbs, data: **JetBrains Mono**. Persian/Arabic: **Vazirmatn** (applies automatically for `[dir=rtl]`, `[lang=fa]`, `[lang=ar]`).
- Fonts are self-hosted: `fonts/*.woff2` + `fonts/fonts.css`. Never load fonts from a CDN.
- Headings weight 800, tracking `-0.025em`. Base size 14px.

## 4. Layout anatomy

1. **Title bar (38px).** Custom window chrome like VS Code: logo, app menu (File, Edit, View, Tools, Help), centred workspace title, minimise / maximise / close at the right. The whole bar is a drag region except the buttons.
2. **Sidebar (268px).** Logo + tagline, **workspace switcher** (menu: switch, new, settings), filter field, the collection tree (scrolls), then page links pinned at the bottom with a small colour dot and the shortcut on hover. The open request gets a rounded `--cl-sunken` highlight. The sidebar keeps the canvas colour.
3. **Top bar.** Breadcrumb, command palette button, environment menu, theme toggle.
4. **Workbench.** Request tabs (underline = active, dirty dot, close icon vertically centred, no shortcut badges), page header, address row, **one** divider, then request and response side by side. Sub-tabs are underlined text.
5. **Status bar (28px).** Workspace, environment, key hints. Tinted with the workspace colour when one is set.
6. **Pages:** Collections, Streams & Mock, Environments, History, OpenAPI & Sync, Guide, Settings.

## 5. Components

The full catalogue lives in the gallery ([`preview/index.html`](preview/index.html)) and the class reference ([`COMPONENTS.md`](COMPONENTS.md)). Summary of the families and their rules:

- **Actions.** Primary (gradient, one per view), soft, secondary (outline), ghost, danger (outline until confirmed), icon buttons (always labelled and with a tooltip), button groups, loading state.
- **Status.** Badges (soft + ink pairs), counts, removable tags, avatars with presence, avatar stacks.
- **Text input.** Filled fields with an accent border and ring on focus; icon, add-on, password reveal, number stepper, character counter, textarea. Labels above, help below, an error replaces help text and is linked with `aria-describedby`.
- **Choice.** Checkbox, radio, switch, choice cards, slider, toggle chips (weekdays). Native inputs, fully styled.
- **Select.** Custom select and searchable combobox with highlighted matches. Never the native `<select>`.
- **Pickers.** Date (Gregorian, Jalali, Hijri), time (typed, arrows, presets, hour and minute columns), date and time together, date range with presets. Values stay ISO and 24-hour.
- **Navigation.** Underlined tabs, segmented control, pills, breadcrumbs, pagination, steps, vertical nav, accordion, menus with shortcuts.
- **Feedback.** Alerts, banner, toasts, progress, spinner, skeleton, empty state.
- **Overlays.** Dialog, confirm dialog, drawer, popover, tooltip.
- **Data.** Table (sort, select, dense, sticky head), description list, list rows, stat tiles, vertical and horizontal bars, sparkline, legend, availability grid, timeline, code block.

Menus: shortcuts in a menu row never wrap (`white-space: nowrap`), always right aligned. Every menu that lists items ends with the management link when one exists (for example "Manage environments…").

### Component anatomy rules

- **Heights:** controls are 30 (sm), 36 (md) or 42 (lg). A row of mixed controls uses one height.
- **Radius:** controls 8–10px, panels 12–14px, dialogs 16px, pills and badges full.
- **Padding:** 12px horizontal in fields, 16px in buttons, 14px in table cells, 22px in dialogs.
- **States:** every interactive element defines rest, hover, focus-visible, active/selected, disabled. Disabled is 45% opacity and not focusable; say why in a help text or tooltip.
- **Selection** is shown with accent colour plus a second cue (check mark, weight, underline), never colour alone.
- **Icons** are 16px in controls, 13px inside badges and tags, 20px in empty states and dialogs.
- **Density:** default row 36–40px; use `cl-dense` tables for long lists, never shrink the hit area of an icon button below 32px.

### Forms

- One column unless the fields are genuinely related (name + email). Group with a divider and a title, not a box.
- Validate on blur, summarise on submit, focus the first invalid field. Keep what the user typed.
- Required fields get a red asterisk; optional fields say "optional" in muted text. Do not do both.
- Primary action bottom-right (bottom-end in RTL), cancel to its left. Destructive confirmations put the safe choice first and give it initial focus.

### Dates and times

- Store Gregorian `YYYY-MM-DD` and 24-hour `HH:mm`. Display and input follow the user's calendar.
- Always allow typing. The popup is a convenience, not the only way in.
- Offer shortcuts that match the task: Today and Yesterday for dates, workday presets and Now for times, last 7 / 30 days and this month for ranges.
- Disabled dates are dimmed and unclickable; explain the limit in a help text.
- Time steps: 5 minutes by default, 1 hour with Shift. Normalise partial input (`930` → `09:30`) on blur.

### Data display

- Numbers are monospace and right-aligned in tables; units stay attached (`84 ms`).
- Status uses badges with text; colour is a second cue. Colours: ok green, warn amber, danger rose, info blue.
- Charts: accent for the main series; status colours only where they mean status; always a legend and labelled axes. No gradients, no 3D, no drop shadows.
- Empty states say what is missing and offer the one next step.

### Accessibility

Contrast meets WCAG AA in both themes (use `-ink` on `-soft`). Every control has a visible focus state. Menus, listboxes and tabs follow the WAI-ARIA keyboard patterns. Icon-only buttons have `aria-label`. Dialogs trap focus and restore it. Motion respects `prefers-reduced-motion`. Layout uses logical properties so RTL works unchanged.

### Writing

Sentence case. Verbs on buttons ("Save changes", not "OK"). Name the object in confirmations ("Delete 'Billing API'?"). Say what happens next. Never blame the user. Eyebrows are uppercased by CSS, not typed in capitals.

## 6. Interaction rules

- `Ctrl K` or `Ctrl P` opens the palette. `Ctrl P` again goes back to the previous page. Typing "settings" or "preferences" both find Settings (commands carry aliases).
- Dialog buttons: arrows move between them, Enter activates, the default focus is the safe choice.
- Menus: arrows move, Enter selects, Escape closes, a footer link for management.
- Hover a `{{variable}}` to see its value and scope and to edit it in place (value, scope, Save, Cancel all inside the popover).
- Opt-in dangerous options (for example exporting secrets) are unchecked by default and show a plain-language warning when ticked.
- First launch: welcome screen, then a spotlight tour with Back, Next and **Skip tour**. There is no welcome button in the UI. Replay lives in Settings and the palette.

## 7. Files

`tokens/` (css, tailwind v4, json; the JSON is generated from the CSS), `fonts/`, `components/components.css` (app shell and page primitives), `components/kit.css` (the component library), `components/lantern.js` (behaviour for pickers, menus, tabs, dialogs, toasts), `preview/` (gallery and reference app), `screenshots/`, `COMPONENTS.md` (reference) and `STYLE_CONTRACT.md` (the short rule list for code assistants).
