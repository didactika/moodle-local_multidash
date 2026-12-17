import{useEffect as f,useRef as h}from"react";import{whilePending as E}from"./engine/pending";import{holdTooltipsToPointer as b}from"./engine/tooltip";import{setPreference as v}from"./repository";/**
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
 */const S=({id:e,preference:c,folded:m})=>{const o=h({...m});return f(()=>b(),[]),f(()=>{const l=d=>{const n=d.target instanceof Element?d.target.closest('[data-action="local_multidash-fold"]'):null,r=n?.closest('[data-region="local_multidash-section"]'),a=r?.querySelector('[data-region="local_multidash-section-row"]');if(!n||!r||!a)return;const i=n.getAttribute("aria-expanded")!=="true";n.setAttribute("aria-expanded",String(i)),a.hidden=!i;const u=r.dataset.section??"",s=(o.current[e]??[]).filter(p=>p!==u),t={...o.current};delete t[e],i||s.push(u),s.length>0&&(t[e]=s),o.current=t;const g=Object.keys(t).length>0?JSON.stringify(t):null;E("sections:fold",()=>v(c,g)).catch(()=>{})};return document.addEventListener("click",l),()=>document.removeEventListener("click",l)},[e,c]),null};var y=S;export{y as default};
