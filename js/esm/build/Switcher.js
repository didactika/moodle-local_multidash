import{useEffect as i}from"react";import{requireAsync as u}from"@moodle/lms/core/amd";import{whilePending as l}from"./engine/pending";import{holdTooltipsToPointer as d}from"./engine/tooltip";import{setRemember as m}from"./repository";/**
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
 */const f=async e=>{const r=await u("core/notification");("default"in r?r.default:r).exception(e)},n=(e,r)=>{e.setAttribute("aria-checked",String(r));const t=new URL(e.href);t.searchParams.set("remember",r?"0":"1"),e.href=t.toString()},c=async e=>{if(e.getAttribute("aria-busy")==="true")return;const r=e.getAttribute("aria-checked")!=="true";n(e,r),e.setAttribute("aria-busy","true");try{n(e,await l("switcher:remember",()=>m(r)))}catch(t){n(e,!r),f(t)}finally{e.removeAttribute("aria-busy")}},s=(e,r)=>e.target instanceof Element?e.target.closest(`[data-region="local_multidash-switcher"] [data-action="${r}"]`):null,a=e=>s(e,"remember"),p=()=>(i(()=>d(),[]),i(()=>{const e=t=>{if(s(t,"remember-help")){t.preventDefault(),t.stopPropagation();return}const o=a(t);o&&(t.preventDefault(),t.stopPropagation(),c(o))},r=t=>{const o=a(t);o&&t.key===" "&&(t.preventDefault(),t.stopPropagation(),c(o))};return document.addEventListener("click",e,!0),document.addEventListener("keydown",r,!0),()=>{document.removeEventListener("click",e,!0),document.removeEventListener("keydown",r,!0)}},[]),null);var g=p;export{g as default};
