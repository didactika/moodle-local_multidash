import{Icon as r}from"../../ds/ui";import{jsx as s,jsxs as l}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Who gets a dashboard of the site, told in a few badges: everyone, or the roles, the cohorts and the people it is given to,
 * with the rest as a number.
 *
 * @module     local_multidash/components/dashboards/Audience
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const o=3,t={role:"i/assignroles",cohort:"i/cohort",user:"i/user"},c=({row:a,text:e})=>{if(a.everyone)return l("span",{className:"badge rounded-pill text-bg-primary",children:[s(r,{name:"i/users",text:e})," ",e("audience_all_badge")]});if(a.audience.length===0)return s("small",{className:"text-muted",children:e("audience_nobody")});const d=Math.max(0,a.audience.length-o)+a.audienceMore;return l("span",{className:"d-flex flex-wrap gap-1",children:[a.audience.slice(0,o).map(n=>l("span",{className:"badge rounded-pill text-bg-secondary",title:e(`audience_type_${n.type}`),children:[s(r,{name:t[n.type],text:e})," ",n.label]},`${n.type}:${n.label}`)),d>0&&s("span",{className:"badge rounded-pill text-bg-secondary border",title:e("audience_more_title",d),children:e("audience_more",d)})]})};var p=c;export{p as default};
