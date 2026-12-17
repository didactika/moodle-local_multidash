import{useEffect as i}from"react";import{requireAsync as s}from"@moodle/lms/core/amd";import{holdTooltipsToPointer as l}from"./engine/tooltip";import{setRemember as d}from"./repository";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The check "Remember my choice" at the foot of the menu of a dashboard. The server draws it as a link that saves and
 * comes back to the page; here it turns over in place and saves in the background, and the menu stays open. When saving fails it
 * turns back.
 *
 * @module     local_multidash/Switcher
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const f=async t=>{const o=await s("core/notification");("default"in o?o.default:o).exception(t)},n=(t,o)=>{t.setAttribute("aria-checked",String(o));const e=new URL(t.href);e.searchParams.set("remember",o?"0":"1"),t.href=e.toString()},a=async t=>{if(t.getAttribute("aria-busy")==="true")return;const o=t.getAttribute("aria-checked")!=="true";n(t,o),t.setAttribute("aria-busy","true");try{n(t,await d(o))}catch(e){n(t,!o),f(e)}finally{t.removeAttribute("aria-busy")}},u=(t,o)=>t.target instanceof Element?t.target.closest(`[data-region="local_multidash-switcher"] [data-action="${o}"]`):null,c=t=>u(t,"remember"),m=()=>(i(()=>l(),[]),i(()=>{const t=e=>{if(u(e,"remember-help")){e.preventDefault(),e.stopPropagation();return}const r=c(e);r&&(e.preventDefault(),e.stopPropagation(),a(r))},o=e=>{const r=c(e);r&&e.key===" "&&(e.preventDefault(),e.stopPropagation(),a(r))};return document.addEventListener("click",t,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("click",t,!0),document.removeEventListener("keydown",o,!0)}},[]),null);var v=m;export{v as default};
