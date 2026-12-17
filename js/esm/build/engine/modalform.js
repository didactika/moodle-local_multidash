import{requireAsync as l}from"@moodle/lms/core/amd";import{whilePending as g}from"./pending";/**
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
 */const v=(e,i)=>g("form:show",async()=>{const n=await l("core_form/modalform"),m="default"in n?n.default:n,o=new m({formClass:e.formClass,args:e.args,modalConfig:{title:e.title,...e.saveLabel?{buttons:{save:e.saveLabel}}:{}},returnFocus:e.returnFocus??null}),{lead:a}=e;if(a){const t=await l("core/modal_events"),{bodyRendered:c}="default"in t?t.default:t;o.addEventListener(o.events.LOADED,()=>{const d=o.modal.getRoot();d.on(c,()=>{const r=d[0].querySelector(".modal-body");if(r&&!r.querySelector(':scope > [data-region="lead"]')){const s=document.createElement("div");s.dataset.region="lead",r.prepend(s),a(s)}})},{once:!0})}o.addEventListener(o.events.FORM_SUBMITTED,t=>i(t.detail)),await o.show()});export{v as showModalForm};
