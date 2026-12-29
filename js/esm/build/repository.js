import{fetchOne as a}from"@moodle/lms/core/ajax";import{requireAsync as p}from"@moodle/lms/core/amd";import{toRows as d}from"./lib/rows";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Every call of the plugin to the server, in one place: the components only ever talk to this module. The lists ask for a page at
 * a time, which the server searches, filters and pages; a change answers with the first page of its list.
 *
 * @module     local_multidash/repository
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const c=e=>({rows:d(e.rows),total:e.total,page:e.page,counts:Object.fromEntries(e.counts.map(r=>[r.filter,r.count])),exportable:e.exportable,exportPeople:e.exportpeople,noticeFailed:e.noticefailed,scope:e.scope}),s=async(e,r)=>c(await a({methodname:e,args:r})),P=async(e,r)=>c(await a({methodname:"local_multidash_get_dashboards",args:{scope:e,...r}})),_=(e,r)=>s("local_multidash_set_enabled",{id:e,enabled:r}),h=(e,r)=>s("local_multidash_move_dashboard",{id:e,direction:r}),S=e=>s("local_multidash_duplicate_dashboard",{id:e}),f=(e,r,o)=>s("local_multidash_delete_dashboard",{id:e,scope:r,notify:o}),w=async(e,r)=>(await a({methodname:"local_multidash_save_sections",args:{id:e,sections:r.map(({id:n,widths:i,keepgaps:t})=>({id:n,widths:i,keepgaps:!!t}))}})).sections,v=async(e,r,o,n,i)=>{const t=await a({methodname:"local_multidash_import_dashboards",args:{scope:e,draftid:r,include:o,replacements:Object.entries(n).map(([m,l])=>({ref:Number(m),id:l})),enable:i}});return{page:c(t),created:t.created}},x=(e,r)=>a({methodname:"local_multidash_save_design",args:{id:e,...r}}),y=async e=>(await a({methodname:"local_multidash_set_remember",args:{remember:e}})).remember,D=async(e,r)=>{const o=await p("core_user/repository");await("default"in o?o.default:o).setUserPreference(e,r)};export{f as deleteDashboard,S as duplicateDashboard,P as getPage,v as importDashboards,h as moveDashboard,x as saveDesign,w as saveSections,_ as setEnabled,D as setPreference,y as setRemember};
