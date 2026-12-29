var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * A list of dashboards: the head of the page with its actions, and the list with its search, a chip for each part of the list
 * with how many dashboards it holds, which shows only them when it is chosen, its pager and the actions of each row. The same
 * page lists the dashboards of the site, for whoever
 * manages them, the dashboards a person made for themselves, and every dashboard of the site and of its people, for whoever
 * looks after them all. Every list is searched, filtered and paged by the server, a page at a time, so it stays quick however
 * many dashboards there are. A change answers with the first page of the list: the list draws it when it shows that page,
 * and otherwise asks for the page it shows.
 *
 * @module     local_multidash/Dashboards
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import ErrorBoundary from "./components/common/ErrorBoundary";
import DashboardTable from "./components/dashboards/DashboardTable";
import ImportReview, { Steps } from "./components/dashboards/ImportReview";
import ListFilters from "./components/dashboards/ListFilters";
import ListHeader from "./components/dashboards/ListHeader";
import { Dialog, Empty, Pager, TableBox } from "./components/common/ui";
import { createText, escape } from "./engine/text";
import { startDrag } from "./engine/dragsort";
import { showModalForm } from "./engine/modalform";
import { startPending, whilePending } from "./engine/pending";
import { addToast } from "./engine/toast";
import { useListState } from "./hooks/useListState";
import { FILTERS } from "./lib/listing";
import { deleteDashboard, duplicateDashboard, getPage, importDashboards, moveDashboard, setEnabled } from "./repository";
const SEARCH_DELAY = 300;
const NOTHING = { rows: [], page: 0, total: 0, counts: {}, exportable: false, exportPeople: false };
const Dashboards = /* @__PURE__ */ __name((props) => {
  const { scope, urls, perPageOptions } = props;
  const text = useMemo(() => createText(props.strings), [props.strings]);
  const list = useListState(perPageOptions[0], perPageOptions);
  const [busy, setBusy] = useState(false);
  const [removing, setRemoving] = useState(null);
  const [notify, setNotify] = useState(true);
  const [exporting, setExporting] = useState("");
  const notifyId = useId();
  const [order, setOrder] = useState(null);
  const [dragging, setDragging] = useState(null);
  const [upload, setUpload] = useState(null);
  const importButton = useRef(null);
  const dragOrder = useRef([]);
  const [server, setServer] = useState(null);
  const asking = useRef(list.state);
  asking.current = list.state;
  const asked = useRef(0);
  const [typed, setTyped] = useState(list.state.query);
  const searchTimer = useRef(void 0);
  const searchDone = useRef(() => void 0);
  const showPage = /* @__PURE__ */ __name(async (answer) => {
    const ticket = ++asked.current;
    const { query, status, page: at, perpage } = asking.current;
    const first = query === "" && status === "" && at === 0 && perpage === perPageOptions[0];
    const result = answer?.scope === scope && first ? answer : await getPage(scope, { search: query, filter: status, page: at, perpage });
    if (ticket === asked.current) {
      setServer(result);
    }
  }, "showPage");
  const stopWaiting = /* @__PURE__ */ __name(() => {
    window.clearTimeout(searchTimer.current);
    searchDone.current();
  }, "stopWaiting");
  useEffect(() => {
    const ticket = asked.current + 1;
    setBusy(true);
    void whilePending("list:page", () => showPage()).catch(() => ticket === asked.current && void addToast(text("toast_error"), { type: "danger" })).finally(() => ticket === asked.current && setBusy(false));
  }, [list.state.query, list.state.status, list.state.page, list.state.perpage]);
  useEffect(() => stopWaiting, []);
  const page = server ?? NOTHING;
  const shown = order ? order.map((id) => page.rows.find((row) => row.id === id)).filter((row) => row !== void 0) : page.rows;
  const narrowed = list.state.query !== "" || list.state.status !== "";
  const search = /* @__PURE__ */ __name((value) => {
    setTyped(value);
    stopWaiting();
    searchDone.current = startPending("list:search");
    searchTimer.current = window.setTimeout(() => {
      flushSync(() => list.set({ query: value.trim() }));
      searchDone.current();
    }, SEARCH_DELAY);
  }, "search");
  const reset = /* @__PURE__ */ __name(() => {
    stopWaiting();
    setTyped("");
    list.reset();
  }, "reset");
  const run = /* @__PURE__ */ __name(async (change, done) => {
    setBusy(true);
    try {
      await whilePending("list:change", async () => showPage(await change));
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
      // The title of a dialog of Moodle is HTML: the icon of the import goes with it, as in the other two steps.
      title: `<span class="d-inline-flex align-items-center gap-2"><span class="icon-box text-success">${text("pix:i/import")}</span><span>${text("import_title")}</span></span>`,
      // The steps and what to do, across the dialog as in the review, over the field of the file.
      lead: /* @__PURE__ */ __name((container) => createRoot(container).render(/* @__PURE__ */ jsxDEV(Fragment, { children: [
        /* @__PURE__ */ jsxDEV(Steps, { current: 0, text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 205,
          columnNumber: 17
        }),
        /* @__PURE__ */ jsxDEV("p", { className: "text-muted", children: text("import_hint") }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 206,
          columnNumber: 17
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 204,
        columnNumber: 63
      })), "lead"),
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
      const result = await whilePending("list:import", async () => {
        const answer = await importDashboards(scope, upload.draftid, include, replacements, enable);
        await showPage(answer.page);
        return answer;
      });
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
  const { exportable } = page;
  const actions = {
    exportUrl: /* @__PURE__ */ __name((row) => row.canEdit && !row.standard ? exportUrl(row) : "", "exportUrl"),
    toggle: /* @__PURE__ */ __name((row) => run(setEnabled(row.id, !row.enabled), text(row.enabled ? "toast_disabled" : "toast_enabled")), "toggle"),
    move: /* @__PURE__ */ __name((row, places) => run(moveDashboard(row.id, places)), "move"),
    drag: /* @__PURE__ */ __name((row, event) => drag(row, event), "drag"),
    duplicate: /* @__PURE__ */ __name((row) => run(duplicateDashboard(row.id), text("toast_duplicated")), "duplicate"),
    remove: /* @__PURE__ */ __name((row) => {
      setNotify(true);
      setRemoving(row);
    }, "remove"),
    confirmExport: /* @__PURE__ */ __name((row) => setExporting(exportUrl(row)), "confirmExport"),
    audience: /* @__PURE__ */ __name((row, button) => void showModalForm({
      formClass: "local_multidash\\form\\audience_form",
      args: { id: row.id },
      // The name is the text people typed, and the title of a dialog of Moodle is HTML, so it is escaped.
      title: text("audience_title", escape(row.name)),
      returnFocus: button
    }, () => void run(Promise.resolve(void 0), text("toast_saved"))), "audience")
  };
  return /* @__PURE__ */ jsxDEV(ErrorBoundary, { strings: props.strings, children: /* @__PURE__ */ jsxDEV("div", { className: "lmd d-grid gap-3", "data-region": "dashboards", "data-scope": scope, children: [
    /* @__PURE__ */ jsxDEV(
      ListHeader,
      {
        scope,
        urls,
        exportUrl: exportable ? exportUrl() : "",
        canImport: props.canImport,
        importButton,
        busy,
        onImport: chooseFile,
        onExport: page.exportPeople ? () => setExporting(exportUrl()) : void 0,
        text
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 275,
        columnNumber: 13
      }
    ),
    /* @__PURE__ */ jsxDEV("div", { className: "d-grid gap-3", "data-region": "list", children: [
      /* @__PURE__ */ jsxDEV(
        ListFilters,
        {
          scope,
          filters: FILTERS[scope],
          status: list.state.status,
          counts: page.counts,
          search: typed,
          narrowed,
          onSearch: search,
          onFilter: (filter) => list.set({ status: filter }),
          onReset: reset,
          text
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 280,
          columnNumber: 17
        }
      ),
      /* @__PURE__ */ jsxDEV("div", { className: "card", children: [
        /* @__PURE__ */ jsxDEV(TableBox, { busy, empty: server !== null && page.total === 0 && /* @__PURE__ */ jsxDEV(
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
            lineNumber: 284,
            columnNumber: 89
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
            lineNumber: 291,
            columnNumber: 25
          }
        ) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 284,
          columnNumber: 21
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
            lineNumber: 302,
            columnNumber: 21
          }
        )
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 283,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
      lineNumber: 279,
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
        lineNumber: 308,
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
            lineNumber: 316,
            columnNumber: 21
          }),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-danger", "data-action": "confirm-delete", onClick: () => {
            const row = removing;
            setRemoving(null);
            const deletion = deleteDashboard(row.id, scope, row.notifiable && notify).then((answer) => {
              if (answer.noticeFailed) {
                void addToast(text("toast_notice_failed"), { type: "warning" });
              }
              return answer;
            });
            void run(deletion, text("toast_deleted"));
          }, children: text("core_delete") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 319,
            columnNumber: 21
          })
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 315,
          columnNumber: 37
        }),
        children: [
          /* @__PURE__ */ jsxDEV("p", { className: "mb-0", children: removing.others ? text("delete_confirm_other", { owner: removing.owner, name: removing.name }) : text(removing.site ? "delete_confirm" : "delete_confirm_own", removing.name) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 331,
            columnNumber: 17
          }),
          removing.notifiable && /* @__PURE__ */ jsxDEV("div", { className: "form-check form-switch mb-0 mt-3", children: [
            /* @__PURE__ */ jsxDEV(
              "input",
              {
                className: "form-check-input",
                type: "checkbox",
                role: "switch",
                id: notifyId,
                "aria-describedby": `${notifyId}-help`,
                checked: notify,
                onChange: (event) => setNotify(event.target.checked)
              },
              void 0,
              false,
              {
                fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
                lineNumber: 335,
                columnNumber: 21
              }
            ),
            /* @__PURE__ */ jsxDEV("label", { className: "form-check-label", htmlFor: notifyId, children: text("delete_notify", removing.owner) }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
              lineNumber: 338,
              columnNumber: 21
            }),
            /* @__PURE__ */ jsxDEV("div", { className: "small text-muted", id: `${notifyId}-help`, children: text("delete_notify_help") }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
              lineNumber: 339,
              columnNumber: 21
            })
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 334,
            columnNumber: 41
          })
        ]
      },
      void 0,
      true,
      {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 314,
        columnNumber: 26
      }
    ),
    exporting && /* @__PURE__ */ jsxDEV(
      Dialog,
      {
        title: text("export_people_title"),
        icon: "i/export",
        tone: "info",
        onClose: () => setExporting(""),
        text,
        footer: /* @__PURE__ */ jsxDEV(Fragment, { children: [
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-secondary", onClick: () => setExporting(""), children: text("core_cancel") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 345,
            columnNumber: 21
          }),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-primary", "data-action": "confirm-export", onClick: () => {
            setExporting("");
            window.location.assign(`${exporting}&confirm=1`);
          }, children: text("export_people_continue") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
            lineNumber: 348,
            columnNumber: 21
          })
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 344,
          columnNumber: 70
        }),
        children: /* @__PURE__ */ jsxDEV("p", { className: "mb-0", children: text("export_people_confirm") }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
          lineNumber: 353,
          columnNumber: 17
        })
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
        lineNumber: 343,
        columnNumber: 27
      }
    )
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
    lineNumber: 274,
    columnNumber: 9
  }) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/Dashboards.tsx",
    lineNumber: 273,
    columnNumber: 12
  });
}, "Dashboards");
var Dashboards_default = Dashboards;
export {
  Dashboards_default as default
};
//# sourceMappingURL=Dashboards.dev.js.map
