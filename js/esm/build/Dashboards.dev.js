var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * A list of dashboards: the head of the page with its action, a tile for each part of the list with how many dashboards it
 * holds, which shows only them when it is chosen, and the list with its search, its pager and the actions of each row. The same page lists the dashboards of the site, for whoever
 * manages them, the dashboards a person made for themselves, and every dashboard of the site and of its people, for whoever
 * looks after them all. Everything is filtered and paged here; a change is asked of the server, which answers with the list as
 * it is now.
 *
 * @module     local_multidash/Dashboards
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useMemo, useState } from "react";
import ErrorBoundary from "./components/common/ErrorBoundary";
import DashboardTable from "./components/dashboards/DashboardTable";
import { Dialog, Empty, Icon, Pager, SearchBox, TableBox } from "./components/common/ui";
import { createText } from "./engine/text";
import { addToast } from "./engine/toast";
import { tooltip } from "./engine/tooltip";
import { useListState } from "./hooks/useListState";
import { FILTERS, matches, paginate } from "./lib/listing";
import { toRows } from "./lib/rows";
import { deleteDashboard, duplicateDashboard, moveDashboard, setEnabled } from "./services/api";
const TILES = {
  "": { icon: "i/dashboard", tone: "primary" },
  site: { icon: "i/dashboard", tone: "info" },
  own: { icon: "i/user", tone: "success" },
  enabled: { icon: "t/hide", tone: "success" },
  disabled: { icon: "t/show", tone: "secondary" }
};
const tagsOf = /* @__PURE__ */ __name((row) => [row.enabled ? "enabled" : "disabled", row.site ? "site" : "own"], "tagsOf");
const Dashboards = /* @__PURE__ */ __name((props) => {
  const { scope, urls, perPageOptions } = props;
  const text = useMemo(() => createText(props.strings), [props.strings]);
  const list = useListState(perPageOptions[0], perPageOptions);
  const [rows, setRows] = useState(() => toRows(props.rows));
  const [busy, setBusy] = useState(false);
  const [removing, setRemoving] = useState(null);
  const filters = FILTERS[scope];
  const found = useMemo(
    () => rows.filter((row) => matches({
      texts: [row.name, row.description, row.owner, row.layoutLabel, ...row.audience.map((item) => item.label)],
      tags: tagsOf(row)
    }, list.state)),
    [rows, list.state.query, list.state.status]
  );
  const page = paginate(found, list.state.page, list.state.perpage);
  const narrowed = list.state.query !== "" || list.state.status !== "";
  const run = /* @__PURE__ */ __name(async (change, done) => {
    setBusy(true);
    try {
      setRows(await change);
      if (done) {
        void addToast(done, { type: "success" });
      }
    } catch {
      void addToast(text("toast_error"), { type: "danger" });
    } finally {
      setBusy(false);
    }
  }, "run");
  const actions = {
    toggle: /* @__PURE__ */ __name((row) => run(setEnabled(row.id, !row.enabled), text(row.enabled ? "toast_disabled" : "toast_enabled")), "toggle"),
    move: /* @__PURE__ */ __name((row, direction) => run(moveDashboard(row.id, direction)), "move"),
    duplicate: /* @__PURE__ */ __name((row) => run(duplicateDashboard(row.id), text("toast_duplicated")), "duplicate"),
    remove: /* @__PURE__ */ __name((row) => setRemoving(row), "remove")
  };
  const count = /* @__PURE__ */ __name((filter) => rows.filter((row) => matches({
    texts: [row.name, row.description, row.owner, row.layoutLabel, ...row.audience.map((item) => item.label)],
    tags: tagsOf(row)
  }, { ...list.state, status: filter })).length, "count");
  return /* @__PURE__ */ jsxDEV(ErrorBoundary, { strings: props.strings, children: /* @__PURE__ */ jsxDEV("div", { className: "lmd d-grid gap-3", "data-region": "dashboards", "data-scope": scope, children: [
    /* @__PURE__ */ jsxDEV("header", { "data-region": "page-header", className: "d-flex flex-column gap-3 pb-3 border-bottom", children: /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center justify-content-between gap-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "icon-box p-3", children: /* @__PURE__ */ jsxDEV(Icon, { name: scope === "all" ? "i/report" : "i/dashboard", text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 109,
          columnNumber: 29
        }) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 108,
          columnNumber: 25
        }),
        /* @__PURE__ */ jsxDEV("p", { className: "text-muted mb-0", children: text(`list_subtitle_${scope}`) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 111,
          columnNumber: 25
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 107,
        columnNumber: 21
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center gap-2", children: [
        urls.home && /* @__PURE__ */ jsxDEV("a", { className: "btn btn-outline-secondary", href: urls.home, children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: "i/dashboard", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 115,
            columnNumber: 29
          }),
          " ",
          text("back_to_dashboard")
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 114,
          columnNumber: 39
        }),
        urls.create && /* @__PURE__ */ jsxDEV("a", { className: "btn btn-primary", href: urls.create, children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: "t/add", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 118,
            columnNumber: 29
          }),
          " ",
          text("new_dashboard")
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 117,
          columnNumber: 41
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 113,
        columnNumber: 21
      })
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 106,
      columnNumber: 17
    }) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 105,
      columnNumber: 13
    }),
    filters.length > 0 && /* @__PURE__ */ jsxDEV(
      "div",
      {
        className: "row g-3",
        role: "group",
        "aria-label": text(`filter_label_${scope}`),
        "data-region": "tiles",
        children: ["", ...filters].map((filter) => {
          const pressed = list.state.status === filter;
          const tile = TILES[filter];
          return /* @__PURE__ */ jsxDEV("div", { className: "col-12 col-sm", children: /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: `card w-100 h-100 text-start${pressed ? " active" : ""}`,
              "aria-pressed": pressed,
              "data-filter": filter || "all",
              onClick: () => list.set({ status: filter }),
              children: /* @__PURE__ */ jsxDEV("span", { className: "card-body d-flex align-items-center gap-3", children: [
                /* @__PURE__ */ jsxDEV("span", { className: `icon-box text-${tile.tone}`, children: /* @__PURE__ */ jsxDEV(Icon, { name: tile.icon, text }, void 0, false, {
                  fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                  lineNumber: 133,
                  columnNumber: 80
                }) }, void 0, false, {
                  fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                  lineNumber: 133,
                  columnNumber: 33
                }),
                /* @__PURE__ */ jsxDEV("span", { className: "d-flex flex-column", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "h4 fw-bold mb-0", "data-region": "tile-count", children: count(filter) }, void 0, false, {
                    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                    lineNumber: 135,
                    columnNumber: 37
                  }),
                  /* @__PURE__ */ jsxDEV("span", { className: "fw-semibold", children: filter ? text(`filter_${filter}`) : text("core_all") }, void 0, false, {
                    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                    lineNumber: 136,
                    columnNumber: 37
                  }),
                  /* @__PURE__ */ jsxDEV("span", { className: "small text-muted", children: text(`tile_hint_${filter || "all"}`) }, void 0, false, {
                    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                    lineNumber: 137,
                    columnNumber: 37
                  })
                ] }, void 0, true, {
                  fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                  lineNumber: 134,
                  columnNumber: 33
                })
              ] }, void 0, true, {
                fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                lineNumber: 132,
                columnNumber: 29
              })
            },
            void 0,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
              lineNumber: 130,
              columnNumber: 25
            }
          ) }, filter || "all", false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 129,
            columnNumber: 28
          });
        })
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 124,
        columnNumber: 36
      }
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "card", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "table-toolbar", "data-region": "filters", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "table-toolbar-start", children: /* @__PURE__ */ jsxDEV(
          SearchBox,
          {
            value: list.state.query,
            onChange: (query) => list.set({ query }),
            label: text(`filter_name_${scope}`),
            text
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 148,
            columnNumber: 25
          }
        ) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 147,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "table-toolbar-end", children: /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "btn btn-link btn-icon",
            "data-action": "clearfilters",
            disabled: !narrowed,
            ref: tooltip,
            "aria-label": text("filters_reset"),
            onClick: list.reset,
            children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/reload", text }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
              lineNumber: 154,
              columnNumber: 29
            })
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 152,
            columnNumber: 25
          }
        ) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 151,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 146,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV(TableBox, { busy, empty: page.total === 0 && /* @__PURE__ */ jsxDEV(
        Empty,
        {
          icon: narrowed ? "a/search" : "i/dashboard",
          message: text(narrowed ? "no_dashboards_filtered" : `no_dashboards_${scope}`),
          action: narrowed ? text("filters_reset") : void 0,
          onAction: narrowed ? list.reset : void 0,
          text
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 158,
          columnNumber: 66
        }
      ), children: /* @__PURE__ */ jsxDEV(
        DashboardTable,
        {
          rows: page.rows,
          scope,
          first: rows[0]?.id ?? 0,
          last: rows[rows.length - 1]?.id ?? 0,
          sortable: !narrowed && scope !== "all",
          busy,
          actions,
          caption: text(`list_caption_${scope}`),
          text
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 165,
          columnNumber: 21
        }
      ) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 158,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV(
        Pager,
        {
          page: page.page,
          perpage: list.state.perpage,
          total: page.total,
          disabled: busy,
          text,
          onChange: (changes) => list.set({ ...changes, page: changes.page ?? 0 })
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 177,
          columnNumber: 17
        }
      )
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 145,
      columnNumber: 13
    }),
    removing && /* @__PURE__ */ jsxDEV(
      Dialog,
      {
        title: text("delete_title"),
        icon: "i/risk_xss",
        tone: "danger",
        onClose: () => setRemoving(null),
        text,
        footer: /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-secondary", onClick: () => setRemoving(null), children: text("core_cancel") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 183,
            columnNumber: 21
          }),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-danger", "data-action": "confirm-delete", onClick: () => {
            const row = removing;
            setRemoving(null);
            void run(deleteDashboard(row.id, scope), text("toast_deleted"));
          }, children: text("core_delete") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 184,
            columnNumber: 21
          })
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 182,
          columnNumber: 37
        }),
        children: /* @__PURE__ */ jsxDEV("p", { className: "mb-0", children: text(removing.site ? "delete_confirm" : "delete_confirm_own", removing.name) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 190,
          columnNumber: 17
        })
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 181,
        columnNumber: 26
      }
    )
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
    lineNumber: 104,
    columnNumber: 9
  }) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
    lineNumber: 103,
    columnNumber: 12
  });
}, "Dashboards");
var Dashboards_default = Dashboards;
export {
  Dashboards_default as default
};
//# sourceMappingURL=Dashboards.dev.js.map
