/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Text of the page, which the server sends once with the properties of the component.
 *
 * @module     local_multidash/engine/text
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const g=e=>(n,t="")=>{const r=e[n]??"";return t!==null&&typeof t=="object"?Object.keys(t).reduce((p,c)=>p.split(`{${c}}`).join(String(t[c])),r):r.replace("{n}",String(t))},o=e=>String(e).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");export{g as createText,o as escape};
