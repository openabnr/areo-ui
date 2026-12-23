import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-BTH7giWA.js";import{l as a,t as o}from"./utils-CXswP1E2.js";import{n as s,t as c}from"./dist-DxSsHBlF.js";import{n as l,t as u}from"./Button-BGBd9dZd.js";import{t as d}from"./server.browser-D_9GGfi_.js";import{n as f,t as p}from"./createLucideIcon-B3SUvfBc.js";import{n as m,t as h}from"./chevron-right-DwvCy6iW.js";import{n as ee,t as g}from"./layers-D9PvFtdV.js";import{n as te,t as ne}from"./Checkbox-pndiw-cH.js";import{i as re,n as ie,r as ae,t as _}from"./Collapsible-1MDBTAV-.js";var oe,v;function se(){return(se=e((()=>{f(),oe={name:`folder`,size:24,node:[[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,key:`1kt360`}]]},oe.node,v=p(oe)})))()}var ce,y;function b(){return(b=e((()=>{f(),ce={name:`grip-vertical`,size:24,node:[[`circle`,{cx:`9`,cy:`12`,r:`1`,key:`1vctgf`}],[`circle`,{cx:`9`,cy:`5`,r:`1`,key:`hp0tcf`}],[`circle`,{cx:`9`,cy:`19`,r:`1`,key:`fkjjf6`}],[`circle`,{cx:`15`,cy:`12`,r:`1`,key:`1tmaij`}],[`circle`,{cx:`15`,cy:`5`,r:`1`,key:`19l28e`}],[`circle`,{cx:`15`,cy:`19`,r:`1`,key:`f4zoj3`}]]},ce.node,y=p(ce)})))()}function x(e){return e?Array.from(e.querySelectorAll(it)).filter(e=>!e.closest(`[hidden]`)):[]}function le(e){return x(e).at(0)?.dataset.itemId??null}function ue(){let e=null,t=null,n=null,r=new Set,i=new Set,a=()=>{if(e!==null&&r.has(e))return e;let t=n?.()??null;return t!==null&&r.has(t)?t:r.values().next().value??null},o=()=>{let e=a();if(e!==t){t=e;for(let e of i)e()}};return{subscribe:e=>(i.add(e),()=>{i.delete(e)}),getSnapshot:()=>t,setFirstItemResolver:e=>{n=e,o()},register:t=>(r.add(t),o(),()=>{r.delete(t),e===t&&(e=null),o()}),setActive:t=>{r.has(t)&&e!==t&&(e=t,o())}}}function de(){let e=(0,I.useContext)(mt);if(!e)throw Error(`TreeItem must be used within a Tree component.`);return e}function fe(){return(0,I.useContext)(ht)}function pe(e,t){return t?`mixed`:e}function S(e,t){return e?`cursor-not-allowed`:t?`cursor-default`:`cursor-pointer`}function me(e,t=180){let n=e.trim().length===0,r=n?0:Math.max(0,t),[i,a]=(0,I.useState)(e);return(0,I.useEffect)(()=>{let t=globalThis.setTimeout(()=>{a(n?``:e)},r);return()=>{globalThis.clearTimeout(t)}},[e,n,r]),n?``:r<=0?e:i}function C(e,t,n){return n?n(e,t):{...e,children:t}}function w(e,t,n,r,i){let a=n.getId(e),o=n.getLabel(e).toLowerCase().includes(t),s=n.getChildren(e),c=s?he(s,t,n,r,i):[];return!o&&c.length===0?null:(o&&r.add(a),c.length>0&&i.push(a),C(e,c,n.withChildren))}function he(e,t,n,r,i){let a=[];for(let o of e){let e=w(o,t,n,r,i);e!==null&&a.push(e)}return a}function T(e,t,n){let r=t.trim().toLowerCase();if(!r)return{nodes:e,expandedIds:[],matchedIds:new Set};let i=new Set,a=[];return{nodes:he(e,r,n,i,a),expandedIds:a,matchedIds:i}}function E(e,t,n){let r=[],i=[...e];for(;i.length>0;){let e=i.pop();if(!e)continue;let a=n(e);if(a&&a.length>0){r.push(t(e));for(let e=a.length-1;e>=0;--e)i.push(a[e])}}return r}function ge(e){return typeof e==`string`||typeof e==`number`?String(e):``}function _e(e){return I.Children.toArray(e).length>0}function D(e){return(0,I.isValidElement)(e)&&e.type===I.Fragment}function O(e){return(0,I.isValidElement)(e)&&e.type===F}function k(e,t=[]){return I.Children.forEach(e,e=>{if(D(e)){k(e.props.children,t);return}O(e)&&_e(e.props.children)&&(t.push(e.props.itemId),k(e.props.children,t))}),t}function A(e,t,n){let r=[];return I.Children.forEach(e,e=>{if(D(e)){r.push(...A(e.props.children,t,n));return}if(!O(e))return;let{itemId:i,disabled:a=!1,readOnly:o=!1,children:s}=e.props;r.push(i),n.push(i);let c=A(s,t,n);t.set(i,{id:i,disabled:a,readOnly:o,childIds:c})}),r}function ve(e){let t=new Map,n=[];return{nodes:t,allIds:n,rootIds:A(e,t,n)}}function ye(e,t,n=[]){let r=t.nodes.get(e);if(!r||r.disabled)return n;if(r.childIds.length===0)return n.push(r.id),n;for(let e of r.childIds)ye(e,t,n);return n}function j(e,t,n=[]){let r=t.nodes.get(e);if(!r||r.disabled||r.readOnly)return n;if(r.childIds.length===0)return n.push(r.id),n;for(let e of r.childIds)j(e,t,n);return n}function M(e,t){let n=[];for(let r of e)j(r,t,n);return n}function be(e){return M(e.rootIds,e)}function xe(e,t){let n=new Set;for(let r of e){let e=t.nodes.get(r);if(!e||e.childIds.length===0){n.add(r);continue}for(let e of ye(r,t))n.add(e)}return n}function Se(e,t,n,r){let i=r.get(e);if(i!==void 0)return i;let a=t.nodes.get(e);if(!a||a.childIds.length===0){let t=n.has(e)?`checked`:`unchecked`;return r.set(e,t),t}let o=0,s=!1;for(let e of a.childIds){let i=Se(e,t,n,r);i===`checked`?o+=1:i===`indeterminate`&&(s=!0)}let c=`unchecked`;return o===a.childIds.length?c=`checked`:(o>0||s)&&(c=`indeterminate`),r.set(e,c),c}function Ce(e,t){let n=xe(e,t),r=new Map,i=[],a=[],o=[];for(let e of t.allIds){let s=Se(e,t,n,r),c=t.nodes.get(e);s===`checked`?(i.push(e),c?.childIds.length===0&&a.push(e)):s===`indeterminate`&&o.push(e)}return{checkedIds:i,leafCheckedIds:a,indeterminateIds:o,checkedSet:new Set(i),indeterminateSet:new Set(o)}}function we(e,t,n){let r=j(e,n);if(r.length===0)return null;let i=new Set(t.leafCheckedIds),a=r.every(e=>i.has(e));for(let e of r)a?i.delete(e):i.add(e);return Array.from(i)}function N(e,t,n){if(t.length===0)return null;let r=new Set(e);for(let e of t)n===`add`?r.add(e):r.delete(e);return Array.from(r)}function Te({readOnly:e,checkedIds:t,defaultCheckedIds:n,onCheckedIdsChange:r,hierarchy:i}){let[a,o]=(0,I.useState)(n),s=t!==void 0,c=s?t:a,l=(0,I.useMemo)(()=>Ce(c,i),[c,i]),u=(0,I.useCallback)(e=>{let t=Ce(e,i),n=[...t.checkedIds];s||o(n),r?.(n,{checkedIds:t.checkedIds,leafCheckedIds:t.leafCheckedIds,indeterminateIds:t.indeterminateIds})},[i,s,r]),d=(0,I.useCallback)((t,n)=>{if(e)return;let r=N(l.leafCheckedIds,t,n);r!==null&&u(r)},[e,l.leafCheckedIds,u]);return{checkState:l,toggleCheck:(0,I.useCallback)(t=>{if(e)return;let n=we(t,l,i);n!==null&&u(n)},[e,l,i,u]),checkAll:(0,I.useCallback)(()=>{d(be(i),`add`)},[i,d]),uncheckAll:(0,I.useCallback)(()=>{d(be(i),`delete`)},[i,d]),checkIds:(0,I.useCallback)(e=>{d(M(e,i),`add`)},[i,d]),uncheckIds:(0,I.useCallback)(e=>{d(M(e,i),`delete`)},[i,d])}}function Ee(e,t,n){let{itemId:r,label:i,children:a}=e.props,o=ge(i).toLowerCase().includes(t),s=De(a,t,n);return!o&&s.nodes.length===0?null:(s.nodes.length>0&&n.push(r),(0,I.cloneElement)(e,{children:s.nodes.length>0?s.nodes:void 0}))}function De(e,t,n=[]){let r=[];return I.Children.forEach(e,e=>{if(e!=null&&typeof e!=`boolean`){if(D(e)){let i=De(e.props.children,t,n);r.push(...i.nodes);return}if(O(e)){let i=Ee(e,t,n);i!==null&&r.push(i);return}r.push(e)}}),{nodes:r,expandedIds:n}}function Oe(e,t){let n=x(e.closest(nt)),r=n.indexOf(e);if(r===-1)return;let i=r+t;i<0||i>=n.length||n.at(i)?.focus()}function ke(e,t){let n=x(e.closest(nt));(t===`first`?n.at(0):n.at(-1))?.focus()}function Ae(e){x(e.querySelector(st)).at(0)?.focus()}function je(e){(e.parentElement?.closest(rt))?.focus()}function Me(e){e.closest(rt)?.focus({preventScroll:!0})}function Ne(e,t){if(t.isExpandable&&!t.isExpanded){t.onToggleExpand();return}t.hasChildren&&t.isExpanded&&Ae(e)}function Pe(e,t){if(t.isExpandable&&t.isExpanded){t.onToggleExpand();return}je(e)}function Fe(e,t,n){switch(e){case`ArrowDown`:return Oe(t,1),!0;case`ArrowUp`:return Oe(t,-1),!0;case`Home`:return ke(t,`first`),!0;case`End`:return ke(t,`last`),!0;case`ArrowRight`:return Ne(t,n),!0;case`ArrowLeft`:return Pe(t,n),!0;case`Enter`:case` `:return n.onActivate(),!0;default:return!1}}function Ie(e,t){Fe(e.key,e.currentTarget,t)&&(e.preventDefault(),e.stopPropagation())}function Le(e){return e instanceof Element&&!!e.closest(ot)}function Re(e){return e instanceof Element&&!!e.closest(at)}function ze(e){return Re(e.target)||Le(e.target)?!0:e.target instanceof Element&&e.target.closest(rt)!==e.currentTarget}function Be(e,t,n){let r=new Set(e);return n?r.add(t):r.delete(t),Array.from(r)}function Ve(e,t){let n=new Set(e);for(let e of t)n.add(e);return Array.from(n)}function He(e,t){let n=new Set(e);for(let e of t)n.delete(e);return Array.from(n)}function Ue(e){return e.expandedIds===void 0?e.isSearchFiltering?e.searchExpandedOverride?.query===e.effectiveSearchQuery?e.searchExpandedOverride.ids:e.searchMatchedExpandedIds??e.internalExpanded:e.internalExpanded:e.expandedIds}function We({expandedIds:e,defaultExpandedIds:t,onExpandedIdsChange:n,expandableIds:r,isSearchFiltering:i,effectiveSearchQuery:a,searchMatchedExpandedIds:o,renderedChildren:s}){let[c,l]=(0,I.useState)(t),[u,d]=(0,I.useState)(null),f=(0,I.useRef)(new Set),p=Ue({isSearchFiltering:i,expandedIds:e,internalExpanded:c,searchExpandedOverride:u,effectiveSearchQuery:a,searchMatchedExpandedIds:o}),m=(0,I.useMemo)(()=>new Set(p),[p]),h=(0,I.useCallback)(t=>{e===void 0&&(i?d({query:a,ids:t}):l(t)),n?.(t)},[e,i,a,n]),ee=(0,I.useCallback)(e=>(f.current.add(e),()=>{f.current.delete(e)}),[]),g=(0,I.useCallback)((e,t)=>{h(Be(m,e,t))},[m,h]);return{expandedSet:m,setExpanded:g,toggleExpand:(0,I.useCallback)(e=>{g(e,!m.has(e))},[m,g]),registerExpandableId:ee,expandAll:(0,I.useCallback)(()=>{let e=Array.from(new Set([...r??[],...k(s),...f.current]));h(e)},[r,s,h]),collapseAll:(0,I.useCallback)(()=>{h([])},[h]),expandIds:(0,I.useCallback)(e=>{h(Ve(m,e))},[m,h]),collapseIds:(0,I.useCallback)(e=>{h(He(m,e))},[m,h])}}function Ge(e){let t=e.variant===`selectable`,n=e.variant===`checkable`,r=!e.disabled&&(e.treeReadOnly||e.readOnly),i=e.hasChildren||e.expandableIdSet.has(e.itemId),a=i&&e.expandedSet.has(e.itemId),o=t&&!e.disabled&&(e.selected??e.selectedId===e.itemId),s=n&&e.checkedSet.has(e.itemId),c=n&&e.indeterminateSet.has(e.itemId);return{isSelectable:t,isCheckable:n,isReadOnly:r,hasChildren:e.hasChildren,isExpandable:i,isExpanded:a,isSelected:o,isChecked:s,isIndeterminate:c}}function Ke(e){e.disabled||(e.variant===`checkable`&&!e.readOnly?e.toggleCheck(e.itemId):e.variant===`selectable`&&!e.readOnly?e.selectItem(e.itemId):e.variant==="default"&&e.isExpandable&&e.toggleExpand(e.itemId),e.onItemClick?.(e.itemId))}function qe({text:e,query:t=``}){let n=t.trim();if(!n)return e;let r=e.toLowerCase(),i=n.toLowerCase(),a=[],o=0;for(;o<e.length;){let t=r.indexOf(i,o);if(t===-1){a.push(e.slice(o));break}t>o&&a.push(e.slice(o,t));let s=e.slice(t,t+n.length);a.push((0,L.jsx)(`mark`,{"data-slot":`tree-highlight`,className:`${dt} bg-alert-warning-bg font-medium text-alert-warning-fg`,children:s},`${t}-${s}`)),o=t+n.length}return a}function Je(e,t){return t.trim()&&(typeof e==`string`||typeof e==`number`)?(0,L.jsx)(qe,{text:String(e),query:t}):e}function Ye({level:e,indentSize:t,selected:n}){if(e<=0)return null;let r=[];for(let t=0;t<e;t+=1)r.push(t);return r.map(e=>(0,L.jsx)(`span`,{"aria-hidden":`true`,"data-slot":`tree-indent-guide`,style:{left:`${e*t+lt}px`},className:o(`pointer-events-none absolute top-0 bottom-0 border-l`,n?`border-white/30`:`border-secondary-border`)},e))}function Xe({expandable:e,isExpanded:t,selected:n,disabled:r}){return e?(0,L.jsx)(ae,{tabIndex:-1,disabled:r,"aria-label":t?`Collapse`:`Expand`,onClick:e=>{e.stopPropagation(),Me(e.currentTarget)},render:(0,L.jsx)(u,{type:`button`,variant:`ghost`,size:`sm`,iconOnly:!0,className:o(`h-4 min-h-4 w-4 pt-0 pr-0 pb-0 pl-0 text-inherit focus-visible:outline-none`,n?`hover:bg-white/15 active:bg-white/20`:`hover:bg-primary/15 active:bg-primary/20`)}),children:(0,L.jsx)(h,{"aria-hidden":`true`,strokeWidth:2,className:o(`h-3 w-3 shrink-0 transition-transform duration-150 motion-reduce:transition-none`,n?`text-white`:`text-secondary-border-active`,t&&`rotate-90`)})}):(0,L.jsx)(`span`,{className:`h-4 w-4 shrink-0`,"aria-hidden":`true`})}function P({ref:e,size:t=`md`,variant:n=`default`,readOnly:r=!1,selectedId:i,defaultSelectedId:a=null,onSelectedIdChange:s,checkedIds:c,defaultCheckedIds:l=[],onCheckedIdsChange:u,expandedIds:d,defaultExpandedIds:f=[],onExpandedIdsChange:p,onItemClick:m,expandableIds:h,searchQuery:ee=``,searchDebounceMs:g=180,filterOnSearch:te=!0,emptyMessage:ne=tt,indentSize:re=16,showIndentGuides:ie=!0,className:ae,children:_,...oe}){let v=n===`selectable`,[se,ce]=(0,I.useState)(a),y=(0,I.useRef)(null),[b]=(0,I.useState)(ue),x=(0,I.useMemo)(()=>ve(_),[_]),de=me(ee,g),fe=de.trim().toLowerCase(),pe=fe.length>0&&te,S=(0,I.useMemo)(()=>pe?De(_,fe):null,[_,pe,fe]),C=S?S.nodes:_,w=_e(C),he=(0,I.useMemo)(()=>new Set(h??[]),[h]),{expandedSet:T,setExpanded:E,toggleExpand:ge,registerExpandableId:D,expandAll:O,collapseAll:k,expandIds:A,collapseIds:ye}=We({expandedIds:d,defaultExpandedIds:f,onExpandedIdsChange:p,expandableIds:h,isSearchFiltering:pe,effectiveSearchQuery:de,searchMatchedExpandedIds:S?.expandedIds,renderedChildren:C}),{checkState:j,toggleCheck:M,checkAll:be,uncheckAll:xe,checkIds:Se,uncheckIds:Ce}=Te({readOnly:r,checkedIds:c,defaultCheckedIds:l,onCheckedIdsChange:u,hierarchy:x});(0,I.useImperativeHandle)(e,()=>({expandAll:O,collapseAll:k,expandIds:A,collapseIds:ye,checkAll:be,uncheckAll:xe,checkIds:Se,uncheckIds:Ce}),[O,k,A,ye,be,xe,Se,Ce]),(0,I.useEffect)(()=>{b.setFirstItemResolver(()=>le(y.current))},[b,w,C]);let we=i!==void 0,N=we?i:se,Ee=(0,I.useCallback)(e=>{v&&!r&&N!==e&&(we||ce(e),s?.(e))},[v,r,N,we,s]),Oe=(0,I.useMemo)(()=>({size:t,variant:n,readOnly:r,selectedId:N,checkedSet:j.checkedSet,indeterminateSet:j.indeterminateSet,expandedSet:T,expandableIdSet:he,searchQuery:de,indentSize:re,showIndentGuides:ie,focusStore:b,onItemClick:m,selectItem:Ee,toggleCheck:M,toggleExpand:ge,setExpanded:E,registerExpandableId:D}),[t,n,r,N,j.checkedSet,j.indeterminateSet,T,he,de,re,ie,b,m,Ee,M,ge,E,D]);return!w&&ne?(0,L.jsx)(`div`,{"data-slot":`tree-empty`,className:`pt-4 pb-4 text-center font-sans text-xs text-text-disabled select-none`,children:ne}):(0,L.jsx)(mt,{value:Oe,children:(0,L.jsx)(`ul`,{ref:y,role:`tree`,"data-slot":`tree`,"data-size":t,"data-variant":n,"data-readonly":r||void 0,className:o(ut,`font-sans text-secondary-foreground select-none`,ae),...oe,children:C})})}function Ze({labelId:e,level:t,indentSize:n,size:r,checkable:i,checked:a,indeterminate:s,selected:c,disabled:l,readOnly:u,showIndentGuides:d,expandable:f,isExpanded:p,leading:m,icon:h,renderedLabel:ee,actions:g,onCheckToggle:te}){return(0,L.jsxs)(`div`,{"data-slot":`tree-item-row`,"data-disabled":l||void 0,"data-readonly":u||void 0,style:{paddingLeft:`${t*n+ct}px`},className:gt({size:r,selected:c,disabled:l,readOnly:u}),children:[d?(0,L.jsx)(Ye,{level:t,indentSize:n,selected:c}):null,(0,L.jsx)(Xe,{expandable:f,isExpanded:p,selected:c,disabled:l}),m?(0,L.jsx)(`span`,{"data-slot":`tree-item-leading`,className:`flex shrink-0 items-center justify-center`,children:m}):null,i?(0,L.jsx)(`span`,{"data-slot":`tree-item-checkbox`,className:`flex shrink-0 items-center justify-center`,children:(0,L.jsx)(ne,{size:r,checked:a,indeterminate:s,disabled:l,readOnly:u,tabIndex:-1,"aria-labelledby":e,onClick:e=>{e.stopPropagation(),Me(e.currentTarget)},onCheckedChange:te})}):null,(0,L.jsxs)(`span`,{"data-slot":`tree-item-label`,className:o(`flex min-w-0 flex-1 items-center gap-x-1.5 gap-y-1.5 pt-0.5 pb-0.5 text-left`,S(l,u)),children:[h?(0,L.jsx)(`span`,{className:`flex h-4 min-w-4 shrink-0 items-center justify-center`,children:h}):null,(0,L.jsx)(`span`,{id:e,className:`min-w-0 flex-1 truncate`,children:ee})]}),g?(0,L.jsx)(`div`,{"data-slot":`tree-item-actions`,className:`ml-auto flex shrink-0 items-center gap-x-1 gap-y-1`,children:g}):null]})}function Qe(e,t,n,r,i){(0,I.useEffect)(()=>{if(!t)return r.register(e)},[t,r,e]),(0,I.useEffect)(()=>{if(n)return i(e)},[n,e,i])}function F({itemId:e,label:t,leading:n,icon:r,selected:i,disabled:a=!1,readOnly:s=!1,actions:c,className:l,children:u,onClick:d,onFocus:f,onKeyDown:p,...m}){let h=(0,I.useId)(),{size:ee,variant:g,readOnly:te,selectedId:ne,checkedSet:re,indeterminateSet:ae,expandedSet:oe,expandableIdSet:v,searchQuery:se,indentSize:ce,showIndentGuides:y,focusStore:b,onItemClick:x,selectItem:le,toggleCheck:ue,toggleExpand:S,setExpanded:me,registerExpandableId:C}=de(),{level:w}=fe(),{isSelectable:he,isCheckable:T,isReadOnly:E,hasChildren:ge,isExpandable:D,isExpanded:O,isSelected:k,isChecked:A,isIndeterminate:ve}=Ge({itemId:e,variant:g,disabled:a,readOnly:s,treeReadOnly:te,selected:i,selectedId:ne,hasChildren:_e(u),checkedSet:re,indeterminateSet:ae,expandedSet:oe,expandableIdSet:v}),ye=(0,I.useSyncExternalStore)(b.subscribe,()=>b.getSnapshot()===e,pt);Qe(e,a,D,b,C);let j=(0,I.useMemo)(()=>({level:w+1}),[w]),M=(0,I.useMemo)(()=>Je(t,se),[t,se]),be=()=>{Ke({itemId:e,disabled:a,readOnly:E,variant:g,isExpandable:D,selectItem:le,toggleCheck:ue,toggleExpand:S,onItemClick:x})},xe=()=>{a||E||ue(e)},Se=e=>{a||ze(e)||(e.currentTarget.focus({preventScroll:!0}),be(),d?.(e))},Ce=t=>{f?.(t),!a&&t.target===t.currentTarget&&b.setActive(e)},we=t=>{p?.(t),!(a||t.defaultPrevented||Re(t.target))&&Ie(t,{isExpandable:D,isExpanded:O,hasChildren:ge,onToggleExpand:()=>S(e),onActivate:be})},N=(0,L.jsx)(Ze,{labelId:h,level:w,indentSize:ce,size:ee,checkable:T,checked:A,indeterminate:ve,selected:k,disabled:a,readOnly:E,showIndentGuides:y,expandable:D,isExpanded:O,leading:n,icon:r,renderedLabel:M,actions:c,onCheckToggle:xe});return(0,L.jsx)(`li`,{role:`treeitem`,"aria-labelledby":h,"data-slot":`tree-item`,"data-item-id":e,tabIndex:!a&&ye?0:-1,"aria-selected":he?k:!1,"aria-checked":T?pe(A,ve):void 0,"aria-expanded":D?O:void 0,"aria-disabled":a||void 0,"data-selected":k||void 0,"data-checked":A||void 0,"data-indeterminate":ve||void 0,"data-expanded":O||void 0,"data-disabled":a||void 0,"data-readonly":E||void 0,onClick:Se,onFocus:Ce,onKeyDown:we,className:o(ft,l),...m,children:D?(0,L.jsxs)(_,{open:O,disabled:a,onOpenChange:t=>me(e,t),children:[N,ge?(0,L.jsx)(ie,{keepMounted:!1,children:(0,L.jsx)(ht,{value:j,children:(0,L.jsx)(`ul`,{"data-slot":`tree-item-children`,className:ut,children:u})})}):null]}):N})}function $e(e){return e.map(e=>(0,L.jsx)(F,{itemId:e.id,label:e.label,icon:e.icon,leading:e.leading,disabled:e.disabled,readOnly:e.readOnly,selected:e.selected,actions:e.actions,children:e.children?$e(e.children):void 0},e.id))}function et({items:e,expandableIds:t,emptyMessage:n=tt,...r}){let i=(0,I.useMemo)(()=>$e(e),[e]);return(0,L.jsx)(P,{expandableIds:t,emptyMessage:n,...r,children:i})}var I,L,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt;function _t(){return(_t=e((()=>{I=r(),s(),m(),a(),l(),te(),re(),L=i(),tt=`항목이 없습니다.`,nt=`[role="tree"]`,rt=`[role="treeitem"]`,it=`${rt}:not([aria-disabled="true"])`,at=`[data-slot="tree-item-actions"], [data-slot="tree-item-leading"]`,ot=`[data-slot="tree-item-checkbox"]`,st=`[data-slot="tree-item-children"]`,ct=6,lt=14,ut=`mt-0 mr-0 mb-0 ml-0 list-none pt-0 pr-0 pb-0 pl-0`,dt=`rounded-tl-none rounded-tr-none rounded-br-none rounded-bl-none`,ft=[`outline-none`,`[&:focus-visible>[data-slot=tree-item-row]]:outline-1 [&:focus-visible>[data-slot=tree-item-row]]:-outline-offset-1 [&:focus-visible>[data-slot=tree-item-row]]:outline-primary`,`[&:focus-visible>*>[data-slot=tree-item-row]]:outline-1 [&:focus-visible>*>[data-slot=tree-item-row]]:-outline-offset-1 [&:focus-visible>*>[data-slot=tree-item-row]]:outline-primary`,`[&:focus-visible[data-selected=true]>[data-slot=tree-item-row]]:-outline-offset-2 [&:focus-visible[data-selected=true]>[data-slot=tree-item-row]]:outline-white`,`[&:focus-visible[data-selected=true]>*>[data-slot=tree-item-row]]:-outline-offset-2 [&:focus-visible[data-selected=true]>*>[data-slot=tree-item-row]]:outline-white`],pt=()=>!1,mt=(0,I.createContext)(null),ht=(0,I.createContext)({level:0}),gt=c(`relative flex items-center gap-x-1 gap-y-1 ${dt} pr-2 transition-colors`,{variants:{size:{sm:`min-h-5.25 text-xs leading-3.75`,md:`min-h-6.75 text-xs leading-4.25`,lg:`min-h-8 text-compact leading-4.5`},selected:{true:``,false:``},disabled:{true:`pointer-events-none text-text-disabled`,false:``},readOnly:{true:``,false:``}},compoundVariants:[{disabled:!1,selected:!1,readOnly:!1,className:`text-secondary-foreground hover:bg-primary/10`},{disabled:!1,selected:!1,readOnly:!0,className:`text-secondary-foreground`},{disabled:!1,selected:!0,className:`bg-primary font-medium text-white`}],defaultVariants:{size:`md`,selected:!1,disabled:!1,readOnly:!1}})})))()}function vt(e,t,n){if(!e)return;let r=n?`text-white`:void 0;return t?(0,B.jsx)(v,{className:`size-3.5 ${r??`text-primary`}`}):(0,B.jsx)(g,{className:`size-3.5 ${r??`text-muted-foreground`}`})}function yt(e,t,n){if(e&&t)return(0,B.jsx)(`span`,{className:`rounded-none px-1.5 py-px text-2xs ${n?`bg-white/20 text-white`:`bg-secondary text-muted-foreground`}`,children:t})}function R(e,t={}){let{selectedId:n=null,showIcons:r=!1,showBadges:i=!1}=t,a=!!(e.children&&e.children.length>0),o=n===e.id&&!e.disabled;return(0,B.jsx)(F,{itemId:e.id,label:e.label,disabled:e.disabled,icon:vt(r,a,o),actions:yt(i,e.badge,o),children:e.children?.map(e=>R(e,t))},e.id)}function bt(){let[e,t]=(0,z.useState)(`vector-layers`);return(0,B.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,B.jsx)(`div`,{className:K,children:(0,B.jsx)(P,{variant:`selectable`,selectedId:e,onSelectedIdChange:e=>t(e),defaultExpandedIds:[`gis-workspace`,`vector-layers`,`raster-layers`],showIndentGuides:!0,children:G.map(t=>R(t,{selectedId:e,showIcons:!0,showBadges:!0}))})}),(0,B.jsxs)(`div`,{className:`flex items-center justify-between py-1.5 ${q}`,children:[(0,B.jsxs)(`span`,{children:[`선택된 노드: `,e??`없음`]}),e?(0,B.jsx)(`button`,{type:`button`,onClick:()=>t(null),className:`cursor-pointer border-0 bg-transparent p-0 text-2xs font-medium text-primary hover:underline`,children:`선택 해제`}):null]})]})}function xt(){let e=(0,z.useRef)(null),[t,n]=(0,z.useState)([`road-network`]),[r,i]=(0,z.useState)({checkedIds:[`road-network`],leafCheckedIds:[`road-network`],indeterminateIds:[`gis-workspace`,`vector-layers`]});return(0,B.jsxs)(`div`,{className:`flex w-96 flex-col gap-2`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,B.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.checkAll(),children:`전체 선택`}),(0,B.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.uncheckAll(),children:`전체 해제`}),(0,B.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.checkIds([`styles-group`]),children:`스타일 체크`}),(0,B.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.uncheckIds([`styles-group`]),children:`스타일 해제`})]}),(0,B.jsx)(`div`,{className:K,children:(0,B.jsx)(P,{ref:e,variant:`checkable`,checkedIds:t,onCheckedIdsChange:(e,t)=>{n(e),i(t)},defaultExpandedIds:[`gis-workspace`,`vector-layers`,`raster-layers`],showIndentGuides:!0,children:G.map(e=>R(e,{showIcons:!0,showBadges:!0}))})}),(0,B.jsxs)(`div`,{className:`flex flex-col gap-0.5 ${q}`,children:[(0,B.jsxs)(`span`,{"data-testid":`checked-all`,children:[`체크됨(`,r.checkedIds.length,`):`,` `,r.checkedIds.join(`, `)||`없음`]}),(0,B.jsxs)(`span`,{"data-testid":`checked-leaves`,children:[`리프(`,r.leafCheckedIds.length,`):`,` `,r.leafCheckedIds.join(`, `)||`없음`]}),(0,B.jsxs)(`span`,{"data-testid":`checked-indeterminate`,children:[`부분 체크(`,r.indeterminateIds.length,`):`,` `,r.indeterminateIds.join(`, `)||`없음`]})]})]})}function St(){let[e,t]=(0,z.useState)(null),[n,r]=(0,z.useState)(`vector-layers`),[i,a]=(0,z.useState)([`road-network`]);return(0,B.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,B.jsxs)(`div`,{className:`flex w-76 flex-col gap-1.5`,children:[(0,B.jsx)(`div`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`variant="default"`}),(0,B.jsx)(`div`,{className:K,children:(0,B.jsx)(P,{variant:`default`,showIndentGuides:!1,defaultExpandedIds:[`gis-workspace`,`vector-layers`],onItemClick:e=>t(e),children:G.map(e=>R(e,{showIcons:!0,showBadges:!0}))})}),(0,B.jsxs)(`div`,{className:q,children:[`마지막 클릭 ID: `,e??`없음`]})]}),(0,B.jsxs)(`div`,{className:`flex w-76 flex-col gap-1.5`,children:[(0,B.jsx)(`div`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`variant="selectable"`}),(0,B.jsx)(`div`,{className:K,children:(0,B.jsx)(P,{variant:`selectable`,selectedId:n,onSelectedIdChange:e=>r(e),defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:G.map(e=>R(e,{selectedId:n,showIcons:!0,showBadges:!0}))})}),(0,B.jsxs)(`div`,{className:q,children:[`선택된 ID: `,n??`없음`]})]}),(0,B.jsxs)(`div`,{className:`flex w-76 flex-col gap-1.5`,children:[(0,B.jsx)(`div`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`variant="checkable"`}),(0,B.jsx)(`div`,{className:K,children:(0,B.jsx)(P,{variant:`checkable`,defaultCheckedIds:[`road-network`],onCheckedIdsChange:(e,t)=>a(t.leafCheckedIds),defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:G.map(e=>R(e,{showIcons:!0,showBadges:!0}))})}),(0,B.jsxs)(`div`,{className:q,children:[`체크된 리프: `,i.join(`, `)||`없음`]})]})]})}function Ct(){let e=(0,z.useRef)(null),t=(0,z.useRef)(null),n=(0,z.useMemo)(()=>E(G,e=>e.id,e=>e.children),[]);return(0,B.jsxs)(`div`,{className:`flex flex-wrap items-start gap-4`,children:[(0,B.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,B.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,B.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.expandAll(),children:`모두 펼치기`}),(0,B.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.collapseAll(),children:`모두 접기`}),(0,B.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.expandIds([`styles-group`]),children:`스타일 펼치기`}),(0,B.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.collapseIds([`styles-group`]),children:`스타일 접기`})]}),(0,B.jsx)(`div`,{className:K,children:(0,B.jsx)(P,{ref:e,expandableIds:n,showIndentGuides:!0,children:G.map(e=>R(e,{showIcons:!0}))})})]}),(0,B.jsxs)(`div`,{className:`flex w-72 flex-col gap-2`,children:[(0,B.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>t.current?.expandAll(),children:`자동 등록 전체 펼치기`}),(0,B.jsx)(`div`,{className:K,children:(0,B.jsxs)(P,{ref:t,expandableIds:[`lazy-folder`],children:[(0,B.jsx)(F,{itemId:`auto-parent`,label:`자동 등록 부모`,children:(0,B.jsx)(F,{itemId:`auto-sub`,label:`중첩 부모`,children:(0,B.jsx)(F,{itemId:`auto-child`,label:`자동 등록 자식`})})}),(0,B.jsx)(F,{itemId:`lazy-folder`,label:`지연 로딩 폴더`})]})})]})]})}function wt(){let[e,t]=(0,z.useState)(`도로`),[n,r]=(0,z.useState)(!0),[i,a]=(0,z.useState)(`road-network`);return(0,B.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,B.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,B.jsx)(`input`,{type:`search`,value:e,onChange:e=>t(e.target.value),placeholder:`노드 검색...`,"aria-label":`노드 검색`,className:`h-6.75 flex-1 rounded-none border border-secondary-border bg-white px-2 text-compact text-secondary-foreground outline-none focus:border-primary`}),(0,B.jsx)(u,{type:`button`,size:`sm`,variant:`outline-secondary`,onClick:()=>r(e=>!e),children:`필터 토글`})]}),(0,B.jsx)(`div`,{className:K,children:(0,B.jsxs)(P,{variant:`selectable`,selectedId:i,onSelectedIdChange:e=>a(e),searchQuery:e,searchDebounceMs:0,filterOnSearch:n,defaultExpandedIds:[`gis-workspace`],emptyMessage:`일치하는 항목이 없습니다.`,showIndentGuides:!0,children:[(0,B.jsx)(z.Fragment,{children:G.map(e=>R(e,{selectedId:i,showIcons:!0,showBadges:!0}))}),(0,B.jsxs)(F,{itemId:`jsx-node`,label:(0,B.jsx)(`span`,{children:`JSX 커스텀 노드`}),children:[!1,null]})]})})]})}function Tt(){let[e,t]=(0,z.useState)(``);return(0,B.jsxs)(`div`,{className:`flex flex-wrap items-start gap-4`,children:[(0,B.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,B.jsx)(`input`,{type:`search`,value:e,onChange:e=>t(e.target.value),placeholder:`SimpleTree 검색...`,"aria-label":`SimpleTree 검색`,className:`h-6.75 rounded-none border border-secondary-border bg-white px-2 text-compact text-secondary-foreground outline-none focus:border-primary`}),(0,B.jsx)(`div`,{className:K,children:(0,B.jsx)(et,{variant:`selectable`,items:Nt,searchQuery:e,defaultSelectedId:`road`,defaultExpandedIds:[`layers`]})})]}),(0,B.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,B.jsx)(`span`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`SimpleTree (variant="checkable")`}),(0,B.jsx)(`div`,{className:K,children:(0,B.jsx)(et,{variant:`checkable`,items:Nt,defaultCheckedIds:[`road`],defaultExpandedIds:[`layers`]})})]})]})}function Et(){let[e,t]=(0,z.useState)([`road-network`]),[n,r]=(0,z.useState)(0),[i,a]=(0,z.useState)(null),o=(0,z.useCallback)(e=>{let t=e?.tagName??null;a(e=>e===t?e:t)},[]),s=(0,z.useMemo)(()=>[{id:`simple-group`,label:`SimpleTree 그룹`,leading:(0,B.jsx)(`button`,{type:`button`,"aria-label":`SimpleTree 그룹 핸들`,className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,B.jsx)(y,{className:`size-3.5`})}),icon:(0,B.jsx)(v,{className:`size-3.5 text-primary`}),children:[{id:`simple-leaf`,label:`SimpleTree 리프`,leading:(0,B.jsx)(`button`,{type:`button`,"aria-label":`SimpleTree 리프 핸들`,className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,B.jsx)(y,{className:`size-3.5`})}),icon:(0,B.jsx)(g,{className:`size-3.5 text-muted-foreground`})}]}],[]);return(0,B.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,B.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,B.jsx)(`div`,{className:K,children:(0,B.jsx)(P,{variant:`checkable`,checkedIds:e,onCheckedIdsChange:e=>t(e),defaultExpandedIds:[`vector-group`],showIndentGuides:!0,children:(0,B.jsxs)(F,{itemId:`vector-group`,label:`벡터 레이어`,leading:(0,B.jsx)(`button`,{type:`button`,"aria-label":`벡터 레이어 순서 이동`,onClick:()=>r(e=>e+1),className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,B.jsx)(y,{className:`size-3.5`})}),icon:(0,B.jsx)(v,{className:`size-3.5 text-primary`}),children:[(0,B.jsx)(F,{itemId:`road-network`,label:`도로 중심선`,leading:(0,B.jsx)(`button`,{type:`button`,"aria-label":`도로 중심선 순서 이동`,onClick:()=>r(e=>e+1),className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,B.jsx)(y,{className:`size-3.5`})}),icon:(0,B.jsx)(g,{className:`size-3.5 text-muted-foreground`})}),(0,B.jsx)(F,{ref:o,itemId:`building-layer`,label:`건물 폴리곤`,leading:(0,B.jsx)(`button`,{type:`button`,"aria-label":`건물 폴리곤 순서 이동`,onClick:()=>r(e=>e+1),className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,B.jsx)(y,{className:`size-3.5`})}),icon:(0,B.jsx)(g,{className:`size-3.5 text-muted-foreground`})})]})})}),(0,B.jsxs)(`div`,{className:q,children:[(0,B.jsxs)(`span`,{"data-testid":`leading-click-count`,children:[`핸들 클릭: `,n]}),` · `,(0,B.jsxs)(`span`,{"data-testid":`item-ref-tag`,children:[`ref 연결: `,i??`없음`]})]})]}),(0,B.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,B.jsx)(`span`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`SimpleTree + leading 슬롯`}),(0,B.jsx)(`div`,{className:K,children:(0,B.jsx)(et,{variant:`checkable`,items:s,defaultExpandedIds:[`simple-group`]})})]})]})}function Dt(){let e=(0,z.useRef)(null),t=(0,z.useRef)(null);return(0,B.jsxs)(`div`,{className:`grid grid-cols-1 gap-4 p-4 font-sans md:grid-cols-3`,children:[(0,B.jsxs)(`section`,{"data-testid":`readonly-selectable-section`,className:`flex flex-col gap-2 border border-secondary-border p-3`,children:[(0,B.jsx)(`div`,{className:`text-xs font-semibold text-secondary-foreground`,children:`전체 readOnly (selectable)`}),(0,B.jsx)(P,{variant:`selectable`,readOnly:!0,defaultSelectedId:`src-index`,defaultExpandedIds:[`src`],onSelectedIdChange:Bt,children:(0,B.jsxs)(F,{itemId:`src`,label:`src`,children:[(0,B.jsx)(F,{itemId:`src-index`,label:`index.ts`}),(0,B.jsx)(F,{itemId:`src-app`,label:`App.tsx`})]})})]}),(0,B.jsxs)(`section`,{"data-testid":`readonly-checkable-section`,className:`flex flex-col gap-2 border border-secondary-border p-3`,children:[(0,B.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,B.jsx)(`span`,{className:`text-xs font-semibold text-secondary-foreground`,children:`전체 readOnly (checkable)`}),(0,B.jsx)(u,{type:`button`,size:`sm`,variant:`secondary`,onClick:()=>e.current?.checkAll(),children:`전체 체크 시도`})]}),(0,B.jsx)(P,{ref:e,variant:`checkable`,readOnly:!0,defaultCheckedIds:[`perm-read`],defaultExpandedIds:[`perm`],onCheckedIdsChange:Vt,children:(0,B.jsxs)(F,{itemId:`perm`,label:`권한 설정`,children:[(0,B.jsx)(F,{itemId:`perm-read`,label:`조회 권한`}),(0,B.jsx)(F,{itemId:`perm-write`,label:`쓰기 권한`})]})})]}),(0,B.jsxs)(`section`,{"data-testid":`readonly-partial-section`,className:`flex flex-col gap-2 border border-secondary-border p-3`,children:[(0,B.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,B.jsx)(`span`,{className:`text-xs font-semibold text-secondary-foreground`,children:`개별 노드 readOnly (checkable)`}),(0,B.jsx)(u,{type:`button`,size:`sm`,variant:`secondary`,onClick:()=>t.current?.uncheckAll(),children:`전체 해제`})]}),(0,B.jsx)(P,{ref:t,variant:`checkable`,defaultCheckedIds:[`role-basic`],defaultExpandedIds:[`role-group`],onCheckedIdsChange:Ht,children:(0,B.jsxs)(F,{itemId:`role-group`,label:`역할 권한`,children:[(0,B.jsx)(F,{itemId:`role-basic`,label:`기본 조회 (필수)`,readOnly:!0}),(0,B.jsx)(F,{itemId:`role-edit`,label:`데이터 편집`}),(0,B.jsx)(F,{itemId:`role-delete`,label:`데이터 삭제 (비활성)`,disabled:!0})]})})]})]})}var z,Ot,B,V,H,U,W,G,kt,K,q,At,J,Y,X,Z,Q,jt,Mt,Nt,Pt,Ft,It,Lt,$,Rt,zt,Bt,Vt,Ht,Ut,Wt;function Gt(){return(Gt=e((()=>{n(),z=r(),Ot=d(),se(),b(),ee(),l(),_t(),B=i(),t(),{expect:V,fn:H,userEvent:U,within:W}=__STORYBOOK_MODULE_TEST__,G=[{id:`gis-workspace`,label:`GIS 프로젝트 작업공간`,children:[{id:`vector-layers`,label:`벡터 레이어 (EPSG:5179)`,children:[{id:`road-network`,label:`도로 중심선 네트워크`,badge:`Line`},{id:`building-footprint`,label:`건물 폴리곤 레이어`,badge:`Polygon`},{id:`poi-stations`,label:`관측소 위치 포인트`,badge:`Point`}]},{id:`raster-layers`,label:`래스터 및 배경지도`,children:[{id:`aerial-2026`,label:`항공정사영상_2026`},{id:`dem-elevation`,label:`수치표고모델 (DEM)`,disabled:!0}]}]},{id:`styles-group`,label:`심볼 및 스타일 프리셋`,children:[{id:`graduated-rainfall`,label:`강수량 단계구분 스타일`},{id:`categorized-road`,label:`도로 등급별 분류 스타일`}]}],kt=[{size:`sm`,title:`Small (sm)`},{size:`md`,title:`Medium (md - default)`},{size:`lg`,title:`Large (lg)`}],K=`rounded-none border border-secondary-border bg-white p-1.5`,q=`rounded-none border border-secondary-border bg-surface-muted px-2 py-1 text-2xs text-muted-foreground`,At={title:`Components/Tree`,component:P,tags:[`autodocs`],parameters:{layout:`padded`},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]},variant:{control:`inline-radio`,options:[`default`,`selectable`,`checkable`]},readOnly:{control:`boolean`,description:`읽기 전용 여부 (탐색 및 펼침/접힘은 허용하되 선택/체크 변경 차단)`},searchDebounceMs:{control:{type:`number`,min:0,max:1e3,step:50}},filterOnSearch:{control:`boolean`},indentSize:{control:{type:`number`,min:8,max:32,step:2}},showIndentGuides:{control:`boolean`}},args:{size:`md`,variant:`default`,readOnly:!1,searchDebounceMs:180,filterOnSearch:!0,indentSize:16,showIndentGuides:!0,onSelectedIdChange:H(),onCheckedIdsChange:H(),onExpandedIdsChange:H(),onItemClick:H()}},J={args:{variant:`default`,defaultExpandedIds:[`gis-workspace`,`vector-layers`]},render:e=>(0,B.jsx)(`div`,{className:`w-80 ${K}`,children:(0,B.jsx)(P,{...e,children:G.map(e=>R(e,{showIcons:!0}))})}),play:async({canvasElement:e,args:t})=>{let n=W(e);n.getByRole(`treeitem`,{name:/GIS 프로젝트 작업공간/}).focus(),await U.keyboard(`{Escape}`),await U.keyboard(`{ArrowLeft}`),await U.keyboard(`{ArrowDown}`),await U.keyboard(`{ArrowUp}`),await U.keyboard(`{End}`),await U.keyboard(`{ArrowRight}`),await U.keyboard(`{ArrowRight}`),await U.keyboard(`{ArrowRight}`),await U.keyboard(`{ArrowLeft}`),await U.keyboard(`{ArrowLeft}`),await U.keyboard(`{Home}`),await U.keyboard(`{Enter}`),await U.keyboard(` `),await V(t.onItemClick).toHaveBeenCalled();let r=n.getAllByRole(`button`,{name:/Expand|Collapse/});await U.click(r[0])}},Y={render:()=>(0,B.jsx)(bt,{}),play:async({canvasElement:e})=>{let t=W(e),n=t.getByRole(`treeitem`,{name:/벡터 레이어/});await V(n).toHaveAttribute(`aria-selected`,`true`);let r=W(n).getByRole(`button`,{name:`Collapse`});await U.click(r),await U.click(W(n).getByRole(`button`,{name:`Expand`}));let i=await t.findByRole(`treeitem`,{name:/건물 폴리곤 레이어/});await U.click(W(i).getByText(/건물 폴리곤 레이어/)),await V(i).toHaveAttribute(`aria-selected`,`true`)}},X={render:()=>(0,B.jsx)(xt,{}),play:async({canvasElement:e})=>{let t=W(e),n=t.getByRole(`treeitem`,{name:/GIS 프로젝트 작업공간/}),r=t.getByRole(`treeitem`,{name:/벡터 레이어/}),i=t.getByRole(`treeitem`,{name:/도로 중심선 네트워크/}),a=t.getByRole(`treeitem`,{name:/래스터 및 배경지도/}),o=t.getByRole(`treeitem`,{name:/항공정사영상_2026/});await V(i).toHaveAttribute(`aria-checked`,`true`),await V(r).toHaveAttribute(`aria-checked`,`mixed`),await V(n).toHaveAttribute(`aria-checked`,`mixed`);let s=t.getByRole(`checkbox`,{name:/벡터 레이어/});await U.click(s),await V(r).toHaveAttribute(`aria-checked`,`true`),await V(t.getByRole(`treeitem`,{name:/건물 폴리곤 레이어/})).toHaveAttribute(`aria-checked`,`true`),await U.click(s),await V(r).toHaveAttribute(`aria-checked`,`false`),await V(i).toHaveAttribute(`aria-checked`,`false`),await V(n).toHaveAttribute(`aria-checked`,`false`),await U.click(W(o).getByText(/항공정사영상_2026/)),await V(o).toHaveAttribute(`aria-checked`,`true`),await V(a).toHaveAttribute(`aria-checked`,`mixed`);let c=t.getByRole(`checkbox`,{name:/래스터 및 배경지도/});await U.click(c),await V(o).toHaveAttribute(`aria-checked`,`false`),await V(a).toHaveAttribute(`aria-checked`,`false`),i.focus(),await U.keyboard(` `),await V(i).toHaveAttribute(`aria-checked`,`true`),await U.click(t.getByRole(`button`,{name:`스타일 체크`})),await V(t.getByTestId(`checked-leaves`)).toHaveTextContent(`graduated-rainfall`),await U.click(t.getByRole(`button`,{name:`스타일 해제`})),await U.click(t.getByRole(`button`,{name:`전체 선택`})),await V(r).toHaveAttribute(`aria-checked`,`true`),await U.click(t.getByRole(`button`,{name:`전체 해제`})),await V(r).toHaveAttribute(`aria-checked`,`false`)}},Z={render:()=>(0,B.jsx)(St,{})},Q={render:()=>(0,B.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,B.jsx)(`div`,{className:`flex flex-wrap items-start gap-4`,children:kt.map(({size:e,title:t})=>(0,B.jsxs)(`div`,{className:`flex w-72 flex-col gap-1.5`,children:[(0,B.jsxs)(`span`,{className:`font-sans text-xs font-medium text-muted-foreground`,children:[`Selectable - `,t]}),(0,B.jsx)(`div`,{className:K,children:(0,B.jsx)(P,{size:e,variant:`selectable`,defaultSelectedId:`road-network`,defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:G.map(e=>R(e,{selectedId:`road-network`,showIcons:!0,showBadges:!0}))})})]},`selectable-${e}`))}),(0,B.jsx)(`div`,{className:`flex flex-wrap items-start gap-4`,children:kt.map(({size:e,title:t})=>(0,B.jsxs)(`div`,{className:`flex w-72 flex-col gap-1.5`,children:[(0,B.jsxs)(`span`,{className:`font-sans text-xs font-medium text-muted-foreground`,children:[`Checkable - `,t]}),(0,B.jsx)(`div`,{className:K,children:(0,B.jsx)(P,{size:e,variant:`checkable`,defaultCheckedIds:[`road-network`],defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:G.map(e=>R(e,{showIcons:!0,showBadges:!0}))})})]},`checkable-${e}`))})]})},jt={render:()=>(0,B.jsx)(Ct,{}),play:async({canvasElement:e})=>{let t=W(e);await U.click(t.getByRole(`button`,{name:`모두 펼치기`})),await V(t.getByRole(`treeitem`,{name:/도로 중심선 네트워크/})).toBeInTheDocument(),await U.click(t.getByRole(`button`,{name:`모두 접기`})),await U.click(t.getByRole(`button`,{name:`스타일 펼치기`})),await V(t.getByRole(`treeitem`,{name:/강수량 단계구분 스타일/})).toBeInTheDocument(),await U.click(t.getByRole(`button`,{name:`스타일 접기`})),await U.click(t.getByRole(`button`,{name:`자동 등록 전체 펼치기`})),await V(t.getByRole(`treeitem`,{name:`자동 등록 자식`})).toBeInTheDocument();let n=t.getByRole(`treeitem`,{name:`지연 로딩 폴더`});await V(n).toHaveAttribute(`aria-expanded`,`true`)}},Mt={render:()=>(0,B.jsx)(wt,{}),play:async({canvasElement:e})=>{let t=W(e),n=t.getByRole(`searchbox`,{name:`노드 검색`}),r=t.getAllByRole(`button`,{name:`Collapse`});await U.click(r[0]),await U.clear(n),await U.type(n,`프리셋`),await V(await t.findByRole(`treeitem`,{name:/심볼 및 스타일 프리셋/})).toBeInTheDocument(),await U.clear(n),await U.type(n,`없는항목XYZ`),await V(await t.findByText(`일치하는 항목이 없습니다.`)).toBeInTheDocument(),await U.click(t.getByRole(`button`,{name:`필터 토글`})),await U.clear(n),await U.type(n,`도로`);let i=t.getAllByRole(`button`,{name:`Expand`});await U.click(i[0]),await U.clear(n)}},Nt=[{id:`layers`,label:`레이어 목록`,icon:(0,B.jsx)(v,{className:`size-3.5 text-current`}),children:[{id:`road`,label:`도로망 레이어`,icon:(0,B.jsx)(g,{className:`size-3.5 text-current`})},{id:`water`,label:`수계 레이어`,icon:(0,B.jsx)(g,{className:`size-3.5 text-current`})}]}],Pt=class extends z.Component{state={error:null};static getDerivedStateFromError(e){return{error:e.message}}render(){return this.state.error?(0,B.jsx)(`div`,{"data-testid":this.props.label,children:this.state.error}):this.props.children}},Ft={render:function(){let[e,t]=(0,z.useState)(!1),n=H();return(0,B.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,B.jsx)(Tt,{}),(0,B.jsx)(`div`,{className:`w-80 ${K}`,children:(0,B.jsx)(P,{variant:`selectable`,children:(0,B.jsx)(F,{itemId:`action-item`,label:(0,B.jsx)(qe,{text:`액션 포함 아이템`}),actions:(0,B.jsx)(`button`,{type:`button`,onClick:n,children:`행 액션`})})})}),(0,B.jsx)(u,{type:`button`,size:`sm`,variant:`outline-secondary`,onClick:()=>t(!0),children:`Tree 외부 에러 트리거`}),e&&(0,B.jsx)(Pt,{label:`tree-context-error`,children:(0,B.jsx)(F,{itemId:`orphan`,label:`Orphan`})})]})},play:async({canvasElement:e})=>{let t=W(e),n=t.getAllByRole(`treeitem`,{name:/수계 레이어/});await U.click(W(n[0]).getByText(/수계 레이어/)),await V(n[0]).toHaveAttribute(`aria-selected`,`true`),await V(n[1]).toHaveAttribute(`aria-checked`,`false`),await U.click(W(n[1]).getByText(/수계 레이어/)),await V(n[1]).toHaveAttribute(`aria-checked`,`true`);let r=t.getByRole(`button`,{name:`행 액션`});await U.click(r),await U.keyboard(`{Enter}`);let i=t.getByRole(`treeitem`,{name:/액션 포함 아이템/});await V(i).toHaveAttribute(`aria-selected`,`false`);let a=console.error;console.error=H();try{await U.click(t.getByRole(`button`,{name:`Tree 외부 에러 트리거`})),await t.findByTestId(`tree-context-error`)}finally{console.error=a}let o={getId:e=>e.id,getLabel:e=>e.label,getChildren:e=>e.children},s=T(G,`  `,o);await V(s.nodes).toHaveLength(2);let c=T(G,`도로`,o);await V(c.matchedIds.has(`road-network`)).toBe(!0);let l=T(G,`강수량`,{...o,withChildren:(e,t)=>({...e,children:t})});await V(l.matchedIds.has(`graduated-rainfall`)).toBe(!0);let u=(0,Ot.renderToString)((0,B.jsx)(et,{variant:`checkable`,items:Nt}));await V(u).toContain(`레이어 목록`)}},It={render:()=>(0,B.jsx)(Et,{}),play:async({canvasElement:e})=>{let t=W(e),n=t.getByRole(`treeitem`,{name:/건물 폴리곤/}),r=n.querySelector(`[data-slot="tree-item-leading"]`),i=n.querySelector(`[data-slot="tree-item-checkbox"]`);await V(r).not.toBeNull(),await V(i).not.toBeNull(),await V(!!(r&&i&&r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0);let a=t.getByRole(`button`,{name:`건물 폴리곤 순서 이동`});await V(n).toHaveAttribute(`aria-checked`,`false`),await U.click(a),await V(t.getByTestId(`leading-click-count`)).toHaveTextContent(`핸들 클릭: 1`),await V(n).toHaveAttribute(`aria-checked`,`false`),a.focus(),await U.keyboard(`{Enter}`),await U.keyboard(` `),await V(n).toHaveAttribute(`aria-checked`,`false`),await U.click(W(n).getByText(`건물 폴리곤`)),await V(n).toHaveAttribute(`aria-checked`,`true`),await V(t.getByTestId(`item-ref-tag`)).toHaveTextContent(`ref 연결: LI`),await V(t.getByRole(`button`,{name:`SimpleTree 리프 핸들`})).toBeInTheDocument()}},Lt=`aria-selected`,$=`aria-checked`,Rt=`aria-expanded`,zt=`data-readonly`,Bt=H(),Vt=H(),Ht=H(),Ut={render:()=>(0,B.jsx)(Dt,{}),play:async({canvasElement:e,step:t})=>{let n=W(e);Bt.mockClear(),Vt.mockClear(),Ht.mockClear(),await t(`전체 readOnly(selectable): 선택 변경은 차단되고 펼침/접힘은 동작한다`,async()=>{let e=n.getByTestId(`readonly-selectable-section`),t=W(e),r=t.getByRole(`tree`);await V(r).toHaveAttribute(zt,`true`);let i=t.getByRole(`treeitem`,{name:`src`}),a=t.getByRole(`treeitem`,{name:`index.ts`}),o=t.getByRole(`treeitem`,{name:`App.tsx`});await V(a).toHaveAttribute(Lt,`true`),await V(o).toHaveAttribute(Lt,`false`),await V(o).toHaveAttribute(zt,`true`),await U.click(t.getByText(`App.tsx`)),await V(a).toHaveAttribute(Lt,`true`),await V(o).toHaveAttribute(Lt,`false`),await V(Bt).not.toHaveBeenCalled(),await U.click(W(i).getByRole(`button`,{name:`Collapse`})),await V(i).toHaveAttribute(Rt,`false`),await U.click(W(i).getByRole(`button`,{name:`Expand`})),await V(i).toHaveAttribute(Rt,`true`)}),await t(`전체 readOnly(checkable): 행/체크박스 클릭 및 checkAll 모두 차단된다`,async()=>{let e=n.getByTestId(`readonly-checkable-section`),t=W(e),r=t.getByRole(`treeitem`,{name:`권한 설정`}),i=t.getByRole(`treeitem`,{name:`조회 권한`}),a=t.getByRole(`treeitem`,{name:`쓰기 권한`});await V(r).toHaveAttribute($,`mixed`),await V(i).toHaveAttribute($,`true`),await V(a).toHaveAttribute($,`false`),await U.click(t.getByText(`쓰기 권한`)),await U.click(W(a).getByRole(`checkbox`)),await U.click(t.getByRole(`button`,{name:`전체 체크 시도`})),await V(a).toHaveAttribute($,`false`),await V(Vt).not.toHaveBeenCalled()}),await t(`개별 readOnly(checkable): readOnly 노드만 고정되고 일반 노드는 토글/일괄 변경된다`,async()=>{let e=n.getByTestId(`readonly-partial-section`),t=W(e),r=t.getByRole(`treeitem`,{name:`기본 조회 (필수)`}),i=t.getByRole(`treeitem`,{name:`데이터 편집`}),a=t.getByRole(`treeitem`,{name:`데이터 삭제 (비활성)`});await V(r).toHaveAttribute(zt,`true`),await V(r).toHaveAttribute($,`true`),await V(i).not.toHaveAttribute(zt),await V(i).toHaveAttribute($,`false`),await V(a).toHaveAttribute(`aria-disabled`,`true`),await U.click(t.getByText(`기본 조회 (필수)`)),await V(r).toHaveAttribute($,`true`),await V(Ht).not.toHaveBeenCalled(),await U.click(t.getByText(`데이터 편집`)),await V(i).toHaveAttribute($,`true`),await V(Ht).toHaveBeenCalledTimes(1),await U.click(t.getByRole(`button`,{name:`전체 해제`})),await V(i).toHaveAttribute($,`false`),await V(r).toHaveAttribute($,`true`),await U.click(t.getByText(`역할 권한`)),await V(i).toHaveAttribute($,`true`),await V(r).toHaveAttribute($,`true`),await V(a).toHaveAttribute($,`false`)})}},Wt=[`Default`,`Selectable`,`Checkable`,`VariantComparison`,`Sizes`,`BulkExpandCollapse`,`SearchFilterAndHighlight`,`SimpleTreeExample`,`LeadingSlot`,`ReadOnly`],J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'default',
    defaultExpandedIds: ['gis-workspace', 'vector-layers'],
  },
  render: args => (
    <div className={\`w-80 \${CARD_BOX_CLASSES}\`}>
      <Tree {...args}>
        {SAMPLE_TREE_DATA.map(node =>
          renderSampleTreeItem(node, { showIcons: true }),
        )}
      </Tree>
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const rootItem = canvas.getByRole('treeitem', {
      name: /GIS 프로젝트 작업공간/,
    });

    rootItem.focus();
    await userEvent.keyboard('{Escape}');
    await userEvent.keyboard('{ArrowLeft}');
    await userEvent.keyboard('{ArrowDown}');
    await userEvent.keyboard('{ArrowUp}');
    await userEvent.keyboard('{End}');
    await userEvent.keyboard('{ArrowRight}');
    await userEvent.keyboard('{ArrowRight}');
    await userEvent.keyboard('{ArrowRight}');
    await userEvent.keyboard('{ArrowLeft}');
    await userEvent.keyboard('{ArrowLeft}');
    await userEvent.keyboard('{Home}');
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(args.onItemClick).toHaveBeenCalled();

    const expandBtns = canvas.getAllByRole('button', {
      name: /Expand|Collapse/,
    });
    await userEvent.click(expandBtns[0]);
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <SelectableTreeDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const vectorItem = canvas.getByRole('treeitem', {
      name: /벡터 레이어/,
    });

    await expect(vectorItem).toHaveAttribute('aria-selected', 'true');
    const vectorCollapseBtn = within(vectorItem).getByRole('button', {
      name: 'Collapse',
    });
    await userEvent.click(vectorCollapseBtn);
    await userEvent.click(
      within(vectorItem).getByRole('button', { name: 'Expand' }),
    );

    const buildingItem = await canvas.findByRole('treeitem', {
      name: /건물 폴리곤 레이어/,
    });
    await userEvent.click(within(buildingItem).getByText(/건물 폴리곤 레이어/));
    await expect(buildingItem).toHaveAttribute('aria-selected', 'true');
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => <CheckableTreeDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const workspaceItem = canvas.getByRole('treeitem', {
      name: /GIS 프로젝트 작업공간/,
    });
    const vectorItem = canvas.getByRole('treeitem', {
      name: /벡터 레이어/,
    });
    const roadItem = canvas.getByRole('treeitem', {
      name: /도로 중심선 네트워크/,
    });
    const rasterItem = canvas.getByRole('treeitem', {
      name: /래스터 및 배경지도/,
    });
    const aerialItem = canvas.getByRole('treeitem', {
      name: /항공정사영상_2026/,
    });

    // 1) 초기 부분 체크(indeterminate) 상태 검증
    await expect(roadItem).toHaveAttribute('aria-checked', 'true');
    await expect(vectorItem).toHaveAttribute('aria-checked', 'mixed');
    await expect(workspaceItem).toHaveAttribute('aria-checked', 'mixed');

    // 2) 그룹 Checkbox 클릭 -> 하위 전체 체크 -> 다시 클릭 시 하위 전체 해제
    const vectorCheckbox = canvas.getByRole('checkbox', {
      name: /벡터 레이어/,
    });
    await userEvent.click(vectorCheckbox);
    await expect(vectorItem).toHaveAttribute('aria-checked', 'true');
    await expect(
      canvas.getByRole('treeitem', { name: /건물 폴리곤 레이어/ }),
    ).toHaveAttribute('aria-checked', 'true');

    await userEvent.click(vectorCheckbox);
    await expect(vectorItem).toHaveAttribute('aria-checked', 'false');
    await expect(roadItem).toHaveAttribute('aria-checked', 'false');
    await expect(workspaceItem).toHaveAttribute('aria-checked', 'false');

    // 3) disabled 형제가 있는 그룹: 활성 리프 체크 -> 부모 indeterminate -> 부모 클릭 시 해제
    await userEvent.click(within(aerialItem).getByText(/항공정사영상_2026/));
    await expect(aerialItem).toHaveAttribute('aria-checked', 'true');
    await expect(rasterItem).toHaveAttribute('aria-checked', 'mixed');

    const rasterCheckbox = canvas.getByRole('checkbox', {
      name: /래스터 및 배경지도/,
    });
    await userEvent.click(rasterCheckbox);
    await expect(aerialItem).toHaveAttribute('aria-checked', 'false');
    await expect(rasterItem).toHaveAttribute('aria-checked', 'false');

    // 4) 키보드 Space로 토글
    roadItem.focus();
    await userEvent.keyboard(' ');
    await expect(roadItem).toHaveAttribute('aria-checked', 'true');

    // 5) 명령형 핸들 (접힌 그룹 checkIds/uncheckIds, checkAll/uncheckAll)
    await userEvent.click(canvas.getByRole('button', { name: '스타일 체크' }));
    await expect(canvas.getByTestId('checked-leaves')).toHaveTextContent(
      'graduated-rainfall',
    );
    await userEvent.click(canvas.getByRole('button', { name: '스타일 해제' }));
    await userEvent.click(canvas.getByRole('button', { name: '전체 선택' }));
    await expect(vectorItem).toHaveAttribute('aria-checked', 'true');
    await userEvent.click(canvas.getByRole('button', { name: '전체 해제' }));
    await expect(vectorItem).toHaveAttribute('aria-checked', 'false');
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <VariantComparisonDemo />,
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start gap-4">
        {SIZE_LIST.map(({ size, title }) => (
          <div
            key={\`selectable-\${size}\`}
            className="flex w-72 flex-col gap-1.5"
          >
            <span className="font-sans text-xs font-medium text-muted-foreground">
              Selectable - {title}
            </span>
            <div className={CARD_BOX_CLASSES}>
              <Tree
                size={size}
                variant="selectable"
                defaultSelectedId="road-network"
                defaultExpandedIds={['gis-workspace', 'vector-layers']}
              >
                {SAMPLE_TREE_DATA.map(node =>
                  renderSampleTreeItem(node, {
                    selectedId: 'road-network',
                    showIcons: true,
                    showBadges: true,
                  }),
                )}
              </Tree>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-start gap-4">
        {SIZE_LIST.map(({ size, title }) => (
          <div key={\`checkable-\${size}\`} className="flex w-72 flex-col gap-1.5">
            <span className="font-sans text-xs font-medium text-muted-foreground">
              Checkable - {title}
            </span>
            <div className={CARD_BOX_CLASSES}>
              <Tree
                size={size}
                variant="checkable"
                defaultCheckedIds={['road-network']}
                defaultExpandedIds={['gis-workspace', 'vector-layers']}
              >
                {SAMPLE_TREE_DATA.map(node =>
                  renderSampleTreeItem(node, {
                    showIcons: true,
                    showBadges: true,
                  }),
                )}
              </Tree>
            </div>
          </div>
        ))}
      </div>
    </div>
  ),
}`,...Q.parameters?.docs?.source}}},jt.parameters={...jt.parameters,docs:{...jt.parameters?.docs,source:{originalSource:`{
  render: () => <BulkExpandCollapseDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByRole('button', { name: '모두 펼치기' }));
    await expect(
      canvas.getByRole('treeitem', { name: /도로 중심선 네트워크/ }),
    ).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: '모두 접기' }));
    await userEvent.click(
      canvas.getByRole('button', { name: '스타일 펼치기' }),
    );
    await expect(
      canvas.getByRole('treeitem', { name: /강수량 단계구분 스타일/ }),
    ).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: '스타일 접기' }));

    await userEvent.click(
      canvas.getByRole('button', { name: '자동 등록 전체 펼치기' }),
    );
    await expect(
      canvas.getByRole('treeitem', { name: '자동 등록 자식' }),
    ).toBeInTheDocument();

    const lazyItem = canvas.getByRole('treeitem', { name: '지연 로딩 폴더' });
    await expect(lazyItem).toHaveAttribute('aria-expanded', 'true');
  },
}`,...jt.parameters?.docs?.source}}},Mt.parameters={...Mt.parameters,docs:{...Mt.parameters?.docs,source:{originalSource:`{
  render: () => <SearchFilterDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const searchInput = canvas.getByRole('searchbox', { name: '노드 검색' });

    const collapseBtns = canvas.getAllByRole('button', { name: 'Collapse' });
    await userEvent.click(collapseBtns[0]);

    await userEvent.clear(searchInput);
    await userEvent.type(searchInput, '프리셋');
    await expect(
      await canvas.findByRole('treeitem', { name: /심볼 및 스타일 프리셋/ }),
    ).toBeInTheDocument();

    await userEvent.clear(searchInput);
    await userEvent.type(searchInput, '없는항목XYZ');
    await expect(
      await canvas.findByText('일치하는 항목이 없습니다.'),
    ).toBeInTheDocument();

    await userEvent.click(canvas.getByRole('button', { name: '필터 토글' }));
    await userEvent.clear(searchInput);
    await userEvent.type(searchInput, '도로');
    const expandBtns = canvas.getAllByRole('button', { name: 'Expand' });
    await userEvent.click(expandBtns[0]);

    await userEvent.clear(searchInput);
  },
}`,...Mt.parameters?.docs?.source}}},Ft.parameters={...Ft.parameters,docs:{...Ft.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [triggerOrphan, setTriggerOrphan] = useState(false);
    const handleActionClick = fn();

    return (
      <div className="flex flex-col gap-3">
        <SimpleTreeSearchDemo />

        <div className={\`w-80 \${CARD_BOX_CLASSES}\`}>
          <Tree variant="selectable">
            <TreeItem
              itemId="action-item"
              label={<TreeHighlightText text="액션 포함 아이템" />}
              actions={
                <button type="button" onClick={handleActionClick}>
                  행 액션
                </button>
              }
            />
          </Tree>
        </div>

        <Button
          type="button"
          size="sm"
          variant="outline-secondary"
          onClick={() => setTriggerOrphan(true)}
        >
          Tree 외부 에러 트리거
        </Button>

        {triggerOrphan && (
          <TreeCatchBoundary label="tree-context-error">
            <TreeItem itemId="orphan" label="Orphan" />
          </TreeCatchBoundary>
        )}
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 1) 비제어 선택 클릭 (하위 호환 selectable prop)
    const waterItems = canvas.getAllByRole('treeitem', {
      name: /수계 레이어/,
    });
    await userEvent.click(within(waterItems[0]).getByText(/수계 레이어/));
    await expect(waterItems[0]).toHaveAttribute('aria-selected', 'true');

    // 2) SimpleTree 비제어 checkable 검증
    await expect(waterItems[1]).toHaveAttribute('aria-checked', 'false');
    await userEvent.click(within(waterItems[1]).getByText(/수계 레이어/));
    await expect(waterItems[1]).toHaveAttribute('aria-checked', 'true');

    // 3) actions 슬롯 내부 버튼 클릭/키다운 차단
    const actionBtn = canvas.getByRole('button', { name: '행 액션' });
    await userEvent.click(actionBtn);
    await userEvent.keyboard('{Enter}');
    const actionRow = canvas.getByRole('treeitem', {
      name: /액션 포함 아이템/,
    });
    await expect(actionRow).toHaveAttribute('aria-selected', 'false');

    // 4) Tree 외부에서 TreeItem 렌더링 시 에러 가드 커버
    const origConsoleError = console.error;
    console.error = fn();
    try {
      await userEvent.click(
        canvas.getByRole('button', { name: 'Tree 외부 에러 트리거' }),
      );
      await canvas.findByTestId('tree-context-error');
    } finally {
      console.error = origConsoleError;
    }

    // 5) filterTreeNodes 유틸 검증
    const config = {
      getId: (n: SampleNode) => n.id,
      getLabel: (n: SampleNode) => n.label,
      getChildren: (n: SampleNode) => n.children,
    };
    const emptyRes = filterTreeNodes(SAMPLE_TREE_DATA, '  ', config);
    await expect(emptyRes.nodes).toHaveLength(2);

    const defaultMatchedRes = filterTreeNodes(SAMPLE_TREE_DATA, '도로', config);
    await expect(defaultMatchedRes.matchedIds.has('road-network')).toBe(true);

    const customMatchedRes = filterTreeNodes(SAMPLE_TREE_DATA, '강수량', {
      ...config,
      withChildren: (node, children) => ({ ...node, children }),
    });
    await expect(customMatchedRes.matchedIds.has('graduated-rainfall')).toBe(
      true,
    );

    // 6) SSR 스냅샷 커버
    const ssrHtml = renderToString(
      <SimpleTree variant="checkable" items={SIMPLE_TREE_ITEMS} />,
    );
    await expect(ssrHtml).toContain('레이어 목록');
  },
}`,...Ft.parameters?.docs?.source}}},It.parameters={...It.parameters,docs:{...It.parameters?.docs,source:{originalSource:`{
  render: () => <LeadingSlotDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const buildingItem = canvas.getByRole('treeitem', {
      name: /건물 폴리곤/,
    });
    const leadingSlot = buildingItem.querySelector(
      '[data-slot="tree-item-leading"]',
    );
    const checkboxSlot = buildingItem.querySelector(
      '[data-slot="tree-item-checkbox"]',
    );

    // 1) leading 슬롯이 checkbox 슬롯보다 DOM 상 앞에 배치되는지 검증
    await expect(leadingSlot).not.toBeNull();
    await expect(checkboxSlot).not.toBeNull();
    await expect(
      Boolean(
        leadingSlot &&
        checkboxSlot &&
        leadingSlot.compareDocumentPosition(checkboxSlot) &
          Node.DOCUMENT_POSITION_FOLLOWING,
      ),
    ).toBe(true);

    // 2) leading 내부 버튼 클릭 및 Enter/Space 키다운 시 체크 상태가 토글되지 않는지 검증
    const handleBtn = canvas.getByRole('button', {
      name: '건물 폴리곤 순서 이동',
    });
    await expect(buildingItem).toHaveAttribute('aria-checked', 'false');

    await userEvent.click(handleBtn);
    await expect(canvas.getByTestId('leading-click-count')).toHaveTextContent(
      '핸들 클릭: 1',
    );
    await expect(buildingItem).toHaveAttribute('aria-checked', 'false');

    handleBtn.focus();
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard(' ');
    await expect(buildingItem).toHaveAttribute('aria-checked', 'false');

    // 3) 라벨 클릭은 정상적으로 체크 토글
    await userEvent.click(within(buildingItem).getByText('건물 폴리곤'));
    await expect(buildingItem).toHaveAttribute('aria-checked', 'true');

    // 4) TreeItem ref가 <li>에 연결되는지 검증
    await expect(canvas.getByTestId('item-ref-tag')).toHaveTextContent(
      'ref 연결: LI',
    );

    // 5) SimpleTreeItem.leading 렌더링 검증
    await expect(
      canvas.getByRole('button', { name: 'SimpleTree 리프 핸들' }),
    ).toBeInTheDocument();
  },
}`,...It.parameters?.docs?.source}}},Ut.parameters={...Ut.parameters,docs:{...Ut.parameters?.docs,source:{originalSource:`{
  render: () => <ReadOnlyTreeDemo />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    onReadOnlySelectSpy.mockClear();
    onReadOnlyCheckSpy.mockClear();
    onPartialReadOnlyCheckSpy.mockClear();

    await step(
      '전체 readOnly(selectable): 선택 변경은 차단되고 펼침/접힘은 동작한다',
      async () => {
        const section = canvas.getByTestId('readonly-selectable-section');
        const scoped = within(section);

        const tree = scoped.getByRole('tree');
        await expect(tree).toHaveAttribute(ATTR_DATA_READONLY, 'true');

        const srcItem = scoped.getByRole('treeitem', { name: 'src' });
        const indexItem = scoped.getByRole('treeitem', { name: 'index.ts' });
        const appItem = scoped.getByRole('treeitem', { name: 'App.tsx' });

        await expect(indexItem).toHaveAttribute(ATTR_ARIA_SELECTED, 'true');
        await expect(appItem).toHaveAttribute(ATTR_ARIA_SELECTED, 'false');
        await expect(appItem).toHaveAttribute(ATTR_DATA_READONLY, 'true');

        await userEvent.click(scoped.getByText('App.tsx'));
        await expect(indexItem).toHaveAttribute(ATTR_ARIA_SELECTED, 'true');
        await expect(appItem).toHaveAttribute(ATTR_ARIA_SELECTED, 'false');
        await expect(onReadOnlySelectSpy).not.toHaveBeenCalled();

        await userEvent.click(
          within(srcItem).getByRole('button', { name: 'Collapse' }),
        );
        await expect(srcItem).toHaveAttribute(ATTR_ARIA_EXPANDED, 'false');

        await userEvent.click(
          within(srcItem).getByRole('button', { name: 'Expand' }),
        );
        await expect(srcItem).toHaveAttribute(ATTR_ARIA_EXPANDED, 'true');
      },
    );

    await step(
      '전체 readOnly(checkable): 행/체크박스 클릭 및 checkAll 모두 차단된다',
      async () => {
        const section = canvas.getByTestId('readonly-checkable-section');
        const scoped = within(section);

        const permItem = scoped.getByRole('treeitem', { name: '권한 설정' });
        const readItem = scoped.getByRole('treeitem', { name: '조회 권한' });
        const writeItem = scoped.getByRole('treeitem', { name: '쓰기 권한' });

        await expect(permItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'mixed');
        await expect(readItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'true');
        await expect(writeItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'false');

        await userEvent.click(scoped.getByText('쓰기 권한'));
        await userEvent.click(within(writeItem).getByRole('checkbox'));
        await userEvent.click(
          scoped.getByRole('button', { name: '전체 체크 시도' }),
        );

        await expect(writeItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'false');
        await expect(onReadOnlyCheckSpy).not.toHaveBeenCalled();
      },
    );

    await step(
      '개별 readOnly(checkable): readOnly 노드만 고정되고 일반 노드는 토글/일괄 변경된다',
      async () => {
        const section = canvas.getByTestId('readonly-partial-section');
        const scoped = within(section);

        const basicItem = scoped.getByRole('treeitem', {
          name: '기본 조회 (필수)',
        });
        const editItem = scoped.getByRole('treeitem', { name: '데이터 편집' });
        const deleteItem = scoped.getByRole('treeitem', {
          name: '데이터 삭제 (비활성)',
        });

        await expect(basicItem).toHaveAttribute(ATTR_DATA_READONLY, 'true');
        await expect(basicItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'true');
        await expect(editItem).not.toHaveAttribute(ATTR_DATA_READONLY);
        await expect(editItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'false');
        await expect(deleteItem).toHaveAttribute('aria-disabled', 'true');

        // readOnly 노드 클릭 -> 변화 없음
        await userEvent.click(scoped.getByText('기본 조회 (필수)'));
        await expect(basicItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'true');
        await expect(onPartialReadOnlyCheckSpy).not.toHaveBeenCalled();

        // 일반 노드 클릭 -> 체크됨
        await userEvent.click(scoped.getByText('데이터 편집'));
        await expect(editItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'true');
        await expect(onPartialReadOnlyCheckSpy).toHaveBeenCalledTimes(1);

        // uncheckAll -> 일반 노드만 해제, readOnly 노드는 유지
        await userEvent.click(
          scoped.getByRole('button', { name: '전체 해제' }),
        );
        await expect(editItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'false');
        await expect(basicItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'true');

        // 부모 클릭 -> 일반 노드만 다시 체크, readOnly/disabled 노드는 유지
        await userEvent.click(scoped.getByText('역할 권한'));
        await expect(editItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'true');
        await expect(basicItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'true');
        await expect(deleteItem).toHaveAttribute(ATTR_ARIA_CHECKED, 'false');
      },
    );
  },
}`,...Ut.parameters?.docs?.source}}}})))()}Gt();export{jt as BulkExpandCollapse,X as Checkable,J as Default,It as LeadingSlot,Ut as ReadOnly,Mt as SearchFilterAndHighlight,Y as Selectable,Ft as SimpleTreeExample,Q as Sizes,Z as VariantComparison,Wt as __namedExportsOrder,At as default};