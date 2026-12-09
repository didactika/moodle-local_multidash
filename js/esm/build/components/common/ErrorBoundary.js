import{Component as o}from"react";import{jsx as e,jsxs as n}from"react/jsx-runtime";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * What is shown in the place of a page that failed while it was drawn, so the person is told and can load it again.
 *
 * @module     local_multidash/components/common/ErrorBoundary
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */class a extends o{state={failed:!1};static getDerivedStateFromError(){return{failed:!0}}componentDidCatch(r,t){window.console.error("local_multidash",r,t.componentStack)}render(){if(!this.state.failed)return this.props.children;const{strings:r}=this.props;return n("div",{className:"alert alert-danger",role:"alert","data-region":"page-error",children:[e("h5",{className:"alert-heading",children:r.error_page_title}),e("p",{className:"mb-2",children:r.error_page_text}),e("button",{type:"button",className:"btn btn-sm btn-outline-danger",onClick:()=>window.location.reload(),children:r.error_page_reload})]})}}var s=a;export{s as default};
