import{Icon as r}from"../common/ui";import{jsx as o,jsxs as s}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * Who sees a dashboard of the site, told in a few soft badges, each in the colour of its kind: everyone, or the roles, the
 * cohorts, the people and whatever other plugins add, with the rest as a number.
 *
 * @module     local_multidash/components/dashboards/Audience
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const c=3,d={all:{icon:"i/users",tone:"primary"},role:{icon:"i/assignroles",tone:"info"},cohort:{icon:"i/cohort",tone:"success"},user:{icon:"i/user",tone:"warning"}},l={icon:"i/users",tone:"secondary"},p=({row:n,text:e})=>{if(n.everyone)return s("span",{className:"badge badge-soft rounded-pill text-bg-primary",children:[o(r,{name:"i/users",text:e})," ",e("audience_all_badge")]});if(n.audience.length===0)return s("span",{className:"badge badge-soft rounded-pill text-bg-warning",children:[o(r,{name:"i/warning",text:e})," ",e("audience_nobody")]});const t=Math.max(0,n.audience.length-c)+n.audienceMore;return s("span",{className:"d-flex flex-wrap gap-1",children:[n.audience.slice(0,c).map(a=>{const i=d[a.type]??l;return s("span",{className:`badge badge-soft rounded-pill text-bg-${i.tone}`,title:a.typelabel,children:[o(r,{name:i.icon,text:e})," ",a.label]},`${a.type}:${a.label}`)}),t>0&&o("span",{className:"badge badge-soft rounded-pill text-bg-secondary",title:e("audience_more_title",t),children:e("audience_more",t)})]})};var u=p;export{u as default};
