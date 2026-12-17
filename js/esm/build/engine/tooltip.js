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
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */let i=null;const s=async()=>{try{return(await a("bootstrap")).Tooltip??null}catch{return null}},r=t=>{t.preventDefault();const{jQuery:o}=window;o?.(t.target).trigger("shown.bs.tooltip")},d='.lmd, [data-region="local_multidash-design"], .path-local-multidash .modal, .path-admin-local-multidash .modal';let l=!1;const c=()=>{if(l)return;l=!0,i??=s();const t=e=>e instanceof HTMLElement&&e.closest(d)&&e.dataset.tooltip===void 0?e:null;document.addEventListener("show.bs.tooltip",e=>{const n=t(e.target);n&&!n.matches(":hover")&&!n.matches(":focus-visible")&&r(e)},!0);const o=e=>{e&&i?.then(n=>n?.getInstance(e)?.hide())};document.addEventListener("mouseleave",e=>{const n=t(e.target);n&&!n.matches(":focus-visible")&&o(n)},!0),document.addEventListener("click",e=>{const n=e.target instanceof Element?e.target.closest('[data-bs-toggle="tooltip"]'):null;o(t(n))},!0)},p=t=>{if(!t)return;i??=s();let o=!0;const e=()=>{t.dataset.tooltip===void 0&&i?.then(n=>n?.getInstance(t)?.hide())};return c(),t.addEventListener("click",e),i.then(n=>o?n?.getOrCreateInstance(t,{title:()=>t.dataset.tooltip??t.getAttribute("aria-label")??"",trigger:"hover focus"}):void 0),()=>{o=!1,t.removeEventListener("click",e),i?.then(n=>window.setTimeout(()=>{t.isConnected||n?.getInstance(t)?.dispose()},300))}},g=t=>{i?.then(o=>[t,...Array.from(t.querySelectorAll("[aria-label]"))].forEach(e=>o?.getInstance(e)?.hide()))};export{g as dropTooltips,c as holdTooltipsToPointer,r as keepClosed,p as tooltip};
