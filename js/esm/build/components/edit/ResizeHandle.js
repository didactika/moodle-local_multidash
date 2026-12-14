import{useRef as v,useState as P}from"react";import{jsx as T,jsxs as R}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The handle between two columns of a section. Dragging it, or pressing the arrows while it has the focus, gives one column
 * the width the other loses, a twelfth of the row at a time, never leaving a column narrower than the least.
 *
 * @module     local_multidash/components/edit/ResizeHandle
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const y=(e,r,a,i)=>{const u=e[r]+e[r+1],o=Math.max(i,Math.min(u-i,e[r]+a)),l=[...e];return l[r]=o,l[r+1]=u-o,l};function h({widths:e,index:r,least:a,grid:i,disabled:u,onMove:o,onDone:l,text:g}){const c=v(null),m=v(e),[z,f]=P(!1),p=document.dir==="rtl",D=g("resize_label",{left:r+1,right:r+2});return T("div",{role:"separator",tabIndex:u?-1:0,"aria-orientation":"vertical","aria-label":D,"aria-valuemin":a,"aria-valuemax":e[r]+e[r+1]-a,"aria-valuenow":e[r],"aria-valuetext":g("resize_value",{left:e[r],right:e[r+1],grid:i}),"data-region":"local_multidash-resize","data-dragging":z?"1":void 0,onPointerDown:t=>{if(u||t.button!==0)return;const n=t.currentTarget.parentElement?.parentElement;n&&(t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId),c.current={x:t.clientX,widths:e,unit:n.clientWidth/i},m.current=e,f(!0))},onPointerMove:t=>{const n=c.current;if(!n)return;const s=Math.round((t.clientX-n.x)/n.unit)*(p?-1:1),b=y(n.widths,r,s,a);b[r]!==m.current[r]&&(m.current=b,o(b))},onPointerUp:()=>{const t=c.current;c.current=null,f(!1),t&&m.current[r]!==t.widths[r]&&l(m.current,t.widths)},onPointerCancel:()=>{const t=c.current;c.current=null,f(!1),t&&o(t.widths)},onKeyDown:t=>{const n={ArrowLeft:-1,ArrowRight:1};if(u||!(t.key in n))return;t.preventDefault();const s=y(e,r,n[t.key]*(p?-1:1),a);s[r]!==e[r]&&(o(s),l(s,e))},children:R("span",{className:"badge text-bg-dark","data-region":"local_multidash-resize-value","aria-hidden":"true",children:[e[r]," \xB7 ",e[r+1]]})})}export{h as default,y as shift};
