var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Putting things of a list in another order by dragging one of them by its handle: the thing follows the pointer, lifted over
 * the others, and changes place with them as it passes their middle; the page scrolls when the pointer nears the top or the
 * bottom of the window. Where things are is read from the layout of the page, so the slides of the others never mislead it.
 *
 * @module     local_multidash/engine/dragsort
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { dropTooltips } from "./tooltip";
const EDGE = 72;
const STEP = 14;
const layoutTop = /* @__PURE__ */ __name((element) => {
  const parent = element.offsetParent instanceof HTMLElement ? element.offsetParent : document.body;
  return parent.getBoundingClientRect().top + parent.clientTop + element.offsetTop;
}, "layoutTop");
const startDrag = /* @__PURE__ */ __name((options, start) => {
  const node = options.element(options.id);
  if (!node) {
    return;
  }
  const before = options.ids();
  const grab = Math.max(0, start.clientY - node.getBoundingClientRect().top);
  node.dataset.dragging = "1";
  dropTooltips(node);
  document.documentElement.dataset.lmdDragging = "1";
  options.onStart?.();
  window.scrollBy(0, layoutTop(node) - (start.clientY - Math.min(grab, node.offsetHeight / 2)));
  const hold = Math.min(grab, node.offsetHeight / 2);
  let y = start.clientY;
  let frame = 0;
  const place = /* @__PURE__ */ __name(() => {
    node.style.transform = `translateY(${y - hold - layoutTop(node)}px)`;
  }, "place");
  const follow = /* @__PURE__ */ __name(() => {
    const ids = options.ids();
    const from = ids.indexOf(options.id);
    let to = from;
    ids.forEach((id, index) => {
      const other = index === from ? null : options.element(id);
      if (!other) {
        return;
      }
      const middle = layoutTop(other) + other.offsetHeight / 2;
      if (index < from && y < middle) {
        to = Math.min(to, index);
      } else if (index > from && y > middle) {
        to = Math.max(to, index);
      }
    });
    if (to !== from) {
      const next = [...ids];
      next.splice(from, 1);
      next.splice(to, 0, options.id);
      options.onMove(next);
      window.requestAnimationFrame(place);
    }
    place();
  }, "follow");
  const scroll = /* @__PURE__ */ __name(() => {
    const down = y > window.innerHeight - EDGE ? STEP : 0;
    const step = y < EDGE ? -STEP : down;
    if (step === 0) {
      frame = 0;
      return;
    }
    window.scrollBy(0, step);
    follow();
    frame = window.requestAnimationFrame(scroll);
  }, "scroll");
  const move = /* @__PURE__ */ __name((pointer) => {
    y = pointer.clientY;
    follow();
    if (frame === 0) {
      frame = window.requestAnimationFrame(scroll);
    }
  }, "move");
  const stop = /* @__PURE__ */ __name(() => {
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", stop);
    window.removeEventListener("pointercancel", stop);
    window.cancelAnimationFrame(frame);
    const shift = node.style.transform;
    node.style.transform = "";
    delete node.dataset.dragging;
    delete document.documentElement.dataset.lmdDragging;
    options.onEnd?.();
    if (options.settle !== false && shift && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.animate([{ transform: shift }, { transform: "none" }], { duration: 160, easing: "cubic-bezier(.2, 0, 0, 1)" });
    }
    options.onDrop(before, options.ids());
  }, "stop");
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", stop);
  window.addEventListener("pointercancel", stop);
  place();
}, "startDrag");
const stepOf = /* @__PURE__ */ __name((key) => {
  if (key === "ArrowUp") {
    return -1;
  }
  return key === "ArrowDown" ? 1 : 0;
}, "stepOf");
export {
  startDrag,
  stepOf
};
//# sourceMappingURL=dragsort.dev.js.map
