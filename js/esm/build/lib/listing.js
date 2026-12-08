/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * What a person asked of a list (a search, a status, a page) and the rows that answer it. Everything is filtered and paged
 * in the browser, since a site has a handful of dashboards.
 *
 * @module     local_multidash/lib/listing
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const o=["enabled","disabled"],p=(e,a,n)=>{const t=new URLSearchParams(e),r=Number(t.get("perpage")),s=Number(t.get("page")),g=t.get("status")??"";return{query:t.get("q")??"",status:o.includes(g)?g:"",perpage:t.has("perpage")&&n.includes(r)?r:a,page:Number.isInteger(s)&&s>0?s:0}},i=(e,a,n="")=>{const t=new URLSearchParams(n),r=(g,u)=>u?t.set(g,u):t.delete(g);r("q",e.query),r("status",e.status),r("perpage",e.perpage!==a?String(e.perpage):""),r("page",e.page>0?String(e.page):"");const s=t.toString();return s?"?"+s:""},c=(e,a)=>{if(a.status&&a.status!==e.status)return!1;const n=a.query.toLowerCase().split(/\s+/).filter(Boolean);if(n.length===0)return!0;const t=e.texts.join(" ").toLowerCase();return n.every(r=>t.includes(r))},m=(e,a,n)=>{const t=n>0?n:Math.max(1,e.length),r=Math.max(1,Math.ceil(e.length/t)),s=Math.min(Math.max(0,a),r-1);return{rows:e.slice(s*t,(s+1)*t),page:s,pages:r,total:e.length}};export{o as STATUSES,c as matches,m as paginate,p as parseState,i as stateQuery};
