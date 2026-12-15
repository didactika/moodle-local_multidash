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
 * The width can be a share of the page chosen with a slider. The colours are in one group: first a custom colour chosen with the
 * picker of the browser, then the colours of Bootstrap, then every other colour the theme of the site declares.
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
import {
  VARIABLE_PREFIX,
  accentValue,
  colourLabel,
  hexOf,
  inkOn,
  isCustom,
  offeredColours,
  themeColours,
  variableOf
} from "../../lib/themecolours";
function Group({ title, hint, children }) {
  return /* @__PURE__ */ jsxDEV("fieldset", { className: "d-flex flex-column", children: [
    /* @__PURE__ */ jsxDEV("legend", { className: "h6 fw-bold", children: title }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 35,
      columnNumber: 9
    }, this),
    hint && /* @__PURE__ */ jsxDEV("p", { className: "small text-muted mb-0", children: hint }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 36,
      columnNumber: 18
    }, this),
    children
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 34,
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
        lineNumber: 56,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("label", { className: "form-check-label", htmlFor: id, children: label }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 58,
      columnNumber: 9
    }, this),
    hint && /* @__PURE__ */ jsxDEV("div", { className: "small text-muted", children: hint }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 59,
      columnNumber: 18
    }, this),
    note && /* @__PURE__ */ jsxDEV("div", { className: "small text-info", role: "status", children: note }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 60,
      columnNumber: 18
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 55,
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
          lineNumber: 88,
          columnNumber: 17
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 79,
      columnNumber: 13
    },
    this
  ) }, option.value, false, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 78,
    columnNumber: 34
  }, this)) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 77,
    columnNumber: 12
  }, this);
}
__name(Tiles, "Tiles");
function Colours({ accent, accents, onChange, text }) {
  const chosen = variableOf(accent);
  const colours = useMemo(() => offeredColours(themeColours(), accents.map(({ value }) => value), chosen).map((colour) => ({ ...colour, label: colourLabel(colour.name, text), ink: inkOn(`var(${colour.name})`) })), []);
  const [custom, setCustom] = useState(() => hexOf(accentValue(accent)));
  const field = useRef(null);
  const ownChosen = isCustom(accent);
  const check = /* @__PURE__ */ jsxDEV("span", { className: "d-inline-flex", "data-region": "local_multidash-swatch-check", children: /* @__PURE__ */ jsxDEV(Icon, { name: "t/check", text }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 117,
    columnNumber: 9
  }, this) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 116,
    columnNumber: 19
  }, this);
  const pick = /* @__PURE__ */ __name(() => {
    const input = field.current;
    if (input) {
      input.value = custom;
      if (typeof input.showPicker === "function") {
        input.showPicker();
      } else {
        input.click();
      }
    }
  }, "pick");
  return /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap gap-2", "data-region": "local_multidash-swatches", children: [
    /* @__PURE__ */ jsxDEV("span", { className: "d-inline-flex position-relative", "data-region": "local_multidash-custom", children: [
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "btn btn-icon",
          style: { color: inkOn(custom), backgroundColor: ownChosen ? custom : void 0 },
          "aria-pressed": ownChosen,
          ref: tooltip,
          "aria-label": text("design_colour_custom"),
          "data-region": "local_multidash-swatch",
          "data-action": "design-custom",
          onClick: pick,
          children: ownChosen && check
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 134,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "input",
        {
          ref: field,
          type: "color",
          defaultValue: custom,
          tabIndex: -1,
          "aria-hidden": "true",
          "data-action": "design-custom-value",
          onChange: (event) => {
            const value = event.target.value.toLowerCase();
            setCustom(value);
            onChange(value);
          }
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 147,
          columnNumber: 13
        },
        this
      )
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 133,
      columnNumber: 9
    }, this),
    accents.map((option) => /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: `btn btn-icon text-bg-${option.value}`,
        "aria-pressed": option.value === accent,
        ref: tooltip,
        "aria-label": option.label,
        "data-region": "local_multidash-swatch",
        "data-action": "design-accent",
        "data-value": option.value,
        onClick: () => onChange(option.value),
        children: option.value === accent && check
      },
      option.value,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
        lineNumber: 154,
        columnNumber: 34
      },
      this
    )),
    colours.map((colour) => /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "btn btn-icon",
        style: { backgroundColor: `var(${colour.name})`, color: colour.ink },
        "aria-pressed": colour.name === chosen,
        "aria-label": colour.label,
        ref: tooltip,
        "data-region": "local_multidash-swatch",
        "data-action": "design-colour",
        "data-value": colour.name,
        onClick: () => onChange(VARIABLE_PREFIX + colour.name),
        children: colour.name === chosen && check
      },
      colour.name,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
        lineNumber: 168,
        columnNumber: 34
      },
      this
    ))
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 132,
    columnNumber: 12
  }, this);
}
__name(Colours, "Colours");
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
            lineNumber: 232,
            columnNumber: 57
          }, this) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 232,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("h5", { className: "offcanvas-title me-auto mb-0", id: titleId, children: text("design_title") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 233,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn-close", "aria-label": text("core_closebuttontitle"), onClick: onCancel }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 234,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 231,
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
                lineNumber: 238,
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
                lineNumber: 241,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 237,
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
                      lineNumber: 248,
                      columnNumber: 67
                    }, this)
                  },
                  void 0,
                  false,
                  {
                    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                    lineNumber: 247,
                    columnNumber: 45
                  },
                  this
                )
              },
              void 0,
              false,
              {
                fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                lineNumber: 245,
                columnNumber: 21
              },
              this
            ),
            share !== null && /* @__PURE__ */ jsxDEV("div", { "data-region": "local_multidash-share", children: [
              /* @__PURE__ */ jsxDEV("label", { className: "form-label small mb-1", htmlFor: shareId, children: text("design_width_share", share) }, void 0, false, {
                fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                lineNumber: 250,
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
                  lineNumber: 251,
                  columnNumber: 25
                },
                this
              )
            ] }, void 0, true, {
              fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
              lineNumber: 249,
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
                lineNumber: 257,
                columnNumber: 21
              },
              this
            )
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 244,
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
                    lineNumber: 264,
                    columnNumber: 48
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                  lineNumber: 263,
                  columnNumber: 45
                },
                this
              )
            },
            void 0,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
              lineNumber: 262,
              columnNumber: 21
            },
            this
          ) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 261,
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
                      lineNumber: 269,
                      columnNumber: 69
                    }, this),
                    /* @__PURE__ */ jsxDEV("span", {}, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                      lineNumber: 269,
                      columnNumber: 77
                    }, this)
                  ]
                },
                void 0,
                true,
                {
                  fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
                  lineNumber: 268,
                  columnNumber: 45
                },
                this
              )
            },
            void 0,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
              lineNumber: 267,
              columnNumber: 21
            },
            this
          ) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 266,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV(Group, { title: text("design_colour"), hint: text("design_colour_help"), children: /* @__PURE__ */ jsxDEV(
            Colours,
            {
              accent: design.accent,
              accents: options.accent,
              onChange: (value) => set("accent", value),
              text
            },
            void 0,
            false,
            {
              fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
              lineNumber: 272,
              columnNumber: 21
            },
            this
          ) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 271,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 236,
          columnNumber: 13
        }, this),
        /* @__PURE__ */ jsxDEV("div", { className: "d-flex justify-content-end gap-2 border-top p-3", children: [
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-secondary", onClick: onCancel, children: text("core_cancel") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 277,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("button", { type: "button", className: "btn btn-primary", disabled: busy || !changed, onClick: onSave, children: text("core_savechanges") }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
            lineNumber: 278,
            columnNumber: 17
          }, this)
        ] }, void 0, true, {
          fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
          lineNumber: 276,
          columnNumber: 13
        }, this)
      ]
    },
    void 0,
    true,
    {
      fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
      lineNumber: 228,
      columnNumber: 9
    },
    this
  ) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/edit/DesignPanel.tsx",
    lineNumber: 227,
    columnNumber: 25
  }, this), document.body);
}
__name(DesignPanel, "DesignPanel");
export {
  DesignPanel as default
};
//# sourceMappingURL=DesignPanel.dev.js.map
