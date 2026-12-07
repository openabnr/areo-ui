import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-CAwqXhyQ.js";import{l as a,t as o}from"./utils-CXswP1E2.js";import{n as s,t as c}from"./dist-DxSsHBlF.js";import{n as l,t as u}from"./Button-CksHjWky.js";import{n as d,t as f}from"./createLucideIcon-DsNBE0wz.js";import{n as p,t as m}from"./chevron-right-CKS6CR6w.js";import{n as h,t as g}from"./layers-BWyjuRWg.js";import{n as _,t as ee}from"./Checkbox-BTuquWQ1.js";import{i as te,n as ne,r as re,t as v}from"./Collapsible-C6fx-YXE.js";import{t as ie}from"./server.browser-DNxBflmO.js";var y,b;function ae(){return(ae=e((()=>{d(),y={name:`folder`,size:24,node:[[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,key:`1kt360`}]]},y.node,b=f(y)})))()}var x,S;function oe(){return(oe=e((()=>{d(),x={name:`grip-vertical`,size:24,node:[[`circle`,{cx:`9`,cy:`12`,r:`1`,key:`1vctgf`}],[`circle`,{cx:`9`,cy:`5`,r:`1`,key:`hp0tcf`}],[`circle`,{cx:`9`,cy:`19`,r:`1`,key:`fkjjf6`}],[`circle`,{cx:`15`,cy:`12`,r:`1`,key:`1tmaij`}],[`circle`,{cx:`15`,cy:`5`,r:`1`,key:`19l28e`}],[`circle`,{cx:`15`,cy:`19`,r:`1`,key:`f4zoj3`}]]},x.node,S=f(x)})))()}function C(e){return e?Array.from(e.querySelectorAll(Ze)).filter(e=>!e.closest(`[hidden]`)):[]}function se(e){return C(e).at(0)?.dataset.itemId??null}function ce(){let e=null,t=null,n=null,r=new Set,i=new Set,a=()=>{if(e!==null&&r.has(e))return e;let t=n?.()??null;return t!==null&&r.has(t)?t:r.values().next().value??null},o=()=>{let e=a();if(e!==t){t=e;for(let e of i)e()}};return{subscribe:e=>(i.add(e),()=>{i.delete(e)}),getSnapshot:()=>t,setFirstItemResolver:e=>{n=e,o()},register:t=>(r.add(t),o(),()=>{r.delete(t),e===t&&(e=null),o()}),setActive:t=>{r.has(t)&&e!==t&&(e=t,o())}}}function le(){let e=(0,z.useContext)(st);if(!e)throw Error(`TreeItem must be used within a Tree component.`);return e}function ue(){return(0,z.useContext)(ct)}function de(e,t){return t?`mixed`:e}function fe(e,t=180){let n=e.trim().length===0,r=n?0:Math.max(0,t),[i,a]=(0,z.useState)(e);return(0,z.useEffect)(()=>{let t=globalThis.setTimeout(()=>{a(n?``:e)},r);return()=>{globalThis.clearTimeout(t)}},[e,n,r]),n?``:r<=0?e:i}function w(e,t,n){return n?n(e,t):{...e,children:t}}function pe(e,t,n,r,i){let a=n.getId(e),o=n.getLabel(e).toLowerCase().includes(t),s=n.getChildren(e),c=s?T(s,t,n,r,i):[];return!o&&c.length===0?null:(o&&r.add(a),c.length>0&&i.push(a),w(e,c,n.withChildren))}function T(e,t,n,r,i){let a=[];for(let o of e){let e=pe(o,t,n,r,i);e!==null&&a.push(e)}return a}function E(e,t,n){let r=t.trim().toLowerCase();if(!r)return{nodes:e,expandedIds:[],matchedIds:new Set};let i=new Set,a=[];return{nodes:T(e,r,n,i,a),expandedIds:a,matchedIds:i}}function D(e,t,n){let r=[],i=[...e];for(;i.length>0;){let e=i.pop();if(!e)continue;let a=n(e);if(a&&a.length>0){r.push(t(e));for(let e=a.length-1;e>=0;--e)i.push(a[e])}}return r}function O(e){return typeof e==`string`||typeof e==`number`?String(e):``}function me(e){return z.Children.toArray(e).length>0}function k(e){return(0,z.isValidElement)(e)&&e.type===z.Fragment}function A(e){return(0,z.isValidElement)(e)&&e.type===R}function j(e,t=[]){return z.Children.forEach(e,e=>{if(k(e)){j(e.props.children,t);return}A(e)&&me(e.props.children)&&(t.push(e.props.itemId),j(e.props.children,t))}),t}function M(e,t,n){let r=[];return z.Children.forEach(e,e=>{if(k(e)){r.push(...M(e.props.children,t,n));return}if(!A(e))return;let{itemId:i,disabled:a=!1,children:o}=e.props;r.push(i),n.push(i);let s=M(o,t,n);t.set(i,{id:i,disabled:a,childIds:s})}),r}function he(e){let t=new Map,n=[];return M(e,t,n),{nodes:t,allIds:n}}function N(e,t,n=[]){let r=t.nodes.get(e);if(!r||r.disabled)return n;if(r.childIds.length===0)return n.push(r.id),n;for(let e of r.childIds)N(e,t,n);return n}function P(e){let t=[];for(let n of e.allIds){let r=e.nodes.get(n);r&&!r.disabled&&r.childIds.length===0&&t.push(n)}return t}function ge(e,t){let n=new Set;for(let r of e){let e=t.nodes.get(r);if(!e||e.childIds.length===0){n.add(r);continue}for(let e of N(r,t))n.add(e)}return n}function _e(e,t,n,r){let i=r.get(e);if(i!==void 0)return i;let a=t.nodes.get(e);if(!a||a.childIds.length===0){let t=n.has(e)?`checked`:`unchecked`;return r.set(e,t),t}let o=0,s=!1;for(let e of a.childIds){let i=_e(e,t,n,r);i===`checked`?o+=1:i===`indeterminate`&&(s=!0)}let c=`unchecked`;return o===a.childIds.length?c=`checked`:(o>0||s)&&(c=`indeterminate`),r.set(e,c),c}function ve(e,t){let n=ge(e,t),r=new Map,i=[],a=[],o=[];for(let e of t.allIds){let s=_e(e,t,n,r),c=t.nodes.get(e);s===`checked`?(i.push(e),c?.childIds.length===0&&a.push(e)):s===`indeterminate`&&o.push(e)}return{checkedIds:i,leafCheckedIds:a,indeterminateIds:o,checkedSet:new Set(i),indeterminateSet:new Set(o)}}function ye(e,t,n){let r=N(e,n);if(r.length===0)return[...t.leafCheckedIds];let i=new Set(t.leafCheckedIds),a=r.every(e=>i.has(e));for(let e of r)a?i.delete(e):i.add(e);return Array.from(i)}function F(e,t){let n=[];for(let r of e)N(r,t,n);return n}function be({checkedIds:e,defaultCheckedIds:t,onCheckedIdsChange:n,hierarchy:r}){let[i,a]=(0,z.useState)(t),o=e!==void 0,s=o?e:i,c=(0,z.useMemo)(()=>ve(s,r),[s,r]),l=(0,z.useCallback)(e=>{let t=ve(e,r),i=[...t.checkedIds];o||a(i),n?.(i,{checkedIds:t.checkedIds,leafCheckedIds:t.leafCheckedIds,indeterminateIds:t.indeterminateIds})},[r,o,n]);return{checkState:c,toggleCheck:(0,z.useCallback)(e=>{let t=ye(e,c,r);l(t)},[c,r,l]),checkAll:(0,z.useCallback)(()=>{let e=new Set(c.leafCheckedIds);for(let t of P(r))e.add(t);l(Array.from(e))},[c.leafCheckedIds,r,l]),uncheckAll:(0,z.useCallback)(()=>{let e=new Set(c.leafCheckedIds);for(let t of P(r))e.delete(t);l(Array.from(e))},[c.leafCheckedIds,r,l]),checkIds:(0,z.useCallback)(e=>{let t=new Set(c.leafCheckedIds);for(let n of F(e,r))t.add(n);l(Array.from(t))},[c.leafCheckedIds,r,l]),uncheckIds:(0,z.useCallback)(e=>{let t=new Set(c.leafCheckedIds);for(let n of F(e,r))t.delete(n);l(Array.from(t))},[c.leafCheckedIds,r,l])}}function xe(e,t,n){let{itemId:r,label:i,children:a}=e.props,o=O(i).toLowerCase().includes(t),s=Se(a,t,n);return!o&&s.nodes.length===0?null:(s.nodes.length>0&&n.push(r),(0,z.cloneElement)(e,{children:s.nodes.length>0?s.nodes:void 0}))}function Se(e,t,n=[]){let r=[];return z.Children.forEach(e,e=>{if(e!=null&&typeof e!=`boolean`){if(k(e)){let i=Se(e.props.children,t,n);r.push(...i.nodes);return}if(A(e)){let i=xe(e,t,n);i!==null&&r.push(i);return}r.push(e)}}),{nodes:r,expandedIds:n}}function I(e,t){let n=C(e.closest(Ye)),r=n.indexOf(e);if(r===-1)return;let i=r+t;i<0||i>=n.length||n.at(i)?.focus()}function Ce(e,t){let n=C(e.closest(Ye));(t===`first`?n.at(0):n.at(-1))?.focus()}function we(e){C(e.querySelector(et)).at(0)?.focus()}function Te(e){(e.parentElement?.closest(Xe))?.focus()}function Ee(e){e.closest(Xe)?.focus({preventScroll:!0})}function De(e,t){if(t.isExpandable&&!t.isExpanded){t.onToggleExpand();return}t.hasChildren&&t.isExpanded&&we(e)}function Oe(e,t){if(t.isExpandable&&t.isExpanded){t.onToggleExpand();return}Te(e)}function ke(e,t,n){switch(e){case`ArrowDown`:return I(t,1),!0;case`ArrowUp`:return I(t,-1),!0;case`Home`:return Ce(t,`first`),!0;case`End`:return Ce(t,`last`),!0;case`ArrowRight`:return De(t,n),!0;case`ArrowLeft`:return Oe(t,n),!0;case`Enter`:case` `:return n.onActivate(),!0;default:return!1}}function Ae(e,t){ke(e.key,e.currentTarget,t)&&(e.preventDefault(),e.stopPropagation())}function je(e){return e instanceof Element&&!!e.closest($e)}function Me(e){return e instanceof Element&&!!e.closest(Qe)}function Ne(e){return Me(e.target)||je(e.target)?!0:e.target instanceof Element&&e.target.closest(Xe)!==e.currentTarget}function Pe(e,t,n){let r=new Set(e);return n?r.add(t):r.delete(t),Array.from(r)}function Fe(e,t){let n=new Set(e);for(let e of t)n.add(e);return Array.from(n)}function Ie(e,t){let n=new Set(e);for(let e of t)n.delete(e);return Array.from(n)}function Le(e){return e.expandedIds===void 0?e.isSearchFiltering?e.searchExpandedOverride?.query===e.effectiveSearchQuery?e.searchExpandedOverride.ids:e.searchMatchedExpandedIds??e.internalExpanded:e.internalExpanded:e.expandedIds}function Re({expandedIds:e,defaultExpandedIds:t,onExpandedIdsChange:n,expandableIds:r,isSearchFiltering:i,effectiveSearchQuery:a,searchMatchedExpandedIds:o,renderedChildren:s}){let[c,l]=(0,z.useState)(t),[u,d]=(0,z.useState)(null),f=(0,z.useRef)(new Set),p=Le({isSearchFiltering:i,expandedIds:e,internalExpanded:c,searchExpandedOverride:u,effectiveSearchQuery:a,searchMatchedExpandedIds:o}),m=(0,z.useMemo)(()=>new Set(p),[p]),h=(0,z.useCallback)(t=>{e===void 0&&(i?d({query:a,ids:t}):l(t)),n?.(t)},[e,i,a,n]),g=(0,z.useCallback)(e=>(f.current.add(e),()=>{f.current.delete(e)}),[]),_=(0,z.useCallback)((e,t)=>{h(Pe(m,e,t))},[m,h]);return{expandedSet:m,setExpanded:_,toggleExpand:(0,z.useCallback)(e=>{_(e,!m.has(e))},[m,_]),registerExpandableId:g,expandAll:(0,z.useCallback)(()=>{let e=Array.from(new Set([...r??[],...j(s),...f.current]));h(e)},[r,s,h]),collapseAll:(0,z.useCallback)(()=>{h([])},[h]),expandIds:(0,z.useCallback)(e=>{h(Fe(m,e))},[m,h]),collapseIds:(0,z.useCallback)(e=>{h(Ie(m,e))},[m,h])}}function ze(e){e.disabled||(e.variant===`checkable`?e.toggleCheck(e.itemId):e.variant===`selectable`?e.selectItem(e.itemId):e.isExpandable&&e.toggleExpand(e.itemId),e.onItemClick?.(e.itemId))}function Be({text:e,query:t=``}){let n=t.trim();if(!n)return e;let r=e.toLowerCase(),i=n.toLowerCase(),a=[],o=0;for(;o<e.length;){let t=r.indexOf(i,o);if(t===-1){a.push(e.slice(o));break}t>o&&a.push(e.slice(o,t));let s=e.slice(t,t+n.length);a.push((0,B.jsx)(`mark`,{"data-slot":`tree-highlight`,className:`${it} bg-alert-warning-bg font-medium text-alert-warning-fg`,children:s},`${t}-${s}`)),o=t+n.length}return a}function Ve(e,t){return t.trim()&&(typeof e==`string`||typeof e==`number`)?(0,B.jsx)(Be,{text:String(e),query:t}):e}function He({level:e,indentSize:t,selected:n}){if(e<=0)return null;let r=[];for(let t=0;t<e;t+=1)r.push(t);return r.map(e=>(0,B.jsx)(`span`,{"aria-hidden":`true`,"data-slot":`tree-indent-guide`,style:{left:`${e*t+nt}px`},className:o(`pointer-events-none absolute top-0 bottom-0 border-l`,n?`border-white/30`:`border-secondary-border`)},e))}function Ue({expandable:e,isExpanded:t,selected:n,disabled:r}){return e?(0,B.jsx)(re,{tabIndex:-1,disabled:r,"aria-label":t?`Collapse`:`Expand`,onClick:e=>{e.stopPropagation(),Ee(e.currentTarget)},render:(0,B.jsx)(u,{type:`button`,variant:`ghost`,size:`sm`,iconOnly:!0,className:o(`h-4 min-h-4 w-4 pt-0 pr-0 pb-0 pl-0 text-inherit focus-visible:outline-none`,n?`hover:bg-white/15 active:bg-white/20`:`hover:bg-primary/15 active:bg-primary/20`)}),children:(0,B.jsx)(m,{"aria-hidden":`true`,strokeWidth:2,className:o(`h-3 w-3 shrink-0 transition-transform duration-150 motion-reduce:transition-none`,n?`text-white`:`text-secondary-border-active`,t&&`rotate-90`)})}):(0,B.jsx)(`span`,{className:`h-4 w-4 shrink-0`,"aria-hidden":`true`})}function L({ref:e,size:t=`md`,variant:n=`default`,selectedId:r,defaultSelectedId:i=null,onSelectedIdChange:a,checkedIds:s,defaultCheckedIds:c=[],onCheckedIdsChange:l,expandedIds:u,defaultExpandedIds:d=[],onExpandedIdsChange:f,onItemClick:p,expandableIds:m,searchQuery:h=``,searchDebounceMs:g=180,filterOnSearch:_=!0,emptyMessage:ee=Je,indentSize:te=16,showIndentGuides:ne=!0,className:re,children:v,...ie}){let y=n===`selectable`,[b,ae]=(0,z.useState)(i),x=(0,z.useRef)(null),[S]=(0,z.useState)(ce),oe=(0,z.useMemo)(()=>he(v),[v]),C=fe(h,g),le=C.trim().toLowerCase(),ue=le.length>0&&_,de=(0,z.useMemo)(()=>ue?Se(v,le):null,[v,ue,le]),w=de?de.nodes:v,pe=me(w),T=(0,z.useMemo)(()=>new Set(m??[]),[m]),{expandedSet:E,setExpanded:D,toggleExpand:O,registerExpandableId:k,expandAll:A,collapseAll:j,expandIds:M,collapseIds:N}=Re({expandedIds:u,defaultExpandedIds:d,onExpandedIdsChange:f,expandableIds:m,isSearchFiltering:ue,effectiveSearchQuery:C,searchMatchedExpandedIds:de?.expandedIds,renderedChildren:w}),{checkState:P,toggleCheck:ge,checkAll:_e,uncheckAll:ve,checkIds:ye,uncheckIds:F}=be({checkedIds:s,defaultCheckedIds:c,onCheckedIdsChange:l,hierarchy:oe});(0,z.useImperativeHandle)(e,()=>({expandAll:A,collapseAll:j,expandIds:M,collapseIds:N,checkAll:_e,uncheckAll:ve,checkIds:ye,uncheckIds:F}),[A,j,M,N,_e,ve,ye,F]),(0,z.useEffect)(()=>{S.setFirstItemResolver(()=>se(x.current))},[S,pe,w]);let xe=r!==void 0,I=xe?r:b,Ce=(0,z.useCallback)(e=>{y&&I!==e&&(xe||ae(e),a?.(e))},[y,I,xe,a]),we=(0,z.useMemo)(()=>({size:t,variant:n,selectedId:I,checkedSet:P.checkedSet,indeterminateSet:P.indeterminateSet,expandedSet:E,expandableIdSet:T,searchQuery:C,indentSize:te,showIndentGuides:ne,focusStore:S,onItemClick:p,selectItem:Ce,toggleCheck:ge,toggleExpand:O,setExpanded:D,registerExpandableId:k}),[t,n,I,P.checkedSet,P.indeterminateSet,E,T,C,te,ne,S,p,Ce,ge,O,D,k]);return!pe&&ee?(0,B.jsx)(`div`,{"data-slot":`tree-empty`,className:`pt-4 pb-4 text-center font-sans text-xs text-text-disabled select-none`,children:ee}):(0,B.jsx)(st,{value:we,children:(0,B.jsx)(`ul`,{ref:x,role:`tree`,"data-slot":`tree`,"data-size":t,"data-variant":n,className:o(rt,`font-sans text-secondary-foreground select-none`,re),...ie,children:w})})}function We({labelId:e,level:t,indentSize:n,size:r,checkable:i,checked:a,indeterminate:s,selected:c,disabled:l,showIndentGuides:u,expandable:d,isExpanded:f,leading:p,icon:m,renderedLabel:h,actions:g,onCheckToggle:_}){return(0,B.jsxs)(`div`,{"data-slot":`tree-item-row`,"data-disabled":l||void 0,style:{paddingLeft:`${t*n+tt}px`},className:lt({size:r,selected:c,disabled:l}),children:[u?(0,B.jsx)(He,{level:t,indentSize:n,selected:c}):null,(0,B.jsx)(Ue,{expandable:d,isExpanded:f,selected:c,disabled:l}),p?(0,B.jsx)(`span`,{"data-slot":`tree-item-leading`,className:`flex shrink-0 items-center justify-center`,children:p}):null,i?(0,B.jsx)(`span`,{"data-slot":`tree-item-checkbox`,className:`flex shrink-0 items-center justify-center`,children:(0,B.jsx)(ee,{size:r,checked:a,indeterminate:s,disabled:l,tabIndex:-1,"aria-labelledby":e,onClick:e=>{e.stopPropagation(),Ee(e.currentTarget)},onCheckedChange:_})}):null,(0,B.jsxs)(`span`,{"data-slot":`tree-item-label`,className:o(`flex min-w-0 flex-1 items-center gap-x-1.5 gap-y-1.5 pt-0.5 pb-0.5 text-left`,l?`cursor-not-allowed`:`cursor-pointer`),children:[m?(0,B.jsx)(`span`,{className:`flex h-4 min-w-4 shrink-0 items-center justify-center`,children:m}):null,(0,B.jsx)(`span`,{id:e,className:`min-w-0 flex-1 truncate`,children:h})]}),g?(0,B.jsx)(`div`,{"data-slot":`tree-item-actions`,className:`ml-auto flex shrink-0 items-center gap-x-1 gap-y-1`,children:g}):null]})}function Ge(e,t,n,r,i){(0,z.useEffect)(()=>{if(!t)return r.register(e)},[t,r,e]),(0,z.useEffect)(()=>{if(n)return i(e)},[n,e,i])}function R({itemId:e,label:t,leading:n,icon:r,selected:i,disabled:a=!1,actions:s,className:c,children:l,onClick:u,onFocus:d,onKeyDown:f,...p}){let m=(0,z.useId)(),{size:h,variant:g,selectedId:_,checkedSet:ee,indeterminateSet:te,expandedSet:re,expandableIdSet:ie,searchQuery:y,indentSize:b,showIndentGuides:ae,focusStore:x,onItemClick:S,selectItem:oe,toggleCheck:C,toggleExpand:se,setExpanded:ce,registerExpandableId:fe}=le(),{level:w}=ue(),pe=g===`selectable`,T=g===`checkable`,E=me(l),D=E||ie.has(e),O=D&&re.has(e),k=pe&&!a&&(i??_===e),A=T&&ee.has(e),j=T&&te.has(e),M=(0,z.useSyncExternalStore)(x.subscribe,()=>x.getSnapshot()===e,ot);Ge(e,a,D,x,fe);let he=(0,z.useMemo)(()=>({level:w+1}),[w]),N=(0,z.useMemo)(()=>Ve(t,y),[t,y]),P=()=>{ze({itemId:e,disabled:a,variant:g,isExpandable:D,selectItem:oe,toggleCheck:C,toggleExpand:se,onItemClick:S})},ge=()=>{a||C(e)},_e=e=>{a||Ne(e)||(e.currentTarget.focus({preventScroll:!0}),P(),u?.(e))},ve=t=>{d?.(t),!a&&t.target===t.currentTarget&&x.setActive(e)},ye=t=>{f?.(t),!(a||t.defaultPrevented||Me(t.target))&&Ae(t,{isExpandable:D,isExpanded:O,hasChildren:E,onToggleExpand:()=>se(e),onActivate:P})},F=(0,B.jsx)(We,{labelId:m,level:w,indentSize:b,size:h,checkable:T,checked:A,indeterminate:j,selected:k,disabled:a,showIndentGuides:ae,expandable:D,isExpanded:O,leading:n,icon:r,renderedLabel:N,actions:s,onCheckToggle:ge});return(0,B.jsx)(`li`,{role:`treeitem`,"aria-labelledby":m,"data-slot":`tree-item`,"data-item-id":e,tabIndex:!a&&M?0:-1,"aria-selected":pe?k:!1,"aria-checked":T?de(A,j):void 0,"aria-expanded":D?O:void 0,"aria-disabled":a||void 0,"data-selected":k||void 0,"data-checked":A||void 0,"data-indeterminate":j||void 0,"data-expanded":O||void 0,"data-disabled":a||void 0,onClick:_e,onFocus:ve,onKeyDown:ye,className:o(at,c),...p,children:D?(0,B.jsxs)(v,{open:O,disabled:a,onOpenChange:t=>ce(e,t),children:[F,E?(0,B.jsx)(ne,{keepMounted:!1,children:(0,B.jsx)(ct,{value:he,children:(0,B.jsx)(`ul`,{"data-slot":`tree-item-children`,className:rt,children:l})})}):null]}):F})}function Ke(e){return e.map(e=>(0,B.jsx)(R,{itemId:e.id,label:e.label,icon:e.icon,leading:e.leading,disabled:e.disabled,selected:e.selected,actions:e.actions,children:e.children?Ke(e.children):void 0},e.id))}function qe({items:e,expandableIds:t,emptyMessage:n=Je,...r}){let i=(0,z.useMemo)(()=>Ke(e),[e]);return(0,B.jsx)(L,{expandableIds:t,emptyMessage:n,...r,children:i})}var z,B,Je,Ye,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt;function ut(){return(ut=e((()=>{z=r(),s(),p(),a(),l(),_(),te(),B=i(),Je=`항목이 없습니다.`,Ye=`[role="tree"]`,Xe=`[role="treeitem"]`,Ze=`${Xe}:not([aria-disabled="true"])`,Qe=`[data-slot="tree-item-actions"], [data-slot="tree-item-leading"]`,$e=`[data-slot="tree-item-checkbox"]`,et=`[data-slot="tree-item-children"]`,tt=6,nt=14,rt=`mt-0 mr-0 mb-0 ml-0 list-none pt-0 pr-0 pb-0 pl-0`,it=`rounded-tl-none rounded-tr-none rounded-br-none rounded-bl-none`,at=[`outline-none`,`[&:focus-visible>[data-slot=tree-item-row]]:outline-1 [&:focus-visible>[data-slot=tree-item-row]]:-outline-offset-1 [&:focus-visible>[data-slot=tree-item-row]]:outline-primary`,`[&:focus-visible>*>[data-slot=tree-item-row]]:outline-1 [&:focus-visible>*>[data-slot=tree-item-row]]:-outline-offset-1 [&:focus-visible>*>[data-slot=tree-item-row]]:outline-primary`,`[&:focus-visible[data-selected=true]>[data-slot=tree-item-row]]:-outline-offset-2 [&:focus-visible[data-selected=true]>[data-slot=tree-item-row]]:outline-white`,`[&:focus-visible[data-selected=true]>*>[data-slot=tree-item-row]]:-outline-offset-2 [&:focus-visible[data-selected=true]>*>[data-slot=tree-item-row]]:outline-white`],ot=()=>!1,st=(0,z.createContext)(null),ct=(0,z.createContext)({level:0}),lt=c(`relative flex items-center gap-x-1 gap-y-1 ${it} pr-2 transition-colors`,{variants:{size:{sm:`min-h-5.25 text-xs leading-3.75`,md:`min-h-6.75 text-xs leading-4.25`,lg:`min-h-8 text-compact leading-4.5`},selected:{true:``,false:``},disabled:{true:`pointer-events-none text-text-disabled`,false:``}},compoundVariants:[{disabled:!1,selected:!1,className:`text-secondary-foreground hover:bg-primary/10`},{disabled:!1,selected:!0,className:`bg-primary font-medium text-white`}],defaultVariants:{size:`md`,selected:!1,disabled:!1}})})))()}function dt(e,t,n){if(!e)return;let r=n?`text-white`:void 0;return t?(0,U.jsx)(b,{className:`size-3.5 ${r??`text-primary`}`}):(0,U.jsx)(g,{className:`size-3.5 ${r??`text-muted-foreground`}`})}function ft(e,t,n){if(e&&t)return(0,U.jsx)(`span`,{className:`rounded-none px-1.5 py-px text-2xs ${n?`bg-white/20 text-white`:`bg-secondary text-muted-foreground`}`,children:t})}function V(e,t={}){let{selectedId:n=null,showIcons:r=!1,showBadges:i=!1}=t,a=!!(e.children&&e.children.length>0),o=n===e.id&&!e.disabled;return(0,U.jsx)(R,{itemId:e.id,label:e.label,disabled:e.disabled,icon:dt(r,a,o),actions:ft(i,e.badge,o),children:e.children?.map(e=>V(e,t))},e.id)}function pt(){let[e,t]=(0,H.useState)(`vector-layers`);return(0,U.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(L,{variant:`selectable`,selectedId:e,onSelectedIdChange:e=>t(e),defaultExpandedIds:[`gis-workspace`,`vector-layers`,`raster-layers`],showIndentGuides:!0,children:J.map(t=>V(t,{selectedId:e,showIcons:!0,showBadges:!0}))})}),(0,U.jsxs)(`div`,{className:`flex items-center justify-between py-1.5 ${X}`,children:[(0,U.jsxs)(`span`,{children:[`선택된 노드: `,e??`없음`]}),e?(0,U.jsx)(`button`,{type:`button`,onClick:()=>t(null),className:`cursor-pointer border-0 bg-transparent p-0 text-2xs font-medium text-primary hover:underline`,children:`선택 해제`}):null]})]})}function mt(){let e=(0,H.useRef)(null),[t,n]=(0,H.useState)([`road-network`]),[r,i]=(0,H.useState)({checkedIds:[`road-network`],leafCheckedIds:[`road-network`],indeterminateIds:[`gis-workspace`,`vector-layers`]});return(0,U.jsxs)(`div`,{className:`flex w-96 flex-col gap-2`,children:[(0,U.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,U.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.checkAll(),children:`전체 선택`}),(0,U.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.uncheckAll(),children:`전체 해제`}),(0,U.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.checkIds([`styles-group`]),children:`스타일 체크`}),(0,U.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.uncheckIds([`styles-group`]),children:`스타일 해제`})]}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(L,{ref:e,variant:`checkable`,checkedIds:t,onCheckedIdsChange:(e,t)=>{n(e),i(t)},defaultExpandedIds:[`gis-workspace`,`vector-layers`,`raster-layers`],showIndentGuides:!0,children:J.map(e=>V(e,{showIcons:!0,showBadges:!0}))})}),(0,U.jsxs)(`div`,{className:`flex flex-col gap-0.5 ${X}`,children:[(0,U.jsxs)(`span`,{"data-testid":`checked-all`,children:[`체크됨(`,r.checkedIds.length,`):`,` `,r.checkedIds.join(`, `)||`없음`]}),(0,U.jsxs)(`span`,{"data-testid":`checked-leaves`,children:[`리프(`,r.leafCheckedIds.length,`):`,` `,r.leafCheckedIds.join(`, `)||`없음`]}),(0,U.jsxs)(`span`,{"data-testid":`checked-indeterminate`,children:[`부분 체크(`,r.indeterminateIds.length,`):`,` `,r.indeterminateIds.join(`, `)||`없음`]})]})]})}function ht(){let[e,t]=(0,H.useState)(null),[n,r]=(0,H.useState)(`vector-layers`),[i,a]=(0,H.useState)([`road-network`]);return(0,U.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,U.jsxs)(`div`,{className:`flex w-76 flex-col gap-1.5`,children:[(0,U.jsx)(`div`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`variant="default"`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(L,{variant:`default`,showIndentGuides:!1,defaultExpandedIds:[`gis-workspace`,`vector-layers`],onItemClick:e=>t(e),children:J.map(e=>V(e,{showIcons:!0,showBadges:!0}))})}),(0,U.jsxs)(`div`,{className:X,children:[`마지막 클릭 ID: `,e??`없음`]})]}),(0,U.jsxs)(`div`,{className:`flex w-76 flex-col gap-1.5`,children:[(0,U.jsx)(`div`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`variant="selectable"`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(L,{variant:`selectable`,selectedId:n,onSelectedIdChange:e=>r(e),defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:J.map(e=>V(e,{selectedId:n,showIcons:!0,showBadges:!0}))})}),(0,U.jsxs)(`div`,{className:X,children:[`선택된 ID: `,n??`없음`]})]}),(0,U.jsxs)(`div`,{className:`flex w-76 flex-col gap-1.5`,children:[(0,U.jsx)(`div`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`variant="checkable"`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(L,{variant:`checkable`,defaultCheckedIds:[`road-network`],onCheckedIdsChange:(e,t)=>a(t.leafCheckedIds),defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:J.map(e=>V(e,{showIcons:!0,showBadges:!0}))})}),(0,U.jsxs)(`div`,{className:X,children:[`체크된 리프: `,i.join(`, `)||`없음`]})]})]})}function gt(){let e=(0,H.useRef)(null),t=(0,H.useRef)(null),n=(0,H.useMemo)(()=>D(J,e=>e.id,e=>e.children),[]);return(0,U.jsxs)(`div`,{className:`flex flex-wrap items-start gap-4`,children:[(0,U.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,U.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,U.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.expandAll(),children:`모두 펼치기`}),(0,U.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.collapseAll(),children:`모두 접기`}),(0,U.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.expandIds([`styles-group`]),children:`스타일 펼치기`}),(0,U.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.collapseIds([`styles-group`]),children:`스타일 접기`})]}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(L,{ref:e,expandableIds:n,showIndentGuides:!0,children:J.map(e=>V(e,{showIcons:!0}))})})]}),(0,U.jsxs)(`div`,{className:`flex w-72 flex-col gap-2`,children:[(0,U.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>t.current?.expandAll(),children:`자동 등록 전체 펼치기`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsxs)(L,{ref:t,expandableIds:[`lazy-folder`],children:[(0,U.jsx)(R,{itemId:`auto-parent`,label:`자동 등록 부모`,children:(0,U.jsx)(R,{itemId:`auto-sub`,label:`중첩 부모`,children:(0,U.jsx)(R,{itemId:`auto-child`,label:`자동 등록 자식`})})}),(0,U.jsx)(R,{itemId:`lazy-folder`,label:`지연 로딩 폴더`})]})})]})]})}function _t(){let[e,t]=(0,H.useState)(`도로`),[n,r]=(0,H.useState)(!0),[i,a]=(0,H.useState)(`road-network`);return(0,U.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,U.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,U.jsx)(`input`,{type:`search`,value:e,onChange:e=>t(e.target.value),placeholder:`노드 검색...`,"aria-label":`노드 검색`,className:`h-6.75 flex-1 rounded-none border border-secondary-border bg-white px-2 text-compact text-secondary-foreground outline-none focus:border-primary`}),(0,U.jsx)(u,{type:`button`,size:`sm`,variant:`outline-secondary`,onClick:()=>r(e=>!e),children:`필터 토글`})]}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsxs)(L,{variant:`selectable`,selectedId:i,onSelectedIdChange:e=>a(e),searchQuery:e,searchDebounceMs:0,filterOnSearch:n,defaultExpandedIds:[`gis-workspace`],emptyMessage:`일치하는 항목이 없습니다.`,showIndentGuides:!0,children:[(0,U.jsx)(H.Fragment,{children:J.map(e=>V(e,{selectedId:i,showIcons:!0,showBadges:!0}))}),(0,U.jsxs)(R,{itemId:`jsx-node`,label:(0,U.jsx)(`span`,{children:`JSX 커스텀 노드`}),children:[!1,null]})]})})]})}function vt(){let[e,t]=(0,H.useState)(``);return(0,U.jsxs)(`div`,{className:`flex flex-wrap items-start gap-4`,children:[(0,U.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,U.jsx)(`input`,{type:`search`,value:e,onChange:e=>t(e.target.value),placeholder:`SimpleTree 검색...`,"aria-label":`SimpleTree 검색`,className:`h-6.75 rounded-none border border-secondary-border bg-white px-2 text-compact text-secondary-foreground outline-none focus:border-primary`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(qe,{variant:`selectable`,items:Ot,searchQuery:e,defaultSelectedId:`road`,defaultExpandedIds:[`layers`]})})]}),(0,U.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,U.jsx)(`span`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`SimpleTree (variant="checkable")`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(qe,{variant:`checkable`,items:Ot,defaultCheckedIds:[`road`],defaultExpandedIds:[`layers`]})})]})]})}function yt(){let[e,t]=(0,H.useState)([`road-network`]),[n,r]=(0,H.useState)(0),[i,a]=(0,H.useState)(null),o=(0,H.useCallback)(e=>{let t=e?.tagName??null;a(e=>e===t?e:t)},[]),s=(0,H.useMemo)(()=>[{id:`simple-group`,label:`SimpleTree 그룹`,leading:(0,U.jsx)(`button`,{type:`button`,"aria-label":`SimpleTree 그룹 핸들`,className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,U.jsx)(S,{className:`size-3.5`})}),icon:(0,U.jsx)(b,{className:`size-3.5 text-primary`}),children:[{id:`simple-leaf`,label:`SimpleTree 리프`,leading:(0,U.jsx)(`button`,{type:`button`,"aria-label":`SimpleTree 리프 핸들`,className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,U.jsx)(S,{className:`size-3.5`})}),icon:(0,U.jsx)(g,{className:`size-3.5 text-muted-foreground`})}]}],[]);return(0,U.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,U.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(L,{variant:`checkable`,checkedIds:e,onCheckedIdsChange:e=>t(e),defaultExpandedIds:[`vector-group`],showIndentGuides:!0,children:(0,U.jsxs)(R,{itemId:`vector-group`,label:`벡터 레이어`,leading:(0,U.jsx)(`button`,{type:`button`,"aria-label":`벡터 레이어 순서 이동`,onClick:()=>r(e=>e+1),className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,U.jsx)(S,{className:`size-3.5`})}),icon:(0,U.jsx)(b,{className:`size-3.5 text-primary`}),children:[(0,U.jsx)(R,{itemId:`road-network`,label:`도로 중심선`,leading:(0,U.jsx)(`button`,{type:`button`,"aria-label":`도로 중심선 순서 이동`,onClick:()=>r(e=>e+1),className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,U.jsx)(S,{className:`size-3.5`})}),icon:(0,U.jsx)(g,{className:`size-3.5 text-muted-foreground`})}),(0,U.jsx)(R,{ref:o,itemId:`building-layer`,label:`건물 폴리곤`,leading:(0,U.jsx)(`button`,{type:`button`,"aria-label":`건물 폴리곤 순서 이동`,onClick:()=>r(e=>e+1),className:`inline-flex size-4 cursor-grab items-center justify-center text-muted-foreground hover:text-secondary-foreground`,children:(0,U.jsx)(S,{className:`size-3.5`})}),icon:(0,U.jsx)(g,{className:`size-3.5 text-muted-foreground`})})]})})}),(0,U.jsxs)(`div`,{className:X,children:[(0,U.jsxs)(`span`,{"data-testid":`leading-click-count`,children:[`핸들 클릭: `,n]}),` · `,(0,U.jsxs)(`span`,{"data-testid":`item-ref-tag`,children:[`ref 연결: `,i??`없음`]})]})]}),(0,U.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,U.jsx)(`span`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`SimpleTree + leading 슬롯`}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(qe,{variant:`checkable`,items:s,defaultExpandedIds:[`simple-group`]})})]})]})}var H,bt,U,W,G,K,q,J,xt,Y,X,St,Z,Ct,wt,Tt,Et,Q,Dt,Ot,kt,At,$,jt;function Mt(){return(Mt=e((()=>{n(),H=r(),bt=ie(),ae(),oe(),h(),l(),ut(),U=i(),t(),{expect:W,fn:G,userEvent:K,within:q}=__STORYBOOK_MODULE_TEST__,J=[{id:`gis-workspace`,label:`GIS 프로젝트 작업공간`,children:[{id:`vector-layers`,label:`벡터 레이어 (EPSG:5179)`,children:[{id:`road-network`,label:`도로 중심선 네트워크`,badge:`Line`},{id:`building-footprint`,label:`건물 폴리곤 레이어`,badge:`Polygon`},{id:`poi-stations`,label:`관측소 위치 포인트`,badge:`Point`}]},{id:`raster-layers`,label:`래스터 및 배경지도`,children:[{id:`aerial-2026`,label:`항공정사영상_2026`},{id:`dem-elevation`,label:`수치표고모델 (DEM)`,disabled:!0}]}]},{id:`styles-group`,label:`심볼 및 스타일 프리셋`,children:[{id:`graduated-rainfall`,label:`강수량 단계구분 스타일`},{id:`categorized-road`,label:`도로 등급별 분류 스타일`}]}],xt=[{size:`sm`,title:`Small (sm)`},{size:`md`,title:`Medium (md - default)`},{size:`lg`,title:`Large (lg)`}],Y=`rounded-none border border-secondary-border bg-white p-1.5`,X=`rounded-none border border-secondary-border bg-surface-muted px-2 py-1 text-2xs text-muted-foreground`,St={title:`Components/Tree`,component:L,tags:[`autodocs`],parameters:{layout:`padded`},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]},variant:{control:`inline-radio`,options:[`default`,`selectable`,`checkable`]},searchDebounceMs:{control:{type:`number`,min:0,max:1e3,step:50}},filterOnSearch:{control:`boolean`},indentSize:{control:{type:`number`,min:8,max:32,step:2}},showIndentGuides:{control:`boolean`}},args:{size:`md`,variant:`default`,searchDebounceMs:180,filterOnSearch:!0,indentSize:16,showIndentGuides:!0,onSelectedIdChange:G(),onCheckedIdsChange:G(),onExpandedIdsChange:G(),onItemClick:G()}},Z={args:{variant:`default`,defaultExpandedIds:[`gis-workspace`,`vector-layers`]},render:e=>(0,U.jsx)(`div`,{className:`w-80 ${Y}`,children:(0,U.jsx)(L,{...e,children:J.map(e=>V(e,{showIcons:!0}))})}),play:async({canvasElement:e,args:t})=>{let n=q(e);n.getByRole(`treeitem`,{name:/GIS 프로젝트 작업공간/}).focus(),await K.keyboard(`{Escape}`),await K.keyboard(`{ArrowLeft}`),await K.keyboard(`{ArrowDown}`),await K.keyboard(`{ArrowUp}`),await K.keyboard(`{End}`),await K.keyboard(`{ArrowRight}`),await K.keyboard(`{ArrowRight}`),await K.keyboard(`{ArrowRight}`),await K.keyboard(`{ArrowLeft}`),await K.keyboard(`{ArrowLeft}`),await K.keyboard(`{Home}`),await K.keyboard(`{Enter}`),await K.keyboard(` `),await W(t.onItemClick).toHaveBeenCalled();let r=n.getAllByRole(`button`,{name:/Expand|Collapse/});await K.click(r[0])}},Ct={render:()=>(0,U.jsx)(pt,{}),play:async({canvasElement:e})=>{let t=q(e),n=t.getByRole(`treeitem`,{name:/벡터 레이어/});await W(n).toHaveAttribute(`aria-selected`,`true`);let r=q(n).getByRole(`button`,{name:`Collapse`});await K.click(r),await K.click(q(n).getByRole(`button`,{name:`Expand`}));let i=await t.findByRole(`treeitem`,{name:/건물 폴리곤 레이어/});await K.click(q(i).getByText(/건물 폴리곤 레이어/)),await W(i).toHaveAttribute(`aria-selected`,`true`)}},wt={render:()=>(0,U.jsx)(mt,{}),play:async({canvasElement:e})=>{let t=q(e),n=t.getByRole(`treeitem`,{name:/GIS 프로젝트 작업공간/}),r=t.getByRole(`treeitem`,{name:/벡터 레이어/}),i=t.getByRole(`treeitem`,{name:/도로 중심선 네트워크/}),a=t.getByRole(`treeitem`,{name:/래스터 및 배경지도/}),o=t.getByRole(`treeitem`,{name:/항공정사영상_2026/});await W(i).toHaveAttribute(`aria-checked`,`true`),await W(r).toHaveAttribute(`aria-checked`,`mixed`),await W(n).toHaveAttribute(`aria-checked`,`mixed`);let s=t.getByRole(`checkbox`,{name:/벡터 레이어/});await K.click(s),await W(r).toHaveAttribute(`aria-checked`,`true`),await W(t.getByRole(`treeitem`,{name:/건물 폴리곤 레이어/})).toHaveAttribute(`aria-checked`,`true`),await K.click(s),await W(r).toHaveAttribute(`aria-checked`,`false`),await W(i).toHaveAttribute(`aria-checked`,`false`),await W(n).toHaveAttribute(`aria-checked`,`false`),await K.click(q(o).getByText(/항공정사영상_2026/)),await W(o).toHaveAttribute(`aria-checked`,`true`),await W(a).toHaveAttribute(`aria-checked`,`mixed`);let c=t.getByRole(`checkbox`,{name:/래스터 및 배경지도/});await K.click(c),await W(o).toHaveAttribute(`aria-checked`,`false`),await W(a).toHaveAttribute(`aria-checked`,`false`),i.focus(),await K.keyboard(` `),await W(i).toHaveAttribute(`aria-checked`,`true`),await K.click(t.getByRole(`button`,{name:`스타일 체크`})),await W(t.getByTestId(`checked-leaves`)).toHaveTextContent(`graduated-rainfall`),await K.click(t.getByRole(`button`,{name:`스타일 해제`})),await K.click(t.getByRole(`button`,{name:`전체 선택`})),await W(r).toHaveAttribute(`aria-checked`,`true`),await K.click(t.getByRole(`button`,{name:`전체 해제`})),await W(r).toHaveAttribute(`aria-checked`,`false`)}},Tt={render:()=>(0,U.jsx)(ht,{})},Et={render:()=>(0,U.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,U.jsx)(`div`,{className:`flex flex-wrap items-start gap-4`,children:xt.map(({size:e,title:t})=>(0,U.jsxs)(`div`,{className:`flex w-72 flex-col gap-1.5`,children:[(0,U.jsxs)(`span`,{className:`font-sans text-xs font-medium text-muted-foreground`,children:[`Selectable - `,t]}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(L,{size:e,variant:`selectable`,defaultSelectedId:`road-network`,defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:J.map(e=>V(e,{selectedId:`road-network`,showIcons:!0,showBadges:!0}))})})]},`selectable-${e}`))}),(0,U.jsx)(`div`,{className:`flex flex-wrap items-start gap-4`,children:xt.map(({size:e,title:t})=>(0,U.jsxs)(`div`,{className:`flex w-72 flex-col gap-1.5`,children:[(0,U.jsxs)(`span`,{className:`font-sans text-xs font-medium text-muted-foreground`,children:[`Checkable - `,t]}),(0,U.jsx)(`div`,{className:Y,children:(0,U.jsx)(L,{size:e,variant:`checkable`,defaultCheckedIds:[`road-network`],defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:J.map(e=>V(e,{showIcons:!0,showBadges:!0}))})})]},`checkable-${e}`))})]})},Q={render:()=>(0,U.jsx)(gt,{}),play:async({canvasElement:e})=>{let t=q(e);await K.click(t.getByRole(`button`,{name:`모두 펼치기`})),await W(t.getByRole(`treeitem`,{name:/도로 중심선 네트워크/})).toBeInTheDocument(),await K.click(t.getByRole(`button`,{name:`모두 접기`})),await K.click(t.getByRole(`button`,{name:`스타일 펼치기`})),await W(t.getByRole(`treeitem`,{name:/강수량 단계구분 스타일/})).toBeInTheDocument(),await K.click(t.getByRole(`button`,{name:`스타일 접기`})),await K.click(t.getByRole(`button`,{name:`자동 등록 전체 펼치기`})),await W(t.getByRole(`treeitem`,{name:`자동 등록 자식`})).toBeInTheDocument();let n=t.getByRole(`treeitem`,{name:`지연 로딩 폴더`});await W(n).toHaveAttribute(`aria-expanded`,`true`)}},Dt={render:()=>(0,U.jsx)(_t,{}),play:async({canvasElement:e})=>{let t=q(e),n=t.getByRole(`searchbox`,{name:`노드 검색`}),r=t.getAllByRole(`button`,{name:`Collapse`});await K.click(r[0]),await K.clear(n),await K.type(n,`프리셋`),await W(await t.findByRole(`treeitem`,{name:/심볼 및 스타일 프리셋/})).toBeInTheDocument(),await K.clear(n),await K.type(n,`없는항목XYZ`),await W(await t.findByText(`일치하는 항목이 없습니다.`)).toBeInTheDocument(),await K.click(t.getByRole(`button`,{name:`필터 토글`})),await K.clear(n),await K.type(n,`도로`);let i=t.getAllByRole(`button`,{name:`Expand`});await K.click(i[0]),await K.clear(n)}},Ot=[{id:`layers`,label:`레이어 목록`,icon:(0,U.jsx)(b,{className:`size-3.5 text-current`}),children:[{id:`road`,label:`도로망 레이어`,icon:(0,U.jsx)(g,{className:`size-3.5 text-current`})},{id:`water`,label:`수계 레이어`,icon:(0,U.jsx)(g,{className:`size-3.5 text-current`})}]}],kt=class extends H.Component{state={error:null};static getDerivedStateFromError(e){return{error:e.message}}render(){return this.state.error?(0,U.jsx)(`div`,{"data-testid":this.props.label,children:this.state.error}):this.props.children}},At={render:function(){let[e,t]=(0,H.useState)(!1),n=G();return(0,U.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,U.jsx)(vt,{}),(0,U.jsx)(`div`,{className:`w-80 ${Y}`,children:(0,U.jsx)(L,{variant:`selectable`,children:(0,U.jsx)(R,{itemId:`action-item`,label:(0,U.jsx)(Be,{text:`액션 포함 아이템`}),actions:(0,U.jsx)(`button`,{type:`button`,onClick:n,children:`행 액션`})})})}),(0,U.jsx)(u,{type:`button`,size:`sm`,variant:`outline-secondary`,onClick:()=>t(!0),children:`Tree 외부 에러 트리거`}),e&&(0,U.jsx)(kt,{label:`tree-context-error`,children:(0,U.jsx)(R,{itemId:`orphan`,label:`Orphan`})})]})},play:async({canvasElement:e})=>{let t=q(e),n=t.getAllByRole(`treeitem`,{name:/수계 레이어/});await K.click(q(n[0]).getByText(/수계 레이어/)),await W(n[0]).toHaveAttribute(`aria-selected`,`true`),await W(n[1]).toHaveAttribute(`aria-checked`,`false`),await K.click(q(n[1]).getByText(/수계 레이어/)),await W(n[1]).toHaveAttribute(`aria-checked`,`true`);let r=t.getByRole(`button`,{name:`행 액션`});await K.click(r),await K.keyboard(`{Enter}`);let i=t.getByRole(`treeitem`,{name:/액션 포함 아이템/});await W(i).toHaveAttribute(`aria-selected`,`false`);let a=console.error;console.error=G();try{await K.click(t.getByRole(`button`,{name:`Tree 외부 에러 트리거`})),await t.findByTestId(`tree-context-error`)}finally{console.error=a}let o={getId:e=>e.id,getLabel:e=>e.label,getChildren:e=>e.children},s=E(J,`  `,o);await W(s.nodes).toHaveLength(2);let c=E(J,`도로`,o);await W(c.matchedIds.has(`road-network`)).toBe(!0);let l=E(J,`강수량`,{...o,withChildren:(e,t)=>({...e,children:t})});await W(l.matchedIds.has(`graduated-rainfall`)).toBe(!0);let u=(0,bt.renderToString)((0,U.jsx)(qe,{variant:`checkable`,items:Ot}));await W(u).toContain(`레이어 목록`)}},$={render:()=>(0,U.jsx)(yt,{}),play:async({canvasElement:e})=>{let t=q(e),n=t.getByRole(`treeitem`,{name:/건물 폴리곤/}),r=n.querySelector(`[data-slot="tree-item-leading"]`),i=n.querySelector(`[data-slot="tree-item-checkbox"]`);await W(r).not.toBeNull(),await W(i).not.toBeNull(),await W(!!(r&&i&&r.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_FOLLOWING)).toBe(!0);let a=t.getByRole(`button`,{name:`건물 폴리곤 순서 이동`});await W(n).toHaveAttribute(`aria-checked`,`false`),await K.click(a),await W(t.getByTestId(`leading-click-count`)).toHaveTextContent(`핸들 클릭: 1`),await W(n).toHaveAttribute(`aria-checked`,`false`),a.focus(),await K.keyboard(`{Enter}`),await K.keyboard(` `),await W(n).toHaveAttribute(`aria-checked`,`false`),await K.click(q(n).getByText(`건물 폴리곤`)),await W(n).toHaveAttribute(`aria-checked`,`true`),await W(t.getByTestId(`item-ref-tag`)).toHaveTextContent(`ref 연결: LI`),await W(t.getByRole(`button`,{name:`SimpleTree 리프 핸들`})).toBeInTheDocument()}},jt=[`Default`,`Selectable`,`Checkable`,`VariantComparison`,`Sizes`,`BulkExpandCollapse`,`SearchFilterAndHighlight`,`SimpleTreeExample`,`LeadingSlot`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Ct.parameters={...Ct.parameters,docs:{...Ct.parameters?.docs,source:{originalSource:`{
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
}`,...Ct.parameters?.docs?.source}}},wt.parameters={...wt.parameters,docs:{...wt.parameters?.docs,source:{originalSource:`{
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
}`,...wt.parameters?.docs?.source}}},Tt.parameters={...Tt.parameters,docs:{...Tt.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}Mt();export{Q as BulkExpandCollapse,wt as Checkable,Z as Default,$ as LeadingSlot,Dt as SearchFilterAndHighlight,Ct as Selectable,At as SimpleTreeExample,Et as Sizes,Tt as VariantComparison,jt as __namedExportsOrder,St as default};