/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The sections of a dashboard on the page, in edit mode. The server draws every section with every column it could have and
 * the spare sections, all hidden but the ones in use; these functions put them in the order of the sections, show the
 * columns each one uses with their widths and move the blocks Moodle drew from one column to another, the way the server
 * moves them when the sections are kept.
 *
 * @module     local_multidash/engine/sections
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const b="abcd",f=n=>document.querySelector(`[data-region="local_multidash-section"][data-section="${n}"]`),h=(n,a)=>document.querySelector(`[data-region="local_multidash-column"][data-name="md-${n}-${b[a]}"]`),p=n=>f(n)?.querySelectorAll("aside[data-blockregion] > .block").length??0,L=(n,a)=>{const s=n?.querySelector("aside[data-blockregion]"),r=a?.querySelector("aside[data-blockregion]");if(!s||!r||s===r)return!1;const c=[...s.children].filter(o=>!/^H[1-6]$/.test(o.tagName));return c.forEach(o=>r.appendChild(o)),c.some(o=>o.classList.contains("block"))},M=(n,a,s,r)=>{const c=document.querySelector('[data-region="local_multidash-sections"]');if(!c)return;const o=document.activeElement instanceof HTMLElement?document.activeElement:null,m=n.map(e=>f(e.id)),E=new Map(m.map(e=>[e,e?.getBoundingClientRect().top??0]));n.forEach((e,t)=>{const l=m[t];if(l){c.children[t]!==l&&c.insertBefore(l,c.children[t]??null),l.hidden=!1,l.setAttribute("aria-label",r("section_label",t+1));for(let d=0;d<s;d++){const i=h(e.id,d);if(!i)continue;const u=e.widths[d];i.hidden=u===void 0,i.setAttribute("aria-label",r("column_label",{section:t+1,column:d+1})),u!==void 0&&(i.classList.forEach(g=>/^col-md-\d+$/.test(g)&&i.classList.remove(g)),i.classList.add(`col-md-${u}`),i.dataset.width=String(u))}}});for(const e of a){const t=f(e);t&&(t.hidden=!0,c.appendChild(t))}if(o&&document.activeElement!==o&&o.isConnected&&o.focus({preventScroll:!0}),!window.matchMedia("(prefers-reduced-motion: reduce)").matches)for(const e of m){const t=e?E.get(e):void 0;if(!e||e.dataset.dragging||t===void 0||t===0)continue;const l=t-e.getBoundingClientRect().top;Math.abs(l)<1||e.animate([{transform:`translateY(${l}px)`},{transform:"none"}],{duration:180,easing:"cubic-bezier(.2, 0, 0, 1)"})}};export{M as arrange,p as blockCount,h as columnElement,L as moveBlocks,f as sectionElement};
