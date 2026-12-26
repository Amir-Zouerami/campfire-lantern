<p align="center"><img src="assets/logo.svg" width="96" height="96" alt="Campfire Lantern logo"></p>

<h1 align="center">Campfire Lantern</h1>

A warm, flat, keyboard-first design system with a dark default and a matching light mode. Built for **[TAPA](https://github.com/Amir-Zouerami/TAPA)** and usable in any developer tool.


**[Open the live gallery →](https://amir-zouerami.github.io/campfire-lantern/)**

![Component gallery, dark](screenshots/gallery-dark.png)
![Component gallery, light](screenshots/gallery-light.png)

## What it gives you

- **A live component gallery** ([`preview/index.html`](preview/index.html)): foundations (colour, type, spacing, radius, elevation, motion, icons, layout, RTL) and 60+ components, each with a **Code** tab you can copy. Switch theme and accent colour from the top bar.
- **Date and time pickers** that are a joy to use: typed or picked, Gregorian, Jalali and Hijri calendars, date ranges with presets, time columns with presets, arrow-key stepping, smart normalisation (`930` becomes `09:30`).
- **A real component library** in plain CSS and ~12 KB of dependency-free JavaScript: buttons, fields, choice controls, select and combobox, menus, tabs, dialogs, drawers, toasts, tables, charts, availability grid, timeline, empty states and more.
- **Flat structure.** Space and one-pixel lines instead of cards. Shadows only on menus, popovers and dialogs.
- **Dark first, light identical.** Both themes share one structure; only the palette changes.
- **Twelve accent presets** (`blue`, `indigo`, `flame`, `emerald`, `ocean`, `berry`, `rose`, `teal`, `amber`, `lime`, `slate`, `cyan`) plus an optional per-workspace colour.
- **Accessible by default:** visible focus, WAI-ARIA keyboard patterns, AA contrast, reduced-motion support, RTL ready.
- **Self-hosted fonts:** Plus Jakarta Sans, JetBrains Mono and Vazirmatn (Persian and Arabic).
- **Tokens in three formats:** CSS custom properties, a Tailwind v4 theme and JSON.

![Date picker](screenshots/pickers-dark.png)

## What's inside

| Path | Contents |
| :-- | :-- |
| [`preview/index.html`](preview/index.html) | The component gallery. Open it in a browser, no build step |
| [`preview/app.html`](preview/app.html) | A full reference app: every page, tour, menus, dialogs |
| [`tokens/tokens.css`](tokens/tokens.css) | CSS custom properties: `[data-theme="dark"]` and `[data-accent="…"]` |
| [`tokens/tailwind-v4.css`](tokens/tailwind-v4.css) | Drop-in `@theme inline` block for Tailwind CSS v4 |
| [`tokens/tokens.json`](tokens/tokens.json) | The same tokens as JSON, generated from `tokens.css` |
| [`components/kit.css`](components/kit.css) | The component library, every class prefixed `cl-` |
| [`components/components.css`](components/components.css) | App shell and page primitives |
| [`components/lantern.js`](components/lantern.js) | Behaviour: pickers, menus, tabs, dialogs, toasts, copy |
| [`fonts/`](fonts/) | Variable fonts and `fonts.css` |
| [`assets/logo.svg`](assets/logo.svg) | The logo |
| [`COMPONENTS.md`](COMPONENTS.md) | Class and script reference |
| [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) | Principles, colour, typography, layout, component rules, interaction rules |
| [`STYLE_CONTRACT.md`](STYLE_CONTRACT.md) | Short rule list to paste into a code assistant's context |

## Quick start

1. Open `preview/index.html` in a browser. Click **Code** under any example and copy it.
2. Copy `fonts/`, `tokens/tokens.css`, `components/components.css`, `components/kit.css` and (for pickers, menus, dialogs) `components/lantern.js` into your project.
3. Set the theme and accent on the root element and add `cl-root` to your body.

```html
<html data-theme="dark" data-accent="blue">
<link rel="stylesheet" href="fonts/fonts.css">
<link rel="stylesheet" href="tokens/tokens.css">
<link rel="stylesheet" href="components/components.css">
<link rel="stylesheet" href="components/kit.css">
<body class="cl-root">
  <div class="cl-field">
    <label>Due date</label>
    <div data-cl="datepicker"><input class="cl-inp" value="2026-12-26"></div>
  </div>
  <script src="components/lantern.js"></script>
```

Using it in a real product: **[TAPA](https://github.com/Amir-Zouerami/TAPA)**.

## License

Apache-2.0, see [`LICENSE`](LICENSE). Keep the attribution in [`NOTICE`](NOTICE). Bundled fonts remain under the SIL Open Font License.
