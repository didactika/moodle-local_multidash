var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The tooltips of Moodle for the icon buttons the components draw. Moodle gives a tooltip to what the server drew when the
 * page loads; what a component draws later gets the same one here, from the Bootstrap of the theme. The tooltip reads the
 * accessible name of its element every time it opens, so it always says what the button says; a help button says instead
 * the help in its data-tooltip, and keeps it on a click, which is how it is read.
 *
 * @module     local_multidash/engine/tooltip
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { requireAsync } from "@moodle/lms/core/amd";
let loading = null;
const load = /* @__PURE__ */ __name(async () => {
  try {
    const module = await requireAsync("bootstrap");
    return module.Tooltip ?? null;
  } catch {
    return null;
  }
}, "load");
const tooltip = /* @__PURE__ */ __name((element) => {
  if (!element) {
    return void 0;
  }
  loading ??= load();
  let alive = true;
  const hide = /* @__PURE__ */ __name(() => {
    if (element.dataset.tooltip === void 0) {
      void loading?.then((Tooltip) => Tooltip?.getInstance(element)?.hide());
    }
  }, "hide");
  element.addEventListener("click", hide);
  void loading.then((Tooltip) => {
    if (alive && Tooltip) {
      Tooltip.getOrCreateInstance(element, {
        title: /* @__PURE__ */ __name(() => element.dataset.tooltip ?? element.getAttribute("aria-label") ?? "", "title"),
        trigger: "hover focus"
      });
    }
  });
  return () => {
    alive = false;
    element.removeEventListener("click", hide);
    void loading?.then((Tooltip) => Tooltip?.getInstance(element)?.dispose());
  };
}, "tooltip");
const dropTooltips = /* @__PURE__ */ __name((root) => {
  void loading?.then((Tooltip) => [root, ...Array.from(root.querySelectorAll("[aria-label]"))].forEach((element) => Tooltip?.getInstance(element)?.hide()));
}, "dropTooltips");
export {
  dropTooltips,
  tooltip
};
//# sourceMappingURL=tooltip.dev.js.map
