/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * What a person asked of a list: a search, a filter, the size of the page and the page. The server answers with the rows of
 * that page.
 *
 * @module     local_multidash/lib/listing
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const o={site:["enabled","disabled"],own:[],all:["site","own"]},i=["enabled","disabled","site","own"],u=(t,a,g)=>{const e=new URLSearchParams(t),r=Number(e.get("perpage")),s=Number(e.get("page")),n=e.get("status")??"";return{query:e.get("q")??"",status:i.includes(n)?n:"",perpage:e.has("perpage")&&g.includes(r)?r:a,page:Number.isInteger(s)&&s>0?s:0}},c=(t,a,g="")=>{const e=new URLSearchParams(g),r=(n,p)=>p?e.set(n,p):e.delete(n);r("q",t.query),r("status",t.status),r("perpage",t.perpage!==a?String(t.perpage):""),r("page",t.page>0?String(t.page):"");const s=e.toString();return s?"?"+s:""};export{o as FILTERS,i as STATUSES,u as parseState,c as stateQuery};
