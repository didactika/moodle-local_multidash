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
const searchColours = /* @__PURE__ */ __name((colours, query) => {
  const words = query.toLowerCase().replace(/-/g, " ").split(/\s+/).filter(Boolean);
  return colours.filter(({ name, value }) => {
    const haystack = `${name.replace(/-/g, " ")} ${value}`.toLowerCase();
    return words.every((word) => haystack.includes(word));
  });
}, "searchColours");
const variableOf = /* @__PURE__ */ __name((accent) => {
  const name = accent.startsWith(VARIABLE_PREFIX) ? accent.slice(VARIABLE_PREFIX.length) : "";
  return VARIABLE.test(name) ? name : null;
}, "variableOf");
const colourLabel = /* @__PURE__ */ __name((name) => name.replace(/^--(bs-)?/, "").replace(/-/g, " "), "colourLabel");
export {
  VARIABLE_PREFIX,
  colourLabel,
  searchColours,
  themeColours,
  variableOf
};
//# sourceMappingURL=themecolours.dev.js.map
