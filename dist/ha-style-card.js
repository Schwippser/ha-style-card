/* HA Style Card – Einzelkarte, erzeugt aus dem HA Ultimate Card Package (build_style_card.py). Nicht von Hand ändern. */
/* HA Ultimate Card Package – i18n core (English = source language, translation files in ./translations/<lang>.json) */
(() => {
  if (globalThis.__UCP_SC_I18N) return;
  const stackUrl = () => { try { return (new Error().stack || "").match(/https?:\/\/[^\s)]+?ha-style-card[^\s):]*\.js[^\s):]*/)?.[0] ?? ""; } catch { return ""; } };
  const scriptUrl = (() => { try { return document.currentScript?.src || stackUrl(); } catch { return ""; } })();
  const base = scriptUrl ? scriptUrl.replace(/[?#].*$/, "").replace(/[^/]*$/, "") : "/local/scripte/ha-style-card/";
  const query = (scriptUrl.match(/\?[^#]*/) || [""])[0];
  const state = { dict: null, requested: undefined, cache: {}, listeners: new Set(), seen: new WeakSet() };
  const normalize = (value) => String(value || "en").toLowerCase().replace("_", "-");
  const EMBED = {de: {"\"{name}\" will be deleted. Cards that already use it keep their values.": "„{name}“ wird gelöscht. Karten, die es schon verwenden, behalten ihre Werte.", "Accent color when heating (hex, RGB or theme variable)": "Akzentfarbe beim Heizen (Hex, RGB oder Theme-Variable)", "Active": "Aktiv", "Active clients": "Clients aktiv", "Add extra value": "Zusatzwert hinzufügen", "Additional entities (optional)": "Zusätzliche Entitäten (optional)", "Air humidity": "Luftfeuchte", "Alignment": "Ausrichtung", "Apply": "Anwenden", "Attribute (optional)": "Attribut (optional)", "Attribute instead of state": "Attribut anstelle des Zustands", "Average": "Durchschnitt", "Back": "Zurück", "Background (color or gradient)": "Hintergrund (Farbe oder Verlauf)", "Background (off)": "Hintergrund (aus)", "Background (on)": "Hintergrund (an)", "Bar": "Bar · Balken", "Bar thickness in px (optional)": "Balkendicke in px (optional)", "Border color": "Rahmenfarbe", "Border style": "Rahmenart", "Border width (px)": "Rahmenstärke (px)", "Bottom": "Unten", "Brightness": "Helligkeit", "Cancel": "Abbrechen", "Capacity": "Kapazität", "Card (off)": "Karte (aus)", "Card (on)": "Karte (an)", "Card type": "Kartentyp", "Card-specific settings": "Kartenspezifische Einstellungen", "Center": "Mitte", "Centered": "Mittig", "Charging": "Lädt", "Charging power": "Ladeleistung", "Climate": "Climate · Klima", "Clock": "Clock · Uhr", "Close": "Schließen", "Color": "Farbe", "Color ": "Farbe ", "Color picker colors (5 colors, e.g. #ff3b30, #ffb347, var(--primary-color), #4cd964, #4f9cff)": "Farben der Farbauswahl (5 Farben, z. B. #ff3b30, #ffb347, var(--primary-color), #4cd964, #4f9cff)", "Color temperature": "Farbtemperatur", "Compact": "Kompakt", "Control button size (px, default 44)": "Größe Bedienknöpfe (px, Standard 44)", "Current": "Aktuell", "Current ": "Aktuell ", "Custom presets": "Eigene Presets", "Cycles": "Zyklen", "Dashed": "Gestrichelt", "Date and time format (e.g. dd. MMMM or hh:mm)": "Datums- und Uhrzeitformat (z. B. dd. MMMM oder hh:mm)", "Date font size": "Schriftgröße Datum", "Delete": "Löschen", "Delete preset?": "Preset löschen?", "Discard": "Verwerfen", "Domains on blocklist": "Domains auf Blockliste", "Dotted": "Gepunktet", "Double": "Doppelt", "Drag to reorder": "Zum Sortieren ziehen", "E": "O", "ENE": "ONO", "ESE": "OSO", "Edit": "Bearbeiten", "Edit extra value": "Zusatzwert bearbeiten", "Effect": "Effekt", "Elapsed": "Verstrichen", "Energy": "Energie", "Energy Power Flow": "Energy Power Flow (Energiefluss)", "Energy Values": "Energy Values · Energiewerte", "Entities (one bar per entity)": "Entitäten (ein Balken pro Entität)", "Entities for the history": "Entitäten für den Verlauf", "Entity": "Entität", "Entity as data source": "Entität als Datenquelle", "Entity as data source (optional)": "Entität als Datenquelle (optional)", "Entity state": "Entitätszustand", "Extra information": "Zusatzinformationen", "Extra information font size": "Schriftgröße Zusatzinformationen", "Extra values (entities)": "Zusatzwerte (Entitäten)", "Fan": "Lüfter", "Flat (dark blue/orange)": "Flat (dunkelblau/orange)", "Font color (off)": "Schriftfarbe (aus)", "Font color (on)": "Schriftfarbe (an)", "Forecast font size (px)": "Schriftgröße Vorhersage (px)", "Forecast icon color (hex, RGB, color name or theme variable)": "Iconfarbe Vorhersage (Hex, RGB, Farbname oder Theme-Variable)", "Forecast icon size (px)": "Icongröße Vorhersage (px)", "Forwarded": "Weitergeleitet", "From cache": "Aus Cache", "Gauge": "Gauge · Rundanzeige", "Gauge width (px)": "Gaugebreite (px)", "Graph": "Graph · Verlauf", "Grid": "Raster", "Groove": "Rille", "Hide extra information": "Zusatzinformation ausblenden", "Hide icon": "Icon ausblenden", "Hide name": "Name ausblenden", "Hide names": "Namen ausblenden", "Home": "Haus", "Home Assistant theme": "Home-Assistant-Theme", "Humidity": "Feuchte", "Icon (optional, e.g. mdi:lightbulb)": "Symbol (optional, z. B. mdi:lightbulb)", "Icon color": "Farbe Icon", "Icon size (px)": "Icongröße (px)", "Inner shadow (angle)": "Schatten innen (Winkel)", "Inner shadow (color)": "Schatten innen (Farbe)", "Inner shadow (opacity)": "Schatten innen (Deckkraft)", "Inner shadow (size)": "Schatten innen (Größe)", "Last cycle": "Letzter Zyklus", "Last cycle cost": "Kosten letzter Zyklus", "Last cycle energy": "Energie letzter Zyklus", "Layout": "Darstellung", "Left": "Links", "Light": "Light · Licht", "Line": "Linie", "Line width (px)": "Linienstärke (px)", "List": "Liste", "Maintenance": "Wartung", "Manage custom presets": "Eigene Presets verwalten", "Marquee": "Laufschrift", "Marquee for long names": "Laufschrift bei langen Namen", "Maximum value": "Maximalwert", "Mediaplayer": "Mediaplayer · Medienplayer", "Minimal": "Minimal", "Minimum value": "Minimalwert", "Mode": "Modus", "Morph (glass)": "Morph (Glas)", "Morph (metal)": "Morph (Metall)", "Morph (neo dark)": "Morph (Neo-dunkel)", "Morph (neo light)": "Morph (Neo-hell)", "Music": "Musik", "My preset": "Mein Preset", "NE": "NO", "NNE": "NNO", "Name": "Name", "Name color": "Farbe Name", "Name font size (px)": "Schriftgröße Namen (px)", "Neon (Flow)": "Neon (Flow)", "No border": "Kein Rahmen", "No presets saved yet.": "Noch keine Presets gespeichert.", "Number of LED segments": "Anzahl LED-Segmente", "Off": "Aus", "Order (drag the handle)": "Reihenfolge (am Griff ziehen)", "Outer shadow (angle)": "Schatten außen (Winkel)", "Outer shadow (color)": "Schatten außen (Farbe)", "Outer shadow (opacity)": "Schatten außen (Deckkraft)", "Outer shadow (size)": "Schatten außen (Größe)", "Override background (optional, CSS color or gradient)": "Hintergrund überschreiben (optional, CSS-Farbe oder Verlauf)", "Panel": "Panel", "Play": "Abspielen", "Popup": "Popup", "Power": "Leistung", "Pressure": "Druck", "Profile": "Profil", "Projected energy": "Projizierte Energie", "Recommendations": "Empfehlungen", "Remaining": "Restzeit", "Remaining ": "Restzeit ", "Remaining runtime": "Restlaufzeit", "Remaining time": "Restzeit", "Remove": "Entfernen", "Rename": "Umbenennen", "Rename preset": "Preset umbenennen", "Ridge": "Kante", "Right": "Rechts", "SE": "SO", "SSE": "SSO", "Save": "Speichern", "Save current styling …": "Aktuelles Styling speichern …", "Save preset": "Preset speichern", "Save preset?": "Preset speichern?", "Saves this card's styling as a new preset.": "Speichert das Styling dieser Karte als neues Preset.", "Shadow (off)": "Schatten (aus)", "Shadow (off) – CSS or theme variable": "Schatten (aus) – CSS oder Theme-Variable", "Shadow (on)": "Schatten (an)", "Shadow (on) – CSS or theme variable": "Schatten (an) – CSS oder Theme-Variable", "Show": "Anzeigen", "Show border": "Rahmen anzeigen", "Size": "Größe", "Solid": "Durchgezogen", "Source": "Quelle", "State": "State · Zustand", "State color": "Farbe State", "Status colors": "Status-Farben", "Status font size (px)": "Schriftgröße Status (px)", "Stored for your HA user, available in every card. A preset contains colors, background, border, shadow, status colors, font and icon sizes and the style.": "Gespeichert für deinen HA-Benutzer, in jeder Karte verfügbar. Ein Preset enthält Farben, Hintergrund, Rahmen, Schatten, Status-Farben, Schrift- und Icongrößen und den Style.", "Switch": "Switch · Schalter", "The styling values of this card will be reset so the selected style takes full effect. Save as a custom preset first?": "Die Styling-Werte dieser Karte werden zurückgesetzt, damit der gewählte Style wieder rein wirkt. Vorher als eigenes Preset speichern?", "Icon (optional)": "Icon (optional)", "Name (optional)": "Name (optional)", "Time font size": "Schriftgröße Uhrzeit", "Title": "Titel", "Title (optional)": "Titel (optional)", "Top": "Oben", "Total clients": "Clients gesamt", "Total duration": "Gesamtdauer", "Total energy": "Energie gesamt", "UV index": "UV-Index", "Unique domains": "Eindeutige Domains", "Unit": "Einheit", "Vertical": "Vertikal", "Volume": "Lautstärke", "Weather Warning": "Wetter-Warnung", "from": "ab", "pp": "%-Pkt.", "BirdNET": "BirdNET", "Date and time": "Datum & Zeit", "Last": "Zuletzt", "Style wrapper (other cards)": "Style-Hülle (andere Karten)", "No wrapped card configured.": "Keine Karte eingebettet.", "Card could not be created:": "Karte konnte nicht erstellt werden:", "Vertical padding of the wrapped card (px, default 4)": "Vertikaler Innenabstand der eingebetteten Karte (px, Standard 4)", "Dial": "Rad", "Period": "Zeitraum", "Updates": "Updates", "Only these entities (optional, replaces the selection above)": "Nur diese Entitäten (optional, ersetzt die Auswahl oben)", "Show updates from": "Updates anzeigen von", "Marketplace": "Marketplace", "Supervisor": "Supervisor", "Home Assistant Supervisor (apps)": "Home Assistant Supervisor (Apps)", "Exclude update entities": "Update-Entitäten ausschließen", "Show versions": "Versionen anzeigen", "Also show up-to-date entries": "Auch aktuelle Einträge anzeigen", "Supervisor color (optional)": "Farbe Supervisor (optional)", "Marketplace color (optional)": "Farbe Marketplace (optional)", "Sum": "Summe", "Change": "Änderung", "Minimum": "Minimum", "Maximum": "Maximum", "Hour": "Stunde", "Value": "Wert", "Current value": "Aktueller Wert", "Change in selected period": "Änderung im gewählten Zeitraum", "Average in selected period": "Mittelwert im gewählten Zeitraum", "Minimum in selected period": "Minimum im gewählten Zeitraum", "Maximum in selected period": "Maximum im gewählten Zeitraum", "Status entity (default: entity of the wrapped card)": "Status-Entität (Standard: Entität der eingebetteten Karte)", "Border (on)": "Rahmen (an)", "Border (off)": "Rahmen (aus)", "Font size of the extra information (px)": "Schriftgröße der Zusatzinformationen (px)", "Chip color (optional, e.g. #00e5ff)": "Farbe der Chips (optional, z. B. #00e5ff)", "Wrapped card type": "Typ der eingebetteten Karte", "custom": "Custom", "Show code editor": "Code-Editor anzeigen", "Show visual editor": "Visuellen Editor anzeigen", "All": "Alle", "Standard": "Standard", "Custom": "Custom", "effective": "wirksam", "Scaling": "Skalierung wirkt auf", "Enlarge the cell": "Zelle mitvergrößern", "Keep the cell size": "Zellengröße beibehalten (Inhalt mittig vergrößern)", "Name alignment": "Ausrichtung des Namens", "Space below the name (px, default 8)": "Abstand unter dem Namen (px, Standard 8)", "Scale (%, default 100)": "Skalierung (%, Standard 100)", "Aspect ratio": "Seitenverhältnis", "Maximum width (px, 0 = unlimited)": "Maximale Breite (px, 0 = unbegrenzt)", "Minimum height (px, 0 = automatic)": "Mindesthöhe (px, 0 = automatisch)", "Vertical alignment (with fixed height)": "Vertikale Ausrichtung (bei fester Höhe)", "Auto": "Auto", "Paste from clipboard": "Aus Zwischenablage einfügen"}};
  const loadFile = (code) => state.cache[code] ??= EMBED[code] ? Promise.resolve(EMBED[code]) : fetch(`${base}translations/${code}.json${query}`, { cache: "no-cache" })
    .then((response) => response.ok ? response.json() : null).catch(() => null);
  async function load(lang) {
    for (const code of [...new Set([lang, lang.split("-")[0]])]) {
      if (code === "en") return null;
      const dict = await loadFile(code);
      if (dict && typeof dict === "object") return dict;
    }
    return null;
  }
  const t = (text) => {
    const dict = state.dict;
    return dict && typeof text === "string" && Object.hasOwn(dict, text) ? dict[text] : text;
  };
  const ATTRS = ["aria-label", "title", "placeholder", "aria-valuetext", "alt"];
  function translateDom(root) {
    const dict = state.dict;
    if (!dict || !root) return;
    const walker = document.createTreeWalker(root, 1 | 4);
    for (let node = walker.currentNode; node; node = walker.nextNode()) {
      if (node.nodeType === 3) {
        if (state.seen.has(node)) continue;
        const raw = node.nodeValue, text = raw.trim();
        if (text && Object.hasOwn(dict, text)) { state.seen.add(node); node.nodeValue = raw.replace(text, dict[text]); }
      } else if (node.nodeType === 1 && node.localName !== "style" && node.localName !== "script") {
        for (const name of ATTRS) {
          const value = node.getAttribute(name);
          if (value && Object.hasOwn(dict, value)) node.setAttribute(name, dict[value]);
        }
      }
    }
  }
  function walkSchema(value) {
    if (Array.isArray(value)) return value.map(walkSchema);
    if (!value || typeof value !== "object") return value;
    const out = {};
    for (const [key, item] of Object.entries(value)) {
      out[key] = (key === "title" || key === "label" || key === "description" || key === "helper") && typeof item === "string" ? t(item)
        : item && typeof item === "object" ? walkSchema(item) : item;
    }
    return out;
  }
  const refreshAll = () => {
    for (const ref of [...state.listeners]) {
      const el = ref.deref();
      if (!el) { state.listeners.delete(ref); continue; }
      try {
        if (!el.isConnected) continue;
        if ("_markup" in el) el._markup = null;
        (el._i18nRefresh ?? el._render)?.call(el);
        translateDom(el.shadowRoot ?? el);
      } catch { /* ignore */ }
    }
  };
  function setLang(raw) {
    const lang = normalize(raw);
    if (lang === state.requested) return;
    state.requested = lang;
    load(lang).then((dict) => {
      if (state.requested !== lang) return;
      const changed = (dict ?? null) !== state.dict;
      state.dict = dict;
      if (changed) refreshAll();
    });
  }
  const attached = new WeakSet();
  function attach(el) {
    if (attached.has(el)) return;
    attached.add(el);
    state.listeners.add(new WeakRef(el));
    const root = el.shadowRoot ?? el;
    new MutationObserver((records) => {
      if (!state.dict) return;
      for (const record of records) {
        if (record.type === "characterData") { const node = record.target; if (!state.seen.has(node)) { const text = node.nodeValue.trim(); if (text && Object.hasOwn(state.dict, text)) { state.seen.add(node); node.nodeValue = node.nodeValue.replace(text, state.dict[text]); } } }
        else for (const node of record.addedNodes) { if (node.nodeType === 1) translateDom(node); else if (node.nodeType === 3 && node.parentNode) translateDom(node.parentNode); }
      }
    }).observe(root, { childList: true, characterData: true, subtree: true });
    translateDom(root);
  }
  globalThis.__UCP_SC_I18N = { t, setLang, attach, schema: (schema) => state.dict ? walkSchema(schema) : schema, translateDom, base,
    label: (fn) => (...args) => t(fn(...args)) };
})();

/* Energy Values Card v1.0.0 bundled for HA Ultimate Card Package */

(() => {
const ucpT = (text) => globalThis.__UCP_SC_I18N.t(text);
const ucpTrSchema = (schema) => globalThis.__UCP_SC_I18N.schema(schema);
const ucpAttach = (el) => globalThis.__UCP_SC_I18N.attach(el);
const ucpSetLang = (hass) => globalThis.__UCP_SC_I18N.setLang(hass?.locale?.language || hass?.language);
/*
 * Neon Bar Card for Home Assistant
 *
 * Eine Lovelace-Card mit glühenden Balken:
 *   type: custom:neon-bar-card
 *   layout: horizontal | vertical      (Auswahlfeld im Editor)
 *   marquee: true                      (Laufschrift für zu lange Namen)
 *   show_knob: false                   (runden Knopf ausblenden)
 *   zero_center: true                  (Nullpunkt-Modus: negative und positive Werte, min < 0 < max;
 *                                       Schwellen gelten dann als Betrag, Farbe nach Abstand zur Null)
 *   follow_theme: true                 (Standard: Design aus dem HA-Theme)
 *
 * Mit follow_theme (Standard) übernimmt die Card Hintergrund, Rahmen, Radius,
 * Schatten, Schriftart, Schriftgrößen und Farben aus dem in Home Assistant
 * gewählten Theme (auch beim Wechsel zwischen hell und dunkel).
 * Mit follow_theme: false bleibt das dunkle Neon-Design erhalten.
 *
 * Aus Kompatibilitätsgründen bleiben custom:neon-hbar-card (horizontal) und
 * custom:neon-vbar-card (vertikal) als Kurzformen erhalten.
 * Keine Abhängigkeiten, kein Build-Schritt: reines JavaScript mit Shadow DOM.
 */

/* Farben des Neon-Designs (follow_theme: false) */

/* Rückfallwerte, falls das Theme eine Farbe nicht definiert (HA-Standardtheme) */

/** Farbstufen aus normal / warning / critical (Werte + Hex-Farben). */

/* Kurzformen für bestehende Konfigurationen */

/* ---------- Visueller Editor ---------- */

const NB_LABELS = {
  title: "Title (optional)",
  layout: "Layout",
  entities: "Entities (one bar per entity)",
  min: "Minimum value",
  max: "Maximum value",

  bar_size: "Bar thickness in px (optional)",

  marquee: "Marquee for long names",
  
  background: "Override background (optional, CSS color or gradient)",

};

window.customCards = window.customCards || [];

/* ---------- HA Ultimate Card Package ---------- */

const UCP_TAG = "ha-style-card";
const UCP_WRAP_OWN = ["ha-weather-forecast-card", "ha-active-entities-card", "ha-washer-status-card", "ha-clock-cover-card", "ha-media-player-card", "ha-energy-values-card"];
const UCP_WRAP_BUILTIN = ["alarm-panel","area","button","calendar","clock","conditional","entities","entity","entity-filter","gauge","glance","grid","heading","history-graph","horizontal-stack","humidifier","iframe","light","logbook","map","markdown","media-control","picture","picture-elements","picture-entity","picture-glance","plant-status","sensor","shopping-list","statistic","statistics-graph","thermostat","tile","todo-list","vertical-stack","weather-forecast","energy-date-selection","energy-usage-graph","energy-solar-graph","energy-gas-graph","energy-water-graph","energy-distribution","energy-sources-table","energy-devices-graph","energy-devices-detail-graph","energy-grid-neutrality-gauge","energy-solar-consumed-gauge","energy-carbon-consumed-gauge","energy-self-sufficiency-gauge"];
const UCP_TYPE = "custom:" + UCP_TAG;
const UCP_EDITOR = UCP_TAG + "-editor";

const UCP_NUMERIC = ["sensor", "number", "input_number"];
const ucpText = (name) => ({ name, selector: { text: {} } });
const ucpBool = (name) => ({ name, selector: { boolean: {} } });
const ucpNumber = (name, limits = {}) => ({
  name, selector: { number: { mode: "box", step: "any", ...limits } },
});
const ucpSelect = (name, options) => ({
  name, selector: { select: { mode: "dropdown",
    options: Object.entries(options).map(([value, label]) => ({ value, label })),
  } },
});
// ids: vom Editor aus den HA-Zuständen berechnete Liste der für den Kartentyp sinnvollen Entitäten (hat Vorrang vor der Domain-Liste)
const ucpEntity = (domains, multiple = false, ids) => ({
  name: multiple ? "entities" : "entity",
  required: true,
  selector: { entity: { multiple, ...(ids?.length ? { include_entities: ids } : domains ? { domain: domains } : {}) } },
});
const ucpDomain = (id) => id.split(".")[0];
const ucpNumeric = (id, state) => UCP_NUMERIC.slice(1).includes(ucpDomain(id)) || ucpNum(state.state) != null ||
  (["unavailable", "unknown"].includes(state.state) && !!(state.attributes.unit_of_measurement || state.attributes.state_class));
// Welche Entitäten eine Karte als Hauptentität sinnvoll bedienen kann (ergänzt die Domain-Auswahl um Zustand und Attribute)
const UCP_ENTITY_FILTERS = {
  "dwd-warnings": (id, state) => ucpDomain(id) === "sensor" && (state.attributes.warning_count !== undefined ||
    /(current_warning_level|aktuelle_warnstufe)$/i.test(id)),
  washdata: (id, state) => ucpDomain(id) === "sensor" && (Array.isArray(state.attributes.options) && state.attributes.options.includes("finished") ||
    state.attributes.sub_state !== undefined || /(zustand|_state)$/i.test(id)),
  battery: (id, state) => UCP_NUMERIC.includes(ucpDomain(id)) && ucpNumeric(id, state) &&
    (state.attributes.device_class === "battery" || state.attributes.unit_of_measurement === "%"),
  gauge: (id, state) => UCP_NUMERIC.includes(ucpDomain(id)) && ucpNumeric(id, state),
  graph: (id, state) => ucpNumeric(id, state),
  slider: (id, state) => {
    const domain = ucpDomain(id);
    const a = state.attributes;
    if (domain === "cover" || domain === "media_player") return !!(Number(a.supported_features) & 4);
    if (domain === "light") return !Array.isArray(a.supported_color_modes) || a.supported_color_modes.some((mode) => !["onoff", "unknown"].includes(mode));
    return domain === "number" || domain === "input_number";
  },
};

// Abspielmodi für play_media (enqueue); Music Assistant unterstützt alle vier

// Feature-Flags von MediaPlayerEntityFeature

// Cover bevorzugt über die HA-eigene Adresse (entity_picture_local): gleiche Herkunft, kein CORS, auch wenn die Original-Adresse
// (z. B. der Music-Assistant-Imageproxy auf Port 8095) im Browser nicht erreichbar ist

// Energy Power Flow: Editor-Felder (Entitäten und Listen)

// Aktive Entitäten: Gruppen (Zugehörigkeit, "aktiv"-Bedingung, Farbe, Schalten per Tipp)

// Quellen der Update-Karte: Schlüssel = Integration (Plattform der Entität in der Entitätsregistrierung)
const UCP_UPDATE_SOURCES = { marketplace: "Marketplace", hassio: "Home Assistant Supervisor (apps)" };
const UCP_CARDS = {

  updates: {
    label: "Updates",
    defaults: { up_show_versions: true, up_sources: ["marketplace"] },
    schema: () => [{ name: "up_sources", selector: { select: { multiple: true, mode: "dropdown", options: Object.entries(UCP_UPDATE_SOURCES).map(([value, label]) => ({ value, label })) } } },
      { name: "entities", selector: { entity: { multiple: true, domain: "update" } } },
      { name: "up_exclude", selector: { entity: { multiple: true, domain: "update" } } },
      ucpGrid(ucpBool("up_show_versions"), ucpBool("up_show_all")), ucpGrid(ucpText("up_color_supervisor"), ucpText("up_color_marketplace"))],
  },

  wrapper: {
    label: "Style wrapper (other cards)",
    defaults: { wrapper_padding: 4, wrapped_card: { type: "energy-date-selection" } },
    schema: () => [ucpNumber("wrapper_padding", { min: 0, max: 32, step: 1 }),
      ucpGroup("Size", [ucpGrid(ucpNumber("wrapper_scale", { min: 30, max: 800, step: 5, unit_of_measurement: "%" }), ucpSelect("wrapper_aspect", { auto: "Auto", "1 / 1": "1:1", "4 / 3": "4:3", "3 / 2": "3:2", "16 / 9": "16:9", "2 / 1": "2:1" })),
        ucpGrid(ucpNumber("wrapper_max_width", { min: 0, max: 2000, step: 10, unit_of_measurement: "px" }), ucpNumber("wrapper_min_height", { min: 0, max: 1500, step: 10, unit_of_measurement: "px" })),
        ucpSelect("wrapper_scale_mode", { layout: "Enlarge the cell", fixed: "Keep the cell size" }), ucpSelect("wrapper_valign", { top: "Top", center: "Centered", bottom: "Bottom" })])], // das YAML-Feld der eingebetteten Karte steht außerhalb des Formulars (UltimateCardEditor._renderWrapEditor)
  },
  
};

const UCP_ALIGN = { left: "Left", center: "Centered", right: "Right" };
// Style-Presets der Karten; weitere Styles hier eintragen (Schlüssel = Wert von card_style, am Host als data-card-style gesetzt)
// Ohne Preset ("default") reagieren die Karten ausschließlich auf das aktive Home-Assistant-Theme; Preset-CSS steht in UCP_PRESETS.
// Öffentliche Namen (YAML) = Bezeichnung im Karteneditor in Kleinschreibung, mit Bindestrichen und ohne Klammern; intern bleiben die alten Schlüssel, die alten Namen werden weiter gelesen
const UCP_STYLE_PUBLIC = { neon_flow: "neon-flow", glassmorphism: "morph-glass", neumorphism: "morph-neo-light", neumorphism_dark: "morph-neo-dark", flat: "flat-dark-blue-orange", skeuomorph: "morph-metal" };
const UCP_TYPE_PUBLIC = {      wrapper: "style-wrapper" };
const ucpReverse = (map) => Object.fromEntries(Object.entries(map).map(([key, value]) => [value, key]));
const UCP_STYLE_INTERNAL = ucpReverse(UCP_STYLE_PUBLIC), UCP_TYPE_INTERNAL = ucpReverse(UCP_TYPE_PUBLIC);
const ucpStyleId = (style) => UCP_STYLE_INTERNAL[style] ?? style;
const ucpStyleOut = (style) => UCP_STYLE_PUBLIC[style] ?? style;
const ucpTypeId = (type) => UCP_TYPE_INTERNAL[type] ?? type;
const ucpTypeOut = (type) => UCP_TYPE_PUBLIC[type] ?? type;
const UCP_STYLES = { default: "Home Assistant theme", neon: "Neon", [ucpStyleOut("neon_flow")]: "Neon (Flow)", [ucpStyleOut("glassmorphism")]: "Morph (glass)",
  [ucpStyleOut("neumorphism")]: "Morph (neo light)", [ucpStyleOut("neumorphism_dark")]: "Morph (neo dark)", [ucpStyleOut("flat")]: "Flat (dark blue/orange)",
  [ucpStyleOut("skeuomorph")]: "Morph (metal)", minimal: "Minimal" };
// Kartentypen, die das horizontale Layout (Name links, Inhalt rechts) unterstützen
// Tap-Actions: Karte, Icon, Name, State (Standard: toggle bei Light und Switch, sonst keine)
// Nach oben scrollen: alle scrollbaren Elemente oberhalb der Karte (auch über Shadow-DOM-Grenzen) sowie das Fenster
// Popup-Fuß: nur zeigen, was gebraucht wird. Datumsauswahl nur, wenn eine Karte im Popup der Energie-Datumsauswahl folgt; "Nach oben" nur, wenn das Popup scrollt.

// Fuß-Konfiguration auf das Nötige kürzen (Stacks/Layouts mit "cards" werden durchsucht); null = nichts übrig

// Bereich "Actions": Tap-, Double-Tap- und Hold-Actions (je Karte, Icon, Name, State)

// Gemeinsame Optionen im Bereich "Styling" (für alle Kartentypen)
// px-Felder im Styling-Bereich: reine Zahleneingabe (Textfeld) statt Zahlenfeld mit Mini-Pfeilen
const UCP_PX_FIELDS = new Set(["title_font_size", "state_font_size", "title_icon_size", "clock_time_font_size", "clock_date_font_size",
  "clock_detail_font_size", "forecast_font_size", "forecast_icon_size"]);
// Karten ohne Zustandswert (Status): Schriftgröße/Farbe/„Status ausblenden“ wären wirkungslos

const ucpStylingBase = (type) => [...((([]))),
  ...(([])),
  ucpGrid(ucpText("bg_color"), ucpText("border_color")),
  ucpGrid(ucpText("border_width"), ucpSelect("border_style", UCP_BORDER_STYLES)),
  ucpGrid(ucpText("shadow_size"), ucpText("shadow_angle")),
  ucpGrid(ucpText("shadow_opacity"), ucpText("shadow_color")),
  ucpGrid(ucpText("inset_size"), ucpText("inset_angle")),
  ucpGrid(ucpText("inset_opacity"), ucpText("inset_color"))];
const ucpAlign = (value, fallback = "left") => Object.hasOwn(UCP_ALIGN, value) ? value : fallback;
const ucpGrid = (...schema) => ({ name: "", type: "grid", schema });
const ucpIconField = (name) => ({ name, selector: { icon: {} } });
const ucpGroup = (title, schema) => ({ name: "", type: "expandable", title, schema });

// Kopfzeilen des Editors (für alle Kartentypen gleich): Name | Icon, Name ausblenden | Icon ausblenden, Status ausblenden | Laufschrift
const ucpHeadFields = (type) => [ucpGrid(ucpText("name"), ucpSelect("name_align", UCP_ALIGN)), ucpGrid(ucpText("title_font_size"), ucpText("title_color")), ucpNumber("name_gap", { min: 0, max: 100, step: 1 })];
// Optionen, die im aufklappbaren Bereich "Styling" (Farben, Größen, Schriftgrößen) landen
const UCP_STYLING_NAMES = new Set(["state_font_size", "clock_time_font_size", "clock_date_font_size", "clock_detail_font_size",
  "forecast_font_size", "forecast_icon_size", "forecast_icon_color", "heating_color", "light_colors", "gauge_width", "line_width",
  "led_segments", "background", "bar_size", "mp_button_size"]);
function ucpSplitStyling(fields) {
  const styling = [], rest = [];
  for (const field of fields) {
    if (field.type === "grid") {
      const [s, r] = ucpSplitStyling(field.schema);
      if (s.length) styling.push(ucpGrid(...s));
      if (r.length) rest.push(ucpGrid(...r));
    } else if ((field.type === "expandable" && /^Farben/.test(field.title)) || UCP_STYLING_NAMES.has(field.name)) styling.push(UCP_PX_FIELDS.has(field.name) ? ucpText(field.name) : field);
    else rest.push(field);
  }
  return [styling, rest];
}
const UCP_DETAIL_LABELS = {
  battery: ["Charging power", "Remaining runtime", "Capacity"], climate: ["Mode", "Air humidity", "Fan", "Profile"],
  light: ["Brightness", "Color temperature", "Effect"], mediaplayer: ["Source", "Volume", "Status"],
  slider: ["Status"],
  pihole: ["Domains on blocklist", "Unique domains", "Active clients", "Total clients", "From cache", "Forwarded", "Updates"],
  washdata: ["Power", "Remaining time", "Total duration", "Elapsed", "Phase", "Cycles", "Total energy", "Projected energy", "Last cycle", "Last cycle energy", "Last cycle cost", "Maintenance", "Recommendations"],
  "weather-forecast": ["Humidity", "Wind", "UV index", "Pressure"],
};
const ucpDetailName = (index) => "detail_builtin_" + index;
// Sortiert [token, eintrag]-Paare nach der gespeicherten Reihenfolge (detail_order); nicht gelistete Einträge folgen in Standardreihenfolge
const ucpSortDetails = (entries, order) => {
  const list = Array.isArray(order) ? order : [];
  const rank = (token) => { const at = list.indexOf(token); return at < 0 ? list.length : at; };
  return entries.map((entry, index) => [entry, index]).sort(([a, i], [b, j]) => rank(a[0]) - rank(b[0]) || i - j).map(([entry]) => entry);
};
function ucpDetailDate(value, timeZone) {
  if (typeof value !== "string") return null;
  const text = value.trim();
  const date = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](.*))?$/.exec(text);
  const time = /^(\d{1,2}):([0-5]\d)(?::([0-5]\d)(?:\.\d+)?)?(Z|[+-]\d{2}:?\d{2})?$/i.exec(date ? date[4] ?? "" : text);
  if ((!date && !time) || (date?.[4] != null && !time) || (time && Number(time[1]) > 23)) return null;
  const [, yyyy, mm, dd] = date ?? [];
  if (date) {
    const calendar = new Date(yyyy + "-" + mm + "-" + dd + "T00:00:00Z");
    if (!Number.isFinite(+calendar) || calendar.toISOString().slice(0, 10) !== text.slice(0, 10)) return null;
  }
  const parts = { year: yyyy, month: mm, day: dd, hour: time?.[1].padStart(2, "0"), minute: time?.[2], second: time?.[3] ?? "00" };
  if (date && time?.[4]) {
    const instant = new Date(text.replace(" ", "T"));
    if (!Number.isFinite(+instant)) return null;
    if (timeZone) {
      const formatter = new Intl.DateTimeFormat("de-DE", {timeZone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"});
      for (const {type, value} of formatter.formatToParts(instant)) {
        if (Object.hasOwn(parts, type)) parts[type] = value;
      }
    }
  }
  return {kind: date && time ? "datetime" : date ? "date" : "time", ...parts};
}

// Winkel (0–360°) → Himmelsrichtung; Texte (z. B. "NW") bleiben unverändert
const UCP_COMPASS = ["N","NNE","NE","ENE","E","ESE","SE","SSE","S","SSW","SW","WSW","W","WNW","NW","NNW"];
function ucpCompass(value) {
  if (value == null || value === "" || typeof value === "boolean" || typeof value === "object") return null;
  const deg = Number(value);
  if (!Number.isFinite(deg)) return null;
  return ucpT(UCP_COMPASS[Math.round((((deg % 360) + 360) % 360) / 22.5) % 16]);
}
// Einheit eines Attributs (alle Entitätsklassen): 1) "<attribut>_unit"  2) Einheit laut Attributname/Muster
// (Systemeinheiten aus hass.config.unit_system)  3) Min/Max/Step-Attribute erben die Einheit der Entität
const UCP_ATTR_UNIT_KEYS = { apparent_temperature: "temperature_unit", dew_point: "temperature_unit", templow: "temperature_unit",
  wind_gust_speed: "wind_speed_unit" };
const UCP_ATTR_FIXED = { humidity: "%", current_humidity: "%", target_humidity: "%", min_humidity: "%", max_humidity: "%", cloud_coverage: "%",
  battery_level: "%", battery: "%", precipitation_probability: "%", brightness_pct: "%", volume_level: "%", percentage: "%", position: "%",
  current_position: "%", tilt_position: "%", current_tilt_position: "%", color_temp_kelvin: "K", min_color_temp_kelvin: "K", max_color_temp_kelvin: "K",
  rssi: "dBm", signal_strength: "dBm", voltage: "V", current: "A", power: "W", energy: "kWh", frequency: "Hz", illuminance: "lx", uv_index: "",
  wind_bearing: "°", elevation: "°", azimuth: "°", latitude: "°", longitude: "°", gps_accuracy: "m", ozone: "µg/m³" };
const UCP_ATTR_PATTERNS = [
  [/(^|_)temperature(_|$)|^(temp|current_temp|target_temp\w*|min_temp|max_temp|temp_step|target_temperature_step)$/, "temperature"],
  [/(^|_)(wind_)?speed(_|$)/, "wind_speed"], [/(^|_)pressure(_|$)/, "pressure"], [/(^|_)(distance|altitude|visibility)(_|$)/, "length"],
  [/(_|^)(percent|percentage|pct)$/, "%"], [/_kwh$/, "kWh"], [/_wh$/, "Wh"], [/_(w|watt|watts)$/, "W"], [/_(v|volt|volts)$/, "V"],
  [/_(a|amp|amps)$/, "A"], [/_(seconds?|secs?)$/, "s"], [/_minutes?$/, "min"], [/_hours?$/, "h"], [/_days?$/, "d"], [/_(dbm)$/, "dBm"] ];
function ucpAttrUnit(hass, state, attribute, raw) {
  if (raw == null || raw === "" || typeof raw === "object" || typeof raw === "boolean" || !Number.isFinite(Number(raw))) return "";
  if (/(^|_)(bearing|direction)$/.test(String(attribute).toLowerCase()) && /wind|bearing/.test(String(attribute).toLowerCase())) return "";
  const attrs = state?.attributes || {};
  const u = hass?.config?.unit_system || {};
  const str = (v) => (typeof v === "string" ? v.trim() : "");
  const own = str(attrs[attribute + "_unit"]) || str(attrs[UCP_ATTR_UNIT_KEYS[attribute]]);
  if (own) return own;
  const key = String(attribute).toLowerCase();
  if (Object.hasOwn(UCP_ATTR_FIXED, key)) return UCP_ATTR_FIXED[key];
  if (/^(min|max|step|min_value|max_value|mean|median|last_period|last_changed_value)$/.test(key)) return str(attrs.unit_of_measurement);
  for (const [re, kind] of UCP_ATTR_PATTERNS) {
    if (!re.test(key)) continue;
    if (kind === "temperature") return str(attrs.temperature_unit) || str(u.temperature);
    if (kind === "wind_speed") return str(attrs.wind_speed_unit) || str(u.wind_speed);
    if (kind === "pressure") return str(attrs.pressure_unit) || str(u.pressure);
    if (kind === "length") return str(attrs.visibility_unit) || str(u.length);
    return kind;
  }
  return "";
}
function ucpFormatDetailDate(value, format, timeZone, language = "de") {
  if (typeof format !== "string" || !format.trim()) return undefined;
  const date = ucpDetailDate(value, timeZone);
  if (!date) return undefined;
  if (format === "dd.mm") format = "dd.mm.";
  const {kind, year, month, day, hour, minute, second} = date;
  const fields = {yyyy: year, yy: year?.slice(-2), dd: day, MM: month, hh: hour, min: minute, ss: kind === "date" ? undefined : second};
  let clock = kind === "time";
  let substituted = false;
  let missing = false;
  const formatted = format.replace(/\[[^\]]*\]|MMMM|mmmm|yyyy|yy|dd|MM|hh|min|mm|ss/g, (token) => {
    if (token.startsWith("[")) return token.slice(1, -1);
    if (token === "MMMM" || token === "mmmm") {
      clock = false;
      substituted = true;
      if (!month) {
        missing = true;
        return "";
      }
      const calendarDate = new Date(Date.UTC(2000, Number(month) - 1, 1));
      return new Intl.DateTimeFormat(language, {month: "long", timeZone: "UTC"}).format(calendarDate);
    }
    if (token === "hh" || token === "min" || token === "ss") clock = true;
    if (token === "dd" || token === "MM" || token === "yyyy" || token === "yy") clock = false;
    const part = token === "mm" ? (clock ? minute : month) : fields[token];
    substituted = true;
    missing ||= part == null;
    return part ?? "";
  });
  return substituted && !missing ? formatted : undefined;
}
const UCP_DETAIL_FIELDS = {
  name: ["Name", ucpText], align: ["Alignment", (name) => ucpSelect(name, UCP_ALIGN)],
  icon: ["Icon (optional)", ucpIconField], hide_name: ["Hide names", ucpBool], hide_icon: ["Hide icon", ucpBool],
  color_on: ["Font color (on)", ucpText], color_off: ["Font color (off)", ucpText],
  bg_on: ["Background (on)", ucpText], bg_off: ["Background (off)", ucpText],
  shadow_on: ["Shadow (on)", ucpText], shadow_off: ["Shadow (off)", ucpText],
};
const ucpDetailKey = (kind, index) => "ucp_detail_" + kind + "_" + index + "_";

// Temporarily expose only the verified statistics functions.

// Farbwert für alle Farbfelder: gültige CSS-Farbe, var(--…) oder Theme-Variable auch ohne var() ("primary-color", "--primary-color"); sonst ""
function ucpColorValue(value) {
  const text = String(value ?? "").trim();
  if (!text) return "";
  if (/^var\(\s*--[\w-]+\s*(,[^;{}]*)?\)$/.test(text)) return text;
  if (globalThis.CSS?.supports?.("color", text)) return text;
  const name = text.match(/^(?:--)?([a-z][\w-]*)$/i);
  return name ? "var(--" + name[1] + ")" : "";
}
// Löst eine (ggf. Theme-)Farbe in [r, g, b] auf, z. B. für Home-Assistant-Dienste

// Gewählte Statistikfunktionen (graph_functions); alte Konfigurationen mit einzelner graph_function bleiben gültig

// Standard-Details, die ohne eigene Einstellung ausgeblendet sind (Wert steht schon an anderer Stelle der Karte)
// Farbauswahl der Light-Karte: fünf Farben (Konfiguration light_colors, Hex kommagetrennt); Lampen ohne Farbe nutzen fünf Farbtemperaturen

const UCP_DEFAULT_HIDDEN = { slider: [0], mediaplayer: [1], light: [0], washdata: [2, 3, 7, 9, 10, 12], pihole: [0, 1, 3] };

const UCP_LABELS = {

  al_color: "Chip color (optional, e.g. #00e5ff)",    up_sources: "Show updates from", up_exclude: "Exclude update entities", up_show_versions: "Show versions", up_show_all: "Also show up-to-date entries", up_color_supervisor: "Supervisor color (optional)", up_color_marketplace: "Marketplace color (optional)",         

   wrapper_padding: "Vertical padding of the wrapped card (px, default 4)", name_align: "Name alignment", name_gap: "Space below the name (px, default 8)", wrapper_scale: "Scale (%, default 100)", wrapper_scale_mode: "Scaling", wrapper_aspect: "Aspect ratio", wrapper_max_width: "Maximum width (px, 0 = unlimited)", wrapper_min_height: "Minimum height (px, 0 = automatic)", wrapper_valign: "Vertical alignment (with fixed height)",    
  name: "Name (optional)", 

      title_font_size: "Name font size (px)", title_color: "Name color", title_icon_color: "Icon color", card_shadow_on: "Shadow (on) – CSS or theme variable", card_shadow_off: "Shadow (off) – CSS or theme variable", card_color_on: "Card (on)", card_color_off: "Card (off)", status_entity: "Status entity (default: entity of the wrapped card)", border_color_on: "Border (on)", border_color_off: "Border (off)",  
      bg_color: "Background (color or gradient)", border_color: "Border color", border_width: "Border width (px)", border_style: "Border style",
  shadow_size: "Outer shadow (size)", shadow_angle: "Outer shadow (angle)", shadow_opacity: "Outer shadow (opacity)", shadow_color: "Outer shadow (color)",
  inset_size: "Inner shadow (size)", inset_angle: "Inner shadow (angle)", inset_opacity: "Inner shadow (opacity)", inset_color: "Inner shadow (color)", state_color: "State color", title_icon_size: "Icon size (px)",    card_style: "Style",
   border: "Show border",   
     
       state_font_size: "Status font size (px)",
  forecast_font_size: "Forecast font size (px)", forecast_icon_size: "Forecast icon size (px)", forecast_icon_color: "Forecast icon color (hex, RGB, color name or theme variable)", led_segments: "Number of LED segments",
   
  heating_color: "Accent color when heating (hex, RGB or theme variable)",
  line_width: "Line width (px)", 

  light_colors: "Color picker colors (5 colors, e.g. #ff3b30, #ffb347, var(--primary-color), #4cd964, #4f9cff)",

  mp_button_size: "Control button size (px, default 44)", gauge_width: "Gauge width (px)", 

  ...NB_LABELS,  card_type: "Card type", entity: "Entity", icon: "Icon (optional, e.g. mdi:lightbulb)",

   clock_style: "Layout", clock_size: "Size",
  clock_time_font_size: "Time font size", clock_date_font_size: "Date font size",
  clock_detail_font_size: "Extra information font size", detail_font_size: "Font size of the extra information (px)",    

     state_attribute: "Attribute instead of state", state_date_format: "Date and time format (e.g. dd. MMMM or hh:mm)",

};

const ucpIsClock = (type) => (false);
const ucpType = () => "wrapper";
const ucpId = (entity) => typeof entity === "string" ? entity : entity?.entity;

function ucpConfig(config) {
  const { title, ...settings } = config;
  const card_type = ucpType(ucpTypeId(config.card_type));
  if (settings.card_style != null) settings.card_style = ucpStyleId(settings.card_style);
  const name = config.name ?? title;
  const name_marquee = config.name_marquee ?? ((!!config.marquee));
  const horizontal = config.card_layout === "horizontal" && false;
  const toggleTap = ({});
  return { detail_align: horizontal ? "left" : "center", led_segments: 24, ...toggleTap,
    ...(({})),
    ...UCP_CARDS[card_type].defaults, ...settings, title_align: settings.title_align ?? (horizontal ? "left" : "center"), // Das große Icon in der Mitte gibt es nicht mehr (Schalten über den Status-Text)
    hide_main_icon: true, name, name_marquee, type: UCP_TYPE, card_type };
}

function ucpLeanConfig(c) {
  const base = ucpConfig({ card_type: c.card_type }), out = {};
  for (const [k, v] of Object.entries(c)) {
    if (k === "card_type" || v === undefined || v === null) continue;
    if (k === "detail_builtin_settings" && false) continue;
    if (k !== "type" && JSON.stringify(v) === JSON.stringify(base[k])) continue;
    out[k] = v;
  }
  return out;
}

class UltimateCardEditor extends HTMLElement {

  set hass(hass) {
    ucpSetLang(hass); ucpAttach(this);
    const first = !this._hass;
    this._hass = hass;
    if (first) this._loadPresets();
    if (first && this._config) this._render();
    if (this._form) this._form.hass = this._form2.hass = hass;
    if (this._energyEditor) this._energyEditor.hass = hass;
    if (this._wrapSel) this._wrapSel.hass = hass;
  }

  setConfig(config) {
    ucpAttach(this);
    this._drafts ??= new Map();
    this._config = ucpConfig(config);
    this._render();
  }

  _entityIds(c) {
    const test = (UCP_ENTITY_FILTERS[c.card_type]);
    const states = this._hass?.states;
    if (!test || !states) return undefined;
    const keep = new Set([].concat(c.entity ?? c.entities ?? []).filter((id) => typeof id === "string"));
    const ids = Object.keys(states).filter((id) => keep.has(id) || test(id, states[id]));
    return ids.length ? ids : undefined;
  }

  _render() {
    this._renderForm();
    this._renderWrapEditor();
    this._renderPresetPanel();
  }

  // Wrapper: YAML-Feld der eingebetteten Karte. Es steht bewusst außerhalb des Formulars: Der Text im Fenster wird nur dann von außen gesetzt,
  // wenn sich die Konfiguration anders als durch das Tippen selbst geändert hat. Sonst würden halbfertige Eingaben (z. B. "name:") beim Zurückschreiben
  // gefiltert oder umformatiert und Zeilen verschwinden. Ungültiges YAML ändert nichts, die letzte gültige Karte bleibt aktiv.
  _renderWrapEditor() {
    const readClip = () => {
      try {
        const ok = (o) => o && typeof o === "object" && !Array.isArray(o) && typeof o.type === "string" && o.type ? o : null;
        for (const st of [window.sessionStorage, window.localStorage]) {
          const raw = st.getItem("dashboardCardClipboard");
          if (raw) { const o = ok(JSON.parse(raw)); if (o) return o; }
          for (let n = 0; n < st.length; n++) {
            const key = st.key(n);
            if (!key || key === "dashboardCardClipboard" || !/clipboard/i.test(key)) continue;
            try { const o = ok(JSON.parse(st.getItem(key))); if (o) return o; } catch { /* kein JSON */ }
          }
        }
      } catch { /* Speicher nicht lesbar */ }
      return null;
    };
    const c = this._config;
    if (!this._wrapBox) {
      const box = document.createElement("div");
      box.style.cssText = "display:block;width:100%;max-width:100%;min-width:0;box-sizing:border-box;margin-top:16px";
      // Kategorie-Auswahl (Alle / Standard / Energie / Custom)
      const bar = document.createElement("div");
      bar.style.cssText = "display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px";
      bar.addEventListener("click", (event) => {
        if (event.target.closest?.("button[data-act='paste']")) {
          const clip = readClip();
          if (!clip) return;
          this._wrapEcho = undefined; this._wrapPushed = undefined; this._wrapEdKind = null;
          this._config = ucpConfig({ ...this._config, wrapped_card: JSON.parse(JSON.stringify(clip)) });
          this._emitConfig();
          this._renderWrapEditor();
          return;
        }
        const button = event.target.closest?.("button[data-cat]");
        if (!button) return;
        this._wrapCat = button.dataset.cat;
        this._renderWrapEditor();
      });
      const sel = document.createElement("ha-selector");
      sel.style.cssText = "display:block;width:100%;min-width:0;margin-bottom:12px";
      sel.addEventListener("focusin", () => this._wrapLoadFavs());
      sel.addEventListener("value-changed", async (event) => {
        event.stopPropagation();
        const type = event.detail?.value;
        if (!type || typeof type !== "string" || type === this._config.wrapped_card?.type) return;
        const stub = await this._wrapStub(type);
        this._wrapEcho = undefined; this._wrapPushed = undefined; this._wrapEdKind = null;
        this._config = ucpConfig({ ...this._config, wrapped_card: stub });
        this._emitConfig();
        this._renderWrapEditor();
      });
      const holder = document.createElement("div");
      holder.style.cssText = "display:block;width:100%;min-width:0";
      const modeBtn = document.createElement("button");
      modeBtn.type = "button";
      modeBtn.style.cssText = "display:none;cursor:pointer;font:inherit;font-size:13px;margin:8px 0 0;padding:6px 12px;border-radius:16px;border:1px solid var(--divider-color,#555);background:transparent;color:var(--primary-color)";
      modeBtn.addEventListener("click", () => { const ed = this._wrapEd; if (ed?.toggleMode) ed.toggleMode(); else if (ed) ed.GUImode = !ed.GUImode; });
      box.append(bar, sel, holder, modeBtn);
      this._wrapBox = box; this._wrapBar = bar; this._wrapSel = sel; this._wrapHolder = holder; this._wrapModeBtn = modeBtn;
      this._wrapPushed = undefined; this._wrapEcho = undefined; this._wrapEd = null; this._wrapEdKind = null; this._wrapCat = "all";
    }
    if (this._form && this._wrapBox.previousElementSibling !== this._form) this._form.after(this._wrapBox);
    if (!this._wrapFavsAsked && this._hass) { this._wrapFavsAsked = true; this._wrapLoadFavs(); }
    const cats = [["all", ucpT("All")], ["core", ucpT("Standard")], ["energy", ucpT("Energy")], ["custom", ucpT("Custom")]];
    const clip = readClip();
    const barKey = JSON.stringify([this._wrapCat, cats, clip?.type ?? null]);
    if (barKey !== this._wrapBarKey) {
      this._wrapBarKey = barKey;
      this._wrapBar.innerHTML = cats.map(([id, label]) => '<button type="button" data-cat="' + id + '" style="cursor:pointer;font:inherit;font-size:13px;padding:5px 12px;border-radius:16px;border:1px solid var(--divider-color,#555);'
        + (id === this._wrapCat ? "background:var(--primary-color);color:var(--text-primary-color,#fff);border-color:var(--primary-color)" : "background:transparent;color:var(--primary-text-color)") + '">' + ucpEscape(label) + "</button>").join("")
        + (clip ? '<button type="button" data-act="paste" style="cursor:pointer;font:inherit;font-size:13px;padding:5px 12px;border-radius:16px;border:1px dashed var(--primary-color);background:transparent;color:var(--primary-color)">' + ucpEscape(ucpT("Paste from clipboard") + " (" + clip.type + ")") + "</button>" : "");
    }
    const sel = this._wrapSel;
    sel.hass = this._hass;
    sel.label = ucpT("Wrapped card type");
    const options = this._wrapTypeOptions();
    const optionsKey = JSON.stringify(options);
    if (optionsKey !== this._wrapOptionsKey) {
      this._wrapOptionsKey = optionsKey;
      sel.selector = { select: { options, mode: "dropdown", custom_value: true, sort: false } };
    }
    const type = c.wrapped_card?.type ?? "";
    if (sel.value !== type) sel.value = type;
    const hasVisual = !!customElements.get("hui-card-element-editor");
    const kind = hasVisual ? "visual" : "yaml";
    if (this._wrapEdKind !== kind) {
      this._wrapHolder.replaceChildren();
      this._wrapEdKind = kind; this._wrapPushed = undefined; this._wrapEcho = undefined;
      const ed = document.createElement(hasVisual ? "hui-card-element-editor" : "ha-selector");
      ed.style.cssText = "display:block;width:100%;min-width:0";
      if (!hasVisual) ed.selector = { object: {} };
      ed.addEventListener(hasVisual ? "config-changed" : "value-changed", (event) => {
        event.stopPropagation();
        const value = hasVisual ? event.detail?.config : event.detail?.value;
        if (!value || typeof value !== "object" || Array.isArray(value)) return;
        const json = JSON.stringify(value);
        if (json === this._wrapEcho) return;
        this._wrapEcho = json; this._wrapPushed = json;
        this._config = ucpConfig({ ...this._config, wrapped_card: value });
        this._emitConfig();
        sel.value = value.type ?? "";
      });
      if (hasVisual) {
        ed.addEventListener("GUImode-changed", (event) => {
          event.stopPropagation();
          const btn = this._wrapModeBtn;
          if (!btn) return;
          const { guiMode, guiModeAvailable } = event.detail ?? {};
          btn.style.display = "inline-block";
          btn.textContent = ucpT(guiMode ? "Show code editor" : "Show visual editor");
          btn.disabled = !guiMode && guiModeAvailable === false;
          btn.style.opacity = btn.disabled ? ".5" : "1";
        });
      } else if (this._wrapModeBtn) this._wrapModeBtn.style.display = "none";
      this._wrapHolder.append(ed);
      this._wrapEd = ed;
    }
    const ed = this._wrapEd;
    ed.hass = this._hass;
    if (this._lovelace) ed.lovelace = this._lovelace;
    if (!hasVisual) ed.label = ucpT(UCP_LABELS.wrapped_card);
    const json = JSON.stringify(c.wrapped_card ?? null);
    if (json !== this._wrapPushed && json !== this._wrapEcho) {
      this._wrapPushed = json;
      ed.value = c.wrapped_card;
    }
  }

  set lovelace(value) {
    this._lovelace = value;
    if (this._wrapEd && value) this._wrapEd.lovelace = value;
  }

  get lovelace() { return this._lovelace; }

  // Favoriten aus der Kartenauswahl von Home Assistant (Stern dort setzen); stehen in den Benutzerdaten unter core / dashboard_favorite_card_types
  async _wrapLoadFavs() {
    if (!this._hass?.callWS) return;
    try {
      const result = await this._hass.callWS({ type: "frontend/get_user_data", key: "core" });
      const list = result?.value?.dashboard_favorite_card_types;
      const next = Array.isArray(list) ? list.filter((item) => typeof item === "string") : [];
      if (JSON.stringify(next) !== JSON.stringify(this._wrapFavs ?? [])) { this._wrapFavs = next; this._renderWrapEditor(); }
    } catch { /* keine Favoriten verfügbar */ }
  }

  // Alle auswählbaren Karten: Home-Assistant-Standardkarten, Energiekarten und die Custom Cards, die sich bei Home Assistant angemeldet haben (window.customCards)
  _wrapTypeOptions() {
    const localize = (key) => { try { return this._hass?.localize?.(key) || ""; } catch { return ""; } };
    const pretty = (type) => type.replace(/^energy-/, "energy ").replace(/-/g, " ").replace(/^./, (ch) => ch.toUpperCase());
    const builtinLabel = (type) => {
      const base = "ui.panel.lovelace.editor.card.";
      const tail = type.startsWith("energy-") ? type.slice(7).replace(/-/g, "_") : "";
      return localize(base + type + ".name") || (tail && (localize(base + "energy." + tail + ".name") || localize(base + "energy." + tail.replace(/_card$/, "") + ".name"))) || pretty(type);
    };
    const byLabel = (a, b) => a.label.localeCompare(b.label, this._hass?.locale?.language || undefined);
    const all = UCP_WRAP_BUILTIN.map((type) => ({ value: type, label: builtinLabel(type), cat: type.startsWith("energy-") ? "energy" : "core" }));
    const seen = new Set();
    for (const card of window.customCards ?? []) {
      if (!card?.type || card.type === UCP_TAG || seen.has(card.type)) continue;
      seen.add(card.type);
      all.push({ value: "custom:" + card.type, label: (card.name || card.type), cat: "custom" });
    }
    const current = this._config?.wrapped_card?.type;
    if (current && !all.some((option) => option.value === current)) all.push({ value: current, label: current, cat: current.startsWith("custom:") ? "custom" : "core" });
    const cat = this._wrapCat || "all";
    const favs = new Set(this._wrapFavs ?? []);
    const shown = all.filter((option) => cat === "all" || option.cat === cat);
    const star = shown.filter((option) => favs.has(option.value)).map((option) => ({ value: option.value, label: "★ " + option.label })).sort(byLabel);
    const rest = shown.filter((option) => !favs.has(option.value)).sort((a, b) => (a.cat === b.cat ? 0 : a.cat === "custom" ? 1 : b.cat === "custom" ? -1 : 0) || byLabel(a, b))
      .map((option) => ({ value: option.value, label: option.cat === "custom" && cat === "all" ? option.label + " (" + ucpT("custom") + ")" : option.label }));
    return [...star, ...rest];
  }

  // Startkonfiguration der gewählten Karte (getStubConfig der Karte, damit z. B. eine Entität vorbelegt ist)
  async _wrapStub(type) {
    const hass = this._hass;
    let stub = { type };
    try {
      const entities = Object.keys(hass?.states ?? {});
      let cls;
      if (type.startsWith("custom:")) cls = customElements.get(type.slice(7));
      else {
        // Viele Standardkarten werden erst beim ersten Gebrauch nachgeladen: Element anlegen (löst das Laden aus) und auf die Registrierung der Klasse warten
        const tag = "hui-" + type + "-card";
        if (!customElements.get(tag)) {
          try { (await window.loadCardHelpers?.())?.createCardElement({ type }); } catch { /* Klasse wird trotzdem geladen */ }
          await Promise.race([customElements.whenDefined(tag), new Promise((resolve) => setTimeout(resolve, 6000))]);
        }
        cls = customElements.get(tag);
      }
      const made = cls?.getStubConfig ? await cls.getStubConfig(hass, entities, entities) : null;
      if (made && typeof made === "object") stub = { ...made, type };
      // Rückfall für Karten, die ohne Entitäten ungültig sind
      if (!made && ["statistics-graph", "history-graph", "logbook", "glance", "entities"].includes(type)) {
        const states = hass?.states ?? {};
        const ids = entities.filter((id) => id.startsWith("sensor.") && (type !== "statistics-graph" || "state_class" in (states[id]?.attributes ?? {})) && !isNaN(Number(states[id]?.state)));
        if (ids.length) stub = { type, entities: [ids[0]] };
      }
    } catch { /* Stub bleibt { type } */ }
    return stub;
  }

  _styleField() {
    const custom = Object.fromEntries((this._presets ?? []).map((preset) => ["preset:" + preset.id, "★ " + preset.name]));
    return ucpSelect("card_style", { ...UCP_STYLES, ...custom });
  }

  async _loadPresets() {
    let list = [];
    try {
      const result = await this._hass.callWS({ type: "frontend/get_user_data", key: UCP_PRESET_STORE });
      list = result?.value?.presets;
    } catch {
      try { list = JSON.parse(localStorage.getItem(UCP_PRESET_STORE) || "[]"); } catch { list = []; }
    }
    this._presets = (Array.isArray(list) ? list : []).filter((p) => p && typeof p.id === "string" && typeof p.name === "string" && p.values && typeof p.values === "object");
    if (this._config) this._render();
  }

  async _savePresets(list) {
    this._presets = list;
    try {
      await this._hass.callWS({ type: "frontend/set_user_data", key: UCP_PRESET_STORE, value: { presets: list } });
    } catch {
      try { localStorage.setItem(UCP_PRESET_STORE, JSON.stringify(list)); } catch { /* ignorieren */ }
    }
    this._render();
  }

  _presetKey(c, style) { return JSON.stringify([style || "default", ucpPick(c, UCP_RESET_KEYS)]); }
  _hasStyling(c) { return Object.keys(ucpPick(c, UCP_RESET_KEYS)).length > 0; }
  _matchesPreset(c) {
    const key = this._presetKey(c, c.card_style);
    return (this._presets ?? []).some((preset) => this._presetKey(preset.values, preset.style) === key);
  }

  async _saveCurrentAs(name, c) {
    const preset = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name, style: c.card_style || "default", values: ucpPick(c, UCP_PRESET_KEYS) };
    await this._savePresets([...(this._presets ?? []), preset]);
  }

  // Style-Wechsel (vordefinierter Style oder eigenes Preset): Styling-Werte zurücksetzen, vorher ggf. als Preset sichern
  async _styleChange(old, target) {
    const apply = () => {
      const next = { ...old };
      for (const key of UCP_RESET_KEYS) delete next[key];
      let style = target;
      if (target.startsWith("preset:")) {
        const preset = (this._presets ?? []).find((p) => "preset:" + p.id === target);
        if (preset) { Object.assign(next, preset.values); style = preset.style || "default"; } else style = old.card_style || "default";
      }
      if (style && style !== "default") next.card_style = style; else delete next.card_style;
      this._config = ucpConfig(next);
      this._emitConfig();
      this._render();
    };
    if (!this._hasStyling(old) || this._matchesPreset(old)) { apply(); return; }
    const answer = await ucpDialog({
      title: "Save preset?", input: "My preset",
      text: "The styling values of this card will be reset so the selected style takes full effect. Save as a custom preset first?",
      buttons: [{ id: "save", label: "Save", primary: true }, { id: "discard", label: "Discard" }, { id: "cancel", label: "Cancel" }],
    });
    if (!answer || answer.button === "cancel") { this._render(); return; }
    if (answer.button === "save") await this._saveCurrentAs(answer.value || "My preset", old);
    apply();
  }

  // Button im Editor, der den Preset-Manager (Popup) öffnet
  _renderPresetPanel() {
    if (!this._presetButton) {
      const b = document.createElement("button");
      b.type = "button";
      b.style.cssText = "margin:12px 0;padding:8px 14px;border-radius:8px;border:1px solid var(--divider-color,#888);background:transparent;color:var(--primary-text-color,inherit);cursor:pointer;font-size:14px";
      b.addEventListener("click", () => this._openPresetManager());
      this._presetButton = b;
    }
    this._presetButton.textContent = ucpT("Manage custom presets") + (this._presets?.length ? " (" + this._presets.length + ")" : "") + " …";
    this.append(this._presetButton);
    this._refreshManager?.();
  }

  _openPresetManager() {
    if (this._manager) return;
    const el = (tag, css, content) => { const node = document.createElement(tag); node.style.cssText = css; if (content != null) node.textContent = ucpT(content); return node; };
    const btnCss = "padding:6px 12px;border-radius:6px;border:1px solid var(--divider-color,#888);background:transparent;color:inherit;cursor:pointer;font-size:13px";
    const overlay = el("dialog", "padding:0;border:0;border-radius:12px;background:transparent;max-width:none;max-height:none;overflow:visible");
    const box = el("div", "background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);padding:20px;border-radius:12px;width:min(480px,92vw);max-height:80vh;overflow:auto;box-sizing:border-box;font-family:var(--paper-font-body1_-_font-family,inherit);box-shadow:0 8px 32px rgba(0,0,0,.4)");
    const close = () => { this._manager = null; this._refreshManager = null; try { overlay.close(); } catch { /* ignorieren */ } overlay.remove(); };
    const mkBtn = (label, handler, primary) => {
      const b = el("button", btnCss + (primary ? ";background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff);border-color:transparent" : ""), label);
      b.type = "button"; b.addEventListener("click", handler); return b;
    };
    const draw = () => {
      box.replaceChildren(el("h3", "margin:0 0 4px;font-size:18px;font-weight:500", "Custom presets"),
        el("p", "margin:0 0 12px;font-size:13px;opacity:.75", "Stored for your HA user, available in every card. A preset contains colors, background, border, shadow, status colors, font and icon sizes and the style."));
      if (!this._presets?.length) box.append(el("p", "margin:12px 0;font-size:14px", "No presets saved yet."));
      for (const preset of this._presets ?? []) {
        const row = el("div", "display:flex;align-items:center;gap:6px;margin:8px 0;flex-wrap:wrap");
        row.append(el("span", "flex:1 1 140px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap", "★ " + preset.name),
          mkBtn("Apply", async () => { await this._styleChange(this._config, "preset:" + preset.id); }),
          mkBtn("Rename", async () => {
            const answer = await ucpDialog({ title: "Rename preset", input: preset.name, buttons: [{ id: "ok", label: "OK", primary: true }, { id: "cancel", label: "Cancel" }] });
            if (answer?.button === "ok" && answer.value) await this._savePresets(this._presets.map((p) => p.id === preset.id ? { ...p, name: answer.value } : p));
          }),
          mkBtn("Delete", async () => {
            const answer = await ucpDialog({ title: "Delete preset?", text: ucpT("\"{name}\" will be deleted. Cards that already use it keep their values.").replace("{name}", preset.name),
              buttons: [{ id: "ok", label: "Delete", primary: true }, { id: "cancel", label: "Cancel" }] });
            if (answer?.button === "ok") await this._savePresets(this._presets.filter((p) => p.id !== preset.id));
          }));
        box.append(row);
      }
      const foot = el("div", "display:flex;gap:8px;justify-content:space-between;margin-top:16px;flex-wrap:wrap");
      foot.append(mkBtn("Save current styling …", async () => {
        const answer = await ucpDialog({ title: "Save preset", input: "My preset", text: "Saves this card's styling as a new preset.",
          buttons: [{ id: "ok", label: "Save", primary: true }, { id: "cancel", label: "Cancel" }] });
        if (answer?.button === "ok") await this._saveCurrentAs(answer.value || "My preset", this._config);
      }), mkBtn("Close", close, true));
      box.append(foot);
    };
    this._manager = overlay;
    this._refreshManager = draw;
    overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });
    overlay.addEventListener("cancel", (event) => { event.preventDefault(); close(); });
    draw();
    overlay.append(box);
    document.body.append(overlay);
    if (overlay.showModal) overlay.showModal(); else overlay.setAttribute("open", "");
  }

  _renderForm() {
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (field) => ucpT(((field) => {
        const detail = /^ucp_detail_(?:entity|builtin)_\d+_(.+)$/.exec(field.name);
        if (detail) return ({ hide: "Hide extra information", source: "Entity as data source (optional)" })[detail[1]] ?? UCP_DETAIL_FIELDS[detail[1]]?.[0];
        const barName = /^ucp_bar_(?:name|color)_(\d+)$/.exec(field.name);
        if (barName) { const id = ucpId(this._config.entities?.[Number(barName[1])]); return this._hass?.states?.[id]?.attributes?.friendly_name ?? id ?? field.name; }
        if (field.name === "marquee" && false) return "Marquee";
        {}
        if (field.name === "entities" && false) return "Entities for the history";
        if (field.name === "entities" && false) return "Additional entities (optional)";
        if (field.name === "entities" && this._config.card_type === "updates") return "Only these entities (optional, replaces the selection above)";
        if (field.name === "wrapper_scale") {
          const info = globalThis.__ucpEff?.get(JSON.stringify([this._config.wrapped_card, this._config.name, this._config.wrapper_scale_mode, this._config.title_font_size, this._config.name_gap]));
          if (info && info.eff < info.req) return ucpT(UCP_LABELS.wrapper_scale) + " – " + ucpT("effective") + ": " + info.eff + " %";
        }
        return UCP_LABELS[field.name] ?? field.name;
      })(field));
      this._form.addEventListener("value-changed", (event) => {
        event.stopPropagation();
        this._change({ ...this._detailForm?.data, ...event.detail.value });
      });
      this.append(this._form);
      this._form2 = document.createElement("ha-form");
      this._form2.style.cssText = "display:block;margin-top:16px";
      this._form2.computeLabel = this._form.computeLabel;
      this._form2.addEventListener("value-changed", (event) => {
        event.stopPropagation();
        this._change({ ...this._detailForm?.data, ...event.detail.value });
      });
      this.append(this._form2);
      this._labelFn = this._form.computeLabel;
      window.addEventListener("ucp-eff-scale", () => { if (this.isConnected && this._form2) this._form2.computeLabel = (f) => this._labelFn(f); });
    }
    const c = this._config;
    {}
    this._energyEditorInitialized = false;
    this._energyEditor?.remove();
    this._energyEditor = this._energyEditorConfig = null;
    const key = JSON.stringify([c.card_type, c.layout, c.clock_style, c.follow_energy_date, c.segmented, c.climate_view, !!this._hass?.states, (null), (null)]);
    if (key !== this._schemaKey) {
      this._schemaKey = key;
      const dial = false;
      const original = UCP_CARDS[c.card_type].schema(c, this._entityIds(c), this._hass).filter((field) => field.name !== "icon");
      let cardFields = original;
      {
        const full = original.filter((field) => field.type || field.selector?.entity || field.selector?.select);
        const compact = original.filter((field) => !full.includes(field));
        cardFields = [...full, ...(compact.length ? [ucpGrid(...compact)] : [])];
      }
      const ccCompact = false;
      {}
      {}
      {}
      {}
      {}
      {}
      {}
      // Haupteinstellungen für alle Kartentypen einheitlich; das Layout-Feld (Bar: layout, Uhr: clock_style) rückt nach oben
      const layoutField = cardFields.find((field) => field.name === "layout" || field.name === "clock_style");
      cardFields = cardFields.filter((field) => field !== layoutField);
      // Pflichtfelder (Entität) bleiben sichtbar, alles Übrige steckt in einer aufklappbaren Gruppe
      const primary = cardFields.filter((field) => field.required && (field.name === "entity" || field.name === "entities") || field.name === "state_attribute" || field.name === "state_date_format");
      // Balken: optionaler eigener Name je Entität (steckt als { entity, name } in entities)
      {}
      const specific = cardFields.filter((field) => !primary.includes(field));
      const [styling, restFields] = ucpSplitStyling(specific);
      const rest = layoutField ? [layoutField, ...restFields] : restFields;
      this._form.schema = ucpTrSchema([...primary, this._styleField(), ...ucpHeadFields(c.card_type)]);
      this._form2.schema = ucpTrSchema([ucpGroup("Styling", [...ucpStylingBase(c.card_type), ...styling, ...((([ucpGroup("Status colors", ucpWrapStatusRows())])))]),
        ...(rest.length ? [ucpGroup("Card-specific settings", rest)] : [])]);
      this._ensureDetailPanel();
      this._detailForm.schema = ucpTrSchema([ucpText("detail_font_size"), ...(UCP_DETAIL_LABELS[c.card_type] ?? []).map((label, index) =>
        this._detailSchema(label, ucpDetailKey("builtin", index), (undefined)))]);
    }
    this._ensureDetailPanel();
    this._form.hass = this._form2.hass = this._detailForm.hass = this._hass;
    const data = { ...c };
    data.card_style = ucpStyleOut(c.card_style ?? "default");
    {}
    data.card_type = ucpTypeOut(c.card_type);
    data.card_layout = c.card_layout ?? "vertical";
    data.dwd_layout = c.dwd_layout === "vertical" ? "vertical" : "horizontal";
    for (const key of [...UCP_PX_FIELDS, ...UCP_CUSTOM_KEYS]) if (data[key] != null) data[key] = String(data[key]);
    {}
    {}
    if (c.card_type === "updates") { data.up_show_versions ??= true; data.up_sources ??= c.up_platform ? [c.up_platform] : ["marketplace"]; }
    if (Array.isArray(c.entities)) data.entities = c.entities.map(ucpId).filter(Boolean);
    const detailData = {};
    (UCP_DETAIL_LABELS[c.card_type] ?? []).forEach((_, index) => {
      this._detailData(detailData, ucpDetailKey("builtin", index), this._builtinDetail(c, index));
    });
    {}
    detailData.detail_font_size = c.detail_font_size != null ? String(c.detail_font_size) : undefined;
    this._detailForm.data = detailData;
    {}
    this._form.data = data;
    this._form2.data = data;
    this._renderDetailRows();
    this._renderDetailOrder();
  }

  // Aufklappbarer Bereich "Zusatzinformationen": Standard-Details der Karte plus frei hinzufügbare Zusatzwerte
  _ensureDetailPanel() {
    if (this._detailPanel) return;
    const panel = document.createElement("ha-expansion-panel");
    panel.setAttribute("header", "Extra information");
    panel.setAttribute("outlined", "");
    panel.style.marginTop = "24px";
    this._detailForm = document.createElement("ha-form");
    this._detailForm.computeLabel = this._form.computeLabel;
    this._detailForm.addEventListener("value-changed", (event) => {
      event.stopPropagation();
      this._change({ ...this._form.data, ...event.detail.value });
    });
    const caption = document.createElement("div");
    caption.textContent = "Extra values (entities)";
    caption.style.cssText = "font-weight:500;margin:16px 0 8px;color:var(--secondary-text-color)";
    this._detailRows = document.createElement("div");
    this._detailOrder = document.createElement("div");
    panel.append(this._detailForm, caption, this._detailRows, this._detailOrder);
    this._detailPanel = panel;
    this.append(panel);
  }

  _renderDetailRows() {
    const rows = Array.isArray(this._config.detail_entities) ? this._config.detail_entities : [];
    const button = (label, action, icon) => {
      const element = document.createElement(icon ? "ha-icon-button" : "ha-button");
      element.setAttribute("aria-label", label);
      if (icon) {
        const symbol = document.createElement("ha-icon");
        symbol.icon = icon;
        element.append(symbol);
      } else element.textContent = label;
      element.addEventListener("click", action);
      return element;
    };
    this._detailRows.replaceChildren(...rows.map((row, index) => {
      const line = document.createElement("div");
      line.style.cssText = "display:flex;align-items:center;gap:6px";
      const label = document.createElement("span");
      label.style.flex = "1";
      const entity = ucpId(row);
      label.textContent = row.name || this._hass?.states?.[entity]?.attributes?.friendly_name || entity;
      line.append(label, button("Edit", () => this._editDetailRow(index), "mdi:pencil"),
        button("Remove", () => this._saveDetailRows(rows.filter((_, i) => i !== index), index), "mdi:close"));
      return line;
    }), button("Add extra value", () => this._editDetailRow(rows.length)));
  }

  _saveDetailRows(rows, removed) {
    let order = this._config.detail_order;
    if (removed != null && Array.isArray(order)) {
      order = order.filter((token) => token !== "e" + removed)
        .map((token) => token[0] === "e" && Number(token.slice(1)) > removed ? "e" + (Number(token.slice(1)) - 1) : token);
    }
    this._config = { ...this._config, detail_entities: rows, ...(order ? { detail_order: order } : {}) };
    this._renderDetailRows();
    this._renderDetailOrder();
    this._emitConfig();
  }

  // Reihenfolge der Zusatzinformationen: Einträge per Ziehen am Griff sortieren (Maus und Touch)
  _renderDetailOrder() {
    const c = this._config;
    const items = [
      ...(UCP_DETAIL_LABELS[c.card_type] ?? []).map((label, index) => {
        const settings = ucpBuiltinDetail(c, index);
        return { token: "b" + index, label: ucpDetailSetting(c, settings, "name") || label, hidden: settings.hide === true };
      }),
      ...(Array.isArray(c.detail_entities) ? c.detail_entities : []).map((row, index) => {
        const entity = ucpId(row);
        return { token: "e" + index, label: row.name || this._hass?.states?.[entity]?.attributes?.friendly_name || entity, hidden: false };
      }),
    ];
    const box = this._detailOrder;
    if (items.length < 2) {
      box.replaceChildren();
      return;
    }
    const sorted = ucpSortDetails(items.map((item) => [item.token, item]), c.detail_order).map(([, item]) => item);
    const caption = document.createElement("div");
    caption.textContent = "Order (drag the handle)";
    caption.style.cssText = "font-weight:500;margin:16px 0 8px;color:var(--secondary-text-color)";
    const list = document.createElement("div");
    list.style.cssText = "display:grid;gap:6px";
    list.append(...sorted.map((item) => {
      const line = document.createElement("div");
      line.dataset.token = item.token;
      line.style.cssText = "display:flex;align-items:center;gap:8px;padding:6px 8px;border:1px solid var(--divider-color);border-radius:8px;background:var(--card-background-color)" + (item.hidden ? ";opacity:.55" : "");
      const grip = document.createElement("ha-icon");
      grip.icon = "mdi:drag";
      grip.setAttribute("role", "button");
      grip.setAttribute("aria-label", "Drag to reorder");
      grip.style.cssText = "cursor:grab;touch-action:none;flex:none";
      const text = document.createElement("span");
      text.textContent = item.label;
      text.style.cssText = "flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap";
      line.append(grip, text);
      grip.addEventListener("pointerdown", (event) => {
        event.preventDefault();
        list.setPointerCapture(event.pointerId);
        line.style.boxShadow = "0 2px 8px rgba(0,0,0,.35)";
        const move = (moveEvent) => {
          const next = [...list.children].filter((el) => el !== line)
            .find((el) => { const box = el.getBoundingClientRect(); return moveEvent.clientY < box.top + box.height / 2; });
          if (next !== line.nextElementSibling) list.insertBefore(line, next ?? null);
        };
        const end = () => {
          list.removeEventListener("pointermove", move);
          list.removeEventListener("pointerup", end);
          list.removeEventListener("pointercancel", end);
          line.style.boxShadow = "";
          const order = [...list.children].map((el) => el.dataset.token);
          if (JSON.stringify(order) === JSON.stringify(this._config.detail_order)) return;
          this._config = { ...this._config, detail_order: order };
          this._emitConfig();
        };
        list.addEventListener("pointermove", move);
        list.addEventListener("pointerup", end);
        list.addEventListener("pointercancel", end);
      });
      return line;
    }));
    box.replaceChildren(caption, list);
  }

  _editDetailRow(index) {
    const rows = [...(this._config.detail_entities ?? [])];
    const prior = rows[index];
    let draft = { ...(typeof prior === "object" ? prior : {}), entity: ucpId(prior) };
    if (draft.date_format === "dd.mm") draft.date_format = "dd.mm.";
    const dialog = document.createElement("dialog");
    dialog.style.cssText = "width:min(440px,90vw);box-sizing:border-box;border:0;border-radius:16px;padding:20px;background:var(--card-background-color);color:var(--primary-text-color)";
    const heading = document.createElement("h3");
    heading.textContent = "Edit extra value";
    const form = document.createElement("ha-form");
    form.hass = this._hass;
    form.computeLabel = ({name}) => ucpT(({entity: "Entity", attribute: "Attribute (optional)", value_mode: "Value", date_format: "Date and time format (e.g. dd. MMMM or hh:mm)"})[name] ?? UCP_DETAIL_FIELDS[name]?.[0]);
    const update = () => {
      const attributes = this._hass?.states?.[draft.entity]?.attributes ?? {};
      const keys = [...new Set([...Object.keys(attributes), ...(draft.attribute ? [draft.attribute] : [])])].sort();
      const rawAttribute = draft.attribute && Object.hasOwn(attributes, draft.attribute) ? attributes[draft.attribute] : undefined;
      const date = ucpDetailDate(rawAttribute);
      const dateFields = date || draft.date_format ? [ucpText("date_format")] : [];
      const modeField = draft.attribute ? [] : [{ name: "value_mode", selector: { select: { mode: "dropdown", options: [
        { value: "", label: "Current value" }, { value: "change", label: "Change in selected period" }, { value: "mean", label: "Average in selected period" },
        { value: "min", label: "Minimum in selected period" }, { value: "max", label: "Maximum in selected period" },
      ] } } }];
      form.schema = ucpTrSchema([ucpEntity(), { name: "attribute", selector: { select: { mode: "dropdown", options: [
        { value: "", label: "Entity state" }, ...keys.map((value) => ({value, label: value})),
      ] } } }, ...modeField, ...dateFields, ...Object.entries(UCP_DETAIL_FIELDS).map(([name, [, make]]) => make(name))]);
      form.data = draft;
    };
    form.addEventListener("value-changed", (event) => {
      event.stopPropagation();
      const entityChanged = draft.entity !== event.detail.value.entity;
      const attributeChanged = (draft.attribute || "") !== (event.detail.value.attribute || "");
      draft = {...event.detail.value};
      if (entityChanged) delete draft.attribute;
      if (entityChanged || attributeChanged) {
        delete draft.date_format;
        update();
      }
      save.disabled = !draft.entity;
    });
    const cancel = document.createElement("ha-button");
    cancel.textContent = "Cancel";
    cancel.addEventListener("click", () => dialog.close());
    const save = document.createElement("ha-button");
    save.textContent = "Save";
    save.disabled = !draft.entity;
    save.addEventListener("click", () => {
      if (!draft.entity) return;
      if (!draft.attribute) delete draft.attribute;
      if (!draft.value_mode || draft.attribute) delete draft.value_mode;
      if (typeof draft.date_format === "string") draft.date_format = draft.date_format.trim();
      if (!draft.attribute || !draft.date_format) delete draft.date_format;
      rows[index] = draft;
      dialog.close();
      this._saveDetailRows(rows);
    });
    dialog.addEventListener("close", () => dialog.remove(), {once:true});
    dialog.append(heading, form, cancel, save);
    this.append(dialog);
    update();
    dialog.showModal();
  }

  _detailSchema(label, prefix, entityName) {
    const fields = Object.fromEntries(Object.entries(UCP_DETAIL_FIELDS).map(([key, [,make]]) => [key, make(prefix + key)]));
    return ucpGroup(label, [
      ucpGrid(fields.name, fields.align),
      fields.icon, fields.hide_name, fields.hide_icon,
      ucpGrid(fields.color_on, fields.color_off), ucpGrid(fields.bg_on, fields.bg_off), ucpGrid(fields.shadow_on, fields.shadow_off),
      ucpGrid(ucpBool(prefix + "hide"), { ...ucpEntity(), name: entityName ?? prefix + "source", required: false }),
    ]);
  }

  _builtinDetail(config, index) {
    return ucpBuiltinDetail(config, index);
  }

  _detailData(data, prefix, settings) {
    for (const key of [...Object.keys(UCP_DETAIL_FIELDS), "hide", "source"]) {
      const value = ucpDetailSetting(this._config, settings, key);
      if (value != null) data[prefix + key] = value;
    }
  }

  _readDetail(value, prefix, previous) {
    const next = { ...(typeof previous === "object" && previous !== null ? previous : {}) };
    for (const key of [...Object.keys(UCP_DETAIL_FIELDS), "hide", "source"]) {
      const field = prefix + key;
      if (!Object.hasOwn(value, field)) continue;
      const input = typeof value[field] === "string" ? value[field].trim() : value[field];
      if ((input ?? null) === (ucpDetailSetting(this._config, previous, key) ?? null)) continue;
      next[key] = input === "" || input == null ? null : input;
    }
    return next;
  }

  _change(value) {
    if (!value) return;
    value = { ...value };
    if (value.card_type != null) value.card_type = ucpTypeId(value.card_type);
    if (value.card_style != null) value.card_style = ucpStyleId(value.card_style);
    const old = this._config;
    const type = ucpType(value.card_type ?? old.card_type);
    if (type === old.card_type && value.card_style !== undefined && (value.card_style || "default") !== (old.card_style || "default")) {
      this._styleChange(old, value.card_style || "default");
      return;
    }
    if (type !== old.card_type) {
      this._drafts.set(old.card_type, old);
      this._config = ucpConfig({ name: old.name, name_marquee: old.name_marquee, hide_title: old.hide_title, card_style: old.card_style, ...this._drafts.get(type), card_type: type });
    } else {
      {}
      const next = { ...old };
      const fields = (schema) => schema.flatMap((field) => field.schema && !field.name ? fields(field.schema) : [field.name]);
      for (const name of [...fields(this._form.schema), ...fields(this._form2.schema), ...fields(this._detailForm?.schema ?? [])]) {
        if (name.startsWith("ucp_detail_") || name.startsWith("ucp_bar_name_") || name.startsWith("ucp_bar_color_") || (name === "clock_size" && value.clock_style !== "analog")) continue;
        let fieldValue = value[name];
        if (fieldValue && typeof fieldValue === "object" && !Array.isArray(fieldValue)) {
          fieldValue = Object.fromEntries(Object.entries(fieldValue).filter(([, v]) => v !== undefined && v !== null && v !== ""));
          if (!Object.keys(fieldValue).length) fieldValue = undefined;
        }
        if (fieldValue === undefined || fieldValue === null || fieldValue === "") {
          delete next[name];
        } else {
          next[name] = fieldValue;
        }
      }
      if (next.card_style === "default") delete next.card_style;
      if (Array.isArray(next.entities)) {
        const previous = Array.isArray(old.entities) ? old.entities : [];
        const overrides = new Map(previous.map((item) => [ucpId(item), item]));
        next.entities = next.entities.map((id) => overrides.get(ucpId(id)) ?? id);
        // Eigene Namen der Balken: nur übernehmen, wenn sich die Entitätenliste in dieser Änderung nicht verändert hat
        {}
      }
      const builtins = { ...old.detail_builtin_settings };
      (UCP_DETAIL_LABELS[type] ?? []).forEach((_, index) => {
        const settings = this._readDetail(value, ucpDetailKey("builtin", index), this._builtinDetail(old, index));
        if (Object.values(settings).some((setting) => setting !== undefined)) builtins[index] = settings;
      });
      if (Object.keys(builtins).length) next.detail_builtin_settings = builtins;
      this._config = ucpConfig(next);
    }
    this._render();
    this._emitConfig();
  }

  _emitConfig() {
    const config = ucpLeanConfig(this._config);
    if (config.card_style != null) config.card_style = ucpStyleOut(config.card_style);
    this.dispatchEvent(new CustomEvent("config-changed", {
      detail: { config }, bubbles: true, composed: true,
    }));
  }
}

// Eigene Styling-Werte (Hintergrund, Rahmen, Schatten) überschreiben Theme und Style-Preset; nur aktiv, wenn ein Wert gesetzt ist
const UCP_CUSTOM_CSS = `
  :host([data-c-bg]) ha-card { background-color: var(--c-bgc) !important; background-image: var(--c-bgi, none) !important; }
  :host([data-c-border]) ha-card { border: var(--c-bw, 1px) var(--c-bs, solid) var(--c-bc, var(--divider-color, currentColor)) !important; }
  :host([data-c-shadow]) ha-card { box-shadow: var(--c-shadow) !important; }
`;
const UCP_BORDER_STYLES = { solid: "Solid", dashed: "Dashed", dotted: "Dotted", double: "Double", groove: "Groove", ridge: "Ridge", none: "No border" };
const UCP_CUSTOM_TEXT = ["bg_color", "border_color", "border_width", "shadow_size", "shadow_angle", "shadow_opacity", "shadow_color",
  "inset_size", "inset_angle", "inset_opacity", "inset_color"];
const UCP_CUSTOM_KEYS = [...UCP_CUSTOM_TEXT, "border_style"];
const ucpCssNum = (value) => { const text = String(value ?? "").trim().replace(",", "."); const n = Number(text); return text !== "" && Number.isFinite(n) ? n : null; };
const ucpCssColor = (value) => ucpColorValue(value);
// Hintergrund: Farbe oder Farbverlauf (linear-/radial-/conic-gradient, auch repeating)
const ucpBgValue = (value) => {
  const text = String(value ?? "").trim();
  if (/^(?:repeating-)?(?:linear|radial|conic)-gradient\(/i.test(text) && /^[^;"<>{}]+$/.test(text) && globalThis.CSS?.supports?.("background-image", text)) return text;
  return ucpColorValue(text);
};
// Statusfarben (an/aus) für Karte, Icon, Name und State

const UCP_STATUS_KEYS = [...["card", "icon", "name", "state", "border"].flatMap((part) => [part + "_color_on", part + "_color_off"]), "card_shadow_on", "card_shadow_off"];
// Eigene Styling-Presets (pro HA-Benutzer gespeichert). Zurückgesetzt wird beim Style-Wechsel: Farben, Hintergrund, Rahmen, Schatten, Status-Farben
const UCP_RESET_KEYS = ["title_color", "state_color", "title_icon_color", "bg_color", "border_color", "border_width", "border_style",
  "shadow_size", "shadow_angle", "shadow_opacity", "shadow_color", "inset_size", "inset_angle", "inset_opacity", "inset_color", ...UCP_STATUS_KEYS];
const UCP_PRESET_KEYS = [...UCP_RESET_KEYS, "title_font_size", "state_font_size", "title_icon_size"];
const UCP_PRESET_STORE = "ucp_presets";
const ucpPick = (c, keys) => Object.fromEntries(keys.filter((key) => String(c[key] ?? "").trim() !== "").map((key) => [key, String(c[key]).trim()]));
// Einfacher Dialog (an document.body): liefert { button, value } oder null bei Abbruch
function ucpDialog({ title, text, input, buttons }) {
  return new Promise((resolve) => {
    const el = (tag, css, content) => { const node = document.createElement(tag); node.style.cssText = css; if (content != null) node.textContent = ucpT(content); return node; };
    // <dialog> mit showModal() liegt in der Top-Layer-Ebene und damit über dem (ebenfalls modalen) Home-Assistant-Editor-Dialog
    const overlay = el("dialog", "padding:0;border:0;border-radius:12px;background:transparent;max-width:none;max-height:none;overflow:visible");
    overlay.setAttribute("data-ucp-dialog", "");
    const box = el("div", "background:var(--card-background-color,#fff);color:var(--primary-text-color,#212121);padding:20px;border-radius:12px;width:min(420px,90vw);box-sizing:border-box;font-family:var(--paper-font-body1_-_font-family,inherit);box-shadow:0 8px 32px rgba(0,0,0,.4)");
    box.append(el("h3", "margin:0 0 8px;font-size:18px;font-weight:500", title));
    if (text) box.append(el("p", "margin:0 0 12px;font-size:14px;line-height:1.4", text));
    let field;
    if (input != null) {
      field = el("input", "width:100%;box-sizing:border-box;padding:8px;margin:0 0 12px;border:1px solid var(--divider-color,#888);border-radius:6px;background:var(--secondary-background-color,transparent);color:inherit;font-size:14px");
      field.value = ucpT(input);
      box.append(field);
    }
    const row = el("div", "display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap");
    const done = (result) => { try { overlay.close(); } catch { /* ignorieren */ } overlay.remove(); resolve(result); };
    for (const b of buttons) {
      const btn = el("button", "padding:8px 14px;border-radius:6px;border:1px solid var(--divider-color,#888);cursor:pointer;font-size:14px;" +
        (b.primary ? "background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff);border-color:transparent" : "background:transparent;color:inherit"), b.label);
      btn.type = "button";
      btn.addEventListener("click", () => done({ button: b.id, value: field ? field.value.trim() : undefined }));
      row.append(btn);
    }
    box.append(row);
    overlay.addEventListener("click", (event) => { if (event.target === overlay) done(null); });
    overlay.addEventListener("cancel", (event) => { event.preventDefault(); done(null); });
    overlay.append(box);
    document.body.append(overlay);
    if (overlay.showModal) overlay.showModal(); else overlay.setAttribute("open", "");
    (field ?? row.firstChild)?.focus();
    field?.select();
  });
}
// Statusfarben der Hülle (wrapper): Status-Entität (Standard: Entität der eingebetteten Karte), Hintergrund, Rahmen und Schatten je an/aus
const ucpWrapStatusRows = () => [{ name: "status_entity", selector: { entity: {} } }, ucpGrid(ucpText("card_color_on"), ucpText("card_color_off")),
  ucpGrid(ucpText("border_color_on"), ucpText("border_color_off")), ucpGrid(ucpText("card_shadow_on"), ucpText("card_shadow_off"))];

// Status-Stil einer Zusatzinformation: Hintergrund/Schatten je nach an/aus der zugehörigen Entität
function ucpStatStyle(settings, type, state) {
  if (!state || !settings || !["color_on", "color_off", "bg_on", "bg_off", "shadow_on", "shadow_off"].some((k) => settings[k])) return "";
  const on = ucpIsOn(type, state), pick = (key) => String(settings[key + (on ? "_on" : "_off")] ?? "").trim();
  let out = "";
  let fg = ucpColorValue(pick("color"));
  if (fg) { if (/^var\(\s*--[\w-]+\s*\)$/.test(fg)) fg = fg.replace(/\)$/, ", var(--u-text))"); out += "--stat-fg:" + fg + ";"; }
  let bg = ucpBgValue(pick("bg"));
  if (bg) { if (/^var\(\s*--[\w-]+\s*\)$/.test(bg)) bg = bg.replace(/\)$/, ", transparent)"); out += "background:" + bg + ";"; }
  let sh = pick("shadow");
  if (sh) {
    sh = /^(?:--)?[a-z][\w-]*$/i.test(sh) ? "var(--" + sh.replace(/^--/, "") + ", none)" : /^var\(\s*--[\w-]+\s*\)$/.test(sh) ? sh.replace(/\)$/, ", none)") : sh;
    if (/^[^;"<>{}]+$/.test(sh) && (/^var\(/.test(sh) || globalThis.CSS?.supports?.("box-shadow", sh))) out += "box-shadow:" + sh + ";";
  }
  return out;
}
// "an" = Entität eingeschaltet/aktiv; Climate: heizt/kühlt, Mediaplayer: spielt, sonst alles außer aus/zu/inaktiv/nicht verfügbar
function ucpIsOn(type, state) {
  if (!state) return false;
  const v = String(state.state).toLowerCase();
  if (["unavailable", "unknown", "off", "closed", "idle", "standby", "paused", "locked", "not_home", "away", "false", "0", "none", "inactive", "stopped"].includes(v)) return false;
  {}
  {}
  return true;
}
// Schatten: Größe = Unschärfe in px (Versatz halb so groß), Winkel in Grad (0° = oben, 90° = rechts, 180° = unten), Deckkraft in %
function ucpShadowPart(size, angle, opacity, color, inset) {
  const sz = ucpCssNum(size);
  if (sz == null || sz <= 0) return "";
  const a = (ucpCssNum(angle) ?? 180) * Math.PI / 180, d = sz / 2;
  const dx = Math.round(Math.sin(a) * d * 10) / 10, dy = Math.round(-Math.cos(a) * d * 10) / 10;
  const o = Math.max(0, Math.min(100, ucpCssNum(opacity) ?? 30));
  return (inset ? "inset " : "") + dx + "px " + dy + "px " + sz + "px color-mix(in srgb, " + (ucpCssColor(color) || "#000") + " " + o + "%, transparent)";
}
// Setzt die CSS-Variablen am Host und liefert, welche Schalter-Attribute gesetzt werden sollen
function ucpCustomVars(host, c) {
  const set = (name, value) => value ? host.style.setProperty(name, value) : host.style.removeProperty(name);
  const bg = ucpBgValue(c.bg_color), bc = ucpCssColor(c.border_color), bw = ucpCssNum(c.border_width);
  const bs = Object.hasOwn(UCP_BORDER_STYLES, c.border_style) ? c.border_style : "";
  // Farbe -> background-color; Verlauf -> background-image; Theme-Variable (kann beides enthalten) -> beide (die unpassende Zuweisung entfällt von selbst)
  const grad = /gradient\(/i.test(bg), isVar = /^var\(/.test(bg);
  // Theme-Variable ohne Wert (nicht im Theme vorhanden): normaler Kartenhintergrund statt transparent
  const withFallback = (v, fb) => isVar && /^var\(\s*--[\w-]+\s*\)$/.test(v) ? v.replace(/\)$/, ", " + fb + ")") : v;
  set("--c-bgc", grad ? "var(--u-bg)" : withFallback(bg, "var(--u-bg)")); set("--c-bgi", grad ? bg : isVar ? withFallback(bg, "none") : ""); set("--c-bc", bc); set("--c-bw", bw != null && bw >= 0 ? bw + "px" : ""); set("--c-bs", bs);
  const parts = [ucpShadowPart(c.shadow_size, c.shadow_angle, c.shadow_opacity, c.shadow_color, false),
    ucpShadowPart(c.inset_size, c.inset_angle, c.inset_opacity, c.inset_color, true)].filter(Boolean);
  const shadowSet = ucpCssNum(c.shadow_size) != null || ucpCssNum(c.inset_size) != null;
  // Vollständiger Schatten für den Status (an/aus): CSS-Wert (box-shadow) oder Theme-Variable; ersetzt Schatten außen/innen
  const fullText = String(c.shadow_full ?? "").trim();
  const full = !fullText ? "" : /^(?:--)?[a-z][\w-]*$/i.test(fullText) ? "var(--" + fullText.replace(/^--/, "") + ")"
    : /^var\(\s*--[\w-]+\s*(,[^;{}]*)?\)$/.test(fullText) || (/^[^;"<>{}]+$/.test(fullText) && globalThis.CSS?.supports?.("box-shadow", fullText)) ? fullText : "";
  set("--c-shadow", (/^var\(\s*--[\w-]+\s*\)$/.test(full) ? full.replace(/\)$/, ", none)") : full) || (shadowSet ? parts.join(", ") || "none" : ""));
  return { "data-c-bg": !!bg, "data-c-border": !!(bc || bw != null || bs), "data-c-shadow": !!full || shadowSet };
}

// Vorhandenes DOM an neues Markup angleichen, statt es zu ersetzen: Elemente (und ihre CSS-Animationen) bleiben erhalten

const UCP_STYLE = /* css */ `
  ${UCP_CUSTOM_CSS}
  :host { display: block; height: 100%; --u-bg: var(--ha-card-background, var(--card-background-color)); --u-text: var(--primary-text-color); --u-muted: var(--secondary-text-color, var(--u-text)); --u-accent: var(--primary-color, var(--u-text)); --u-second: var(--accent-color, var(--u-accent)); --u-good: var(--success-color, var(--u-accent)); --u-warn: var(--warning-color, var(--u-second)); --u-error: var(--error-color, var(--u-warn)); --u-surface: color-mix(in srgb, var(--u-text) 6%, transparent); --u-edge: var(--divider-color, color-mix(in srgb, var(--u-text) 18%, transparent)); }
  .body { height: 100%; }
  :host([data-layout="horizontal"]) ha-card { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; align-content: center; column-gap: 12px; }
  :host([data-layout="horizontal"]) ha-card > * { grid-column: 1 / -1; }
  :host([data-layout="horizontal"]) ha-card > h3 { grid-column: 1 / 3; margin: 0; text-align: start; }
  :host([data-layout="horizontal"]) ha-card > h3 + .center { grid-column: 3; }
  :host([data-layout="horizontal"]) ha-card > h3 { display: flex; align-items: center; align-self: center; line-height: 1; min-height: var(--title-icon-size, 25px); }
  :host([data-layout="horizontal"]) ha-card > h3 + .center { align-self: center; align-content: center; margin: 0; }
  ha-card { box-sizing: border-box; height: 100%; display: flex; flex-direction: column; justify-content: flex-start; padding: 15px; overflow: hidden; color: var(--u-text); background: var(--u-bg); border-radius: var(--ha-card-border-radius, 16px); box-shadow: var(--ha-card-box-shadow, none); font-family: var(--primary-font-family, inherit); }
  ha-card > .center { flex: 1 1 auto; align-content: center; }
  h3 { margin: 0 0 14px; font-weight: 500; overflow-wrap: anywhere; }
  .center { display: grid; justify-items: center; gap: 8px; text-align: center; min-width: 0; }
  .stat dt, .scale { color: var(--u-muted); }
  .value { font-weight: 650; font-variant-numeric: tabular-nums; line-height: 1.1; }
  .unit { color: var(--u-muted); }
  .stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 82px), 1fr)); gap: 8px; padding: 10px 0 0; margin: 12px 0 0; border-top: 1px solid var(--u-edge); }
  .clock-stats { grid-template-columns: minmax(0, 1fr); }
  ha-card.music-clock { container-type: inline-size; display: flex; flex-direction: column; min-height: 100%; padding: clamp(16px, 4%, 34px) 0 10px; position: relative; isolation: isolate; --music-glass-inset: clamp(6px, 1.4cqi, 16px); border-radius: max(18px, var(--ha-card-border-radius, 16px)); }
  .music-clock .center { gap: 10px; }
  .music-clock .clock-stats { border: 0; padding: 0; }
  .music-clock .stat { display: flex; flex-wrap: wrap; justify-content: center; gap: .45em; border: 1px solid var(--u-edge); border-radius: 999px; padding: 4px 12px; }
  .stat { min-width: 0; overflow-wrap: anywhere; }
  .stat dt, .stat dd { margin: 0; }
  .stat dd { font-weight: 600; color: var(--stat-fg, inherit); }
  .stat[style*="--stat-fg"] dt, .stat[style*="--stat-fg"] dt ha-icon { color: var(--stat-fg); }
  .stat dt ha-icon { color: var(--title-icon-color, var(--u-accent)); --mdc-icon-size: 14px; margin-inline-end: 3px; }
  button, select { font: inherit; color: inherit; }
  button { cursor: pointer; background: var(--u-surface); border: 1px solid var(--u-edge); border-radius: 999px; }
  button:disabled, input:disabled { opacity: .45; cursor: default; }
  button:focus-visible, input:focus-visible, select:focus-visible { outline: 2px solid var(--u-accent); outline-offset: 3px; }
  button:hover:not(:disabled) { border-color: var(--u-accent); }
  .round { display: inline-grid; place-items: center; }
  .round { width: 36px; height: 36px; color: var(--title-icon-color, var(--u-accent)); }
  .controls { display: flex; justify-content: center; align-items: center; gap: 7px; flex-wrap: wrap; }
  .dial { width: min(100%, 220px); display: grid; grid-template: "dial" 1fr / minmax(0,1fr); }
  .dial > * { grid-area: dial; min-width: 0; }
  .dial svg { width: 100%; overflow: visible; }
  .clock { color: var(--u-accent); font-weight: 700; font-variant-numeric: tabular-nums; line-height: 1.05; }
  .analog { width: min(100%, var(--clock-size)); color: var(--u-accent); }
  .range { width: 100%; min-width: 0; accent-color: var(--u-accent); margin: 0; }
  .al { --al-c: var(--al-color, var(--title-icon-color, var(--u-accent, #3ba7d9))); display: grid; gap: 14px; width: 100%; text-align: start; }
  .light { width: 100%; }
  .presets button.on { border-color: var(--u-warn); color: var(--u-warn); }
  .range.vertical { writing-mode: vertical-lr; direction: rtl; width: 28px; height: 96px; }
  .progress { width: min(100%, 280px); height: 3px; border-radius: 4px; overflow: hidden; background: var(--u-edge); }
  .progress span { display: block; height: 100%; width: var(--level); background: var(--u-accent); }
  .presets button { min-width: 36px; min-height: 30px; padding: 3px 5px; }
  .round.on { color: var(--u-second); border-color: var(--u-second); }
  :host([data-wrapper]) { height: 100%; }
  :host([data-cc]) ha-card { padding: 8px 10px; }
  :host { display: block; height: 100%; }
  :host ha-card.ucp-wrap { height: 100%; padding: 0; box-sizing: border-box; overflow: hidden; display: flex; flex-direction: column; }
  .ucp-wrap-inner { flex: 1 1 auto; min-height: 0; }
  .ucp-wrap-inner > * { display: block; height: 100%; }
  ha-card.ucp-wrap .stats { margin-top: 18px; padding-top: 4px; }
  :host([data-clock]) ha-card.ucp-wrap .stats { display: flex; flex-wrap: wrap; justify-content: center; }
  :host([data-clock]) ha-card.ucp-wrap .stat { display: flex; flex-wrap: wrap; justify-content: center; gap: .45em; padding: 4px 12px; }
  .ucp-wrap-inner { padding: 0; color: var(--u-text); --ha-card-background: transparent; --ha-card-box-shadow: none; --ha-card-border-width: 0px; --ha-card-border-color: transparent; --primary-text-color: var(--u-text); --secondary-text-color: var(--u-muted); --primary-color: var(--u-accent); --divider-color: var(--u-edge); --ha-color-form-background: var(--u-surface); --mdc-text-field-fill-color: var(--u-surface); --input-fill-color: var(--u-surface); }
  .forecast { display: flex; justify-content: center; flex-wrap: wrap; gap: 2px; margin: 12px -8px 0; }
  .forecast > div { flex: 1 1 46px; min-width: 46px; padding: 5px 3px; border: 1px solid var(--u-edge); border-radius: 9px; display: grid; justify-items: center; gap: 3px; }
  .forecast > div > span { white-space: nowrap; }
  .forecast.fit { flex-wrap: nowrap; }
  .forecast.fit > div { flex: 1 1 0; min-width: 0; padding-inline: 1px; }
  .forecast ha-icon { --mdc-icon-size: var(--fc-icon, 19px); color: var(--fc-icon-color, var(--title-icon-color, var(--u-accent))); }
  .chart { display: block; width: 100%; height: 100%; grid-column: 2; }
  .chart .grid { stroke: var(--u-edge); }
  .status .value { overflow-wrap: anywhere; }
  .status .value { font-size: var(--state-font-size, inherit); }
  select { border-radius: 8px; border: 1px solid var(--u-edge); background: var(--u-bg); padding: 4px; max-width: 100%; }
  :host { --u-font-m: var(--ha-font-size-m, var(--paper-font-body1_-_font-size, inherit)); --u-font-s: var(--ha-font-size-s, var(--u-font-m)); --u-font-l: var(--ha-font-size-l, var(--u-font-m)); --u-font-xl: var(--ha-font-size-xl, var(--u-font-l)); --u-font-xxl: var(--ha-font-size-2xl, var(--u-font-xl)); }
  ha-card { font-size: var(--u-font-m); }
  h3 { font-size: var(--title-font-size, var(--u-font-m)); text-align: var(--title-align, left); color: var(--title-color, inherit); }
  .value { font-size: var(--u-font-xl); }
  .unit, .scale { font-size: var(--u-font-s); }
  .stat dt { font-size: var(--clock-detail-font-size, var(--ha-ultimate-card-detail-title-font-size, var(--u-font-s))); }
  .stat dd { font-size: var(--clock-detail-font-size, var(--ha-ultimate-card-detail-info-font-size, var(--u-font-s))); }
  .stat { text-align: var(--detail-align, left); }
  .clock { font-size: var(--ha-ultimate-card-clock-font-size, var(--u-font-xxl)); }
  .presets button { font-size: var(--u-font-s); }
  .forecast > div { font-size: var(--fc-font, var(--u-font-s)); }
  :host([data-card-style="neon"]) { --u-surface: color-mix(in srgb, var(--u-accent) 8%, transparent); --u-edge: color-mix(in srgb, var(--u-accent) 25%, transparent); }
  :host([data-card-style="neon"]) ha-card { background: radial-gradient(ellipse at 50% 0%, var(--u-surface), transparent 72%), var(--u-bg); }
  :host([data-card-style="neon"]) .clock { text-shadow: 0 0 15px var(--u-edge); }
  :host([data-card-style="neon"]) .progress span { background: linear-gradient(90deg, var(--u-accent), var(--u-second)); }
  :host([data-card-style="neon"]) ha-card.theme { --nb-glow: .65; --nb-bg: radial-gradient(ellipse at 50% 0%, var(--u-surface), transparent 72%), var(--u-bg); }
  :host([data-card-style="neon"]) .bar { border: 1px solid color-mix(in srgb, var(--c1) 38%, transparent); }
  :host([data-card-style="glassmorphism"]) ha-card { position: relative; --u-text: #f6f9fd; --u-muted: #d7e4ed; --u-edge: color-mix(in srgb, #dceaf3 30%, transparent); --u-surface: #a5d2eb1a; --nb-text: var(--u-text); --nb-muted: var(--u-muted); --nb-title-color: var(--u-text); --nb-bg: linear-gradient(155deg, #344352 0%, #151b24 48%, #090d14 100%); border: 1px solid rgba(218, 234, 243, .58); background: linear-gradient(155deg, #344352 0%, #151b24 48%, #090d14 100%); box-shadow: inset 0 1px 9px #d8eeff33, inset 0 -2px 14px #d8eeff18, var(--ha-card-box-shadow, none); }
  :host([data-card-style="glassmorphism"]) .stat, :host([data-card-style="glassmorphism"]) button { backdrop-filter: blur(8px); }
  :host([data-card-style="glassmorphism"]) .music-clock .stat { background: #a5d2eb1a; }
  :host([data-card-style="glassmorphism"]) ha-card::after { content: ""; position: absolute; pointer-events: none; z-index: 2; inset: var(--music-glass-inset, 8px); border-radius: max(10px, calc(max(18px, var(--ha-card-border-radius, 16px)) - var(--music-glass-inset, 8px))); border: 1px solid #a9e3efc7; box-shadow: inset 0 1px 8px #92daef38, 0 0 9px #92daef24; mask-image: linear-gradient(#000, #000c 24%, transparent 86%); }
  :host([data-card-style="neumorphism"]) { --u-bg: #e0e5ec; --u-text: #44566c; --u-muted: #7a8aa0; --u-accent: #0ea5b7; --u-second: #ff8a1f; --u-good: #16a085; --u-surface: #e0e5ec; --u-edge: transparent; --neu-hi: #ffffff; --neu-lo: #a3b1c6; --neu-out: 10px 10px 22px var(--neu-lo), -10px -10px 22px var(--neu-hi); --neu-out-s: 4px 4px 8px var(--neu-lo), -4px -4px 8px var(--neu-hi); --neu-in: inset 5px 5px 10px var(--neu-lo), inset -5px -5px 10px var(--neu-hi); }
  :host([data-card-style="neumorphism"]) ha-card { background: var(--u-bg); border: none; border-radius: 24px; box-shadow: var(--neu-out); --nb-bg: #e0e5ec; --nb-text: #44566c; --nb-muted: #7a8aa0; --nb-title-color: #44566c; --nb-radius: 24px; --nb-shadow: var(--neu-out); --nb-border: 0 solid transparent; }
  :host([data-card-style="neumorphism"]) button, :host([data-card-style="neumorphism"]) .round { background: var(--u-bg); border: none; box-shadow: var(--neu-out-s); transition: box-shadow .15s; }
  :host([data-card-style="neumorphism"]) button:active:not(:disabled) { box-shadow: var(--neu-in); }
  :host([data-card-style="neumorphism"]) button:hover:not(:disabled) { border: none; color: var(--u-accent); }
  :host([data-card-style="neumorphism"]) .stat, :host([data-card-style="neumorphism"]) .item { background: var(--u-bg) !important; border-radius: 16px; box-shadow: var(--neu-in) !important; }
  :host([data-card-style="neumorphism"]) .stats { border-top: none; }
  :host([data-card-style="neumorphism"]) .progress { height: 8px; }
  :host([data-card-style="neumorphism"]) .progress, :host([data-card-style="neumorphism"]) .bar { background: var(--u-bg); box-shadow: var(--neu-in); border: none; border-radius: 999px; }
  :host([data-card-style="neumorphism"]) .progress span { background: var(--u-accent); border-radius: 999px; box-shadow: 0 0 6px color-mix(in srgb, var(--u-accent) 45%, transparent); }
  :host([data-card-style="neumorphism"]) input, :host([data-card-style="neumorphism"]) select { background: var(--u-bg); border: none; box-shadow: var(--neu-in); border-radius: 12px; }
  :host([data-card-style="neumorphism_dark"]) { --u-bg: #2b2f36; --u-text: #d5dbe5; --u-muted: #8f9aab; --u-accent: #22d3ee; --u-second: #ff8a1f; --u-good: #34d399; --u-surface: #2b2f36; --u-edge: transparent; --neu-hi: #3d4350; --neu-lo: #15171b; --neu-out: 10px 10px 22px var(--neu-lo), -10px -10px 22px var(--neu-hi); --neu-out-s: 4px 4px 8px var(--neu-lo), -4px -4px 8px var(--neu-hi); --neu-in: inset 5px 5px 10px var(--neu-lo), inset -5px -5px 10px var(--neu-hi); }
  :host([data-card-style="neumorphism_dark"]) ha-card { background: var(--u-bg); border: none; border-radius: 24px; box-shadow: var(--neu-out); --nb-bg: #2b2f36; --nb-text: #d5dbe5; --nb-muted: #8f9aab; --nb-title-color: #d5dbe5; --nb-radius: 24px; --nb-shadow: var(--neu-out); --nb-border: 0 solid transparent; }
  :host([data-card-style="neumorphism_dark"]) button, :host([data-card-style="neumorphism_dark"]) .round { background: var(--u-bg); border: none; box-shadow: var(--neu-out-s); transition: box-shadow .15s; }
  :host([data-card-style="neumorphism_dark"]) button:active:not(:disabled) { box-shadow: var(--neu-in); }
  :host([data-card-style="neumorphism_dark"]) button:hover:not(:disabled) { border: none; color: var(--u-accent); }
  :host([data-card-style="neumorphism_dark"]) .stat, :host([data-card-style="neumorphism_dark"]) .item { background: var(--u-bg) !important; border-radius: 16px; box-shadow: var(--neu-in) !important; }
  :host([data-card-style="neumorphism_dark"]) .stats { border-top: none; }
  :host([data-card-style="neumorphism_dark"]) .progress { height: 8px; }
  :host([data-card-style="neumorphism_dark"]) .progress, :host([data-card-style="neumorphism_dark"]) .bar { background: var(--u-bg); box-shadow: var(--neu-in); border: none; border-radius: 999px; }
  :host([data-card-style="neumorphism_dark"]) .progress span { background: var(--u-accent); border-radius: 999px; box-shadow: 0 0 6px color-mix(in srgb, var(--u-accent) 45%, transparent); }
  :host([data-card-style="neumorphism_dark"]) input, :host([data-card-style="neumorphism_dark"]) select { background: var(--u-bg); border: none; box-shadow: var(--neu-in); border-radius: 12px; }
  :host([data-card-style="neon_flow"]) { --u-surface: color-mix(in srgb, var(--u-accent) 14%, transparent); --u-edge: color-mix(in srgb, var(--u-accent) 60%, transparent); }
  :host([data-card-style="neon_flow"]) ha-card { background: color-mix(in srgb, var(--u-accent) 12%, var(--u-bg)); border: 2px solid var(--u-accent); border-radius: 14px; box-shadow: 0 0 14px color-mix(in srgb, var(--u-accent) 40%, transparent); }
  :host([data-card-style="neon_flow"]) ha-card.theme { --nb-glow: .5; --nb-bg: color-mix(in srgb, var(--u-accent) 12%, var(--u-bg)); }
  :host([data-card-style="neon_flow"]) .bar { border: 1px solid color-mix(in srgb, var(--c1) 55%, transparent); }
  :host([data-card-style="flat"]) { --u-bg: #1b2a49; --u-text: #ffffff; --u-muted: #b4c0d8; --u-accent: #ff8a1f; --u-second: #14b8cc; --u-good: #2ecc71; --u-surface: #ffffff14; --u-edge: #ffffff1f; }
  :host([data-card-style="flat"]) ha-card { background: var(--u-bg); border: none; border-radius: 12px; box-shadow: none; --nb-bg: #1b2a49; --nb-text: #fff; --nb-muted: #b4c0d8; --nb-title-color: #fff; --nb-radius: 12px; --nb-shadow: none; --nb-border: 0 solid transparent; }
  :host([data-card-style="flat"]) button, :host([data-card-style="flat"]) .round { background: var(--u-surface); border: none; border-radius: 10px; box-shadow: none; }
  :host([data-card-style="flat"]) button:hover:not(:disabled) { background: var(--u-accent); color: #1b2a49; border: none; }
  :host([data-card-style="flat"]) .stat, :host([data-card-style="flat"]) .item { background: var(--u-surface); border-radius: 10px; }
  :host([data-card-style="flat"]) .stats { border-top: none; }
  :host([data-card-style="flat"]) .progress, :host([data-card-style="flat"]) .bar { background: #ffffff1f; border: none; border-radius: 6px; box-shadow: none; }
  :host([data-card-style="flat"]) .progress span { background: var(--u-accent); border-radius: 6px; }
  :host([data-card-style="flat"]) .value, :host([data-card-style="flat"]) .clock { color: #fff; }
  :host([data-card-style="skeuomorph"]) { --u-bg: #3a3f47; --u-text: #eceff3; --u-muted: #aab2bd; --u-accent: #ffb454; --u-second: #5ec8d8; --u-good: #7bd88f; --u-surface: #00000030; --u-edge: #00000066; }
  :host([data-card-style="skeuomorph"]) ha-card { background: linear-gradient(180deg, #4d535c 0%, #3a3f47 45%, #2b2f36 100%); border: 1px solid #1c1f24; border-radius: 14px; box-shadow: inset 0 1px 0 #ffffff40, inset 0 -2px 4px #00000066, 0 4px 10px #0009; --nb-bg: linear-gradient(180deg, #4d535c, #2b2f36); --nb-text: #eceff3; --nb-muted: #aab2bd; --nb-title-color: #eceff3; --nb-radius: 14px; --nb-border: 1px solid #1c1f24; }
  :host([data-card-style="skeuomorph"]) button, :host([data-card-style="skeuomorph"]) .round { background: linear-gradient(180deg, #666d78, #3b4048); border: 1px solid #1c1f24; border-radius: 10px; box-shadow: inset 0 1px 0 #ffffff55, 0 2px 3px #0008; }
  :host([data-card-style="skeuomorph"]) button:active:not(:disabled) { background: linear-gradient(180deg, #2b2f36, #3b4048); box-shadow: inset 0 2px 5px #000b; }
  :host([data-card-style="skeuomorph"]) button:hover:not(:disabled) { border-color: var(--u-accent); }
  :host([data-card-style="skeuomorph"]) .stat, :host([data-card-style="skeuomorph"]) .item { background: linear-gradient(180deg, #00000040, #00000020); border: 1px solid #1c1f24; border-radius: 8px; box-shadow: inset 0 2px 5px #0009, 0 1px 0 #ffffff22; }
  :host([data-card-style="skeuomorph"]) .stats { border-top: 1px solid #1c1f24; box-shadow: 0 -1px 0 #ffffff22; }
  :host([data-card-style="skeuomorph"]) .progress, :host([data-card-style="skeuomorph"]) .bar { background: #15171b; border: 1px solid #0c0d10; border-radius: 999px; box-shadow: inset 0 2px 4px #000c, 0 1px 0 #ffffff22; }
  :host([data-card-style="skeuomorph"]) .progress span { background: linear-gradient(180deg, #ffd08a, var(--u-accent) 45%, #c47a1c); border-radius: 999px; box-shadow: inset 0 1px 0 #ffffff88; }
  :host([data-card-style="minimal"]) { --u-surface: transparent; --u-edge: color-mix(in srgb, var(--u-text) 12%, transparent); }
  :host([data-card-style="minimal"]) ha-card { background: var(--u-bg); border: none; border-radius: 20px; box-shadow: none; padding: 20px; --nb-border: 0 solid transparent; --nb-shadow: none; --nb-radius: 20px; }
  :host([data-card-style="minimal"]) .value, :host([data-card-style="minimal"]) .clock { font-weight: 300; letter-spacing: -.02em; }
  :host([data-card-style="minimal"]) h3, :host([data-card-style="minimal"]) .title { font-weight: 400; text-transform: none; letter-spacing: .02em; }
  :host([data-card-style="minimal"]) button, :host([data-card-style="minimal"]) .round { background: transparent; border: 1px solid var(--u-edge); box-shadow: none; }
  :host([data-card-style="minimal"]) button:hover:not(:disabled) { border-color: var(--u-accent); color: var(--u-accent); }
  :host([data-card-style="minimal"]) .stat, :host([data-card-style="minimal"]) .item { background: transparent; box-shadow: none; }
  :host([data-card-style="minimal"]) .progress, :host([data-card-style="minimal"]) .bar { background: var(--u-edge); border: none; border-radius: 2px; height: 4px; box-shadow: none; }
  :host([data-card-style="minimal"]) .progress span { background: var(--u-accent); border-radius: 2px; }
`;

const ucpEscape = (value) => String(value ?? "").replace(/[&<>"']/g, (char) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
const ucpNum = (value) => value == null || String(value).trim() === "" || !Number.isFinite(Number(value))
  ? null : Number(value);

const ucpTitleIcon = (name) => {
  const icon = typeof name === "string" ? name.trim() : "";
  return icon ? '<ha-icon data-title-icon="' + ucpEscape(icon.includes(":") ? icon.replace(/\s*:\s*/, ":") : "mdi:" + icon) + '" aria-hidden="true"></ha-icon>' : "";
};
function ucpBindTitleIcons(container) {
  container.querySelectorAll?.("[data-title-icon]").forEach((element) => {
    const icon = element.dataset.titleIcon;
    element.setAttribute("icon", icon);
    if (customElements.get("ha-icon")) element.icon = icon;
    else customElements.whenDefined?.("ha-icon").then(() => { if (element.isConnected) element.icon = icon; });
  });
}

const ucpBuiltinDetail = (config, index) => ({
  name: config[ucpDetailName(index)],
  ...(UCP_DEFAULT_HIDDEN[config.card_type]?.includes(index) ? { hide: true } : {}),
  ...(({})),
  ...(({})),
  ...config.detail_builtin_settings?.[index],
});
const ucpDetailSetting = (config, settings, key) => {
  if (settings && Object.hasOwn(settings, key)) return settings[key];
  return { align: config.detail_align, hide_icon: config.hide_icons }[key];
};

// BirdNET: Artbilder und Artikel von Wikipedia (https), einmal geladen und im Browser gemerkt: Schlüssel -> { img, page }
const UCP_BN_IMG = new Map();
try { for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem("ucp-bn-img-v3") || "{}"))) if (v?.img) UCP_BN_IMG.set(k, v); } catch { /* ohne Speicher weiter */ }

class UltimateCardPackage extends HTMLElement {

  _unit(fallback) { return this._config.unit ?? fallback; }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.shadowRoot.innerHTML = `<style>${UCP_STYLE}</style><div class="body"></div>`;
    this._body = this.shadowRoot.querySelector(".body");
  }

  static getConfigElement() { return document.createElement(UCP_EDITOR); }
  static getStubConfig() { return ucpLeanConfig(ucpConfig({})); }
  getCardSize() { return this._wrapEl?.getCardSize?.() ?? 2; }
  // Standardgröße im Sections-View: [Spalten, Zeilen]; Zeilen sind bewusst knapp (Zeile = 56 px + 8 px Abstand) und per Drag änderbar
  
  getGridOptions() {
    // Zeilenzahl als Zahl, damit der Layout-Editor sie ändern kann: Inhaltshöhe (Zeile 56 px + Abstand 8 px), sonst Höhe der eingebetteten Karte
    let own = {};
    try { own = this._wrapEl?.getGridOptions?.() ?? {}; } catch { /* Standard */ }
    const h = this._body?.querySelector?.("ha-card.ucp-wrap")?.scrollHeight || 0;
    const rows = h > 8 ? Math.max(1, Math.ceil((h + 8) / 64)) : (Number.isFinite(Number(own.rows)) ? Number(own.rows) : 2);
    return { columns: own.columns ?? "full", min_columns: own.min_columns ?? 3, rows, min_rows: 1 };
  }
  // Hintergrund/Rahmen/Schatten: Variablen am Host (erben in innere Karten), Schalter-Attribute auch an Balken-/Energie-Karte
  // Wirksame Farben: Statusfarbe (an/aus) hat Vorrang vor der normalen Farbe; Änderungen nur bei Statuswechsel neu anwenden
  _onOffStatus() {
    const c = this._config;
    const wrap = c?.card_type === "wrapper";
    const id = wrap ? (c.status_entity || (typeof c.wrapped_card?.entity === "string" ? c.wrapped_card.entity : "")) : c?.entity;
    if (!c || !(wrap || false) || !id || !UCP_STATUS_KEYS.some((key) => String(c[key] ?? "").trim())) return "";
    return ucpIsOn(c.card_type, wrap ? this._hass?.states?.[id] : this._state) ? "on" : "off";
  }
  _applyColors() {
    const c = this._config, status = this._onOffStatus();
    this._statusKey = status;
    const eff = { ...c };
    if (status) for (const [part, target] of [["card", "bg_color"], ["border", "border_color"], ["icon", "title_icon_color"], ["name", "title_color"], ["state", "state_color"]]) {
      const value = c[part + "_color_" + status];
      if (String(value ?? "").trim()) eff[target] = value;
    }
    if (status && String(c["card_shadow_" + status] ?? "").trim()) eff.shadow_full = c["card_shadow_" + status];
    this._effConfig = eff;
    for (const [key, name] of [["title_color", "--title-color"], ["title_icon_color", "--title-icon-color"], ["al_color", "--al-color"], ["state_color", "--state-color"]]) {
      const color = ucpColorValue(eff[key]);
      if (color) this.style.setProperty(name, color); else this.style.removeProperty(name);
    }
    this.toggleAttribute("data-state-color", !!this.style.getPropertyValue("--state-color"));
    if (status) this.setAttribute("data-ucp-status", status); else this.removeAttribute("data-ucp-status");
    this._syncCustomAttrs();
  }
  _syncCustomAttrs() {
    const flags = ucpCustomVars(this, this._effConfig ?? this._config);
    for (const el of [this, this._bar, this._energyCard]) {
      if (el) for (const [name, on] of Object.entries(flags)) el.toggleAttribute(name, on);
    }
  }
  get _state() { return this._hass?.states?.[this._config?.entity]; }

  setConfig(config) {
    this._config = ucpConfig(config);
    this.setAttribute("data-card-style", this._config.card_style || "default");
    this._applyColors();
    this._wrapShell = this._wrapEl = this._wrapKey = this._wrapToken = null;
    this._markup = null;
    this._render();
  }

  set hass(hass) {
    ucpSetLang(hass); ucpAttach(this);
    this._hass = hass;
    if (this._onOffStatus() !== this._statusKey) this._applyColors();
    this._render();
  }

  // Icon neben dem Namen: eigenes Icon, sonst das Icon der Entität (dynamisch, z. B. Batteriestand oder Wetterzustand)

  // Elemente mit eigener Funktion lösen keine Tap-Action aus

  // Aktion einer Zone (Icon, Name, State); ist dafür nichts gesetzt, gilt die Aktion der Karte (ausdrücklich "none" bleibt "none")

  // Einfach- und Doppeltippen (Doppeltippen nur wartend, wenn dafür eine Aktion gesetzt ist)

  // Aktion ausführen (zone: card | icon | name | state; kind: tap | double | hold)

  // Popup-Auslöser: öffnet das Popup beim Wechsel der Auslöser-Entität auf den Auslöser-Status (nicht beim Laden der Seite)

  // Popup: Abschnitt (Überschrift = Name) eines Popup-Dashboards als Dialog anzeigen.
  // Aufruf über die Aktion "Navigate" mit navigation_path "popup:<Abschnitt>" oder "popup:<Dashboard>::<Abschnitt>".
  // Einzelne Karte des Abschnitts: Zusatz "#<Nummer>" (1 = erste Karte nach der Überschrift) oder "#<Kartenname>" (name, title, heading oder entity der Karte).
  // Karte, die das aktuell geöffnete Popup besitzt, in dem diese Karte selbst liegt (verschachtelte Popups), sonst null

  connectedCallback() { this._wrapROEl = null; this._roChild = null; this._render(); }
  disconnectedCallback() { this._wrapRO?.disconnect(); this._wrapROEl = null; this._roChild = null; clearInterval(this._detailWatch); this._detailWatch = null; this._detailSig = null; }

  // Wert eines Attributs (mit Einheit, Datumsformat, Windrichtung als Himmelsrichtung)

  _stateText(state = this._state) {
    return state ? (this._hass?.formatEntityState?.(state) ?? state.state) : "—";
  }

  // Zusatzwerte mit Zeitraum (value_mode): Statistik im Zeitraum der Energie-Datumsauswahl (Änderung, Mittelwert, Minimum, Maximum)
  _detailRange() {
    const connection = this._hass?.connection;
    const custom = typeof this._config.collection_key === "string" ? this._config.collection_key.trim() : "";
    const panel = this._hass?.panelUrl || globalThis.location?.pathname.split("/")[1];
    const keys = custom ? [custom.startsWith("_") ? custom : "_" + custom] : panel ? ["_energy_" + panel, "_energy"] : ["_energy"];
    for (const key of keys) {
      const collection = connection?.[key];
      if (!collection || collection.start == null) continue;
      const start = +new Date(collection.start);
      const end = collection.end == null ? Date.now() : +new Date(collection.end);
      if (Number.isFinite(start) && Number.isFinite(end) && end > start) return { start, end, key: [key, start, end].join("/") };
    }
    const day = new Date(); day.setHours(0, 0, 0, 0);
    return { start: +day, end: +day + 86400000, key: "today/" + (+day) };
  }

  _detailPeriodSync() {
    const rows = (Array.isArray(this._config?.detail_entities) ? this._config.detail_entities : [])
      .filter((s) => s && typeof s === "object" && ucpId(s) && !s.attribute && ["change", "mean", "min", "max"].includes(s.value_mode));
    if (!rows.length || !this._hass?.callWS) {
      if (this._detailWatch) { clearInterval(this._detailWatch); this._detailWatch = null; }
      return;
    }
    if (!this._detailWatch) this._detailWatch = setInterval(() => this._detailPeriodSync(), 700);
    const range = this._detailRange();
    const now = Date.now();
    const sig = JSON.stringify([range.key, rows.map((s) => [ucpId(s), s.value_mode])]);
    if (this._detailSig === sig && (range.end <= now || now - this._detailAt < 60000)) return;
    this._detailSig = sig; this._detailAt = now;
    const token = this._detailToken = {};
    const span = range.end - range.start;
    this._hass.callWS({
      type: "recorder/statistics_during_period",
      start_time: new Date(range.start).toISOString(), end_time: new Date(range.end).toISOString(),
      statistic_ids: [...new Set(rows.map(ucpId))],
      period: span <= 2 * 86400000 ? "hour" : span <= 40 * 86400000 ? "day" : "month",
      types: ["change", "mean", "min", "max"],
    }).then((stats) => {
      if (this._detailToken !== token) return;
      const out = {};
      for (const s of rows) {
        const values = (stats?.[ucpId(s)] ?? []).map((r) => r[s.value_mode]).filter((v) => typeof v === "number" && Number.isFinite(v));
        const sum = values.reduce((a, b) => a + b, 0);
        out[ucpId(s) + "|" + s.value_mode] = !values.length ? null : s.value_mode === "change" ? sum : s.value_mode === "mean" ? sum / values.length : s.value_mode === "min" ? Math.min(...values) : Math.max(...values);
      }
      this._detailVals = out;
      this._render();
    }).catch(() => { if (this._detailToken === token) { this._detailVals = {}; this._render(); } });
  }

  _stats(items = []) {
    const c = this._config;
    this._detailPeriodSync();
    const extra = (Array.isArray(c.detail_entities) ? c.detail_entities : []).map((settings) => {
      const id = ucpId(settings);
      const state = this._hass?.states?.[id];
      const attribute = typeof settings?.attribute === "string" ? settings.attribute.trim() : "";
      const attrs = state?.attributes;
      const raw = attribute && attrs && Object.hasOwn(attrs, attribute) ? attrs[attribute] : undefined;
      const mode = !attribute && ["change", "mean", "min", "max"].includes(settings?.value_mode) ? settings.value_mode : "";
      const periodValue = mode ? this._detailVals?.[id + "|" + mode] : undefined;
      const value = mode
        ? (periodValue === undefined ? "…" : periodValue === null ? "—" : [periodValue.toLocaleString(this._hass?.locale?.language, { maximumFractionDigits: 2 }), state?.attributes?.unit_of_measurement].filter(Boolean).join(" "))
        : attribute
        ? ucpFormatDetailDate(raw, settings?.date_format, this._hass?.config?.time_zone, this._hass?.language) ??
           (/^wind_(bearing|direction)$/i.test(attribute) ? ucpCompass(raw) : null) ??
          (raw == null ? "—" : typeof raw === "object" ? JSON.stringify(raw) : [String(raw), ucpAttrUnit(this._hass, state, attribute, raw)].filter(Boolean).join(" "))
        : state ? this._stateText(state) : "—";
      return [state?.attributes?.friendly_name || id, value,
        state?.attributes?.icon || "mdi:chart-box-outline", settings, state, id.split(".")[0] === "media_player" ? "mediaplayer" : id.split(".")[0]];
    }).map((entry, index) => ["e" + index, entry]);
    const builtins = items.map(([label, value, icon]) => {
      const index = (UCP_DETAIL_LABELS[c.card_type] ?? []).indexOf(label);
      const settings = ucpBuiltinDetail(c, index);
      const source = this._hass?.states?.[settings.source];
      const display = source && !["unknown", "unavailable"].includes(source.state) ? this._stateText(source) : value;
      return ["b" + index, [label, display, icon, settings, source ?? this._state, c.card_type]];
    });
    const stats = ucpSortDetails([...builtins, ...extra], c.detail_order).map(([, entry]) => entry).filter(([label, value, , settings]) => label && value != null && value !== "" && settings?.hide !== true);
    if (!stats.length) return "";
    const detailFontSize = ucpNum(c.detail_font_size) || (ucpIsClock(c.card_type) ? ucpNum(c.clock_detail_font_size) : null);
    const fontStyle = detailFontSize > 0 ? ` style="--clock-detail-font-size:${detailFontSize}px"` : "";
    return `<dl class="stats${ucpIsClock(c.card_type) ? " clock-stats" : ""}"${fontStyle}>${stats.map(([label, value, icon, settings, statState, statType]) => {
      const setting = (key) => ucpDetailSetting(c, settings, key);
      const styles = "--detail-align:" + ucpAlign(setting("align")) + ";" + ucpStatStyle(settings, statType, statState);
      const symbol = setting("hide_icon") ? "" : ucpTitleIcon(setting("icon") || icon);
      return `<div class="stat" style="${styles}">${symbol || !setting("hide_name") ? `<dt>${symbol}${setting("hide_name") ? "" : ucpEscape(setting("name") || label)}</dt>` : ""}<dd>${ucpEscape(value)}</dd></div>`;
    }).join("")}</dl>`;
  }

  _render() {
    if (!this._config) return;
    this.toggleAttribute("data-wrapper", true);
    this._renderWrapper();
  }

  // DWD: Laufschrift für zu breite Zeilen (vertikales Layout) und Popover für aufgeklappte Beschreibungen

  // Style-Hülle: bettet eine beliebige Karte (Home Assistant oder Custom) in unseren Rahmen ein; die innere Karte wird transparent, Farben kommen aus dem gewählten Style
  _renderWrapper() {
    const c = this._config;
    if (this._wrapShell !== "wrap") {
      this._wrapShell = "wrap";
      this._wrapEl = null; this._wrapKey = null;
      this._markup = null; this._sizeKey = null;
      this._body.innerHTML = '<ha-card class="ucp-wrap"><div class="ucp-wrap-title" style="display:none"></div><div class="ucp-wrap-inner"></div><div class="ucp-wrap-stats" style="padding:0 12px"></div></ha-card>';
    }
    const inner = this._body.querySelector(".ucp-wrap-inner");
    if (!inner) return;
    // Größenänderung der eingebetteten Karte (z. B. nach dem Laden): Skalierung neu berechnen, damit der Name nicht kurz auf der Zahl sitzt
    if (!this._wrapRO && typeof ResizeObserver === "function") this._wrapRO = new ResizeObserver(() => { this._sizeKey = null; this._wrapSize(); });
    if (this._wrapRO && this._wrapROEl !== inner) { this._wrapRO.disconnect(); this._wrapRO.observe(inner); this._wrapROEl = inner; this._roChild = null; }
    // Eigener Name (optional) über der eingebetteten Karte, unabhängig von deren Status-Schriftgröße
    const tt = this._body.querySelector(".ucp-wrap-title");
    if (tt) {
      const nm = c.name == null ? "" : String(c.name).trim();
      const fsv = String(c.title_font_size ?? "").trim();
      const fs = /^[d.]+$/.test(fsv) ? fsv + "px" : (fsv || "16px");
      const gv = Number(c.name_gap), gap = Number.isFinite(gv) && c.name_gap !== "" && c.name_gap != null ? Math.max(0, gv) : 8;
      const al = ["left", "center", "right"].includes(c.name_align) ? c.name_align : "left";
      if (tt.textContent !== nm) tt.textContent = nm;
      tt.style.cssText = nm ? "padding:10px 12px " + gap + "px;line-height:1.2;font-weight:500;font-size:" + fs + ";text-align:" + al + ";color:" + (c.title_color || "var(--u-text)") : "display:none";
    }
    // Zusatzinformationen (detail_entities) unterhalb der eingebetteten Karte
    const statsBox = this._body.querySelector(".ucp-wrap-stats");
    const isClock = c.wrapped_card?.type === "custom:ha-clock-cover-card";
    const stats = isClock ? "" : this._stats();
    if (statsBox && this._markup !== stats) {
      this._markup = stats;
      statsBox.innerHTML = stats;
      statsBox.style.paddingBottom = stats ? "12px" : "0";
      if (stats) ucpBindTitleIcons(statsBox);
    }
    this.toggleAttribute("data-clock", c.wrapped_card?.type === "custom:ha-clock-cover-card");
    // Uhr-Karte: Zusatzinformationen zeichnet die Uhr selbst (direkt unter der Uhr, Cover liegt dahinter)
    const cfg = isClock ? { ...c.wrapped_card, ...(c.detail_entities ? { detail_entities: c.detail_entities } : {}), ...(c.detail_font_size ? { detail_font_size: c.detail_font_size } : {}) } : c.wrapped_card;
    const key = JSON.stringify(cfg ?? null);
    if (this._wrapKey !== key) {
      this._wrapKey = key;
      this._wrapEl = null;
      const token = this._wrapToken = {};
      if (!cfg || typeof cfg !== "object" || !cfg.type) {
        inner.innerHTML = '<div style="padding:12px;opacity:.7">' + ucpEscape(ucpT("No wrapped card configured.")) + "</div>";
        return;
      }
      (async () => {
        const helpers = await window.loadCardHelpers?.();
        if (!helpers) throw new Error("loadCardHelpers");
        const element = await helpers.createCardElement(cfg);
        if (this._wrapToken !== token) return;
        if (this._hass) element.hass = this._hass;
        inner.replaceChildren(element);
        this._wrapEl = element;
      })().catch((error) => {
        if (this._wrapToken === token) inner.innerHTML = '<div style="padding:12px;opacity:.7">' + ucpEscape(ucpT("Card could not be created:") + " " + (error?.message || "")) + "</div>";
      });
    }
    if (this._wrapEl && this._hass) this._wrapEl.hass = this._hass;
    this._wrapTighten();
  }

  // Innenabstand der eingebetteten Home-Assistant-Karte (.card-content) verringern; die Karte zeichnet ihren Inhalt neu, daher als Stylesheet in ihrer Shadow-DOM
  _wrapSize() {
    const c = this._config, card = this._body?.querySelector("ha-card.ucp-wrap"), inner = this._body?.querySelector(".ucp-wrap-inner");
    if (!card || !inner) return;
    const child = inner.firstElementChild;
    if (this._wrapRO && child && this._roChild !== child) { this._wrapRO.observe(child); this._roChild = child; }
    const sc = Number(c.wrapper_scale), s = Number.isFinite(sc) && sc > 0 ? Math.max(0.3, Math.min(8, sc / 100)) : 1;
    const mw = Number(c.wrapper_max_width), mh = Number(c.wrapper_min_height);
    const keep = c.wrapper_scale_mode === "fixed" && s !== 1;
    const key = [s, c.wrapper_aspect, mw, mh, c.wrapper_valign, keep, child ? 1 : 0].join("|");
    if (this._sizeKey === key && this._sizeChild === child) return;
    this._sizeKey = key; this._sizeChild = child;
    this.style.maxWidth = mw > 0 ? mw + "px" : "";
    this.style.marginInline = mw > 0 ? "auto" : "";
    this.style.display = mw > 0 ? "block" : "";
    const asp = c.wrapper_aspect && c.wrapper_aspect !== "auto" ? c.wrapper_aspect : "";
    card.style.aspectRatio = asp;
    card.style.minHeight = mh > 0 ? mh + "px" : "";
    const fixed = !!asp || mh > 0 || keep;
    card.style.display = fixed ? "flex" : "";
    card.style.flexDirection = fixed ? "column" : "";
    card.style.justifyContent = keep ? "flex-start" : c.wrapper_valign === "center" ? "center" : c.wrapper_valign === "bottom" ? "flex-end" : "";
    card.style.boxSizing = "border-box";
    if (!keep) this._reportEff(1, 1);
    for (const k of ["zoom", "transform", "width", "marginLeft", "transformOrigin", "marginTop", "marginBottom", "flex", "minHeight", "overflow", "display", "alignItems", "justifyContent"]) inner.style[k] = "";
    if (child) for (const k of ["transform", "width", "transformOrigin", "flex"]) child.style[k] = "";
    if (s === 1) return;
    if (keep) {
      // Bereich unter dem Namen: Karte wird dort mittig vergrößert und an dessen Rändern abgeschnitten (Name bleibt frei)
      inner.style.flex = "1 1 auto"; inner.style.minHeight = "0"; inner.style.overflow = "hidden";
      inner.style.display = "flex"; inner.style.alignItems = "center"; inner.style.justifyContent = "center";
      if (child) {
        // Obergrenze: der sichtbare Text (nicht der Kartenrand) füllt höchstens den Bereich unter dem Namen
        child.style.flex = "0 0 auto"; child.style.width = "100%";
        const ink = () => {
          let top = Infinity, bottom = -Infinity, left = Infinity, right = -Infinity;
          const walk = (n, depth) => {
            if (depth > 40) return;
            if (n.nodeType === 3) {
              if (!n.nodeValue.trim()) return;
              const rg = document.createRange(); rg.selectNodeContents(n);
              const b = rg.getBoundingClientRect();
              if (b.width > 0 && b.height > 0) { top = Math.min(top, b.top); bottom = Math.max(bottom, b.bottom); left = Math.min(left, b.left); right = Math.max(right, b.right); }
              return;
            }
            if (n.nodeType !== 1 && n.nodeType !== 11) return;
            if (n.shadowRoot) walk(n.shadowRoot, depth + 1);
            for (const ch of n.childNodes) walk(ch, depth + 1);
          };
          try { walk(child, 0); } catch { /* Messung nicht möglich */ }
          if (!(bottom > top && right > left)) return null;
          const box = child.getBoundingClientRect();
          return { w: right - left, h: bottom - top, dx: (left + right) / 2 - (box.left + box.right) / 2, dy: (top + bottom) / 2 - (box.top + box.bottom) / 2 };
        };
        // Obergrenze: der sichtbare Text (nicht der Kartenrand) füllt höchstens den Bereich unter dem Namen
        const area = inner.getBoundingClientRect();
        const m1 = ink();
        let es = s, dx = 0, dy = 0;
        if (m1) {
          es = Math.min(s, area.height / m1.h, area.width / m1.w);
          child.style.width = (100 / es) + "%";   // Lage des Texts hängt von der Breite ab (z. B. rechtsbündig): nach der Breitenänderung neu messen
          const m2 = ink() || m1;
          dx = m2.dx; dy = m2.dy;
        } else child.style.width = (100 / es) + "%";
        this._reportEff(es, s);
        child.style.transformOrigin = "center center";
        child.style.transform = "translate(" + (-dx * es) + "px," + (-dy * es) + "px) scale(" + es + ")";
      }
      return;
    }
    if (globalThis.CSS?.supports?.("zoom", "1")) inner.style.zoom = String(s);
    else { inner.style.transformOrigin = "top left"; inner.style.transform = "scale(" + s + ")"; inner.style.width = (100 / s) + "%"; }
  }

  _effKey() { const c = this._config; return JSON.stringify([c.wrapped_card, c.name, c.wrapper_scale_mode, c.title_font_size, c.name_gap]); }

  // Wirksame Skalierung (durch die Zellengröße begrenzt) für die Anzeige im Editor ablegen
  _reportEff(es, s) {
    const map = globalThis.__ucpEff || (globalThis.__ucpEff = new Map());
    const key = this._effKey(), next = { eff: Math.round(es * 100), req: Math.round(s * 100) }, old = map.get(key);
    if (old && old.eff === next.eff && old.req === next.req) return;
    map.set(key, next);
    window.dispatchEvent(new CustomEvent("ucp-eff-scale"));
  }

  // Design an eigene Karten weitergeben: Regeln des gewählten Styles (:host([data-card-style="…"]) …) als Stylesheet in die Shadow-DOM der eingebetteten Karte
  _wrapDesign() {
    const root = this._wrapEl?.shadowRoot;
    const tag = this._wrapEl?.localName || "";
    if (!root || !UCP_WRAP_OWN.includes(tag)) return;
    const key = this.getAttribute("data-card-style") || "default";
    if (this._designSheet?.root === root && this._designSheet.key === key) return;
    try {
      const prefix = ':host([data-card-style="' + key + '"])';
      const css = UCP_STYLE.split("\n").filter((line) => line.includes(prefix) && !line.includes("ha-card")).join("\n").split(prefix).join(":host").replace(/--u-bg:[^;]+;/g, "") + "\n.stats { padding-top: 4px; }\nha-card.music-clock .clock-stats { margin-top: 18px; padding-top: 4px; }";
      const sheet = this._designSheet?.root === root ? this._designSheet.sheet : new CSSStyleSheet();
      sheet.replaceSync(css);
      if (this._designSheet?.root !== root) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
      this._designSheet = { root, sheet, key };
    } catch { /* ältere Browser: Design bleibt neutral */ }
  }

  _wrapTighten() {
    this._wrapSize();
    this._wrapDesign();
    const root = this._wrapEl?.shadowRoot;
    if (!root) return;
    const pad = Number(this._config.wrapper_padding);
    const px = Number.isFinite(pad) ? Math.max(0, Math.min(32, pad)) : 4;
    if (this._wrapSheet?.root === root) { if (this._wrapSheet.px === px) return; }
    try {
      const sheet = this._wrapSheet?.root === root ? this._wrapSheet.sheet : new CSSStyleSheet();
      sheet.replaceSync(`.card-content { padding-top: ${px}px; padding-bottom: ${px}px; }`);
      if (this._wrapSheet?.root !== root) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sheet];
      this._wrapSheet = { root, sheet, px };
    } catch { /* ältere Browser: Abstand bleibt */ }
  }

  // WashData: zugehörige Entitäten werden über den Gerätenamen (friendly_name-Präfix) und die Rollenbezeichnung gefunden

  // Pi-hole: Entitäten werden über das friendly_name-Präfix und die Rollenbezeichnung (deutsch/englisch) gefunden

  // DWD-Wetterwarnungen: Sensoren der Integration „Deutscher Wetterdienst (DWD) Weather Warnings"

  // Heller Karten-Hintergrund (dunkle Schrift): helle Tageslicht-Farben

  // Tagesaktivität (BirdNET): Zeilen (Name) x 24 Stunden aus einem Attribut {Name: [24 Werte]}, Zellfarbe nach Anzahl

  // Zeitraum der Karte: ohne Energie-Datumsauswahl die Gesamtstatistik, sonst Summe der Tageswerte aus der Historie

  // BirdNET: drei Tabs (Übersicht, Analysen – Zusammenfassung, Arten – Analysen) auf Basis des Packages birdnet_auswertung

  // Aktive Entitäten: nach Gruppen (Lampen, Fenster …) sortierte Liste dessen, was gerade an/offen ist

  // Chips einer Gruppe: bei „Bereich“ als Beschriftung je Bereich nur ein Chip mit Anzahl; Klick öffnet die Liste der aktiven Entitäten des Bereichs

  // Updates: Liste der update.*-Entitäten mit verfügbarem Update (nur lesen; Tippen öffnet die Details der Entität)

  // Laufschrift: Dauer des Durchlaufs aus der Breite berechnen, damit die Geschwindigkeit (px pro Sekunde) immer gleich bleibt

  // Raum-Dialog der Minimal-Ansicht: Geräte dieses Raums in der Gruppe, bei Lampen/Schaltern mit "Alle ausschalten"

  // Energy Power Flow: Energie-/Leistungsfluss des Hauses als SVG (Netz, PV, Speicher, Verbraucher, E-Auto um den Wechselrichter)
  // Animationen nach jedem Neuaufbau auf dieselbe Zeitbasis legen, damit Schein und Punkte gleichmäßig und im selben Takt laufen
  // Die Karte wird 1:1 in Pixeln gezeichnet (Schrift, Rahmen, Linien skalieren nicht); nur die Abstände zwischen den Spalten passen sich der Kartenbreite an

  // ===== Mediaplayer (inkl. Music-Assistant-Bibliothek) =====

  // Beim Schließen zurück zur Bibliotheksübersicht (beim nächsten Öffnen wird sie neu geladen)

  // Optional: Einträge der Home-Assistant-Medienquelle (media-source://, z. B. Ordner „Medien“) ausblenden

  // Aktuelle Wiedergabeposition (Sekunden), bei laufender Wiedergabe seit der letzten Aktualisierung fortgeschrieben

  // Visualizer wie beim Kartentyp Clock-Music: Balken am unteren Kartenrand, Farben aus dem Cover

  // Suche: bevorzugt media_player/search_media, sonst der Music-Assistant-Dienst music_assistant.search

  // Zeitleiste (Graph, Diagrammtyp "timeline"): je Entität eine Zeile mit Bändern für die Zeiten, in denen sie „an“ ist
  // (Verlauf aus der Datenbank, folgt der Energie-Datumsauswahl); Bandbreite = tatsächliche Laufzeit

  /* --- Power Flow: Energiemodus (Zeitraum der Energie-Datumsauswahl) --- */

  // Alle konfigurierten Energie- und Leistungssensoren der Karte (Leistung wird bei Bedarf per Riemann-Summe integriert)

  // BirdNET: vergangene Tage der Energie-Datumsauswahl aus der Verlaufs-Datenbank (letzter Zustand je Tag, Attribut {Name: [24 Werte]})

}

if (!customElements.get(UCP_EDITOR)) customElements.define(UCP_EDITOR, UltimateCardEditor);
if (!customElements.get(UCP_TAG)) customElements.define(UCP_TAG, UltimateCardPackage);
if (!window.customCards.some((card) => card.type === UCP_TAG)) {
  window.customCards.push({
    type: UCP_TAG,
    name: "HA Style Card",
    description: "Wraps any card in a style (frame, background, shadow, glow) from a shared set of presets.",
    preview: true,
  });
}
})();
