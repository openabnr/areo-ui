import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-JHdihyN1.js";import{n as a,t as o}from"./Button-BVrT5SZD.js";import{n as s,t as c}from"./QueryErrorBoundary-DrOdo10o.js";function l({shouldThrow:e}){if(e)throw Error(`테스트용 렌더링 에러가 발생했습니다.`);return(0,p.jsx)(`div`,{children:`정상 콘텐츠가 렌더링되었습니다.`})}function u({error:e,onRecover:t}){return(0,p.jsxs)(`div`,{role:`alert`,className:`flex flex-col items-center gap-3 p-4`,children:[(0,p.jsx)(`p`,{className:`text-xs font-semibold text-destructive`,children:e instanceof Error?e.message:`알 수 없는 오류`}),(0,p.jsx)(o,{size:`sm`,onClick:t,children:`다시 시도`})]})}function d(e){let[t,n]=(0,f.useState)(!0),r=(0,f.useCallback)((e,t)=>(0,p.jsx)(u,{error:t,onRecover:()=>{n(!1),e()}}),[]);return(0,p.jsx)(c,{onError:e.onError,onReset:e.onReset,fallback:r,children:(0,p.jsx)(l,{shouldThrow:t})})}var f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),f=r(),a(),s(),p=i(),t(),{expect:m,fn:h,spyOn:g,userEvent:_,within:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/QueryErrorBoundary`,component:c,parameters:{layout:`centered`},tags:[`autodocs`]},b={beforeEach:()=>{let e=g(console,`error`).mockImplementation(()=>{});return()=>e.mockRestore()},args:{onError:h(),onReset:h()},render:e=>(0,p.jsx)(d,{...e}),play:async({canvasElement:e,args:t})=>{let n=v(e);await m(await n.findByRole(`alert`)).toBeInTheDocument(),await m(n.getByText(`테스트용 렌더링 에러가 발생했습니다.`)).toBeInTheDocument(),await m(t.onError).toHaveBeenCalledTimes(1),await _.click(n.getByRole(`button`,{name:`다시 시도`})),await m(t.onReset).toHaveBeenCalledTimes(1),await m(await n.findByText(`정상 콘텐츠가 렌더링되었습니다.`)).toBeInTheDocument()}},x={beforeEach:()=>{let e=g(console,`error`).mockImplementation(()=>{});return()=>e.mockRestore()},render:()=>(0,p.jsx)(c,{fallback:e=>(0,p.jsxs)(`div`,{role:`alert`,className:`flex flex-col items-center gap-2 p-4`,children:[(0,p.jsx)(`span`,{children:`기본 로깅 에러 폴백`}),(0,p.jsx)(o,{size:`sm`,onClick:e,children:`초기화`})]}),children:(0,p.jsx)(l,{shouldThrow:!0})}),play:async({canvasElement:e})=>{let t=v(e);await m(await t.findByRole(`alert`)).toBeInTheDocument(),await m(t.getByText(`기본 로깅 에러 폴백`)).toBeInTheDocument()}},S=[`WithCustomOnErrorAndRecovery`,`DefaultConsoleErrorFallback`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  beforeEach: () => {
    const spy = spyOn(console, 'error').mockImplementation(() => {});
    return () => spy.mockRestore();
  },
  args: {
    onError: fn(),
    onReset: fn(),
  },
  render: args => <CustomOnErrorRecoveryDemo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // 1) 에러 폴백 렌더링 및 onError 콜백 호출 검증
    await expect(await canvas.findByRole('alert')).toBeInTheDocument();
    await expect(
      canvas.getByText('테스트용 렌더링 에러가 발생했습니다.'),
    ).toBeInTheDocument();
    await expect(args.onError).toHaveBeenCalledTimes(1);

    // 2) 다시 시도 클릭 -> reset() 호출 -> 정상 콘텐츠 복구 검증
    await userEvent.click(canvas.getByRole('button', { name: '다시 시도' }));
    await expect(args.onReset).toHaveBeenCalledTimes(1);
    await expect(
      await canvas.findByText('정상 콘텐츠가 렌더링되었습니다.'),
    ).toBeInTheDocument();
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  beforeEach: () => {
    const spy = spyOn(console, 'error').mockImplementation(() => {});
    return () => spy.mockRestore();
  },
  render: () => (
    <QueryErrorBoundary
      fallback={retry => (
        <div role="alert" className="flex flex-col items-center gap-2 p-4">
          <span>기본 로깅 에러 폴백</span>
          <Button size="sm" onClick={retry}>
            초기화
          </Button>
        </div>
      )}
    >
      <BuggyChild shouldThrow />
    </QueryErrorBoundary>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(await canvas.findByRole('alert')).toBeInTheDocument();
    await expect(canvas.getByText('기본 로깅 에러 폴백')).toBeInTheDocument();
  },
}`,...x.parameters?.docs?.source}}}})))()}C();export{x as DefaultConsoleErrorFallback,b as WithCustomOnErrorAndRecovery,S as __namedExportsOrder,y as default};