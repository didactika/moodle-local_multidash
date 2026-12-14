var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
import { jsxDEV } from "react/jsx-dev-runtime";
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The handle between two columns of a section. Dragging it, or pressing the arrows while it has the focus, gives one column
 * the width the other loses, a twelfth of the row at a time, never leaving a column narrower than the least.
 *
 * @module     local_multidash/components/edit/ResizeHandle
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useRef, useState } from "react";
const shift = /* @__PURE__ */ __name((widths, index, delta, least) => {
  const pair = widths[index] + widths[index + 1];
  const left = Math.max(least, Math.min(pair - least, widths[index] + delta));
  const next = [...widths];
  next[index] = left;
  next[index + 1] = pair - left;
  return next;
}, "shift");
function ResizeHandle({ widths, index, least, grid, disabled, onMove, onDone, text }) {
  const start = useRef(null);
  const last = useRef(widths);
  const [dragging, setDragging] = useState(false);
  const rtl = document.dir === "rtl";
  const label = text("resize_label", { left: index + 1, right: index + 2 });
  return /* @__PURE__ */ jsxDEV(
    "div",
    {
      role: "separator",
      tabIndex: disabled ? -1 : 0,
      "aria-orientation": "vertical",
      "aria-label": label,
      "aria-valuemin": least,
      "aria-valuemax": widths[index] + widths[index + 1] - least,
      "aria-valuenow": widths[index],
      "aria-valuetext": text("resize_value", { left: widths[index], right: widths[index + 1], grid }),
      "data-region": "local_multidash-resize",
      "data-dragging": dragging ? "1" : void 0,
      onPointerDown: (event) => {
        if (disabled || event.button !== 0) {
          return;
        }
        const row = event.currentTarget.parentElement?.parentElement;
        if (!row) {
          return;
        }
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        start.current = { x: event.clientX, widths, unit: row.clientWidth / grid };
        last.current = widths;
        setDragging(true);
      },
      onPointerMove: (event) => {
        const from = start.current;
        if (!from) {
          return;
        }
        const delta = Math.round((event.clientX - from.x) / from.unit) * (rtl ? -1 : 1);
        const next = shift(from.widths, index, delta, least);
        if (next[index] !== last.current[index]) {
          last.current = next;
          onMove(next);
        }
      },
      onPointerUp: () => {
        const from = start.current;
        start.current = null;
        setDragging(false);
        if (from && last.current[index] !== from.widths[index]) {
          onDone(last.current, from.widths);
        }
      },
      onPointerCancel: () => {
        const from = start.current;
        start.current = null;
        setDragging(false);
        if (from) {
          onMove(from.widths);
        }
      },
      onKeyDown: (event) => {
        const steps = { ArrowLeft: -1, ArrowRight: 1 };
        if (disabled || !(event.key in steps)) {
          return;
        }
        event.preventDefault();
        const next = shift(widths, index, steps[event.key] * (rtl ? -1 : 1), least);
        if (next[index] !== widths[index]) {
          onMove(next);
          onDone(next, widths);
        }
      },
      children: /* @__PURE__ */ jsxDEV("span", { className: "badge text-bg-dark", "data-region": "local_multidash-resize-value", "aria-hidden": "true", children: [
        widths[index],
        " \xB7 ",
        widths[index + 1]
      ] }, void 0, true, {
        fileName: "public/local/multidash/js/esm/src/components/edit/ResizeHandle.tsx",
        lineNumber: 132,
        columnNumber: 9
      }, this)
    },
    void 0,
    false,
    {
      fileName: "public/local/multidash/js/esm/src/components/edit/ResizeHandle.tsx",
      lineNumber: 66,
      columnNumber: 12
    },
    this
  );
}
__name(ResizeHandle, "ResizeHandle");
export {
  ResizeHandle as default,
  shift
};
//# sourceMappingURL=ResizeHandle.dev.js.map
