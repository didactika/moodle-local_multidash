var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The sizes of the pages of a list and the rows each page covers.
 *
 * @module     local_multidash/lib/paging
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const PAGE_SIZES = [12, 24, 48, 96, 0];
const pageRange = /* @__PURE__ */ __name((page, perpage, total) => {
  const size = perpage > 0 ? perpage : Math.max(total, 1);
  return { from: total === 0 ? 0 : page * size + 1, to: Math.min(total, (page + 1) * size) };
}, "pageRange");
const fitPageSizes = /* @__PURE__ */ __name((perpage, total, options = PAGE_SIZES) => {
  const hasAll = options.includes(0);
  return {
    sizes: options.filter((size) => !hasAll || size === 0 || size < total),
    shown: hasAll && (perpage === 0 || perpage >= total) ? 0 : perpage
  };
}, "fitPageSizes");
const lastPage = /* @__PURE__ */ __name((perpage, total) => perpage > 0 ? Math.max(0, Math.ceil(total / perpage) - 1) : 0, "lastPage");
export {
  PAGE_SIZES,
  fitPageSizes,
  lastPage,
  pageRange
};
//# sourceMappingURL=paging.dev.js.map
