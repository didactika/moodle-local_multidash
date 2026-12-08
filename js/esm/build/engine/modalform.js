import{requireAsync as a}from"@moodle/lms/core/amd";/**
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
 */const i=async(e,t)=>{const r=await a("core_form/modalform"),o="default"in r?r.default:r,s=new o({formClass:e.formClass,args:e.args,modalConfig:{title:e.title,...e.saveLabel?{buttons:{save:e.saveLabel}}:{}},returnFocus:e.returnFocus??null});s.addEventListener(s.events.FORM_SUBMITTED,n=>t(n.detail)),await s.show()};export{i as showModalForm};
