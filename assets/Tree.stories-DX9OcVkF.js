import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-BMl9NrT2.js";import{l as a,t as o}from"./utils-CXswP1E2.js";import{n as s,t as c}from"./dist-DxSsHBlF.js";import{n as l,t as u}from"./Button-B9WXOKFq.js";import{n as ee,t as d}from"./createLucideIcon-BoIAeBIu.js";import{n as f,t as p}from"./chevron-right-D_GpKhg3.js";import{n as m,t as h}from"./layers-BryyxTye.js";import{n as g,t as te}from"./Checkbox-Bzp1Cak8.js";import{i as ne,n as re,r as ie,t as _}from"./Collapsible-C3zgciMx.js";import{t as ae}from"./server.browser-DCnTnXba.js";var v,oe;function y(){return(y=e((()=>{ee(),v={name:`folder`,size:24,node:[[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,key:`1kt360`}]]},v.node,oe=d(v)})))()}function b(e){return e?Array.from(e.querySelectorAll($e)).filter(e=>!e.closest(`[hidden]`)):[]}function se(e){return b(e).at(0)?.dataset.itemId??null}function ce(){let e=null,t=null,n=null,r=new Set,i=new Set,a=()=>{if(e!==null&&r.has(e))return e;let t=n?.()??null;return t!==null&&r.has(t)?t:r.values().next().value??null},o=()=>{let e=a();if(e!==t){t=e;for(let e of i)e()}};return{subscribe:e=>(i.add(e),()=>{i.delete(e)}),getSnapshot:()=>t,setFirstItemResolver:e=>{n=e,o()},register:t=>(r.add(t),o(),()=>{r.delete(t),e===t&&(e=null),o()}),setActive:t=>{r.has(t)&&e!==t&&(e=t,o())}}}function le(){let e=(0,P.useContext)(lt);if(!e)throw Error(`TreeItem must be used within a Tree component.`);return e}function ue(){return(0,P.useContext)(ut)}function de(e,t){return t?`mixed`:e}function fe(e,t=180){let n=e.trim().length===0,r=n?0:Math.max(0,t),[i,a]=(0,P.useState)(e);return(0,P.useEffect)(()=>{let t=globalThis.setTimeout(()=>{a(n?``:e)},r);return()=>{globalThis.clearTimeout(t)}},[e,n,r]),n?``:r<=0?e:i}function pe(e,t,n){return n?n(e,t):{...e,children:t}}function me(e,t,n,r,i){let a=n.getId(e),o=n.getLabel(e).toLowerCase().includes(t),s=n.getChildren(e),c=s?x(s,t,n,r,i):[];return!o&&c.length===0?null:(o&&r.add(a),c.length>0&&i.push(a),pe(e,c,n.withChildren))}function x(e,t,n,r,i){let a=[];for(let o of e){let e=me(o,t,n,r,i);e!==null&&a.push(e)}return a}function S(e,t,n){let r=t.trim().toLowerCase();if(!r)return{nodes:e,expandedIds:[],matchedIds:new Set};let i=new Set,a=[];return{nodes:x(e,r,n,i,a),expandedIds:a,matchedIds:i}}function C(e,t,n){let r=[],i=[...e];for(;i.length>0;){let e=i.pop();if(!e)continue;let a=n(e);if(a&&a.length>0){r.push(t(e));for(let e=a.length-1;e>=0;--e)i.push(a[e])}}return r}function w(e){return typeof e==`string`||typeof e==`number`?String(e):``}function he(e){return P.Children.toArray(e).length>0}function T(e){return(0,P.isValidElement)(e)&&e.type===P.Fragment}function E(e){return(0,P.isValidElement)(e)&&e.type===N}function D(e,t=[]){return P.Children.forEach(e,e=>{if(T(e)){D(e.props.children,t);return}E(e)&&he(e.props.children)&&(t.push(e.props.itemId),D(e.props.children,t))}),t}function O(e,t,n){let r=[];return P.Children.forEach(e,e=>{if(T(e)){r.push(...O(e.props.children,t,n));return}if(!E(e))return;let{itemId:i,disabled:a=!1,children:o}=e.props;r.push(i),n.push(i);let s=O(o,t,n);t.set(i,{id:i,disabled:a,childIds:s})}),r}function ge(e){let t=new Map,n=[];return O(e,t,n),{nodes:t,allIds:n}}function k(e,t,n=[]){let r=t.nodes.get(e);if(!r||r.disabled)return n;if(r.childIds.length===0)return n.push(r.id),n;for(let e of r.childIds)k(e,t,n);return n}function _e(e){let t=[];for(let n of e.allIds){let r=e.nodes.get(n);r&&!r.disabled&&r.childIds.length===0&&t.push(n)}return t}function ve(e,t){let n=new Set;for(let r of e){let e=t.nodes.get(r);if(!e||e.childIds.length===0){n.add(r);continue}for(let e of k(r,t))n.add(e)}return n}function A(e,t,n,r){let i=r.get(e);if(i!==void 0)return i;let a=t.nodes.get(e);if(!a||a.childIds.length===0){let t=n.has(e)?`checked`:`unchecked`;return r.set(e,t),t}let o=0,s=!1;for(let e of a.childIds){let i=A(e,t,n,r);i===`checked`?o+=1:i===`indeterminate`&&(s=!0)}let c=`unchecked`;return o===a.childIds.length?c=`checked`:(o>0||s)&&(c=`indeterminate`),r.set(e,c),c}function j(e,t){let n=ve(e,t),r=new Map,i=[],a=[],o=[];for(let e of t.allIds){let s=A(e,t,n,r),c=t.nodes.get(e);s===`checked`?(i.push(e),c?.childIds.length===0&&a.push(e)):s===`indeterminate`&&o.push(e)}return{checkedIds:i,leafCheckedIds:a,indeterminateIds:o,checkedSet:new Set(i),indeterminateSet:new Set(o)}}function ye(e,t,n){let r=k(e,n);if(r.length===0)return[...t.leafCheckedIds];let i=new Set(t.leafCheckedIds),a=r.every(e=>i.has(e));for(let e of r)a?i.delete(e):i.add(e);return Array.from(i)}function be(e,t){let n=[];for(let r of e)k(r,t,n);return n}function xe({checkedIds:e,defaultCheckedIds:t,onCheckedIdsChange:n,hierarchy:r}){let[i,a]=(0,P.useState)(t),o=e!==void 0,s=o?e:i,c=(0,P.useMemo)(()=>j(s,r),[s,r]),l=(0,P.useCallback)(e=>{let t=j(e,r),i=[...t.checkedIds];o||a(i),n?.(i,{checkedIds:t.checkedIds,leafCheckedIds:t.leafCheckedIds,indeterminateIds:t.indeterminateIds})},[r,o,n]);return{checkState:c,toggleCheck:(0,P.useCallback)(e=>{let t=ye(e,c,r);l(t)},[c,r,l]),checkAll:(0,P.useCallback)(()=>{let e=new Set(c.leafCheckedIds);for(let t of _e(r))e.add(t);l(Array.from(e))},[c.leafCheckedIds,r,l]),uncheckAll:(0,P.useCallback)(()=>{let e=new Set(c.leafCheckedIds);for(let t of _e(r))e.delete(t);l(Array.from(e))},[c.leafCheckedIds,r,l]),checkIds:(0,P.useCallback)(e=>{let t=new Set(c.leafCheckedIds);for(let n of be(e,r))t.add(n);l(Array.from(t))},[c.leafCheckedIds,r,l]),uncheckIds:(0,P.useCallback)(e=>{let t=new Set(c.leafCheckedIds);for(let n of be(e,r))t.delete(n);l(Array.from(t))},[c.leafCheckedIds,r,l])}}function Se(e,t,n){let{itemId:r,label:i,children:a}=e.props,o=w(i).toLowerCase().includes(t),s=Ce(a,t,n);return!o&&s.nodes.length===0?null:(s.nodes.length>0&&n.push(r),(0,P.cloneElement)(e,{children:s.nodes.length>0?s.nodes:void 0}))}function Ce(e,t,n=[]){let r=[];return P.Children.forEach(e,e=>{if(e!=null&&typeof e!=`boolean`){if(T(e)){let i=Ce(e.props.children,t,n);r.push(...i.nodes);return}if(E(e)){let i=Se(e,t,n);i!==null&&r.push(i);return}r.push(e)}}),{nodes:r,expandedIds:n}}function we(e,t){let n=b(e.closest(Ze)),r=n.indexOf(e);if(r===-1)return;let i=r+t;i<0||i>=n.length||n.at(i)?.focus()}function Te(e,t){let n=b(e.closest(Ze));(t===`first`?n.at(0):n.at(-1))?.focus()}function Ee(e){b(e.querySelector(nt)).at(0)?.focus()}function De(e){(e.parentElement?.closest(Qe))?.focus()}function Oe(e){e.closest(Qe)?.focus({preventScroll:!0})}function ke(e,t){if(t.isExpandable&&!t.isExpanded){t.onToggleExpand();return}t.hasChildren&&t.isExpanded&&Ee(e)}function Ae(e,t){if(t.isExpandable&&t.isExpanded){t.onToggleExpand();return}De(e)}function je(e,t,n){switch(e){case`ArrowDown`:return we(t,1),!0;case`ArrowUp`:return we(t,-1),!0;case`Home`:return Te(t,`first`),!0;case`End`:return Te(t,`last`),!0;case`ArrowRight`:return ke(t,n),!0;case`ArrowLeft`:return Ae(t,n),!0;case`Enter`:case` `:return n.onActivate(),!0;default:return!1}}function Me(e,t){je(e.key,e.currentTarget,t)&&(e.preventDefault(),e.stopPropagation())}function Ne(e){return e instanceof Element&&!!e.closest(et)}function Pe(e){return e instanceof Element&&!!e.closest(tt)}function Fe(e){return Ne(e.target)||Pe(e.target)?!0:e.target instanceof Element&&e.target.closest(Qe)!==e.currentTarget}function Ie(e,t,n){let r=new Set(e);return n?r.add(t):r.delete(t),Array.from(r)}function Le(e,t){let n=new Set(e);for(let e of t)n.add(e);return Array.from(n)}function Re(e,t){let n=new Set(e);for(let e of t)n.delete(e);return Array.from(n)}function ze(e){return e.expandedIds===void 0?e.isSearchFiltering?e.searchExpandedOverride?.query===e.effectiveSearchQuery?e.searchExpandedOverride.ids:e.searchMatchedExpandedIds??e.internalExpanded:e.internalExpanded:e.expandedIds}function Be({expandedIds:e,defaultExpandedIds:t,onExpandedIdsChange:n,expandableIds:r,isSearchFiltering:i,effectiveSearchQuery:a,searchMatchedExpandedIds:o,renderedChildren:s}){let[c,l]=(0,P.useState)(t),[u,ee]=(0,P.useState)(null),d=(0,P.useRef)(new Set),f=ze({isSearchFiltering:i,expandedIds:e,internalExpanded:c,searchExpandedOverride:u,effectiveSearchQuery:a,searchMatchedExpandedIds:o}),p=(0,P.useMemo)(()=>new Set(f),[f]),m=(0,P.useCallback)(t=>{e===void 0&&(i?ee({query:a,ids:t}):l(t)),n?.(t)},[e,i,a,n]),h=(0,P.useCallback)(e=>(d.current.add(e),()=>{d.current.delete(e)}),[]),g=(0,P.useCallback)((e,t)=>{m(Ie(p,e,t))},[p,m]);return{expandedSet:p,setExpanded:g,toggleExpand:(0,P.useCallback)(e=>{g(e,!p.has(e))},[p,g]),registerExpandableId:h,expandAll:(0,P.useCallback)(()=>{let e=Array.from(new Set([...r??[],...D(s),...d.current]));m(e)},[r,s,m]),collapseAll:(0,P.useCallback)(()=>{m([])},[m]),expandIds:(0,P.useCallback)(e=>{m(Le(p,e))},[p,m]),collapseIds:(0,P.useCallback)(e=>{m(Re(p,e))},[p,m])}}function Ve(e){e.disabled||(e.variant===`checkable`?e.toggleCheck(e.itemId):e.variant===`selectable`?e.selectItem(e.itemId):e.isExpandable&&e.toggleExpand(e.itemId),e.onItemClick?.(e.itemId))}function He({text:e,query:t=``}){let n=t.trim();if(!n)return e;let r=e.toLowerCase(),i=n.toLowerCase(),a=[],o=0;for(;o<e.length;){let t=r.indexOf(i,o);if(t===-1){a.push(e.slice(o));break}t>o&&a.push(e.slice(o,t));let s=e.slice(t,t+n.length);a.push((0,F.jsx)(`mark`,{"data-slot":`tree-highlight`,className:`${ot} bg-alert-warning-bg font-medium text-alert-warning-fg`,children:s},`${t}-${s}`)),o=t+n.length}return a}function Ue(e,t){return t.trim()&&(typeof e==`string`||typeof e==`number`)?(0,F.jsx)(He,{text:String(e),query:t}):e}function We({level:e,indentSize:t,selected:n}){if(e<=0)return null;let r=[];for(let t=0;t<e;t+=1)r.push(t);return r.map(e=>(0,F.jsx)(`span`,{"aria-hidden":`true`,"data-slot":`tree-indent-guide`,style:{left:`${e*t+it}px`},className:o(`pointer-events-none absolute top-0 bottom-0 border-l`,n?`border-white/30`:`border-secondary-border`)},e))}function Ge({expandable:e,isExpanded:t,selected:n,disabled:r}){return e?(0,F.jsx)(ie,{tabIndex:-1,disabled:r,"aria-label":t?`Collapse`:`Expand`,onClick:e=>{e.stopPropagation(),Oe(e.currentTarget)},render:(0,F.jsx)(u,{type:`button`,variant:`ghost`,size:`sm`,iconOnly:!0,className:o(`h-4 min-h-4 w-4 pt-0 pr-0 pb-0 pl-0 text-inherit focus-visible:outline-none`,n?`hover:bg-white/15 active:bg-white/20`:`hover:bg-primary/15 active:bg-primary/20`)}),children:(0,F.jsx)(p,{"aria-hidden":`true`,strokeWidth:2,className:o(`h-3 w-3 shrink-0 transition-transform duration-150 motion-reduce:transition-none`,n?`text-white`:`text-secondary-border-active`,t&&`rotate-90`)})}):(0,F.jsx)(`span`,{className:`h-4 w-4 shrink-0`,"aria-hidden":`true`})}function M({ref:e,size:t=`md`,variant:n=`default`,selectedId:r,defaultSelectedId:i=null,onSelectedIdChange:a,checkedIds:s,defaultCheckedIds:c=[],onCheckedIdsChange:l,expandedIds:u,defaultExpandedIds:ee=[],onExpandedIdsChange:d,onItemClick:f,expandableIds:p,searchQuery:m=``,searchDebounceMs:h=180,filterOnSearch:g=!0,emptyMessage:te=Xe,indentSize:ne=16,showIndentGuides:re=!0,className:ie,children:_,...ae}){let v=n===`selectable`,[oe,y]=(0,P.useState)(i),b=(0,P.useRef)(null),[le]=(0,P.useState)(ce),ue=(0,P.useMemo)(()=>ge(_),[_]),de=fe(m,h),pe=de.trim().toLowerCase(),me=pe.length>0&&g,x=(0,P.useMemo)(()=>me?Ce(_,pe):null,[_,me,pe]),S=x?x.nodes:_,C=he(S),w=(0,P.useMemo)(()=>new Set(p??[]),[p]),{expandedSet:T,setExpanded:E,toggleExpand:D,registerExpandableId:O,expandAll:k,collapseAll:_e,expandIds:ve,collapseIds:A}=Be({expandedIds:u,defaultExpandedIds:ee,onExpandedIdsChange:d,expandableIds:p,isSearchFiltering:me,effectiveSearchQuery:de,searchMatchedExpandedIds:x?.expandedIds,renderedChildren:S}),{checkState:j,toggleCheck:ye,checkAll:be,uncheckAll:Se,checkIds:we,uncheckIds:Te}=xe({checkedIds:s,defaultCheckedIds:c,onCheckedIdsChange:l,hierarchy:ue});(0,P.useImperativeHandle)(e,()=>({expandAll:k,collapseAll:_e,expandIds:ve,collapseIds:A,checkAll:be,uncheckAll:Se,checkIds:we,uncheckIds:Te}),[k,_e,ve,A,be,Se,we,Te]),(0,P.useEffect)(()=>{le.setFirstItemResolver(()=>se(b.current))},[le,C,S]);let Ee=r!==void 0,De=Ee?r:oe,Oe=(0,P.useCallback)(e=>{v&&De!==e&&(Ee||y(e),a?.(e))},[v,De,Ee,a]),ke=(0,P.useMemo)(()=>({size:t,variant:n,selectedId:De,checkedSet:j.checkedSet,indeterminateSet:j.indeterminateSet,expandedSet:T,expandableIdSet:w,searchQuery:de,indentSize:ne,showIndentGuides:re,focusStore:le,onItemClick:f,selectItem:Oe,toggleCheck:ye,toggleExpand:D,setExpanded:E,registerExpandableId:O}),[t,n,De,j.checkedSet,j.indeterminateSet,T,w,de,ne,re,le,f,Oe,ye,D,E,O]);return!C&&te?(0,F.jsx)(`div`,{"data-slot":`tree-empty`,className:`pt-4 pb-4 text-center font-sans text-xs text-text-disabled select-none`,children:te}):(0,F.jsx)(lt,{value:ke,children:(0,F.jsx)(`ul`,{ref:b,role:`tree`,"data-slot":`tree`,"data-size":t,"data-variant":n,className:o(at,`font-sans text-secondary-foreground select-none`,ie),...ae,children:S})})}function Ke({labelId:e,level:t,indentSize:n,size:r,checkable:i,checked:a,indeterminate:s,selected:c,disabled:l,showIndentGuides:u,expandable:ee,isExpanded:d,icon:f,renderedLabel:p,actions:m,onCheckToggle:h}){return(0,F.jsxs)(`div`,{"data-slot":`tree-item-row`,"data-disabled":l||void 0,style:{paddingLeft:`${t*n+rt}px`},className:dt({size:r,selected:c,disabled:l}),children:[u?(0,F.jsx)(We,{level:t,indentSize:n,selected:c}):null,(0,F.jsx)(Ge,{expandable:ee,isExpanded:d,selected:c,disabled:l}),i?(0,F.jsx)(`span`,{"data-slot":`tree-item-checkbox`,className:`flex shrink-0 items-center justify-center`,children:(0,F.jsx)(te,{size:r,checked:a,indeterminate:s,disabled:l,tabIndex:-1,"aria-labelledby":e,onClick:e=>{e.stopPropagation(),Oe(e.currentTarget)},onCheckedChange:h})}):null,(0,F.jsxs)(`span`,{"data-slot":`tree-item-label`,className:o(`flex min-w-0 flex-1 items-center gap-x-1.5 gap-y-1.5 pt-0.5 pb-0.5 text-left`,l?`cursor-not-allowed`:`cursor-pointer`),children:[f?(0,F.jsx)(`span`,{className:`flex h-4 w-4 shrink-0 items-center justify-center`,children:f}):null,(0,F.jsx)(`span`,{id:e,className:`min-w-0 flex-1 truncate`,children:p})]}),m?(0,F.jsx)(`div`,{"data-slot":`tree-item-actions`,className:`ml-auto flex shrink-0 items-center gap-x-1 gap-y-1`,children:m}):null]})}function qe(e,t,n,r,i){(0,P.useEffect)(()=>{if(!t)return r.register(e)},[t,r,e]),(0,P.useEffect)(()=>{if(n)return i(e)},[n,e,i])}function N({itemId:e,label:t,icon:n,selected:r,disabled:i=!1,actions:a,className:s,children:c,onClick:l,onFocus:u,onKeyDown:ee,...d}){let f=(0,P.useId)(),{size:p,variant:m,selectedId:h,checkedSet:g,indeterminateSet:te,expandedSet:ne,expandableIdSet:ie,searchQuery:ae,indentSize:v,showIndentGuides:oe,focusStore:y,onItemClick:b,selectItem:se,toggleCheck:ce,toggleExpand:fe,setExpanded:pe,registerExpandableId:me}=le(),{level:x}=ue(),S=m===`selectable`,C=m===`checkable`,w=he(c),T=w||ie.has(e),E=T&&ne.has(e),D=S&&!i&&(r??h===e),O=C&&g.has(e),ge=C&&te.has(e),k=(0,P.useSyncExternalStore)(y.subscribe,()=>y.getSnapshot()===e,ct);qe(e,i,T,y,me);let _e=(0,P.useMemo)(()=>({level:x+1}),[x]),ve=(0,P.useMemo)(()=>Ue(t,ae),[t,ae]),A=()=>{Ve({itemId:e,disabled:i,variant:m,isExpandable:T,selectItem:se,toggleCheck:ce,toggleExpand:fe,onItemClick:b})},j=()=>{i||ce(e)},ye=e=>{i||Fe(e)||(e.currentTarget.focus({preventScroll:!0}),A(),l?.(e))},be=t=>{u?.(t),!i&&t.target===t.currentTarget&&y.setActive(e)},xe=t=>{ee?.(t),!(i||t.defaultPrevented||Ne(t.target))&&Me(t,{isExpandable:T,isExpanded:E,hasChildren:w,onToggleExpand:()=>fe(e),onActivate:A})},Se=(0,F.jsx)(Ke,{labelId:f,level:x,indentSize:v,size:p,checkable:C,checked:O,indeterminate:ge,selected:D,disabled:i,showIndentGuides:oe,expandable:T,isExpanded:E,icon:n,renderedLabel:ve,actions:a,onCheckToggle:j});return(0,F.jsx)(`li`,{role:`treeitem`,"aria-labelledby":f,"data-slot":`tree-item`,"data-item-id":e,tabIndex:!i&&k?0:-1,"aria-selected":S?D:!1,"aria-checked":C?de(O,ge):void 0,"aria-expanded":T?E:void 0,"aria-disabled":i||void 0,"data-selected":D||void 0,"data-checked":O||void 0,"data-indeterminate":ge||void 0,"data-expanded":E||void 0,"data-disabled":i||void 0,onClick:ye,onFocus:be,onKeyDown:xe,className:o(st,s),...d,children:T?(0,F.jsxs)(_,{open:E,disabled:i,onOpenChange:t=>pe(e,t),children:[Se,w?(0,F.jsx)(re,{keepMounted:!1,children:(0,F.jsx)(ut,{value:_e,children:(0,F.jsx)(`ul`,{"data-slot":`tree-item-children`,className:at,children:c})})}):null]}):Se})}function Je(e){return e.map(e=>(0,F.jsx)(N,{itemId:e.id,label:e.label,icon:e.icon,disabled:e.disabled,selected:e.selected,actions:e.actions,children:e.children?Je(e.children):void 0},e.id))}function Ye({items:e,expandableIds:t,emptyMessage:n=Xe,...r}){let i=(0,P.useMemo)(()=>Je(e),[e]);return(0,F.jsx)(M,{expandableIds:t,emptyMessage:n,...r,children:i})}var P,F,Xe,Ze,Qe,$e,et,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt;function ft(){return(ft=e((()=>{P=r(),s(),f(),a(),l(),g(),ne(),F=i(),Xe=`항목이 없습니다.`,Ze=`[role="tree"]`,Qe=`[role="treeitem"]`,$e=`${Qe}:not([aria-disabled="true"])`,et=`[data-slot="tree-item-actions"]`,tt=`[data-slot="tree-item-checkbox"]`,nt=`[data-slot="tree-item-children"]`,rt=6,it=14,at=`mt-0 mr-0 mb-0 ml-0 list-none pt-0 pr-0 pb-0 pl-0`,ot=`rounded-tl-none rounded-tr-none rounded-br-none rounded-bl-none`,st=[`outline-none`,`[&:focus-visible>[data-slot=tree-item-row]]:outline-1 [&:focus-visible>[data-slot=tree-item-row]]:-outline-offset-1 [&:focus-visible>[data-slot=tree-item-row]]:outline-primary`,`[&:focus-visible>*>[data-slot=tree-item-row]]:outline-1 [&:focus-visible>*>[data-slot=tree-item-row]]:-outline-offset-1 [&:focus-visible>*>[data-slot=tree-item-row]]:outline-primary`,`[&:focus-visible[data-selected=true]>[data-slot=tree-item-row]]:-outline-offset-2 [&:focus-visible[data-selected=true]>[data-slot=tree-item-row]]:outline-white`,`[&:focus-visible[data-selected=true]>*>[data-slot=tree-item-row]]:-outline-offset-2 [&:focus-visible[data-selected=true]>*>[data-slot=tree-item-row]]:outline-white`],ct=()=>!1,lt=(0,P.createContext)(null),ut=(0,P.createContext)({level:0}),dt=c(`relative flex items-center gap-x-1 gap-y-1 ${ot} pr-2 transition-colors`,{variants:{size:{sm:`min-h-5.25 text-xs leading-3.75`,md:`min-h-6.75 text-compact leading-4.25`,lg:`min-h-8 text-compact leading-4.5`},selected:{true:``,false:``},disabled:{true:`pointer-events-none text-text-disabled`,false:``}},compoundVariants:[{disabled:!1,selected:!1,className:`text-secondary-foreground hover:bg-primary/10`},{disabled:!1,selected:!0,className:`bg-primary font-medium text-white`}],defaultVariants:{size:`md`,selected:!1,disabled:!1}})})))()}function pt(e,t,n){if(!e)return;let r=n?`text-white`:void 0;return t?(0,R.jsx)(oe,{className:`size-3.5 ${r??`text-primary`}`}):(0,R.jsx)(h,{className:`size-3.5 ${r??`text-muted-foreground`}`})}function mt(e,t,n){if(e&&t)return(0,R.jsx)(`span`,{className:`rounded-none px-1.5 py-px text-2xs ${n?`bg-white/20 text-white`:`bg-secondary text-muted-foreground`}`,children:t})}function I(e,t={}){let{selectedId:n=null,showIcons:r=!1,showBadges:i=!1}=t,a=!!(e.children&&e.children.length>0),o=n===e.id&&!e.disabled;return(0,R.jsx)(N,{itemId:e.id,label:e.label,disabled:e.disabled,icon:pt(r,a,o),actions:mt(i,e.badge,o),children:e.children?.map(e=>I(e,t))},e.id)}function ht(){let[e,t]=(0,L.useState)(`vector-layers`);return(0,R.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,R.jsx)(`div`,{className:W,children:(0,R.jsx)(M,{variant:`selectable`,selectedId:e,onSelectedIdChange:e=>t(e),defaultExpandedIds:[`gis-workspace`,`vector-layers`,`raster-layers`],showIndentGuides:!0,children:U.map(t=>I(t,{selectedId:e,showIcons:!0,showBadges:!0}))})}),(0,R.jsxs)(`div`,{className:`flex items-center justify-between py-1.5 ${G}`,children:[(0,R.jsxs)(`span`,{children:[`선택된 노드: `,e??`없음`]}),e?(0,R.jsx)(`button`,{type:`button`,onClick:()=>t(null),className:`cursor-pointer border-0 bg-transparent p-0 text-2xs font-medium text-primary hover:underline`,children:`선택 해제`}):null]})]})}function gt(){let e=(0,L.useRef)(null),[t,n]=(0,L.useState)([`road-network`]),[r,i]=(0,L.useState)({checkedIds:[`road-network`],leafCheckedIds:[`road-network`],indeterminateIds:[`gis-workspace`,`vector-layers`]});return(0,R.jsxs)(`div`,{className:`flex w-96 flex-col gap-2`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,R.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.checkAll(),children:`전체 선택`}),(0,R.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.uncheckAll(),children:`전체 해제`}),(0,R.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.checkIds([`styles-group`]),children:`스타일 체크`}),(0,R.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.uncheckIds([`styles-group`]),children:`스타일 해제`})]}),(0,R.jsx)(`div`,{className:W,children:(0,R.jsx)(M,{ref:e,variant:`checkable`,checkedIds:t,onCheckedIdsChange:(e,t)=>{n(e),i(t)},defaultExpandedIds:[`gis-workspace`,`vector-layers`,`raster-layers`],showIndentGuides:!0,children:U.map(e=>I(e,{showIcons:!0,showBadges:!0}))})}),(0,R.jsxs)(`div`,{className:`flex flex-col gap-0.5 ${G}`,children:[(0,R.jsxs)(`span`,{"data-testid":`checked-all`,children:[`체크됨(`,r.checkedIds.length,`):`,` `,r.checkedIds.join(`, `)||`없음`]}),(0,R.jsxs)(`span`,{"data-testid":`checked-leaves`,children:[`리프(`,r.leafCheckedIds.length,`):`,` `,r.leafCheckedIds.join(`, `)||`없음`]}),(0,R.jsxs)(`span`,{"data-testid":`checked-indeterminate`,children:[`부분 체크(`,r.indeterminateIds.length,`):`,` `,r.indeterminateIds.join(`, `)||`없음`]})]})]})}function _t(){let[e,t]=(0,L.useState)(null),[n,r]=(0,L.useState)(`vector-layers`),[i,a]=(0,L.useState)([`road-network`]);return(0,R.jsxs)(`div`,{className:`flex flex-wrap items-start gap-6`,children:[(0,R.jsxs)(`div`,{className:`flex w-76 flex-col gap-1.5`,children:[(0,R.jsx)(`div`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`variant="default"`}),(0,R.jsx)(`div`,{className:W,children:(0,R.jsx)(M,{variant:`default`,showIndentGuides:!1,defaultExpandedIds:[`gis-workspace`,`vector-layers`],onItemClick:e=>t(e),children:U.map(e=>I(e,{showIcons:!0,showBadges:!0}))})}),(0,R.jsxs)(`div`,{className:G,children:[`마지막 클릭 ID: `,e??`없음`]})]}),(0,R.jsxs)(`div`,{className:`flex w-76 flex-col gap-1.5`,children:[(0,R.jsx)(`div`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`variant="selectable"`}),(0,R.jsx)(`div`,{className:W,children:(0,R.jsx)(M,{variant:`selectable`,selectedId:n,onSelectedIdChange:e=>r(e),defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:U.map(e=>I(e,{selectedId:n,showIcons:!0,showBadges:!0}))})}),(0,R.jsxs)(`div`,{className:G,children:[`선택된 ID: `,n??`없음`]})]}),(0,R.jsxs)(`div`,{className:`flex w-76 flex-col gap-1.5`,children:[(0,R.jsx)(`div`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`variant="checkable"`}),(0,R.jsx)(`div`,{className:W,children:(0,R.jsx)(M,{variant:`checkable`,defaultCheckedIds:[`road-network`],onCheckedIdsChange:(e,t)=>a(t.leafCheckedIds),defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:U.map(e=>I(e,{showIcons:!0,showBadges:!0}))})}),(0,R.jsxs)(`div`,{className:G,children:[`체크된 리프: `,i.join(`, `)||`없음`]})]})]})}function vt(){let e=(0,L.useRef)(null),t=(0,L.useRef)(null),n=(0,L.useMemo)(()=>C(U,e=>e.id,e=>e.children),[]);return(0,R.jsxs)(`div`,{className:`flex flex-wrap items-start gap-4`,children:[(0,R.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,R.jsxs)(`div`,{className:`flex flex-wrap items-center gap-1.5`,children:[(0,R.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.expandAll(),children:`모두 펼치기`}),(0,R.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.collapseAll(),children:`모두 접기`}),(0,R.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.expandIds([`styles-group`]),children:`스타일 펼치기`}),(0,R.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>e.current?.collapseIds([`styles-group`]),children:`스타일 접기`})]}),(0,R.jsx)(`div`,{className:W,children:(0,R.jsx)(M,{ref:e,expandableIds:n,showIndentGuides:!0,children:U.map(e=>I(e,{showIcons:!0}))})})]}),(0,R.jsxs)(`div`,{className:`flex w-72 flex-col gap-2`,children:[(0,R.jsx)(u,{type:`button`,variant:`outline-secondary`,size:`sm`,onClick:()=>t.current?.expandAll(),children:`자동 등록 전체 펼치기`}),(0,R.jsx)(`div`,{className:W,children:(0,R.jsxs)(M,{ref:t,expandableIds:[`lazy-folder`],children:[(0,R.jsx)(N,{itemId:`auto-parent`,label:`자동 등록 부모`,children:(0,R.jsx)(N,{itemId:`auto-sub`,label:`중첩 부모`,children:(0,R.jsx)(N,{itemId:`auto-child`,label:`자동 등록 자식`})})}),(0,R.jsx)(N,{itemId:`lazy-folder`,label:`지연 로딩 폴더`})]})})]})]})}function yt(){let[e,t]=(0,L.useState)(`도로`),[n,r]=(0,L.useState)(!0),[i,a]=(0,L.useState)(`road-network`);return(0,R.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,R.jsxs)(`div`,{className:`flex items-center gap-1.5`,children:[(0,R.jsx)(`input`,{type:`search`,value:e,onChange:e=>t(e.target.value),placeholder:`노드 검색...`,"aria-label":`노드 검색`,className:`h-6.75 flex-1 rounded-none border border-secondary-border bg-white px-2 text-compact text-secondary-foreground outline-none focus:border-primary`}),(0,R.jsx)(u,{type:`button`,size:`sm`,variant:`outline-secondary`,onClick:()=>r(e=>!e),children:`필터 토글`})]}),(0,R.jsx)(`div`,{className:W,children:(0,R.jsxs)(M,{variant:`selectable`,selectedId:i,onSelectedIdChange:e=>a(e),searchQuery:e,searchDebounceMs:0,filterOnSearch:n,defaultExpandedIds:[`gis-workspace`],emptyMessage:`일치하는 항목이 없습니다.`,showIndentGuides:!0,children:[(0,R.jsx)(L.Fragment,{children:U.map(e=>I(e,{selectedId:i,showIcons:!0,showBadges:!0}))}),(0,R.jsxs)(N,{itemId:`jsx-node`,label:(0,R.jsx)(`span`,{children:`JSX 커스텀 노드`}),children:[!1,null]})]})})]})}function bt(){let[e,t]=(0,L.useState)(``);return(0,R.jsxs)(`div`,{className:`flex flex-wrap items-start gap-4`,children:[(0,R.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,R.jsx)(`input`,{type:`search`,value:e,onChange:e=>t(e.target.value),placeholder:`SimpleTree 검색...`,"aria-label":`SimpleTree 검색`,className:`h-6.75 rounded-none border border-secondary-border bg-white px-2 text-compact text-secondary-foreground outline-none focus:border-primary`}),(0,R.jsx)(`div`,{className:W,children:(0,R.jsx)(Ye,{variant:`selectable`,items:wt,searchQuery:e,defaultSelectedId:`road`,defaultExpandedIds:[`layers`]})})]}),(0,R.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,R.jsx)(`span`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:`SimpleTree (variant="checkable")`}),(0,R.jsx)(`div`,{className:W,children:(0,R.jsx)(Ye,{variant:`checkable`,items:wt,defaultCheckedIds:[`road`],defaultExpandedIds:[`layers`]})})]})]})}var L,xt,R,z,B,V,H,U,St,W,G,Ct,K,q,J,Y,X,Z,Q,wt,Tt,$,Et;function Dt(){return(Dt=e((()=>{n(),L=r(),xt=ae(),y(),m(),l(),ft(),R=i(),t(),{expect:z,fn:B,userEvent:V,within:H}=__STORYBOOK_MODULE_TEST__,U=[{id:`gis-workspace`,label:`GIS 프로젝트 작업공간`,children:[{id:`vector-layers`,label:`벡터 레이어 (EPSG:5179)`,children:[{id:`road-network`,label:`도로 중심선 네트워크`,badge:`Line`},{id:`building-footprint`,label:`건물 폴리곤 레이어`,badge:`Polygon`},{id:`poi-stations`,label:`관측소 위치 포인트`,badge:`Point`}]},{id:`raster-layers`,label:`래스터 및 배경지도`,children:[{id:`aerial-2026`,label:`항공정사영상_2026`},{id:`dem-elevation`,label:`수치표고모델 (DEM)`,disabled:!0}]}]},{id:`styles-group`,label:`심볼 및 스타일 프리셋`,children:[{id:`graduated-rainfall`,label:`강수량 단계구분 스타일`},{id:`categorized-road`,label:`도로 등급별 분류 스타일`}]}],St=[{size:`sm`,title:`Small (sm)`},{size:`md`,title:`Medium (md - default)`},{size:`lg`,title:`Large (lg)`}],W=`rounded-none border border-secondary-border bg-white p-1.5`,G=`rounded-none border border-secondary-border bg-surface-muted px-2 py-1 text-2xs text-muted-foreground`,Ct={title:`Components/Tree`,component:M,tags:[`autodocs`],parameters:{layout:`padded`},argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`]},variant:{control:`inline-radio`,options:[`default`,`selectable`,`checkable`]},searchDebounceMs:{control:{type:`number`,min:0,max:1e3,step:50}},filterOnSearch:{control:`boolean`},indentSize:{control:{type:`number`,min:8,max:32,step:2}},showIndentGuides:{control:`boolean`}},args:{size:`md`,variant:`default`,searchDebounceMs:180,filterOnSearch:!0,indentSize:16,showIndentGuides:!0,onSelectedIdChange:B(),onCheckedIdsChange:B(),onExpandedIdsChange:B(),onItemClick:B()}},K={args:{variant:`default`,defaultExpandedIds:[`gis-workspace`,`vector-layers`]},render:e=>(0,R.jsx)(`div`,{className:`w-80 ${W}`,children:(0,R.jsx)(M,{...e,children:U.map(e=>I(e,{showIcons:!0}))})}),play:async({canvasElement:e,args:t})=>{let n=H(e);n.getByRole(`treeitem`,{name:/GIS 프로젝트 작업공간/}).focus(),await V.keyboard(`{Escape}`),await V.keyboard(`{ArrowLeft}`),await V.keyboard(`{ArrowDown}`),await V.keyboard(`{ArrowUp}`),await V.keyboard(`{End}`),await V.keyboard(`{ArrowRight}`),await V.keyboard(`{ArrowRight}`),await V.keyboard(`{ArrowRight}`),await V.keyboard(`{ArrowLeft}`),await V.keyboard(`{ArrowLeft}`),await V.keyboard(`{Home}`),await V.keyboard(`{Enter}`),await V.keyboard(` `),await z(t.onItemClick).toHaveBeenCalled();let r=n.getAllByRole(`button`,{name:/Expand|Collapse/});await V.click(r[0])}},q={render:()=>(0,R.jsx)(ht,{}),play:async({canvasElement:e})=>{let t=H(e),n=t.getByRole(`treeitem`,{name:/벡터 레이어/});await z(n).toHaveAttribute(`aria-selected`,`true`);let r=H(n).getByRole(`button`,{name:`Collapse`});await V.click(r),await V.click(H(n).getByRole(`button`,{name:`Expand`}));let i=await t.findByRole(`treeitem`,{name:/건물 폴리곤 레이어/});await V.click(H(i).getByText(/건물 폴리곤 레이어/)),await z(i).toHaveAttribute(`aria-selected`,`true`)}},J={render:()=>(0,R.jsx)(gt,{}),play:async({canvasElement:e})=>{let t=H(e),n=t.getByRole(`treeitem`,{name:/GIS 프로젝트 작업공간/}),r=t.getByRole(`treeitem`,{name:/벡터 레이어/}),i=t.getByRole(`treeitem`,{name:/도로 중심선 네트워크/}),a=t.getByRole(`treeitem`,{name:/래스터 및 배경지도/}),o=t.getByRole(`treeitem`,{name:/항공정사영상_2026/});await z(i).toHaveAttribute(`aria-checked`,`true`),await z(r).toHaveAttribute(`aria-checked`,`mixed`),await z(n).toHaveAttribute(`aria-checked`,`mixed`);let s=t.getByRole(`checkbox`,{name:/벡터 레이어/});await V.click(s),await z(r).toHaveAttribute(`aria-checked`,`true`),await z(t.getByRole(`treeitem`,{name:/건물 폴리곤 레이어/})).toHaveAttribute(`aria-checked`,`true`),await V.click(s),await z(r).toHaveAttribute(`aria-checked`,`false`),await z(i).toHaveAttribute(`aria-checked`,`false`),await z(n).toHaveAttribute(`aria-checked`,`false`),await V.click(H(o).getByText(/항공정사영상_2026/)),await z(o).toHaveAttribute(`aria-checked`,`true`),await z(a).toHaveAttribute(`aria-checked`,`mixed`);let c=t.getByRole(`checkbox`,{name:/래스터 및 배경지도/});await V.click(c),await z(o).toHaveAttribute(`aria-checked`,`false`),await z(a).toHaveAttribute(`aria-checked`,`false`),i.focus(),await V.keyboard(` `),await z(i).toHaveAttribute(`aria-checked`,`true`),await V.click(t.getByRole(`button`,{name:`스타일 체크`})),await z(t.getByTestId(`checked-leaves`)).toHaveTextContent(`graduated-rainfall`),await V.click(t.getByRole(`button`,{name:`스타일 해제`})),await V.click(t.getByRole(`button`,{name:`전체 선택`})),await z(r).toHaveAttribute(`aria-checked`,`true`),await V.click(t.getByRole(`button`,{name:`전체 해제`})),await z(r).toHaveAttribute(`aria-checked`,`false`)}},Y={render:()=>(0,R.jsx)(_t,{})},X={render:()=>(0,R.jsxs)(`div`,{className:`flex flex-col gap-6`,children:[(0,R.jsx)(`div`,{className:`flex flex-wrap items-start gap-4`,children:St.map(({size:e,title:t})=>(0,R.jsxs)(`div`,{className:`flex w-72 flex-col gap-1.5`,children:[(0,R.jsxs)(`span`,{className:`font-sans text-xs font-medium text-muted-foreground`,children:[`Selectable - `,t]}),(0,R.jsx)(`div`,{className:W,children:(0,R.jsx)(M,{size:e,variant:`selectable`,defaultSelectedId:`road-network`,defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:U.map(e=>I(e,{selectedId:`road-network`,showIcons:!0,showBadges:!0}))})})]},`selectable-${e}`))}),(0,R.jsx)(`div`,{className:`flex flex-wrap items-start gap-4`,children:St.map(({size:e,title:t})=>(0,R.jsxs)(`div`,{className:`flex w-72 flex-col gap-1.5`,children:[(0,R.jsxs)(`span`,{className:`font-sans text-xs font-medium text-muted-foreground`,children:[`Checkable - `,t]}),(0,R.jsx)(`div`,{className:W,children:(0,R.jsx)(M,{size:e,variant:`checkable`,defaultCheckedIds:[`road-network`],defaultExpandedIds:[`gis-workspace`,`vector-layers`],children:U.map(e=>I(e,{showIcons:!0,showBadges:!0}))})})]},`checkable-${e}`))})]})},Z={render:()=>(0,R.jsx)(vt,{}),play:async({canvasElement:e})=>{let t=H(e);await V.click(t.getByRole(`button`,{name:`모두 펼치기`})),await z(t.getByRole(`treeitem`,{name:/도로 중심선 네트워크/})).toBeInTheDocument(),await V.click(t.getByRole(`button`,{name:`모두 접기`})),await V.click(t.getByRole(`button`,{name:`스타일 펼치기`})),await z(t.getByRole(`treeitem`,{name:/강수량 단계구분 스타일/})).toBeInTheDocument(),await V.click(t.getByRole(`button`,{name:`스타일 접기`})),await V.click(t.getByRole(`button`,{name:`자동 등록 전체 펼치기`})),await z(t.getByRole(`treeitem`,{name:`자동 등록 자식`})).toBeInTheDocument();let n=t.getByRole(`treeitem`,{name:`지연 로딩 폴더`});await z(n).toHaveAttribute(`aria-expanded`,`true`)}},Q={render:()=>(0,R.jsx)(yt,{}),play:async({canvasElement:e})=>{let t=H(e),n=t.getByRole(`searchbox`,{name:`노드 검색`}),r=t.getAllByRole(`button`,{name:`Collapse`});await V.click(r[0]),await V.clear(n),await V.type(n,`프리셋`),await z(await t.findByRole(`treeitem`,{name:/심볼 및 스타일 프리셋/})).toBeInTheDocument(),await V.clear(n),await V.type(n,`없는항목XYZ`),await z(await t.findByText(`일치하는 항목이 없습니다.`)).toBeInTheDocument(),await V.click(t.getByRole(`button`,{name:`필터 토글`})),await V.clear(n),await V.type(n,`도로`);let i=t.getAllByRole(`button`,{name:`Expand`});await V.click(i[0]),await V.clear(n)}},wt=[{id:`layers`,label:`레이어 목록`,icon:(0,R.jsx)(oe,{className:`size-3.5 text-current`}),children:[{id:`road`,label:`도로망 레이어`,icon:(0,R.jsx)(h,{className:`size-3.5 text-current`})},{id:`water`,label:`수계 레이어`,icon:(0,R.jsx)(h,{className:`size-3.5 text-current`})}]}],Tt=class extends L.Component{state={error:null};static getDerivedStateFromError(e){return{error:e.message}}render(){return this.state.error?(0,R.jsx)(`div`,{"data-testid":this.props.label,children:this.state.error}):this.props.children}},$={render:function(){let[e,t]=(0,L.useState)(!1),n=B();return(0,R.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,R.jsx)(bt,{}),(0,R.jsx)(`div`,{className:`w-80 ${W}`,children:(0,R.jsx)(M,{variant:`selectable`,children:(0,R.jsx)(N,{itemId:`action-item`,label:(0,R.jsx)(He,{text:`액션 포함 아이템`}),actions:(0,R.jsx)(`button`,{type:`button`,onClick:n,children:`행 액션`})})})}),(0,R.jsx)(u,{type:`button`,size:`sm`,variant:`outline-secondary`,onClick:()=>t(!0),children:`Tree 외부 에러 트리거`}),e&&(0,R.jsx)(Tt,{label:`tree-context-error`,children:(0,R.jsx)(N,{itemId:`orphan`,label:`Orphan`})})]})},play:async({canvasElement:e})=>{let t=H(e),n=t.getAllByRole(`treeitem`,{name:/수계 레이어/});await V.click(H(n[0]).getByText(/수계 레이어/)),await z(n[0]).toHaveAttribute(`aria-selected`,`true`),await z(n[1]).toHaveAttribute(`aria-checked`,`false`),await V.click(H(n[1]).getByText(/수계 레이어/)),await z(n[1]).toHaveAttribute(`aria-checked`,`true`);let r=t.getByRole(`button`,{name:`행 액션`});await V.click(r),await V.keyboard(`{Enter}`);let i=t.getByRole(`treeitem`,{name:/액션 포함 아이템/});await z(i).toHaveAttribute(`aria-selected`,`false`);let a=console.error;console.error=B();try{await V.click(t.getByRole(`button`,{name:`Tree 외부 에러 트리거`})),await t.findByTestId(`tree-context-error`)}finally{console.error=a}let o={getId:e=>e.id,getLabel:e=>e.label,getChildren:e=>e.children},s=S(U,`  `,o);await z(s.nodes).toHaveLength(2);let c=S(U,`도로`,o);await z(c.matchedIds.has(`road-network`)).toBe(!0);let l=S(U,`강수량`,{...o,withChildren:(e,t)=>({...e,children:t})});await z(l.matchedIds.has(`graduated-rainfall`)).toBe(!0);let u=(0,xt.renderToString)((0,R.jsx)(Ye,{variant:`checkable`,items:wt}));await z(u).toContain(`레이어 목록`)}},Et=[`Default`,`Selectable`,`Checkable`,`VariantComparison`,`Sizes`,`BulkExpandCollapse`,`SearchFilterAndHighlight`,`SimpleTreeExample`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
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
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <VariantComparisonDemo />,
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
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
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source}}}})))()}Dt();export{Z as BulkExpandCollapse,J as Checkable,K as Default,Q as SearchFilterAndHighlight,q as Selectable,$ as SimpleTreeExample,X as Sizes,Y as VariantComparison,Et as __namedExportsOrder,Ct as default};