var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The search and the filters of a list of dashboards: a chip for each part of the list, with how many dashboards it holds, and
 * the button that clears them.
 *
 * @module     local_multidash/components/dashboards/ListFilters
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { tooltip } from "../../engine/tooltip";
import { Icon, SearchBox } from "../common/ui";
const ListFilters = /* @__PURE__ */ __name(({ scope, filters, status, counts, search, narrowed, onSearch, onFilter, onReset, text }) => /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center justify-content-between gap-3", "data-region": "filters", children: [
  /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center gap-2 flex-grow-1", children: /* @__PURE__ */ jsxDEV(SearchBox, { value: search, onChange: onSearch, label: text(`filter_name_${scope}`), text }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/ListFilters.tsx",
    lineNumber: 36,
    columnNumber: 9
  }) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/ListFilters.tsx",
    lineNumber: 35,
    columnNumber: 5
  }),
  /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center gap-2 flex-shrink-0", children: [
    filters.length > 0 && /* @__PURE__ */ jsxDEV(
      "div",
      {
        className: "d-flex flex-wrap align-items-center gap-2",
        role: "group",
        "aria-label": text(`filter_label_${scope}`),
        "data-region": "chips",
        children: ["", ...filters].map((filter) => {
          const pressed = status === filter;
          return /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: `btn btn-sm btn-outline-secondary rounded-pill${pressed ? " active" : ""}`,
              "aria-pressed": pressed,
              "data-filter": filter || "all",
              onClick: () => onFilter(filter),
              children: [
                filter ? text(`filter_${filter}`) : text("core_all"),
                " ",
                /* @__PURE__ */ jsxDEV("span", { className: "badge rounded-pill text-bg-primary", "data-region": "chip-count", children: counts[filter] ?? 0 }, void 0, false, {
                  fileName: "public/local/multidash/js/esm/src/components/dashboards/ListFilters.tsx",
                  lineNumber: 47,
                  columnNumber: 21
                })
              ]
            },
            filter || "all",
            true,
            {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/ListFilters.tsx",
              lineNumber: 43,
              columnNumber: 24
            }
          );
        })
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ListFilters.tsx",
        lineNumber: 39,
        columnNumber: 32
      }
    ),
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: `btn btn-link btn-icon${narrowed ? " text-primary" : ""}`,
        "data-action": "clearfilters",
        disabled: !narrowed,
        ref: tooltip,
        "aria-label": text("filters_reset"),
        onClick: onReset,
        children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/reload", text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/ListFilters.tsx",
          lineNumber: 53,
          columnNumber: 13
        })
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ListFilters.tsx",
        lineNumber: 51,
        columnNumber: 9
      }
    )
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/ListFilters.tsx",
    lineNumber: 38,
    columnNumber: 5
  })
] }, void 0, true, {
  fileName: "public/local/multidash/js/esm/src/components/dashboards/ListFilters.tsx",
  lineNumber: 34,
  columnNumber: 7
}), "ListFilters");
var ListFilters_default = ListFilters;
export {
  ListFilters_default as default
};
//# sourceMappingURL=ListFilters.dev.js.map
