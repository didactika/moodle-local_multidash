var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The list of dashboards, drawn with the Didactika design system: the head of the page with its action, and the list with its
 * search, its filter, its pager and the actions of each row. The same page lists the dashboards of the site, for whoever manages
 * them, and the dashboards a person made for themselves. Everything is filtered and paged here; a change is asked of the server,
 * which answers with the list as it is now.
 *
 * @module     local_multidash/Dashboards
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useMemo, useState } from "react";
import ErrorBoundary from "./components/common/ErrorBoundary";
import DashboardTable from "./components/dashboards/DashboardTable";
import { Dialog, Empty, Icon, Pager, SearchBox, SelectMenu, TableBox } from "./ds/ui";
import { createText } from "./engine/text";
import { addToast } from "./engine/toast";
import { useListState } from "./hooks/useListState";
import { matches, paginate, STATUSES } from "./lib/listing";
import { toRows } from "./lib/rows";
import { deleteDashboard, duplicateDashboard, moveDashboard, setEnabled } from "./services/api";
const Dashboards = /* @__PURE__ */ __name((props) => {
  const { scope, urls, perPageOptions } = props;
  const site = scope === "site";
  const text = useMemo(() => createText(props.strings), [props.strings]);
  const list = useListState(perPageOptions[0], perPageOptions);
  const [rows, setRows] = useState(() => toRows(props.rows));
  const [busy, setBusy] = useState(false);
  const [removing, setRemoving] = useState(null);
  const found = useMemo(
    () => rows.filter((row) => matches({
      texts: [row.name, row.description, row.layoutLabel, ...row.audience.map((item) => item.label)],
      status: row.enabled ? "enabled" : "disabled"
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
  const resetButton = /* @__PURE__ */ jsxDEV(
    "button",
    {
      type: "button",
      className: "btn btn-link btn-icon",
      disabled: !narrowed,
      title: text("filters_reset"),
      "aria-label": text("filters_reset"),
      onClick: list.reset,
      children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/reload", text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 75,
        columnNumber: 9
      })
    },
    void 0,
    false,
    {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 73,
      columnNumber: 25
    }
  );
  return /* @__PURE__ */ jsxDEV(ErrorBoundary, { strings: props.strings, children: /* @__PURE__ */ jsxDEV("div", { className: "lmd d-grid gap-3", "data-region": "dashboards", "data-scope": scope, children: [
    /* @__PURE__ */ jsxDEV("header", { className: "d-grid gap-3 pb-3 border-bottom", children: /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center justify-content-between gap-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "icon-box", children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/dashboard", text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 83,
          columnNumber: 52
        }) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 83,
          columnNumber: 25
        }),
        /* @__PURE__ */ jsxDEV("p", { className: "text-muted mb-0", children: text(`list_subtitle_${scope}`) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 84,
          columnNumber: 25
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 82,
        columnNumber: 21
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center gap-2", children: [
        !site && /* @__PURE__ */ jsxDEV("a", { className: "btn btn-outline-secondary", href: urls.home, children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: "i/dashboard", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 88,
            columnNumber: 29
          }),
          " ",
          text("back_to_dashboard")
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 87,
          columnNumber: 35
        }),
        /* @__PURE__ */ jsxDEV("a", { className: "btn btn-primary", href: urls.create, children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: "t/add", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 91,
            columnNumber: 29
          }),
          " ",
          text("new_dashboard")
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 90,
          columnNumber: 25
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 86,
        columnNumber: 21
      })
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 81,
      columnNumber: 17
    }) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 80,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "card", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center justify-content-between gap-3 px-3 py-2 border-bottom", "data-region": "filters", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center gap-2 flex-grow-1", children: [
          /* @__PURE__ */ jsxDEV(SearchBox, { value: list.state.query, onChange: (query) => list.set({ query }), label: text("filter_name"), text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 100,
            columnNumber: 25
          }),
          site && /* @__PURE__ */ jsxDEV(
            SelectMenu,
            {
              label: text("filter_status"),
              value: list.state.status,
              base: "",
              options: [
                { value: "", label: text("filter_status") },
                ...STATUSES.map((status) => ({ value: status, label: text(`status_${status}`) }))
              ],
              text,
              onChange: (status) => list.set({ status })
            },
            void 0,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
              lineNumber: 101,
              columnNumber: 34
            }
          )
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 99,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center gap-2 flex-shrink-0", children: resetButton }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 113,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 98,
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
          lineNumber: 117,
          columnNumber: 66
        }
      ), children: /* @__PURE__ */ jsxDEV(
        DashboardTable,
        {
          rows: page.rows,
          site,
          first: rows[0]?.id ?? 0,
          last: rows[rows.length - 1]?.id ?? 0,
          sortable: !narrowed,
          busy,
          actions,
          caption: text(`list_caption_${scope}`),
          text
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 124,
          columnNumber: 21
        }
      ) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 117,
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
          lineNumber: 136,
          columnNumber: 17
        }
      )
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 97,
      columnNumber: 13
    }),
    removing && /* @__PURE__ */ jsxDEV(Dialog, { title: text("delete_title"), onClose: () => setRemoving(null), text, footer: /* @__PURE__ */ jsxDEV(Fragment, { children: [
      /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-secondary", onClick: () => setRemoving(null), children: text("core_cancel") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 141,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-danger", "data-action": "confirm-delete", onClick: () => {
        const row = removing;
        setRemoving(null);
        void run(deleteDashboard(row.id), text("toast_deleted"));
      }, children: text("core_delete") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 142,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 140,
      columnNumber: 117
    }), children: /* @__PURE__ */ jsxDEV("p", { className: "mb-0", children: text(site ? "delete_confirm" : "delete_confirm_own", removing.name) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 148,
      columnNumber: 17
    }) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 140,
      columnNumber: 26
    })
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
    lineNumber: 79,
    columnNumber: 9
  }) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
    lineNumber: 78,
    columnNumber: 12
  });
}, "Dashboards");
var Dashboards_default = Dashboards;
export {
  Dashboards_default as default
};
//# sourceMappingURL=Dashboards.dev.js.map
