import{requireAsync as l}from"@moodle/lms/core/amd";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The tooltips of Moodle for the icon buttons the components draw. Moodle gives a tooltip to what the server drew when the
 * page loads; what a component draws later gets the same one here, from the Bootstrap of the theme. The tooltip reads the
 * accessible name of its element every time it opens, so it always says what the button says.
 *
 * @module     local_multidash/engine/tooltip
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */let n=null;const r=async()=>{try{return(await l("bootstrap")).Tooltip??null}catch{return null}},a=e=>{if(!e)return;n??=r();let o=!0;const i=()=>void n?.then(t=>t?.getInstance(e)?.hide());return e.addEventListener("click",i),n.then(t=>{o&&t&&t.getOrCreateInstance(e,{title:()=>e.getAttribute("aria-label")??"",trigger:"hover focus"})}),()=>{o=!1,e.removeEventListener("click",i),n?.then(t=>t?.getInstance(e)?.dispose())}},c=e=>{n?.then(o=>[e,...Array.from(e.querySelectorAll("[aria-label]"))].forEach(i=>o?.getInstance(i)?.hide()))};export{c as dropTooltips,a as tooltip};
