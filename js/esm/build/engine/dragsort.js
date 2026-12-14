import{dropTooltips as y}from"./tooltip";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Putting things of a list in another order by dragging one of them by its handle: the thing follows the pointer, lifted over
 * the others, and changes place with them as it passes their middle; the page scrolls when the pointer nears the top or the
 * bottom of the window. Where things are is read from the layout of the page, so the slides of the others never mislead it.
 *
 * @module     local_multidash/engine/dragsort
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const h=72,M=14,g=e=>{const o=e.offsetParent instanceof HTMLElement?e.offsetParent:document.body;return o.getBoundingClientRect().top+o.clientTop+e.offsetTop},T=(e,o)=>{const t=e.element(e.id);if(!t)return;const b=e.ids(),w=Math.max(0,o.clientY-t.getBoundingClientRect().top);t.dataset.dragging="1",y(t),document.documentElement.dataset.lmdDragging="1",e.onStart?.(),window.scrollBy(0,g(t)-(o.clientY-Math.min(w,t.offsetHeight/2)));const L=Math.min(w,t.offsetHeight/2);let i=o.clientY,s=0;const m=()=>{t.style.transform=`translateY(${i-L-g(t)}px)`},u=()=>{const n=e.ids(),r=n.indexOf(e.id);let d=r;if(n.forEach((a,c)=>{const f=c===r?null:e.element(a);if(!f)return;const E=g(f)+f.offsetHeight/2;c<r&&i<E?d=Math.min(d,c):c>r&&i>E&&(d=Math.max(d,c))}),d!==r){const a=[...n];a.splice(r,1),a.splice(d,0,e.id),e.onMove(a),window.requestAnimationFrame(m)}m()},v=()=>{const n=i<h?-M:i>window.innerHeight-h?M:0;if(n===0){s=0;return}window.scrollBy(0,n),u(),s=window.requestAnimationFrame(v)},p=n=>{i=n.clientY,u(),s===0&&(s=window.requestAnimationFrame(v))},l=()=>{window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",l),window.removeEventListener("pointercancel",l),window.cancelAnimationFrame(s);const n=t.style.transform;t.style.transform="",delete t.dataset.dragging,delete document.documentElement.dataset.lmdDragging,e.onEnd?.(),e.settle!==!1&&n&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&t.animate([{transform:n},{transform:"none"}],{duration:160,easing:"cubic-bezier(.2, 0, 0, 1)"}),e.onDrop(b,e.ids())};window.addEventListener("pointermove",p),window.addEventListener("pointerup",l),window.addEventListener("pointercancel",l),m()};export{T as startDrag};
