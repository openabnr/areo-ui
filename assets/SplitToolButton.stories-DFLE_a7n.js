import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-D2konXSb.js";import{g as r,n as i}from"./iframe-Bcu6gUsV.js";import{l as a,t as o}from"./utils-CXswP1E2.js";import{i as s,r as c}from"./getPseudoElementBounds-dAZmXm8d.js";import{c as l,d as u,l as d,n as f,r as p,s as m,u as h}from"./Select-Cqq-dVxW.js";import{n as ee,t as g}from"./usePortalContainer-CtvdSzit.js";function _(e){return typeof e==`object`&&!!e&&`main`in e&&`menu`in e}function v(e,t){return _(e)?e[t]:e}function y({items:e,selectedId:t,defaultSelectedId:n,onSelect:r,onAction:i,longPressDelay:a=450,className:s,dropdownClassName:u,disabled:d=!1,variant:m=`outline`,selected:g=!1,icon:_,label:y,title:E,container:D}){let O=!!(e&&e.length>1),[k,A]=(0,b.useState)(()=>n??e?.[0]?.id),[j,M]=(0,b.useState)(!1),N=(0,b.useRef)(null),P=(0,b.useRef)(!1),F=(0,b.useRef)(null),{container:I,containerRef:L}=ee(D),R=t??k,z=e?.find(e=>e.id===R)??e?.[0],B=v(z?.icon,`main`)??_,V=y??z?.label,H=(0,b.useCallback)(()=>{N.current&&=(clearTimeout(N.current),null)},[]);(0,b.useEffect)(()=>H,[H]);let U=()=>{!d&&O&&(P.current=!1,H(),N.current=setTimeout(()=>{P.current=!0,M(!0)},a))},W=()=>{H()},G=()=>{H(),P.current=!1},K=e=>{if(e.preventDefault(),!d){if(e.detail!==0&&P.current){P.current=!1;return}P.current=!1,i?.(z)}},q=n=>{if(typeof n!=`string`)return;let a=e?.find(e=>String(e.id)===n);a&&!a.disabled&&(t===void 0&&A(a.id),M(!1),r?.(a),g||i?.(a))},J=g?`selected`:`normal`,Y=O&&!d&&j,X=(0,x.jsxs)(`div`,{ref:F,"data-disabled":d?``:void 0,className:o(`group inline-flex items-stretch rounded-tl-none rounded-tr-none rounded-br-none rounded-bl-none font-sans shadow-none select-none motion-safe:transition-colors`,S[m][J],d&&`cursor-not-allowed opacity-50`,s),children:[(0,x.jsxs)(`button`,{type:`button`,disabled:d,onClick:K,onPointerDown:U,onPointerUp:W,onPointerLeave:G,onPointerCancel:G,title:E??V,"data-item":`main`,className:o(`flex cursor-pointer flex-col items-center justify-center gap-x-0.5 gap-y-0.5 border-none bg-transparent pt-1.5 pr-2.5 pb-1.5 pl-2.5 motion-safe:transition-colors`,`focus-visible:z-1 focus-visible:focus-double-ring focus-visible:outline-offset-1`,`disabled:cursor-not-allowed`,C[m][J]),children:[B&&(0,x.jsx)(`span`,{className:`flex items-center justify-center text-current`,"data-item":`icon`,children:B}),V&&(0,x.jsx)(`span`,{className:`font-sans text-compact text-current`,"data-item":`label`,children:V})]}),O&&(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(`div`,{className:o(`w-px shrink-0 self-stretch motion-safe:transition-colors`,T[m][J]),"data-item":`dropdown`}),(0,x.jsx)(l,{ref:L,render:(0,x.jsx)(`button`,{type:`button`,disabled:d,"aria-label":`도구 선택 메뉴`,className:o(`group flex w-5 shrink-0 cursor-pointer items-center justify-center border-none bg-transparent motion-safe:transition-colors`,`focus-visible:z-1 focus-visible:focus-double-ring focus-visible:outline-offset-1`,`disabled:cursor-not-allowed`,w[m][J])}),children:(0,x.jsx)(c,{"aria-hidden":`true`,className:`h-3 w-3 shrink-0 group-aria-expanded:rotate-180 motion-safe:transition-transform motion-safe:duration-150`,strokeWidth:2.5})})]})]});return O?(0,x.jsxs)(h,{value:R===void 0?void 0:String(R),onValueChange:q,open:Y,onOpenChange:e=>{d||M(e)},disabled:d,modal:!1,children:[X,(0,x.jsx)(f,{anchor:F,container:I,side:`bottom`,align:`start`,sideOffset:2,className:o(`w-auto min-w-(--anchor-width)`,u),children:e?.map(e=>(0,x.jsx)(p,{value:String(e.id),label:e.label,disabled:e.disabled,children:(0,x.jsxs)(`span`,{className:`flex w-full items-center gap-x-2 gap-y-2`,children:[(0,x.jsx)(`span`,{className:`flex shrink-0 items-center justify-center`,"data-item":`menu-icon`,children:v(e.icon,`menu`)}),(0,x.jsx)(`span`,{className:`truncate`,"data-item":`menu-label`,children:e.label})]})},String(e.id)))})]}):X}var b,x,S,C,w,T;function E(){return(E=e((()=>{b=r(),d(),u(),s(),g(),a(),m(),x=i(),S={outline:{normal:`border-t border-b border-l border-r border-secondary-border bg-white text-secondary-foreground not-data-disabled:has-[button:hover]:border-neutral-400 not-data-disabled:has-[button[aria-expanded=true]]:border-neutral-400`,selected:`border-t border-b border-l border-r border-primary bg-surface-info text-primary`},fill:{normal:`border-t border-b border-l border-r border-transparent bg-secondary text-secondary-foreground`,selected:`border-t border-b border-l border-r border-transparent bg-primary text-white`},ghost:{normal:`border-t border-b border-l border-r border-transparent bg-transparent text-secondary-foreground not-data-disabled:hover:bg-secondary/40 not-data-disabled:has-[button:hover]:border-neutral-400 not-data-disabled:has-[button[aria-expanded=true]]:border-neutral-400`,selected:`border-t border-b border-l border-r border-primary bg-surface-info text-primary`}},C={outline:{normal:`text-muted-foreground not-disabled:hover:bg-outline-primary-hover not-disabled:active:bg-outline-primary-active`,selected:`text-secondary-foreground not-disabled:hover:bg-primary/10 not-disabled:active:bg-primary/20`},fill:{normal:`text-muted-foreground not-disabled:hover:bg-secondary-hover not-disabled:active:bg-secondary-active`,selected:`text-white not-disabled:hover:bg-primary-hover not-disabled:active:bg-primary-active`},ghost:{normal:`text-muted-foreground not-disabled:hover:bg-outline-primary-hover not-disabled:active:bg-outline-primary-active`,selected:`text-secondary-foreground not-disabled:hover:bg-primary/10 not-disabled:active:bg-primary/20`}},w={outline:{normal:`text-muted-foreground not-disabled:hover:bg-outline-primary-hover not-disabled:hover:text-secondary-foreground not-disabled:active:bg-outline-primary-active aria-expanded:bg-secondary aria-expanded:text-secondary-foreground`,selected:`text-muted-foreground not-disabled:hover:bg-primary/10 not-disabled:active:bg-primary/20 aria-expanded:bg-primary/10 aria-expanded:text-primary`},fill:{normal:`text-muted-foreground not-disabled:hover:bg-secondary-hover not-disabled:hover:text-secondary-foreground not-disabled:active:bg-secondary-active aria-expanded:bg-secondary-hover aria-expanded:text-secondary-foreground`,selected:`text-white not-disabled:hover:bg-primary-hover not-disabled:active:bg-primary-active aria-expanded:bg-primary-hover`},ghost:{normal:`text-muted-foreground not-disabled:hover:bg-outline-primary-hover not-disabled:hover:text-secondary-foreground not-disabled:active:bg-outline-primary-active aria-expanded:bg-secondary aria-expanded:text-secondary-foreground`,selected:`text-muted-foreground not-disabled:hover:bg-primary/10 not-disabled:active:bg-primary/20 aria-expanded:bg-primary/10 aria-expanded:text-primary`}},T={outline:{normal:`bg-secondary-border`,selected:`bg-primary/40`},fill:{normal:`bg-secondary-border`,selected:`bg-white/40`},ghost:{normal:`bg-transparent not-in-data-disabled:group-hover:bg-secondary-border not-in-data-disabled:group-has-[button:hover]:bg-secondary-border not-in-data-disabled:group-has-[button[aria-expanded=true]]:bg-secondary-border`,selected:`bg-primary/40`}}})))()}function D({className:e=`size-4`}){return(0,I.jsx)(`svg`,{"aria-hidden":`true`,className:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,I.jsx)(`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`})})}function O({className:e=`size-4`}){return(0,I.jsx)(`svg`,{"aria-hidden":`true`,className:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,I.jsx)(`path`,{d:`M12 3l8 6-3 12H7L4 9l8-6z`})})}function k({className:e=`size-4`}){return(0,I.jsx)(`svg`,{"aria-hidden":`true`,className:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,I.jsx)(`path`,{d:`M7 22a5 5 0 0 1-2-4c0-4 4-8 9-8s6 2 6 5c0 4-4 7-9 7a8 8 0 0 1-4-1`})})}function A({className:e=`size-4`}){return(0,I.jsx)(`svg`,{"aria-hidden":`true`,className:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:(0,I.jsx)(`circle`,{cx:`12`,cy:`12`,r:`9`})})}function j({className:e=`size-5`}){return(0,I.jsxs)(`svg`,{"aria-hidden":`true`,className:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,children:[(0,I.jsx)(`path`,{d:`m3 3 7.07 16.97 2.51-7.39 7.39-2.51L3 3z`}),(0,I.jsx)(`path`,{d:`m13 13 6 6`})]})}function M(e,t,n){let r=Object.keys(e).find(e=>e.startsWith(`__reactProps$`));if(!r)return;let i=Reflect.get(e,r)?.[t];typeof i==`function`&&i(n)}function N(e,t){let n=Object.keys(e).find(e=>e.startsWith(`__reactFiber$`));if(!n)return;let r=Reflect.get(e,n);for(;typeof r==`object`&&r;){let e=Reflect.get(r,`memoizedProps`);if(e&&`onValueChange`in e&&typeof e.onValueChange==`function`){e.onValueChange(t);return}r=Reflect.get(r,`return`)}}function P(e){let[t,n]=(0,F.useState)(`rectangle`),[r,i]=(0,F.useState)(!1),[a,o]=(0,F.useState)(`대기 중`);return(0,I.jsxs)(`div`,{className:`flex flex-col items-center gap-4 p-4 font-sans`,children:[(0,I.jsx)(y,{...e,items:U,selectedId:t,selected:r,onAction:e=>{i(e=>!e),o(`${e?.label??`도구`} 액션 실행 (${new Date().toLocaleTimeString()})`)},onSelect:e=>{n(e.id),o(`${e.label} 도구로 교체됨`)}}),(0,I.jsxs)(`div`,{className:`flex flex-col gap-1 border border-secondary-border bg-surface-muted p-3 text-compact text-secondary-foreground`,children:[(0,I.jsxs)(`div`,{children:[`활성화 상태 (selected):`,` `,(0,I.jsx)(`code`,{className:`font-bold text-primary`,children:String(r)})]}),(0,I.jsxs)(`div`,{children:[`현재 도구 (selectedId):`,` `,(0,I.jsx)(`code`,{className:`font-semibold text-secondary-foreground`,children:t})]}),(0,I.jsxs)(`div`,{children:[`최근 로그: `,(0,I.jsx)(`code`,{className:`text-muted-foreground`,children:a})]})]})]})}var F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{n(),F=r(),E(),I=i(),t(),{expect:L,fireEvent:R,fn:z,screen:B,userEvent:V,within:H}=__STORYBOOK_MODULE_TEST__,U=[{id:`rectangle`,label:`Rectangle`,icon:{main:(0,I.jsx)(D,{className:`size-5`}),menu:(0,I.jsx)(D,{className:`size-4`})}},{id:`polygon`,label:`Polygon`,icon:{main:(0,I.jsx)(O,{className:`size-5`}),menu:(0,I.jsx)(O,{className:`size-4`})}},{id:`lasso`,label:`Lasso`,icon:{main:(0,I.jsx)(k,{className:`size-5`}),menu:(0,I.jsx)(k,{className:`size-4`})}},{id:`circle`,label:`Circle`,icon:{main:(0,I.jsx)(A,{className:`size-5`}),menu:(0,I.jsx)(A,{className:`size-4`})},disabled:!0}],W={title:`Components/SplitToolButton`,component:y,tags:[`autodocs`],args:{onSelect:z(),onAction:z()},parameters:{layout:`centered`},argTypes:{variant:{control:`radio`,options:[`outline`,`fill`,`ghost`],description:`버튼의 스타일 변형입니다.`},selected:{control:`boolean`,description:`도구 활성화 여부입니다.`},longPressDelay:{control:{type:`number`,min:200,max:1500,step:50},description:`롱프레스 지연 시간(ms)입니다.`},disabled:{control:`boolean`,description:`비활성화 여부입니다.`}}},G={args:{items:U,defaultSelectedId:`rectangle`,variant:`outline`,selected:!1,longPressDelay:450},play:async({canvasElement:e,args:t})=>{let n=H(e),r=n.getByRole(`button`,{name:`Rectangle`});await V.click(r),await L(t.onAction).toHaveBeenCalledTimes(1);let i=n.getByRole(`combobox`,{name:`도구 선택 메뉴`});await V.click(i);let a=await B.findByRole(`option`,{name:/Polygon/});await V.click(a),await L(t.onSelect).toHaveBeenCalledTimes(1),await L(n.getByRole(`button`,{name:`Polygon`})).toBeInTheDocument()}},K={args:{items:[{id:`rect`,label:`Rect`,icon:(0,I.jsx)(D,{})},{id:`poly`,label:`Poly`,icon:(0,I.jsx)(O,{})}],longPressDelay:50,selected:!0},play:async({canvasElement:e,args:t})=>{let n=H(e).getByRole(`button`,{name:`Rect`});await R.pointerDown(n),await R.pointerOut(n),await R.pointerDown(n),await R.pointerCancel(n),await R.pointerDown(n),await new Promise(e=>setTimeout(e,80)),await R.pointerUp(n),await R.click(n,{detail:1}),await L(t.onAction).not.toHaveBeenCalled(),await R.pointerDown(n),await new Promise(e=>setTimeout(e,80)),await R.pointerUp(n),await R.click(n,{detail:0}),await L(t.onAction).toHaveBeenCalledTimes(1);let r=await B.findByRole(`option`,{name:/Poly/});await V.click(r),await L(t.onSelect).toHaveBeenCalledTimes(1),await L(t.onAction).toHaveBeenCalledTimes(1)}},q={render:e=>(0,I.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,I.jsx)(y,{...e,icon:(0,I.jsx)(j,{className:`size-5`}),label:`Select`,title:`객체 선택 도구`,variant:`outline`,selected:!1}),(0,I.jsx)(y,{label:`TextOnly`,variant:`ghost`})]}),play:async({canvasElement:e,args:t})=>{let n=H(e).getByRole(`button`,{name:`Select`});await R.pointerDown(n),await V.click(n),await L(t.onAction).toHaveBeenCalledTimes(1)}},J={render:()=>(0,I.jsxs)(`div`,{className:`flex items-center gap-6 p-4 font-sans text-xs`,children:[(0,I.jsxs)(`div`,{className:`flex flex-col items-center gap-2`,children:[(0,I.jsx)(y,{items:U,label:`그리기`,variant:`outline`}),(0,I.jsx)(`span`,{className:`text-muted-foreground`,children:`고정 라벨 (label="그리기")`})]}),(0,I.jsxs)(`div`,{className:`flex flex-col items-center gap-2`,children:[(0,I.jsx)(y,{items:U,variant:`outline`,className:`**:data-[item=dropdown]:bg-primary/30 **:data-[item=label]:font-semibold **:data-[item=main]:px-4`}),(0,I.jsx)(`span`,{className:`text-muted-foreground`,children:`data-item 슬롯 오버라이드`})]})]})},Y={render:()=>(0,I.jsxs)(`div`,{className:`flex flex-col gap-6 p-4 font-sans text-xs`,children:[(0,I.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,I.jsx)(`span`,{className:`font-semibold text-secondary-foreground`,children:`Split (With Items)`}),(0,I.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,I.jsxs)(`div`,{className:`flex flex-col items-center gap-2`,children:[(0,I.jsx)(y,{items:U,variant:`outline`}),(0,I.jsx)(`span`,{className:`text-muted-foreground`,children:`outline`})]}),(0,I.jsxs)(`div`,{className:`flex flex-col items-center gap-2`,children:[(0,I.jsx)(y,{items:U,variant:`fill`}),(0,I.jsx)(`span`,{className:`text-muted-foreground`,children:`fill`})]}),(0,I.jsxs)(`div`,{className:`flex flex-col items-center gap-2`,children:[(0,I.jsx)(y,{items:U,variant:`ghost`}),(0,I.jsx)(`span`,{className:`text-muted-foreground`,children:`ghost`})]})]})]}),(0,I.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,I.jsx)(`span`,{className:`font-semibold text-secondary-foreground`,children:`Single (No Items)`}),(0,I.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,I.jsxs)(`div`,{className:`flex flex-col items-center gap-2`,children:[(0,I.jsx)(y,{icon:(0,I.jsx)(D,{className:`size-5`}),label:`Rectangle`,variant:`outline`}),(0,I.jsx)(`span`,{className:`text-muted-foreground`,children:`outline`})]}),(0,I.jsxs)(`div`,{className:`flex flex-col items-center gap-2`,children:[(0,I.jsx)(y,{icon:(0,I.jsx)(D,{className:`size-5`}),label:`Rectangle`,variant:`fill`}),(0,I.jsx)(`span`,{className:`text-muted-foreground`,children:`fill`})]}),(0,I.jsxs)(`div`,{className:`flex flex-col items-center gap-2`,children:[(0,I.jsx)(y,{icon:(0,I.jsx)(D,{className:`size-5`}),label:`Rectangle`,variant:`ghost`}),(0,I.jsx)(`span`,{className:`text-muted-foreground`,children:`ghost`})]})]})]})]})},X={render:()=>(0,I.jsxs)(`div`,{className:`flex flex-col gap-6 p-4 font-sans text-xs`,children:[(0,I.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,I.jsx)(`span`,{className:`font-semibold text-secondary-foreground`,children:`Normal`}),(0,I.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,I.jsx)(y,{items:U,variant:`outline`,selected:!1}),(0,I.jsx)(y,{items:U,variant:`fill`,selected:!1}),(0,I.jsx)(y,{items:U,variant:`ghost`,selected:!1})]})]}),(0,I.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,I.jsx)(`span`,{className:`font-semibold text-primary`,children:`Selected (Active)`}),(0,I.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,I.jsx)(y,{items:U,variant:`outline`,selected:!0}),(0,I.jsx)(y,{items:U,variant:`fill`,selected:!0}),(0,I.jsx)(y,{items:U,variant:`ghost`,selected:!0})]})]}),(0,I.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,I.jsx)(`span`,{className:`font-semibold text-text-disabled`,children:`Disabled`}),(0,I.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,I.jsx)(y,{items:U,variant:`outline`,disabled:!0}),(0,I.jsx)(y,{items:U,variant:`fill`,disabled:!0}),(0,I.jsx)(y,{items:U,variant:`ghost`,disabled:!0})]})]})]}),play:async({canvasElement:e})=>{let t=e.querySelector(`[data-disabled] button[data-item="main"]`);t&&(await R.pointerDown(t),M(t,`onClick`,{preventDefault:()=>{},detail:1}));let n=e.querySelector(`button[data-item="main"]`);n&&(N(n,null),N(n,`circle`),N(n,`unknown-tool-id`))}},Z={args:{variant:`outline`,disabled:!1,longPressDelay:450},render:e=>(0,I.jsx)(P,{...e}),play:async({canvasElement:e})=>{let t=H(e),n=t.getByRole(`combobox`,{name:`도구 선택 메뉴`});await V.click(n);let r=await B.findByRole(`option`,{name:/Lasso/});await V.click(r),await L(t.getByText(`lasso`)).toBeInTheDocument()}},Q=[`Default`,`LongPressAndPlainIcon`,`SingleButton`,`FixedLabelAndCustomSlots`,`AllVariants`,`States`,`Controlled`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    items: selectTools,
    defaultSelectedId: 'rectangle',
    variant: 'outline',
    selected: false,
    longPressDelay: 450,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // 1) 메인 버튼 클릭 -> handleMainClick -> onAction 호출
    const mainBtn = canvas.getByRole('button', { name: 'Rectangle' });
    await userEvent.click(mainBtn);
    await expect(args.onAction).toHaveBeenCalledTimes(1);

    // 2) 드롭다운 화살표 클릭 -> 메뉴 오픈 -> Polygon 선택
    const menuBtn = canvas.getByRole('combobox', { name: '도구 선택 메뉴' });
    await userEvent.click(menuBtn);
    const polygonOption = await screen.findByRole('option', {
      name: /Polygon/,
    });
    await userEvent.click(polygonOption);

    await expect(args.onSelect).toHaveBeenCalledTimes(1);
    await expect(
      canvas.getByRole('button', { name: 'Polygon' }),
    ).toBeInTheDocument();
  },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    items: [
      { id: 'rect', label: 'Rect', icon: <RectangleIcon /> },
      { id: 'poly', label: 'Poly', icon: <PolygonIcon /> },
    ],
    longPressDelay: 50,
    selected: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const mainBtn = canvas.getByRole('button', { name: 'Rect' });

    // 1) pointerDown 직후 pointerOut / pointerCancel -> handlePointerLeaveOrCancel (221-222) 커버
    await fireEvent.pointerDown(mainBtn);
    await fireEvent.pointerOut(mainBtn);

    await fireEvent.pointerDown(mainBtn);
    await fireEvent.pointerCancel(mainBtn);

    // 2) 롱프레스 지연 시간(50ms) 경과 -> 자동 드롭다운 오픈 & 직후 마우스 클릭 무시
    await fireEvent.pointerDown(mainBtn);
    await new Promise(resolve => setTimeout(resolve, 80));
    await fireEvent.pointerUp(mainBtn);

    await fireEvent.click(mainBtn, { detail: 1 });
    await expect(args.onAction).not.toHaveBeenCalled();

    // 3) 롱프레스 트리거 후 키보드(detail: 0) 클릭 -> e.detail !== 0 거짓 분기 커버
    await fireEvent.pointerDown(mainBtn);
    await new Promise(resolve => setTimeout(resolve, 80));
    await fireEvent.pointerUp(mainBtn);
    await fireEvent.click(mainBtn, { detail: 0 });
    await expect(args.onAction).toHaveBeenCalledTimes(1);

    // 4) selected={true} 상태에서 메뉴 아이템(Poly) 선택 -> !selected 거짓 분기 커버
    const polyOption = await screen.findByRole('option', { name: /Poly/ });
    await userEvent.click(polyOption);
    await expect(args.onSelect).toHaveBeenCalledTimes(1);
    await expect(args.onAction).toHaveBeenCalledTimes(1);
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className="flex items-center gap-4">
      <SplitToolButton
        {...args}
        icon={<PointerIcon className="size-5" />}
        label="Select"
        title="객체 선택 도구"
        variant="outline"
        selected={false}
      />
      <SplitToolButton label="TextOnly" variant="ghost" />
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const selectBtn = canvas.getByRole('button', { name: 'Select' });

    // !hasDropdown 상태에서의 pointerDown 가드 커버
    await fireEvent.pointerDown(selectBtn);
    await userEvent.click(selectBtn);
    await expect(args.onAction).toHaveBeenCalledTimes(1);
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex items-center gap-6 p-4 font-sans text-xs">
      <div className="flex flex-col items-center gap-2">
        <SplitToolButton items={selectTools} label="그리기" variant="outline" />
        <span className="text-muted-foreground">
          고정 라벨 (label="그리기")
        </span>
      </div>

      <div className="flex flex-col items-center gap-2">
        <SplitToolButton
          items={selectTools}
          variant="outline"
          className="**:data-[item=dropdown]:bg-primary/30 **:data-[item=label]:font-semibold **:data-[item=main]:px-4"
        />
        <span className="text-muted-foreground">data-item 슬롯 오버라이드</span>
      </div>
    </div>
  ),
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-6 p-4 font-sans text-xs">
      <div className="flex flex-col gap-2">
        <span className="font-semibold text-secondary-foreground">
          Split (With Items)
        </span>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center gap-2">
            <SplitToolButton items={selectTools} variant="outline" />
            <span className="text-muted-foreground">outline</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <SplitToolButton items={selectTools} variant="fill" />
            <span className="text-muted-foreground">fill</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <SplitToolButton items={selectTools} variant="ghost" />
            <span className="text-muted-foreground">ghost</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-semibold text-secondary-foreground">
          Single (No Items)
        </span>
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center gap-2">
            <SplitToolButton
              icon={<RectangleIcon className="size-5" />}
              label="Rectangle"
              variant="outline"
            />
            <span className="text-muted-foreground">outline</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <SplitToolButton
              icon={<RectangleIcon className="size-5" />}
              label="Rectangle"
              variant="fill"
            />
            <span className="text-muted-foreground">fill</span>
          </div>
          <div className="flex flex-col items-center gap-2">
            <SplitToolButton
              icon={<RectangleIcon className="size-5" />}
              label="Rectangle"
              variant="ghost"
            />
            <span className="text-muted-foreground">ghost</span>
          </div>
        </div>
      </div>
    </div>
  ),
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-6 p-4 font-sans text-xs">
      <div className="flex flex-col gap-2">
        <span className="font-semibold text-secondary-foreground">Normal</span>
        <div className="flex items-center gap-6">
          <SplitToolButton
            items={selectTools}
            variant="outline"
            selected={false}
          />
          <SplitToolButton
            items={selectTools}
            variant="fill"
            selected={false}
          />
          <SplitToolButton
            items={selectTools}
            variant="ghost"
            selected={false}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-semibold text-primary">Selected (Active)</span>
        <div className="flex items-center gap-6">
          <SplitToolButton
            items={selectTools}
            variant="outline"
            selected={true}
          />
          <SplitToolButton items={selectTools} variant="fill" selected={true} />
          <SplitToolButton
            items={selectTools}
            variant="ghost"
            selected={true}
          />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <span className="font-semibold text-text-disabled">Disabled</span>
        <div className="flex items-center gap-6">
          <SplitToolButton items={selectTools} variant="outline" disabled />
          <SplitToolButton items={selectTools} variant="fill" disabled />
          <SplitToolButton items={selectTools} variant="ghost" disabled />
        </div>
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const disabledMainBtn = canvasElement.querySelector<HTMLButtonElement>(
      '[data-disabled] button[data-item="main"]',
    );

    if (disabledMainBtn) {
      await fireEvent.pointerDown(disabledMainBtn);
      // disabled 상태에서 handleMainClick 조기 반환(Line 228) 커버
      invokeReactPropHandler(disabledMainBtn, 'onClick', {
        preventDefault: () => {},
        detail: 1,
      });
    }

    // handleValueChange의 비문자열(Line 240) 및 disabled/미존재 아이템(Line 244) 방어 분기 커버
    const firstNormalBtn = canvasElement.querySelector(
      'button[data-item="main"]',
    );
    if (firstNormalBtn) {
      invokeBaseSelectValueChange(firstNormalBtn, null);
      invokeBaseSelectValueChange(firstNormalBtn, 'circle');
      invokeBaseSelectValueChange(firstNormalBtn, 'unknown-tool-id');
    }
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'outline',
    disabled: false,
    longPressDelay: 450,
  },
  render: args => <ControlledSplitToolButtonDemo {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const menuBtn = canvas.getByRole('combobox', { name: '도구 선택 메뉴' });
    await userEvent.click(menuBtn);
    const lassoOption = await screen.findByRole('option', { name: /Lasso/ });
    await userEvent.click(lassoOption);
    await expect(canvas.getByText('lasso')).toBeInTheDocument();
  },
}`,...Z.parameters?.docs?.source}}}})))()}$();export{Y as AllVariants,Z as Controlled,G as Default,J as FixedLabelAndCustomSlots,K as LongPressAndPlainIcon,q as SingleButton,X as States,Q as __namedExportsOrder,W as default};