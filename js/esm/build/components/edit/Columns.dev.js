var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * A small drawing of how a section is split: one bar for each column, as wide as the column.
 *
 * @module     local_multidash/components/edit/Columns
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
function Columns({ widths, large = false }) {
  return /* @__PURE__ */ jsxDEV(
    "span",
    {
      className: "d-flex gap-1",
      "data-region": "local_multidash-columns",
      "data-size": large ? "large" : "small",
      "aria-hidden": "true",
      children: widths.map((width, index) => /* @__PURE__ */ jsxDEV("span", { style: { flexGrow: width } }, index, false, {
        fileName: "public/local/multidash/js/esm/src/components/edit/Columns.tsx",
        lineNumber: 22,
        columnNumber: 39
      }, this))
    },
    void 0,
    false,
    {
      fileName: "public/local/multidash/js/esm/src/components/edit/Columns.tsx",
      lineNumber: 20,
      columnNumber: 12
    },
    this
  );
}
__name(Columns, "Columns");
const sameSplit = /* @__PURE__ */ __name((a, b) => a.length === b.length && a.every((width, at) => width === b[at]), "sameSplit");
export {
  Columns as default,
  sameSplit
};
//# sourceMappingURL=Columns.dev.js.map
