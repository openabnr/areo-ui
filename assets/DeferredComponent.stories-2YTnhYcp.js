import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-D2konXSb.js";import{g as r,n as i}from"./iframe-Bcu6gUsV.js";import{n as a,t as o}from"./Button-B1xCoFUK.js";import{n as s,t as c}from"./createLucideIcon-D402gM1L.js";import{n as l,t as u}from"./DeferredComponent-B7ppDf2d.js";var d,f;function p(){return(p=e((()=>{s(),d={name:`loader-circle`,size:24,node:[[`path`,{d:`M21 12a9 9 0 1 1-6.219-8.56`,key:`13zald`}]],aliases:[`loader-2`]},d.node,f=c(d)})))()}var m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),m=r(),p(),a(),l(),h=i(),t(),{expect:g,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Feedback/DeferredComponent`,component:u,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{timeout:{control:{type:`number`,step:100},description:`렌더링을 지연시킬 시간 (밀리초 단위)`},children:{control:!1,description:`지연 후 마운트될 대상 자식 요소`}}},b={render:e=>(0,h.jsxs)(`div`,{className:`flex flex-col items-center gap-3 p-6 text-center`,children:[(0,h.jsxs)(`p`,{className:`text-xs text-muted-foreground`,children:[e.timeout,`ms가 경과하면 아래 영역이 나타납니다.`]}),(0,h.jsx)(u,{...e,children:(0,h.jsxs)(`div`,{className:`animate-in rounded-md border border-primary/20 bg-primary/10 px-4 py-3 text-xs font-semibold text-primary fade-in`,children:[e.timeout,`ms 지연 후 렌더링된 컴포넌트입니다.`]})})]}),args:{timeout:50},play:async({canvasElement:e})=>{let t=v(e);await g(await t.findByText(/지연 후 렌더링된 컴포넌트입니다/)).toBeInTheDocument()}},x={render:e=>{let[t,n]=(0,m.useState)(0);return(0,h.jsxs)(`div`,{className:`flex flex-col items-center gap-4 p-6 text-center`,children:[(0,h.jsx)(o,{variant:`secondary`,size:`sm`,onClick:()=>n(e=>e+1),children:`타이머 재시작 (Remount)`}),(0,h.jsx)(`div`,{className:`flex h-16 w-80 items-center justify-center rounded-lg border border-dashed border-secondary-border p-4`,children:(0,h.jsx)(u,{...e,children:(0,h.jsxs)(`span`,{className:`animate-in text-xs font-semibold text-areo-foreground fade-in`,children:[`마운트 완료 (`,e.timeout,`ms 경과)`]})},t)})]})},args:{timeout:200},play:async({canvasElement:e})=>{let t=v(e),n=t.getByRole(`button`,{name:`타이머 재시작 (Remount)`});await _.click(n),await g(await t.findByText(/마운트 완료/)).toBeInTheDocument()}},S={render:()=>{let[e,t]=(0,m.useState)(!1),[n,r]=(0,m.useState)(null),i=e=>{t(!0),r(null),setTimeout(()=>{t(!1),r(`요청 완료 (${e}ms 소요)`)},e)};return(0,h.jsxs)(`div`,{className:`flex flex-col items-center gap-4 p-6`,children:[(0,h.jsxs)(`div`,{className:`flex gap-2`,children:[(0,h.jsx)(o,{size:`sm`,variant:`outline-primary`,disabled:e,onClick:()=>i(150),children:`빠른 API (150ms) - 스피너 안 뜸`}),(0,h.jsx)(o,{size:`sm`,variant:`outline-primary`,disabled:e,onClick:()=>i(1200),children:`느린 API (1200ms) - 300ms 후 스피너 노출`})]}),(0,h.jsxs)(`div`,{className:`flex h-20 w-80 flex-col items-center justify-center rounded-lg border bg-surface-muted/10 p-4`,children:[e&&(0,h.jsx)(u,{timeout:300,children:(0,h.jsxs)(`div`,{className:`flex animate-in items-center gap-2 text-xs text-muted-foreground fade-in`,children:[(0,h.jsx)(f,{className:`size-4 animate-spin text-primary`}),(0,h.jsx)(`span`,{children:`데이터를 불러오는 중입니다...`})]})}),!e&&n&&(0,h.jsx)(`span`,{className:`text-xs font-semibold text-primary`,children:n}),!e&&!n&&(0,h.jsx)(`span`,{className:`text-xs text-muted-foreground`,children:`버튼을 클릭하여 테스트하세요.`})]})]})}},C={render:e=>(0,h.jsxs)(`div`,{className:`p-6 text-center`,children:[(0,h.jsx)(u,{...e,children:(0,h.jsx)(`div`,{className:`rounded-sm border border-secondary-border bg-areo-background p-3 text-xs text-areo-foreground`,children:`timeout이 0 이하이므로 지연 없이 즉시 마운트됩니다.`})}),(0,h.jsx)(u,{timeout:0}),(0,h.jsx)(u,{children:(0,h.jsx)(`span`,{className:`sr-only`,children:`기본 지연 마운트`})})]}),args:{timeout:0}},w=[`Default`,`ResetInteractive`,`LoadingSpinnerPrevention`,`ImmediateRender`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: args => {
    return (
      <div className="flex flex-col items-center gap-3 p-6 text-center">
        <p className="text-xs text-muted-foreground">
          {args.timeout}ms가 경과하면 아래 영역이 나타납니다.
        </p>

        <DeferredComponent {...args}>
          <div className="animate-in rounded-md border border-primary/20 bg-primary/10 px-4 py-3 text-xs font-semibold text-primary fade-in">
            {args.timeout}ms 지연 후 렌더링된 컴포넌트입니다.
          </div>
        </DeferredComponent>
      </div>
    );
  },
  args: {
    timeout: 50,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByText(/지연 후 렌더링된 컴포넌트입니다/),
    ).toBeInTheDocument();
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => {
    const [renderKey, setRenderKey] = useState(0);

    return (
      <div className="flex flex-col items-center gap-4 p-6 text-center">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => setRenderKey(prev => prev + 1)}
        >
          타이머 재시작 (Remount)
        </Button>

        <div className="flex h-16 w-80 items-center justify-center rounded-lg border border-dashed border-secondary-border p-4">
          <DeferredComponent key={renderKey} {...args}>
            <span className="animate-in text-xs font-semibold text-areo-foreground fade-in">
              마운트 완료 ({args.timeout}ms 경과)
            </span>
          </DeferredComponent>
        </div>
      </div>
    );
  },
  args: {
    timeout: 200,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const remountBtn = canvas.getByRole('button', {
      name: '타이머 재시작 (Remount)',
    });
    await userEvent.click(remountBtn);
    await expect(await canvas.findByText(/마운트 완료/)).toBeInTheDocument();
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<string | null>(null);

    const triggerRequest = (durationMs: number) => {
      setLoading(true);
      setResult(null);

      setTimeout(() => {
        setLoading(false);
        setResult(\`요청 완료 (\${durationMs}ms 소요)\`);
      }, durationMs);
    };

    return (
      <div className="flex flex-col items-center gap-4 p-6">
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline-primary"
            disabled={loading}
            onClick={() => triggerRequest(150)}
          >
            빠른 API (150ms) - 스피너 안 뜸
          </Button>
          <Button
            size="sm"
            variant="outline-primary"
            disabled={loading}
            onClick={() => triggerRequest(1200)}
          >
            느린 API (1200ms) - 300ms 후 스피너 노출
          </Button>
        </div>

        <div className="flex h-20 w-80 flex-col items-center justify-center rounded-lg border bg-surface-muted/10 p-4">
          {loading && (
            <DeferredComponent timeout={300}>
              <div className="flex animate-in items-center gap-2 text-xs text-muted-foreground fade-in">
                <Loader2 className="size-4 animate-spin text-primary" />
                <span>데이터를 불러오는 중입니다...</span>
              </div>
            </DeferredComponent>
          )}

          {!loading && result && (
            <span className="text-xs font-semibold text-primary">{result}</span>
          )}

          {!loading && !result && (
            <span className="text-xs text-muted-foreground">
              버튼을 클릭하여 테스트하세요.
            </span>
          )}
        </div>
      </div>
    );
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: args => {
    return (
      <div className="p-6 text-center">
        <DeferredComponent {...args}>
          <div className="rounded-sm border border-secondary-border bg-areo-background p-3 text-xs text-areo-foreground">
            timeout이 0 이하이므로 지연 없이 즉시 마운트됩니다.
          </div>
        </DeferredComponent>
        {/* children 생략(Line 39 null 반환) 및 timeout 생략(기본값 300ms) 커버 */}
        <DeferredComponent timeout={0} />
        <DeferredComponent>
          <span className="sr-only">기본 지연 마운트</span>
        </DeferredComponent>
      </div>
    );
  },
  args: {
    timeout: 0,
  },
}`,...C.parameters?.docs?.source}}}})))()}T();export{b as Default,C as ImmediateRender,S as LoadingSpinnerPrevention,x as ResetInteractive,w as __namedExportsOrder,y as default};