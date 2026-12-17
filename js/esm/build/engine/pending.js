import i from"@moodle/lms/core/pending";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Tells Behat that something is on its way, so a test waits until the page shows it. Moodle tells it of each request; this is for
 * the rest: the wait for the typing to stop, the modules loaded on demand and drawing what the server answered.
 *
 * @module     local_multidash/engine/pending
 * @copyright  2026 Didactika.org
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const o=n=>{const t=new i(`local_multidash/${n}`);return()=>t.resolve()},s=async(n,t)=>{const e=o(n);try{return await t()}finally{window.setTimeout(e,0)}};export{o as startPending,s as whilePending};
