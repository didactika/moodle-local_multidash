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
import { useEffect, useMemo, useRef, useState } from "react";
import ErrorBoundary from "./components/common/ErrorBoundary";
import DashboardTable from "./components/dashboards/DashboardTable";
import ImportReview from "./components/dashboards/ImportReview";
import { Dialog, Empty, Icon, Pager, SearchBox, TableBox } from "./components/common/ui";
import { createText, escape } from "./engine/text";
import { startDrag } from "./engine/dragsort";
import { showModalForm } from "./engine/modalform";
import { addToast } from "./engine/toast";
import { tooltip } from "./engine/tooltip";
import { useListState } from "./hooks/useListState";
import { FILTERS, matches, paginate } from "./lib/listing";
import { toRows } from "./lib/rows";
import {
  deleteDashboard,
  duplicateDashboard,
  getDashboards,
  getPage,
  importDashboards,
  moveDashboard,
  setEnabled
} from "./services/api";
const SEARCH_DELAY = 300;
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
  const [order, setOrder] = useState(null);
  const [dragging, setDragging] = useState(null);
  const [upload, setUpload] = useState(null);
  const importButton = useRef(null);
  const dragOrder = useRef([]);
  const filters = FILTERS[scope];
  const paged = props.paged;
  const [server, setServer] = useState(null);
  const [reload, setReload] = useState(0);
  const [typed, setTyped] = useState(list.state.query);
  const searchTimer = useRef(void 0);
  useEffect(() => {
    if (!paged) {
      return void 0;
    }
    let current = true;
    setBusy(true);
    const { query, status, page: at, perpage } = list.state;
    void getPage(scope, { search: query, filter: status, page: at, perpage }).then((result) => current && setServer(result)).catch(() => current && void addToast(text("toast_error"), { type: "danger" })).finally(() => current && setBusy(false));
    return () => {
      current = false;
    };
  }, [paged, list.state.query, list.state.status, list.state.page, list.state.perpage, reload]);
  useEffect(() => () => window.clearTimeout(searchTimer.current), []);
  const found = useMemo(
    () => paged ? [] : rows.filter((row) => matches({
      texts: [row.name, row.description, row.owner, row.layoutLabel, ...row.audience.map((item) => item.label)],
      tags: tagsOf(row)
    }, list.state)),
    [paged, rows, list.state.query, list.state.status]
  );
  const page = paged ? { rows: server?.rows ?? [], page: server?.page ?? 0, pages: 1, total: server?.total ?? 0 } : paginate(found, list.state.page, list.state.perpage);
  const shown = order ? order.map((id) => page.rows.find((row) => row.id === id)).filter((row) => row !== void 0) : page.rows;
  const narrowed = list.state.query !== "" || list.state.status !== "";
  const search = /* @__PURE__ */ __name((value) => {
    setTyped(value);
    window.clearTimeout(searchTimer.current);
    if (paged) {
      searchTimer.current = window.setTimeout(() => list.set({ query: value.trim() }), SEARCH_DELAY);
    } else {
      list.set({ query: value });
    }
  }, "search");
  const reset = /* @__PURE__ */ __name(() => {
    window.clearTimeout(searchTimer.current);
    setTyped("");
    list.reset();
  }, "reset");
  const run = /* @__PURE__ */ __name(async (change, done) => {
    setBusy(true);
    try {
      const changed = await change;
      if (paged) {
        setReload((value) => value + 1);
      } else {
        setRows(changed);
      }
      if (done) {
        void addToast(done, { type: "success" });
      }
    } catch {
      void addToast(text("toast_error"), { type: "danger" });
    } finally {
      setBusy(false);
    }
  }, "run");
  const drag = /* @__PURE__ */ __name((row, event) => {
    if (busy || event.button !== 0) {
      return;
    }
    event.preventDefault();
    dragOrder.current = page.rows.map((item) => item.id);
    startDrag({
      id: String(row.id),
      ids: /* @__PURE__ */ __name(() => dragOrder.current.map(String), "ids"),
      element: /* @__PURE__ */ __name((id) => document.querySelector(`[data-region="dashboards"] tr[data-id="${id}"]`), "element"),
      onStart: /* @__PURE__ */ __name(() => setDragging(row.id), "onStart"),
      onMove: /* @__PURE__ */ __name((ids) => {
        dragOrder.current = ids.map(Number);
        setOrder(dragOrder.current);
      }, "onMove"),
      onEnd: /* @__PURE__ */ __name(() => setDragging(null), "onEnd"),
      onDrop: /* @__PURE__ */ __name((before, after) => {
        const places = after.indexOf(String(row.id)) - before.indexOf(String(row.id));
        if (places === 0) {
          setOrder(null);
          return;
        }
        void run(moveDashboard(row.id, places)).finally(() => setOrder(null));
      }, "onDrop")
    }, event);
  }, "drag");
  const chooseFile = /* @__PURE__ */ __name(() => {
    setUpload(null);
    void showModalForm({
      formClass: "local_multidash\\form\\import_form",
      args: { scope },
      title: text("import_title"),
      saveLabel: text("import_read"),
      returnFocus: importButton.current
    }, (result) => setUpload(result));
  }, "chooseFile");
  const runImport = /* @__PURE__ */ __name(async (include, replacements, enable) => {
    if (!upload) {
      return [];
    }
    setBusy(true);
    try {
      const result = await importDashboards(scope, upload.draftid, include, replacements, enable);
      setRows(result.rows);
      void addToast(text("toast_imported", result.created.length), { type: "success" });
      return result.created;
    } catch (error) {
      void addToast(text("toast_error"), { type: "danger" });
      throw error;
    } finally {
      setBusy(false);
    }
  }, "runImport");
  const exportUrl = /* @__PURE__ */ __name((row) => urls.export ? `${urls.export}&${row ? `id=${row.id}` : `scope=${scope}`}` : "", "exportUrl");
  const exportable = rows.some((row) => row.canEdit && !row.standard);
  const actions = {
    exportUrl: /* @__PURE__ */ __name((row) => row.canEdit && !row.standard ? exportUrl(row) : "", "exportUrl"),
    toggle: /* @__PURE__ */ __name((row) => run(setEnabled(row.id, !row.enabled), text(row.enabled ? "toast_disabled" : "toast_enabled")), "toggle"),
    move: /* @__PURE__ */ __name((row, places) => run(moveDashboard(row.id, places)), "move"),
    drag: /* @__PURE__ */ __name((row, event) => drag(row, event), "drag"),
    duplicate: /* @__PURE__ */ __name((row) => run(duplicateDashboard(row.id), text("toast_duplicated")), "duplicate"),
    remove: /* @__PURE__ */ __name((row) => setRemoving(row), "remove"),
    audience: /* @__PURE__ */ __name((row, button) => void showModalForm({
      formClass: "local_multidash\\form\\audience_form",
      args: { id: row.id },
      // The name is the text people typed, and the title of a dialog of Moodle is HTML, so it is escaped.
      title: text("audience_title", escape(row.name)),
      returnFocus: button
    }, () => void run(paged ? Promise.resolve(rows) : getDashboards(scope), text("toast_saved"))), "audience")
  };
  const count = /* @__PURE__ */ __name((filter) => paged ? server?.counts[filter] ?? 0 : rows.filter((row) => matches({
    texts: [row.name, row.description, row.owner, row.layoutLabel, ...row.audience.map((item) => item.label)],
    tags: tagsOf(row)
  }, { ...list.state, status: filter })).length, "count");
  return /* @__PURE__ */ jsxDEV(ErrorBoundary, { strings: props.strings, children: /* @__PURE__ */ jsxDEV("div", { className: "lmd d-grid gap-3", "data-region": "dashboards", "data-scope": scope, children: [
    /* @__PURE__ */ jsxDEV("header", { "data-region": "page-header", className: "d-flex flex-column gap-3 pb-3 border-bottom", children: /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center justify-content-between gap-3", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center gap-3", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "icon-box p-3", children: /* @__PURE__ */ jsxDEV(Icon, { name: scope === "all" ? "i/report" : "i/dashboard", text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 274,
          columnNumber: 29
        }) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 273,
          columnNumber: 25
        }),
        /* @__PURE__ */ jsxDEV("p", { className: "text-muted mb-0", children: text(`list_subtitle_${scope}`) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 276,
          columnNumber: 25
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 272,
        columnNumber: 21
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center gap-2", children: [
        urls.home && /* @__PURE__ */ jsxDEV("a", { className: "btn btn-outline-secondary", href: urls.home, children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: "i/dashboard", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 280,
            columnNumber: 29
          }),
          " ",
          text("back_to_dashboard")
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 279,
          columnNumber: 39
        }),
        props.canImport && /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: "btn btn-outline-secondary",
            "data-action": "import",
            ref: importButton,
            disabled: busy,
            onClick: chooseFile,
            children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-success", children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/import", text }, void 0, false, {
                fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                lineNumber: 284,
                columnNumber: 60
              }) }, void 0, false, {
                fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                lineNumber: 284,
                columnNumber: 29
              }),
              " ",
              text("action_import")
            ]
          },
          void 0,
          true,
          {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 282,
            columnNumber: 45
          }
        ),
        exportable && urls.export && /* @__PURE__ */ jsxDEV("a", { className: "btn btn-outline-secondary", "data-action": "export", href: exportUrl(), children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-info", children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/export", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 287,
            columnNumber: 57
          }) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 287,
            columnNumber: 29
          }),
          " ",
          text("action_export_all")
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 286,
          columnNumber: 55
        }),
        urls.create && /* @__PURE__ */ jsxDEV("a", { className: "btn btn-primary", href: urls.create, children: [
          /* @__PURE__ */ jsxDEV(Icon, { name: "t/add", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 290,
            columnNumber: 29
          }),
          " ",
          text("new_dashboard")
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 289,
          columnNumber: 41
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 278,
        columnNumber: 21
      })
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 271,
      columnNumber: 17
    }) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 270,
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
          return /* @__PURE__ */ jsxDEV("div", { className: "col", children: /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: `card w-100 h-100 text-start${pressed ? " active" : ""}`,
              "aria-pressed": pressed,
              "data-filter": filter || "all",
              onClick: () => list.set({ status: filter }),
              children: /* @__PURE__ */ jsxDEV("span", { className: "card-body d-flex align-items-center gap-3", children: [
                /* @__PURE__ */ jsxDEV("span", { className: `icon-box d-none d-md-inline-flex text-${tile.tone}`, children: /* @__PURE__ */ jsxDEV(Icon, { name: tile.icon, text }, void 0, false, {
                  fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                  lineNumber: 305,
                  columnNumber: 104
                }) }, void 0, false, {
                  fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                  lineNumber: 305,
                  columnNumber: 33
                }),
                /* @__PURE__ */ jsxDEV("span", { className: "d-flex flex-column", children: [
                  /* @__PURE__ */ jsxDEV("span", { className: "h4 fw-bold mb-0", "data-region": "tile-count", children: count(filter) }, void 0, false, {
                    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                    lineNumber: 307,
                    columnNumber: 37
                  }),
                  /* @__PURE__ */ jsxDEV("span", { className: "fw-semibold", children: filter ? text(`filter_${filter}`) : text("core_all") }, void 0, false, {
                    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                    lineNumber: 308,
                    columnNumber: 37
                  }),
                  /* @__PURE__ */ jsxDEV("span", { className: "small text-muted d-none d-lg-block", children: text(`tile_hint_${filter || "all"}`) }, void 0, false, {
                    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                    lineNumber: 309,
                    columnNumber: 37
                  })
                ] }, void 0, true, {
                  fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                  lineNumber: 306,
                  columnNumber: 33
                })
              ] }, void 0, true, {
                fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                lineNumber: 304,
                columnNumber: 29
              })
            },
            void 0,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
              lineNumber: 302,
              columnNumber: 25
            }
          ) }, filter || "all", false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 301,
            columnNumber: 28
          });
        })
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 296,
        columnNumber: 36
      }
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "card", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "table-toolbar", "data-region": "filters", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "table-toolbar-start", children: /* @__PURE__ */ jsxDEV(
          SearchBox,
          {
            value: typed,
            onChange: search,
            label: text(`filter_name_${scope}`),
            text
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 320,
            columnNumber: 25
          }
        ) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 319,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "table-toolbar-end", children: /* @__PURE__ */ jsxDEV(
          "button",
          {
            type: "button",
            className: `btn btn-link btn-icon text-${narrowed ? "primary" : "secondary"}`,
            "data-action": "clearfilters",
            disabled: !narrowed,
            ref: tooltip,
            "aria-label": text("filters_reset"),
            onClick: reset,
            children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/reload", text }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
              lineNumber: 326,
              columnNumber: 29
            })
          },
          void 0,
          false,
          {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 324,
            columnNumber: 25
          }
        ) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 323,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 318,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV(TableBox, { busy, empty: (!paged || server !== null) && page.total === 0 && /* @__PURE__ */ jsxDEV(
        Empty,
        {
          icon: narrowed ? "a/search" : "i/dashboard",
          message: text(narrowed ? "no_dashboards_filtered" : `no_dashboards_${scope}`),
          action: narrowed ? text("filters_reset") : void 0,
          onAction: narrowed ? reset : void 0,
          text
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 330,
          columnNumber: 97
        }
      ), children: /* @__PURE__ */ jsxDEV(
        DashboardTable,
        {
          rows: shown,
          scope,
          sortable: !narrowed && scope !== "all",
          dragging,
          busy,
          actions,
          caption: text(`list_caption_${scope}`),
          text
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 337,
          columnNumber: 21
        }
      ) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 330,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV(
        Pager,
        {
          page: page.page,
          perpage: list.state.perpage,
          total: page.total,
          options: perPageOptions,
          disabled: busy,
          text,
          onChange: (changes) => list.set({ ...changes, page: changes.page ?? 0 })
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 348,
          columnNumber: 17
        }
      )
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 317,
      columnNumber: 13
    }),
    upload && /* @__PURE__ */ jsxDEV(
      ImportReview,
      {
        upload,
        scope,
        onImport: runImport,
        onAgain: chooseFile,
        onClose: () => {
          setUpload(null);
          importButton.current?.focus();
        },
        text
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 353,
        columnNumber: 24
      }
    ),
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
            lineNumber: 361,
            columnNumber: 21
          }),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-danger", "data-action": "confirm-delete", onClick: () => {
            const row = removing;
            setRemoving(null);
            void run(deleteDashboard(row.id, scope), text("toast_deleted"));
          }, children: text("core_delete") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 362,
            columnNumber: 21
          })
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 360,
          columnNumber: 37
        }),
        children: /* @__PURE__ */ jsxDEV("p", { className: "mb-0", children: text(removing.site ? "delete_confirm" : "delete_confirm_own", removing.name) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 368,
          columnNumber: 17
        })
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 359,
        columnNumber: 26
      }
    )
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
    lineNumber: 269,
    columnNumber: 9
  }) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
    lineNumber: 268,
    columnNumber: 12
  });
}, "Dashboards");
var Dashboards_default = Dashboards;
export {
  Dashboards_default as default
};
//# sourceMappingURL=Dashboards.dev.js.map
