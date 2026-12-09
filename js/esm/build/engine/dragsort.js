/**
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
 */const w=e=>{const o=e.offsetParent instanceof HTMLElement?e.offsetParent:document.body;return o.getBoundingClientRect().top+o.clientTop+e.offsetTop},b=(e,o)=>{const t=e.element(e.id);if(!t)return;const p=e.ids(),g=Math.max(0,o.clientY-t.getBoundingClientRect().top);t.dataset.dragging="1",e.onStart?.(),window.scrollBy(0,w(t)-(o.clientY-Math.min(g,t.offsetHeight/2)));const M=Math.min(g,t.offsetHeight/2);let i=o.clientY,a=0;const f=()=>{t.style.transform=`translateY(${i-M-w(t)}px)`},v=()=>{const n=e.ids(),r=n.indexOf(e.id);let s=r;if(n.forEach((d,c)=>{const m=c===r?null:e.element(d);if(!m)return;const h=w(m)+m.offsetHeight/2;c<r&&i<h?s=Math.min(s,c):c>r&&i>h&&(s=Math.max(s,c))}),s!==r){const d=[...n];d.splice(r,1),d.splice(s,0,e.id),e.onMove(d),window.requestAnimationFrame(f)}f()},E=()=>{const n=i<72?-14:i>window.innerHeight-72?14:0;if(n===0){a=0;return}window.scrollBy(0,n),v(),a=window.requestAnimationFrame(E)},u=n=>{i=n.clientY,v(),a===0&&(a=window.requestAnimationFrame(E))},l=()=>{window.removeEventListener("pointermove",u),window.removeEventListener("pointerup",l),window.removeEventListener("pointercancel",l),window.cancelAnimationFrame(a);const n=t.style.transform;t.style.transform="",delete t.dataset.dragging,e.onEnd?.(),e.settle!==!1&&n&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches&&t.animate([{transform:n},{transform:"none"}],{duration:160,easing:"cubic-bezier(.2, 0, 0, 1)"}),e.onDrop(p,e.ids())};window.addEventListener("pointermove",u),window.addEventListener("pointerup",l),window.addEventListener("pointercancel",l),f()};export{b as startDrag};
