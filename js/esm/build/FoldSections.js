import{useEffect as m,useRef as h}from"react";import{whilePending as E}from"./engine/pending";import{report as b}from"./engine/report";import{holdTooltipsToPointer as v}from"./engine/tooltip";import{setPreference as S}from"./repository";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Folding the sections of a dashboard, when the site lets them be folded. The server draws every section open or folded as
 * the person left it, with a button over it; a click folds or opens the section and keeps, as a user preference, the sections
 * folded on every dashboard. When they cannot be kept, the person is told and the section stays as they left it.
 *
 * @module     local_multidash/FoldSections
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const L=({id:e,preference:c,folded:f})=>{const n=h({...f});return m(()=>v(),[]),m(()=>{const l=d=>{const o=d.target instanceof Element?d.target.closest('[data-action="local_multidash-fold"]'):null,r=o?.closest('[data-region="local_multidash-section"]'),a=r?.querySelector('[data-region="local_multidash-section-row"]');if(!o||!r||!a)return;const i=o.getAttribute("aria-expanded")!=="true";o.setAttribute("aria-expanded",String(i)),a.hidden=!i;const u=r.dataset.section??"",s=(n.current[e]??[]).filter(p=>p!==u),t={...n.current};delete t[e],i||s.push(u),s.length>0&&(t[e]=s),n.current=t;const g=Object.keys(t).length>0?JSON.stringify(t):null;E("sections:fold",()=>S(c,g)).catch(b)};return document.addEventListener("click",l),()=>document.removeEventListener("click",l)},[e,c]),null};var k=L;export{k as default};
