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
 */const s=[12,24,48,96,0],t=(n,e,r)=>{const m=e>0?e:Math.max(r,1);return{from:r===0?0:n*m+1,to:Math.min(r,(n+1)*m)}},b=(n,e,r=s)=>{const m=r.includes(0);return{sizes:r.filter(u=>!m||u===0||u<e),shown:m&&(n===0||n>=e)?0:n}},o=(n,e)=>n>0?Math.max(0,Math.ceil(e/n)-1):0;export{s as PAGE_SIZES,b as fitPageSizes,o as lastPage,t as pageRange};
