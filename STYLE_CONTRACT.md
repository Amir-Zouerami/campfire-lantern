# Campfire Lantern 2.0: style contract for code assistants

Paste or reference this when generating UI in this system:

```text
Follow Campfire Lantern 2.0 strictly.

1. Flat. No cards or boxed panels. Structure = whitespace + 1px lines (--cl-line). Exactly one divider between two sections, inset from the edges. Shadows only on menus, popovers, dialogs.
2. Dark is the default theme (data-theme="dark"). Light has the same structure. Use only --cl-* tokens, never raw hex.
3. Fonts: Plus Jakarta Sans (UI), JetBrains Mono (code, URLs, verbs), Vazirmatn (fa/ar). Self-hosted from fonts/. Never a CDN.
4. Primary action = filled gradient button (--cl-send-a to --cl-send-b), white text. Never a black button.
5. Accent comes from --cl-accent (presets via data-accent). Used for the active tab underline, focus, primary action, variables. Workspace colour (--cl-workspace) tints the status bar.
6. Code sits on the app background. Syntax colours from --cl-syn-*. Never a tinted code block.
7. Methods: GET teal, QUERY sky, POST orange, PUT blue, PATCH violet, DELETE rose.
8. Page = uppercase eyebrow (11px, 700, 0.09em, accent), title (26px, 800, -0.025em), one muted line.
9. Focus must be visible on every field (accent ring + faint accent tint).
10. Never use native <select>, alert/confirm or browser menus. Use the custom dropdown, modal and menu.
11. Keyboard first: arrow-key navigation in every menu and dialog, shortcuts shown beside actions, all browser defaults suppressed. Shortcut hints never wrap.
12. Confirm anything big (bulk runs, deletes, overwrites, secret export). The safe button gets initial focus.
13. Motion: 160ms ease-out, tiny distances, honour prefers-reduced-motion.
14. Close icons are SVG, vertically centred. Tabs show no shortcut badges.
15. Build UI from components/kit.css classes (cl-btn, cl-inp, cl-badge, cl-alert, cl-table, ...). See COMPONENTS.md. Do not invent new component styles; compose tokens.
16. Dates and times: use the picker markup (data-cl="datepicker" / "timepicker" / "daterange"). Always allow typing. Store ISO dates and 24-hour times.
17. Forms: labels above fields, help below, errors replace help and use aria-invalid + aria-describedby, validate on blur, keep the user's input.
18. Copy: sentence case, verbs on buttons, name the object in confirmations. Never "OK" or "Are you sure?" alone.
19. Use logical CSS properties (inline-start/end) so dir="rtl" works unchanged.
```
