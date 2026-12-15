var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The check "Remember my choice" at the foot of the menu of a dashboard. The server draws it as a link that saves and
 * comes back to the page; here it turns over in place and saves in the background, and the menu stays open. When saving fails it
 * turns back.
 *
 * @module     local_multidash/Switcher
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useEffect } from "react";
import { fetchOne } from "@moodle/lms/core/ajax";
import { requireAsync } from "@moodle/lms/core/amd";
import { holdTooltipsToPointer } from "./engine/tooltip";
const report = /* @__PURE__ */ __name(async (error) => {
  const module = await requireAsync("core/notification");
  ("default" in module ? module.default : module).exception(error);
}, "report");
const show = /* @__PURE__ */ __name((item, on) => {
  item.setAttribute("aria-checked", String(on));
  const url = new URL(item.href);
  url.searchParams.set("remember", on ? "0" : "1");
  item.href = url.toString();
}, "show");
const turn = /* @__PURE__ */ __name(async (item) => {
  if (item.getAttribute("aria-busy") === "true") {
    return;
  }
  const on = item.getAttribute("aria-checked") !== "true";
  show(item, on);
  item.setAttribute("aria-busy", "true");
  try {
    const result = await fetchOne({ methodname: "local_multidash_set_remember", args: { remember: on } });
    show(item, result.remember);
  } catch (error) {
    show(item, !on);
    void report(error);
  } finally {
    item.removeAttribute("aria-busy");
  }
}, "turn");
const partOf = /* @__PURE__ */ __name((event, action) => event.target instanceof Element ? event.target.closest(`[data-region="local_multidash-switcher"] [data-action="${action}"]`) : null, "partOf");
const checkOf = /* @__PURE__ */ __name((event) => partOf(event, "remember"), "checkOf");
const Switcher = /* @__PURE__ */ __name(() => {
  useEffect(() => holdTooltipsToPointer(), []);
  useEffect(() => {
    const click = /* @__PURE__ */ __name((event) => {
      if (partOf(event, "remember-help")) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      const item = checkOf(event);
      if (item) {
        event.preventDefault();
        event.stopPropagation();
        void turn(item);
      }
    }, "click");
    const key = /* @__PURE__ */ __name((event) => {
      const item = checkOf(event);
      if (item && event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        void turn(item);
      }
    }, "key");
    document.addEventListener("click", click, true);
    document.addEventListener("keydown", key, true);
    return () => {
      document.removeEventListener("click", click, true);
      document.removeEventListener("keydown", key, true);
    };
  }, []);
  return null;
}, "Switcher");
var Switcher_default = Switcher;
export {
  Switcher_default as default
};
//# sourceMappingURL=Switcher.dev.js.map
