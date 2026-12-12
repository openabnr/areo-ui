import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-BmnYyKw6.js";import{l as a,t as o}from"./utils-CXswP1E2.js";import{n as s,t as c}from"./dist-DxSsHBlF.js";import{n as l,t as u}from"./Button-zbT8arY_.js";import{t as ee}from"./server.browser-eK4ksuph.js";import{n as d,t as f}from"./createLucideIcon-CIjoN-07.js";import{n as p,t as m}from"./chevron-right-BydM98Tt.js";import{n as h,t as g}from"./layers-CPDvkzL1.js";import{n as te,t as ne}from"./Checkbox-By3-asKC.js";import{i as re,n as ie,r as _,t as ae}from"./Collapsible-C0lujjs8.js";var v,y;function oe(){return(oe=e((()=>{d(),v={name:`folder`,size:24,node:[[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,key:`1kt360`}]]},v.node,y=f(v)})))()}var b,x;function se(){return(se=e((()=>{d(),b={name:`grip-vertical`,size:24,node:[[`circle`,{cx:`9`,cy:`12`,r:`1`,key:`1vctgf`}],[`circle`,{cx:`9`,cy:`5`,r:`1`,key:`hp0tcf`}],[`circle`,{cx:`9`,cy:`19`,r:`1`,key:`fkjjf6`}],[`circle`,{cx:`15`,cy:`12`,r:`1`,key:`1tmaij`}],[`circle`,{cx:`15`,cy:`5`,r:`1`,key:`19l28e`}],[`circle`,{cx:`15`,cy:`19`,r:`1`,key:`f4zoj3`}]]},b.node,x=f(b)})))()}function S(e){return e?Array.from(e.querySelectorAll($e)).filter(e=>!e.closest(`[hidden]`)):[]}function ce(e){return S(e).at(0)?.dataset.itemId??null}function le(){let e=null,t=null,n=null,r=new Set,i=new Set,a=()=>{if(e!==null&&r.has(e))return e;let t=n?.()??null;return t!==null&&r.has(t)?t:r.values().next().value??null},o=()=>{let e=a();if(e!==t){t=e;for(let e of i)e()}};return{subscribe:e=>(i.add(e),()=>{i.delete(e)}),getSnapshot:()=>t,setFirstItemResolver:e=>{n=e,o()},register:t=>(r.add(t),o(),()=>{r.delete(t),e===t&&(e=null),o()}),setActive:t=>{r.has(t)&&e!==t&&(e=t,o())}}}function ue(){let e=(0,L.useContext)(lt);if(!e)throw Error(`TreeItem must be used within a Tree component.`);return e}function de(){return(0,L.useContext)(ut)}function fe(e,t){return t?`mixed`:e}function pe(e,t=180){let n=e.trim().length===0,r=n?0:Math.max(0,t),[i,a]=(0,L.useState)(e);return(0,L.useEffect)(()=>{let t=globalThis.setTimeout(()=>{a(n?``:e)},r);return()=>{globalThis.clearTimeout(t)}},[e,n,r]),n?``:r<=0?e:i}function C(e,t,n){return n?n(e,t):{...e,children:t}}function me(e,t,n,r,i){let a=n.getId(e),o=n.getLabel(e).toLowerCase().includes(t),s=n.getChildren(e),c=s?w(s,t,n,r,i):[];return!o&&c.length===0?null:(o&&r.add(a),c.length>0&&i.push(a),C(e,c,n.withChildren))}function w(e,t,n,r,i){let a=[];for(let o of e){let e=me(o,t,n,r,i);e!==null&&a.push(e)}return a}function T(e,t,n){let r=t.trim().toLowerCase();if(!r)return{nodes:e,expandedIds:[],matchedIds:new Set};let i=new Set,a=[];return{nodes:w(e,r,n,i,a),expandedIds:a,matchedIds:i}}function E(e,t,n){let r=[],i=[...e];for(;i.length>0;){let e=i.pop();if(!e)continue;let a=n(e);if(a&&a.length>0){r.push(t(e));for(let e=a.length-1;e>=0;--e)i.push(a[e])}}return r}function D(e){return typeof e==`string`||typeof e==`number`?String(e):``}function he(e){return L.Children.toArray(e).length>0}function O(e){return(0,L.isValidElement)(e)&&e.type===L.Fragment}function k(e){return(0,L.isValidElement)(e)&&e.type===I}function A(e,t=[]){return L.Children.forEach(e,e=>{if(O(e)){A(e.props.children,t);return}k(e)&&he(e.props.children)&&(t.push(e.props.itemId),A(e.props.children,t))}),t}function ge(e,t,n){let r=[];return L.Children.forEach(e,e=>{if(O(e)){r.push(...ge(e.props.children,t,n));return}if(!k(e))return;let{itemId:i,disabled:a=!1,children:o}=e.props;r.push(i),n.push(i);let s=ge(o,t,n);t.set(i,{id:i,disabled:a,childIds:s})}),r}function _e(e){let t=new Map,n=[];return ge(e,t,n),{nodes:t,allIds:n}}function j(e,t,n=[]){let r=t.nodes.get(e);if(!r||r.disabled)return n;if(r.childIds.length===0)return n.push(r.id),n;for(let e of r.childIds)j(e,t,n);return n}function M(e){let t=[];for(let n of e.allIds){let r=e.nodes.get(n);r&&!r.disabled&&r.childIds.length===0&&t.push(n)}return t}function ve(e,t){let n=new Set;for(let r of e){let e=t.nodes.get(r);if(!e||e.childIds.length===0){n.add(r);continue}for(let e of j(r,t))n.add(e)}return n}function ye(e,t,n,r){let i=r.get(e);if(i!==void 0)return i;let a=t.nodes.get(e);if(!a||a.childIds.length===0){let t=n.has(e)?`checked`:`unchecked`;return r.set(e,t),t}let o=0,s=!1;for(let e of a.childIds){let i=ye(e,t,n,r);i===`checked`?o+=1:i===`indeterminate`&&(s=!0)}let c=`unchecked`;return o===a.childIds.length?c=`checked`:(o>0||s)&&(c=`indeterminate`),r.set(e,c),c}function be(e,t){let n=ve(e,t),r=new Map,i=[],a=[],o=[];for(let e of t.allIds){let s=ye(e,t,n,r),c=t.nodes.get(e);s===`checked`?(i.push(e),c?.childIds.length===0&&a.push(e)):s===`indeterminate`&&o.push(e)}return{checkedIds:i,leafCheckedIds:a,indeterminateIds:o,checkedSet:new Set(i),indeterminateSet:new Set(o)}}function xe(e,t,n){let r=j(e,n);if(r.length===0)return[...t.leafCheckedIds];let i=new Set(t.leafCheckedIds),a=r.every(e=>i.has(e));for(let e of r)a?i.delete(e):i.add(e);return Array.from(i)}function N(e,t){let n=[];for(let r of e)j(r,t,n);return n}function Se({checkedIds:e,defaultCheckedIds:t,onCheckedIdsChange:n,hierarchy:r}){let[i,a]=(0,L.useState)(t),o=e!==void 0,s=o?e:i,c=(0,L.useMemo)(()=>be(s,r),[s,r]),l=(0,L.useCallback)(e=>{let t=be(e,r),i=[...t.checkedIds];o||a(i),n?.(i,{checkedIds:t.checkedIds,leafCheckedIds:t.leafCheckedIds,indeterminateIds:t.indeterminateIds})},[r,o,n]);return{checkState:c,toggleCheck:(0,L.useCallback)(e=>{let t=xe(e,c,r);l(t)},[c,r,l]),checkAll:(0,L.useCallback)(()=>{let e=new Set(c.leafCheckedIds);for(let t of M(r))e.add(t);l(Array.from(e))},[c.leafCheckedIds,r,l]),uncheckAll:(0,L.useCallback)(()=>{let e=new Set(c.leafCheckedIds);for(let t of M(r))e.delete(t);l(Array.from(e))},[c.leafCheckedIds,r,l]),checkIds:(0,L.useCallback)(e=>{let t=new Set(c.leafCheckedIds);for(let n of N(e,r))t.add(n);l(Array.from(t))},[c.leafCheckedIds,r,l]),uncheckIds:(0,L.useCallback)(e=>{let t=new Set(c.leafCheckedIds);for(let n of N(e,r))t.delete(n);l(Array.from(t))},[c.leafCheckedIds,r,l])}}function Ce(e,t,n){let{itemId:r,label:i,children:a}=e.props,o=D(i).toLowerCase().includes(t),s=we(a,t,n);return!o&&s.nodes.length===0?null:(s.nodes.length>0&&n.push(r),(0,L.cloneElement)(e,{children:s.nodes.length>0?s.nodes:void 0}))}function we(e,t,n=[]){let r=[];return L.Children.forEach(e,e=>{if(e!=null&&typeof e!=`boolean`){if(O(e)){let i=we(e.props.children,t,n);r.push(...i.nodes);return}if(k(e)){let i=Ce(e,t,n);i!==null&&r.push(i);return}r.push(e)}}),{nodes:r,expandedIds:n}}function P(e,t){let n=S(e.closest(Ze)),r=n.indexOf(e);if(r===-1)return;let i=r+t;i<0||i>=n.length||n.at(i)?.focus()}function Te(e,t){let n=S(e.closest(Ze));(t===`first`?n.at(0):n.at(-1))?.focus()}function Ee(e){S(e.querySelector(nt)).at(0)?.focus()}function De(e){(e.parentElement?.closest(Qe))?.focus()}function Oe(e){e.closest(Qe)?.focus({preventScroll:!0})}function ke(e,t){if(t.isExpandable&&!t.isExpanded){t.onToggleExpand();return}t.hasChildren&&t.isExpanded&&Ee(e)}function Ae(e,t){if(t.isExpandable&&t.isExpanded){t.onToggleExpand();return}De(e)}function je(e,t,n){switch(e){case`ArrowDown`:return P(t,1),!0;case`ArrowUp`:return P(t,-1),!0;case`Home`:return Te(t,`first`),!0;case`End`:return Te(t,`last`),!0;case`ArrowRight`:return ke(t,n),!0;case`ArrowLeft`:return Ae(t,n),!0;case`Enter`:case` `:return n.onActivate(),!0;default:return!1}}function Me(e,t){je(e.key,e.currentTarget,t)&&(e.preventDefault(),e.stopPropagation())}function Ne(e){return e instanceof Element&&!!e.closest(tt)}function Pe(e){return e instanceof Element&&!!e.closest(et)}function Fe(e){return Pe(e.target)||Ne(e.target)?!0:e.target instanceof Element&&e.target.closest(Qe)!==e.currentTarget}function Ie(e,t,n){let r=new Set(e);return n?r.add(t):r.delete(t),Array.from(r)}function Le(e,t){let n=new Set(e);for(let e of t)n.add(e);return Array.from(n)}function Re(e,t){let n=new Set(e);for(let e of t)n.delete(e);return Array.from(n)}function ze(e){return e.expandedIds===void 0?e.isSearchFiltering?e.searchExpandedOverride?.query===e.effectiveSearchQuery?e.searchExpandedOverride.ids:e.searchMatchedExpandedIds??e.internalExpanded:e.internalExpanded:e.expandedIds}function Be({expandedIds:e,defaultExpandedIds:t,onExpandedIdsChange:n,expandableIds:r,isSearchFiltering:i,effectiveSearchQuery:a,searchMatchedExpandedIds:o,renderedChildren:s}){let[c,l]=(0,L.useState)(t),[u,ee]=(0,L.useState)(null),d=(0,L.useRef)(new Set),f=ze({isSearchFiltering:i,expandedIds:e,internalExpanded:c,searchExpandedOverride:u,effectiveSearchQuery:a,searchMatchedExpandedIds:o}),p=(0,L.useMemo)(()=>new Set(f),[f]),m=(0,L.useCallback)(t=>{e===void 0&&(i?ee({query:a,ids:t}):l(t)),n?.(t)},[e,i,a,n]),h=(0,L.useCallback)(e=>(d.current.add(e),()=>{d.current.delete(e)}),[]),g=(0,L.useCallback)((e,t)=>{m(Ie(p,e,t))},[p,m]);return{expandedSet:p,setExpanded:g,toggleExpand:(0,L.useCallback)(e=>{g(e,!p.has(e))},[p,g]),registerExpandableId:h,expandAll:(0,L.useCallback)(()=>{let e=Array.from(new Set([...r??[],...A(s),...d.current]));m(e)},[r,s,m]),collapseAll:(0,L.useCallback)(()=>{m([])},[m]),expandIds:(0,L.useCallback)(e=>{m(Le(p,e))},[p,m]),collapseIds:(0,L.useCallback)(e=>{m(Re(p,e))},[p,m])}}function Ve(e){e.disabled||(e.variant===`checkable`?e.toggleCheck(e.itemId):e.variant===`selectable`?e.selectItem(e.itemId):e.isExpandable&&e.toggleExpand(e.itemId),e.onItemClick?.(e.itemId))}function He({text:e,query:t=``}){let n=t.trim();if(!n)return e;let r=e.toLowerCase(),i=n.toLowerCase(),a=[],o=0;for(;o<e.length;){let t=r.indexOf(i,o);if(t===-1){a.push(e.slice(o));break}t>o&&a.push(e.slice(o,t));let s=e.slice(t,t+n.length);a.push((0,R.jsx)(`mark`,{"data-slot":`tree-highlight`,className:`${ot} bg-alert-warning-bg font-medium text-alert-warning-fg`,children:s},`${t}-${s}`)),o=t+n.length}return a}function Ue(e,t){return t.trim()&&(typeof e==`string`||typeof e==`number`)?(0,R.jsx)(He,{text:String(e),query:t}):e}function We({level:e,indentSize:t,selected:n}){if(e<=0)return null;let r=[];for(let t=0;t<e;t+=1)r.push(t);return r.map(e=>(0,R.jsx)(`span`,{"aria-hidden":`true`,"data-slot":`tree-indent-guide`,style:{left:`${e*t+it}px`},className:o(`pointer-events-none absolute top-0 bottom-0 border-l`,n?`border-white/30`:`border-secondary-border`)},e))}function Ge({expandable:e,isExpanded:t,selected:n,disabled:r}){return e?(0,R.jsx)(_,{tabIndex:-1,disabled:r,"aria-label":t?`Collapse`:`Expand`,onClick:e=>{e.stopPropagation(),Oe(e.currentTarget)},render:(0,R.jsx)(u,{type:`button`,variant:`ghost`,size:`sm`,iconOnly:!0,className:o(`h-4 min-h-4 w-4 pt-0 pr-0 pb-0 pl-0 text-inherit focus-visible:outline-none`,n?`hover:bg-white/15 active:bg-white/20`:`hover:bg-primary/15 active:bg-primary/20`)}),children:(0,R.jsx)(m,{"aria-hidden":`true`,strokeWidth:2,className:o(`h-3 w-3 shrink-0 transition-transform duration-150 motion-reduce:transition-none`,n?`text-white`:`text-secondary-border-active`,t&&`rotate-90`)})}):(0,R.jsx)(`span`,{className:`h-4 w-4 shrink-0`,"aria-hidden":`true`})}function F({ref:e,size:t=`md`,variant:n=`default`,selectedId:r,defaultSelectedId:i=null,onSelectedIdChange:a,checkedIds:s,defaultCheckedIds:c=[],onCheckedIdsChange:l,expandedIds:u,defaultExpandedIds:ee=[],onExpandedIdsChange:d,onItemClick:f,expandableIds:p,searchQuery:m=``,searchDebounceMs:h=180,filterOnSearch:g=!0,emptyMessage:te=Xe,indentSize:ne=16,showIndentGuides:re=!0,className:ie,children:_,...ae}){let v=n===`selectable`,[y,oe]=(0,L.useState)(i),b=(0,L.useRef)(null),[x]=(0,L.useState)(le),se=(0,L.useMemo)(()=>_e(_),[_]),S=pe(m,h),ue=S.trim().toLowerCase(),de=ue.length>0&&g,fe=(0,L.useMemo)(()=>de?we(_,ue):null,[_,de,ue]),C=fe?fe.nodes:_,me=he(C),w=(0,L.useMemo)(()=>new Set(p??[]),[p]),{expandedSet:T,setExpanded:E,toggleExpand:D,registerExpandableId:O,expandAll:k,collapseAll:A,expandIds:ge,collapseIds:j}=Be({expandedIds:u,defaultExpandedIds:ee,onExpandedIdsChange:d,expandableIds:p,isSearchFiltering:de,effectiveSearchQuery:S,searchMatchedExpandedIds:fe?.expandedIds,renderedChildren:C}),{checkState:M,toggleCheck:ve,checkAll:ye,uncheckAll:be,checkIds:xe,uncheckIds:N}=Se({checkedIds:s,defaultCheckedIds:c,onCheckedIdsChange:l,hierarchy:se});(0,L.useImperativeHandle)(e,()=>({expandAll:k,collapseAll:A,expandIds:ge,collapseIds:j,checkAll:ye,uncheckAll:be,checkIds:xe,uncheckIds:N}),[k,A,ge,j,ye,be,xe,N]),(0,L.useEffect)(()=>{x.setFirstItemResolver(()=>ce(b.current))},[x,me,C]);let Ce=r!==void 0,P=Ce?r:y,Te=(0,L.useCallback)(e=>{v&&P!==e&&(Ce||oe(e),a?.(e))},[v,P,Ce,a]),Ee=(0,L.useMemo)(()=>({size:t,variant:n,selectedId:P,checkedSet:M.checkedSet,indeterminateSet:M.indeterminateSet,expandedSet:T,expandableIdSet:w,searchQuery:S,indentSize:ne,showIndentGuides:re,focusStore:x,onItemClick:f,selectItem:Te,toggleCheck:ve,toggleExpand:D,setExpanded:E,registerExpandableId:O}),[t,n,P,M.checkedSet,M.indeterminateSet,T,w,S,ne,re,x,f,Te,ve,D,E,O]);return!me&&te?(0,R.jsx)(`div`,{"data-slot":`tree-empty`,className:`pt-4 pb-4 text-center font-sans text-xs text-text-disabled select-none`,children:te}):(0,R.jsx)(lt,{value:Ee,children:(0,R.jsx)(`ul`,{ref:b,role:`tree`,"data-slot":`tree`,"data-size":t,"data-variant":n,className:o(at,`font-sans text-secondary-foreground select-none`,ie),...ae,children:C})})}function Ke({labelId:e,level:t,indentSize:n,size:r,checkable:i,checked:a,indeterminate:s,selected:c,disabled:l,showIndentGuides:u,expandable:ee,isExpanded:d,leading:f,icon:p,renderedLabel:m,actions:h,onCheckToggle:g}){return(0,R.jsxs)(`div`,{"data-slot":`tree-item-row`,"data-disabled":l||void 0,style:{paddingLeft:`${t*n+rt}px`},className:dt({size:r,selected:c,disabled:l}),children:[u?(0,R.jsx)(We,{level:t,indentSize:n,selected:c}):null,(0,R.jsx)(Ge,{expandable:ee,isExpanded:d,selected:c,disabled:l}),f?(0,R.jsx)(`span`,{"data-slot":`tree-item-leading`,className:`flex shrink-0 items-center justify-center`,children:f}):null,i?(0,R.jsx)(`span`,{"data-slot":`tree-item-checkbox`,className:`flex shrink-0 items-center justify-center`,children:(0,R.jsx)(ne,{size:r,checked:a,indeterminate:s,disabled:l,tabIndex:-1,"aria-labelledby":e,onClick:e=>{e.stopPropagation(),Oe(e.currentTarget)},onCheckedChange:g})}):null,(0,R.jsxs)(`span`,{"data-slot":`tree-item-label`,className:o(`flex min-w-0 flex-1 items-center gap-x-1.5 gap-y-1.5 pt-0.5 pb-0.5 text-left`,l?`cursor-not-allowed`:`cursor-pointer`),children:[p?(0,R.jsx)(`span`,{className:`flex h-4 min-w-4 shrink-0 items-center justify-center`,children:p}):null,(0,R.jsx)(`span`,{id:e,className:`min-w-0 flex-1 truncate`,children:m})]}),h?(0,R.jsx)(`div`,{"data-slot":`tree-item-actions`,className:`ml-auto flex shrink-0 items-center gap-x-1 gap-y-1`,children:h}):null]})}function qe(e,t,n,r,i){(0,L.useEffect)(()=>{if(!t)return r.register(e)},[t,r,e]),(0,L.useEffect)(()=>{if(n)return i(e)},[n,e,i])}function I({itemId:e,label:t,leading:n,icon:r,selected:i,disabled:a=!1,actions:s,className:c,children:l,onClick:u,onFocus:ee,onKeyDown:d,...f}){let p=(0,L.useId)(),{size:m,variant:h,selectedId:g,checkedSet:te,indeterminateSet:ne,expandedSet:re,expandableIdSet:_,searchQuery:v,indentSize:y,showIndentGuides:oe,focusStore:b,onItemClick:x,selectItem:se,toggleCheck:S,toggleExpand:ce,setExpanded:le,registerExpandableId:pe}=ue(),{level:C}=de(),me=h===`selectable`,w=h===`checkable`,T=he(l),E=T||_.has(e),D=E&&re.has(e),O=me&&!a&&(i??g===e),k=w&&te.has(e),A=w&&ne.has(e),ge=(0,L.useSyncExternalStore)(b.subscribe,()=>b.getSnapshot()===e,ct);qe(e,a,E,b,pe);let _e=(0,L.useMemo)(()=>({level:C+1}),[C]),j=(0,L.useMemo)(()=>Ue(t,v),[t,v]),M=()=>{Ve({itemId:e,disabled:a,variant:h,isExpandable:E,selectItem:se,toggleCheck:S,toggleExpand:ce,onItemClick:x})},ve=()=>{a||S(e)},ye=e=>{a||Fe(e)||(e.currentTarget.focus({preventScroll:!0}),M(),u?.(e))},be=t=>{ee?.(t),!a&&t.target===t.currentTarget&&b.setActive(e)},xe=t=>{d?.(t),!(a||t.defaultPrevented||Pe(t.target))&&Me(t,{isExpandable:E,isExpanded:D,hasChildren:T,onToggleExpand:()=>ce(e),onActivate:M})},N=(0,R.jsx)(Ke,{labelId:p,level:C,indentSize:y,size:m,checkable:w,checked:k,indeterminate:A,selected:O,disabled:a,showIndentGuides:oe,expandable:E,isExpanded:D,leading:n,icon:r,renderedLabel:j,actions:s,onCheckToggle:ve});return(0,R.jsx)(`li`,{role:`treeitem`,"aria-labelledby":p,"data-slot":`tree-item`,"data-item-id":e,tabIndex:!a&&ge?0:-1,"aria-selected":me?O:!1,"aria-checked":w?fe(k,A):void 0,"aria-expanded":E?D:void 0,"aria-disabled":a||void 0,"data-selected":O||void 0,"data-checked":k||void 0,"data-indeterminate":A||void 0,"data-expanded":D||void 0,"data-disabled":a||void 0,onClick:ye,onFocus:be,onKeyDown:xe,className:o(st,c),...f,children:E?(0,R.jsxs)(ae,{open:D,disabled:a,onOpenChange:t=>le(e,t),children:[N,T?(0,R.jsx)(ie,{keepMounted:!1,children:(0,R.jsx)(ut,{value:_e,children:(0,R.jsx)(`ul`,{"data-slot":`tree-item-children`,className:at,children:l})})}):null]}):N})}function Je(e){return e.map(e=>(0,R.jsx)(I,{itemId:e.id,label:e.label,icon:e.icon,leading:e.leading,disabled:e.disabled,selected:e.selected,actions:e.actions,children:e.children?Je(e.children):void 0},e.id))}function Ye({items:e,expandableIds:t,emptyMessage:n=Xe,...r}){let i=(0,L.useMemo)(()=>Je(e),[e]);return(0,R.jsx)(F,{expandableIds:t,emptyMessage:n,...r,children:i})}var L,R,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt;function ft(){return(ft=e((()=>{L=r(),s(),p(),a(),l(),te(),re(),R=i(),Xe=`항목이 없습니다.`,Ze=`[role="tree"]`,Qe=`[role="treeitem"]`,$e=`${Qe}:not([aria-disabled="true"])`,et=`[data-slot="tree-item-actions"], [data-slot="tree-item-leading"]`,tt=`[data-slot="tree-item-checkbox"]`,nt=`[data-slot="tree-item-children"]`,rt=6,it=14,at=`mt-0 mr-0 mb-0 ml-0 list-none pt-0 pr-0 pb-0 pl-0`,ot=`rounded-tl-none rounded-tr-none rounded-br-none rounded-bl-none`,st=[`outline-none`,`[&:focus-visible>[data-slot=tree-item-row]]:outline-1 [&:focus-visible>[data-slot=tree-item-row]]:-outline-offset-1 [&:focus-visible>[data-slot=tree-item-row]]:outline-primary`,`[&:focus-visible>*>[data-slot=tree-item-row]]:outline-1 [&:focus-visible>*>[data-slot=tree-item-row]]:-outline-offset-1 [&:focus-visible>*>[data-slot=tree-item-row]]:outline-primary`,`[&:focus-visible[data-selected=true]>[data-slot=tree-item-row]]:-outline-offset-2 [&:focus-visible[data-selected=true]>[data-slot=tree-item-row]]:outline-white`,`[&:focus-visible[data-selected=true]>*>[data-slot=tree-item-row]]:-outline-offset-2 [&:focus-visible[data-selected=true]>*>[data-slot=tree-item-row]]:outline-white`],ct=()=>!1,lt=(0,L.createContext)(null),ut=(0,L.createContext)({level:0}),dt=c(`relative flex items-center gap-x-1 gap-y-1 ${ot} pr-2 transition-colors`,{variants:{size:{sm:`min-h-5.25 text-xs leading-3.75`,md:`min-h-6.75 text-xs leading-4.25`,lg:`min-h-8 text-compact leading-4.5`},selected:{true:``,false:``},disabled:{true:`pointer-events-none text-text-disabled`,false:``}},compoundVariants:[{disabled:!1,selected:!1,className:`text-secondary-foreground hover:bg-primary/10`},{disabled:!1,selected:!0,className:`bg-primary font-medium text-white`}],defaultVariants:{size:`md`,selected:!1,disabled:!1}})})))()}function pt(e,t,n){if(!e)return;let r=n?`text-white`:void 0;return t?(0,V.jsx)(y,{className:`size-3.5 ${r??`text-primary`}`}):(0,V.jsx)(g,{className:`size-3.5 ${r??`text-muted-foreground`}`})}function mt(e,t,n){if(e&&t)return(0,V.jsx)(`span`,{className:`rounded-none px-1.5 py-px text-2xs ${n?`bg-white/20 text-white`:`bg-secondary text-muted-foreground`}`,children:t})}function z(e,t={}){let{selectedId:n=null,showIcons:r=!1,showBadges:i=!1}=t,a=!!(e.children&&e.children.length>0),o=n===e.id&&!e.disabled;return(0,V.jsx)(I,{itemId:e.id,label:e.label,disabled:e.disabled,icon:pt(r,a,o),actions:mt(i,e.badge,o),children:e.children?.map(e=>z(e,t))},e.id)}function ht(){let[e,t]=(0,B.useState)(`vector-layers`);return(0,V.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,V.jsx)(`div`,{className:q,children:(0,V.jsx)(F,{variant:`selectable`,selectedId:e,onSelectedIdChange:e=>t(e),defaultExpandedIds:[`gis-workspace`,`vector-layers`,`raster-layers`],showIndentGuides:!0,children:K.map(t=>z(t,{selectedId:e,showIcons:!0,showBadges:!0}))})}),(0,V.jsxs)(`div`,{className:`flex items-center justify-between py-1.5 ${J}`,children:[(0,V.jsxs)(`span`,{children:[`선택된 노드: `,e??`없음`]}),e?(0,V.jsx)(`button`,{type:`button`,onClick:()=>t(null),className:`cursor-pointer border-0 bg-transparent p-0 text-2xs font-medium text-primary hover:underline`,children:`선택 해제`}):null]})]})}function gt(){let e=(0,B.useRef)(null),[t,n]=(0,B.useState)([`road-network`]),[r,i]=(0,B.useState)({checkedIds:[`road-network`],leafCheckedIds:[`road-network`],indeterminateIds:[`gis-workspace`,`vector-layers`]});return(0,V.jsxs)(`div`,{className:`flex w-96 flex-col gap-2`,children:[(0,V.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,V.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.checkAll(),children:`전체 선택`}),(0,V.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.uncheckAll(),children:`전체 해제`}),(0,V.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.checkIds([`styles-group`]),children:`스타일 체크`}),(0,V.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.uncheckIds([`styles-group`]),children:`스타일 해제`})]}),(0,V.jsx)(`div`,{className:q,children:(0,V.jsx)(F,{ref:e,variant:`checkable`,checkedIds:t,onCheckedIdsChange:(e,t)=>{n(e),i(t)},defaultExpandedIds:[`gis-workspace`,`vector-layers`,`raster-layers`],showIndentGuides:!0,children:K.map(e=>z(e,{showIcons:!0,showBadges:!0}))})}),(0,V.jsxs)(`div`,{className:`flex flex-col gap-0.5 ${J}`,children:[(0,V.jsxs)(`span`,{"data-testid":`checked-all`,children:[`체크됨(`,r.checkedIds.length,`):`,` `,r.checkedIds.join(`, `)||`없음`]}),(0,V.jsxs)(`span`,{"data-testid":`checked-leaves`,children:[`리프(`,r.leafCheckedIds.length,`):`,` `,r.leafCheckedIds.join(`, `)||`없음`]}),(0,V.jsxs)(`span`,{"data-testid":`checked-indeterminate`,children:[`부분 체크(`,r.indeterminateIds.length,`):`,` `,r.indeterminateIds.join(`, `)||`없음`]})]})]})}function _t(){let[e,t]=(0,B.useState)(null),[n,r]=(0,B.useState)(`vector-layers`),[i,a]=(0,B.useState)([`road-network`]);return(0,V.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,V.jsxs)(`div`,{className:`flex w-76 flex-col gap-1.5`,children:[(0,V.jsx)(`div`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`variant="default"`}),(0,V.jsx)(`div`,{className:q,children:(0,V.jsx)(F,{variant:`default`,showIndentGuides:!1,defaultExpandedIds:[`gis-workspace`,`vector-layers`],onItemClick:e=>t(e),children:K.map(e=>z(e,{showIcons:!0,showBadges:!0}))})}),(0,V.jsxs)(`div`,{className:J,children:[`마지막 클릭 ID: `,e??`없음`]})]}),(0,V.jsxs)(`div`,{className:`flex w-76 flex-col gap-1.5`,children:[(0,V.jsx)(`div`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`variant="selectable"`}),(0,V.jsx)(`div`,{className:q,children:(0,V.jsx)(F,{variant:`selectable`,selectedId:n,onSelectedIdChange:e=>r(e),defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:K.map(e=>z(e,{selectedId:n,showIcons:!0,showBadges:!0}))})}),(0,V.jsxs)(`div`,{className:J,children:[`선택된 ID: `,n??`없음`]})]}),(0,V.jsxs)(`div`,{className:`flex w-76 flex-col gap-1.5`,children:[(0,V.jsx)(`div`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`variant="checkable"`}),(0,V.jsx)(`div`,{className:q,children:(0,V.jsx)(F,{variant:`checkable`,defaultCheckedIds:[`road-network`],onCheckedIdsChange:(e,t)=>a(t.leafCheckedIds),defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:K.map(e=>z(e,{showIcons:!0,showBadges:!0}))})}),(0,V.jsxs)(`div`,{className:J,children:[`체크된 리프: `,i.join(`, `)||`없음`]})]})]})}function vt(){let e=(0,B.useRef)(null),t=(0,B.useRef)(null),n=(0,B.useMemo)(()=>E(K,e=>e.id,e=>e.children),[]);return(0,V.jsxs)(`div`,{className:`flex flex-wrap items-start gap-4`,children:[(0,V.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,V.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,V.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.expandAll(),children:`모두 펼치기`}),(0,V.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.collapseAll(),children:`모두 접기`}),(0,V.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.expandIds([`styles-group`]),children:`스타일 펼치기`}),(0,V.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.collapseIds([`styles-group`]),children:`스타일 접기`})]}),(0,V.jsx)(`div`,{className:q,children:(0,V.jsx)(F,{ref:e,expandableIds:n,showIndentGuides:!0,children:K.map(e=>z(e,{showIcons:!0}))})})]}),(0,V.jsxs)(`div`,{className:`flex w-72 flex-col gap-2`,children:[(0,V.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>t.current?.expandAll(),children:`자동 등록 전체 펼치기`}),(0,V.jsx)(`div`,{className:q,children:(0,V.jsxs)(F,{ref:t,expandableIds:[`lazy-folder`],children:[(0,V.jsx)(I,{itemId:`auto-parent`,label:`자동 등록 부모`,children:(0,V.jsx)(I,{itemId:`auto-sub`,label:`중첩 부모`,children:(0,V.jsx)(I,{itemId:`auto-child`,label:`자동 등록 자식`})})}),(0,V.jsx)(I,{itemId:`lazy-folder`,label:`지연 로딩 폴더`})]})})]})]})}function yt(){let[e,t]=(0,B.useState)(`도로`),[n,r]=(0,B.useState)(!0),[i,a]=(0,B.useState)(`road-network`);return(0,V.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,V.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,V.jsx)(`input`,{type:`search`,value:e,onChange:e=>t(e.target.value),placeholder:`노드 검색...`,"aria-label":`노드 검색`,className:`h-6.75 flex-1 rounded-none border border-secondary-border bg-white px-2 text-compact text-secondary-foreground outline-none focus:border-primary`}),(0,V.jsx)(u,{type:`button`,size:`sm`,variant:`outline-secondary`,onClick:()=>r(e=>!e),children:`필터 토글`})]}),(0,V.jsx)(`div`,{className:q,children:(0,V.jsxs)(F,{variant:`selectable`,selectedId:i,onSelectedIdChange:e=>a(e),searchQuery:e,searchDebounceMs:0,filterOnSearch:n,defaultExpandedIds:[`gis-workspace`],emptyMessage:`일치하는 항목이 없습니다.`,showIndentGuides:!0,children:[(0,V.jsx)(B.Fragment,{children:K.map(e=>z(e,{selectedId:i,showIcons:!0,showBadges:!0}))}),(0,V.jsxs)(I,{itemId:`jsx-node`,label:(0,V.jsx)(`span`,{children:`JSX 커스텀 노드`}),children:[!1,null]})]})})]})}function bt(){let[e,t]=(0,B.useState)(``);return(0,V.jsxs)(`div`,{className:`flex flex-wrap items-start gap-4`,children:[(0,V.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,V.jsx)(`input`,{type:`search`,value:e,onChange:e=>t(e.target.value),placeholder:`SimpleTree 검색...`,"aria-label":`SimpleTree 검색`,className:`h-6.75 rounded-none border border-secondary-border bg-white px-2 text-compact text-secondary-foreground outline-none focus:border-primary`}),(0,V.jsx)(`div`,{className:q,children:(0,V.jsx)(Ye,{variant:`selectable`,items:Ot,searchQuery:e,defaultSelectedId:`road`,defaultExpandedIds:[`layers`]})})]}),(0,V.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,V.jsx)(`span`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`SimpleTree (variant="checkable")`}),(0,V.jsx)(`div`,{className:q,children:(0,V.jsx)(Ye,{variant:`checkable`,items:Ot,defaultCheckedIds:[`road`],defaultExpandedIds:[`layers`]})})]})]})}function xt(){let[e,t]=(0,B.useState)([`road-network`]),[n,r]=(0,B.useState)(0),[i,a]=(0,B.useState)(null),o=(0,B.useCallback)(e=>{let t=e?.tagName??null;a(e=>e===t?e:t)},[]),s=(0,B.useMemo)(()=>[{id:`simple-group`,label:`SimpleTree 그룹`,leading:(0,V.jsx)(`button`,{type:`button`,"aria-label":`SimpleTree 그룹 핸들`,className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,V.jsx)(x,{className:`size-3.5`})}),icon:(0,V.jsx)(y,{className:`size-3.5 text-primary`}),children:[{id:`simple-leaf`,label:`SimpleTree 리프`,leading:(0,V.jsx)(`button`,{type:`button`,"aria-label":`SimpleTree 리프 핸들`,className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,V.jsx)(x,{className:`size-3.5`})}),icon:(0,V.jsx)(g,{className:`size-3.5 text-muted-foreground`})}]}],[]);return(0,V.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,V.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,V.jsx)(`div`,{className:q,children:(0,V.jsx)(F,{variant:`checkable`,checkedIds:e,onCheckedIdsChange:e=>t(e),defaultExpandedIds:[`vector-group`],showIndentGuides:!0,children:(0,V.jsxs)(I,{itemId:`vector-group`,label:`벡터 레이어`,leading:(0,V.jsx)(`button`,{type:`button`,"aria-label":`벡터 레이어 순서 이동`,onClick:()=>r(e=>e+1),className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,V.jsx)(x,{className:`size-3.5`})}),icon:(0,V.jsx)(y,{className:`size-3.5 text-primary`}),children:[(0,V.jsx)(I,{itemId:`road-network`,label:`도로 중심선`,leading:(0,V.jsx)(`button`,{type:`button`,"aria-label":`도로 중심선 순서 이동`,onClick:()=>r(e=>e+1),className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,V.jsx)(x,{className:`size-3.5`})}),icon:(0,V.jsx)(g,{className:`size-3.5 text-muted-foreground`})}),(0,V.jsx)(I,{ref:o,itemId:`building-layer`,label:`건물 폴리곤`,leading:(0,V.jsx)(`button`,{type:`button`,"aria-label":`건물 폴리곤 순서 이동`,onClick:()=>r(e=>e+1),className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,V.jsx)(x,{className:`size-3.5`})}),icon:(0,V.jsx)(g,{className:`size-3.5 text-muted-foreground`})})]})})}),(0,V.jsxs)(`div`,{className:J,children:[(0,V.jsxs)(`span`,{"data-testid":`leading-click-count`,children:[`핸들 클릭: `,n]}),` · `,(0,V.jsxs)(`span`,{"data-testid":`item-ref-tag`,children:[`ref 연결: `,i??`없음`]})]})]}),(0,V.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,V.jsx)(`span`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`SimpleTree + leading 슬롯`}),(0,V.jsx)(`div`,{className:q,children:(0,V.jsx)(Ye,{variant:`checkable`,items:s,defaultExpandedIds:[`simple-group`]})})]})]})}var B,St,V,H,U,W,G,K,Ct,q,J,wt,Y,X,Z,Tt,Et,Q,Dt,Ot,kt,At,$,jt;function Mt(){return(Mt=e((()=>{n(),B=r(),St=ee(),oe(),se(),h(),l(),ft(),V=i(),t(),{expect:H,fn:U,userEvent:W,within:G}=__STORYBOOK_MODULE_TEST__,K=[{id:`gis-workspace`,label:`GIS 프로젝트 작업공간`,children:[{id:`vector-layers`,label:`벡터 레이어 (EPSG:5179)`,children:[{id:`road-network`,label:`도로 중심선 네트워크`,badge:`Line`},{id:`building-footprint`,label:`건물 폴리곤 레이어`,badge:`Polygon`},{id:`poi-stations`,label:`관측소 위치 포인트`,badge:`Point`}]},{id:`raster-layers`,label:`래스터 및 배경지도`,children:[{id:`aerial-2026`,label:`항공정사영상_2026`},{id:`dem-elevation`,label:`수치표고모델 (DEM)`,disabled:!0}]}]},{id:`styles-group`,label:`심볼 및 스타일 프리셋`,children:[{id:`graduated-rainfall`,label:`강수량 단계구분 스타일`},{id:`categorized-road`,label:`도로 등급별 분류 스타일`}]}],Ct=[{size:`sm`,title:`Small (sm)`},{size:`md`,title:`Medium (md - default)`},{size:`lg`,title:`Large (lg)`}],q=`rounded-none border border-secondary-border bg-white p-1.5`,J=`rounded-none border border-secondary-border bg-surface-muted px-2 py-1 text-2xs text-muted-foreground`,wt={title:`Components/Tree`,component:F,tags:[`autodocs`],parameters:{layout:`padded`},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]},variant:{control:`inline-radio`,options:[`default`,`selectable`,`checkable`]},searchDebounceMs:{control:{type:`number`,min:0,max:1e3,step:50}},filterOnSearch:{control:`boolean`},indentSize:{control:{type:`number`,min:8,max:32,step:2}},showIndentGuides:{control:`boolean`}},args:{size:`md`,variant:`default`,searchDebounceMs:180,filterOnSearch:!0,indentSize:16,showIndentGuides:!0,onSelectedIdChange:U(),onCheckedIdsChange:U(),onExpandedIdsChange:U(),onItemClick:U()}},Y={args:{variant:`default`,defaultExpandedIds:[`gis-workspace`,`vector-layers`]},render:e=>(0,V.jsx)(`div`,{className:`w-80 ${q}`,children:(0,V.jsx)(F,{...e,children:K.map(e=>z(e,{showIcons:!0}))})}),play:async({canvasElement:e,args:t})=>{let n=G(e);n.getByRole(`treeitem`,{name:/GIS 프로젝트 작업공간/}).focus(),await W.keyboard(`{Escape}`),await W.keyboard(`{ArrowLeft}`),await W.keyboard(`{ArrowDown}`),await W.keyboard(`{ArrowUp}`),await W.keyboard(`{End}`),await W.keyboard(`{ArrowRight}`),await W.keyboard(`{ArrowRight}`),await W.keyboard(`{ArrowRight}`),await W.keyboard(`{ArrowLeft}`),await W.keyboard(`{ArrowLeft}`),await W.keyboard(`{Home}`),await W.keyboard(`{Enter}`),await W.keyboard(` `),await H(t.onItemClick).toHaveBeenCalled();let r=n.getAllByRole(`button`,{name:/Expand|Collapse/});await W.click(r[0])}},X={render:()=>(0,V.jsx)(ht,{}),play:async({canvasElement:e})=>{let t=G(e),n=t.getByRole(`treeitem`,{name:/벡터 레이어/});await H(n).toHaveAttribute(`aria-selected`,`true`);let r=G(n).getByRole(`button`,{name:`Collapse`});await W.click(r),await W.click(G(n).getByRole(`button`,{name:`Expand`}));let i=await t.findByRole(`treeitem`,{name:/건물 폴리곤 레이어/});await W.click(G(i).getByText(/건물 폴리곤 레이어/)),await H(i).toHaveAttribute(`aria-selected`,`true`)}},Z={render:()=>(0,V.jsx)(gt,{}),play:async({canvasElement:e})=>{let t=G(e),n=t.getByRole(`treeitem`,{name:/GIS 프로젝트 작업공간/}),r=t.getByRole(`treeitem`,{name:/벡터 레이어/}),i=t.getByRole(`treeitem`,{name:/도로 중심선 네트워크/}),a=t.getByRole(`treeitem`,{name:/래스터 및 배경지도/}),o=t.getByRole(`treeitem`,{name:/항공정사영상_2026/});await H(i).toHaveAttribute(`aria-checked`,`true`),await H(r).toHaveAttribute(`aria-checked`,`mixed`),await H(n).toHaveAttribute(`aria-checked`,`mixed`);let s=t.getByRole(`checkbox`,{name:/벡터 레이어/});await W.click(s),await H(r).toHaveAttribute(`aria-checked`,`true`),await H(t.getByRole(`treeitem`,{name:/건물 폴리곤 레이어/})).toHaveAttribute(`aria-checked`,`true`),await W.click(s),await H(r).toHaveAttribute(`aria-checked`,`false`),await H(i).toHaveAttribute(`aria-checked`,`false`),await H(n).toHaveAttribute(`aria-checked`,`false`),await W.click(G(o).getByText(/항공정사영상_2026/)),await H(o).toHaveAttribute(`aria-checked`,`true`),await H(a).toHaveAttribute(`aria-checked`,`mixed`);let c=t.getByRole(`checkbox`,{name:/래스터 및 배경지도/});await W.click(c),await H(o).toHaveAttribute(`aria-checked`,`false`),await H(a).toHaveAttribute(`aria-checked`,`false`),i.focus(),await W.keyboard(` `),await H(i).toHaveAttribute(`aria-checked`,`true`),await W.click(t.getByRole(`button`,{name:`스타일 체크`})),await H(t.getByTestId(`checked-leaves`)).toHaveTextContent(`graduated-rainfall`),await W.click(t.getByRole(`button`,{name:`스타일 해제`})),await W.click(t.getByRole(`button`,{name:`전체 선택`})),await H(r).toHaveAttribute(`aria-checked`,`true`),await W.click(t.getByRole(`button`,{name:`전체 해제`})),await H(r).toHaveAttribute(`aria-checked`,`false`)}},Tt={render:()=>(0,V.jsx)(_t,{})},Et={render:()=>(0,V.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,V.jsx)(`div`,{className:`flex flex-wrap items-start gap-4`,children:Ct.map(({size:e,title:t})=>(0,V.jsxs)(`div`,{className:`flex w-72 flex-col gap-1.5`,children:[(0,V.jsxs)(`span`,{className:`font-sans text-xs font-medium text-muted-foreground`,children:[`Selectable - `,t]}),(0,V.jsx)(`div`,{className:q,children:(0,V.jsx)(F,{size:e,variant:`selectable`,defaultSelectedId:`road-network`,defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:K.map(e=>z(e,{selectedId:`road-network`,showIcons:!0,showBadges:!0}))})})]},`selectable-${e}`))}),(0,V.jsx)(`div`,{className:`flex flex-wrap items-start gap-4`,children:Ct.map(({size:e,title:t})=>(0,V.jsxs)(`div`,{className:`flex w-72 flex-col gap-1.5`,children:[(0,V.jsxs)(`span`,{className:`font-sans text-xs font-medium text-muted-foreground`,children:[`Checkable - `,t]}),(0,V.jsx)(`div`,{className:q,children:(0,V.jsx)(F,{size:e,variant:`checkable`,defaultCheckedIds:[`road-network`],defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:K.map(e=>z(e,{showIcons:!0,showBadges:!0}))})})]},`checkable-${e}`))})]})},Q={render:()=>(0,V.jsx)(vt,{}),play:async({canvasElement:e})=>{let t=G(e);await W.click(t.getByRole(`button`,{name:`모두 펼치기`})),await H(t.getByRole(`treeitem`,{name:/도로 중심선 네트워크/})).toBeInTheDocument(),await W.click(t.getByRole(`button`,{name:`모두 접기`})),await W.click(t.getByRole(`button`,{name:`스타일 펼치기`})),await H(t.getByRole(`treeitem`,{name:/강수량 단계구분 스타일/})).toBeInTheDocument(),await W.click(t.getByRole(`button`,{name:`스타일 접기`})),await W.click(t.getByRole(`button`,{name:`자동 등록 전체 펼치기`})),await H(t.getByRole(`treeitem`,{name:`자동 등록 자식`})).toBeInTheDocument();let n=t.getByRole(`treeitem`,{name:`지연 로딩 폴더`});await H(n).toHaveAttribute(`aria-expanded`,`true`)}},Dt={render:()=>(0,V.jsx)(yt,{}),play:async({canvasElement:e})=>{let t=G(e),n=t.getByRole(`searchbox`,{name:`노드 검색`}),r=t.getAllByRole(`button`,{name:`Collapse`});await W.click(r[0]),await W.clear(n),await W.type(n,`프리셋`),await H(await t.findByRole(`treeitem`,{name:/심볼 및 스타일 프리셋/})).toBeInTheDocument(),await W.clear(n),await W.type(n,`없는항목XYZ`),await H(await t.findByText(`일치하는 항목이 없습니다.`)).toBeInTheDocument(),await W.click(t.getByRole(`button`,{name:`필터 토글`})),await W.clear(n),await W.type(n,`도로`);let i=t.getAllByRole(`button`,{name:`Expand`});await W.click(i[0]),await W.clear(n)}},Ot=[{id:`layers`,label:`레이어 목록`,icon:(0,V.jsx)(y,{className:`size-3.5 text-current`}),children:[{id:`road`,label:`도로망 레이어`,icon:(0,V.jsx)(g,{className:`size-3.5 text-current`})},{id:`water`,label:`수계 레이어`,icon:(0,V.jsx)(g,{className:`size-3.5 text-current`})}]}],kt=class extends B.Component{state={error:null};static getDerivedStateFromError(e){return{error:e.message}}render(){return this.state.error?(0,V.jsx)(`div`,{"data-testid":this.props.label,children:this.state.error}):this.props.children}},At={render:function(){let[e,t]=(0,B.useState)(!1),n=U();return(0,V.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,V.jsx)(bt,{}),(0,V.jsx)(`div`,{className:`w-80 ${q}`,children:(0,V.jsx)(F,{variant:`selectable`,children:(0,V.jsx)(I,{itemId:`action-item`,label:(0,V.jsx)(He,{text:`액션 포함 아이템`}),actions:(0,V.jsx)(`button`,{type:`button`,onClick:n,children:`행 액션`})})})}),(0,V.jsx)(u,{type:`button`,size:`sm`,variant:`outline-secondary`,onClick:()=>t(!0),children:`Tree 외부 에러 트리거`}),e&&(0,V.jsx)(kt,{label:`tree-context-error`,children:(0,V.jsx)(I,{itemId:`orphan`,label:`Orphan`})})]})},play:async({canvasElement:e})=>{let t=G(e),n=t.getAllByRole(`treeitem`,{name:/수계 레이어/});await W.click(G(n[0]).getByText(/수계 레이어/)),await H(n[0]).toHaveAttribute(`aria-selected`,`true`),await H(n[1]).toHaveAttribute(`aria-checked`,`false`),await W.click(G(n[1]).getByText(/수계 레이어/)),await H(n[1]).toHaveAttribute(`aria-checked`,`true`);let r=t.getByRole(`button`,{name:`행 액션`});await W.click(r),await W.keyboard(`{Enter}`);let i=t.getByRole(`treeitem`,{name:/액션 포함 아이템/});await H(i).toHaveAttribute(`aria-selected`,`false`);let a=console.error;console.error=U();try{await W.click(t.getByRole(`button`,{name:`Tree 외부 에러 트리거`})),await t.findByTestId(`tree-context-error`)}finally{console.error=a}let o={getId:e=>e.id,getLabel:e=>e.label,getChildren:e=>e.children},s=T(K,`  `,o);await H(s.nodes).toHaveLength(2);let c=T(K,`도로`,o);await H(c.matchedIds.has(`road-network`)).toBe(!0);let l=T(K,`강수량`,{...o,withChildren:(e,t)=>({...e,children:t})});await H(l.matchedIds.has(`graduated-rainfall`)).toBe(!0);let u=(0,St.renderToString)((0,V.jsx)(Ye,{variant:`checkable`,items:Ot}));await H(u).toContain(`레이어 목록`)}},$={render:()=>(0,V.jsx)(xt,{}),play:async({canvasElement:e})=>{let t=G(e),n=t.getByRole(`treeitem`,{name:/건물 폴리곤/}),r=n.querySelector(`[data-slot="tree-item-leading"]`),i=n.querySelector(`[data-slot="tree-item-checkbox"]`);await H(r).not.toBeNull(),await H(i).not.toBeNull(),await H(!!(r&&i&&r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0);let a=t.getByRole(`button`,{name:`건물 폴리곤 순서 이동`});await H(n).toHaveAttribute(`aria-checked`,`false`),await W.click(a),await H(t.getByTestId(`leading-click-count`)).toHaveTextContent(`핸들 클릭: 1`),await H(n).toHaveAttribute(`aria-checked`,`false`),a.focus(),await W.keyboard(`{Enter}`),await W.keyboard(` `),await H(n).toHaveAttribute(`aria-checked`,`false`),await W.click(G(n).getByText(`건물 폴리곤`)),await H(n).toHaveAttribute(`aria-checked`,`true`),await H(t.getByTestId(`item-ref-tag`)).toHaveTextContent(`ref 연결: LI`),await H(t.getByRole(`button`,{name:`SimpleTree 리프 핸들`})).toBeInTheDocument()}},jt=[`Default`,`Selectable`,`Checkable`,`VariantComparison`,`Sizes`,`BulkExpandCollapse`,`SearchFilterAndHighlight`,`SimpleTreeExample`,`LeadingSlot`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Tt.parameters={...Tt.parameters,docs:{...Tt.parameters?.docs,source:{originalSource:`{
  render: () => <VariantComparisonDemo />,
}`,...Tt.parameters?.docs?.source}}},Et.parameters={...Et.parameters,docs:{...Et.parameters?.docs,source:{originalSource:`{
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
}`,...Et.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}},Dt.parameters={...Dt.parameters,docs:{...Dt.parameters?.docs,source:{originalSource:`{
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
}`,...Dt.parameters?.docs?.source}}},At.parameters={...At.parameters,docs:{...At.parameters?.docs,source:{originalSource:`{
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
}`,...At.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}Mt();export{Q as BulkExpandCollapse,Z as Checkable,Y as Default,$ as LeadingSlot,Dt as SearchFilterAndHighlight,X as Selectable,At as SimpleTreeExample,Et as Sizes,Tt as VariantComparison,jt as __namedExportsOrder,wt as default};