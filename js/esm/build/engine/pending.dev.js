var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tells Behat that something is on its way, so a test waits until the page shows it. Moodle tells it of each request; this is for
 * the rest: the wait for the typing to stop, the modules loaded on demand and drawing what the server answered.
 *
 * @module     local_multidash/engine/pending
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import Pending from "@moodle/lms/core/pending";
const startPending = /* @__PURE__ */ __name((action) => {
  const pending = new Pending(`local_multidash/${action}`);
  return () => pending.resolve();
}, "startPending");
const whilePending = /* @__PURE__ */ __name(async (action, work) => {
  const done = startPending(action);
  try {
    return await work();
  } finally {
    window.setTimeout(done, 0);
  }
}, "whilePending");
export {
  startPending,
  whilePending
};
//# sourceMappingURL=pending.dev.js.map
