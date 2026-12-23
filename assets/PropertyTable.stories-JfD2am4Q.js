import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-BTH7giWA.js";import{l as a,t as o}from"./utils-CXswP1E2.js";import{n as s,t as c}from"./dist-DxSsHBlF.js";import{o as l,s as u}from"./Select-6m8v0AWc.js";import{n as d,t as f}from"./Checkbox-pndiw-cH.js";import{n as p,t as m}from"./TextField-CF8Nirhd.js";import{n as h,t as g}from"./Combobox-B_lmPFvY.js";function ee(e){return e.map((e,t)=>({key:e.key??`col-${t}`,text:e.title,checkbox:e.checkbox,width:e.width,align:e.align,resize:e.resize??!0}))}function te(e,t,n){return e.map((r,i)=>{if(n&&i===e.length-1)return`1fr`;let a=t[r.key]??r.width;return a!==void 0&&a>0?`${a}px`:`1fr`}).join(` `)}function _(e,t){return Number.isFinite(e)&&e>0?e:t}function ne(e,t,n,r){if(e<=0)return{startIndex:0,visibleCount:0,offsetY:0};let i=_(t,1),a=_(r,0),o=Number.isFinite(n)&&n>0?n:0,s=Math.max(0,e*i-a),c=Math.max(Math.floor(Math.min(o,s)/i)-5,0),l=Math.ceil(a/i)+10;return{startIndex:c,visibleCount:Math.min(l,Math.max(e-c,0)),offsetY:c*i}}function re(e,t,n,r,i,a){let o={};return t.forEach((s,c)=>{if(i&&c===t.length-1)return;if(c===n){o[s.key]=r;return}let l=e[s.key];if(l!==void 0){o[s.key]=l;return}let u=a[c]?.offsetWidth;u!==void 0&&(o[s.key]=u)}),o}function ie(e,t,n,r,i,a){let o=n[t];if(!o)return null;let s=_(i,1),c=o.getBoundingClientRect(),l=e-c.left;if(!a||r<2||t>=r-1)return Math.max(s,l);let u=n[r-1];if(!u)return Math.max(s,l);let d=u.getBoundingClientRect().width,f=Math.max(0,d-s),p=Math.max(s,c.width+f);return Math.max(s,Math.min(p,l))}function v(e,t,n){let r=e.dataset.rowIndex;if(r!==void 0){let e=Number(r);if(Number.isInteger(e)&&e>=0)return e}return n+t}function ae(e){return Array.from(e.querySelectorAll(`tbody tr:not([data-empty-row="true"])`))}function oe(e,t,n){ae(e).forEach((e,r)=>{let i=v(e,r,n);e.classList.toggle(`select`,i===t)})}function se(e,t,n){if(!(e.target instanceof Element)||e.target.closest(w))return null;let r=e.target.closest(`tr`);if(!r||!t.contains(r)||r.dataset.emptyRow===`true`)return null;let i=ae(t).indexOf(r);return i===-1?null:v(r,i,n)}function ce(e,t,n){let[r,i]=(0,b.useState)({}),[a,o]=(0,b.useState)(null),s=(0,b.useRef)([]),c=(0,b.useRef)(null),l=(0,b.useRef)(null);return(0,b.useEffect)(()=>()=>{l.current?.()},[]),{customWidths:r,activeResizeIndex:a,colTrackRefs:s,handleResizeStart:(0,b.useCallback)((r,a)=>{a.preventDefault(),a.stopPropagation(),l.current?.(),c.current=r,o(r);let u=a.currentTarget.ownerDocument,d=u.defaultView,f=r=>{let a=c.current;if(a===null)return;let o=ie(r.clientX,a,s.current,e.length,t,n);o!==null&&i(t=>re(t,e,a,o,n,s.current))},p=()=>{c.current=null,o(null),u.removeEventListener(`mousemove`,f),u.removeEventListener(`mouseup`,p),d?.removeEventListener(`blur`,p),l.current=null};l.current=p,u.addEventListener(`mousemove`,f),u.addEventListener(`mouseup`,p),d?.addEventListener(`blur`,p)},[e,t,n])}}function le({tableBodyRef:e,variant:t,selectedRow:n,isControlledSelection:r,rowOffset:i,content:a,virtualRowCount:o,virtualVisibleCount:s,onItemClick:c,onSelectInternal:l}){let u=t===`selectable`?n:-1,d=(0,b.useRef)(null);(0,b.useLayoutEffect)(()=>{let t=e.current;t&&oe(t,u,i)},[e,u,i,a,o,s]),(0,b.useLayoutEffect)(()=>{d.current=n=>{if(t!==`selectable`&&!c)return;let a=e.current;if(!a)return;let o=se(n,a,i);o!==null&&(t===`selectable`&&!r&&l(o),c?.(o))}},[e,t,r,i,c,l]),(0,b.useEffect)(()=>{let t=e.current;if(!t)return;let n=e=>{d.current?.(e)};return t.addEventListener(`click`,n),()=>{t.removeEventListener(`click`,n)}},[e])}function ue({scrollBodyRef:e,scrollHeadRef:t,scrollResizeRef:n,tableBodyRef:r,noScroll:i,tableWidthFixed:a,isVirtualized:o,content:s,virtualRowCount:c,onScrollTopSync:l}){let[u,d]=(0,b.useState)(200),[f,p]=(0,b.useState)(0),[m,h]=(0,b.useState)(0),[g,ee]=(0,b.useState)(!1);return(0,b.useLayoutEffect)(()=>{let s=e.current;if(!s)return;a&&(s.scrollLeft=0,me(0,t,n));let c=()=>{d(s.clientHeight);let e=i?0:Math.max(0,s.offsetWidth-s.clientWidth),t=i||a?0:Math.max(0,s.offsetHeight-s.clientHeight);p(e),h(t),ee(!i&&s.scrollHeight>s.clientHeight),o&&l(s.scrollTop)};c();let u=new ResizeObserver(c);return u.observe(s),r.current&&u.observe(r.current),()=>{u.disconnect()}},[e,t,n,r,i,a,o,s,c,l]),{containerHeight:u,effectiveScrollbarSize:i?0:f,effectiveHorizontalScrollbarSize:i||a?0:m,hasVerticalOverflow:!i&&g}}function de({virtualize:e,range:t}){let{rowCount:n,rowHeight:r,renderRow:i,noData:a}=e;if(n===0)return a?(0,x.jsx)(`tbody`,{children:(0,x.jsx)(`tr`,{"data-empty-row":`true`,children:(0,x.jsx)(`td`,{style:{gridColumn:`1 / -1`,width:`100%`,minHeight:40,position:`relative`,justifyContent:`center`},children:a})})}):null;let o=[];for(let e=0;e<t.visibleCount;e+=1){let n=t.startIndex+e;o.push(i(n,{height:r,overflow:`visible`,transform:`translateY(${t.offsetY}px)`}))}return(0,x.jsx)(`tbody`,{children:o})}function fe({scrollHeadRef:e,visibleHeaders:t,tableWidthFixed:n,headerGridTemplate:r,hasScrollbarGutter:i,columns:a,headerStyle:s,checkProps:c}){return(0,x.jsx)(`div`,{ref:e,inert:!t||void 0,className:o(`areo-prop-table-head-scroll w-full shrink-0 overflow-hidden`,!t&&`invisible h-0 border-b-0`),children:(0,x.jsx)(`table`,{className:o(`areo-prop-table-scroll-header`,!n&&`w-max min-w-full`),style:{gridTemplateColumns:r},children:(0,x.jsx)(`thead`,{children:(0,x.jsxs)(`tr`,{children:[a.map(e=>{let t=typeof e.text==`string`&&e.text.trim()?e.text:`전체 선택`;return(0,x.jsx)(`th`,{style:{...s,justifyContent:e.align?_e[e.align]:void 0,textAlign:e.align?C[e.align]:void 0},children:e.checkbox?(0,x.jsx)(f,{"aria-label":t,checked:c?.checked??!1,indeterminate:c?.indeterminate??!1,disabled:c?.disabled??!1,onCheckedChange:e=>c?.onChange?.(!!e)}):(0,x.jsx)(`span`,{children:e.text})},e.key)}),i&&(0,x.jsx)(`th`,{"data-scrollbar-gutter":`true`,className:`border-t-0 border-r-0 border-l-0 pt-0 pr-0 pb-0 pl-0`})]})})})})}function pe({scrollResizeRef:e,tableWidthFixed:t,gridTemplateColumns:n,verticalScrollbarSize:r,horizontalScrollbarSize:i,columns:a,activeResizeIndex:s,colTrackRefs:c,onResizeStart:l}){return(0,x.jsx)(`div`,{ref:e,style:{right:r,bottom:i},className:`pointer-events-none absolute top-0 left-0 z-20 overflow-hidden`,children:(0,x.jsx)(`div`,{className:o(`grid h-full`,t?`w-full`:`w-max min-w-full`),style:{gridTemplateColumns:n},children:a.map((e,t)=>{let n=e.resize&&t!==a.length-1;return(0,x.jsx)(`div`,{ref:e=>(c.current[t]=e,()=>{c.current[t]===e&&(c.current[t]=null)}),className:`relative h-full`,children:n&&(0,x.jsx)(`button`,{type:`button`,tabIndex:-1,"aria-label":`컬럼 너비 조절`,onMouseDown:e=>l(t,e),className:o(`areo-prop-table-resize-handle pointer-events-auto absolute top-0 -right-1 bottom-0 z-10 block w-1.75 cursor-ew-resize border-t-0 border-r-0 border-b-0 border-l-0 pt-0 pr-0 pb-0 pl-0 transition-colors focus-visible:outline-none`,s===t?`bg-resizable-background/30`:`bg-transparent hover:bg-resizable-background/20 active:bg-resizable-background/30`)})},`resize-track-${e.key}`)})})})}function me(e,t,n){t.current&&(t.current.scrollLeft=e),n.current&&(n.current.scrollLeft=e)}function he(e){return e.isVirtualized?e.virtualRowCount<=0?{gridTemplateColumns:e.gridTemplateColumns,position:`relative`,height:`auto`}:{gridTemplateColumns:e.gridTemplateColumns,gridAutoRows:`${e.safeVirtualRowHeight}px`,alignContent:`start`,position:`relative`,height:e.virtualRowCount*e.safeVirtualRowHeight}:{gridTemplateColumns:e.gridTemplateColumns}}function y({headers:e,visibleHeaders:t=!0,minCellWidth:n=60,content:r,virtualize:i,tableWidthFixed:a=!0,noScroll:s=!1,headerStyle:c,variant:l=`default`,striped:u=!1,resizableColumn:d=!0,onItemClick:f,selectIndex:p,style:m,className:h,checkProps:g,ref:re,...ie}){let v=(0,b.useMemo)(()=>ee(e),[e]),[ae,oe]=(0,b.useState)(p??-1),[se,y]=(0,b.useState)(0),S=p!==void 0,_e=p??ae,C=(0,b.useRef)(null),w=(0,b.useRef)(null),T=(0,b.useRef)(null),E=(0,b.useRef)(null),D=!r&&!!i,O=i?.rowCount??0,k=i?.rowHeight??0,ve=_(k,1),{containerHeight:A,effectiveScrollbarSize:j,effectiveHorizontalScrollbarSize:M,hasVerticalOverflow:N}=ue({scrollBodyRef:T,scrollHeadRef:C,scrollResizeRef:w,tableBodyRef:E,noScroll:s,tableWidthFixed:a,isVirtualized:D,content:r,virtualRowCount:O,onScrollTopSync:y}),P=(0,b.useMemo)(()=>D?ne(O,k,se,A):{startIndex:0,visibleCount:0,offsetY:0},[D,O,k,se,A]),{customWidths:F,activeResizeIndex:ye,colTrackRefs:I,handleResizeStart:L}=ce(v,n,a);le({tableBodyRef:E,variant:l,selectedRow:_e,isControlledSelection:S,rowOffset:D?P.startIndex:0,content:r,virtualRowCount:O,virtualVisibleCount:P.visibleCount,onItemClick:f,onSelectInternal:oe});let R=e=>{let t=e.currentTarget;me(t.scrollLeft,C,w),D&&y(t.scrollTop)},z=te(v,F,a),B=j>0,V=B?`${z} ${j}px`:z,H=he({gridTemplateColumns:z,isVirtualized:D,virtualRowCount:O,safeVirtualRowHeight:ve}),U=N&&(!D||P.startIndex+P.visibleCount>=O),W=!D&&typeof r==`function`?r():r,G=u&&D&&P.startIndex%2==1?`odd`:void 0;return(0,x.jsxs)(`div`,{ref:re,style:m,className:o(ge({variant:l,striped:u}),s&&`border-b-0`,h),...ie,children:[(0,x.jsx)(fe,{scrollHeadRef:C,visibleHeaders:t,tableWidthFixed:a,headerGridTemplate:V,hasScrollbarGutter:B,columns:v,headerStyle:c,checkProps:g}),(0,x.jsx)(`div`,{ref:T,onScroll:R,className:o(`areo-prop-table-scroll-body min-h-0 w-full flex-1 bg-table-bg`,a?`overflow-x-hidden`:`overflow-x-auto`,s?`h-auto overflow-y-hidden`:`overflow-y-scroll`),children:(0,x.jsxs)(`table`,{ref:E,"data-hide-last-row-border":U||void 0,"data-striped-offset":G,className:o(`areo-prop-table`,!a&&`w-max min-w-full`,U&&`[&_tbody_tr:last-child>td]:border-b-0 [&_tbody_tr:last-child>th]:border-b-0`),style:H,children:[!D&&W,D&&i&&(0,x.jsx)(de,{virtualize:i,range:P})]})}),d&&(0,x.jsx)(pe,{scrollResizeRef:w,tableWidthFixed:a,gridTemplateColumns:z,verticalScrollbarSize:j,horizontalScrollbarSize:M,columns:v,activeResizeIndex:ye,colTrackRefs:I,onResizeStart:L})]})}var b,x,S,ge,_e,C,w;function T(){return(T=e((()=>{b=r(),s(),a(),d(),x=i(),S={width:`100%`,margin:0,height:40,lineHeight:`40px`,textAlign:`center`,color:`var(--areo-muted-foreground, #666666)`,fontSize:12},ge=c(`areo-property-table relative box-border flex w-full flex-col overflow-hidden border-t border-r border-b border-l border-table-border bg-table-bg font-sans text-xs text-secondary-foreground select-none`,{variants:{variant:{default:``,selectable:`is-selectable`},striped:{true:`is-striped`,false:``}},defaultVariants:{variant:`default`,striped:!1}}),_e={left:`flex-start`,center:`center`,right:`flex-end`},C={left:`left`,center:`center`,right:`right`},w=`.areo-checkbox, [role="checkbox"], [role="combobox"], [role="switch"], input, select, textarea, button, label, a[href]`})))()}function E(){return new Promise(e=>{globalThis.requestAnimationFrame(()=>{e()})})}function D(e){let[t,n]=(0,A.useState)(1),r=e.striped??!0;return(0,j.jsxs)(`div`,{className:`flex flex-col gap-4 font-sans text-xs`,children:[(0,j.jsxs)(`div`,{"data-testid":`striped-default`,className:`flex flex-col gap-1.5`,children:[(0,j.jsx)(`span`,{className:`text-muted-foreground`,children:`기본 줄무늬 (variant="default", striped)`}),(0,j.jsx)(y,{...e,headers:V,variant:`default`,striped:r,style:{height:160},content:(0,j.jsx)(`tbody`,{children:H.map(e=>(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.name})}),(0,j.jsx)(`td`,{className:`justify-center text-muted-foreground`,children:(0,j.jsx)(`span`,{children:e.type})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.value})})]},e.id))})})]}),(0,j.jsxs)(`div`,{"data-testid":`striped-selectable`,className:`flex flex-col gap-1.5`,children:[(0,j.jsxs)(`div`,{className:`flex items-center justify-between text-muted-foreground`,children:[(0,j.jsx)(`span`,{children:`행 선택 + 줄무늬 (variant="selectable", striped)`}),(0,j.jsxs)(`span`,{className:`font-medium text-primary`,children:[`선택된 행 인덱스: `,t]})]}),(0,j.jsx)(y,{...e,headers:V,variant:`selectable`,striped:r,selectIndex:t,onItemClick:t=>{n(t),e.onItemClick?.(t)},style:{height:160},content:(0,j.jsx)(`tbody`,{children:H.map((e,t)=>(0,j.jsxs)(`tr`,{"data-row-index":t,children:[(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.name})}),(0,j.jsx)(`td`,{className:`justify-center`,children:(0,j.jsx)(`span`,{children:e.type})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.value})})]},e.id))})})]})]})}function O(e){let[t,n]=(0,A.useState)(1);return(0,j.jsxs)(`div`,{className:`flex flex-col gap-2 font-sans text-xs`,children:[(0,j.jsxs)(`div`,{className:`flex items-center justify-between text-muted-foreground`,children:[(0,j.jsx)(`span`,{children:`행을 클릭하여 선택 상태를 확인하세요.`}),(0,j.jsxs)(`span`,{className:`font-medium text-primary`,children:[`선택된 행 인덱스: `,t]})]}),(0,j.jsx)(y,{...e,headers:V,variant:`selectable`,selectIndex:t,onItemClick:t=>{n(t),e.onItemClick?.(t)},style:{height:180},content:(0,j.jsx)(`tbody`,{children:H.map((e,t)=>(0,j.jsxs)(`tr`,{"data-row-index":t,children:[(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.name})}),(0,j.jsx)(`td`,{className:`justify-center`,children:(0,j.jsx)(`span`,{children:e.type})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.value})})]},e.id))})})]})}function k(e){let[t,n]=(0,A.useState)(()=>new Set([`layer_id`,`srid`])),r=t.size===H.length,i=t.size>0&&t.size<H.length,a=()=>{n(e=>e.size===H.length?new Set:new Set(H.map(e=>e.id)))},o=e=>{n(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},s=[{key:`check`,title:``,checkbox:!0,width:32,align:`center`,resize:!1},{key:`prop`,title:`필드명`,width:160},{key:`value`,title:`기본값`}];return(0,j.jsx)(y,{...e,headers:s,variant:`selectable`,style:{height:180},checkProps:{checked:r,indeterminate:i,onChange:a},content:(0,j.jsx)(`tbody`,{children:H.map(e=>{let n=t.has(e.id);return(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`td`,{className:`justify-center`,children:(0,j.jsx)(f,{"aria-label":`${e.name} 선택`,checked:n,onCheckedChange:()=>o(e.id)})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.name})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.value})})]},e.id)})})})}function ve(){let[e,t]=(0,A.useState)([{key:`strokeColor`,label:`선 색상`,value:`#2190FF`},{key:`strokeWidth`,label:`선 두께 (px)`,value:`2.5`},{key:`labelField`,label:`라벨 필드`,value:`ROAD_NAME`},{key:`opacity`,label:`불투명도 (%)`,value:`85`}]),n=(e,n)=>{t(t=>t.map((t,r)=>r===e?{...t,value:n}:t))},r=[{key:`label`,title:`심볼 속성`,width:160},{key:`value`,title:`설정값`}],i=[{title:`ROAD_NAME`,value:`ROAD_NAME`},{title:`ROAD_CODE`,value:`ROAD_CODE`}],a=[{label:`0`,value:`0`},{label:`1`,value:`1`},{label:`2`,value:`2`},{label:`2.5`,value:`2.5`},{label:`3`,value:`3`}];return(0,j.jsx)(y,{headers:r,visibleHeaders:!1,noScroll:!0,content:(0,j.jsx)(`tbody`,{children:e.map((e,t)=>(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`th`,{scope:`row`,children:(0,j.jsx)(`span`,{children:e.label})}),(0,j.jsxs)(`td`,{className:`relative pt-0 pr-0 pb-0 pl-0`,children:[e.key===`labelField`&&(0,j.jsx)(l,{className:`h-full w-full`,size:`sm`,variant:`ghost`,items:i,value:e.value,onValueChange:e=>n(t,e)}),e.key===`strokeWidth`&&(0,j.jsx)(g,{className:`h-full w-full [&>input]:h-full`,size:`sm`,variant:`outline-ghost`,items:a,value:e.value,onValueChange:e=>n(t,e??``)}),e.key!==`labelField`&&e.key!==`strokeWidth`&&(0,j.jsx)(m,{variant:`outline-ghost`,className:`h-full`,wrapperClassName:`h-full`,size:`sm`,clearable:!0,value:e.value,onChange:e=>n(t,e.target.value)})]})]},e.key))})})}var A,j,M,N,P,F,ye,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$,be;function xe(){return(xe=e((()=>{n(),A=r(),d(),h(),T(),u(),p(),j=i(),t(),{expect:M,fireEvent:N,fn:P,userEvent:F,waitFor:ye,within:I}=__STORYBOOK_MODULE_TEST__,L=`컬럼 너비 조절`,R=`.areo-prop-table-scroll-body`,z=`table.areo-prop-table`,B={title:`Components/PropertyTable`,component:y,tags:[`autodocs`],args:{striped:!1,onItemClick:P()},parameters:{layout:`centered`},argTypes:{variant:{control:`radio`,options:[`default`,`selectable`],description:`테이블 행 선택 가능 여부 및 호버 스타일 변형입니다.`},striped:{control:`boolean`,description:`짝수/홀수 행 배경색 교차(줄무늬) 표시 여부입니다.`},visibleHeaders:{control:`boolean`,description:`상단 컬럼 헤더 표시 여부입니다.`},resizableColumn:{control:`boolean`,description:`마우스 드래그를 통한 컬럼 너비 조절 허용 여부입니다.`},tableWidthFixed:{control:`boolean`,description:"마지막 컬럼을 `1fr`로 고정하여 가로 스크롤을 숨길지 여부입니다."},noScroll:{control:`boolean`,description:`세로 스크롤바를 비활성화하고 내용 높이에 맞출지 여부입니다.`},minCellWidth:{control:`number`,description:`컬럼 리사이징 시 허용되는 최소 셀 너비(px)입니다.`}},decorators:[e=>(0,j.jsx)(`div`,{className:`w-150`,children:(0,j.jsx)(e,{})})]},V=[{key:`prop`,title:`속성명`,width:160},{key:`type`,title:`타입`,width:120,align:`center`},{key:`value`,title:`값`}],H=[{id:`layer_id`,name:`레이어 ID`,type:`String`,value:`L_ROAD_LINK_2026`},{id:`srid`,name:`좌표계 (SRID)`,type:`Integer`,value:`5186`},{id:`geom_type`,name:`지오메트리`,type:`Geometry`,value:`MultiLineString`},{id:`feature_cnt`,name:`객체 수`,type:`Integer`,value:`14,820`},{id:`min_zoom`,name:`최소 줌 레벨`,type:`Double`,value:`10.0`},{id:`max_zoom`,name:`최대 줌 레벨`,type:`Double`,value:`19.5`},{id:`visible`,name:`화면 표시`,type:`Boolean`,value:`true`},{id:`editable`,name:`편집 가능`,type:`Boolean`,value:`false`}],U={args:{headers:V,variant:`default`,striped:!1,visibleHeaders:!0,resizableColumn:!0,tableWidthFixed:!0,noScroll:!1,style:{height:180},content:(0,j.jsx)(`tbody`,{children:H.map(e=>(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.name})}),(0,j.jsx)(`td`,{className:`justify-center text-muted-foreground`,children:(0,j.jsx)(`span`,{children:e.type})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.value})})]},e.id))})},play:async({canvasElement:e})=>{await E();let t=I(e).getAllByRole(`button`,{name:L}),n=t[0],r=t[1],i=n.parentElement?.getBoundingClientRect().left??n.getBoundingClientRect().left;await N.mouseDown(n,{clientX:i+160}),await N.mouseMove(document.body,{clientX:i+20}),await N.mouseMove(document.body,{clientX:i+220}),await N.mouseUp(document.body);let a=(r.parentElement?.nextElementSibling)?.getBoundingClientRect().right??i+580;await N.mouseDown(r,{clientX:r.getBoundingClientRect().left}),await N.mouseMove(document.body,{clientX:a-10}),await N.mouseMove(document.body,{clientX:a-140}),await N.mouseUp(document.body);let o=e.querySelector(R);await M(o).not.toBeNull(),o&&await N.scroll(o,{target:{scrollTop:40,scrollLeft:10}})}},W={args:{striped:!0},render:e=>(0,j.jsx)(D,{...e}),play:async({canvasElement:e,args:t})=>{let n=I(e),r=n.getByTestId(`striped-default`),i=n.getByTestId(`striped-selectable`);await M(r.querySelector(`.areo-property-table`)).toHaveClass(`is-striped`),await M(i.querySelector(`.areo-property-table`)).toHaveClass(`is-striped`,`is-selectable`);let a=I(i).getByText(`객체 수`);await F.click(a),await M(t.onItemClick).toHaveBeenCalledWith(3),await M(I(i).getByText(`선택된 행 인덱스: 3`)).toBeInTheDocument(),await M(a.closest(`tr`)).toHaveClass(`select`)}},G={args:{headers:[{key:`prop`,title:`속성명`,width:220},{key:`type`,title:`타입`,width:220,align:`right`},{key:`value`,title:`값`,width:260}],tableWidthFixed:!1,style:{height:150},content:()=>(0,j.jsx)(`tbody`,{children:H.slice(0,4).map(e=>(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.name})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.type})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.value})})]},e.id))})},play:async({canvasElement:e})=>{let t=I(e).getAllByRole(`button`,{name:L}),n=t[0].getBoundingClientRect();await N.mouseDown(t[0],{clientX:n.left}),await N.mouseMove(document,{clientX:n.left+25}),await N.mouseUp(document)}},K={args:{headers:[{key:`header`,title:``,width:160},{key:`col2`,title:``,width:200},{key:`col3`,title:``}],visibleHeaders:!1,resizableColumn:!0,tableWidthFixed:!0,noScroll:!1,style:{height:180},content:(0,j.jsx)(`tbody`,{children:H.map(e=>(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`th`,{scope:`row`,children:(0,j.jsx)(`span`,{children:e.name})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.type})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.value})})]},e.id))})}},q={render:e=>(0,j.jsx)(O,{...e}),play:async({canvasElement:e,args:t})=>{let n=I(e);await F.click(n.getByText(`지오메트리`)),await M(t.onItemClick).toHaveBeenCalledWith(2),await M(n.getByText(`선택된 행 인덱스: 2`)).toBeInTheDocument()}},J={render:e=>(0,j.jsx)(k,{...e}),play:async({canvasElement:e})=>{let t=I(e),n=t.getByRole(`checkbox`,{name:`전체 선택`});await F.click(n);let r=t.getByRole(`checkbox`,{name:`레이어 ID 선택`});await F.click(r),await F.click(t.getByText(`좌표계 (SRID)`))}},Y={args:{striped:!0},render:e=>{let t=[{key:`seq`,title:`FID`,width:80,align:`right`},{key:`code`,title:`행정구역코드`,width:140,align:`center`},{key:`name`,title:`명칭`}];return(0,j.jsxs)(`div`,{className:`flex flex-col gap-2 font-sans text-xs`,children:[(0,j.jsx)(`span`,{className:`text-muted-foreground`,children:`가상 스크롤 렌더링 (28px 고정 행 높이, striped 오프셋 보정)`}),(0,j.jsx)(y,{...e,headers:t,variant:`selectable`,style:{height:220},virtualize:{rowCount:200,rowHeight:28,renderRow:(e,t)=>(0,j.jsxs)(`tr`,{style:t,children:[(0,j.jsx)(`td`,{className:`justify-end font-mono text-muted-foreground`,style:t,children:(0,j.jsx)(`span`,{children:e+1})}),(0,j.jsx)(`td`,{className:`justify-center font-mono`,style:t,children:(0,j.jsx)(`span`,{children:`41135${String(e%999).padStart(3,`0`)}`})}),(0,j.jsx)(`td`,{style:t,children:(0,j.jsx)(`span`,{children:`성남시 분당구 공간객체 #${e+1}`})})]},e)}})]})},play:async({canvasElement:e})=>{let t=e.querySelector(R),n=e.querySelector(z);await M(t).not.toBeNull(),await M(n).not.toBeNull(),await M(n).not.toHaveAttribute(`data-striped-offset`),t&&await N.scroll(t,{target:{scrollTop:560}}),await ye(async()=>{await M(n).toHaveAttribute(`data-striped-offset`,`odd`)})}},X={render:()=>(0,j.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,j.jsx)(y,{headers:V,noScroll:!0,virtualize:{rowCount:0,rowHeight:28,renderRow:()=>null,noData:(0,j.jsx)(`p`,{style:S,children:`표시할 속성 데이터가 없습니다.`})}}),(0,j.jsx)(y,{headers:V,noScroll:!0,virtualize:{rowCount:0,rowHeight:28,renderRow:()=>null}})]})},Z={render:()=>(0,j.jsx)(ve,{})},Q={args:{headers:[{title:`선택`,checkbox:!0,width:48,align:`center`},{title:`키 없음(0)`,width:0},{title:`값`}],resizableColumn:!1,headerStyle:{backgroundColor:`#f8fafc`},checkProps:{checked:!1,disabled:!0},style:{height:150},content:(0,j.jsx)(`tbody`,{children:H.slice(0,4).map(e=>(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`td`,{}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.name})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:e.value})})]},e.id))})},play:async({canvasElement:e})=>{let t=e.querySelector(R);await M(t).not.toBeNull(),t&&await N.scroll(t,{target:{scrollTop:24,scrollLeft:8}})}},$={render:()=>(0,j.jsxs)(`div`,{className:`flex flex-col gap-4`,children:[(0,j.jsx)(y,{headers:V,variant:`selectable`,style:{height:140},virtualize:{rowCount:0,rowHeight:28,renderRow:()=>null,noData:(0,j.jsx)(`p`,{style:S,children:`빈 행 클릭 테스트`})}}),(0,j.jsx)(y,{headers:V,variant:`selectable`,style:{height:140},content:(0,j.jsxs)(j.Fragment,{children:[(0,j.jsx)(`tbody`,{children:(0,j.jsxs)(`tr`,{"data-row-index":`invalid`,children:[(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:`잘못된 인덱스 행`})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:`String`})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:`val`})})]})}),(0,j.jsx)(`tfoot`,{children:(0,j.jsxs)(`tr`,{children:[(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:`푸터 행`})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:`-`})}),(0,j.jsx)(`td`,{children:(0,j.jsx)(`span`,{children:`-`})})]})})]})})]}),play:async({canvasElement:e})=>{let t=I(e);await F.click(t.getByText(`빈 행 클릭 테스트`));let n=t.getByText(`잘못된 인덱스 행`),r=n.firstChild;r&&r.dispatchEvent(new MouseEvent(`click`,{bubbles:!0})),await F.click(n),await F.click(t.getByText(`푸터 행`))}},be=[`Default`,`Striped`,`UnfixedWidthAndFunctionContent`,`BodyRowHeader`,`Selectable`,`WithCheckboxHeader`,`VirtualizedRows`,`EmptyNoData`,`InlineEditableCells`,`NonResizableAndHeaderOptions`,`SelectableEdgeBranches`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    headers: BASIC_HEADERS,
    variant: 'default',
    striped: false,
    visibleHeaders: true,
    resizableColumn: true,
    tableWidthFixed: true,
    noScroll: false,
    style: { height: 180 },
    content: (
      <tbody>
        {SAMPLE_PROPERTIES.map(item => (
          <tr key={item.id}>
            <td>
              <span>{item.name}</span>
            </td>
            <td className="justify-center text-muted-foreground">
              <span>{item.type}</span>
            </td>
            <td>
              <span>{item.value}</span>
            </td>
          </tr>
        ))}
      </tbody>
    ),
  },
  play: async ({ canvasElement }) => {
    await waitNextFrame();
    const canvas = within(canvasElement);
    const handles = canvas.getAllByRole('button', { name: RESIZE_HANDLE_NAME });
    const firstHandle = handles[0];
    const secondHandle = handles[1];

    const firstTrack = firstHandle.parentElement;
    const firstTrackLeft =
      firstTrack?.getBoundingClientRect().left ??
      firstHandle.getBoundingClientRect().left;

    // 1) 첫 번째 컬럼 드래그: 최소 너비 미만(클램핑) -> 정상 확장
    await fireEvent.mouseDown(firstHandle, { clientX: firstTrackLeft + 160 });
    await fireEvent.mouseMove(document.body, { clientX: firstTrackLeft + 20 });
    await fireEvent.mouseMove(document.body, { clientX: firstTrackLeft + 220 });
    await fireEvent.mouseUp(document.body);

    // 2) 마지막 직전 컬럼 드래그: 마지막 컬럼 최소 너비 보호 클램핑 -> 정상 이동
    const secondTrack = secondHandle.parentElement;
    const nextTrack = secondTrack?.nextElementSibling;
    const nextRight =
      nextTrack?.getBoundingClientRect().right ?? firstTrackLeft + 580;

    await fireEvent.mouseDown(secondHandle, {
      clientX: secondHandle.getBoundingClientRect().left,
    });
    await fireEvent.mouseMove(document.body, { clientX: nextRight - 10 });
    await fireEvent.mouseMove(document.body, { clientX: nextRight - 140 });
    await fireEvent.mouseUp(document.body);

    // 3) 스크롤 동기화 이벤트 발생
    const scrollBody = canvasElement.querySelector(SCROLL_BODY_SELECTOR);
    await expect(scrollBody).not.toBeNull();
    if (scrollBody) {
      await fireEvent.scroll(scrollBody, {
        target: { scrollTop: 40, scrollLeft: 10 },
      });
    }
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    striped: true,
  },
  render: args => <StripedTableDemo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    const defaultSection = canvas.getByTestId('striped-default');
    const selectableSection = canvas.getByTestId('striped-selectable');

    await expect(
      defaultSection.querySelector('.areo-property-table'),
    ).toHaveClass('is-striped');
    await expect(
      selectableSection.querySelector('.areo-property-table'),
    ).toHaveClass('is-striped', 'is-selectable');

    // 짝수(줄무늬) 행 클릭 시 선택 스타일(.select)이 정상 적용되는지 검증
    const targetCell = within(selectableSection).getByText('객체 수');
    await userEvent.click(targetCell);

    await expect(args.onItemClick).toHaveBeenCalledWith(3);
    await expect(
      within(selectableSection).getByText('선택된 행 인덱스: 3'),
    ).toBeInTheDocument();
    await expect(targetCell.closest('tr')).toHaveClass('select');
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    headers: [
      { key: 'prop', title: '속성명', width: 220 },
      { key: 'type', title: '타입', width: 220, align: 'right' },
      { key: 'value', title: '값', width: 260 },
    ],
    tableWidthFixed: false,
    style: { height: 150 },
    content: () => (
      <tbody>
        {SAMPLE_PROPERTIES.slice(0, 4).map(item => (
          <tr key={item.id}>
            <td>
              <span>{item.name}</span>
            </td>
            <td>
              <span>{item.type}</span>
            </td>
            <td>
              <span>{item.value}</span>
            </td>
          </tr>
        ))}
      </tbody>
    ),
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const handles = canvas.getAllByRole('button', { name: RESIZE_HANDLE_NAME });
    const rect = handles[0].getBoundingClientRect();

    await fireEvent.mouseDown(handles[0], { clientX: rect.left });
    await fireEvent.mouseMove(document, { clientX: rect.left + 25 });
    await fireEvent.mouseUp(document);
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    headers: [
      { key: 'header', title: '', width: 160 },
      { key: 'col2', title: '', width: 200 },
      { key: 'col3', title: '' },
    ],
    visibleHeaders: false,
    resizableColumn: true,
    tableWidthFixed: true,
    noScroll: false,
    style: { height: 180 },
    content: (
      <tbody>
        {SAMPLE_PROPERTIES.map(item => (
          <tr key={item.id}>
            <th scope="row">
              <span>{item.name}</span>
            </th>
            <td>
              <span>{item.type}</span>
            </td>
            <td>
              <span>{item.value}</span>
            </td>
          </tr>
        ))}
      </tbody>
    ),
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: args => <SelectableTableDemo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText('지오메트리'));
    await expect(args.onItemClick).toHaveBeenCalledWith(2);
    await expect(canvas.getByText('선택된 행 인덱스: 2')).toBeInTheDocument();
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: args => <CheckboxHeaderTableDemo {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 1) 상단 전체 선택 체크박스 클릭
    const selectAllCheckbox = canvas.getByRole('checkbox', {
      name: '전체 선택',
    });
    await userEvent.click(selectAllCheckbox);

    // 2) 행 내부 체크박스 클릭 -> 행 선택(onItemClick) 차단 분기
    const rowCheckbox = canvas.getByRole('checkbox', {
      name: '레이어 ID 선택',
    });
    await userEvent.click(rowCheckbox);

    // 3) 행 텍스트 클릭 -> 비제어 행 선택(!isControlledSelection) 분기
    await userEvent.click(canvas.getByText('좌표계 (SRID)'));
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    striped: true,
  },
  render: args => {
    const rowCount = 200;
    const headers: PropTableHeader[] = [
      { key: 'seq', title: 'FID', width: 80, align: 'right' },
      { key: 'code', title: '행정구역코드', width: 140, align: 'center' },
      { key: 'name', title: '명칭' },
    ];

    return (
      <div className="flex flex-col gap-2 font-sans text-xs">
        <span className="text-muted-foreground">
          가상 스크롤 렌더링 (28px 고정 행 높이, striped 오프셋 보정)
        </span>
        <PropertyTable
          {...args}
          headers={headers}
          variant="selectable"
          style={{ height: 220 }}
          virtualize={{
            rowCount,
            rowHeight: 28,
            renderRow: (rowIdx, rowStyle) => (
              <tr key={rowIdx} style={rowStyle}>
                <td
                  className="justify-end font-mono text-muted-foreground"
                  style={rowStyle}
                >
                  <span>{rowIdx + 1}</span>
                </td>
                <td className="justify-center font-mono" style={rowStyle}>
                  <span>{\`41135\${String(rowIdx % 999).padStart(3, '0')}\`}</span>
                </td>
                <td style={rowStyle}>
                  <span>{\`성남시 분당구 공간객체 #\${rowIdx + 1}\`}</span>
                </td>
              </tr>
            ),
          }}
        />
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const scrollBody = canvasElement.querySelector(SCROLL_BODY_SELECTOR);
    const tableBody = canvasElement.querySelector(TABLE_BODY_SELECTOR);

    await expect(scrollBody).not.toBeNull();
    await expect(tableBody).not.toBeNull();

    // 초기 startIndex=0(짝수) -> data-striped-offset 미적용
    await expect(tableBody).not.toHaveAttribute('data-striped-offset');

    // scrollTop=560 -> startIndex=15(홀수) -> data-striped-offset="odd" 적용 검증
    if (scrollBody) {
      await fireEvent.scroll(scrollBody, { target: { scrollTop: 560 } });
    }
    await waitFor(async () => {
      await expect(tableBody).toHaveAttribute('data-striped-offset', 'odd');
    });
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-4">
      <PropertyTable
        headers={BASIC_HEADERS}
        noScroll
        virtualize={{
          rowCount: 0,
          rowHeight: 28,
          renderRow: () => null,
          noData: <p style={NoDataStyle}>표시할 속성 데이터가 없습니다.</p>,
        }}
      />
      <PropertyTable
        headers={BASIC_HEADERS}
        noScroll
        virtualize={{
          rowCount: 0,
          rowHeight: 28,
          renderRow: () => null,
        }}
      />
    </div>
  ),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <InlineEditableCellsDemo />,
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    headers: [
      { title: '선택', checkbox: true, width: 48, align: 'center' },
      { title: '키 없음(0)', width: 0 },
      { title: '값' },
    ],
    resizableColumn: false,
    headerStyle: { backgroundColor: '#f8fafc' },
    checkProps: {
      checked: false,
      disabled: true,
    },
    style: { height: 150 },
    content: (
      <tbody>
        {SAMPLE_PROPERTIES.slice(0, 4).map(item => (
          <tr key={item.id}>
            <td />
            <td>
              <span>{item.name}</span>
            </td>
            <td>
              <span>{item.value}</span>
            </td>
          </tr>
        ))}
      </tbody>
    ),
  },
  play: async ({ canvasElement }) => {
    const scrollBody = canvasElement.querySelector(SCROLL_BODY_SELECTOR);
    await expect(scrollBody).not.toBeNull();
    if (scrollBody) {
      await fireEvent.scroll(scrollBody, {
        target: { scrollTop: 24, scrollLeft: 8 },
      });
    }
  },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-4">
      <PropertyTable
        headers={BASIC_HEADERS}
        variant="selectable"
        style={{ height: 140 }}
        virtualize={{
          rowCount: 0,
          rowHeight: 28,
          renderRow: () => null,
          noData: <p style={NoDataStyle}>빈 행 클릭 테스트</p>,
        }}
      />
      <PropertyTable
        headers={BASIC_HEADERS}
        variant="selectable"
        style={{ height: 140 }}
        content={
          <>
            <tbody>
              <tr data-row-index="invalid">
                <td>
                  <span>잘못된 인덱스 행</span>
                </td>
                <td>
                  <span>String</span>
                </td>
                <td>
                  <span>val</span>
                </td>
              </tr>
            </tbody>
            <tfoot>
              <tr>
                <td>
                  <span>푸터 행</span>
                </td>
                <td>
                  <span>-</span>
                </td>
                <td>
                  <span>-</span>
                </td>
              </tr>
            </tfoot>
          </>
        }
      />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 1) emptyRow 클릭 (tr.dataset.emptyRow === 'true')
    await userEvent.click(canvas.getByText('빈 행 클릭 테스트'));

    // 2) Text 노드 직접 클릭 (!(e.target instanceof Element))
    const rowTextEl = canvas.getByText('잘못된 인덱스 행');
    const textNode = rowTextEl.firstChild;
    if (textNode) {
      textNode.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    }

    // 3) 잘못된 data-row-index 행 클릭 -> domIndex 폴백
    await userEvent.click(rowTextEl);

    // 4) tfoot 내부 tr 클릭 -> getSelectableRows 미포함(domIndex === -1)
    await userEvent.click(canvas.getByText('푸터 행'));
  },
}`,...$.parameters?.docs?.source}}}})))()}xe();export{K as BodyRowHeader,U as Default,X as EmptyNoData,Z as InlineEditableCells,Q as NonResizableAndHeaderOptions,q as Selectable,$ as SelectableEdgeBranches,W as Striped,G as UnfixedWidthAndFunctionContent,Y as VirtualizedRows,J as WithCheckboxHeader,be as __namedExportsOrder,B as default};