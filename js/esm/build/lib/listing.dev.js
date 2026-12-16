var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * What a person asked of a list: a search, a filter, the size of the page and the page. The server answers with the rows of
 * that page.
 *
 * @module     local_multidash/lib/listing
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
const FILTERS = { site: ["enabled", "disabled"], own: [], all: ["site", "own"] };
const STATUSES = ["enabled", "disabled", "site", "own"];
const parseState = /* @__PURE__ */ __name((search, perpage, options) => {
  const params = new URLSearchParams(search);
  const asked = Number(params.get("perpage"));
  const page = Number(params.get("page"));
  const status = params.get("status") ?? "";
  return {
    query: params.get("q") ?? "",
    status: STATUSES.includes(status) ? status : "",
    perpage: params.has("perpage") && options.includes(asked) ? asked : perpage,
    page: Number.isInteger(page) && page > 0 ? page : 0
  };
}, "parseState");
const stateQuery = /* @__PURE__ */ __name((state, perpage, search = "") => {
  const params = new URLSearchParams(search);
  const put = /* @__PURE__ */ __name((name, value) => value ? params.set(name, value) : params.delete(name), "put");
  put("q", state.query);
  put("status", state.status);
  put("perpage", state.perpage !== perpage ? String(state.perpage) : "");
  put("page", state.page > 0 ? String(state.page) : "");
  const text = params.toString();
  return text ? "?" + text : "";
}, "stateQuery");
export {
  FILTERS,
  STATUSES,
  parseState,
  stateQuery
};
//# sourceMappingURL=listing.dev.js.map
