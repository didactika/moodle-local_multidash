var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The place under a section where a new one goes: a line with a button that opens the splits the new section can start
 * with. Choosing one adds the section.
 *
 * @module     local_multidash/components/edit/InsertSection
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { Icon, Menu } from "../common/ui";
import { SplitItems } from "./SectionTools";
function InsertSection({ presets, full, busy, onInsert, text }) {
  return /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center gap-3 my-2", "data-region": "local_multidash-insert-line", children: [
    /* @__PURE__ */ jsxDEV("hr", { className: "flex-grow-1 my-0" }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/InsertSection.tsx",
      lineNumber: 32,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(
      Menu,
      {
        name: "insert",
        buttonClass: "btn btn-outline-secondary btn-sm rounded-pill",
        disabled: busy || full,
        label: full ? text("insert_full") : text("action_section_add"),
        button: /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: "t/add", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/InsertSection.tsx",
            lineNumber: 38,
            columnNumber: 23
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: text("action_section_add") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/InsertSection.tsx",
            lineNumber: 38,
            columnNumber: 56
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/edit/InsertSection.tsx",
          lineNumber: 38,
          columnNumber: 21
        }, this),
        children: (close) => /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV("h6", { className: "dropdown-header", children: text("insert_title") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/InsertSection.tsx",
            lineNumber: 41,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(SplitItems, { presets, text, onChoose: (widths) => {
            close();
            onInsert(widths);
          } }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/InsertSection.tsx",
            lineNumber: 42,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/edit/InsertSection.tsx",
          lineNumber: 40,
          columnNumber: 25
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/edit/InsertSection.tsx",
        lineNumber: 33,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("hr", { className: "flex-grow-1 my-0" }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/InsertSection.tsx",
      lineNumber: 48,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/edit/InsertSection.tsx",
    lineNumber: 31,
    columnNumber: 12
  }, this);
}
__name(InsertSection, "InsertSection");
export {
  InsertSection as default
};
//# sourceMappingURL=InsertSection.dev.js.map
