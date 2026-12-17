import{tooltip as b}from"../../engine/tooltip";import{Icon as u,SearchBox as f}from"../common/ui";import{jsx as t,jsxs as n}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The search and the filters of a list of dashboards: a chip for each part of the list, with how many dashboards it holds, and
 * the button that clears them.
 *
 * @module     local_multidash/components/dashboards/ListFilters
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const v=({scope:i,filters:l,status:s,counts:d,search:c,narrowed:r,onSearch:p,onFilter:g,onReset:m,text:e})=>n("div",{className:"d-flex align-items-center justify-content-between gap-3","data-region":"filters",children:[t("div",{className:"d-flex align-items-center gap-2 flex-grow-1",children:t(f,{value:c,onChange:p,label:e(`filter_name_${i}`),text:e})}),n("div",{className:"d-flex align-items-center gap-2 flex-shrink-0",children:[l.length>0&&t("div",{className:"d-flex flex-wrap align-items-center gap-2",role:"group","aria-label":e(`filter_label_${i}`),"data-region":"chips",children:["",...l].map(a=>{const o=s===a;return n("button",{type:"button",className:`btn btn-sm btn-outline-secondary rounded-pill${o?" active":""}`,"aria-pressed":o,"data-filter":a||"all",onClick:()=>g(a),children:[e(a?`filter_${a}`:"core_all")," ",t("span",{className:"badge rounded-pill text-bg-primary","data-region":"chip-count",children:d[a]??0})]},a||"all")})}),t("button",{type:"button",className:`btn btn-link btn-icon${r?" text-primary":""}`,"data-action":"clearfilters",disabled:!r,ref:b,"aria-label":e("filters_reset"),onClick:m,children:t(u,{name:"i/reload",text:e})})]})]});var h=v;export{h as default};
