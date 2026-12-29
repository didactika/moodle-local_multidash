var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The table of the dashboards of a list: in the lists that have an order, a handle to drag each dashboard to its place; the
 * name with what it is for, whose it is in the list of every dashboard, its layout,
 * its blocks, who sees it and its status, and at the end the icon buttons of the row, each in the colour of what it does (edit
 * in the primary colour, preview in blue, who sees it in green, delete in red), with a menu for the rest. An action the row
 * cannot take leaves its place empty, so the buttons of every row line up.
 *
 * @module     local_multidash/components/dashboards/DashboardTable
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useRef } from "react";
import { Icon, Menu, useStableColumns } from "../common/ui";
import Audience from "./Audience";
import { stepOf } from "../../engine/dragsort";
import { tooltip } from "../../engine/tooltip";
const Owner = /* @__PURE__ */ __name(({ row, under, text }) => {
  if (row.site) {
    return /* @__PURE__ */ jsxDEV("span", { className: "badge badge-soft rounded-pill text-bg-primary", children: text("owner_site") }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 45,
      columnNumber: 16
    });
  }
  const avatar = /* @__PURE__ */ jsxDEV("span", { "data-region": "avatar", "aria-hidden": "true", children: row.owner.trim().charAt(0).toUpperCase() }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
    lineNumber: 47,
    columnNumber: 20
  });
  return under ? /* @__PURE__ */ jsxDEV("span", { className: "d-inline-flex align-items-center gap-2 small fw-normal mw-100", children: [
    avatar,
    /* @__PURE__ */ jsxDEV("span", { className: "text-truncate", children: row.owner }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 50,
      columnNumber: 21
    })
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
    lineNumber: 49,
    columnNumber: 11
  }) : /* @__PURE__ */ jsxDEV("span", { className: "d-inline-flex align-items-center gap-2 text-nowrap", children: [
    avatar,
    row.owner
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
    lineNumber: 52,
    columnNumber: 11
  });
}, "Owner");
const rowAction = /* @__PURE__ */ __name((tone = "") => `btn btn-${tone || "secondary"} btn-tonal btn-icon btn-sm`, "rowAction");
const Disabled = /* @__PURE__ */ __name(({ icon, tone, label, name, text, className = "" }) => /* @__PURE__ */ jsxDEV(
  "button",
  {
    type: "button",
    disabled: true,
    "aria-label": `${label}: ${name}`,
    className: `${rowAction(tone)}${className ? ` ${className}` : ""}`,
    children: /* @__PURE__ */ jsxDEV(Icon, { name: icon, text }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 79,
      columnNumber: 5
    })
  },
  void 0,
  false,
  {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
    lineNumber: 77,
    columnNumber: 7
  }
), "Disabled");
const RowLink = /* @__PURE__ */ __name(({ url, icon, tone, label, name, text, className = "" }) => url ? /* @__PURE__ */ jsxDEV(
  "a",
  {
    className: `${rowAction(tone)}${className ? ` ${className}` : ""}`,
    href: url,
    ref: tooltip,
    "aria-label": `${label}: ${name}`,
    "data-action": icon,
    children: /* @__PURE__ */ jsxDEV(Icon, { name: icon, text }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 99,
      columnNumber: 61
    })
  },
  void 0,
  false,
  {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
    lineNumber: 98,
    columnNumber: 7
  }
) : /* @__PURE__ */ jsxDEV(Disabled, { icon, tone, label, name, text, className }, void 0, false, {
  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
  lineNumber: 100,
  columnNumber: 7
}), "RowLink");
const RowButton = /* @__PURE__ */ __name(({ shown, icon, tone = "", label, name, busy, onClick, text }) => shown ? /* @__PURE__ */ jsxDEV(
  "button",
  {
    type: "button",
    className: rowAction(tone),
    disabled: busy,
    ref: tooltip,
    "aria-label": `${label}: ${name}`,
    onClick: (event) => onClick(event.currentTarget),
    children: /* @__PURE__ */ jsxDEV(Icon, { name: icon, text }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 119,
      columnNumber: 59
    })
  },
  void 0,
  false,
  {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
    lineNumber: 118,
    columnNumber: 7
  }
) : /* @__PURE__ */ jsxDEV(Disabled, { icon, tone, label, name, text }, void 0, false, {
  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
  lineNumber: 120,
  columnNumber: 7
}), "RowButton");
const DashboardTable = /* @__PURE__ */ __name(({ rows, scope, sortable, dragging, busy, actions, caption, text }) => {
  const table = useRef(null);
  useStableColumns(table, rows.length > 0);
  const all = scope === "all";
  const own = scope === "own";
  return /* @__PURE__ */ jsxDEV("table", { ref: table, className: "table table-hover", children: [
    /* @__PURE__ */ jsxDEV("caption", { className: "visually-hidden", children: caption }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 147,
      columnNumber: 9
    }),
    /* @__PURE__ */ jsxDEV("thead", { children: /* @__PURE__ */ jsxDEV("tr", { children: [
      !all && /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "table-handle", children: /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", children: text("col_order") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 150,
        columnNumber: 67
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 150,
        columnNumber: 26
      }),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", children: text("core_name") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 151,
        columnNumber: 17
      }),
      all && /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "d-none d-lg-table-cell", children: text("col_owner") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 152,
        columnNumber: 25
      }),
      !all && /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "d-none d-xl-table-cell", children: text("col_layout") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 153,
        columnNumber: 26
      }),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "d-none d-xl-table-cell", children: text("col_blocks") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 154,
        columnNumber: 17
      }),
      !own && /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "d-none d-md-table-cell", children: text("col_audience") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 155,
        columnNumber: 26
      }),
      !own && /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "d-none d-sm-table-cell", children: text("core_status") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 156,
        columnNumber: 26
      }),
      all && /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "d-none d-xl-table-cell", children: text("col_modified") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 157,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("th", { scope: "col", className: "table-actions", children: /* @__PURE__ */ jsxDEV("span", { className: "visually-hidden", children: text("core_actions") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 158,
        columnNumber: 59
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 158,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 149,
      columnNumber: 13
    }) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 148,
      columnNumber: 9
    }),
    /* @__PURE__ */ jsxDEV("tbody", { children: rows.map((row, index) => /* @__PURE__ */ jsxDEV("tr", { "data-id": row.id, "data-dragging": dragging === row.id ? "1" : void 0, children: [
      !all && /* @__PURE__ */ jsxDEV("td", { className: "table-handle", children: /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "btn btn-link btn-icon btn-sm",
          "data-region": "row-handle",
          ref: tooltip,
          "aria-label": text("action_drag", row.name),
          disabled: busy || !sortable || rows.length < 2,
          onPointerDown: (event) => actions.drag(row, event),
          onKeyDown: (event) => {
            const places = stepOf(event.key);
            if (places !== 0) {
              event.preventDefault();
              if (index + places >= 0 && index + places < rows.length) {
                actions.move(row, places);
              }
            }
          },
          children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/dragdrop", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 176,
            columnNumber: 25
          })
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 164,
          columnNumber: 21
        }
      ) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 163,
        columnNumber: 26
      }),
      /* @__PURE__ */ jsxDEV("th", { scope: "row", className: "text-start", children: /* @__PURE__ */ jsxDEV("span", { className: "d-flex flex-column align-items-start", "data-region": "row-name", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "d-flex align-items-center mw-100", children: [
          /* @__PURE__ */ jsxDEV("a", { href: row.viewUrl, className: "fw-bold text-truncate", children: row.name }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 182,
            columnNumber: 29
          }),
          row.standard && /* @__PURE__ */ jsxDEV("span", { className: "badge badge-soft rounded-pill text-bg-info", children: text("badge_standard") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 183,
            columnNumber: 46
          })
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 181,
          columnNumber: 25
        }),
        row.description !== "" && /* @__PURE__ */ jsxDEV("span", { className: "small text-muted fw-normal text-truncate mw-100", children: row.description }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 187,
          columnNumber: 52
        }),
        all && /* @__PURE__ */ jsxDEV("span", { className: "d-lg-none mt-1 mw-100", children: /* @__PURE__ */ jsxDEV(Owner, { row, under: true, text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 190,
          columnNumber: 73
        }) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 190,
          columnNumber: 33
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 180,
        columnNumber: 21
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 179,
        columnNumber: 17
      }),
      all && /* @__PURE__ */ jsxDEV("td", { className: "d-none d-lg-table-cell", children: /* @__PURE__ */ jsxDEV(Owner, { row, under: false, text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 193,
        columnNumber: 64
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 193,
        columnNumber: 25
      }),
      !all && /* @__PURE__ */ jsxDEV("td", { className: "d-none d-xl-table-cell", children: row.layoutLabel }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 194,
        columnNumber: 26
      }),
      /* @__PURE__ */ jsxDEV("td", { className: "d-none d-xl-table-cell", children: row.blocks }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 195,
        columnNumber: 17
      }),
      !own && /* @__PURE__ */ jsxDEV("td", { className: "d-none d-md-table-cell", children: row.site ? /* @__PURE__ */ jsxDEV(Audience, { row, text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 196,
        columnNumber: 77
      }) : /* @__PURE__ */ jsxDEV("span", { className: "badge badge-soft rounded-pill text-bg-secondary", children: [
        /* @__PURE__ */ jsxDEV(Icon, { name: "i/user", text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
          lineNumber: 198,
          columnNumber: 25
        }),
        " ",
        text("audience_owner_only")
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 197,
        columnNumber: 23
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 196,
        columnNumber: 26
      }),
      !own && /* @__PURE__ */ jsxDEV("td", { className: "d-none d-sm-table-cell", children: /* @__PURE__ */ jsxDEV("span", { className: `badge badge-soft rounded-pill text-bg-${row.enabled ? "success" : "secondary"}`, children: text(row.enabled ? "status_enabled" : "status_disabled") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 201,
        columnNumber: 21
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 200,
        columnNumber: 26
      }),
      all && /* @__PURE__ */ jsxDEV("td", { className: "d-none d-xl-table-cell text-nowrap", children: row.modified }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 205,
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
            lineNumber: 207,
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
            className: "d-none d-sm-inline-flex",
            text
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 209,
            columnNumber: 21
          }
        ),
        !own && /* @__PURE__ */ jsxDEV(
          RowButton,
          {
            shown: row.site && row.canAssign,
            icon: "i/users",
            tone: "success",
            label: text("action_audience"),
            name: row.name,
            busy,
            onClick: (button) => actions.audience(row, button),
            text
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 212,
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
            lineNumber: 216,
            columnNumber: 27
          }
        ) : /* @__PURE__ */ jsxDEV(
          Menu,
          {
            button: /* @__PURE__ */ jsxDEV(Icon, { name: "i/moremenu", text }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
              lineNumber: 219,
              columnNumber: 41
            }),
            label: `${text("row_more")}: ${row.name}`,
            place: "end",
            icon: true,
            buttonClass: rowAction(),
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
                    /* @__PURE__ */ jsxDEV("span", { className: `icon-box p-1 text-${row.enabled ? "secondary" : "success"}`, children: /* @__PURE__ */ jsxDEV(Icon, { name: row.enabled ? "t/hide" : "t/show", text }, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                      lineNumber: 228,
                      columnNumber: 41
                    }) }, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                      lineNumber: 227,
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
                  lineNumber: 222,
                  columnNumber: 51
                }
              ),
              row.canDuplicate && /* @__PURE__ */ jsxDEV(
                "button",
                {
                  type: "button",
                  className: "dropdown-item",
                  disabled: busy,
                  onClick: () => {
                    close();
                    actions.duplicate(row);
                  },
                  children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "icon-box p-1 text-info", children: /* @__PURE__ */ jsxDEV(Icon, { name: "t/copy", text }, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                      lineNumber: 237,
                      columnNumber: 78
                    }) }, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                      lineNumber: 237,
                      columnNumber: 37
                    }),
                    " ",
                    text("action_duplicate")
                  ]
                },
                void 0,
                true,
                {
                  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                  lineNumber: 232,
                  columnNumber: 54
                }
              ),
              actions.exportUrl(row) !== "" && /* @__PURE__ */ jsxDEV(
                "a",
                {
                  className: "dropdown-item",
                  href: actions.exportUrl(row),
                  "data-action": "export-row",
                  onClick: (event) => {
                    close();
                    if (row.people) {
                      event.preventDefault();
                      actions.confirmExport(row);
                    }
                  },
                  children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "icon-box p-1 text-primary", children: /* @__PURE__ */ jsxDEV(Icon, { name: "t/download", text }, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                      lineNumber: 248,
                      columnNumber: 81
                    }) }, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                      lineNumber: 248,
                      columnNumber: 37
                    }),
                    " ",
                    text("action_export")
                  ]
                },
                void 0,
                true,
                {
                  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                  lineNumber: 240,
                  columnNumber: 67
                }
              ),
              row.canDelete && /* @__PURE__ */ jsxDEV(Fragment, { children: [
                /* @__PURE__ */ jsxDEV("hr", { className: "dropdown-divider" }, void 0, false, {
                  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                  lineNumber: 252,
                  columnNumber: 37
                }),
                /* @__PURE__ */ jsxDEV("button", { type: "button", className: "dropdown-item text-danger", disabled: busy, onClick: () => {
                  close();
                  actions.remove(row);
                }, children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "icon-box p-1 text-danger", children: /* @__PURE__ */ jsxDEV(Icon, { name: "t/delete", text }, void 0, false, {
                    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                    lineNumber: 257,
                    columnNumber: 84
                  }) }, void 0, false, {
                    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                    lineNumber: 257,
                    columnNumber: 41
                  }),
                  " ",
                  text("action_delete")
                ] }, void 0, true, {
                  fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                  lineNumber: 253,
                  columnNumber: 37
                })
              ] }, void 0, true, {
                fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
                lineNumber: 251,
                columnNumber: 51
              })
            ] }, void 0, true, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
              lineNumber: 221,
              columnNumber: 41
            })
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
            lineNumber: 219,
            columnNumber: 27
          }
        )
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
        lineNumber: 206,
        columnNumber: 17
      })
    ] }, row.id, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 162,
      columnNumber: 39
    })) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
      lineNumber: 161,
      columnNumber: 9
    })
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/DashboardTable.tsx",
    lineNumber: 146,
    columnNumber: 12
  });
}, "DashboardTable");
var DashboardTable_default = DashboardTable;
export {
  DashboardTable_default as default
};
//# sourceMappingURL=DashboardTable.dev.js.map
