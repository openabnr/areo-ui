import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-D2konXSb.js";import{g as r,n as i}from"./iframe-DDiSzWj6.js";import{n as a,t as o}from"./ResizablePanel-BU-_l6wV.js";async function s(e,t,n){let r=e.ownerDocument.defaultView;if(!r)return;let i=e.getBoundingClientRect(),a=i.left+(n===0?0:20),o=i.top+(t===0?0:20);await p.mouseDown(e,{button:0,clientX:a,clientY:o}),await p.mouseMove(r,{button:0,clientX:a+t,clientY:o+n}),await p.mouseUp(r,{button:0,clientX:a+t,clientY:o+n})}function c({title:e,description:t}){return(0,d.jsxs)(`div`,{className:`flex size-full flex-col bg-areo-background text-areo-foreground`,children:[(0,d.jsx)(`div`,{className:`flex h-10 shrink-0 items-center border-b bg-surface-muted/40 px-3 select-none`,children:(0,d.jsx)(`span`,{className:`text-xs font-semibold`,children:e})}),(0,d.jsx)(`div`,{className:`flex flex-1 flex-col gap-2 overflow-auto p-3 text-xs text-muted-foreground`,children:(0,d.jsx)(`p`,{className:`leading-relaxed`,children:t})})]})}function l(e){let[t,n]=(0,u.useState)(300),[r,i]=(0,u.useState)(!0);return(0,d.jsxs)(`div`,{className:`flex h-screen w-full flex-col overflow-hidden`,children:[(0,d.jsxs)(`header`,{className:`flex h-12 shrink-0 items-center justify-between border-b bg-areo-background px-4`,children:[(0,d.jsxs)(`div`,{className:`flex items-center gap-2 text-xs`,children:[(0,d.jsxs)(`span`,{className:`font-semibold`,children:[`현재 너비: `,t,`px`]}),[240,360,480].map(e=>(0,d.jsxs)(`button`,{type:`button`,onClick:()=>n(e),className:`cursor-pointer rounded-sm border border-input-border px-2 py-1 hover:bg-accent`,children:[e,`px`]},e))]}),(0,d.jsx)(`button`,{type:`button`,onClick:()=>i(e=>!e),className:`cursor-pointer rounded-sm border border-input-border px-2.5 py-1 text-xs font-medium hover:bg-accent`,children:r?`리사이즈 잠금`:`리사이즈 허용`})]}),(0,d.jsxs)(`div`,{className:`flex flex-1 overflow-hidden bg-surface-muted/20`,children:[(0,d.jsx)(o,{...e,width:t,defaultHeight:`100%`,minWidth:200,maxWidth:600,resizable:r,className:`border-r`,onResizeStop:(t,r)=>{n(t),e.onResizeStop?.(t,r)},children:(0,d.jsxs)(`div`,{className:`box-border flex size-full flex-col gap-3 bg-areo-background p-3 text-xs`,children:[(0,d.jsx)(`span`,{className:`font-semibold`,children:`제어형 패널 (잠금 토글 시 상태 유지)`}),(0,d.jsx)(`input`,{type:`text`,"aria-label":`상태 유지 확인 입력창`,placeholder:`텍스트 입력 후 리사이즈 잠금을 토글하세요`,className:`rounded-sm border border-input-border px-2 py-1.5 text-xs`})]})}),(0,d.jsx)(`main`,{className:`flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground`,children:`제어형 레이아웃 뷰포트`})]})]})}var u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D;function O(){return(O=e((()=>{n(),u=r(),a(),d=i(),t(),{expect:f,fireEvent:p,fn:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_=`bg-surface-muted/20 flex h-screen w-full overflow-hidden`,v=`bg-surface-muted/20 flex h-screen w-full flex-col overflow-hidden`,y={title:`Layout/ResizablePanel`,component:o,parameters:{layout:`fullscreen`},tags:[`autodocs`],args:{onResizeStart:m(),onResize:m(),onResizeStop:m()},argTypes:{defaultWidth:{control:`text`,description:`초기 너비 (비제어 모드)`},defaultHeight:{control:`text`,description:`초기 높이 (비제어 모드)`},width:{control:`text`,description:`외부 제어 너비`},height:{control:`text`,description:`외부 제어 높이`},minWidth:{control:`number`,description:`최소 너비 제한`},maxWidth:{control:`number`,description:`최대 너비 제한`},minHeight:{control:`number`,description:`최소 높이 제한`},maxHeight:{control:`number`,description:`최대 높이 제한`},resizable:{control:`boolean`,description:`리사이징 활성화 여부`},contentSlot:{control:`text`,description:`내부 콘텐츠 컨테이너의 data-slot 속성값`}}},b={render:e=>(0,d.jsxs)(`div`,{className:_,children:[(0,d.jsx)(o,{...e,className:`border-r`,children:(0,d.jsx)(c,{title:`탐색기 패널`,description:`우측 경계선을 드래그하여 너비를 조절할 수 있습니다.`})}),(0,d.jsx)(`main`,{className:`flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground`,children:`메인 콘텐츠 영역`})]}),args:{defaultWidth:320,defaultHeight:`100%`,minWidth:200,maxWidth:600,resizable:!0},play:async({canvasElement:e,args:t})=>{await s(g(e).getByRole(`button`,{name:`right resize handle`}),50,0),await f(t.onResizeStart).toHaveBeenCalled(),await f(t.onResize).toHaveBeenCalled(),await f(t.onResizeStop).toHaveBeenCalled();let n=e.querySelector(`[data-slot="resizable-panel-content"]`);n&&(await p.scroll(n),Object.defineProperty(n,"scrollLeft",{writable:!0,value:30}),await p.scroll(n),await f(n.scrollLeft).toBe(0))}},x={render:e=>(0,d.jsxs)(`div`,{className:_,children:[(0,d.jsx)(`main`,{className:`flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground`,children:`메인 작업 영역`}),(0,d.jsx)(o,{...e,className:`border-l`,resizeDirections:{left:!0},children:(0,d.jsx)(c,{title:`속성 인스펙터`,description:`좌측 경계선을 드래그하여 패널 너비를 조절합니다.`})})]}),args:{defaultWidth:340,defaultHeight:`100%`,minWidth:220,maxWidth:560,resizable:!0}},S={render:e=>(0,d.jsxs)(`div`,{className:v,children:[(0,d.jsx)(o,{...e,className:`border-b`,resizeDirections:{bottom:!0},children:(0,d.jsx)(c,{title:`상단 필터 바`,description:`하단 경계선을 드래그하여 높이를 조절합니다.`})}),(0,d.jsx)(`main`,{className:`flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground`,children:`중앙 뷰포트`}),(0,d.jsx)(o,{defaultWidth:`100%`,defaultHeight:180,minHeight:100,maxHeight:360,className:`border-t`,resizeDirections:{top:!0},children:(0,d.jsx)(c,{title:`하단 로그 콘솔`,description:`상단 경계선을 드래그하여 높이를 조절합니다.`})})]}),args:{defaultWidth:`100%`,defaultHeight:180,minHeight:100,maxHeight:360,resizable:!0},play:async({canvasElement:e,args:t})=>{await s(g(e).getByRole(`button`,{name:`bottom resize handle`}),0,40),await f(t.onResizeStop).toHaveBeenCalled()}},C={render:e=>(0,d.jsx)(`div`,{className:`flex h-screen w-full items-start bg-surface-muted/20 p-6`,children:(0,d.jsx)(o,{...e,className:`rounded-md border shadow-xs`,resizeDirections:{right:!0,bottom:!0,bottomRight:!0},children:(0,d.jsx)(c,{title:`2D 자유 크기 패널`,description:`우측, 하단 또는 우하단 모서리를 드래그해 가로·세로를 동시에 조절합니다.`})})}),args:{defaultWidth:360,defaultHeight:240,minWidth:200,maxWidth:720,minHeight:140,maxHeight:540,resizable:!0},play:async({canvasElement:e,args:t})=>{let n=g(e);await s(n.getByRole(`button`,{name:`right resize handle`}),40,0),await s(n.getByRole(`button`,{name:`bottom resize handle`}),0,30),await f(t.onResizeStop).toHaveBeenCalledTimes(2)}},w={render:()=>(0,d.jsxs)(`div`,{className:_,children:[(0,d.jsx)(o,{resizable:!1,defaultWidth:`40%`,defaultHeight:`100%`,className:`border-r`,children:(0,d.jsx)(c,{title:`고정 크기 패널`,description:`resizable={false} 상태에서는 핸들이 렌더링되지 않습니다.`})}),(0,d.jsx)(`main`,{className:`flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground`,children:`메인 영역`})]}),play:async({canvasElement:e})=>{let t=g(e);await f(t.queryByRole(`button`,{name:/resize handle/i})).toBeNull()}},T={render:e=>(0,d.jsx)(l,{...e}),play:async({canvasElement:e})=>{let t=g(e),n=t.getByLabelText(`상태 유지 확인 입력창`);await h.type(n,`keep-state`),await h.click(t.getByRole(`button`,{name:`480px`})),await f(t.getByText(`현재 너비: 480px`)).toBeInTheDocument(),await h.click(t.getByRole(`button`,{name:`리사이즈 잠금`})),await f(t.queryByRole(`button`,{name:`right resize handle`})).toBeNull(),await f(n).toHaveValue(`keep-state`),await h.click(t.getByRole(`button`,{name:`리사이즈 허용`})),await f(t.getByRole(`button`,{name:`right resize handle`})).toBeInTheDocument()}},E={render:e=>(0,d.jsxs)(`div`,{className:_,children:[(0,d.jsx)(o,{...e,className:`border-r`,resizeHandleClasses:{right:`hover:bg-primary/40 active:bg-primary/60`},children:(0,d.jsx)(c,{title:`커스텀 핸들 스타일`,description:`우측 핸들에 사용자 정의 호버/활성 스타일이 기본 핸들 클래스와 병합됩니다.`})}),(0,d.jsx)(`main`,{className:`flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground`,children:`메인 영역`})]}),args:{defaultWidth:300,defaultHeight:`100%`,minWidth:200,maxWidth:500,resizable:!0},play:async({canvasElement:e})=>{let t=g(e).getByRole(`button`,{name:`right resize handle`});await f(t.className).toContain(`hover:bg-primary/40`)}},D=[`Default`,`RightEdge`,`VerticalDock`,`MultiDirection`,`NonResizable`,`ControlledSize`,`CustomHandleStyle`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className={HORIZONTAL_STAGE_CLASS}>
      <ResizablePanel {...args} className="border-r">
        <PanelBody
          title="탐색기 패널"
          description="우측 경계선을 드래그하여 너비를 조절할 수 있습니다."
        />
      </ResizablePanel>

      <main className="flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground">
        메인 콘텐츠 영역
      </main>
    </div>
  ),
  args: {
    defaultWidth: 320,
    defaultHeight: '100%',
    minWidth: 200,
    maxWidth: 600,
    resizable: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const rightHandle = canvas.getByRole('button', {
      name: 'right resize handle',
    });

    await dragResizeHandle(rightHandle, 50, 0);
    await expect(args.onResizeStart).toHaveBeenCalled();
    await expect(args.onResize).toHaveBeenCalled();
    await expect(args.onResizeStop).toHaveBeenCalled();

    const contentBox = canvasElement.querySelector<HTMLElement>(
      '[data-slot="resizable-panel-content"]',
    );
    if (contentBox) {
      await fireEvent.scroll(contentBox);

      Object.defineProperty(contentBox, 'scrollLeft', {
        writable: true,
        value: 30,
      });
      await fireEvent.scroll(contentBox);
      await expect(contentBox.scrollLeft).toBe(0);
    }
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className={HORIZONTAL_STAGE_CLASS}>
      <main className="flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground">
        메인 작업 영역
      </main>

      <ResizablePanel
        {...args}
        className="border-l"
        resizeDirections={{ left: true }}
      >
        <PanelBody
          title="속성 인스펙터"
          description="좌측 경계선을 드래그하여 패널 너비를 조절합니다."
        />
      </ResizablePanel>
    </div>
  ),
  args: {
    defaultWidth: 340,
    defaultHeight: '100%',
    minWidth: 220,
    maxWidth: 560,
    resizable: true,
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className={VERTICAL_STAGE_CLASS}>
      <ResizablePanel
        {...args}
        className="border-b"
        resizeDirections={{ bottom: true }}
      >
        <PanelBody
          title="상단 필터 바"
          description="하단 경계선을 드래그하여 높이를 조절합니다."
        />
      </ResizablePanel>

      <main className="flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground">
        중앙 뷰포트
      </main>

      <ResizablePanel
        defaultWidth="100%"
        defaultHeight={180}
        minHeight={100}
        maxHeight={360}
        className="border-t"
        resizeDirections={{ top: true }}
      >
        <PanelBody
          title="하단 로그 콘솔"
          description="상단 경계선을 드래그하여 높이를 조절합니다."
        />
      </ResizablePanel>
    </div>
  ),
  args: {
    defaultWidth: '100%',
    defaultHeight: 180,
    minHeight: 100,
    maxHeight: 360,
    resizable: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const bottomHandle = canvas.getByRole('button', {
      name: 'bottom resize handle',
    });

    await dragResizeHandle(bottomHandle, 0, 40);
    await expect(args.onResizeStop).toHaveBeenCalled();
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className="flex h-screen w-full items-start bg-surface-muted/20 p-6">
      <ResizablePanel
        {...args}
        className="rounded-md border shadow-xs"
        resizeDirections={{ right: true, bottom: true, bottomRight: true }}
      >
        <PanelBody
          title="2D 자유 크기 패널"
          description="우측, 하단 또는 우하단 모서리를 드래그해 가로·세로를 동시에 조절합니다."
        />
      </ResizablePanel>
    </div>
  ),
  args: {
    defaultWidth: 360,
    defaultHeight: 240,
    minWidth: 200,
    maxWidth: 720,
    minHeight: 140,
    maxHeight: 540,
    resizable: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    const rightHandle = canvas.getByRole('button', {
      name: 'right resize handle',
    });
    await dragResizeHandle(rightHandle, 40, 0);

    const bottomHandle = canvas.getByRole('button', {
      name: 'bottom resize handle',
    });
    await dragResizeHandle(bottomHandle, 0, 30);

    await expect(args.onResizeStop).toHaveBeenCalledTimes(2);
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className={HORIZONTAL_STAGE_CLASS}>
      <ResizablePanel
        resizable={false}
        defaultWidth="40%"
        defaultHeight="100%"
        className="border-r"
      >
        <PanelBody
          title="고정 크기 패널"
          description="resizable={false} 상태에서는 핸들이 렌더링되지 않습니다."
        />
      </ResizablePanel>
      <main className="flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground">
        메인 영역
      </main>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.queryByRole('button', { name: /resize handle/i }),
    ).toBeNull();
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledResizeDemo {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('상태 유지 확인 입력창');

    await userEvent.type(input, 'keep-state');
    await userEvent.click(canvas.getByRole('button', { name: '480px' }));
    await expect(canvas.getByText('현재 너비: 480px')).toBeInTheDocument();

    await userEvent.click(
      canvas.getByRole('button', { name: '리사이즈 잠금' }),
    );
    await expect(
      canvas.queryByRole('button', { name: 'right resize handle' }),
    ).toBeNull();
    await expect(input).toHaveValue('keep-state');

    await userEvent.click(
      canvas.getByRole('button', { name: '리사이즈 허용' }),
    );
    await expect(
      canvas.getByRole('button', { name: 'right resize handle' }),
    ).toBeInTheDocument();
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className={HORIZONTAL_STAGE_CLASS}>
      <ResizablePanel
        {...args}
        className="border-r"
        resizeHandleClasses={{
          right: 'hover:bg-primary/40 active:bg-primary/60',
        }}
      >
        <PanelBody
          title="커스텀 핸들 스타일"
          description="우측 핸들에 사용자 정의 호버/활성 스타일이 기본 핸들 클래스와 병합됩니다."
        />
      </ResizablePanel>

      <main className="flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground">
        메인 영역
      </main>
    </div>
  ),
  args: {
    defaultWidth: 300,
    defaultHeight: '100%',
    minWidth: 200,
    maxWidth: 500,
    resizable: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const rightHandle = canvas.getByRole('button', {
      name: 'right resize handle',
    });
    await expect(rightHandle.className).toContain('hover:bg-primary/40');
  },
}`,...E.parameters?.docs?.source}}}})))()}O();export{T as ControlledSize,E as CustomHandleStyle,b as Default,C as MultiDirection,w as NonResizable,x as RightEdge,S as VerticalDock,D as __namedExportsOrder,y as default};