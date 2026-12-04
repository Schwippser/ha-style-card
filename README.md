# HA Style Card

[![Home Assistant Marketplace](https://img.shields.io/badge/Home%20Assistant-Marketplace-blue.svg)](https://www.home-assistant.io/integrations/marketplace/) ![version](https://img.shields.io/github/v/release/Schwippser/ha-style-card?include_prereleases&label=version&color=blue) ![status](https://img.shields.io/badge/status-beta-yellow)

<a href="https://www.buymeacoffee.com/tomreim0s" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-blue.png" alt="Buy Me a Coffee" style="height: 60px !important;width: 217px !important;" ></a>

Puts **any card** of your dashboard into a styled frame: Neon, glass, neumorphism, flat, metal or minimal. The **HA Style Card** (`custom:ha-style-card`, with a visual editor) wraps a Home Assistant card or a custom card (Mushroom, Bubble Card, button-card, ApexCharts, ...) and gives all of them the same look. Background, border, shadows and padding can be set in the editor, and extra values can be shown below the card.

*[Deutsche Version](README.de.md)*


## Installation

### MARKETPLACE (custom repository)

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Schwippser&repository=ha-style-card&category=plugin)

1. MARKETPLACE → ⋮ → **Custom repositories**
2. Repository: `https://github.com/Schwippser/ha-style-card`, category **Dashboard**
3. Install **HA Style Card**. Prereleases are only offered if "Show beta versions" is enabled for the repository in the Marketplace.
4. Reload the browser (clear cache if needed).

### Manual

1. Copy `dist/ha-style-card.js` to `/config/www/`
2. Settings → Dashboards → ⋮ → **Resources** → add `/local/ha-style-card.js` as **JavaScript module**

## 1. Add the card

1. Open a dashboard in edit mode → **Add card** → **HA Style Card**.
2. In the visual editor:

| Field | What to do |
|---|---|
| **Style** | The look of the frame, see the list below. |
| **Category** and **Wrapped card type** | Choose the card to put into the frame. The category buttons (*All*, *Standard*, *Energy*, *Custom*) shorten the list. The drop-down contains all built-in cards and every custom card installed in your Home Assistant. Your favorites from the Home Assistant card picker are listed first (marked with ★). |
| **Card editor** | When you choose a card, a window opens with the normal editor of that card, so you configure the embedded card as usual (also stack cards with their inner cards). A button in the window switches between the visual editor and the code editor. **Save** applies the card to the Style Card, **Cancel** discards the changes. Use the button **Configure selected card** below the drop-down to open the window again. |
| **Styling** | Collapsible groups **Background**, **Name (color and spacing)**, **Border**, **Outer shadow** and **Inner shadow**, plus [status colors](#status-colors). Colors are chosen with the [color field](#color-field). |
| **Name font size** and **Vertical padding** | Next to each other at the top: font size of the own name and the vertical padding of the embedded card (default 4 px). |
| **Size** | The group [**Size**](#size-and-own-name). |
| **Extra information** | Additional values shown below the card, see [Extra information](#extra-information). |

3. Save. The embedded card keeps all its functions (tap actions, sliders, graphs). Its own background is made transparent, so the style of the frame shows through.

### Paste a copied card

Copy any card in the Home Assistant dashboard editor (card menu → **Copy**). In the editor of the Style Card a button **Paste from clipboard (card type)** appears next to the category buttons. One click puts the copied card, with its whole configuration, into the frame. The button is only shown while Home Assistant holds a copied card in this browser tab.

### Styles

| Style | Name in YAML (`card_style`) |
|---|---|
| Home Assistant theme | `default` |
| Neon | `neon` |
| Neon (Flow) | `neon-flow` |
| Morph (glass) | `morph-glass` |
| Morph (neo light) | `morph-neo-light` |
| Morph (neo dark) | `morph-neo-dark` |
| Flat (dark blue/orange) | `flat-dark-blue-orange` |
| Morph (metal) | `morph-metal` |
| Minimal | `minimal` |

### Styles and presets

- A **style** is a built-in design (the list above). It is part of the card code and the same for every card.
- A **preset** is a style plus your own styling values (colors, background, border, shadows, status colors, font sizes), saved under a name. Presets appear in the **Style** drop-down with a ★ and are managed with the button **Manage custom presets**. They are stored for your Home Assistant user and are available in every card of that user; another user does not see them.
- If you change the style of a card that has its own styling values, a dialog asks: **Keep my values**, **Reset values**, **Save as preset and reset** or **Cancel**. Without own values (or if they equal a saved preset) the style is changed without a question.

YAML of the card:

```yaml
type: custom:ha-style-card
card_style: morph-metal
wrapper_padding: 4          # optional, px
wrapped_card:
  type: tile
  entity: light.living_room
```

The styling fields are `bg_color`, `border_color`, `border_width`, `border_style`, `shadow_size`, `shadow_angle`, `shadow_opacity`, `shadow_color`, `inset_size`, `inset_angle`, `inset_opacity` and `inset_color`. More examples are in the folder `examples`.

### Glass effect

In the group **Background** (Styling) the slider **Blur behind the card** blurs the area behind the card (0-40 px, YAML `blur`). For the Style Card, the switch **Remove background of the embedded card** (`wrapper_clear: true`) removes background, border, shadow and own blur of the embedded card, so the frame shows through. Typical glass look: gradient from white 15 % to 5 % opacity, blur 20-30 px, a fine light border.

- The effect needs something visible behind the card, for example a background image in the theme (`lovelace-background`). On a flat color the blur cannot be seen.
- The switch only works for embedded cards that draw their surface with `ha-card`.
- Themes with their own `ha-card` rules (for example card_mod) can overlay the effect.

### Color field

All color fields of the Styling area work the same way: theme color chips (Primary, Accent, Success, Warning, Error, Text, Card), a color picker with opacity, and a text mode for any CSS color or theme variable. Background, card (on) and the status background also offer **gradients** (linear or radial, with transparency, with a few presets). The value is stored as plain CSS (hex, `rgba()`, `var(--...)`, `linear-gradient(...)`), so YAML written by hand keeps working. Shadows use a size, an angle, an opacity slider and a color; the switch **evenly** puts the shadow around the whole card.

## Size and own name

In the group **Size** you can scale the embedded card, for example to show a large number in a small tile. Under **Name (optional)** (top of the editor) you can add an own name above the embedded card.

| Field | YAML | Meaning |
|---|---|---|
| **Scale (%)** | `wrapper_scale` | 30–800, default 100. |
| **Scaling** | `wrapper_scale_mode` | `layout` (default): the cell grows with the content and needs more rows. `fixed`: the cell keeps the size set in the layout tab; the visible text is enlarged in the middle of the area below the name, at most as far as it fits. The value is an upper limit; the field label shows the effective value. |
| **Aspect ratio** | `wrapper_aspect` | `auto`, `1 / 1`, `4 / 3`, `3 / 2`, `16 / 9`, `2 / 1`. |
| **Maximum width / Minimum height** | `wrapper_max_width`, `wrapper_min_height` | In px, 0 = off. |
| **Vertical alignment** | `wrapper_valign` | `top`, `center`, `bottom` (with a fixed height). |
| **Name** | `name`, `name_align`, `title_font_size`, `title_color`, `name_gap` | Own name above the card (alignment `left`/`center`/`right`, size in px, space below in px, default 8). The name is not scaled. |

The fields **Scaling** and **Vertical alignment** are no longer shown in the editor; the YAML keys `wrapper_scale_mode` and `wrapper_valign` still work.

To get different sizes for name and state, hide the name inside the embedded card and use the own name of the Style Card.

```yaml
type: custom:ha-style-card
card_style: morph-metal
name: Indoor temperature
name_align: center
title_font_size: 16
wrapper_scale: 400
wrapper_scale_mode: fixed
wrapped_card:
  type: tile
  entity: sensor.indoor_temperature
  name: " "
grid_options:
  columns: 12
  rows: 3
```

## Status colors

In the group **Status colors** (inside **Styling**) the frame can change with the state of an entity: background, border and shadow for **on**. The **off** state is simply the normal styling, so there are no extra "off" fields. The status comes from the field **Status entity**; if it is empty, the `entity` of the embedded card is used (a card without an entity has no status). "On" means every state except off, closed, idle, standby, paused, locked, away, unavailable and unknown. The status color takes precedence over the normal color. The shadow (on) is set like the normal shadows (groups **Outer shadow (on)** and **Inner shadow (on)**: evenly, size, angle, opacity, color); only the parts you set replace the normal shadow. A `card_shadow_on` (CSS text) written in YAML earlier still works.

```yaml
type: custom:ha-style-card
card_style: neon
status_entity: light.living_room    # optional
card_color_on: "#2a2410"
card_color_off: "#161a22"
border_color_on: "#ffb300"
on_shadow_size: 14
on_shadow_color: "#ffb300"
on_shadow_opacity: 50
wrapped_card:
  type: tile
  entity: light.living_room
```

## Extra information

Under **Extra information** you add further entities. They appear below the embedded card in the look of the chosen style. For every value you can set name, icon, alignment, colors and more. The field **Value** decides what is shown:

| Value | Meaning |
|---|---|
| **Current value** | The current state (default). |
| **Change in selected period** | Change of a counter (for example an energy or fuel meter) in the period. |
| **Average / Minimum / Maximum in selected period** | Statistic value of a measurement in the period. |

The period is the one selected with the **energy date selection** of the dashboard (optionally with `collection_key` for a different collection). Without a date selection the current day is used. The values come from the long-term statistics of Home Assistant; "…" is shown while loading and "—" if the entity has no statistics. Only for values without an attribute.

```yaml
detail_entities:
  - entity: sensor.energy_total
    value_mode: change      # current (default) | change | mean | min | max
```

## Open a popup automatically

Together with the [HA Popup Card](https://github.com/Schwippser/ha-popup-card) the Style Card can open a popup when an entity changes to a value, for example when a doorbell rings. Set it in the YAML of the card (there is no visual editor for it):

```yaml
type: custom:ha-style-card
wrapped_card:
  type: tile
  entity: binary_sensor.doorbell
popup_trigger:
  entity: binary_sensor.doorbell
  state: "on"
  section: Doorbell
  auto_close: 30
```

| Option | Meaning |
|---|---|
| `entity` | Entity to watch. |
| `attribute` | Optional: watch this attribute instead of the state. |
| `state` | Value that opens the popup; without it every change does. |
| `section` | Name of the section in the popup dashboard (required). |
| `card` | Optional: only this card of the section (number or name). |
| `popup_title` | Optional: own popup title. |
| `hide_title` | Optional: hide the title. |
| `dashboard` | Optional: popup dashboard (default: the one of the HA Popup Card). |
| `width` | Optional: popup width. |
| `auto_close` | Optional: close the popup after this many seconds. |

The popup opens only on a change, not when the page loads, and not in the card preview of the editor.

## Tips for other cards

The card cannot know every quirk of every custom card. These hints help in the usual cases:

- **Bubble Card:** Bubble draws its own background and border. Remove them with Bubble's own option `styles` in the embedded card (see `examples/style-card.yaml`). Use the YAML editor of the Style Card, and do not forget the line `type: custom:ha-style-card` at the top.
- **button-card:** It sizes the icon on its own. Set `size` for the icon (for example `40px`) in the embedded card if the card looks too big.
- **Mushroom:** The icon color applies only while the entity is active, as without the Style Card.
- **Style "Morph (glass)":** It draws a fine light line inside the frame as part of the design. On low cards (for example a single button) it can look like a double border. Choose another style there.

- **HA Media Player Card, HA Clock Cover Card:** Our own cards take over the style, colors and shadows of the frame. With the clock card the status values are shown as a pill below the clock.

## Notes

- The embedded card is a normal card: it is created with the Home Assistant card helpers and receives all updates.
- This card is built from the same code as the [HA Ultimate Card Package](https://github.com/Schwippser/ha-ultimate-card-package) and uses the same styles.

## License

[MIT](LICENSE)
