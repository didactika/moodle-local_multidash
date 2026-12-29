import{Icon as o}from"../common/ui";import{jsx as e,jsxs as t}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The head of a list of dashboards: what the list is and its actions, each one shown only to whoever can use it.
 *
 * @module     local_multidash/components/dashboards/ListHeader
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const b=({scope:s,urls:n,exportUrl:r,canImport:l,importButton:p,busy:d,onImport:m,onExport:i,text:a})=>e("header",{"data-region":"page-header",className:"d-flex flex-column gap-3 pb-3 border-bottom",children:t("div",{className:"d-flex flex-wrap align-items-center justify-content-between gap-3",children:[t("div",{className:"d-flex align-items-center gap-3",children:[e("span",{className:"icon-box p-3",children:e(o,{name:s==="all"?"i/report":"i/dashboard",text:a})}),e("p",{className:"text-muted mb-0",children:a(`list_subtitle_${s}`)})]}),t("div",{className:"d-flex flex-wrap align-items-center gap-2",children:[n.home&&t("a",{className:"btn btn-outline-secondary",href:n.home,children:[e(o,{name:"i/dashboard",text:a})," ",a("back_to_dashboard")]}),l&&t("button",{type:"button",className:"btn btn-outline-secondary","data-action":"import",ref:p,disabled:d,onClick:m,children:[e("span",{className:"text-success",children:e(o,{name:"i/import",text:a})})," ",a("action_import")]}),r&&t("a",{className:"btn btn-outline-secondary","data-action":"export",href:r,onClick:i&&(c=>{c.preventDefault(),c.currentTarget.focus(),i()}),children:[e("span",{className:"text-info",children:e(o,{name:"i/export",text:a})})," ",a("action_export_all")]}),n.create&&t("a",{className:"btn btn-primary",href:n.create,children:[e(o,{name:"t/add",text:a})," ",a("new_dashboard")]})]})]})});var u=b;export{u as default};
