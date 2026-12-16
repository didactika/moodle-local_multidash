/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * The rows each page of a list covers.
 *
 * @module     local_multidash/lib/paging
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const r=(m,n,e)=>({from:e===0?0:m*n+1,to:Math.min(e,(m+1)*n)}),b=(m,n)=>Math.max(0,Math.ceil(n/m)-1);export{b as lastPage,r as pageRange};
