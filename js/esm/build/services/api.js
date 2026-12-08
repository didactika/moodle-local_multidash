import{fetchOne as s}from"@moodle/lms/core/ajax";import{toRows as t}from"../lib/rows";/**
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
 */const a=async(o,r)=>{const e=await s({methodname:o,args:r});return t(e.rows)},m=o=>a("local_multidash_get_dashboards",{scope:o}),b=(o,r)=>a("local_multidash_set_enabled",{id:o,enabled:r}),n=(o,r)=>a("local_multidash_move_dashboard",{id:o,direction:r}),h=o=>a("local_multidash_duplicate_dashboard",{id:o}),c=o=>a("local_multidash_delete_dashboard",{id:o});export{c as deleteDashboard,h as duplicateDashboard,m as getDashboards,n as moveDashboard,b as setEnabled};
