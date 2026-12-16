import{fetchOne as t}from"@moodle/lms/core/ajax";import{toRows as c}from"../lib/rows";/**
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
 */const n=async(e,o)=>{const r=await t({methodname:e,args:o});return c(r.rows)},u=async(e,o)=>{const r=await t({methodname:"local_multidash_get_dashboards",args:{scope:e,...o}});return{rows:c(r.rows),total:r.total,page:r.page,counts:Object.fromEntries(r.counts.map(s=>[s.filter,s.count])),exportable:r.exportable}},p=(e,o)=>n("local_multidash_set_enabled",{id:e,enabled:o}),h=(e,o)=>n("local_multidash_move_dashboard",{id:e,direction:o}),g=e=>n("local_multidash_duplicate_dashboard",{id:e}),w=(e,o)=>n("local_multidash_delete_dashboard",{id:e,scope:o}),_=async(e,o)=>(await t({methodname:"local_multidash_save_sections",args:{id:e,sections:o.map(({id:s,widths:i,keepgaps:a})=>({id:s,widths:i,keepgaps:!!a}))}})).sections,D=async(e,o,r,s,i)=>{const a=await t({methodname:"local_multidash_import_dashboards",args:{scope:e,draftid:o,include:r,replacements:Object.entries(s).map(([m,d])=>({ref:Number(m),id:d})),enable:i}});return{rows:c(a.rows),created:a.created}},S=(e,o)=>t({methodname:"local_multidash_save_design",args:{id:e,...o}});export{w as deleteDashboard,g as duplicateDashboard,u as getPage,D as importDashboards,h as moveDashboard,S as saveDesign,_ as saveSections,p as setEnabled};
