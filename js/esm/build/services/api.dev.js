var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Every web service call of the pages of the plugin, in one place. Each change answers with the rows of the list it was made in,
 * so the list is drawn again with what the server has.
 *
 * @module     local_multidash/services/api
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { fetchOne } from "@moodle/lms/core/ajax";
import { toRows } from "../lib/rows";
const rows = /* @__PURE__ */ __name(async (methodname, args) => {
  const result = await fetchOne({ methodname, args });
  return toRows(result.rows);
}, "rows");
const getDashboards = /* @__PURE__ */ __name((scope) => rows("local_multidash_get_dashboards", { scope }), "getDashboards");
const getPage = /* @__PURE__ */ __name(async (scope, listing) => {
  const result = await fetchOne({
    methodname: "local_multidash_get_dashboards",
    args: { scope, ...listing }
  });
  return {
    rows: toRows(result.rows),
    total: result.total,
    page: result.page,
    counts: Object.fromEntries(result.counts.map((item) => [item.filter, item.count]))
  };
}, "getPage");
const setEnabled = /* @__PURE__ */ __name((id, enabled) => rows("local_multidash_set_enabled", { id, enabled }), "setEnabled");
const moveDashboard = /* @__PURE__ */ __name((id, places) => rows("local_multidash_move_dashboard", { id, direction: places }), "moveDashboard");
const duplicateDashboard = /* @__PURE__ */ __name((id) => rows("local_multidash_duplicate_dashboard", { id }), "duplicateDashboard");
const deleteDashboard = /* @__PURE__ */ __name((id, scope) => rows("local_multidash_delete_dashboard", { id, scope }), "deleteDashboard");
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
  return { rows: toRows(result.rows), created: result.created };
}, "importDashboards");
const saveDesign = /* @__PURE__ */ __name((id, design) => fetchOne({ methodname: "local_multidash_save_design", args: { id, ...design } }), "saveDesign");
export {
  deleteDashboard,
  duplicateDashboard,
  getDashboards,
  getPage,
  importDashboards,
  moveDashboard,
  saveDesign,
  saveSections,
  setEnabled
};
//# sourceMappingURL=api.dev.js.map
