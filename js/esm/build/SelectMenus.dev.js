var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Makes the selects of a page of the plugin that the server draws, such as the ones of its forms, open a dropdown menu instead of
 * the list of the browser. It draws nothing of its own.
 *
 * @module     local_multidash/SelectMenus
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useEffect } from "react";
import { installSelectMenus } from "./engine/selectmenu";
const SelectMenus = /* @__PURE__ */ __name(() => {
  useEffect(() => installSelectMenus(), []);
  return null;
}, "SelectMenus");
var SelectMenus_default = SelectMenus;
export {
  SelectMenus_default as default
};
//# sourceMappingURL=SelectMenus.dev.js.map
