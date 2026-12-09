/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The sizes of the pages of a list and the rows each page covers.
 *
 * @module     local_multidash/lib/paging
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const s=[12,24,48,96,0],t=(n,e,m)=>{const r=e>0?e:Math.max(m,1);return{from:m===0?0:n*r+1,to:Math.min(m,(n+1)*r)}},u=(n,e)=>({sizes:s.filter(m=>m===0||m<e),shown:n>0&&n<e?n:0}),b=(n,e)=>n>0?Math.max(0,Math.ceil(e/n)-1):0;export{s as PAGE_SIZES,u as fitPageSizes,b as lastPage,t as pageRange};
