/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * What a person asked of a list (a search, a filter, a page) and the rows that answer it. Everything is filtered and paged
 * in the browser, since a site has a handful of dashboards.
 *
 * @module     local_multidash/lib/listing
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const p={site:["enabled","disabled"],own:[],all:["site","own"]},o=["enabled","disabled","site","own"],u=(e,n,a)=>{const t=new URLSearchParams(e),s=Number(t.get("perpage")),r=Number(t.get("page")),g=t.get("status")??"";return{query:t.get("q")??"",status:o.includes(g)?g:"",perpage:t.has("perpage")&&a.includes(s)?s:n,page:Number.isInteger(r)&&r>0?r:0}},c=(e,n,a="")=>{const t=new URLSearchParams(a),s=(g,i)=>i?t.set(g,i):t.delete(g);s("q",e.query),s("status",e.status),s("perpage",e.perpage!==n?String(e.perpage):""),s("page",e.page>0?String(e.page):"");const r=t.toString();return r?"?"+r:""},l=(e,n)=>{if(n.status&&!e.tags.includes(n.status))return!1;const a=n.query.toLowerCase().split(/\s+/).filter(Boolean);if(a.length===0)return!0;const t=e.texts.join(" ").toLowerCase();return a.every(s=>t.includes(s))},m=(e,n,a)=>{const t=a>0?a:Math.max(1,e.length),s=Math.max(1,Math.ceil(e.length/t)),r=Math.min(Math.max(0,n),s-1);return{rows:e.slice(r*t,(r+1)*t),page:r,pages:s,total:e.length}};export{p as FILTERS,o as STATUSES,l as matches,m as paginate,u as parseState,c as stateQuery};
