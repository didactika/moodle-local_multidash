import{dropTooltips as L}from"./tooltip";/**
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
 */const h=72,M=14,w=e=>{const r=e.offsetParent instanceof HTMLElement?e.offsetParent:document.body;return r.getBoundingClientRect().top+r.clientTop+e.offsetTop},y=(e,r)=>{const t=e.element(e.id);if(!t)return;const b=e.ids(),g=Math.max(0,r.clientY-t.getBoundingClientRect().top);t.dataset.dragging="1",L(t),document.documentElement.dataset.lmdDragging="1",e.onStart?.(),window.scrollBy(0,w(t)-(r.clientY-Math.min(g,t.offsetHeight/2)));const D=Math.min(g,t.offsetHeight/2);let i=r.clientY,d=0;const m=()=>{t.style.transform=`translateY(${i-D-w(t)}px)`},u=()=>{const n=e.ids(),o=n.indexOf(e.id);let s=o;if(n.forEach((a,c)=>{const f=c===o?null:e.element(a);if(!f)return;const E=w(f)+f.offsetHeight/2;c<o&&i<E?s=Math.min(s,c):c>o&&i>E&&(s=Math.max(s,c))}),s!==o){const a=[...n];a.splice(o,1),a.splice(s,0,e.id),e.onMove(a),window.requestAnimationFrame(m)}m()},v=()=>{const n=i>window.innerHeight-h?M:0,o=i<h?-M:n;if(o===0){d=0;return}window.scrollBy(0,o),u(),d=window.requestAnimationFrame(v)},p=n=>{i=n.clientY,u(),d===0&&(d=window.requestAnimationFrame(v))},l=()=>{window.removeEventListener("pointermove",p),window.removeEventListener("pointerup",l),window.removeEventListener("pointercancel",l),window.cancelAnimationFrame(d);const n=t.style.transform;t.style.transform="",delete t.dataset.dragging,delete document.documentElement.dataset.lmdDragging,e.onEnd?.(),e.settle!==!1&&n&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&t.animate([{transform:n},{transform:"none"}],{duration:160,easing:"cubic-bezier(.2, 0, 0, 1)"}),e.onDrop(b,e.ids())};window.addEventListener("pointermove",p),window.addEventListener("pointerup",l),window.addEventListener("pointercancel",l),m()},H=e=>e==="ArrowUp"?-1:e==="ArrowDown"?1:0;export{y as startDrag,H as stepOf};
