var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The head of a list of dashboards: what the list is and its actions, each one shown only to whoever can use it.
 *
 * @module     local_multidash/components/dashboards/ListHeader
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { Icon } from "../common/ui";
const ListHeader = /* @__PURE__ */ __name(({ scope, urls, exportUrl, canImport, importButton, busy, onImport, onExport, text }) => /* @__PURE__ */ jsxDEV("header", { "data-region": "page-header", className: "d-flex flex-column gap-3 pb-3 border-bottom", children: /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center justify-content-between gap-3", children: [
  /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center gap-3", children: [
    /* @__PURE__ */ jsxDEV("span", { className: "icon-box p-3", children: /* @__PURE__ */ jsxDEV(Icon, { name: scope === "all" ? "i/report" : "i/dashboard", text }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
      lineNumber: 37,
      columnNumber: 17
    }) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
      lineNumber: 36,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV("p", { className: "text-muted mb-0", children: text(`list_subtitle_${scope}`) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
      lineNumber: 39,
      columnNumber: 13
    })
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
    lineNumber: 35,
    columnNumber: 9
  }),
  /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center gap-2", children: [
    urls.home && /* @__PURE__ */ jsxDEV("a", { className: "btn btn-outline-secondary", href: urls.home, children: [
      /* @__PURE__ */ jsxDEV(Icon, { name: "i/dashboard", text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
        lineNumber: 43,
        columnNumber: 17
      }),
      " ",
      text("back_to_dashboard")
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
      lineNumber: 42,
      columnNumber: 27
    }),
    canImport && /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "btn btn-outline-secondary",
        "data-action": "import",
        ref: importButton,
        disabled: busy,
        onClick: onImport,
        children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-success", children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/import", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
            lineNumber: 47,
            columnNumber: 48
          }) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
            lineNumber: 47,
            columnNumber: 17
          }),
          " ",
          text("action_import")
        ]
      },
      void 0,
      true,
      {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
        lineNumber: 45,
        columnNumber: 27
      }
    ),
    exportUrl && /* @__PURE__ */ jsxDEV(
      "a",
      {
        className: "btn btn-outline-secondary",
        "data-action": "export",
        href: exportUrl,
        onClick: onExport && ((event) => {
          event.preventDefault();
          event.currentTarget.focus();
          onExport();
        }),
        children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-info", children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/export", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
            lineNumber: 56,
            columnNumber: 45
          }) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
            lineNumber: 56,
            columnNumber: 17
          }),
          " ",
          text("action_export_all")
        ]
      },
      void 0,
      true,
      {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
        lineNumber: 49,
        columnNumber: 27
      }
    ),
    urls.create && /* @__PURE__ */ jsxDEV("a", { className: "btn btn-primary", href: urls.create, children: [
      /* @__PURE__ */ jsxDEV(Icon, { name: "t/add", text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
        lineNumber: 59,
        columnNumber: 17
      }),
      " ",
      text("new_dashboard")
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
      lineNumber: 58,
      columnNumber: 29
    })
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
    lineNumber: 41,
    columnNumber: 9
  })
] }, void 0, true, {
  fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
  lineNumber: 34,
  columnNumber: 5
}) }, void 0, false, {
  fileName: "public/local/multidash/js/esm/src/components/dashboards/ListHeader.tsx",
  lineNumber: 33,
  columnNumber: 7
}), "ListHeader");
var ListHeader_default = ListHeader;
export {
  ListHeader_default as default
};
//# sourceMappingURL=ListHeader.dev.js.map
