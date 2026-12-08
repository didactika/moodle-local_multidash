var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The Design panel of a dashboard: a panel at the side of the page, which leaves the dashboard in sight, where every choice is a
 * tile, a switch or a colour, and the dashboard shows it at once. Cancel puts the dashboard back as it was; Save keeps it. The
 * title and the block drawer are drawn by the theme, so they change once the design is saved.
 *
 * @module     local_multidash/components/edit/DesignPanel
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { Icon } from "../common/ui";
function Group({ title, hint, children }) {
  return /* @__PURE__ */ jsxDEV("fieldset", { className: "d-flex flex-column gap-2", children: [
    /* @__PURE__ */ jsxDEV("legend", { className: "h6 fw-bold mb-0", children: title }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 28,
      columnNumber: 9
    }, this),
    hint && /* @__PURE__ */ jsxDEV("p", { className: "small text-muted mb-0", children: hint }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 29,
      columnNumber: 18
    }, this),
    children
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 27,
    columnNumber: 12
  }, this);
}
__name(Group, "Group");
function Switch({ checked, label, hint, note, onChange }) {
  const id = useId();
  return /* @__PURE__ */ jsxDEV("div", { className: "form-check form-switch mb-0", children: [
    /* @__PURE__ */ jsxDEV(
      "input",
      {
        className: "form-check-input",
        type: "checkbox",
        role: "switch",
        id,
        checked,
        onChange: (event) => onChange(event.target.checked)
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
        lineNumber: 49,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("label", { className: "form-check-label", htmlFor: id, children: label }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 51,
      columnNumber: 9
    }, this),
    hint && /* @__PURE__ */ jsxDEV("div", { className: "small text-muted", children: hint }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 52,
      columnNumber: 18
    }, this),
    note && /* @__PURE__ */ jsxDEV("div", { className: "small text-info", role: "status", children: note }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 53,
      columnNumber: 18
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 48,
    columnNumber: 12
  }, this);
}
__name(Switch, "Switch");
function Tiles({ options, value, drawing, columns = 2, onChange }) {
  return /* @__PURE__ */ jsxDEV("div", { className: "row g-2", children: options.map((option) => /* @__PURE__ */ jsxDEV("div", { className: columns === 3 ? "col-4" : "col-6", children: /* @__PURE__ */ jsxDEV(
    "button",
    {
      type: "button",
      className: `btn btn-outline-secondary w-100 h-100 d-flex flex-column align-items-stretch gap-2 p-2${option.value === value ? " active" : ""}`,
      "aria-pressed": option.value === value,
      onClick: () => onChange(option.value),
      children: [
        drawing(option.value),
        /* @__PURE__ */ jsxDEV("span", { className: "small", children: option.label }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 80,
          columnNumber: 17
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 72,
      columnNumber: 13
    },
    this
  ) }, option.value, false, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 71,
    columnNumber: 34
  }, this)) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 70,
    columnNumber: 12
  }, this);
}
__name(Tiles, "Tiles");
function DesignPanel({ saved, design, options, busy, onChange, onCancel, onSave, text }) {
  const titleId = useId();
  const root = useRef(null);
  const set = /* @__PURE__ */ __name((key, value) => onChange({ ...design, [key]: value }), "set");
  const changed = Object.keys(design).some((key) => design[key] !== saved[key]);
  useEffect(() => {
    const previous = document.activeElement;
    root.current?.querySelector(".btn-close")?.focus();
    return () => previous?.focus();
  }, []);
  return createPortal(/* @__PURE__ */ jsxDEV("div", { className: "lmd", children: /* @__PURE__ */ jsxDEV(
    "div",
    {
      ref: root,
      className: "offcanvas offcanvas-end show",
      tabIndex: -1,
      role: "dialog",
      "aria-labelledby": titleId,
      "data-region": "local_multidash-design",
      onKeyDown: (event) => event.key === "Escape" && onCancel(),
      children: [
        /* @__PURE__ */ jsxDEV("div", { className: "offcanvas-header border-bottom gap-3", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "icon-box text-info", children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/marker", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 118,
            columnNumber: 54
          }, this) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 118,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("h5", { className: "offcanvas-title me-auto", id: titleId, children: text("design_title") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 119,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn-close", "aria-label": text("core_closebuttontitle"), onClick: onCancel }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 120,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 117,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "offcanvas-body d-flex flex-column gap-4", children: [
          /* @__PURE__ */ jsxDEV(Group, { title: text("design_header"), children: [
            /* @__PURE__ */ jsxDEV(
              Switch,
              {
                checked: design.showtitle,
                label: text("design_showtitle"),
                note: design.showtitle !== saved.showtitle ? text("design_onsave") : void 0,
                onChange: (value) => set("showtitle", value)
              },
              void 0,
              false,
              {
                fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                lineNumber: 124,
                columnNumber: 21
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              Switch,
              {
                checked: design.showdescription,
                label: text("design_showdescription"),
                hint: text("design_showdescription_help"),
                onChange: (value) => set("showdescription", value)
              },
              void 0,
              false,
              {
                fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                lineNumber: 127,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 123,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(Group, { title: text("design_page"), children: [
            /* @__PURE__ */ jsxDEV(
              Tiles,
              {
                options: options.width,
                value: design.width,
                onChange: (value) => set("width", value),
                drawing: (value) => /* @__PURE__ */ jsxDEV(
                  "span",
                  {
                    className: "d-flex justify-content-center",
                    "data-region": "local_multidash-sample",
                    "data-width": value,
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ jsxDEV("span", {}, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                      lineNumber: 133,
                      columnNumber: 67
                    }, this)
                  },
                  void 0,
                  false,
                  {
                    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                    lineNumber: 132,
                    columnNumber: 45
                  },
                  this
                )
              },
              void 0,
              false,
              {
                fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                lineNumber: 131,
                columnNumber: 21
              },
              this
            ),
            /* @__PURE__ */ jsxDEV(
              Switch,
              {
                checked: design.drawer,
                label: text("design_drawer"),
                hint: text("design_drawer_help"),
                note: design.drawer !== saved.drawer ? text("design_onsave") : void 0,
                onChange: (value) => set("drawer", value)
              },
              void 0,
              false,
              {
                fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                lineNumber: 134,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 130,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(Group, { title: text("design_blocks"), hint: text("design_blocks_help"), children: /* @__PURE__ */ jsxDEV(
            Tiles,
            {
              options: options.surface,
              value: design.surface,
              columns: 3,
              onChange: (value) => set("surface", value),
              drawing: (value) => /* @__PURE__ */ jsxDEV(
                "span",
                {
                  className: "d-flex",
                  "data-region": "local_multidash-sample",
                  "data-surface": value,
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ jsxDEV("span", {}, void 0, false, {
                    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                    lineNumber: 141,
                    columnNumber: 48
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                  lineNumber: 140,
                  columnNumber: 45
                },
                this
              )
            },
            void 0,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
              lineNumber: 139,
              columnNumber: 21
            },
            this
          ) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 138,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(Group, { title: text("design_spacing"), children: /* @__PURE__ */ jsxDEV(
            Tiles,
            {
              options: options.density,
              value: design.density,
              onChange: (value) => set("density", value),
              drawing: (value) => /* @__PURE__ */ jsxDEV(
                "span",
                {
                  className: "d-flex flex-column",
                  "data-region": "local_multidash-sample",
                  "data-density": value,
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ jsxDEV("span", {}, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                      lineNumber: 146,
                      columnNumber: 69
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", {}, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                      lineNumber: 146,
                      columnNumber: 77
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                  lineNumber: 145,
                  columnNumber: 45
                },
                this
              )
            },
            void 0,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
              lineNumber: 144,
              columnNumber: 21
            },
            this
          ) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 143,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(Group, { title: text("design_colour"), hint: text("design_colour_help"), children: /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap gap-2", children: options.accent.map((option) => /* @__PURE__ */ jsxDEV(
            "button",
            {
              type: "button",
              className: `btn btn-icon text-bg-${option.value}`,
              "aria-pressed": option.value === design.accent,
              title: option.label,
              "aria-label": option.label,
              "data-region": "local_multidash-swatch",
              onClick: () => set("accent", option.value),
              children: option.value === design.accent && /* @__PURE__ */ jsxDEV(Icon, { name: "t/check", text }, void 0, false, {
                fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                lineNumber: 160,
                columnNumber: 64
              }, this)
            },
            option.value,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
              lineNumber: 150,
              columnNumber: 57
            },
            this
          )) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 149,
            columnNumber: 21
          }, this) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 148,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 122,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "d-flex justify-content-end gap-2 border-top p-3", children: [
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-secondary", onClick: onCancel, children: text("core_cancel") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 166,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-primary", disabled: busy || !changed, onClick: onSave, children: text("core_savechanges") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 167,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 165,
          columnNumber: 13
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 115,
      columnNumber: 9
    },
    this
  ) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 114,
    columnNumber: 25
  }, this), document.body);
}
__name(DesignPanel, "DesignPanel");
export {
  DesignPanel as default
};
//# sourceMappingURL=DesignPanel.dev.js.map
