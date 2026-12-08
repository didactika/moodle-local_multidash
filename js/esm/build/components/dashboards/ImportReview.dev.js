var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The second and third steps of importing dashboards, in one dialog. The second step reviews the file: each dashboard with what
 * it holds, whether it is created and what will not come across as it was; the roles, cohorts and people of who can see them,
 * each matched with one of this site or, when the site does not have it, replaced by another or left out; and, for the dashboards
 * of the site, whether they are turned on at once. The third step says what was created.
 *
 * @module     local_multidash/components/dashboards/ImportReview
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useId, useMemo, useState } from "react";
import { Dialog, Icon } from "../common/ui";
const STEPS = ["import_step_file", "import_step_review", "import_step_result"];
const Steps = /* @__PURE__ */ __name(({ current, text }) => /* @__PURE__ */ jsxDEV("ol", { className: "lmd-steps list-unstyled d-flex flex-wrap gap-2 mb-3", "aria-label": text("import_steps"), children: STEPS.map((step, index) => /* @__PURE__ */ jsxDEV(
  "li",
  {
    className: "d-flex align-items-center gap-2",
    "data-state": index < current ? "done" : index === current ? "current" : "next",
    "aria-current": index === current ? "step" : void 0,
    children: [
      /* @__PURE__ */ jsxDEV("span", { className: "lmd-step-number", "aria-hidden": "true", children: index + 1 }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 33,
        columnNumber: 13
      }),
      /* @__PURE__ */ jsxDEV("span", { children: text(step) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 34,
        columnNumber: 13
      })
    ]
  },
  step,
  true,
  {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
    lineNumber: 30,
    columnNumber: 37
  }
)) }, void 0, false, {
  fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
  lineNumber: 29,
  columnNumber: 5
}), "Steps");
const ImportReview = /* @__PURE__ */ __name(({ upload, scope, onImport, onAgain, onClose, text }) => {
  const { plan } = upload;
  const id = useId();
  const [included, setIncluded] = useState(() => plan.dashboards.map((dashboard) => dashboard.index));
  const [replacements, setReplacements] = useState({});
  const [enable, setEnable] = useState(false);
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState(null);
  const targets = useMemo(() => new Map(plan.targets.map((target) => [target.ref, target])), [plan.targets]);
  const used = new Set(plan.dashboards.filter((dashboard) => included.includes(dashboard.index)).flatMap((dashboard) => dashboard.audience));
  const missing = plan.targets.filter((target) => !target.found && used.has(target.ref));
  const matched = plan.targets.filter((target) => target.found && used.has(target.ref));
  const submit = /* @__PURE__ */ __name(async () => {
    setBusy(true);
    try {
      setCreated(await onImport(included, replacements, enable));
    } catch {
    } finally {
      setBusy(false);
    }
  }, "submit");
  if (created) {
    return /* @__PURE__ */ jsxDEV(Dialog, { title: text("import_title"), icon: "i/import", tone: "success", onClose, text, children: [
      /* @__PURE__ */ jsxDEV(Steps, { current: 2, text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 85,
        columnNumber: 13
      }),
      /* @__PURE__ */ jsxDEV("p", { className: "d-flex align-items-center gap-2", "data-region": "import-result", children: [
        /* @__PURE__ */ jsxDEV("span", { className: "icon-box text-success", children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/valid", text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
          lineNumber: 87,
          columnNumber: 57
        }) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
          lineNumber: 87,
          columnNumber: 17
        }),
        text("import_done", created.length)
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 86,
        columnNumber: 13
      }),
      /* @__PURE__ */ jsxDEV("ul", { className: "mb-0", children: created.map((name, index) => /* @__PURE__ */ jsxDEV("li", { children: name }, index, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 91,
        columnNumber: 47
      })) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 90,
        columnNumber: 13
      }),
      scope === "site" && !enable && /* @__PURE__ */ jsxDEV("p", { className: "small text-muted mt-3 mb-0", children: text("import_done_disabled") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 93,
        columnNumber: 45
      })
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
      lineNumber: 84,
      columnNumber: 16
    });
  }
  return /* @__PURE__ */ jsxDEV(Dialog, { title: text("import_title"), icon: "i/import", tone: "success", onClose, text, footer: /* @__PURE__ */ jsxDEV(Fragment, { children: [
    /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-secondary", onClick: onClose, children: text("core_cancel") }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
      lineNumber: 98,
      columnNumber: 9
    }),
    /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-outline-secondary", onClick: onAgain, disabled: busy, children: text("import_again") }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
      lineNumber: 99,
      columnNumber: 9
    }),
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "btn btn-primary",
        "data-action": "confirm-import",
        disabled: busy || included.length === 0,
        onClick: () => void submit(),
        children: text("import_confirm", included.length)
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 100,
        columnNumber: 9
      }
    )
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
    lineNumber: 97,
    columnNumber: 118
  }), children: [
    /* @__PURE__ */ jsxDEV(Steps, { current: 1, text }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
      lineNumber: 103,
      columnNumber: 9
    }),
    /* @__PURE__ */ jsxDEV("p", { className: "text-muted", children: text("import_review_intro", { file: upload.filename, count: plan.dashboards.length }) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
      lineNumber: 104,
      columnNumber: 9
    }),
    plan.notes.map((note) => /* @__PURE__ */ jsxDEV("div", { className: "alert alert-info d-flex gap-2 align-items-start", role: "note", children: [
      /* @__PURE__ */ jsxDEV(Icon, { name: "i/info", text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 107,
        columnNumber: 13
      }),
      /* @__PURE__ */ jsxDEV("span", { children: note }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 107,
        columnNumber: 47
      })
    ] }, note, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
      lineNumber: 106,
      columnNumber: 35
    })),
    /* @__PURE__ */ jsxDEV("h6", { className: "mt-3", children: text("import_dashboards") }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
      lineNumber: 110,
      columnNumber: 9
    }),
    /* @__PURE__ */ jsxDEV("ul", { className: "list-unstyled d-grid gap-2 mb-3", "data-region": "import-dashboards", children: plan.dashboards.map((dashboard) => {
      const checked = included.includes(dashboard.index);
      const box = `${id}-dashboard-${dashboard.index}`;
      return /* @__PURE__ */ jsxDEV("li", { className: `card${checked ? "" : " opacity-75"}`, children: /* @__PURE__ */ jsxDEV("div", { className: "card-body p-3 d-grid gap-2", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "form-check mb-0", children: [
          /* @__PURE__ */ jsxDEV(
            "input",
            {
              className: "form-check-input",
              type: "checkbox",
              id: box,
              checked,
              onChange: (event) => setIncluded(event.target.checked ? [...included, dashboard.index].sort((a, b) => a - b) : included.filter((index) => index !== dashboard.index))
            },
            void 0,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
              lineNumber: 118,
              columnNumber: 29
            }
          ),
          /* @__PURE__ */ jsxDEV("label", { className: "form-check-label fw-bold text-break", htmlFor: box, children: dashboard.name }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
            lineNumber: 122,
            columnNumber: 29
          })
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
          lineNumber: 117,
          columnNumber: 25
        }),
        dashboard.description !== "" && /* @__PURE__ */ jsxDEV("p", { className: "small text-muted mb-0 text-break", children: dashboard.description }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
          lineNumber: 124,
          columnNumber: 58
        }),
        /* @__PURE__ */ jsxDEV("p", { className: "small mb-0", children: text("import_contents", { sections: dashboard.sections, blocks: dashboard.blocks }) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
          lineNumber: 125,
          columnNumber: 25
        }),
        dashboard.audience.length > 0 && /* @__PURE__ */ jsxDEV("p", { className: "small mb-0 d-flex flex-wrap gap-1 align-items-center", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-muted", children: [
            text("col_audience"),
            ":"
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
            lineNumber: 127,
            columnNumber: 29
          }),
          dashboard.audience.map((ref) => {
            const target = targets.get(ref);
            return target && /* @__PURE__ */ jsxDEV(
              "span",
              {
                className: `badge badge-soft rounded-pill text-bg-${target.found ? "success" : "warning"}`,
                children: target.type === "all" ? target.label : `${target.typelabel}: ${target.label}`
              },
              ref,
              false,
              {
                fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
                lineNumber: 130,
                columnNumber: 50
              }
            );
          })
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
          lineNumber: 126,
          columnNumber: 59
        }),
        dashboard.warnings.length > 0 && /* @__PURE__ */ jsxDEV("ul", { className: "list-unstyled small mb-0 d-grid gap-1", "data-region": "import-warnings", children: dashboard.warnings.map((warning) => /* @__PURE__ */ jsxDEV("li", { className: "d-flex gap-2 align-items-start", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-warning", children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/warning", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
            lineNumber: 138,
            columnNumber: 64
          }) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
            lineNumber: 138,
            columnNumber: 33
          }),
          /* @__PURE__ */ jsxDEV("span", { children: warning }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
            lineNumber: 139,
            columnNumber: 33
          })
        ] }, warning, true, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
          lineNumber: 137,
          columnNumber: 66
        })) }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
          lineNumber: 136,
          columnNumber: 59
        })
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 116,
        columnNumber: 21
      }) }, dashboard.index, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 115,
        columnNumber: 24
      });
    }) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
      lineNumber: 111,
      columnNumber: 9
    }),
    missing.length > 0 && /* @__PURE__ */ jsxDEV(Fragment, { children: [
      /* @__PURE__ */ jsxDEV("h6", { children: text("import_missing") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 148,
        columnNumber: 13
      }),
      /* @__PURE__ */ jsxDEV("p", { className: "small text-muted", children: text("import_missing_hint") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 149,
        columnNumber: 13
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "d-grid gap-2 mb-3", "data-region": "import-missing", children: missing.map((target) => {
        const select = `${id}-target-${target.ref}`;
        return /* @__PURE__ */ jsxDEV("div", { className: "row g-2 align-items-center", children: [
          /* @__PURE__ */ jsxDEV("label", { className: "col-sm-5 col-form-label text-break", htmlFor: select, children: [
            /* @__PURE__ */ jsxDEV("span", { className: "text-warning", children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/invalid", text }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
              lineNumber: 155,
              columnNumber: 60
            }) }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
              lineNumber: 155,
              columnNumber: 29
            }),
            " ",
            target.typelabel,
            ": ",
            /* @__PURE__ */ jsxDEV("strong", { children: target.label }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
              lineNumber: 156,
              columnNumber: 49
            })
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
            lineNumber: 154,
            columnNumber: 25
          }),
          /* @__PURE__ */ jsxDEV("div", { className: "col-sm-7", children: /* @__PURE__ */ jsxDEV(
            "select",
            {
              className: "form-select",
              id: select,
              value: replacements[target.ref] ?? 0,
              onChange: (event) => setReplacements({ ...replacements, [target.ref]: Number(event.target.value) }),
              children: [
                /* @__PURE__ */ jsxDEV("option", { value: 0, children: text("import_skip") }, void 0, false, {
                  fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
                  lineNumber: 161,
                  columnNumber: 33
                }),
                target.choices.map((choice) => /* @__PURE__ */ jsxDEV("option", { value: choice.id, children: text("import_replace", choice.label) }, choice.id, false, {
                  fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
                  lineNumber: 162,
                  columnNumber: 65
                }))
              ]
            },
            void 0,
            true,
            {
              fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
              lineNumber: 159,
              columnNumber: 29
            }
          ) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
            lineNumber: 158,
            columnNumber: 25
          })
        ] }, target.ref, true, {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
          lineNumber: 153,
          columnNumber: 28
        });
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 150,
        columnNumber: 13
      })
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
      lineNumber: 147,
      columnNumber: 32
    }),
    matched.length > 0 && /* @__PURE__ */ jsxDEV("p", { className: "small mb-3 d-flex flex-wrap gap-1 align-items-center", "data-region": "import-matched", children: [
      /* @__PURE__ */ jsxDEV("span", { className: "text-success", children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/valid", text }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 173,
        columnNumber: 44
      }) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 173,
        columnNumber: 13
      }),
      /* @__PURE__ */ jsxDEV("span", { children: text("import_matched", matched.length) }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 174,
        columnNumber: 13
      })
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
      lineNumber: 172,
      columnNumber: 32
    }),
    scope === "site" && /* @__PURE__ */ jsxDEV("div", { className: "form-check form-switch mb-0", children: [
      /* @__PURE__ */ jsxDEV(
        "input",
        {
          className: "form-check-input",
          type: "checkbox",
          role: "switch",
          id: `${id}-enable`,
          checked: enable,
          onChange: (event) => setEnable(event.target.checked)
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
          lineNumber: 178,
          columnNumber: 13
        }
      ),
      /* @__PURE__ */ jsxDEV("label", { className: "form-check-label", htmlFor: `${id}-enable`, children: text("import_enable") }, void 0, false, {
        fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
        lineNumber: 180,
        columnNumber: 13
      })
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
      lineNumber: 177,
      columnNumber: 30
    })
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/dashboards/ImportReview.tsx",
    lineNumber: 97,
    columnNumber: 12
  });
}, "ImportReview");
var ImportReview_default = ImportReview;
export {
  ImportReview_default as default
};
//# sourceMappingURL=ImportReview.dev.js.map
