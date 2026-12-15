var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Folding the sections of a dashboard, when the site lets them be folded. The server draws every section open or folded as
 * the person left it, with a button over it; a click folds or opens the section and keeps, as a user preference, the sections
 * folded on every dashboard.
 *
 * @module     local_multidash/FoldSections
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { useEffect, useRef } from "react";
import { requireAsync } from "@moodle/lms/core/amd";
import { holdTooltipsToPointer } from "./engine/tooltip";
const keep = /* @__PURE__ */ __name(async (name, value) => {
  const module = await requireAsync("core_user/repository");
  const repository = "default" in module ? module.default : module;
  await repository.setUserPreference(name, value);
}, "keep");
const FoldSections = /* @__PURE__ */ __name(({ id, preference, folded }) => {
  const all = useRef({ ...folded });
  useEffect(() => holdTooltipsToPointer(), []);
  useEffect(() => {
    const toggle = /* @__PURE__ */ __name((event) => {
      const button = event.target instanceof Element ? event.target.closest('[data-action="local_multidash-fold"]') : null;
      const section = button?.closest('[data-region="local_multidash-section"]');
      const body = section?.querySelector('[data-region="local_multidash-section-row"]');
      if (!button || !section || !body) {
        return;
      }
      const open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      body.hidden = !open;
      const sectionId = section.dataset.section ?? "";
      const mine = (all.current[id] ?? []).filter((item) => item !== sectionId);
      const next = { ...all.current };
      delete next[id];
      if (!open) {
        mine.push(sectionId);
      }
      if (mine.length > 0) {
        next[id] = mine;
      }
      all.current = next;
      void keep(preference, Object.keys(next).length > 0 ? JSON.stringify(next) : null).catch(() => void 0);
    }, "toggle");
    document.addEventListener("click", toggle);
    return () => document.removeEventListener("click", toggle);
  }, [id, preference]);
  return null;
}, "FoldSections");
var FoldSections_default = FoldSections;
export {
  FoldSections_default as default
};
//# sourceMappingURL=FoldSections.dev.js.map
