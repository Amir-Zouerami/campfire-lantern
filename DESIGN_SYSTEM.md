# Campfire Lantern 2.0

A flat, calm, keyboard-first design system for developer tools. Born from Campfire, refined for **TAPA**. Dark is the default theme. Light uses exactly the same structure, only the palette changes.

Reference implementation: [`preview/app.html`](preview/app.html) (a full app with every page). Styleguide: [`preview/index.html`](preview/index.html).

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

**Accent** (`--cl-accent`, `-soft`, `-ink`, plus `--cl-send-a/-b` for the primary button gradient). Presets, set with `data-accent` on the root: `blue` (default), `indigo`, `flame`, `emerald`, `ocean`, `berry`. Each has dark and light values. The primary action is a filled gradient button, never black.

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

Buttons (primary gradient, secondary outline, danger outline, ghost), method labels, badges, switch, checkbox row (`chk`) for opt-in choices, segmented control, swatches, fields (filled, accent border on focus), tables (thin-line rows), tabs (underline), custom dropdown and menu (never the native select), command palette, modal, popover (variable editor), toast, spotlight tour, welcome screen.

Menus: shortcuts in a menu row never wrap (`white-space: nowrap`), always right aligned. Every menu that lists items ends with the management link when one exists (for example "Manage environments…").

## 6. Interaction rules

- `Ctrl K` or `Ctrl P` opens the palette. `Ctrl P` again goes back to the previous page. Typing "settings" or "preferences" both find Settings (commands carry aliases).
- Dialog buttons: arrows move between them, Enter activates, the default focus is the safe choice.
- Menus: arrows move, Enter selects, Escape closes, a footer link for management.
- Hover a `{{variable}}` to see its value and scope and to edit it in place (value, scope, Save, Cancel all inside the popover).
- Opt-in dangerous options (for example exporting secrets) are unchecked by default and show a plain-language warning when ticked.
- First launch: welcome screen, then a spotlight tour with Back, Next and **Skip tour**. There is no welcome button in the UI. Replay lives in Settings and the palette.

## 7. Files

`tokens/` (css, tailwind v4, json; the JSON is generated from the CSS), `fonts/`, `components/components.css` (classes prefixed `cl-`), `preview/`, `screenshots/`, and `STYLE_CONTRACT.md` (the short rule list for code assistants).
