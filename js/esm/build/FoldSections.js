import{useEffect as m,useRef as p}from"react";import{requireAsync as y}from"@moodle/lms/core/amd";import{holdTooltipsToPointer as h}from"./engine/tooltip";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Folding the sections of a dashboard, when the site lets them be folded. The server draws every section open or folded as
 * the person left it, with a button over it; a click folds or opens the section and keeps, as a user preference, the sections
 * folded on every dashboard.
 *
 * @module     local_multidash/FoldSections
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const E=async(e,o)=>{const t=await y("core_user/repository");await("default"in t?t.default:t).setUserPreference(e,o)},v=({id:e,preference:o,folded:t})=>{const r=p({...t});return m(()=>h(),[]),m(()=>{const a=d=>{const s=d.target instanceof Element?d.target.closest('[data-action="local_multidash-fold"]'):null,i=s?.closest('[data-region="local_multidash-section"]'),u=i?.querySelector('[data-region="local_multidash-section-row"]');if(!s||!i||!u)return;const c=s.getAttribute("aria-expanded")!=="true";s.setAttribute("aria-expanded",String(c)),u.hidden=!c;const f=i.dataset.section??"",l=(r.current[e]??[]).filter(g=>g!==f),n={...r.current};delete n[e],c||l.push(f),l.length>0&&(n[e]=l),r.current=n,E(o,Object.keys(n).length>0?JSON.stringify(n):null).catch(()=>{})};return document.addEventListener("click",a),()=>document.removeEventListener("click",a)},[e,o]),null};var S=v;export{S as default};
