import{fetchOne as a}from"@moodle/lms/core/ajax";import{toRows as n}from"../lib/rows";/**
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
 */const r=async(e,o)=>{const s=await a({methodname:e,args:o});return n(s.rows)},h=e=>r("local_multidash_get_dashboards",{scope:e}),u=(e,o)=>r("local_multidash_set_enabled",{id:e,enabled:o}),_=(e,o)=>r("local_multidash_move_dashboard",{id:e,direction:o}),p=e=>r("local_multidash_duplicate_dashboard",{id:e}),w=(e,o)=>r("local_multidash_delete_dashboard",{id:e,scope:o}),D=async(e,o)=>(await a({methodname:"local_multidash_save_sections",args:{id:e,sections:o}})).sections,g=async(e,o,s,d,i)=>{const t=await a({methodname:"local_multidash_import_dashboards",args:{scope:e,draftid:o,include:s,replacements:Object.entries(d).map(([c,m])=>({ref:Number(c),id:m})),enable:i}});return{rows:n(t.rows),created:t.created}},R=(e,o)=>a({methodname:"local_multidash_save_design",args:{id:e,...o}});export{w as deleteDashboard,p as duplicateDashboard,h as getDashboards,g as importDashboards,_ as moveDashboard,R as saveDesign,D as saveSections,u as setEnabled};
