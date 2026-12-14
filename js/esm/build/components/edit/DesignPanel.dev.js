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
 * The width can be a share of the page chosen with a slider, and the colour any colour the theme of the site declares, found
 * by name in a list under the colours of Bootstrap.
 *
 * @module     local_multidash/components/edit/DesignPanel
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Icon } from "../common/ui";
import { tooltip } from "../../engine/tooltip";
import { VARIABLE_PREFIX, colourLabel, offeredColours, searchColours, themeColours, variableOf } from "../../lib/themecolours";
function Group({ title, hint, children }) {
  return /* @__PURE__ */ jsxDEV("fieldset", { className: "d-flex flex-column", children: [
    /* @__PURE__ */ jsxDEV("legend", { className: "h6 fw-bold", children: title }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 33,
      columnNumber: 9
    }, this),
    hint && /* @__PURE__ */ jsxDEV("p", { className: "small text-muted mb-0", children: hint }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 34,
      columnNumber: 18
    }, this),
    children
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 32,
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
        lineNumber: 54,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("label", { className: "form-check-label", htmlFor: id, children: label }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 56,
      columnNumber: 9
    }, this),
    hint && /* @__PURE__ */ jsxDEV("div", { className: "small text-muted", children: hint }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 57,
      columnNumber: 18
    }, this),
    note && /* @__PURE__ */ jsxDEV("div", { className: "small text-info", role: "status", children: note }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 58,
      columnNumber: 18
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 53,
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
      "data-action": "design-tile",
      onClick: () => onChange(option.value),
      children: [
        drawing(option.value),
        /* @__PURE__ */ jsxDEV("span", { className: "small text-wrap text-break lh-sm", children: option.label }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 86,
          columnNumber: 17
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 77,
      columnNumber: 13
    },
    this
  ) }, option.value, false, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 76,
    columnNumber: 34
  }, this)) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 75,
    columnNumber: 12
  }, this);
}
__name(Tiles, "Tiles");
function ThemeColours({ accent, accents, onChange, text }) {
  const [query, setQuery] = useState("");
  const chosen = variableOf(accent);
  const colours = useMemo(() => offeredColours(themeColours(), accents, chosen).map((colour) => ({ ...colour, label: colourLabel(colour.name, text) })), []);
  const found = useMemo(() => searchColours(colours, query), [colours, query]);
  const id = useId();
  return /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-column gap-2", "data-region": "local_multidash-theme-colours", children: [
    /* @__PURE__ */ jsxDEV("label", { className: "small fw-semibold mb-0", htmlFor: id, children: text("design_colour_theme") }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 114,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV(
      "input",
      {
        id,
        type: "search",
        className: "form-control form-control-sm",
        value: query,
        placeholder: text("design_colour_search"),
        onChange: (event) => setQuery(event.target.value)
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
        lineNumber: 115,
        columnNumber: 9
      },
      this
    ),
    found.length === 0 ? /* @__PURE__ */ jsxDEV("p", { className: "small text-muted mb-0", role: "status", children: text("design_colour_none") }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 118,
      columnNumber: 15
    }, this) : /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap gap-2", "data-region": "local_multidash-theme-swatches", children: found.map((colour) => /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "btn btn-icon btn-sm",
        style: { backgroundColor: `var(${colour.name})` },
        "aria-pressed": colour.name === chosen,
        "aria-label": colour.label,
        ref: tooltip,
        "data-region": "local_multidash-swatch",
        onClick: () => onChange(VARIABLE_PREFIX + colour.name)
      },
      colour.name,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
        lineNumber: 120,
        columnNumber: 40
      },
      this
    )) }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 119,
      columnNumber: 15
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 113,
    columnNumber: 12
  }, this);
}
__name(ThemeColours, "ThemeColours");
function DesignPanel({ saved, design, options, percent, busy, onChange, onCancel, onSave, text }) {
  const titleId = useId();
  const root = useRef(null);
  const set = /* @__PURE__ */ __name((key, value) => onChange({ ...design, [key]: value }), "set");
  const changed = Object.keys(design).some((key) => design[key] !== saved[key]);
  const share = /^\d+$/.test(design.width) ? Number(design.width) : null;
  const lastShare = useRef(share ?? 80);
  const shareId = useId();
  const [top] = useState(() => Math.max(0, document.querySelector(".navbar.fixed-top")?.getBoundingClientRect().bottom ?? 0));
  useEffect(() => {
    const previous = document.activeElement;
    root.current?.querySelector(".btn-close")?.focus();
    document.body.classList.add("lmd-design-open");
    return () => {
      document.body.classList.remove("lmd-design-open");
      previous?.focus();
    };
  }, []);
  return createPortal(/* @__PURE__ */ jsxDEV("div", { className: "lmd", children: /* @__PURE__ */ jsxDEV(
    "div",
    {
      ref: root,
      className: "offcanvas offcanvas-end show",
      tabIndex: -1,
      role: "dialog",
      "aria-labelledby": titleId,
      style: { top, height: `calc(100% - ${top}px)` },
      "data-region": "local_multidash-design",
      onKeyDown: (event) => event.key === "Escape" && onCancel(),
      children: [
        /* @__PURE__ */ jsxDEV("div", { className: "offcanvas-header border-bottom gap-3", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "icon-box text-warning", children: /* @__PURE__ */ jsxDEV(Icon, { name: "local_multidash/design", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 181,
            columnNumber: 57
          }, this) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 181,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("h5", { className: "offcanvas-title me-auto mb-0", id: titleId, children: text("design_title") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 182,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn-close", "aria-label": text("core_closebuttontitle"), onClick: onCancel }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 183,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 180,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "offcanvas-body d-flex flex-column", children: [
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
                lineNumber: 187,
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
                lineNumber: 190,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 186,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(Group, { title: text("design_page"), children: [
            /* @__PURE__ */ jsxDEV(
              Tiles,
              {
                options: options.width,
                value: share === null ? design.width : "custom",
                columns: 3,
                onChange: (value) => set("width", value === "custom" ? String(lastShare.current) : value),
                drawing: (value) => /* @__PURE__ */ jsxDEV(
                  "span",
                  {
                    className: "d-flex justify-content-center",
                    "data-region": "local_multidash-sample",
                    "data-width": value,
                    "aria-hidden": "true",
                    children: /* @__PURE__ */ jsxDEV("span", {}, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                      lineNumber: 197,
                      columnNumber: 67
                    }, this)
                  },
                  void 0,
                  false,
                  {
                    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                    lineNumber: 196,
                    columnNumber: 45
                  },
                  this
                )
              },
              void 0,
              false,
              {
                fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                lineNumber: 194,
                columnNumber: 21
              },
              this
            ),
            share !== null && /* @__PURE__ */ jsxDEV("div", { "data-region": "local_multidash-share", children: [
              /* @__PURE__ */ jsxDEV("label", { className: "form-label small mb-1", htmlFor: shareId, children: text("design_width_share", share) }, void 0, false, {
                fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                lineNumber: 199,
                columnNumber: 25
              }, this),
              /* @__PURE__ */ jsxDEV(
                "input",
                {
                  id: shareId,
                  type: "range",
                  className: "form-range",
                  min: percent[0],
                  max: percent[1],
                  step: 5,
                  value: share,
                  onChange: (event) => {
                    lastShare.current = Number(event.target.value);
                    set("width", event.target.value);
                  }
                },
                void 0,
                false,
                {
                  fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                  lineNumber: 200,
                  columnNumber: 25
                },
                this
              )
            ] }, void 0, true, {
              fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
              lineNumber: 198,
              columnNumber: 40
            }, this),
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
                lineNumber: 206,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 193,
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
                    lineNumber: 213,
                    columnNumber: 48
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                  lineNumber: 212,
                  columnNumber: 45
                },
                this
              )
            },
            void 0,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
              lineNumber: 211,
              columnNumber: 21
            },
            this
          ) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 210,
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
                      lineNumber: 218,
                      columnNumber: 69
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", {}, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                      lineNumber: 218,
                      columnNumber: 77
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                  lineNumber: 217,
                  columnNumber: 45
                },
                this
              )
            },
            void 0,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
              lineNumber: 216,
              columnNumber: 21
            },
            this
          ) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 215,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(Group, { title: text("design_colour"), hint: text("design_colour_help"), children: [
            /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap gap-2", children: options.accent.map((option) => /* @__PURE__ */ jsxDEV(
              "button",
              {
                type: "button",
                className: `btn btn-icon text-bg-${option.value}`,
                "aria-pressed": option.value === design.accent,
                ref: tooltip,
                "aria-label": option.label,
                "data-region": "local_multidash-swatch",
                onClick: () => set("accent", option.value),
                children: option.value === design.accent && /* @__PURE__ */ jsxDEV(Icon, { name: "t/check", text }, void 0, false, {
                  fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                  lineNumber: 232,
                  columnNumber: 64
                }, this)
              },
              option.value,
              false,
              {
                fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                lineNumber: 222,
                columnNumber: 57
              },
              this
            )) }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
              lineNumber: 221,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV(
              ThemeColours,
              {
                accent: design.accent,
                accents: options.accent.map(({ value }) => value),
                onChange: (value) => set("accent", value),
                text
              },
              void 0,
              false,
              {
                fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                lineNumber: 235,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 220,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 185,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "d-flex justify-content-end gap-2 border-top p-3", children: [
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-secondary", onClick: onCancel, children: text("core_cancel") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 240,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-primary", disabled: busy || !changed, onClick: onSave, children: text("core_savechanges") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 241,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 239,
          columnNumber: 13
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 177,
      columnNumber: 9
    },
    this
  ) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 176,
    columnNumber: 25
  }, this), document.body);
}
__name(DesignPanel, "DesignPanel");
export {
  DesignPanel as default
};
//# sourceMappingURL=DesignPanel.dev.js.map
