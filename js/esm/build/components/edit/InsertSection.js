import{Icon as m,Menu as p}from"../common/ui";import{SplitItems as c}from"./SectionTools";import{Fragment as s,jsx as e,jsxs as t}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The place under a section where a new one goes: a line with a button that opens the splits the new section can start
 * with. Choosing one adds the section.
 *
 * @module     local_multidash/components/edit/InsertSection
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function u({presets:a,full:o,busy:r,onInsert:i,text:n}){return t("div",{className:"d-flex align-items-center gap-3 my-2","data-region":"local_multidash-insert-line",children:[e("hr",{className:"flex-grow-1 my-0"}),e(p,{name:"insert",buttonClass:"btn btn-outline-secondary btn-sm rounded-pill",disabled:r||o,label:n(o?"insert_full":"action_section_add"),button:t(s,{children:[e(m,{name:"t/add",text:n}),e("span",{children:n("action_section_add")})]}),children:l=>t(s,{children:[e("h6",{className:"dropdown-header",children:n("insert_title")}),e(c,{presets:a,text:n,onChoose:d=>{l(),i(d)}})]})}),e("hr",{className:"flex-grow-1 my-0"})]})}export{u as default};
