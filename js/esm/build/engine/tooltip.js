import{requireAsync as a}from"@moodle/lms/core/amd";/**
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
 */let l=null;const s=async()=>{try{return(await a("bootstrap")).Tooltip??null}catch{return null}},d='.lmd, [data-region="local_multidash-design"], .path-local-multidash .modal, .path-admin-local-multidash .modal';let i=!1;const r=()=>{if(i)return;i=!0,l??=s();const e=t=>t instanceof HTMLElement&&t.closest(d)&&t.dataset.tooltip===void 0?t:null;document.addEventListener("show.bs.tooltip",t=>{const n=e(t.target);n&&!n.matches(":hover")&&!n.matches(":focus-visible")&&t.preventDefault()},!0);const o=t=>{t&&l?.then(n=>n?.getInstance(t)?.hide())};document.addEventListener("mouseleave",t=>{const n=e(t.target);n&&!n.matches(":focus-visible")&&o(n)},!0),document.addEventListener("click",t=>{const n=t.target instanceof Element?t.target.closest('[data-bs-toggle="tooltip"]'):null;o(e(n))},!0)},u=e=>{if(!e)return;l??=s();let o=!0;const t=()=>{e.dataset.tooltip===void 0&&l?.then(n=>n?.getInstance(e)?.hide())};return r(),e.addEventListener("click",t),l.then(n=>o?n?.getOrCreateInstance(e,{title:()=>e.dataset.tooltip??e.getAttribute("aria-label")??"",trigger:"hover focus"}):void 0),()=>{o=!1,e.removeEventListener("click",t),l?.then(n=>window.setTimeout(()=>{e.isConnected||n?.getInstance(e)?.dispose()},300))}},p=e=>{l?.then(o=>[e,...Array.from(e.querySelectorAll("[aria-label]"))].forEach(t=>o?.getInstance(t)?.hide()))};export{p as dropTooltips,r as holdTooltipsToPointer,u as tooltip};
