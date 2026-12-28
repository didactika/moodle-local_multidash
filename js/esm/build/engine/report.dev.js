var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tells the person that something failed, with the dialog of Moodle for errors.
 *
 * @module     local_multidash/engine/report
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { requireAsync } from "@moodle/lms/core/amd";
const report = /* @__PURE__ */ __name(async (error) => {
  const module = await requireAsync("core/notification");
  ("default" in module ? module.default : module).exception(error);
}, "report");
export {
  report
};
//# sourceMappingURL=report.dev.js.map
