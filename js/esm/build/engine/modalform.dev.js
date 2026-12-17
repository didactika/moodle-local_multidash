var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Typed adapter for the forms of Moodle shown in a dialog, which have no native ESM module yet: the form is drawn and checked
 * by the server, and what it answers once saved is given back.
 *
 * @module     local_multidash/engine/modalform
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */
import { requireAsync } from "@moodle/lms/core/amd";
import { whilePending } from "./pending";
const showModalForm = /* @__PURE__ */ __name((options, onSaved) => whilePending("form:show", async () => {
  const module = await requireAsync("core_form/modalform");
  const ModalFormType = "default" in module ? module.default : module;
  const form = new ModalFormType({
    formClass: options.formClass,
    args: options.args,
    modalConfig: { title: options.title, ...options.saveLabel ? { buttons: { save: options.saveLabel } } : {} },
    returnFocus: options.returnFocus ?? null
  });
  const { lead } = options;
  if (lead) {
    const events = await requireAsync("core/modal_events");
    const { bodyRendered } = "default" in events ? events.default : events;
    form.addEventListener(form.events.LOADED, () => {
      const root = form.modal.getRoot();
      root.on(bodyRendered, () => {
        const body = root[0].querySelector(".modal-body");
        if (body && !body.querySelector(':scope > [data-region="lead"]')) {
          const container = document.createElement("div");
          container.dataset.region = "lead";
          body.prepend(container);
          lead(container);
        }
      });
    }, { once: true });
  }
  form.addEventListener(form.events.FORM_SUBMITTED, (event) => onSaved(event.detail));
  await form.show();
}), "showModalForm");
export {
  showModalForm
};
//# sourceMappingURL=modalform.dev.js.map
