import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{n,t as r}from"./runtime-D2konXSb.js";import{g as i,n as a}from"./iframe-Bcu6gUsV.js";import{l as o,t as s}from"./utils-CXswP1E2.js";import{r as ee,t as c}from"./useRenderElement-B0DJt2i-.js";import{n as l}from"./owner-BCyIXd_9.js";import{n as te,t as ne}from"./createLucideIcon-D402gM1L.js";import{n as u,t as re}from"./check-A-uKvAqU.js";import{n as d,t as f}from"./chevron-right-DdRL6Fqq.js";import{A as ie,B as ae,C as p,D as m,E as h,F as g,G as _,H as v,I as y,J as b,K as oe,L as se,M as x,N as ce,O as le,P as ue,Q as de,R as fe,S as pe,T as me,U as he,V as ge,W as _e,X as ve,Y as ye,Z as be,_ as xe,a as Se,b as Ce,c as we,g as Te,h as Ee,i as De,j as Oe,k as ke,l as Ae,m as je,n as Me,o as Ne,p as Pe,q as Fe,r as Ie,s as Le,t as Re,u as ze,v as Be,w as Ve,x as He,y as Ue,z as We}from"./MenuSubmenuTrigger-DMgtx9f4.js";import{n as Ge,t as Ke}from"./layers-P9ILffo6.js";import{n as qe,t as Je}from"./trash-edilxSEe.js";import{t as Ye}from"./addEventListener-CRLs7FfW.js";import{pt as Xe,ut as Ze}from"./usePositioner-DgVt6KPG.js";import{A as Qe,M as $e,O as et,a as tt,f as nt,i as rt,r as it}from"./useBaseUiId-CJP88vuF.js";import{n as at,r as ot}from"./useTimeout-CFQODOEK.js";import{f as S,m as st,p as ct}from"./DirectionContext-CykRjoCk.js";import{A as lt,I as ut}from"./composite-6bn7Fo9e.js";import{n as dt,t as ft}from"./useMergedRef-E9wHjtsV.js";import{n as pt,t as mt}from"./usePortalContainer-CtvdSzit.js";var C,ht;function gt(){return(gt=t((()=>{te(),C={name:`copy`,size:24,node:[[`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`,key:`17jyea`}],[`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`,key:`zix9uf`}]]},C.node,ht=ne(C)})))()}function _t(e){let[t,n]=w.useState({getBoundingClientRect(){return DOMRect.fromRect({width:0,height:0,x:0,y:0})}}),r=w.useRef(null),i=w.useRef(null),a=w.useRef(null),o=w.useRef(null),s=w.useRef(!0),ee=w.useRef(null),c=rt(),l=w.useMemo(()=>({anchor:t,setAnchor:n,actionsRef:a,backdropRef:r,internalBackdropRef:i,positionerRef:o,allowMouseUpTriggerRef:s,initialCursorPointRef:ee,rootId:c}),[t,c]);return(0,T.jsx)(fe.Provider,{value:l,children:(0,T.jsx)(g.Provider,{value:void 0,children:(0,T.jsx)(Ae,{...e})})})}var w,T;function vt(){return(vt=t((()=>{w=e(i(),1),it(),We(),ze(),y(),T=a()})))()}var E,D,yt;function bt(){return(bt=t((()=>{E=e(i(),1),at(),st(),lt(),We(),y(),c(),$e(),Ze(),nt(),Ne(),D=500,yt=E.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,{setAnchor:o,actionsRef:s,internalBackdropRef:c,backdropRef:te,positionerRef:ne,allowMouseUpTriggerRef:u,initialCursorPointRef:re,rootId:d}=ae(!1),{store:f}=se(!1),ie=f.useState(`open`),p=f.useState(`disabled`),m=E.useRef(null),h=E.useRef(null),g=ot(),_=ot(),v=E.useRef(!1),y=E.useRef(null);function b(e,t,n){let r=n.type.startsWith(`touch`);re.current={x:e,y:t},o({getBoundingClientRect(){return DOMRect.fromRect({width:r?10:0,height:r?10:0,x:e,y:t})}}),v.current=!1,s.current?.setOpen(!0,Qe(et,n)),_.start(D,()=>{v.current=!0})}function oe(e){if(p)return;u.current=!0,ut(e),b(e.clientX,e.clientY,e.nativeEvent);let t=l(m.current);y.current?.abort();let n=new AbortController;y.current=n,t.addEventListener(`mouseup`,e=>{if(u.current=!1,!v.current)return;_.clear(),v.current=!1;let t=ct(e);S(ne.current,t)||d&&t&&Se(t)===d||s.current?.setOpen(!1,Qe(tt,e))},{once:!0,signal:n.signal})}function x(){g.clear(),h.current=null}function ce(e){if(p){x();return}if(u.current=!1,e.touches.length!==1){x();return}e.stopPropagation();let t=e.touches[0],n={x:t.clientX,y:t.clientY};h.current=n,g.start(D,()=>{b(n.x,n.y,e.nativeEvent)})}function le(e){if(e.touches.length!==1){x();return}if(g.isStarted()&&h.current){let t=e.touches[0],n=Math.abs(t.clientX-h.current.x),r=Math.abs(t.clientY-h.current.y);(n>10||r>10)&&x()}}return E.useEffect(()=>()=>{y.current?.abort()},[]),E.useEffect(()=>{function e(e){if(p)return;let t=ct(e);(S(m.current,t)||S(c.current,t)||S(te.current,t))&&e.preventDefault()}let t=l(m.current);return Ye(t,`contextmenu`,e)},[te,p,c]),ee(`div`,e,{state:{open:ie},ref:[m,t],props:[{onContextMenu:oe,onTouchStart:ce,onTouchMove:le,onTouchEnd:x,onTouchCancel:x,style:{WebkitTouchCallout:`none`}},a],stateAttributesMapping:Xe})})})))()}var xt;function St(){return(St=t((()=>{Ce(),xt=Ue})))()}function O({...e}){let{container:t,containerRef:n}=pt(),r=(0,R.useMemo)(()=>({container:t,registerTriggerNode:n}),[t,n]);return(0,z.jsx)(H.Provider,{value:r,children:(0,z.jsx)(_t,{"data-slot":`context-menu`,...e})})}function Ct({container:e,...t}){let n=(0,R.useContext)(H);return(0,z.jsx)(He,{"data-slot":`context-menu-portal`,container:e??n?.container,...t})}function k({className:e,ref:t,...n}){let r=(0,R.useContext)(H),i=dt(r?.registerTriggerNode,t);return(0,z.jsx)(yt,{ref:i,"data-slot":`context-menu-trigger`,className:s(`select-none`,e),...n})}function A({className:e,side:t,sideOffset:n=0,align:r=`start`,alignOffset:i=0,container:a,...o}){return(0,z.jsx)(Ct,{container:a,children:(0,z.jsx)(xt,{"data-slot":`context-menu-positioner`,side:t,sideOffset:n,align:r,alignOffset:i,className:`z-50 outline-none`,children:(0,z.jsx)(p,{"data-slot":`context-menu-content`,className:s(V,e),...o})})})}function j({...e}){return(0,z.jsx)(U.Provider,{value:!0,children:(0,z.jsx)(ke,{"data-slot":`context-menu-group`,...e})})}function M({className:e,inset:t,...n}){let r=(0,R.useContext)(U),i=s(`pt-1.5 pr-2 pb-1.5 pl-2 text-xs font-medium text-muted-foreground select-none data-inset:pl-7`,e);return r?(0,z.jsx)(m,{"data-slot":`context-menu-label`,"data-inset":t?!0:void 0,className:i,...n}):(0,z.jsx)(`div`,{"data-slot":`context-menu-label`,"data-inset":t?!0:void 0,className:i,...n})}function N({className:e,inset:t,variant:n=`default`,...r}){return(0,z.jsx)(me,{"data-slot":`context-menu-item`,"data-inset":t?!0:void 0,"data-variant":n,className:s(B,`data-inset:pl-7`,`data-[variant=destructive]:text-destructive data-[variant=destructive]:data-highlighted:bg-destructive/10 data-[variant=destructive]:data-highlighted:text-destructive`,e),...r})}function P({className:e,children:t,...n}){return(0,z.jsxs)(ce,{"data-slot":`context-menu-checkbox-item`,className:s(B,`pr-2 pl-7`,e),...n,children:[(0,z.jsx)(`span`,{className:`pointer-events-none absolute left-2 flex h-3.5 w-3.5 items-center justify-center`,children:(0,z.jsx)(Oe,{children:(0,z.jsx)(re,{className:`h-3.5 w-3.5`})})}),t]})}function wt({...e}){return(0,z.jsx)(U.Provider,{value:!0,children:(0,z.jsx)(xe,{"data-slot":`context-menu-radio-group`,...e})})}function F({className:e,children:t,...n}){return(0,z.jsxs)(Ee,{"data-slot":`context-menu-radio-item`,className:s(B,`pr-2 pl-7`,e),...n,children:[(0,z.jsx)(`span`,{className:`pointer-events-none absolute left-2 flex h-3.5 w-3.5 items-center justify-center`,children:(0,z.jsx)(Pe,{children:(0,z.jsx)(`span`,{className:`h-1.5 w-1.5 rounded-tl-full rounded-tr-full rounded-br-full rounded-bl-full bg-current`})})}),t]})}function I({className:e,...t}){return(0,z.jsx)(Ie,{"data-slot":`context-menu-separator`,className:s(`mt-1 -mr-1 mb-1 -ml-1 h-px bg-secondary-border`,e),...t})}function L({className:e,...t}){return(0,z.jsx)(`span`,{"data-slot":`context-menu-shortcut`,className:s(`ml-auto text-[11px] tracking-widest text-muted-foreground`,e),...t})}function Tt({...e}){return(0,z.jsx)(Le,{"data-slot":`context-menu-sub`,...e})}function Et({className:e,inset:t,children:n,...r}){return(0,z.jsxs)(Re,{"data-slot":`context-menu-sub-trigger`,"data-inset":t?!0:void 0,className:s(B,`data-inset:pl-7`,`data-popup-open:bg-surface-muted data-popup-open:text-areo-foreground`,e),...r,children:[n,(0,z.jsx)(f,{className:`ml-auto h-3.5 w-3.5`})]})}function Dt({className:e,side:t=`right`,sideOffset:n=2,align:r=`start`,alignOffset:i=-4,container:a,...o}){return(0,z.jsx)(Ct,{container:a,children:(0,z.jsx)(xt,{"data-slot":`context-menu-sub-positioner`,side:t,sideOffset:n,align:r,alignOffset:i,className:`z-50 outline-none`,children:(0,z.jsx)(p,{"data-slot":`context-menu-sub-content`,className:s(V,e),...o})})})}var R,z,B,V,H,U;function Ot(){return(Ot=t((()=>{R=i(),vt(),pe(),bt(),St(),Ve(),ie(),le(),h(),ue(),x(),Be(),Te(),je(),De(),we(),Me(),u(),d(),ft(),mt(),o(),z=a(),B=s(`relative flex cursor-default items-center gap-x-2 gap-y-2 rounded-tl-none rounded-tr-none rounded-br-none rounded-bl-none pt-1.5 pr-2 pb-1.5 pl-2 text-xs outline-none select-none`,`data-highlighted:bg-surface-muted data-highlighted:text-areo-foreground`,`data-disabled:pointer-events-none data-disabled:opacity-50`,`[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*="size-"])]:h-3.5 [&_svg:not([class*="size-"])]:w-3.5`),V=s(`max-h-(--available-height) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-tl-none rounded-tr-none rounded-br-none rounded-bl-none border-t border-r border-b border-l border-secondary-border bg-white pt-1 pr-1 pb-1 pl-1 font-sans text-areo-foreground shadow-md outline-none`,`data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95`,`data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95`),H=(0,R.createContext)(null),U=(0,R.createContext)(!1)})))()}function kt(){let[e,t]=(0,W.useState)(!0),[n,r]=(0,W.useState)(`webworker`);return(0,G.jsxs)(O,{children:[(0,G.jsxs)(k,{className:`flex h-52 w-96 cursor-context-menu flex-col items-center justify-center rounded-none border border-dashed border-secondary-border bg-neutral-50 text-xs text-neutral-500 hover:bg-neutral-100/60`,children:[(0,G.jsx)(Ke,{className:`mb-2 size-6 text-neutral-400`}),(0,G.jsx)(`span`,{children:`이 영역을 우클릭하여 메뉴를 엽니다`})]}),(0,G.jsxs)(A,{className:`w-56`,children:[(0,G.jsxs)(N,{children:[(0,G.jsx)(ye,{}),(0,G.jsx)(`span`,{children:`레이어 보기`}),(0,G.jsx)(L,{children:`⌘+V`})]}),(0,G.jsxs)(N,{children:[(0,G.jsx)(ge,{}),(0,G.jsx)(`span`,{children:`영역으로 줌`}),(0,G.jsx)(L,{children:`⌘+Z`})]}),(0,G.jsx)(I,{}),(0,G.jsxs)(Tt,{children:[(0,G.jsxs)(Et,{children:[(0,G.jsx)(be,{}),(0,G.jsx)(`span`,{children:`내보내기`})]}),(0,G.jsxs)(Dt,{className:`w-40`,children:[(0,G.jsx)(N,{children:`GeoJSON (.geojson)`}),(0,G.jsx)(N,{children:`Shapefile (.zip)`}),(0,G.jsx)(N,{children:`GeoTIFF (.tif)`})]})]}),(0,G.jsx)(I,{}),(0,G.jsx)(P,{checked:e,onCheckedChange:t,children:`바운딩박스 경계 표시`}),(0,G.jsx)(I,{}),(0,G.jsx)(M,{children:`렌더링 엔진`}),(0,G.jsxs)(wt,{value:n,onValueChange:r,children:[(0,G.jsx)(F,{value:`canvas`,children:`Canvas 2D`}),(0,G.jsx)(F,{value:`webworker`,children:`WebWorker Offscreen`}),(0,G.jsx)(F,{value:`webgl`,children:`WebGL`})]}),(0,G.jsx)(I,{}),(0,G.jsxs)(N,{variant:`destructive`,children:[(0,G.jsx)(Je,{}),(0,G.jsx)(`span`,{children:`레이어 삭제`}),(0,G.jsx)(L,{children:`Delete`})]})]})]})}var W,G,K,q,J,Y,X,At,Z,Q,$,jt;function Mt(){return(Mt=t((()=>{r(),W=i(),gt(),de(),ve(),Ge(),b(),oe(),_e(),qe(),v(),Ot(),G=a(),n(),{expect:K,fireEvent:q,screen:J,userEvent:Y,within:X}=__STORYBOOK_MODULE_TEST__,At={title:`Components/ContextMenu`,component:O,subcomponents:{ContextMenuTrigger:k,ContextMenuContent:A,ContextMenuItem:N,ContextMenuCheckboxItem:P,ContextMenuRadioGroup:wt,ContextMenuRadioItem:F,ContextMenuLabel:M,ContextMenuSeparator:I,ContextMenuShortcut:L,ContextMenuGroup:j,ContextMenuSub:Tt,ContextMenuSubTrigger:Et,ContextMenuSubContent:Dt},parameters:{layout:`centered`},tags:[`autodocs`]},Z={render:()=>(0,G.jsx)(kt,{}),play:async({canvasElement:e})=>{let t=X(e).getByText(`이 영역을 우클릭하여 메뉴를 엽니다`);await q.contextMenu(t),await K(await J.findByRole(`menu`)).toBeInTheDocument();let n=J.getByRole(`menuitemcheckbox`,{name:/바운딩박스 경계 표시/});await Y.click(n);let r=J.getByRole(`menuitemradio`,{name:/Canvas 2D/});await Y.click(r);let i=J.getByRole(`menuitem`,{name:/내보내기/});await Y.hover(i),await Y.click(i);let a=await J.findByRole(`menuitem`,{name:`GeoJSON (.geojson)`});await Y.click(a)}},Q={render:()=>(0,G.jsxs)(`div`,{className:`flex w-84 flex-col border border-secondary-border bg-white shadow-xs`,children:[(0,G.jsx)(`div`,{className:`border-b border-secondary-border bg-neutral-50 px-3 py-2`,children:(0,G.jsx)(`span`,{className:`text-xs font-semibold text-secondary-foreground`,children:`레이어 트리 (우클릭 테스트)`})}),(0,G.jsxs)(`div`,{className:`flex flex-col p-1`,children:[(0,G.jsxs)(O,{children:[(0,G.jsxs)(k,{className:`flex cursor-context-menu items-center justify-between px-2.5 py-1.5 text-xs hover:bg-neutral-100 data-open:bg-neutral-100`,children:[(0,G.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,G.jsx)(Fe,{className:`size-3.5 text-blue-600`}),(0,G.jsx)(`span`,{className:`font-mono text-2xs text-secondary-foreground`,children:`tl_scco_ctprvn (행정구역)`})]}),(0,G.jsx)(`span`,{className:`text-2xs text-footer-muted`,children:`Polygon`})]}),(0,G.jsxs)(A,{className:`w-48`,children:[(0,G.jsxs)(j,{children:[(0,G.jsx)(M,{children:`속성 및 편집`}),(0,G.jsxs)(N,{children:[(0,G.jsx)(_,{}),(0,G.jsx)(`span`,{children:`심볼 편집기 열기`}),(0,G.jsx)(L,{children:`⌘+E`})]}),(0,G.jsxs)(N,{children:[(0,G.jsx)(ht,{}),(0,G.jsx)(`span`,{children:`레이어 복제`}),(0,G.jsx)(L,{children:`⌘+D`})]}),(0,G.jsxs)(N,{children:[(0,G.jsx)(he,{}),(0,G.jsx)(`span`,{children:`데이터 새로고침`}),(0,G.jsx)(L,{children:`⌘+R`})]})]}),(0,G.jsx)(I,{}),(0,G.jsxs)(N,{variant:`destructive`,children:[(0,G.jsx)(Je,{}),(0,G.jsx)(`span`,{children:`레이어 제거`}),(0,G.jsx)(L,{children:`Delete`})]})]})]}),(0,G.jsxs)(O,{children:[(0,G.jsxs)(k,{className:`flex cursor-context-menu items-center justify-between px-2.5 py-1.5 text-xs hover:bg-neutral-100 data-open:bg-neutral-100`,children:[(0,G.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,G.jsx)(Ke,{className:`size-3.5 text-emerald-600`}),(0,G.jsx)(`span`,{className:`font-mono text-2xs text-secondary-foreground`,children:`rain_obs_station (관측소)`})]}),(0,G.jsx)(`span`,{className:`text-2xs text-footer-muted`,children:`Point`})]}),(0,G.jsxs)(A,{className:`w-48`,children:[(0,G.jsx)(M,{children:`속성 및 편집`}),(0,G.jsxs)(N,{children:[(0,G.jsx)(ge,{}),(0,G.jsx)(`span`,{children:`관측소 전체로 줌`}),(0,G.jsx)(L,{children:`⌘+1`})]}),(0,G.jsxs)(N,{children:[(0,G.jsx)(_,{}),(0,G.jsx)(`span`,{children:`스타일 속성 변경`})]}),(0,G.jsx)(I,{}),(0,G.jsxs)(N,{variant:`destructive`,children:[(0,G.jsx)(Je,{}),(0,G.jsx)(`span`,{children:`레이어 제거`}),(0,G.jsx)(L,{children:`Delete`})]})]})]})]})]}),play:async({canvasElement:e})=>{let t=X(e).getByText(`tl_scco_ctprvn (행정구역)`);await q.contextMenu(t);let n=await J.findByRole(`menuitem`,{name:/레이어 복제/});await Y.click(n)}},$={render:()=>(0,G.jsxs)(O,{children:[(0,G.jsx)(k,{className:`flex h-36 w-80 cursor-context-menu items-center justify-center border border-dashed border-secondary-border bg-white text-xs text-neutral-500`,children:`우클릭하여 인셋 정렬 확인`}),(0,G.jsxs)(A,{container:document.body,className:`w-52`,children:[(0,G.jsxs)(N,{children:[(0,G.jsx)(ye,{}),(0,G.jsx)(`span`,{children:`아이콘 있는 항목`})]}),(0,G.jsxs)(N,{inset:!0,children:[(0,G.jsx)(`span`,{children:`인셋(Inset) 항목`}),(0,G.jsx)(L,{children:`⌘+I`})]}),(0,G.jsxs)(Tt,{children:[(0,G.jsx)(Et,{children:(0,G.jsx)(`span`,{children:`일반 서브 메뉴`})}),(0,G.jsx)(Dt,{children:(0,G.jsx)(N,{children:`하위 옵션`})})]}),(0,G.jsx)(I,{}),(0,G.jsx)(M,{inset:!0,children:`인셋 라벨`}),(0,G.jsxs)(j,{children:[(0,G.jsx)(M,{inset:!0,children:`그룹 인셋 라벨`}),(0,G.jsx)(P,{defaultChecked:!0,children:`인셋 체크박스`})]})]})]}),play:async({canvasElement:e})=>{let t=X(e).getByText(`우클릭하여 인셋 정렬 확인`);await q.contextMenu(t),await K(await J.findByText(`그룹 인셋 라벨`)).toBeInTheDocument(),await Y.keyboard(`{Escape}`)}},jt=[`Default`,`LayerTreeContext`,`InsetItems`],Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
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