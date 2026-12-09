/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Where a menu that opens inside a box that scrolls is put, so the box never cuts it.
 *
 * @module     local_multidash/lib/float
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const u=o=>{const s=o.querySelector("button"),t=o.querySelector(".dropdown-menu");if(!s||!t||(t.style.position="",t.style.inset="",!o.closest(".table-responsive")||!t.classList.contains("show")))return;const i=2,e=8;t.style.position="fixed",t.style.inset="0 auto auto 0";const n=s.getBoundingClientRect(),a=Math.max(e,Math.min(n.right-t.offsetWidth,window.innerWidth-t.offsetWidth-e)),c=n.bottom+i,r=c+t.offsetHeight>window.innerHeight-e?Math.max(e,n.top-t.offsetHeight-i):c,l=t.getBoundingClientRect();t.style.inset=`${r-l.top}px auto auto ${a-l.left}px`};export{u as place};
