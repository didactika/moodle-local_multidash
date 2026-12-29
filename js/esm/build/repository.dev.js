var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Every call of the plugin to the server, in one place: the components only ever talk to this module. The lists ask for a page at
 * a time, which the server searches, filters and pages; a change answers with the first page of its list.
 *
 * @module     local_multidash/repository
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { fetchOne } from "@moodle/lms/core/ajax";
import { requireAsync } from "@moodle/lms/core/amd";
import { toRows } from "./lib/rows";
const toPage = /* @__PURE__ */ __name((result) => ({
  rows: toRows(result.rows),
  total: result.total,
  page: result.page,
  counts: Object.fromEntries(result.counts.map((item) => [item.filter, item.count])),
  exportable: result.exportable,
  exportPeople: result.exportpeople,
  noticeFailed: result.noticefailed,
  scope: result.scope
}), "toPage");
const change = /* @__PURE__ */ __name(async (methodname, args) => toPage(await fetchOne({ methodname, args })), "change");
const getPage = /* @__PURE__ */ __name(async (scope, listing) => toPage(await fetchOne({
  methodname: "local_multidash_get_dashboards",
  args: { scope, ...listing }
})), "getPage");
const setEnabled = /* @__PURE__ */ __name((id, enabled) => change("local_multidash_set_enabled", { id, enabled }), "setEnabled");
const moveDashboard = /* @__PURE__ */ __name((id, places) => change("local_multidash_move_dashboard", { id, direction: places }), "moveDashboard");
const duplicateDashboard = /* @__PURE__ */ __name((id) => change("local_multidash_duplicate_dashboard", { id }), "duplicateDashboard");
const deleteDashboard = /* @__PURE__ */ __name((id, scope, notify) => change("local_multidash_delete_dashboard", { id, scope, notify }), "deleteDashboard");
const saveSections = /* @__PURE__ */ __name(async (id, sections) => {
  const result = await fetchOne({ methodname: "local_multidash_save_sections", args: {
    id,
    sections: sections.map(({ id: section, widths, keepgaps }) => ({ id: section, widths, keepgaps: Boolean(keepgaps) }))
  } });
  return result.sections;
}, "saveSections");
const importDashboards = /* @__PURE__ */ __name(async (scope, draftid, include, replacements, enable) => {
  const result = await fetchOne({ methodname: "local_multidash_import_dashboards", args: {
    scope,
    draftid,
    include,
    replacements: Object.entries(replacements).map(([ref, id]) => ({ ref: Number(ref), id })),
    enable
  } });
  return { page: toPage(result), created: result.created };
}, "importDashboards");
const saveDesign = /* @__PURE__ */ __name((id, design) => fetchOne({ methodname: "local_multidash_save_design", args: { id, ...design } }), "saveDesign");
const setRemember = /* @__PURE__ */ __name(async (remember) => (await fetchOne({ methodname: "local_multidash_set_remember", args: { remember } })).remember, "setRemember");
const setPreference = /* @__PURE__ */ __name(async (name, value) => {
  const module = await requireAsync("core_user/repository");
  await ("default" in module ? module.default : module).setUserPreference(name, value);
}, "setPreference");
export {
  deleteDashboard,
  duplicateDashboard,
  getPage,
  importDashboards,
  moveDashboard,
  saveDesign,
  saveSections,
  setEnabled,
  setPreference,
  setRemember
};
//# sourceMappingURL=repository.dev.js.map
