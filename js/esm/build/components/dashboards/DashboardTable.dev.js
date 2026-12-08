var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The table of the dashboards of a list: the name with what it is for, whose it is in the list of every dashboard, its layout,
 * its blocks, who sees it and its status, and at the end the icon buttons of the row, each in the colour of what it does (edit
 * in the primary colour, preview in blue, who sees it in green, delete in red), with a menu for the rest. An action the row
 * cannot take leaves its place empty, so the buttons of every row line up.
 *
 * @module     local_multidash/components/dashboards/DashboardTable
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useRef } from "react";
import { Icon, Menu, useStableColumns } from "../common/ui";
import Audience from "./Audience";
import { tooltip } from "../../engine/tooltip";
const Gap = /* @__PURE__ */ __name(() => /* @__PURE__ */ jsxDEV("span", { className: "btn btn-icon btn-sm invisible", "aria-hidden": "true" }, void 0, false, {
  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
  lineNumber: 30,
  columnNumber: 19
}), "Gap");
const RowLink = /* @__PURE__ */ __name(({ url, icon, tone, label, name, text }) => url ? /* @__PURE__ */ jsxDEV(
  "a",
  {
    className: `btn btn-link btn-icon btn-sm text-${tone}`,
    href: url,
    ref: tooltip,
    "aria-label": `${label}: ${name}`,
    "data-action": icon,
    children: /* @__PURE__ */ jsxDEV(Icon, { name: icon, text }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 47,
      columnNumber: 28
    })
  },
  void 0,
  false,
  {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
    lineNumber: 46,
    columnNumber: 7
  }
) : /* @__PURE__ */ jsxDEV(Gap, {}, void 0, false, {
  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
  lineNumber: 48,
  columnNumber: 7
}), "RowLink");
const RowButton = /* @__PURE__ */ __name(({ shown, icon, tone = "", label, name, busy, onClick, text }) => shown ? /* @__PURE__ */ jsxDEV(
  "button",
  {
    type: "button",
    className: `btn btn-link btn-icon btn-sm${tone ? ` text-${tone}` : ""}`,
    disabled: busy,
    ref: tooltip,
    "aria-label": `${label}: ${name}`,
    onClick,
    children: /* @__PURE__ */ jsxDEV(Icon, { name: icon, text }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 67,
      columnNumber: 27
    })
  },
  void 0,
  false,
  {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
    lineNumber: 66,
    columnNumber: 7
  }
) : /* @__PURE__ */ jsxDEV(Gap, {}, void 0, false, {
  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
  lineNumber: 68,
  columnNumber: 7
}), "RowButton");
const DashboardTable = /* @__PURE__ */ __name(({ rows, scope, first, last, sortable, busy, actions, caption, text }) => {
  const table = useRef(null);
  useStableColumns(table, rows.length > 0);
  const all = scope === "all";
  const own = scope === "own";
  return /* @__PURE__ */ jsxDEV("table", { ref: table, className: "table table-hover", children: [
    /* @__PURE__ */ jsxDEV("caption", { className: "visually-hidden", children: caption }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 96,
      columnNumber: 9
    }),
    /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { children: [
      /* @__PURE__ */ jsxDEV("th", { scope: "col", children: text("core_name") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 99,
        columnNumber: 17
      }),
      all && /* @__PURE__ */ jsxDEV("th", { scope: "col", children: text("col_owner") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 100,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "d-none d-xl-table-cell", children: text("col_layout") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 101,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "d-none d-xl-table-cell text-end", children: text("col_blocks") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 102,
        columnNumber: 17
      }),
      !own && /* @__PURE__ */ jsxDEV("th", { scope: "col", children: text("col_audience") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 103,
        columnNumber: 26
      }),
      !own && /* @__PURE__ */ jsxDEV("th", { scope: "col", children: text("core_status") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 104,
        columnNumber: 26
      }),
      all && /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "d-none d-xl-table-cell", children: text("col_modified") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 105,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "table-actions", children: /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", children: text("core_actions") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 106,
        columnNumber: 59
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 106,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 98,
      columnNumber: 13
    }) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 97,
      columnNumber: 9
    }),
    /* @__PURE__ */ jsxDEV("tbody", { children: rows.map((row) => /* @__PURE__ */ jsxDEV("tr", { "data-id": row.id, children: [
      /* @__PURE__ */ jsxDEV("th", { scope: "row", className: "text-start", children: /* @__PURE__ */ jsxDEV("span", { className: "d-flex align-items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("span", { className: `icon-box p-1 text-${row.site ? "info" : "success"}`, children: /* @__PURE__ */ jsxDEV(Icon, { name: row.site ? "i/dashboard" : "i/user", text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 114,
          columnNumber: 29
        }) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 113,
          columnNumber: 25
        }),
        /* @__PURE__ */ jsxDEV("span", { className: "d-flex flex-column align-items-start", "data-region": "row-name", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "d-flex align-items-center gap-2 mw-100", children: [
            /* @__PURE__ */ jsxDEV("a", { href: row.viewUrl, className: "fw-bold text-truncate", children: row.name }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
              lineNumber: 118,
              columnNumber: 33
            }),
            row.standard && /* @__PURE__ */ jsxDEV("span", { className: "badge badge-soft rounded-pill text-bg-info", children: text("badge_standard") }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
              lineNumber: 119,
              columnNumber: 50
            })
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 117,
            columnNumber: 29
          }),
          row.description !== "" && /* @__PURE__ */ jsxDEV("span", { className: "small text-muted fw-normal text-truncate mw-100", children: row.description }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 121,
            columnNumber: 56
          })
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 116,
          columnNumber: 25
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 112,
        columnNumber: 21
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 111,
        columnNumber: 17
      }),
      all && /* @__PURE__ */ jsxDEV("td", { children: row.site ? /* @__PURE__ */ jsxDEV("span", { className: "badge badge-soft rounded-pill text-bg-primary", children: text("owner_site") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 126,
        columnNumber: 23
      }) : /* @__PURE__ */ jsxDEV("span", { className: "d-inline-flex align-items-center gap-2 text-nowrap", children: [
        /* @__PURE__ */ jsxDEV("span", { "data-region": "avatar", "aria-hidden": "true", children: row.owner.trim().charAt(0).toUpperCase() }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 128,
          columnNumber: 25
        }),
        row.owner
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 127,
        columnNumber: 23
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 125,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("td", { className: "d-none d-xl-table-cell small", children: row.layoutLabel }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 130,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("td", { className: "d-none d-xl-table-cell text-end", children: row.blocks }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 131,
        columnNumber: 17
      }),
      !own && /* @__PURE__ */ jsxDEV("td", { children: row.site ? /* @__PURE__ */ jsxDEV(Audience, { row, text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 132,
        columnNumber: 42
      }) : /* @__PURE__ */ jsxDEV("span", { className: "small text-muted", children: text("audience_owner_only") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 132,
        columnNumber: 79
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 132,
        columnNumber: 26
      }),
      !own && /* @__PURE__ */ jsxDEV("td", { children: /* @__PURE__ */ jsxDEV("span", { className: `badge badge-soft rounded-pill text-bg-${row.enabled ? "success" : "secondary"}`, children: text(row.enabled ? "status_enabled" : "status_disabled") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 135,
        columnNumber: 21
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 134,
        columnNumber: 26
      }),
      all && /* @__PURE__ */ jsxDEV("td", { className: "d-none d-xl-table-cell text-nowrap", children: row.modified }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 139,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("td", { className: "table-actions", children: [
        /* @__PURE__ */ jsxDEV(
          RowLink,
          {
            url: row.canEdit ? row.editUrl : "",
            icon: "t/edit",
            tone: "primary",
            label: text("action_edit"),
            name: row.name,
            text
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 141,
            columnNumber: 21
          }
        ),
        /* @__PURE__ */ jsxDEV(
          RowLink,
          {
            url: row.viewUrl,
            icon: "t/preview",
            tone: "info",
            label: text("action_preview"),
            name: row.name,
            text
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 143,
            columnNumber: 21
          }
        ),
        !own && /* @__PURE__ */ jsxDEV(
          RowLink,
          {
            url: row.site && row.canAssign ? row.audienceUrl : "",
            icon: "i/users",
            tone: "success",
            label: text("action_audience"),
            name: row.name,
            text
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 145,
            columnNumber: 30
          }
        ),
        !all && /* @__PURE__ */ jsxDEV(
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
            lineNumber: 147,
            columnNumber: 30
          }
        ),
        !all && /* @__PURE__ */ jsxDEV(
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
            lineNumber: 149,
            columnNumber: 30
          }
        ),
        all ? /* @__PURE__ */ jsxDEV(
          RowButton,
          {
            shown: row.canDelete,
            icon: "t/delete",
            tone: "danger",
            label: text("action_delete"),
            name: row.name,
            busy,
            onClick: () => actions.remove(row),
            text
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 152,
            columnNumber: 27
          }
        ) : /* @__PURE__ */ jsxDEV(
          Menu,
          {
            button: /* @__PURE__ */ jsxDEV(Icon, { name: "i/moremenu", text }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
              lineNumber: 154,
              columnNumber: 41
            }),
            label: `${text("row_more")}: ${row.name}`,
            place: "end",
            icon: true,
            children: (close) => /* @__PURE__ */ jsxDEV(Fragment, { children: [
              row.canToggle && /* @__PURE__ */ jsxDEV(
                "button",
                {
                  type: "button",
                  className: "dropdown-item",
                  disabled: busy,
                  onClick: () => {
                    close();
                    actions.toggle(row);
                  },
                  children: [
                    /* @__PURE__ */ jsxDEV(Icon, { name: row.enabled ? "t/hide" : "t/show", text }, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                      lineNumber: 162,
                      columnNumber: 37
                    }),
                    " ",
                    text(row.enabled ? "action_disable" : "action_enable")
                  ]
                },
                void 0,
                true,
                {
                  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                  lineNumber: 157,
                  columnNumber: 51
                }
              ),
              row.canDuplicate && /* @__PURE__ */ jsxDEV("button", { type: "button", className: "dropdown-item", disabled: busy, onClick: () => {
                close();
                actions.duplicate(row);
              }, children: [
                /* @__PURE__ */ jsxDEV(Icon, { name: "t/copy", text }, void 0, false, {
                  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                  lineNumber: 169,
                  columnNumber: 37
                }),
                " ",
                text("action_duplicate")
              ] }, void 0, true, {
                fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                lineNumber: 165,
                columnNumber: 54
              }),
              row.canDelete && /* @__PURE__ */ jsxDEV(Fragment, { children: [
                /* @__PURE__ */ jsxDEV("hr", { className: "dropdown-divider" }, void 0, false, {
                  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                  lineNumber: 172,
                  columnNumber: 37
                }),
                /* @__PURE__ */ jsxDEV("button", { type: "button", className: "dropdown-item text-danger", disabled: busy, onClick: () => {
                  close();
                  actions.remove(row);
                }, children: [
                  /* @__PURE__ */ jsxDEV(Icon, { name: "t/delete", text }, void 0, false, {
                    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                    lineNumber: 177,
                    columnNumber: 41
                  }),
                  " ",
                  text("action_delete")
                ] }, void 0, true, {
                  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                  lineNumber: 173,
                  columnNumber: 37
                })
              ] }, void 0, true, {
                fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                lineNumber: 171,
                columnNumber: 51
              })
            ] }, void 0, true, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
              lineNumber: 156,
              columnNumber: 41
            })
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 154,
            columnNumber: 27
          }
        )
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 140,
        columnNumber: 17
      })
    ] }, row.id, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 110,
      columnNumber: 32
    })) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 109,
      columnNumber: 9
    })
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
    lineNumber: 95,
    columnNumber: 12
  });
}, "DashboardTable");
var DashboardTable_default = DashboardTable;
export {
  DashboardTable_default as default
};
//# sourceMappingURL=DashboardTable.dev.js.map
