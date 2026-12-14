import{fetchOne as s}from"@moodle/lms/core/ajax";import{toRows as n}from"../lib/rows";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Every web service call of the pages of the plugin, in one place. Each change answers with the rows of the list it was made in,
 * so the list is drawn again with what the server has.
 *
 * @module     local_multidash/services/api
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const t=async(e,o)=>{const r=await s({methodname:e,args:o});return n(r.rows)},b=e=>t("local_multidash_get_dashboards",{scope:e}),h=async(e,o)=>{const r=await s({methodname:"local_multidash_get_dashboards",args:{scope:e,...o}});return{rows:n(r.rows),total:r.total,page:r.page,counts:Object.fromEntries(r.counts.map(a=>[a.filter,a.count]))}},p=(e,o)=>t("local_multidash_set_enabled",{id:e,enabled:o}),g=(e,o)=>t("local_multidash_move_dashboard",{id:e,direction:o}),w=e=>t("local_multidash_duplicate_dashboard",{id:e}),_=(e,o)=>t("local_multidash_delete_dashboard",{id:e,scope:o}),D=async(e,o)=>(await s({methodname:"local_multidash_save_sections",args:{id:e,sections:o}})).sections,S=async(e,o,r,a,i)=>{const c=await s({methodname:"local_multidash_import_dashboards",args:{scope:e,draftid:o,include:r,replacements:Object.entries(a).map(([m,d])=>({ref:Number(m),id:d})),enable:i}});return{rows:n(c.rows),created:c.created}},R=(e,o)=>s({methodname:"local_multidash_save_design",args:{id:e,...o}});export{_ as deleteDashboard,w as duplicateDashboard,b as getDashboards,h as getPage,S as importDashboards,g as moveDashboard,R as saveDesign,D as saveSections,p as setEnabled};
