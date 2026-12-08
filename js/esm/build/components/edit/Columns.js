import{jsx as s}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * A small drawing of how a section is split: one bar for each column, as wide as the column.
 *
 * @module     local_multidash/components/edit/Columns
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */function o({widths:e,large:a=!1}){return s("span",{className:"d-flex gap-1","data-region":"local_multidash-columns","data-size":a?"large":"small","aria-hidden":"true",children:e.map((l,n)=>s("span",{style:{flexGrow:l}},n))})}const t=(e,a)=>e.length===a.length&&e.every((l,n)=>l===a[n]);export{o as default,t as sameSplit};
