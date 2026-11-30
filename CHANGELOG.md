# Changelog

## 0.3.1 (beta)

- New: button **Paste from clipboard** in the editor. Copy any card with the Home Assistant menu, then insert it into the Style Card with one click.

## 0.3.0 (beta)

- New: the **HA Media Player Card** can be put into the frame; style, colors and shadows are taken over.
- **Clock pill**: the status values of the clock card are shown as a pill below the clock, using the clock card's own statistics.
- **Morph (metal)** reworked: no text shadow, cleaner edges.
- Shorter YAML: default values are no longer written to the configuration.
- German texts are built into the file; no extra translation file needed for a single-file installation.

## 0.2.0 (beta)

- New group **Size** (in *Card-specific settings*): scale the embedded card in percent (30–800 %), aspect ratio, maximum width, minimum height and vertical alignment.
- Scaling mode: **Enlarge the cell** (the content grows and needs more rows) or **Keep the cell size** (the visible text is enlarged in the middle of the cell, as far as it fits below the name; the field label shows the effective value when the cell limits it).
- Optional **own name** above the embedded card with its own font size, color, alignment and spacing (`name`, `name_align`, `title_font_size`, `title_color`, `name_gap`). Hide the name inside the embedded card to show only this one, so name and state can have different sizes.
- The card now fills the grid cell set in the layout tab and reports a row count that matches its content, so the layout editor works again.

## 0.1.0 (beta)

- First release. Puts any Home Assistant card or custom card into a styled frame (Neon, Neon Flow, Glass, Neumorphism light/dark, Flat, Metal, Minimal).
- Visual editor: category buttons (All / Standard / Energy / Custom), drop-down with all built-in cards and every installed custom card, your favorites from the Home Assistant card picker first, and the editor of the embedded card inside.
- Styling: background, border (color, width, style), outer and inner shadow, inner padding.
- Extra information below the card; each value can show the current state or, for statistics, the change, average, minimum or maximum in the period selected with the energy date selection.
- Status colors: background, border and shadow for on and off, driven by an optional status entity (default: the entity of the embedded card).
