/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The colours the theme of the site declares as custom properties on the root of the page, read from its stylesheets, so a
 * theme that adds its own colours offers them too. A colour chosen among them is kept as var: and the name of its property.
 *
 * @module     local_multidash/lib/themecolours
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const l="var:",p=/(^|[\s,>+~(])(:root|html|body)(?![\w-])/,c=/^--[A-Za-z0-9_-]{1,64}$/,f=/^(inherit|initial|unset|revert|revert-layer|transparent|currentcolor)$/i,i=(t,r)=>{for(const e of Array.from(t)){const s=e;if(s.selectorText===void 0){const o=e;o.cssRules&&i(o.cssRules,r);continue}if(p.test(s.selectorText))for(const o of Array.from(s.style))c.test(o)&&r.add(o)}};let n=null;const g=()=>{if(n===null){const t=new Set;for(const e of Array.from(document.styleSheets))try{i(e.cssRules,t)}catch{continue}const r=window.getComputedStyle(document.documentElement);n=[...t].sort().map(e=>({name:e,value:r.getPropertyValue(e).trim()})).filter(({value:e})=>e!==""&&!f.test(e)&&window.CSS.supports("color",e))}return n},m=(t,r)=>{const e=r.toLowerCase().replace(/-/g," ").split(/\s+/).filter(Boolean);return t.filter(({name:s,value:o})=>{const u=`${s.replace(/-/g," ")} ${o}`.toLowerCase();return e.every(a=>u.includes(a))})},y=t=>{const r=t.startsWith(l)?t.slice(l.length):"";return c.test(r)?r:null},d=t=>t.replace(/^--(bs-)?/,"").replace(/-/g," ");export{l as VARIABLE_PREFIX,d as colourLabel,m as searchColours,g as themeColours,y as variableOf};
