# Campfire Lantern Design System (2.0)

A flat, calm, keyboard-first design system extracted from **Campfire** and evolved for **TAPA**. Version 2.0 is flat (lines, not boxes), dark by default, with accent presets, per-workspace colour and self-hosted fonts. Built for fast adoption by both **human designers/developers** and **AI coding assistants**.

## What’s Inside

- [`preview/index.html`](preview/index.html): styleguide (tokens, accent presets, components).
- [`preview/app.html`](preview/app.html): the full reference app with every page, the welcome tour, menus, dialogs and shortcuts.
- [`fonts/`](fonts/): self-hosted variable fonts and `fonts.css`.
- [`tokens/tokens.css`](tokens/tokens.css) — Framework-agnostic CSS Custom Properties (`[data-theme="dark"]` + `[data-accent="..."]`).
- [`tokens/tailwind-v4.css`](tokens/tailwind-v4.css) — Drop-in `@theme inline` block for Tailwind CSS v4.
- [`tokens/tokens.json`](tokens/tokens.json) — Machine-readable JSON design tokens.
- [`components/components.css`](components/components.css) — UI primitives, all classes prefixed `cl-` (buttons, method labels, tabs, fields, tables, menus, modals, waterfall, title bar, workspace switcher).
- [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) — Principles, colours, typography, layout anatomy and interaction rules.
- [`AI_PROMPT.md`](AI_PROMPT.md) — Copy-paste style contract for AI coding agents.

## Quick Start

1. Open `preview/index.html` in any browser to explore tokens and components interactively.
2. Copy `tokens/tokens.css` (and optionally `tokens/tailwind-v4.css` + `components/components.css`) into your project.
3. Toggle themes with `data-theme="dark"` and switch the accent preset with `data-accent="blue | indigo | flame | emerald | ocean | berry"`.
