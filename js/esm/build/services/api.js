import{fetchOne as o}from"@moodle/lms/core/ajax";import{toRows as d}from"../lib/rows";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Every web service call of the pages of the plugin, in one place. The lists ask for a page at a time, which the server searches,
 * filters and pages; a change answers with the first page of its list.
 *
 * @module     local_multidash/services/api
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const c=e=>({rows:d(e.rows),total:e.total,page:e.page,counts:Object.fromEntries(e.counts.map(r=>[r.filter,r.count])),exportable:e.exportable,scope:e.scope}),t=async(e,r)=>c(await o({methodname:e,args:r})),b=async(e,r)=>c(await o({methodname:"local_multidash_get_dashboards",args:{scope:e,...r}})),u=(e,r)=>t("local_multidash_set_enabled",{id:e,enabled:r}),P=(e,r)=>t("local_multidash_move_dashboard",{id:e,direction:r}),h=e=>t("local_multidash_duplicate_dashboard",{id:e}),_=(e,r)=>t("local_multidash_delete_dashboard",{id:e,scope:r}),S=async(e,r)=>(await o({methodname:"local_multidash_save_sections",args:{id:e,sections:r.map(({id:s,widths:n,keepgaps:a})=>({id:s,widths:n,keepgaps:!!a}))}})).sections,v=async(e,r,i,s,n)=>{const a=await o({methodname:"local_multidash_import_dashboards",args:{scope:e,draftid:r,include:i,replacements:Object.entries(s).map(([m,g])=>({ref:Number(m),id:g})),enable:n}});return{page:c(a),created:a.created}},w=(e,r)=>o({methodname:"local_multidash_save_design",args:{id:e,...r}});export{_ as deleteDashboard,h as duplicateDashboard,b as getPage,v as importDashboards,P as moveDashboard,w as saveDesign,S as saveSections,u as setEnabled};
