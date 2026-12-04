# Changelog

## 0.4.2 (beta)

- New: **glass effect**. In the group **Background** the slider **Blur behind the card** (0-40 px) blurs what lies behind the card. For a glass look use a gradient with transparency (for example white 15 % to 5 %) and something visible behind the card, such as a background image.
- New: switch **Remove background of the embedded card** (Style Card only). It removes background, border, shadow and own blur of the embedded card and of cards nested in it, so the glass shows through. Works for cards that draw their surface with `ha-card`.
- Changed: with the glass effect (blur or the switch) a gradient is no longer laid over the opaque theme card color, so transparent gradients really are transparent.
- Fix: embedded custom cards whose script loads late are now built after it is defined (up to 10 s) instead of staying empty until the browser is reloaded.
- Changed: the fields **Scaling** (`wrapper_scale_mode`) and **Vertical alignment** (`wrapper_valign`) are no longer shown in the editor. They keep working in YAML.
- Changed: the preset dialog and the check against duplicate preset names were reworked.

## 0.4.1 (beta)

- Fix: version 0.4.0 changed how embedded cards fill their grid cell, so cards in existing dashboards could overlap or be cut off. The sizing behavior of 0.3.1 is restored, including the scaling mode **Keep the cell size** and **Vertical alignment**. All other changes of 0.4.0 stay. **If you installed 0.4.0, please update.**

## 0.4.0 (beta)

- New: **color field** for all colors in the Styling area: theme color chips, color picker with opacity, **gradients** (linear/radial, with transparency, with presets) for background and card (on), text mode for any CSS value, reset button. Values are still stored as plain CSS.
- Styling area reorganized: collapsible groups **Background**, **Name (color and spacing)**, **Border**, **Outer shadow**, **Inner shadow** (all collapsed by default). Shadows now have size, **angle slider**, **opacity slider**, color and a switch **evenly** (around the whole card).
- Status colors: only the **on** state is set there (off = normal styling). **Shadow (on)** is set with the same fields as the normal shadows (outer and inner); the CSS text field is gone, an old `card_shadow_on` in YAML keeps working. The unused "off" fields were removed (old YAML values still apply).
- The border now follows the card radius (concentric corners). Border width empty = default border, 0 = no border.
- **Vertical padding** works for every embedded card (also those without their own content area, such as the sensor card) and now sits next to **Name font size**.
- The heading **Card-specific settings** is gone for the Style Card; **Size** stands on its own.
- Style change: if the card has its own styling values, a dialog offers **Keep my values**, **Reset values**, **Save as preset and reset** or **Cancel**.
- Fix: saved custom presets now appear in the **Style** drop-down (the list was built before the presets were loaded).
- Fix: the editor preview no longer rebuilds the embedded card on every change (the built card is reused), and the color picker stays open.

## 0.3.1 (beta)

- New: button **Paste from clipboard** in the editor. Copy any card with the Home Assistant menu, then insert it into the Style Card with one click.
- Changed: the editor of the embedded card now opens in a window with **Save** and **Cancel** instead of being embedded below the drop-down; the button **Configure selected card** opens it again. This keeps the editor of the Style Card short, also for stack cards.
- Fix: in the scaling mode **Keep the cell size** the scale is now measured again when the embedded card changes or renders late (for example after a Home Assistant restart, when the state first shows "unavailable"). Before, the text stayed small until the dashboard was reloaded.
- New (YAML only): `popup_trigger` opens a popup of the HA Popup Card when an entity changes to a given value.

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
