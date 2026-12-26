# 🔥 Campfire Lantern

A warm, flat, keyboard-first design system with a dark default and a matching light mode. Built for **[TAPA](https://github.com/Amir-Zouerami/TAPA)** and usable in any developer tool.

![Reference app, dark](screenshots/app-dark.png)
![Reference app, light](screenshots/app-light.png)

## What it gives you

- **Flat structure.** Space and one-pixel lines instead of cards. Shadows only on menus, popovers and dialogs.
- **Dark first, light identical.** Both themes share one structure; only the palette changes.
- **Six accent presets** (`blue`, `indigo`, `flame`, `emerald`, `ocean`, `berry`) plus an optional per-workspace colour.
- **Self-hosted fonts:** Plus Jakarta Sans, JetBrains Mono and Vazirmatn (Persian and Arabic, RTL ready).
- **Tokens in three formats:** CSS custom properties, a Tailwind v4 theme and JSON.

## What's inside

| Path | Contents |
| :-- | :-- |
| [`tokens/tokens.css`](tokens/tokens.css) | CSS custom properties: `[data-theme="dark"]` and `[data-accent="…"]` |
| [`tokens/tailwind-v4.css`](tokens/tailwind-v4.css) | Drop-in `@theme inline` block for Tailwind CSS v4 |
| [`tokens/tokens.json`](tokens/tokens.json) | The same tokens as JSON, generated from `tokens.css` |
| [`components/components.css`](components/components.css) | UI primitives, every class prefixed `cl-` |
| [`fonts/`](fonts/) | Variable fonts and `fonts.css` |
| [`preview/index.html`](preview/index.html) | Styleguide: tokens, accents, components |
| [`preview/app.html`](preview/app.html) | Full reference app: every page, tour, menus, dialogs |
| [`DESIGN_SYSTEM.md`](DESIGN_SYSTEM.md) | Principles, colour, typography, layout, interaction rules |
| [`STYLE_CONTRACT.md`](STYLE_CONTRACT.md) | Short rule list to paste into a code assistant's context |

## Quick start

1. Open `preview/index.html` in a browser, or `preview/app.html` for the full app.
2. Copy `tokens/tokens.css` into your project, and optionally `tokens/tailwind-v4.css` and `components/components.css`.
3. Set `data-theme="dark"` or `"light"` and `data-accent="blue | indigo | flame | emerald | ocean | berry"` on the root element.

```html
<html data-theme="dark" data-accent="blue">
```

![Styleguide, dark](screenshots/styleguide-dark.png)
![Styleguide, light](screenshots/styleguide-light.png)

## License

Apache-2.0, see [`LICENSE`](LICENSE). Keep the attribution in [`NOTICE`](NOTICE). Bundled fonts remain under the SIL Open Font License.
