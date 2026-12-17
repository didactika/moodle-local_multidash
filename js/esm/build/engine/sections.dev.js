var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The sections of a dashboard on the page, in edit mode. The server draws every section with every column it could have and
 * the spare sections, all hidden but the ones in use; these functions put them in the order of the sections, show the
 * columns each one uses with their widths and move the blocks Moodle drew from one column to another, the way the server
 * moves them when the sections are kept.
 *
 * @module     local_multidash/engine/sections
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const REGION_PREFIX = "md-";
const COLUMN_LETTERS = "abcd";
const sectionElement = /* @__PURE__ */ __name((id) => document.querySelector(`[data-region="local_multidash-section"][data-section="${id}"]`), "sectionElement");
const columnElement = /* @__PURE__ */ __name((id, index) => document.querySelector(`[data-region="local_multidash-column"][data-name="${REGION_PREFIX}${id}-${COLUMN_LETTERS[index]}"]`), "columnElement");
const blockCount = /* @__PURE__ */ __name((id) => sectionElement(id)?.querySelectorAll("aside[data-blockregion] > .block").length ?? 0, "blockCount");
const moveBlocks = /* @__PURE__ */ __name((from, to) => {
  const source = from?.querySelector("aside[data-blockregion]");
  const target = to?.querySelector("aside[data-blockregion]");
  if (!source || !target || source === target) {
    return false;
  }
  const moving = [...source.children].filter((child) => !/^H[1-6]$/.test(child.tagName));
  moving.forEach((child) => target.appendChild(child));
  return moving.some((child) => child.classList.contains("block"));
}, "moveBlocks");
const arrange = /* @__PURE__ */ __name((sections, spares, columns, text) => {
  const list = document.querySelector('[data-region="local_multidash-sections"]');
  if (!list) {
    return;
  }
  const focus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const nodes = sections.map((section) => sectionElement(section.id));
  const before = new Map(nodes.map((node) => [node, node?.getBoundingClientRect().top ?? 0]));
  sections.forEach((section, index) => {
    const node = nodes[index];
    if (!node) {
      return;
    }
    if (list.children[index] !== node) {
      list.insertBefore(node, list.children[index] ?? null);
    }
    node.hidden = false;
    node.setAttribute("aria-label", text("section_label", index + 1));
    for (let column = 0; column < columns; column++) {
      const element = columnElement(section.id, column);
      if (!element) {
        continue;
      }
      const width = section.widths[column];
      element.hidden = width === void 0;
      element.setAttribute("aria-label", text("column_label", { section: index + 1, column: column + 1 }));
      if (width !== void 0) {
        element.classList.forEach((name) => /^col-md-\d+$/.test(name) && element.classList.remove(name));
        element.classList.add(`col-md-${width}`);
        element.dataset.width = String(width);
      }
    }
  });
  for (const id of spares) {
    const node = sectionElement(id);
    if (node) {
      node.hidden = true;
      list.appendChild(node);
    }
  }
  if (focus && document.activeElement !== focus && focus.isConnected) {
    focus.focus({ preventScroll: true });
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }
  for (const node of nodes) {
    const top = node ? before.get(node) : void 0;
    if (!node || node.dataset.dragging || top === void 0 || top === 0) {
      continue;
    }
    const delta = top - node.getBoundingClientRect().top;
    if (Math.abs(delta) < 1) {
      continue;
    }
    node.animate(
      [{ transform: `translateY(${delta}px)` }, { transform: "none" }],
      { duration: 180, easing: "cubic-bezier(.2, 0, 0, 1)" }
    );
  }
}, "arrange");
export {
  arrange,
  blockCount,
  columnElement,
  moveBlocks,
  sectionElement
};
//# sourceMappingURL=sections.dev.js.map
