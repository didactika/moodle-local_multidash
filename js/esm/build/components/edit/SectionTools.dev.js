var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { Fragment, jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The tools of one section in edit mode, drawn over it: the handle that moves it (dragged, or with the arrow keys while it
 * has the focus), its name, the menu with the splits it can take and whether an empty column keeps its room, with its help
 * in a tooltip, and the button that removes it. Any other split is made by dragging the handles between its columns.
 *
 * @module     local_multidash/components/edit/SectionTools
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { Icon, Menu } from "../common/ui";
import { stepOf } from "../../engine/dragsort";
import { tooltip } from "../../engine/tooltip";
import Columns, { sameSplit } from "./Columns";
function SplitItems({ presets, current, onChoose, text }) {
  return /* @__PURE__ */ jsxDEV(Fragment, { children: presets.map((preset) => {
    const active = current !== void 0 && sameSplit(preset, current);
    return /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: `dropdown-item d-flex align-items-center gap-3${active ? " active" : ""}`,
        "aria-pressed": current === void 0 ? void 0 : active,
        onClick: () => onChoose(preset),
        children: [
          /* @__PURE__ */ jsxDEV(Columns, { widths: preset }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
            lineNumber: 43,
            columnNumber: 17
          }, this),
          /* @__PURE__ */ jsxDEV("span", { children: text(`preset_${preset.join("_")}`) }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
            lineNumber: 44,
            columnNumber: 17
          }, this)
        ]
      },
      preset.join("-"),
      true,
      {
        fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
        lineNumber: 36,
        columnNumber: 20
      },
      this
    );
  }) }, void 0, false, {
    fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
    lineNumber: 33,
    columnNumber: 12
  }, this);
}
__name(SplitItems, "SplitItems");
function SectionTools({
  section,
  index,
  count,
  presets,
  busy,
  dragging,
  onSplit,
  onKeepGaps,
  onDrag,
  onStep,
  onRemove,
  text
}) {
  const name = text("section_label", index + 1);
  const custom = !presets.some((preset) => sameSplit(preset, section.widths));
  const still = count === 1;
  return /* @__PURE__ */ jsxDEV("div", { className: "d-flex flex-wrap align-items-center gap-2", "data-region": "local_multidash-section-bar", children: [
    /* @__PURE__ */ jsxDEV(
      "button",
      {
        type: "button",
        className: "btn btn-link btn-icon btn-sm",
        "data-region": "local_multidash-section-handle",
        "data-dragging": dragging ? "1" : void 0,
        ref: tooltip,
        "aria-label": text("action_section_drag", name),
        disabled: busy || still,
        onPointerDown: onDrag,
        onKeyDown: (event) => {
          const direction = stepOf(event.key);
          if (direction === 0) {
            return;
          }
          event.preventDefault();
          const target = index + direction;
          if (target >= 0 && target < count) {
            onStep(direction);
          }
        },
        children: /* @__PURE__ */ jsxDEV(Icon, { name: "i/dragdrop", text }, void 0, false, {
          fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
          lineNumber: 99,
          columnNumber: 13
        }, this)
      },
      void 0,
      false,
      {
        fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
        lineNumber: 78,
        columnNumber: 9
      },
      this
    ),
    /* @__PURE__ */ jsxDEV("span", { className: "fw-semibold small text-muted", children: name }, void 0, false, {
      fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
      lineNumber: 101,
      columnNumber: 9
    }, this),
    /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center gap-1 ms-auto", children: [
      /* @__PURE__ */ jsxDEV(
        Menu,
        {
          name: "split",
          place: "end",
          buttonClass: "btn btn-outline-secondary btn-sm dropdown-toggle",
          disabled: busy,
          label: text("split_label", { section: name }),
          button: /* @__PURE__ */ jsxDEV(Fragment, { children: [
            /* @__PURE__ */ jsxDEV(Columns, { widths: section.widths }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
              lineNumber: 110,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("span", { children: custom ? section.widths.join(" \xB7 ") : text("action_columns") }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
              lineNumber: 111,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
            lineNumber: 109,
            columnNumber: 25
          }, this),
          children: (close) => /* @__PURE__ */ jsxDEV(Fragment, { children: [
            /* @__PURE__ */ jsxDEV("h6", { className: "dropdown-header", children: text("split_title") }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
              lineNumber: 115,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV(SplitItems, { presets, current: section.widths, text, onChoose: (widths) => {
              close();
              if (!sameSplit(widths, section.widths)) {
                onSplit(widths);
              }
            } }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
              lineNumber: 116,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("p", { className: "small text-muted px-3 pt-2 mb-0", "data-region": "local_multidash-split-hint", children: text("split_custom_help") }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
              lineNumber: 122,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "dropdown-divider" }, void 0, false, {
              fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
              lineNumber: 125,
              columnNumber: 21
            }, this),
            /* @__PURE__ */ jsxDEV("div", { className: "d-flex align-items-center pe-2", children: [
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  type: "button",
                  className: "dropdown-item d-flex align-items-center gap-2",
                  "aria-pressed": Boolean(section.keepgaps),
                  onClick: () => {
                    close();
                    onKeepGaps();
                  },
                  children: [
                    /* @__PURE__ */ jsxDEV("span", { className: "lmd-check", "aria-hidden": "true" }, void 0, false, {
                      fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
                      lineNumber: 132,
                      columnNumber: 29
                    }, this),
                    text("section_keepgaps")
                  ]
                },
                void 0,
                true,
                {
                  fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
                  lineNumber: 127,
                  columnNumber: 25
                },
                this
              ),
              /* @__PURE__ */ jsxDEV(
                "button",
                {
                  type: "button",
                  className: "btn btn-link btn-icon btn-sm",
                  ref: tooltip,
                  "data-tooltip": text("section_keepgaps_help"),
                  "aria-label": text("core_helpprefix2", text("section_keepgaps")),
                  children: /* @__PURE__ */ jsxDEV(Icon, { name: "help", text }, void 0, false, {
                    fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
                    lineNumber: 138,
                    columnNumber: 29
                  }, this)
                },
                void 0,
                false,
                {
                  fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
                  lineNumber: 135,
                  columnNumber: 25
                },
                this
              )
            ] }, void 0, true, {
              fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
              lineNumber: 126,
              columnNumber: 21
            }, this)
          ] }, void 0, true, {
            fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
            lineNumber: 114,
            columnNumber: 29
          }, this)
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
          lineNumber: 103,
          columnNumber: 13
        },
        this
      ),
      /* @__PURE__ */ jsxDEV(
        "button",
        {
          type: "button",
          className: "btn btn-link btn-icon btn-sm text-danger",
          ref: tooltip,
          "aria-label": text("action_section_remove", name),
          disabled: busy || still,
          onClick: onRemove,
          children: /* @__PURE__ */ jsxDEV(Icon, { name: "t/delete", text }, void 0, false, {
            fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
            lineNumber: 151,
            columnNumber: 17
          }, this)
        },
        void 0,
        false,
        {
          fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
          lineNumber: 143,
          columnNumber: 13
        },
        this
      )
    ] }, void 0, true, {
      fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
      lineNumber: 102,
      columnNumber: 9
    }, this)
  ] }, void 0, true, {
    fileName: "public/local/multidash/js/esm/src/components/edit/SectionTools.tsx",
    lineNumber: 77,
    columnNumber: 12
  }, this);
}
__name(SectionTools, "SectionTools");
export {
  SplitItems,
  SectionTools as default
};
//# sourceMappingURL=SectionTools.dev.js.map
