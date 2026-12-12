import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-BmnYyKw6.js";import{n as a,t as o}from"./Button-zbT8arY_.js";import{n as s,t as c}from"./Checkbox-By3-asKC.js";import{i as l,n as u,r as d,t as f}from"./Collapsible-C0lujjs8.js";import{n as p,t as m}from"./TextField-DPpYRaa6.js";function h(){let[e,t]=(0,_.useState)(`트랜지션 완료 이벤트 대기 중...`);return(0,v.jsxs)(`div`,{className:`flex w-88 flex-col gap-3`,children:[(0,v.jsxs)(f,{defaultOpen:!1,className:`border border-secondary-border bg-white`,children:[(0,v.jsxs)(`div`,{className:`flex items-center justify-between border-b border-secondary-border/60 p-3`,children:[(0,v.jsx)(`span`,{className:`text-xs font-semibold text-secondary-foreground`,children:`GIS 뷰포트 레이아웃 패널`}),(0,v.jsx)(d,{render:(0,v.jsx)(o,{size:`sm`,variant:`outline-secondary`,children:`열기/닫기`})})]}),(0,v.jsx)(u,{"data-testid":`transition-panel`,onTransitionEnd:(e,n)=>{e.propertyName===`height`&&t(n?`패널 열림 완료 -> map.updateSize() 동기화 실행`:`패널 닫힘 완료 -> map.updateSize() 동기화 실행`)},children:(0,v.jsxs)(`div`,{className:`flex flex-col gap-2.5 p-3 text-2xs text-neutral-600`,children:[(0,v.jsx)(`p`,{children:`패널이 완전히 열리거나 닫힌 시점에 캔버스 비율 왜곡 방지를 위한 지도 리사이즈 함수가 트리거됩니다.`}),(0,v.jsx)(`div`,{className:`rounded-none bg-neutral-100 p-2 font-mono text-neutral-700`,children:`mapManager.getMap()?.updateSize();`})]})})]}),(0,v.jsx)(`div`,{className:`rounded-none border border-secondary-border bg-neutral-50 px-3 py-2`,children:(0,v.jsxs)(`span`,{className:`block font-mono text-2xs text-neutral-500`,children:[`로그: `,(0,v.jsx)(`strong`,{className:`text-neutral-800`,children:e})]})})]})}function g(){let[e,t]=(0,_.useState)(!1);return(0,v.jsxs)(f,{open:e,onOpenChange:t,className:`w-84 border border-secondary-border bg-white`,children:[(0,v.jsx)(d,{className:`flex w-full items-center justify-between p-3 text-left hover:bg-neutral-50`,render:(0,v.jsxs)(`button`,{type:`button`,children:[(0,v.jsx)(`span`,{className:`text-xs font-semibold text-secondary-foreground`,children:`고급 렌더링 옵션`}),(0,v.jsx)(`svg`,{"aria-hidden":`true`,xmlns:`http://www.w3.org/2000/svg`,viewBox:`0 0 20 20`,fill:`currentColor`,className:`size-4 text-neutral-500 transition-transform duration-200 ${e?`rotate-180`:``}`,children:(0,v.jsx)(`path`,{fillRule:`evenodd`,d:`M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z`,clipRule:`evenodd`})})]})}),(0,v.jsx)(u,{children:(0,v.jsxs)(`div`,{className:`flex flex-col gap-3 border-t border-secondary-border p-3`,children:[(0,v.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,v.jsx)(`span`,{className:`text-2xs text-neutral-600`,children:`BBOX 패치 분할`}),(0,v.jsx)(c,{size:`sm`,defaultChecked:!0,id:`opt-bbox`})]}),(0,v.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,v.jsx)(`span`,{className:`text-2xs text-neutral-600`,children:`WebWorker 렌더링`}),(0,v.jsx)(c,{size:`sm`,defaultChecked:!0,id:`opt-worker`})]})]})})]})}var _,v,y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),_=r(),a(),s(),l(),p(),v=i(),t(),{expect:y,fireEvent:b,fn:x,userEvent:S,within:C}=__STORYBOOK_MODULE_TEST__,w={title:`Components/Collapsible`,component:f,subcomponents:{CollapsibleTrigger:d,CollapsibleContent:u},parameters:{layout:`centered`},tags:[`autodocs`],args:{onOpenChange:x()},argTypes:{open:{control:`boolean`,description:`패널의 펼침/접힘 상태 (제어)`},defaultOpen:{control:`boolean`,description:`초기 펼침 상태 (비제어)`,table:{defaultValue:{summary:`false`}}},disabled:{control:`boolean`,description:`인터랙션 비활성화 여부`,table:{defaultValue:{summary:`false`}}}}},T={args:{defaultOpen:!0},render:e=>(0,v.jsxs)(f,{...e,className:`w-80 border border-secondary-border p-3`,children:[(0,v.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,v.jsx)(`span`,{className:`text-xs font-semibold text-secondary-foreground`,children:`도면 기본 정보`}),(0,v.jsx)(d,{render:(0,v.jsx)(o,{size:`sm`,variant:`outline-secondary`,children:`토글`})})]}),(0,v.jsx)(u,{children:(0,v.jsxs)(`div`,{className:`mt-3 flex flex-col gap-2 border-t border-secondary-border/60 pt-3 text-2xs text-neutral-600`,children:[(0,v.jsx)(`p`,{children:`• 좌표계: EPSG:5179 (Korea 2000)`}),(0,v.jsx)(`p`,{children:`• 단위: 미터 (m)`}),(0,v.jsx)(`p`,{children:`• 레이어 개수: 12개`})]})})]}),play:async({canvasElement:e,args:t})=>{let n=C(e).getByRole(`button`,{name:`토글`});await S.click(n),await y(t.onOpenChange).toHaveBeenCalledTimes(1),await S.click(n),await y(t.onOpenChange).toHaveBeenCalledTimes(2)}},E={render:()=>(0,v.jsx)(h,{}),play:async({canvasElement:e})=>{let t=C(e),n=t.getByRole(`button`,{name:`열기/닫기`}),r=t.getByTestId(`transition-panel`);await S.click(n),await b.transitionEnd(r,{propertyName:`opacity`}),await b.transitionEnd(r,{propertyName:`height`}),await y(await t.findByText(/패널 열림 완료 -> map\.updateSize\(\)/)).toBeInTheDocument(),await S.click(n),await b.transitionEnd(r,{propertyName:`height`}),await y(await t.findByText(/패널 닫힘 완료 -> map\.updateSize\(\)/)).toBeInTheDocument()}},D={render:()=>(0,v.jsx)(g,{})},O={render:()=>(0,v.jsxs)(`div`,{className:`flex w-88 flex-col gap-2`,children:[(0,v.jsxs)(f,{defaultOpen:!0,className:`border border-secondary-border bg-white shadow-xs`,children:[(0,v.jsxs)(`div`,{className:`flex items-center justify-between border-b border-secondary-border bg-neutral-50/75 px-3 py-2`,children:[(0,v.jsx)(`span`,{className:`text-xs font-semibold text-secondary-foreground`,children:`레이어 메타데이터`}),(0,v.jsx)(d,{render:(0,v.jsx)(o,{size:`sm`,variant:`outline-secondary`,children:`열기/닫기`})})]}),(0,v.jsx)(u,{children:(0,v.jsxs)(`div`,{className:`flex flex-col gap-2.5 p-3`,children:[(0,v.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,v.jsx)(`span`,{className:`w-20 text-2xs text-neutral-600`,children:`레이어명`}),(0,v.jsx)(m,{size:`sm`,defaultValue:`tl_scco_ctprvn`,className:`grow font-mono`})]}),(0,v.jsxs)(`div`,{className:`flex items-center justify-between gap-2`,children:[(0,v.jsx)(`span`,{className:`w-20 text-2xs text-neutral-600`,children:`허용 오차`}),(0,v.jsx)(m,{size:`sm`,defaultValue:`0.5m`,className:`grow font-mono`})]})]})})]}),(0,v.jsxs)(f,{className:`border border-secondary-border bg-white shadow-xs`,children:[(0,v.jsxs)(`div`,{className:`flex items-center justify-between border-b border-secondary-border bg-neutral-50/75 px-3 py-2`,children:[(0,v.jsx)(`span`,{className:`text-xs font-semibold text-secondary-foreground`,children:`공간 필터 (BBOX)`}),(0,v.jsx)(d,{render:(0,v.jsx)(o,{size:`sm`,variant:`outline-secondary`,children:`열기/닫기`})})]}),(0,v.jsx)(u,{children:(0,v.jsxs)(`div`,{className:`flex flex-col gap-2 p-3 text-2xs text-neutral-600`,children:[(0,v.jsx)(`p`,{children:`현재 뷰포트 영역(Envelope) 내 피처만 렌더링되도록 쿼리가 제한됩니다.`}),(0,v.jsx)(`div`,{className:`flex justify-end pt-1`,children:(0,v.jsx)(o,{size:`sm`,variant:`primary`,children:`필터 적용`})})]})})]})]})},k={render:()=>(0,v.jsxs)(f,{disabled:!0,className:`w-80 border border-secondary-border p-3 opacity-60`,children:[(0,v.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,v.jsx)(`span`,{className:`text-xs font-semibold text-secondary-foreground`,children:`잠긴 설정 패널`}),(0,v.jsx)(d,{render:(0,v.jsx)(o,{size:`sm`,variant:`outline-secondary`,disabled:!0,children:`접힘 고정`})})]}),(0,v.jsx)(u,{children:(0,v.jsx)(`p`,{className:`mt-2 text-2xs text-neutral-500`,children:`비활성화되어 열 수 없습니다.`})})]})},A=[`Default`,`TransitionEndEvent`,`AccordionStyle`,`LayerPropertyPanel`,`Disabled`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true,
  },
  render: args => (
    <Collapsible {...args} className="w-80 border border-secondary-border p-3">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-secondary-foreground">
          도면 기본 정보
        </span>
        <CollapsibleTrigger
          render={
            <Button size="sm" variant="outline-secondary">
              토글
            </Button>
          }
        />
      </div>
      <CollapsibleContent>
        <div className="mt-3 flex flex-col gap-2 border-t border-secondary-border/60 pt-3 text-2xs text-neutral-600">
          <p>• 좌표계: EPSG:5179 (Korea 2000)</p>
          <p>• 단위: 미터 (m)</p>
          <p>• 레이어 개수: 12개</p>
        </div>
      </CollapsibleContent>
    </Collapsible>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const toggleBtn = canvas.getByRole('button', { name: '토글' });

    await userEvent.click(toggleBtn);
    await expect(args.onOpenChange).toHaveBeenCalledTimes(1);

    await userEvent.click(toggleBtn);
    await expect(args.onOpenChange).toHaveBeenCalledTimes(2);
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => <TransitionEndDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const toggleBtn = canvas.getByRole('button', { name: '열기/닫기' });
    const panel = canvas.getByTestId('transition-panel');

    // 1. 패널 열기 클릭 후 opacity(무시 분기) 및 height(열림 완료 분기) transitionEnd 발화
    await userEvent.click(toggleBtn);
    await fireEvent.transitionEnd(panel, { propertyName: 'opacity' });
    await fireEvent.transitionEnd(panel, { propertyName: 'height' });
    await expect(
      await canvas.findByText(/패널 열림 완료 -> map\\.updateSize\\(\\)/),
    ).toBeInTheDocument();

    // 2. 패널 닫기 클릭 후 height(닫힘 완료 분기) transitionEnd 발화
    await userEvent.click(toggleBtn);
    await fireEvent.transitionEnd(panel, { propertyName: 'height' });
    await expect(
      await canvas.findByText(/패널 닫힘 완료 -> map\\.updateSize\\(\\)/),
    ).toBeInTheDocument();
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => <AccordionDemo />,
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-88 flex-col gap-2">
      <Collapsible
        defaultOpen
        className="border border-secondary-border bg-white shadow-xs"
      >
        <div className="flex items-center justify-between border-b border-secondary-border bg-neutral-50/75 px-3 py-2">
          <span className="text-xs font-semibold text-secondary-foreground">
            레이어 메타데이터
          </span>
          <CollapsibleTrigger
            render={
              <Button size="sm" variant="outline-secondary">
                열기/닫기
              </Button>
            }
          />
        </div>
        <CollapsibleContent>
          <div className="flex flex-col gap-2.5 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="w-20 text-2xs text-neutral-600">레이어명</span>
              <TextField
                size="sm"
                defaultValue="tl_scco_ctprvn"
                className="grow font-mono"
              />
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="w-20 text-2xs text-neutral-600">허용 오차</span>
              <TextField
                size="sm"
                defaultValue="0.5m"
                className="grow font-mono"
              />
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>

      <Collapsible className="border border-secondary-border bg-white shadow-xs">
        <div className="flex items-center justify-between border-b border-secondary-border bg-neutral-50/75 px-3 py-2">
          <span className="text-xs font-semibold text-secondary-foreground">
            공간 필터 (BBOX)
          </span>
          <CollapsibleTrigger
            render={
              <Button size="sm" variant="outline-secondary">
                열기/닫기
              </Button>
            }
          />
        </div>
        <CollapsibleContent>
          <div className="flex flex-col gap-2 p-3 text-2xs text-neutral-600">
            <p>
              현재 뷰포트 영역(Envelope) 내 피처만 렌더링되도록 쿼리가
              제한됩니다.
            </p>
            <div className="flex justify-end pt-1">
              <Button size="sm" variant="primary">
                필터 적용
              </Button>
            </div>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  ),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Collapsible
      disabled
      className="w-80 border border-secondary-border p-3 opacity-60"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-secondary-foreground">
          잠긴 설정 패널
        </span>
        <CollapsibleTrigger
          render={
            <Button size="sm" variant="outline-secondary" disabled>
              접힘 고정
            </Button>
          }
        />
      </div>
      <CollapsibleContent>
        <p className="mt-2 text-2xs text-neutral-500">
          비활성화되어 열 수 없습니다.
        </p>
      </CollapsibleContent>
    </Collapsible>
  ),
}`,...k.parameters?.docs?.source}}}})))()}j();export{D as AccordionStyle,T as Default,k as Disabled,O as LayerPropertyPanel,E as TransitionEndEvent,A as __namedExportsOrder,w as default};