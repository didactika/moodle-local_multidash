import{Icon as i}from"../common/ui";import{jsx as s,jsxs as t}from"react/jsx-runtime";/**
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
 */const c=3,l={all:{icon:"i/users",tone:"primary"},role:{icon:"i/assignroles",tone:"info"},cohort:{icon:"i/cohort",tone:"success"},user:{icon:"i/user",tone:"warning"}},d={icon:"i/users",tone:"secondary"},p=({row:n,text:e})=>{if(n.everyone)return t("span",{className:"badge badge-soft rounded-pill text-bg-primary",children:[s(i,{name:"i/users",text:e})," ",e("audience_all_badge")]});if(n.audience.length===0)return s("span",{className:"small text-muted",children:e("audience_nobody")});const o=Math.max(0,n.audience.length-c)+n.audienceMore;return t("span",{className:"d-flex flex-wrap gap-1",children:[n.audience.slice(0,c).map(a=>{const r=l[a.type]??d;return t("span",{className:`badge badge-soft rounded-pill text-bg-${r.tone}`,title:a.typelabel,children:[s(i,{name:r.icon,text:e})," ",a.label]},`${a.type}:${a.label}`)}),o>0&&s("span",{className:"badge badge-soft rounded-pill text-bg-secondary",title:e("audience_more_title",o),children:e("audience_more",o)})]})};var g=p;export{g as default};
