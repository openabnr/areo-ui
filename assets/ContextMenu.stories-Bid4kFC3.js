import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{n,t as r}from"./runtime-C_luqans.js";import{g as i,n as a}from"./iframe-DtYc1HNm.js";import{l as o,t as s}from"./utils-CXswP1E2.js";import{r as ee,t as c}from"./useRenderElement-aaOdJYuO.js";import{n as l}from"./owner-CxXjM2SM.js";import{n as u,t as te}from"./useMergedRef-B0nejuJc.js";import{n as d,t as ne}from"./createLucideIcon-Dm25B9DH.js";import{n as re,t as f}from"./check-DBJlg8OQ.js";import{n as ie,t as p}from"./chevron-right-C80YHIg5.js";import{A as m,B as ae,C as h,D as g,E as oe,F as _,G as v,H as y,I as b,J as x,K as se,L as ce,M as le,N as ue,O as de,P as fe,Q as pe,R as me,S as he,T as ge,U as _e,V as ve,W as ye,X as be,Y as xe,Z as Se,_ as Ce,a as we,b as Te,c as Ee,g as De,h as Oe,i as ke,j as Ae,k as je,l as Me,m as Ne,n as Pe,o as Fe,p as Ie,q as Le,r as Re,s as ze,t as Be,u as Ve,v as He,w as Ue,x as We,y as Ge,z as Ke}from"./MenuSubmenuTrigger-BGjZN_iD.js";import{n as qe,t as Je}from"./layers-C1U8aIpj.js";import{n as Ye,t as S}from"./trash-B2HdTbhM.js";import{t as Xe}from"./addEventListener-zMRJzP0y.js";import{pt as Ze,ut as Qe}from"./usePositioner-DXReqs6S.js";import{A as $e,M as et,O as tt,a as nt,f as rt,i as it,r as at}from"./useBaseUiId-C_asTdIb.js";import{n as ot,r as st}from"./useTimeout-Bi2MikIH.js";import{f as C,m as ct,p as lt}from"./DirectionContext-DzfBoz8I.js";import{A as ut,I as dt}from"./composite-C3-s78LF.js";import{n as ft,t as pt}from"./usePortalContainer-C53MLZ3j.js";var w,mt;function ht(){return(ht=t((()=>{d(),w={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]},w.node,mt=ne(w)})))()}function gt(e){let[t,n]=T.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=T.useRef(null),i=T.useRef(null),a=T.useRef(null),o=T.useRef(null),s=T.useRef(!0),ee=T.useRef(null),c=it(),l=T.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:a,backdropRef:r,internalBackdropRef:i,positionerRef:o,allowMouseUpTriggerRef:s,initialCursorPointRef:ee,rootId:c}),[t,c]);return(0,E.jsx)(me.Provider,{value:l,children:(0,E.jsx)(_.Provider,{value:void 0,children:(0,E.jsx)(Me,{...e})})})}var T,E;function _t(){return(_t=t((()=>{T=e(i(),1),at(),Ke(),Ve(),b(),E=a()})))()}var D,vt,yt;function bt(){return(bt=t((()=>{D=e(i(),1),ot(),ct(),ut(),Ke(),b(),c(),et(),Qe(),rt(),Fe(),vt=500,yt=D.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{setAnchor:o,actionsRef:s,internalBackdropRef:c,backdropRef:u,positionerRef:te,allowMouseUpTriggerRef:d,initialCursorPointRef:ne,rootId:re}=ae(!1),{store:f}=ce(!1),ie=f.useState(`open`),p=f.useState(`disabled`),m=D.useRef(null),h=D.useRef(null),g=st(),oe=st(),_=D.useRef(!1),v=D.useRef(null);function y(e,t,n){let r=n.type.startsWith(`touch`);ne.current={x:e,y:t},o({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),_.current=!1,s.current?.setOpen(!0,$e(tt,n)),oe.start(vt,()=>{_.current=!0})}function b(e){if(p)return;d.current=!0,dt(e),y(e.clientX,e.clientY,e.nativeEvent);let t=l(m.current);v.current?.abort();let n=new AbortController;v.current=n,t.addEventListener(`mouseup`,e=>{if(d.current=!1,!_.current)return;oe.clear(),_.current=!1;let t=lt(e);C(te.current,t)||re&&t&&we(t)===re||s.current?.setOpen(!1,$e(nt,e))},{once:!0,signal:n.signal})}function x(){g.clear(),h.current=null}function se(e){if(p){x();return}if(d.current=!1,e.touches.length!==1){x();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};h.current=n,g.start(vt,()=>{y(n.x,n.y,e.nativeEvent)})}function le(e){if(e.touches.length!==1){x();return}if(g.isStarted()&&h.current){let t=e.touches[0],n=Math.abs(t.clientX-h.current.x),r=Math.abs(t.clientY-h.current.y);(n>10||r>10)&&x()}}return D.useEffect(()=>()=>{v.current?.abort()},[]),D.useEffect(()=>{function e(e){if(p)return;let t=lt(e);(C(m.current,t)||C(c.current,t)||C(u.current,t))&&e.preventDefault()}let t=l(m.current);return Xe(t,`contextmenu`,e)},[u,p,c]),ee(`div`,e,{state:{open:ie},ref:[m,t],props:[{onContextMenu:b,onTouchStart:se,onTouchMove:le,onTouchEnd:x,onTouchCancel:x,style:{WebkitTouchCallout:`none`}},a],stateAttributesMapping:Ze})})})))()}var xt;function St(){return(St=t((()=>{Te(),xt=Ge})))()}function O({...e}){let{container:t,containerRef:n}=ft(),r=(0,V.useMemo)(()=>({container:t,registerTriggerNode:n}),[t,n]);return(0,H.jsx)(W.Provider,{value:r,children:(0,H.jsx)(gt,{"data-slot":`context-menu`,...e})})}function Ct({container:e,...t}){let n=(0,V.useContext)(W);return(0,H.jsx)(We,{"data-slot":`context-menu-portal`,container:e??n?.container,...t})}function k({className:e,ref:t,...n}){let r=(0,V.useContext)(W),i=u(r?.registerTriggerNode,t);return(0,H.jsx)(yt,{ref:i,"data-slot":`context-menu-trigger`,className:s(`select-none`,e),...n})}function A({className:e,side:t,sideOffset:n=0,align:r=`start`,alignOffset:i=0,container:a,...o}){return(0,H.jsx)(Ct,{container:a,children:(0,H.jsx)(xt,{"data-slot":`context-menu-positioner`,side:t,sideOffset:n,align:r,alignOffset:i,className:`z-50 outline-none`,children:(0,H.jsx)(h,{"data-slot":`context-menu-content`,className:s(Tt,e),...o})})})}function j({...e}){return(0,H.jsx)(G.Provider,{value:!0,children:(0,H.jsx)(je,{"data-slot":`context-menu-group`,...e})})}function M({className:e,inset:t,...n}){let r=(0,V.useContext)(G),i=s(`pt-1.5 pr-2 pb-1.5 pl-2 text-xs font-medium text-muted-foreground select-none data-inset:pl-7`,e);return r?(0,H.jsx)(g,{"data-slot":`context-menu-label`,"data-inset":t?!0:void 0,className:i,...n}):(0,H.jsx)(`div`,{"data-slot":`context-menu-label`,"data-inset":t?!0:void 0,className:i,...n})}function N({className:e,inset:t,variant:n=`default`,...r}){return(0,H.jsx)(ge,{"data-slot":`context-menu-item`,"data-inset":t?!0:void 0,"data-variant":n,className:s(U,`data-inset:pl-7`,`data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive/10 data-[variant=destructive]:data-highlighted:text-destructive`,e),...r})}function P({className:e,children:t,...n}){return(0,H.jsxs)(ue,{"data-slot":`context-menu-checkbox-item`,className:s(U,`pr-2 pl-7`,e),...n,children:[(0,H.jsx)(`span`,{className:`pointer-events-none absolute left-2 flex h-3.5 w-3.5 items-center justify-center`,children:(0,H.jsx)(Ae,{children:(0,H.jsx)(f,{className:`h-3.5 w-3.5`})})}),t]})}function wt({...e}){return(0,H.jsx)(G.Provider,{value:!0,children:(0,H.jsx)(Ce,{"data-slot":`context-menu-radio-group`,...e})})}function F({className:e,children:t,...n}){return(0,H.jsxs)(Oe,{"data-slot":`context-menu-radio-item`,className:s(U,`pr-2 pl-7`,e),...n,children:[(0,H.jsx)(`span`,{className:`pointer-events-none absolute left-2 flex h-3.5 w-3.5 items-center justify-center`,children:(0,H.jsx)(Ie,{children:(0,H.jsx)(`span`,{className:`h-1.5 w-1.5 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full bg-current`})})}),t]})}function I({className:e,...t}){return(0,H.jsx)(Re,{"data-slot":`context-menu-separator`,className:s(`mt-1 -mr-1 mb-1 -ml-1 h-px bg-secondary-border`,e),...t})}function L({className:e,...t}){return(0,H.jsx)(`span`,{"data-slot":`context-menu-shortcut`,className:s(`ml-auto text-[11px] tracking-widest text-muted-foreground`,e),...t})}function R({...e}){return(0,H.jsx)(ze,{"data-slot":`context-menu-sub`,...e})}function z({className:e,inset:t,children:n,...r}){return(0,H.jsxs)(Be,{"data-slot":`context-menu-sub-trigger`,"data-inset":t?!0:void 0,className:s(U,`data-inset:pl-7`,`data-popup-open:bg-surface-muted data-popup-open:text-areo-foreground`,e),...r,children:[n,(0,H.jsx)(p,{className:`ml-auto h-3.5 w-3.5`})]})}function B({className:e,side:t=`right`,sideOffset:n=2,align:r=`start`,alignOffset:i=-4,container:a,...o}){return(0,H.jsx)(Ct,{container:a,children:(0,H.jsx)(xt,{"data-slot":`context-menu-sub-positioner`,side:t,sideOffset:n,align:r,alignOffset:i,className:`z-50 outline-none`,children:(0,H.jsx)(h,{"data-slot":`context-menu-sub-content`,className:s(Tt,e),...o})})})}var V,H,U,Tt,W,G;function Et(){return(Et=t((()=>{V=i(),_t(),he(),bt(),St(),Ue(),m(),de(),oe(),fe(),le(),He(),De(),Ne(),ke(),Ee(),Pe(),re(),ie(),te(),pt(),o(),H=a(),U=s(`relative flex cursor-default items-center gap-x-2 gap-y-2 rounded-tl-none rounded-tr-none rounded-br-none rounded-bl-none pt-1.5 pr-2 pb-1.5 pl-2 text-xs outline-none select-none`,`data-highlighted:bg-surface-muted data-highlighted:text-areo-foreground`,`data-disabled:pointer-events-none data-disabled:opacity-50`,`[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:h-3.5 [&_svg:not([class*="size-"])]:w-3.5`),Tt=s(`max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-tl-none rounded-tr-none rounded-br-none rounded-bl-none border-t border-r border-b border-l border-secondary-border bg-white pt-1 pr-1 pb-1 pl-1 font-sans text-areo-foreground shadow-md outline-none`,`data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95`,`data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95`),W=(0,V.createContext)(null),G=(0,V.createContext)(!1)})))()}function Dt(){let[e,t]=(0,Ot.useState)(!0),[n,r]=(0,Ot.useState)(`webworker`);return(0,K.jsxs)(O,{children:[(0,K.jsxs)(k,{className:`flex h-52 w-96 cursor-context-menu flex-col items-center justify-center rounded-none border border-dashed border-secondary-border bg-neutral-50 text-xs text-neutral-500 hover:bg-neutral-100/60`,children:[(0,K.jsx)(Je,{className:`mb-2 size-6 text-neutral-400`}),(0,K.jsx)(`span`,{children:`이 영역을 우클릭하여 메뉴를 엽니다`})]}),(0,K.jsxs)(A,{className:`w-56`,children:[(0,K.jsxs)(N,{children:[(0,K.jsx)(xe,{}),(0,K.jsx)(`span`,{children:`레이어 보기`}),(0,K.jsx)(L,{children:`⌘+V`})]}),(0,K.jsxs)(N,{children:[(0,K.jsx)(ve,{}),(0,K.jsx)(`span`,{children:`영역으로 줌`}),(0,K.jsx)(L,{children:`⌘+Z`})]}),(0,K.jsx)(I,{}),(0,K.jsxs)(R,{children:[(0,K.jsxs)(z,{children:[(0,K.jsx)(Se,{}),(0,K.jsx)(`span`,{children:`내보내기`})]}),(0,K.jsxs)(B,{className:`w-40`,children:[(0,K.jsx)(N,{children:`GeoJSON (.geojson)`}),(0,K.jsx)(N,{children:`Shapefile (.zip)`}),(0,K.jsx)(N,{children:`GeoTIFF (.tif)`})]})]}),(0,K.jsx)(I,{}),(0,K.jsx)(P,{checked:e,onCheckedChange:t,children:`바운딩박스 경계 표시`}),(0,K.jsx)(I,{}),(0,K.jsx)(M,{children:`렌더링 엔진`}),(0,K.jsxs)(wt,{value:n,onValueChange:r,children:[(0,K.jsx)(F,{value:`canvas`,children:`Canvas 2D`}),(0,K.jsx)(F,{value:`webworker`,children:`WebWorker Offscreen`}),(0,K.jsx)(F,{value:`webgl`,children:`WebGL`})]}),(0,K.jsx)(I,{}),(0,K.jsxs)(N,{variant:`destructive`,children:[(0,K.jsx)(S,{}),(0,K.jsx)(`span`,{children:`레이어 삭제`}),(0,K.jsx)(L,{children:`Delete`})]})]})]})}var Ot,K,kt,q,J,Y,X,At,Z,Q,$,jt;function Mt(){return(Mt=t((()=>{r(),Ot=i(),ht(),pe(),be(),qe(),x(),se(),ye(),Ye(),y(),Et(),K=a(),n(),{expect:kt,fireEvent:q,screen:J,userEvent:Y,within:X}=__STORYBOOK_MODULE_TEST__,At={title:`Components/ContextMenu`,component:O,subcomponents:{ContextMenuTrigger:k,ContextMenuContent:A,ContextMenuItem:N,ContextMenuCheckboxItem:P,ContextMenuRadioGroup:wt,ContextMenuRadioItem:F,ContextMenuLabel:M,ContextMenuSeparator:I,ContextMenuShortcut:L,ContextMenuGroup:j,ContextMenuSub:R,ContextMenuSubTrigger:z,ContextMenuSubContent:B},parameters:{layout:`centered`},tags:[`autodocs`]},Z={render:()=>(0,K.jsx)(Dt,{}),play:async({canvasElement:e})=>{let t=X(e).getByText(`이 영역을 우클릭하여 메뉴를 엽니다`);await q.contextMenu(t),await kt(await J.findByRole(`menu`)).toBeInTheDocument();let n=J.getByRole(`menuitemcheckbox`,{name:/바운딩박스 경계 표시/});await Y.click(n);let r=J.getByRole(`menuitemradio`,{name:/Canvas 2D/});await Y.click(r);let i=J.getByRole(`menuitem`,{name:/내보내기/});await Y.hover(i),await Y.click(i);let a=await J.findByRole(`menuitem`,{name:`GeoJSON (.geojson)`});await Y.click(a)}},Q={render:()=>(0,K.jsxs)(`div`,{className:`flex w-84 flex-col border border-secondary-border bg-white shadow-xs`,children:[(0,K.jsx)(`div`,{className:`border-b border-secondary-border bg-neutral-50 px-3 py-2`,children:(0,K.jsx)(`span`,{className:`text-xs font-semibold text-secondary-foreground`,children:`레이어 트리 (우클릭 테스트)`})}),(0,K.jsxs)(`div`,{className:`flex flex-col p-1`,children:[(0,K.jsxs)(O,{children:[(0,K.jsxs)(k,{className:`flex cursor-context-menu items-center justify-between px-2.5 py-1.5 text-xs hover:bg-neutral-100 data-open:bg-neutral-100`,children:[(0,K.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,K.jsx)(Le,{className:`size-3.5 text-blue-600`}),(0,K.jsx)(`span`,{className:`font-mono text-2xs text-secondary-foreground`,children:`tl_scco_ctprvn (행정구역)`})]}),(0,K.jsx)(`span`,{className:`text-2xs text-footer-muted`,children:`Polygon`})]}),(0,K.jsxs)(A,{className:`w-48`,children:[(0,K.jsxs)(j,{children:[(0,K.jsx)(M,{children:`속성 및 편집`}),(0,K.jsxs)(N,{children:[(0,K.jsx)(v,{}),(0,K.jsx)(`span`,{children:`심볼 편집기 열기`}),(0,K.jsx)(L,{children:`⌘+E`})]}),(0,K.jsxs)(N,{children:[(0,K.jsx)(mt,{}),(0,K.jsx)(`span`,{children:`레이어 복제`}),(0,K.jsx)(L,{children:`⌘+D`})]}),(0,K.jsxs)(N,{children:[(0,K.jsx)(_e,{}),(0,K.jsx)(`span`,{children:`데이터 새로고침`}),(0,K.jsx)(L,{children:`⌘+R`})]})]}),(0,K.jsx)(I,{}),(0,K.jsxs)(N,{variant:`destructive`,children:[(0,K.jsx)(S,{}),(0,K.jsx)(`span`,{children:`레이어 제거`}),(0,K.jsx)(L,{children:`Delete`})]})]})]}),(0,K.jsxs)(O,{children:[(0,K.jsxs)(k,{className:`flex cursor-context-menu items-center justify-between px-2.5 py-1.5 text-xs hover:bg-neutral-100 data-open:bg-neutral-100`,children:[(0,K.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,K.jsx)(Je,{className:`size-3.5 text-emerald-600`}),(0,K.jsx)(`span`,{className:`font-mono text-2xs text-secondary-foreground`,children:`rain_obs_station (관측소)`})]}),(0,K.jsx)(`span`,{className:`text-2xs text-footer-muted`,children:`Point`})]}),(0,K.jsxs)(A,{className:`w-48`,children:[(0,K.jsx)(M,{children:`속성 및 편집`}),(0,K.jsxs)(N,{children:[(0,K.jsx)(ve,{}),(0,K.jsx)(`span`,{children:`관측소 전체로 줌`}),(0,K.jsx)(L,{children:`⌘+1`})]}),(0,K.jsxs)(N,{children:[(0,K.jsx)(v,{}),(0,K.jsx)(`span`,{children:`스타일 속성 변경`})]}),(0,K.jsx)(I,{}),(0,K.jsxs)(N,{variant:`destructive`,children:[(0,K.jsx)(S,{}),(0,K.jsx)(`span`,{children:`레이어 제거`}),(0,K.jsx)(L,{children:`Delete`})]})]})]})]})]}),play:async({canvasElement:e})=>{let t=X(e).getByText(`tl_scco_ctprvn (행정구역)`);await q.contextMenu(t);let n=await J.findByRole(`menuitem`,{name:/레이어 복제/});await Y.click(n)}},$={render:()=>(0,K.jsxs)(O,{children:[(0,K.jsx)(k,{className:`flex h-36 w-80 cursor-context-menu items-center justify-center border border-dashed border-secondary-border bg-white text-xs text-neutral-500`,children:`우클릭하여 인셋 정렬 확인`}),(0,K.jsxs)(A,{container:document.body,className:`w-52`,children:[(0,K.jsxs)(N,{children:[(0,K.jsx)(xe,{}),(0,K.jsx)(`span`,{children:`아이콘 있는 항목`})]}),(0,K.jsxs)(N,{inset:!0,children:[(0,K.jsx)(`span`,{children:`인셋(Inset) 항목`}),(0,K.jsx)(L,{children:`⌘+I`})]}),(0,K.jsxs)(R,{children:[(0,K.jsx)(z,{children:(0,K.jsx)(`span`,{children:`일반 서브 메뉴`})}),(0,K.jsx)(B,{children:(0,K.jsx)(N,{children:`하위 옵션`})})]}),(0,K.jsx)(I,{}),(0,K.jsx)(M,{inset:!0,children:`인셋 라벨`}),(0,K.jsxs)(j,{children:[(0,K.jsx)(M,{inset:!0,children:`그룹 인셋 라벨`}),(0,K.jsx)(P,{defaultChecked:!0,children:`인셋 체크박스`})]})]})]}),play:async({canvasElement:e})=>{let t=X(e).getByText(`우클릭하여 인셋 정렬 확인`);await q.contextMenu(t),await kt(await J.findByText(`그룹 인셋 라벨`)).toBeInTheDocument(),await Y.keyboard(`{Escape}`)}},jt=[`Default`,`LayerTreeContext`,`InsetItems`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => <DefaultContextMenuDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByText('이 영역을 우클릭하여 메뉴를 엽니다');

    // 1. 우클릭으로 컨텍스트 메뉴 열기
    await fireEvent.contextMenu(trigger);
    await expect(await screen.findByRole('menu')).toBeInTheDocument();

    // 2. 체크박스 토글
    const checkbox = screen.getByRole('menuitemcheckbox', {
      name: /바운딩박스 경계 표시/,
    });
    await userEvent.click(checkbox);

    // 3. 라디오 선택
    const canvasRadio = screen.getByRole('menuitemradio', {
      name: /Canvas 2D/,
    });
    await userEvent.click(canvasRadio);

    // 4. 서브메뉴 열기 및 하위 메뉴 아이템 클릭
    const subTrigger = screen.getByRole('menuitem', { name: /내보내기/ });
    await userEvent.hover(subTrigger);
    await userEvent.click(subTrigger);

    const geojsonItem = await screen.findByRole('menuitem', {
      name: 'GeoJSON (.geojson)',
    });
    await userEvent.click(geojsonItem);
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-84 flex-col border border-secondary-border bg-white shadow-xs">
      <div className="border-b border-secondary-border bg-neutral-50 px-3 py-2">
        <span className="text-xs font-semibold text-secondary-foreground">
          레이어 트리 (우클릭 테스트)
        </span>
      </div>

      <div className="flex flex-col p-1">
        <ContextMenu>
          <ContextMenuTrigger className="flex cursor-context-menu items-center justify-between px-2.5 py-1.5 text-xs hover:bg-neutral-100 data-open:bg-neutral-100">
            <div className="flex items-center gap-2">
              <MapPin className="size-3.5 text-blue-600" />
              <span className="font-mono text-2xs text-secondary-foreground">
                tl_scco_ctprvn (행정구역)
              </span>
            </div>
            <span className="text-2xs text-footer-muted">Polygon</span>
          </ContextMenuTrigger>

          <ContextMenuContent className="w-48">
            <ContextMenuGroup>
              <ContextMenuLabel>속성 및 편집</ContextMenuLabel>
              <ContextMenuItem>
                <Pencil />
                <span>심볼 편집기 열기</span>
                <ContextMenuShortcut>⌘+E</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                <Copy />
                <span>레이어 복제</span>
                <ContextMenuShortcut>⌘+D</ContextMenuShortcut>
              </ContextMenuItem>
              <ContextMenuItem>
                <RotateCw />
                <span>데이터 새로고침</span>
                <ContextMenuShortcut>⌘+R</ContextMenuShortcut>
              </ContextMenuItem>
            </ContextMenuGroup>

            <ContextMenuSeparator />

            <ContextMenuItem variant="destructive">
              <Trash2 />
              <span>레이어 제거</span>
              <ContextMenuShortcut>Delete</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>

        <ContextMenu>
          <ContextMenuTrigger className="flex cursor-context-menu items-center justify-between px-2.5 py-1.5 text-xs hover:bg-neutral-100 data-open:bg-neutral-100">
            <div className="flex items-center gap-2">
              <Layers className="size-3.5 text-emerald-600" />
              <span className="font-mono text-2xs text-secondary-foreground">
                rain_obs_station (관측소)
              </span>
            </div>
            <span className="text-2xs text-footer-muted">Point</span>
          </ContextMenuTrigger>

          <ContextMenuContent className="w-48">
            <ContextMenuLabel>속성 및 편집</ContextMenuLabel>
            <ContextMenuItem>
              <ZoomIn />
              <span>관측소 전체로 줌</span>
              <ContextMenuShortcut>⌘+1</ContextMenuShortcut>
            </ContextMenuItem>
            <ContextMenuItem>
              <Pencil />
              <span>스타일 속성 변경</span>
            </ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">
              <Trash2 />
              <span>레이어 제거</span>
              <ContextMenuShortcut>Delete</ContextMenuShortcut>
            </ContextMenuItem>
          </ContextMenuContent>
        </ContextMenu>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const layerRow = canvas.getByText('tl_scco_ctprvn (행정구역)');

    await fireEvent.contextMenu(layerRow);
    const duplicateItem = await screen.findByRole('menuitem', {
      name: /레이어 복제/,
    });
    await userEvent.click(duplicateItem);
  },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-36 w-80 cursor-context-menu items-center justify-center border border-dashed border-secondary-border bg-white text-xs text-neutral-500">
        우클릭하여 인셋 정렬 확인
      </ContextMenuTrigger>

      <ContextMenuContent container={document.body} className="w-52">
        <ContextMenuItem>
          <Eye />
          <span>아이콘 있는 항목</span>
        </ContextMenuItem>
        <ContextMenuItem inset>
          <span>인셋(Inset) 항목</span>
          <ContextMenuShortcut>⌘+I</ContextMenuShortcut>
        </ContextMenuItem>

        <ContextMenuSub>
          <ContextMenuSubTrigger>
            <span>일반 서브 메뉴</span>
          </ContextMenuSubTrigger>
          <ContextMenuSubContent>
            <ContextMenuItem>하위 옵션</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>

        <ContextMenuSeparator />
        <ContextMenuLabel inset>인셋 라벨</ContextMenuLabel>
        <ContextMenuGroup>
          <ContextMenuLabel inset>그룹 인셋 라벨</ContextMenuLabel>
          <ContextMenuCheckboxItem defaultChecked>
            인셋 체크박스
          </ContextMenuCheckboxItem>
        </ContextMenuGroup>
      </ContextMenuContent>
    </ContextMenu>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByText('우클릭하여 인셋 정렬 확인');

    await fireEvent.contextMenu(trigger);
    await expect(await screen.findByText('그룹 인셋 라벨')).toBeInTheDocument();
    await userEvent.keyboard('{Escape}');
  },
}`,...$.parameters?.docs?.source}}}})))()}Mt();export{Z as Default,$ as InsetItems,Q as LayerTreeContext,jt as __namedExportsOrder,At as default};