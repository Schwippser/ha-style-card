# HA Style Card

[![Home Assistant Marketplace](https://img.shields.io/badge/Home%20Assistant-Marketplace-blue.svg)](https://www.home-assistant.io/integrations/marketplace/) ![version](https://img.shields.io/github/v/release/Schwippser/ha-style-card?include_prereleases&label=version&color=blue) ![status](https://img.shields.io/badge/status-beta-yellow)

<a href="https://www.buymeacoffee.com/tomreim0s" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-blue.png" alt="Buy Me a Coffee" style="height: 60px !important;width: 217px !important;" ></a>

Setzt **jede Karte** deines Dashboards in einen gestalteten Rahmen: Neon, Glas, Neumorphismus, Flat, Metall oder Minimal. Die **HA Style Card** (`custom:ha-style-card`, mit visuellem Editor) umhüllt eine Home-Assistant-Karte oder eine Custom-Karte (Mushroom, Bubble Card, button-card, ApexCharts, ...) und gibt allen denselben Look. Hintergrund, Rahmen, Schatten und Abstand stellst du im Editor ein, und unter der Karte lassen sich Zusatzwerte anzeigen.

*[English version](README.md)*


## Installation

### MARKETPLACE (benutzerdefiniertes Repository)

[![Open your Home Assistant instance and open this repository in the Marketplace.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=Schwippser&repository=ha-style-card&category=plugin)

1. MARKETPLACE → ⋮ → **Benutzerdefinierte Repositories**
2. Repository: `https://github.com/Schwippser/ha-style-card`, Kategorie **Dashboard**
3. **HA Style Card** installieren. Vorabversionen bietet der Marketplace nur an, wenn für das Repository „Beta-Versionen anzeigen“ aktiviert ist.
4. Browser neu laden (ggf. Cache leeren).

### Manuell

1. `dist/ha-style-card.js` nach `/config/www/` kopieren
2. Einstellungen → Dashboards → ⋮ → **Ressourcen** → `/local/ha-style-card.js` als **JavaScript-Modul** hinzufügen

## 1. Die Karte hinzufügen

1. Ein Dashboard im Bearbeitungsmodus öffnen → **Karte hinzufügen** → **HA Style Card**.
2. Im visuellen Editor:

| Feld | Was tun |
|---|---|
| **Style** | Das Aussehen des Rahmens, siehe Liste unten. |
| **Kategorie** und **Typ der eingebetteten Karte** | Die Karte, die in den Rahmen kommt. Die Kategorie-Schaltflächen (*Alle*, *Standard*, *Energie*, *Custom*) verkürzen die Liste. Das Dropdown enthält alle eingebauten Karten und jede in deinem Home Assistant installierte Custom-Karte. Deine Favoriten aus der Kartenauswahl von Home Assistant stehen zuerst (mit ★). |
| **Karteneditor** | Wählst du eine Karte, öffnet sich ein Fenster mit dem normalen Editor dieser Karte, die eingebettete Karte konfigurierst du also wie gewohnt (auch Stack-Karten mit ihren Unterkarten). Ein Knopf im Fenster wechselt zwischen visuellem Editor und Code-Editor. **Speichern** übernimmt die Karte in die Style Card, **Abbrechen** verwirft die Änderungen. Mit dem Knopf **Gewählte Karte konfigurieren** unter dem Dropdown öffnest du das Fenster erneut. |
| **Styling** | Einklappbare Gruppen **Hintergrund**, **Namen (Farbe und Abstand)**, **Rahmen**, **Schatten außen** und **Schatten innen**, dazu [Statusfarben](#statusfarben). Farben wählst du mit dem [Farbfeld](#farbfeld). |
| **Schriftgröße Namen** und **Innenabstand oben/unten** | Nebeneinander oben: Schriftgröße des eigenen Namens und vertikaler Innenabstand der eingebetteten Karte (Standard 4 px). |
| **Größe** | Die Gruppe [**Größe**](#größe-und-eigener-name). |
| **Zusätzliche Informationen** | Weitere Werte unter der Karte, siehe [Zusätzliche Informationen](#zusätzliche-informationen). |

3. Speichern. Die eingebettete Karte behält alle Funktionen (Tap-Aktionen, Schieberegler, Diagramme). Ihr eigener Hintergrund wird durchsichtig gemacht, damit der Style des Rahmens durchscheint.

### Kopierte Karte einfügen

Kopiere eine beliebige Karte im Dashboard-Editor von Home Assistant (Kartenmenü → **Kopieren**). Im Editor der Style Card erscheint neben den Kategorie-Knöpfen der Knopf **Aus Zwischenablage einfügen (Kartentyp)**. Ein Klick setzt die kopierte Karte samt ihrer ganzen Konfiguration in den Rahmen. Der Knopf wird nur angezeigt, solange Home Assistant in diesem Browser-Tab eine kopierte Karte hält.

### Styles

| Style | Name im YAML (`card_style`) |
|---|---|
| Home-Assistant-Theme | `default` |
| Neon | `neon` |
| Neon (Flow) | `neon-flow` |
| Morph (Glas) | `morph-glass` |
| Morph (Neo-hell) | `morph-neo-light` |
| Morph (Neo-dunkel) | `morph-neo-dark` |
| Flat (dunkelblau/orange) | `flat-dark-blue-orange` |
| Morph (Metall) | `morph-metal` |
| Minimal | `minimal` |

### Styles und Presets

- Ein **Style** ist ein eingebautes Design (Liste oben). Er steckt im Code der Karte und ist für jede Karte gleich.
- Ein **Preset** ist ein Style plus deine eigenen Styling-Werte (Farben, Hintergrund, Rahmen, Schatten, Statusfarben, Schriftgrößen), unter einem Namen gespeichert. Presets erscheinen im Dropdown **Style** mit ★ und werden über den Knopf **Eigene Presets verwalten** verwaltet. Sie gehören zu deinem Home-Assistant-Benutzer und stehen in jeder Karte dieses Benutzers zur Verfügung; ein anderer Benutzer sieht sie nicht.
- Wechselst du den Style einer Karte, die eigene Styling-Werte hat, fragt ein Dialog: **Meine Werte behalten**, **Werte zurücksetzen**, **Als Preset sichern und zurücksetzen** oder **Abbrechen**. Ohne eigene Werte (oder wenn sie einem gespeicherten Preset entsprechen) wird der Style ohne Rückfrage gewechselt.

YAML der Karte:

```yaml
type: custom:ha-style-card
card_style: morph-metal
wrapper_padding: 4          # optional, px
wrapped_card:
  type: tile
  entity: light.wohnzimmer
```

Die Styling-Felder heißen `bg_color`, `border_color`, `border_width`, `border_style`, `shadow_size`, `shadow_angle`, `shadow_opacity`, `shadow_color`, `inset_size`, `inset_angle`, `inset_opacity` und `inset_color`. Weitere Beispiele stehen im Ordner `examples`.

### Glaseffekt

In der Gruppe **Hintergrund** (Styling) verwischt der Regler **Unschärfe hinter der Karte** den Bereich hinter der Karte (0-40 px, YAML `blur`). Bei der Style Card entfernt der Schalter **Hintergrund der eingebetteten Karte entfernen** (`wrapper_clear: true`) Hintergrund, Rahmen, Schatten und eigenen Blur der eingebetteten Karte, damit der Rahmen durchscheint. Typischer Glaslook: Verlauf von Weiß 15 % auf 5 % Deckkraft, Unschärfe 20-30 px, ein feiner heller Rand.

- Der Effekt braucht etwas Sichtbares hinter der Karte, zum Beispiel ein Hintergrundbild im Theme (`lovelace-background`). Auf einer einfarbigen Fläche ist der Blur nicht zu sehen.
- Der Schalter wirkt nur bei eingebetteten Karten, die ihre Fläche mit `ha-card` zeichnen.
- Themes mit eigenen `ha-card`-Regeln (zum Beispiel card_mod) können den Effekt überdecken.

### Farbfeld

Alle Farbfelder im Bereich Styling funktionieren gleich: Chips mit Theme-Farben (Primär, Akzent, Erfolg, Warnung, Fehler, Text, Karte), ein Farbwähler mit Deckkraft und ein Textmodus für beliebige CSS-Farben oder Theme-Variablen. Hintergrund, Karte (an) und der Status-Hintergrund bieten zusätzlich **Farbverläufe** (linear oder radial, mit Transparenz, mit einigen Vorlagen). Der Wert wird als normales CSS gespeichert (Hex, `rgba()`, `var(--...)`, `linear-gradient(...)`), von Hand geschriebenes YAML funktioniert also weiter. Schatten bestehen aus Größe, Winkel, Deckkraft-Regler und Farbe; der Schalter **gleichmäßig** legt den Schatten rundherum um die ganze Karte.

## Größe und eigener Name

In der Gruppe **Größe** kannst du die eingebettete Karte skalieren, zum Beispiel um eine große Zahl in einer kleinen Kachel zu zeigen. Unter **Name (optional)** (oben im Editor) fügst du einen eigenen Namen über der eingebetteten Karte hinzu.

| Feld | YAML | Bedeutung |
|---|---|---|
| **Skalierung (%)** | `wrapper_scale` | 30–800, Standard 100. |
| **Skalierung wirkt auf** | `wrapper_scale_mode` | `layout` (Standard): Die Zelle wächst mit dem Inhalt und braucht mehr Zeilen. `fixed`: Die Zelle behält die im Layout-Tab eingestellte Größe; der sichtbare Text wird mittig im Bereich unter dem Namen vergrößert, höchstens so weit, wie er hineinpasst. Der Wert ist eine Obergrenze; das Feldlabel zeigt den wirksamen Wert. |
| **Seitenverhältnis** | `wrapper_aspect` | `auto`, `1 / 1`, `4 / 3`, `3 / 2`, `16 / 9`, `2 / 1`. |
| **Maximale Breite / Mindesthöhe** | `wrapper_max_width`, `wrapper_min_height` | In px, 0 = aus. |
| **Vertikale Ausrichtung** | `wrapper_valign` | `top`, `center`, `bottom` (bei fester Höhe). |
| **Name** | `name`, `name_align`, `title_font_size`, `title_color`, `name_gap` | Eigener Name über der Karte (Ausrichtung `left`/`center`/`right`, Größe in px, Abstand darunter in px, Standard 8). Der Name wird nicht mitskaliert. |

Die Felder **Skalierung wirkt auf** und **Vertikale Ausrichtung** werden im Editor nicht mehr angezeigt; die YAML-Schlüssel `wrapper_scale_mode` und `wrapper_valign` funktionieren weiter.

Für unterschiedliche Größen von Name und Status blendest du den Namen in der eingebetteten Karte aus und nutzt den eigenen Namen der Style Card.

```yaml
type: custom:ha-style-card
card_style: morph-metal
name: Innentemperatur
name_align: center
title_font_size: 16
wrapper_scale: 400
wrapper_scale_mode: fixed
wrapped_card:
  type: tile
  entity: sensor.innentemperatur
  name: " "
grid_options:
  columns: 12
  rows: 3
```

## Statusfarben

In der Gruppe **Statusfarben** (innerhalb von **Styling**) kann sich der Rahmen mit dem Zustand einer Entität ändern: Hintergrund, Rahmen und Schatten für **an**. Der Zustand **aus** ist einfach das normale Styling, deshalb gibt es keine eigenen „aus“-Felder. Den Status liefert das Feld **Status-Entität**; ist es leer, wird die `entity` der eingebetteten Karte genommen (eine Karte ohne Entität hat keinen Status). „An“ gilt für jeden Zustand außer off, closed, idle, standby, paused, locked, away, unavailable und unknown. Die Statusfarbe hat Vorrang vor der normalen Farbe. Der Schatten (an) wird wie die normalen Schatten eingestellt (Gruppen **Schatten außen (an)** und **Schatten innen (an)**: gleichmäßig, Größe, Winkel, Deckkraft, Farbe); nur die Teile, die du einstellst, ersetzen den normalen Schatten. Ein früher im YAML geschriebenes `card_shadow_on` (CSS-Text) funktioniert weiter.

```yaml
type: custom:ha-style-card
card_style: neon
status_entity: light.wohnzimmer     # optional
card_color_on: "#2a2410"
card_color_off: "#161a22"
border_color_on: "#ffb300"
on_shadow_size: 14
on_shadow_color: "#ffb300"
on_shadow_opacity: 50
wrapped_card:
  type: tile
  entity: light.wohnzimmer
```

## Zusätzliche Informationen

Unter **Zusätzliche Informationen** fügst du weitere Entitäten hinzu. Sie erscheinen unter der eingebetteten Karte im Look des gewählten Styles. Für jeden Wert kannst du Name, Symbol, Ausrichtung, Farben und mehr einstellen. Das Feld **Wert** bestimmt, was angezeigt wird:

| Wert | Bedeutung |
|---|---|
| **Aktueller Wert** | Der aktuelle Zustand (Standard). |
| **Änderung im gewählten Zeitraum** | Änderung eines Zählers (zum Beispiel Energie- oder Brennstoffzähler) im Zeitraum. |
| **Mittelwert / Minimum / Maximum im gewählten Zeitraum** | Statistikwert einer Messgröße im Zeitraum. |

Der Zeitraum ist der, den du mit der **Energie-Datumsauswahl** des Dashboards einstellst (optional mit `collection_key` für eine andere Auswahl). Ohne Datumsauswahl gilt der aktuelle Tag. Die Werte kommen aus der Langzeitstatistik von Home Assistant; beim Laden steht „…“ da, und „—“, wenn die Entität keine Statistik hat. Nur für Werte ohne Attribut.

```yaml
detail_entities:
  - entity: sensor.energie_gesamt
    value_mode: change      # current (Standard) | change | mean | min | max
```

## Popup automatisch öffnen

Zusammen mit der [HA Popup Card](https://github.com/Schwippser/ha-popup-card) kann die Style Card ein Popup öffnen, wenn eine Entität auf einen Wert wechselt, zum Beispiel wenn es klingelt. Das stellst du im YAML der Karte ein (einen visuellen Editor dafür gibt es nicht):

```yaml
type: custom:ha-style-card
wrapped_card:
  type: tile
  entity: binary_sensor.tuerklingel
popup_trigger:
  entity: binary_sensor.tuerklingel
  state: "on"
  section: Türklingel
  auto_close: 30
```

| Option | Bedeutung |
|---|---|
| `entity` | Entität, die überwacht wird. |
| `attribute` | Optional: dieses Attribut statt des Status überwachen. |
| `state` | Wert, der das Popup öffnet; ohne Angabe löst jede Änderung aus. |
| `section` | Name des Abschnitts im Popup-Dashboard (erforderlich). |
| `card` | Optional: nur diese Karte des Abschnitts (Nummer oder Name). |
| `popup_title` | Optional: eigener Popup-Titel. |
| `hide_title` | Optional: Titel ausblenden. |
| `dashboard` | Optional: Popup-Dashboard (Standard: das der HA Popup Card). |
| `width` | Optional: Breite des Popups. |
| `auto_close` | Optional: Popup nach so vielen Sekunden schließen. |

Das Popup öffnet sich nur bei einer Änderung, nicht beim Laden der Seite und nicht in der Kartenvorschau des Editors.

## Tipps für andere Karten

Die Karte kann nicht jede Eigenheit jeder Custom-Karte kennen. Diese Hinweise helfen in den häufigen Fällen:

- **Bubble Card:** Bubble zeichnet einen eigenen Hintergrund und Rahmen. Entferne beides mit Bubbles eigener Option `styles` in der eingebetteten Karte (siehe `examples/style-card.yaml`). Nutze dafür den YAML-Editor der Style Card und vergiss die Zeile `type: custom:ha-style-card` ganz oben nicht.
- **button-card:** Sie bestimmt die Icon-Größe selbst. Setze in der eingebetteten Karte `size` für das Icon (zum Beispiel `40px`), wenn die Karte zu groß wirkt.
- **Mushroom:** Die Icon-Farbe gilt nur, solange die Entität aktiv ist, wie auch ohne Style Card.
- **Style „Morph (Glas)“:** Er zeichnet als Teil des Designs eine feine helle Linie innerhalb des Rahmens. Bei niedrigen Karten (zum Beispiel einem einzelnen Button) kann das wie ein Doppelrahmen wirken. Wähle dort einen anderen Style.

- **HA Media Player Card, HA Clock Cover Card:** Unsere eigenen Karten übernehmen Stil, Farben und Schatten des Rahmens. Bei der Uhr-Karte erscheinen die Statuswerte als Pille unter der Uhr.

## Hinweise

- Die eingebettete Karte ist eine normale Karte: Sie wird mit den Home-Assistant-Kartenhelfern erzeugt und erhält alle Aktualisierungen.
- Diese Karte wird aus demselben Code wie das [HA Ultimate Card Package](https://github.com/Schwippser/ha-ultimate-card-package) gebaut und nutzt dieselben Styles.

## Lizenz

[MIT](LICENSE)
