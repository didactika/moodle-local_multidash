import{fetchOne as a}from"@moodle/lms/core/ajax";import{toRows as t}from"../lib/rows";/**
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
 */const s=async(o,e)=>{const r=await a({methodname:o,args:e});return t(r.rows)},d=o=>s("local_multidash_get_dashboards",{scope:o}),c=(o,e)=>s("local_multidash_set_enabled",{id:o,enabled:e}),m=(o,e)=>s("local_multidash_move_dashboard",{id:o,direction:e}),l=o=>s("local_multidash_duplicate_dashboard",{id:o}),h=(o,e)=>s("local_multidash_delete_dashboard",{id:o,scope:e}),b=async(o,e)=>(await a({methodname:"local_multidash_save_sections",args:{id:o,sections:e}})).sections,u=(o,e)=>a({methodname:"local_multidash_save_design",args:{id:o,...e}});export{h as deleteDashboard,l as duplicateDashboard,d as getDashboards,m as moveDashboard,u as saveDesign,b as saveSections,c as setEnabled};
