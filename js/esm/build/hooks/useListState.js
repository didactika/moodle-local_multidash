import{useCallback as r,useEffect as w,useRef as d,useState as l}from"react";import{parseState as m,stateQuery as S}from"../lib/listing";/**
 * This file is part of Moodle - https://moodle.org/
 * Moodle is free software under the GNU General Public License, version 3 or later.
 *
 * What the person asked of a list, kept in the address of the page so that a refresh or a shared link shows the same list.
 *
 * Changing the state filters the list at once and never reloads the page; the address follows a moment later.
 *
 * @module     local_multidash/hooks/useListState
 * @copyright  2026 Didactika.org
 * @author     Hector Arrechea <hectorlazaroarrechea@gmail.com>
 * @license    https://www.gnu.org/copyleft/gpl.html GNU GPL v3 or later
 */const p=300,h=(e,n)=>{const[o,a]=l(()=>m(window.location.search,e,n)),s=d(void 0);w(()=>(window.clearTimeout(s.current),s.current=window.setTimeout(()=>{const t=window.location.pathname+S(o,e,window.location.search)+window.location.hash;window.history.replaceState(window.history.state,"",t)},p),()=>window.clearTimeout(s.current)),[o,e]);const i=r(t=>{a(u=>({...u,page:0,...t}))},[]),c=r(()=>{a(t=>({query:"",status:"",perpage:t.perpage,page:0}))},[]);return{state:o,set:i,reset:c}};export{h as useListState};
