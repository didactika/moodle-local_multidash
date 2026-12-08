var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The table of the dashboards of a list, in the order people get them: the name with what it is for, its arrangement, its
 * blocks, who gets it and its status when it is a dashboard of the site and, at the end, the icon buttons of the row with a menu
 * for the rest. An action the row cannot take leaves its place empty, so the buttons of every row line up.
 *
 * @module     local_multidash/components/dashboards/DashboardTable
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useRef } from "react";
import { Icon, Menu, useStableColumns } from "../../ds/ui";
import Audience from "./Audience";
const RowButton = /* @__PURE__ */ __name(({ shown, icon, label, name, busy, onClick, text }) => shown ? /* @__PURE__ */ jsxDEV(
  "button",
  {
    type: "button",
    className: "btn btn-link btn-icon btn-sm",
    disabled: busy,
    title: label,
    "aria-label": `${label}: ${name}`,
    onClick,
    children: /* @__PURE__ */ jsxDEV(Icon, { name: icon, text }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 43,
      columnNumber: 27
    })
  },
  void 0,
  false,
  {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
    lineNumber: 42,
    columnNumber: 7
  }
) : /* @__PURE__ */ jsxDEV("span", { className: "btn btn-icon btn-sm invisible", "aria-hidden": "true" }, void 0, false, {
  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
  lineNumber: 44,
  columnNumber: 7
}), "RowButton");
const DashboardTable = /* @__PURE__ */ __name(({ rows, site, first, last, sortable, busy, actions, caption, text }) => {
  const table = useRef(null);
  useStableColumns(table, rows.length > 0);
  return /* @__PURE__ */ jsxDEV("table", { ref: table, className: "table", children: [
    /* @__PURE__ */ jsxDEV("caption", { className: "visually-hidden", children: caption }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 70,
      columnNumber: 9
    }),
    /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { children: [
      /* @__PURE__ */ jsxDEV("th", { scope: "col", children: text("core_name") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 73,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "d-none d-lg-table-cell", children: text("col_layout") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 74,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "d-none d-md-table-cell", children: text("col_blocks") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 75,
        columnNumber: 17
      }),
      site && /* @__PURE__ */ jsxDEV("th", { scope: "col", children: text("col_audience") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 76,
        columnNumber: 26
      }),
      site && /* @__PURE__ */ jsxDEV("th", { scope: "col", children: text("core_status") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 77,
        columnNumber: 26
      }),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "text-end text-nowrap", "data-column": "actions", children: /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", children: text("core_actions") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 79,
        columnNumber: 21
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 78,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 72,
      columnNumber: 13
    }) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 71,
      columnNumber: 9
    }),
    /* @__PURE__ */ jsxDEV("tbody", { children: rows.map((row) => /* @__PURE__ */ jsxDEV("tr", { "data-id": row.id, children: [
      /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV("span", { className: "d-flex flex-column", children: [
        /* @__PURE__ */ jsxDEV("a", { href: row.viewUrl, className: "fw-bold", children: row.name }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 87,
          columnNumber: 25
        }),
        row.description !== "" && /* @__PURE__ */ jsxDEV("small", { className: "text-muted", children: row.description }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 88,
          columnNumber: 52
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 86,
        columnNumber: 21
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 85,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("td", { className: "d-none d-lg-table-cell", children: row.layoutLabel }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 91,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("td", { className: "d-none d-md-table-cell", children: row.blocks }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 92,
        columnNumber: 17
      }),
      site && /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV(Audience, { row, text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 93,
        columnNumber: 30
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 93,
        columnNumber: 26
      }),
      site && /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV("span", { className: `badge rounded-pill text-bg-${row.enabled ? "success" : "secondary"}`, children: text(row.enabled ? "status_enabled" : "status_disabled") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 95,
        columnNumber: 21
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 94,
        columnNumber: 26
      }),
      /* @__PURE__ */ jsxDEV("td", { className: "text-end text-nowrap", "data-column": "actions", children: [
        /* @__PURE__ */ jsxDEV(
          "a",
          {
            className: "btn btn-link btn-icon btn-sm",
            href: row.editUrl,
            title: text("action_edit"),
            "aria-label": `${text("action_edit")}: ${row.name}`,
            children: /* @__PURE__ */ jsxDEV(Icon, { name: "t/edit", text }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
              lineNumber: 101,
              columnNumber: 76
            })
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 100,
            columnNumber: 21
          }
        ),
        /* @__PURE__ */ jsxDEV(
          RowButton,
          {
            shown: sortable && row.id !== first,
            icon: "t/up",
            label: text("action_moveup"),
            name: row.name,
            busy,
            onClick: () => actions.move(row, -1),
            text
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 102,
            columnNumber: 21
          }
        ),
        /* @__PURE__ */ jsxDEV(
          RowButton,
          {
            shown: sortable && row.id !== last,
            icon: "t/down",
            label: text("action_movedown"),
            name: row.name,
            busy,
            onClick: () => actions.move(row, 1),
            text
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 104,
            columnNumber: 21
          }
        ),
        /* @__PURE__ */ jsxDEV(Menu, { button: /* @__PURE__ */ jsxDEV(Icon, { name: "i/moremenu", text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 106,
          columnNumber: 35
        }), label: `${text("row_more")}: ${row.name}`, place: "end", icon: true, children: (close) => /* @__PURE__ */ jsxDEV(Fragment, { children: [
          site && /* @__PURE__ */ jsxDEV("button", { type: "button", className: "dropdown-item", disabled: busy, onClick: () => {
            close();
            actions.toggle(row);
          }, children: [
            /* @__PURE__ */ jsxDEV(Icon, { name: row.enabled ? "t/hide" : "t/show", text }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
              lineNumber: 112,
              columnNumber: 33
            }),
            " ",
            text(row.enabled ? "action_disable" : "action_enable")
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 108,
            columnNumber: 38
          }),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "dropdown-item", disabled: busy, onClick: () => {
            close();
            actions.duplicate(row);
          }, children: [
            /* @__PURE__ */ jsxDEV(Icon, { name: "t/copy", text }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
              lineNumber: 119,
              columnNumber: 33
            }),
            " ",
            text("action_duplicate")
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 115,
            columnNumber: 29
          }),
          /* @__PURE__ */ jsxDEV("hr", { className: "dropdown-divider" }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 121,
            columnNumber: 29
          }),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "dropdown-item text-danger", disabled: busy, onClick: () => {
            close();
            actions.remove(row);
          }, children: [
            /* @__PURE__ */ jsxDEV(Icon, { name: "t/delete", text }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
              lineNumber: 126,
              columnNumber: 33
            }),
            " ",
            text("action_delete")
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 122,
            columnNumber: 29
          })
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 107,
          columnNumber: 37
        }) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 106,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 99,
        columnNumber: 17
      })
    ] }, row.id, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 84,
      columnNumber: 32
    })) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 83,
      columnNumber: 9
    })
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
    lineNumber: 69,
    columnNumber: 12
  });
}, "DashboardTable");
var DashboardTable_default = DashboardTable;
export {
  DashboardTable_default as default
};
//# sourceMappingURL=DashboardTable.dev.js.map
