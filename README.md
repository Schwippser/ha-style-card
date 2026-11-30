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
| **Card editor** | Below the drop-down the normal editor of the chosen card appears, so you configure the embedded card as usual. A button switches between the visual editor and the code editor. |
| **Styling** | Background, border (color, width, style), outer shadow and inner shadow, plus [status colors](#status-colors). |
| **Card-specific settings** | **Vertical padding** of the embedded card (default 4 px) and the group [**Size**](#size-and-own-name). |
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

## Size and own name

In **Card-specific settings → Size** you can scale the embedded card, for example to show a large number in a small tile. Under **Name (optional)** (top of the editor) you can add an own name above the embedded card.

| Field | YAML | Meaning |
|---|---|---|
| **Scale (%)** | `wrapper_scale` | 30–800, default 100. |
| **Scaling** | `wrapper_scale_mode` | `layout` (default): the cell grows with the content and needs more rows. `fixed`: the cell keeps the size set in the layout tab; the visible text is enlarged in the middle of the area below the name, at most as far as it fits. The value is an upper limit; the field label shows the effective value. |
| **Aspect ratio** | `wrapper_aspect` | `auto`, `1 / 1`, `4 / 3`, `3 / 2`, `16 / 9`, `2 / 1`. |
| **Maximum width / Minimum height** | `wrapper_max_width`, `wrapper_min_height` | In px, 0 = off. |
| **Vertical alignment** | `wrapper_valign` | `top`, `center`, `bottom` (with a fixed height). |
| **Name** | `name`, `name_align`, `title_font_size`, `title_color`, `name_gap` | Own name above the card (alignment `left`/`center`/`right`, size in px, space below in px, default 8). The name is not scaled. |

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

In the group **Status colors** (inside **Styling**) the frame can change with the state of an entity: background, border and shadow for **on** and **off**. The status comes from the field **Status entity**; if it is empty, the `entity` of the embedded card is used (a card without an entity has no status). "On" means every state except off, closed, idle, standby, paused, locked, away, unavailable and unknown. The status color takes precedence over the normal color.

```yaml
type: custom:ha-style-card
card_style: neon
status_entity: light.living_room    # optional
card_color_on: "#2a2410"
card_color_off: "#161a22"
border_color_on: "#ffb300"
card_shadow_on: "0 0 14px #ffb30088"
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
