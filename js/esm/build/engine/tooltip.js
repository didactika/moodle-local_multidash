import{requireAsync as l}from"@moodle/lms/core/amd";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The tooltips of Moodle for the icon buttons the components draw. Moodle gives a tooltip to what the server drew when the
 * page loads; what a component draws later gets the same one here, from the Bootstrap of the theme. The tooltip reads the
 * accessible name of its element every time it opens, so it always says what the button says; a help button says instead
 * the help in its data-tooltip, and keeps it on a click, which is how it is read.
 *
 * @module     local_multidash/engine/tooltip
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */let n=null;const r=async()=>{try{return(await l("bootstrap")).Tooltip??null}catch{return null}},s=t=>{if(!t)return;n??=r();let o=!0;const i=()=>{t.dataset.tooltip===void 0&&n?.then(e=>e?.getInstance(t)?.hide())};return t.addEventListener("click",i),n.then(e=>{o&&e&&e.getOrCreateInstance(t,{title:()=>t.dataset.tooltip??t.getAttribute("aria-label")??"",trigger:"hover focus"})}),()=>{o=!1,t.removeEventListener("click",i),n?.then(e=>e?.getInstance(t)?.dispose())}},d=t=>{n?.then(o=>[t,...Array.from(t.querySelectorAll("[aria-label]"))].forEach(i=>o?.getInstance(i)?.hide()))};export{d as dropTooltips,s as tooltip};
