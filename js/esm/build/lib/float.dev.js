var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Where a menu that opens inside a box that scrolls is put, so the box never cuts it.
 *
 * @module     local_multidash/lib/float
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const place = /* @__PURE__ */ __name((holder) => {
  const button = holder.querySelector("button");
  const menu = holder.querySelector(".dropdown-menu");
  if (!button || !menu) {
    return;
  }
  menu.style.position = "";
  menu.style.inset = "";
  if (!holder.closest(".table-responsive") || !menu.classList.contains("show")) {
    return;
  }
  const gap = 2;
  const edge = 8;
  menu.style.position = "fixed";
  menu.style.inset = "0 auto auto 0";
  const rect = button.getBoundingClientRect();
  const left = Math.max(edge, Math.min(rect.right - menu.offsetWidth, window.innerWidth - menu.offsetWidth - edge));
  const below = rect.bottom + gap;
  const top = below + menu.offsetHeight > window.innerHeight - edge ? Math.max(edge, rect.top - menu.offsetHeight - gap) : below;
  const origin = menu.getBoundingClientRect();
  menu.style.inset = `${top - origin.top}px auto auto ${left - origin.left}px`;
}, "place");
export {
  place
};
//# sourceMappingURL=float.dev.js.map
