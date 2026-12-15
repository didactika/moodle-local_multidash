var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The colours the theme of the site declares as custom properties on the root of the page, read from its stylesheets, so a
 * theme that adds its own colours offers them too. A colour chosen among them is kept as var: and the name of its property.
 *
 * @module     local_multidash/lib/themecolours
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const VARIABLE_PREFIX = "var:";
const CUSTOM = /^#[0-9a-f]{6}$/i;
const ROOT_SELECTOR = /(^|[\s,>+~(])(:root|html|body)(?![\w-])/;
const VARIABLE = /^--[A-Za-z0-9_-]{1,64}$/;
const KEYWORDS = /^(inherit|initial|unset|revert|revert-layer|transparent|currentcolor)$/i;
const collect = /* @__PURE__ */ __name((rules, names) => {
  for (const rule of Array.from(rules)) {
    const styled = rule;
    if (styled.selectorText === void 0) {
      const grouping = rule;
      if (grouping.cssRules) {
        collect(grouping.cssRules, names);
      }
      continue;
    }
    if (!ROOT_SELECTOR.test(styled.selectorText)) {
      continue;
    }
    for (const property of Array.from(styled.style)) {
      if (VARIABLE.test(property)) {
        names.add(property);
      }
    }
  }
}, "collect");
let catalogue = null;
const themeColours = /* @__PURE__ */ __name(() => {
  if (catalogue === null) {
    const names = /* @__PURE__ */ new Set();
    for (const sheet of Array.from(document.styleSheets)) {
      try {
        collect(sheet.cssRules, names);
      } catch {
        continue;
      }
    }
    const style = window.getComputedStyle(document.documentElement);
    catalogue = [...names].sort().map((name) => ({ name, value: style.getPropertyValue(name).trim() })).filter(({ value }) => value !== "" && !KEYWORDS.test(value) && window.CSS.supports("color", value));
  }
  return catalogue;
}, "themeColours");
const variableOf = /* @__PURE__ */ __name((accent) => {
  const name = accent.startsWith(VARIABLE_PREFIX) ? accent.slice(VARIABLE_PREFIX.length) : "";
  return VARIABLE.test(name) ? name : null;
}, "variableOf");
const isCustom = /* @__PURE__ */ __name((accent) => CUSTOM.test(accent), "isCustom");
const accentValue = /* @__PURE__ */ __name((accent) => {
  const variable = variableOf(accent);
  if (variable) {
    return `var(${variable})`;
  }
  return isCustom(accent) ? accent.toLowerCase() : `var(--bs-${accent}, var(--${accent}))`;
}, "accentValue");
const colourLabel = /* @__PURE__ */ __name((name, text) => {
  const bare = name.replace(/^--(bs-|mds-color-)?/, "");
  const known = /* @__PURE__ */ __name((key) => /^[a-z0-9]+$/.test(key) ? text(`themecolour_${key}`) || text(`accent_${key}`) : "", "known");
  const whole = known(bare.replace(/-/g, ""));
  if (whole) {
    return whole;
  }
  const shade = bare.match(/^([a-z]+)-(\d+)$/);
  const hue = shade ? known(shade[1]) : "";
  if (shade && hue) {
    return `${hue} ${shade[2]}`;
  }
  const words = bare.replace(/-/g, " ").trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}, "colourLabel");
const PALETTE = /^--(?:(?:bs-)?(?!activity)[a-z]+(?:-dark|-\d{2,3})?|mds-color-[a-z]+-\d{2,3})$/;
const MIN_CONTRAST = 1.5;
const DRAWN = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:\s*[,/]\s*([\d.]+)(%?))?\s*\)$/;
const contrastWithWhite = /* @__PURE__ */ __name((drawn) => {
  const match = drawn.match(DRAWN);
  if (!match) {
    return 21;
  }
  const alpha = match[4] === void 0 ? 1 : Number(match[4]) / (match[5] ? 100 : 1);
  const [red, green, blue] = match.slice(1, 4).map((channel) => {
    const value = (Number(channel) * alpha + 255 * (1 - alpha)) / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });
  return 1.05 / (0.2126 * red + 0.7152 * green + 0.0722 * blue + 0.05);
}, "contrastWithWhite");
const offeredColours = /* @__PURE__ */ __name((colours, accents, chosen) => {
  const holder = document.createElement("div");
  holder.className = "lmd";
  holder.hidden = true;
  const probe = document.createElement("span");
  const tiles = accents.map((accent) => {
    const tile = document.createElement("span");
    tile.className = `text-bg-${accent}`;
    return tile;
  });
  holder.append(probe, ...tiles);
  document.body.append(holder);
  const seen = new Set(tiles.map((tile) => window.getComputedStyle(tile).backgroundColor));
  const offered = colours.filter(({ name }) => name === chosen || PALETTE.test(name)).filter(({ name, value }) => {
    probe.style.color = "";
    probe.style.color = value;
    const drawn = window.getComputedStyle(probe).color;
    const keep = name === chosen || !seen.has(drawn) && contrastWithWhite(drawn) >= MIN_CONTRAST;
    seen.add(drawn);
    return keep;
  });
  holder.remove();
  return offered;
}, "offeredColours");
const drawnColour = /* @__PURE__ */ __name((value) => {
  const holder = document.createElement("div");
  holder.className = "lmd";
  holder.hidden = true;
  const probe = document.createElement("span");
  probe.style.color = value;
  holder.append(probe);
  document.body.append(holder);
  const colour = window.getComputedStyle(probe).color;
  holder.remove();
  return colour;
}, "drawnColour");
const hexOf = /* @__PURE__ */ __name((value) => {
  const match = drawnColour(value).match(DRAWN);
  if (!match) {
    return "#000000";
  }
  return "#" + match.slice(1, 4).map((channel) => Math.round(Number(channel)).toString(16).padStart(2, "0")).join("");
}, "hexOf");
const inkOn = /* @__PURE__ */ __name((value) => contrastWithWhite(drawnColour(value)) >= 3 ? "#fff" : "#000", "inkOn");
export {
  VARIABLE_PREFIX,
  accentValue,
  colourLabel,
  hexOf,
  inkOn,
  isCustom,
  offeredColours,
  themeColours,
  variableOf
};
//# sourceMappingURL=themecolours.dev.js.map
