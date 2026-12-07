import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-CAwqXhyQ.js";import{n as a,t as o}from"./Button-CksHjWky.js";import{n as s,t as c}from"./CircularProgress-SAIw0Yr1.js";import{n as l,t as u}from"./DeferredComponent-RsgjOYih.js";import{n as d,t as f}from"./QueryErrorBoundary-B8210CMn.js";function p(e){return Promise.resolve().then(()=>e())}function m({promise:e}){return(0,_.use)(e)??null}function h({onRetry:e}){return(0,v.jsxs)(`div`,{role:`alert`,className:`absolute top-0 right-0 bottom-0 left-0 flex flex-col items-center justify-center pt-4 pr-4 pb-4 pl-4 text-center`,children:[(0,v.jsxs)(`p`,{className:`mt-5 mb-8 text-sm text-areo-foreground`,children:[`데이터를 가져오지 못했습니다. `,(0,v.jsx)(`br`,{}),`다시 시도 하시겠습니까?`]}),(0,v.jsx)(o,{size:`lg`,onClick:e,children:`다시 로드하기`})]})}function g({fetchRenderer:e,loadingDelay:t=300,errorFallback:n}){let[r,i]=(0,_.useState)(()=>p(e)),a=(0,_.useCallback)(()=>{i(p(e))},[e]),o=(0,_.useCallback)((e,t)=>n?n(e,t):(0,v.jsx)(h,{onRetry:e}),[n]);return(0,v.jsx)(f,{onReset:a,fallback:o,children:(0,v.jsx)(_.Suspense,{fallback:(0,v.jsx)(u,{timeout:t,children:(0,v.jsx)(`div`,{className:`absolute top-0 right-0 bottom-0 left-0 flex flex-col items-center justify-center`,children:(0,v.jsx)(c,{size:`lg`})})}),children:(0,v.jsx)(m,{promise:r})})})}var _,v;function y(){return(y=e((()=>{_=r(),a(),s(),l(),d(),v=i()})))()}function b(e){if(e instanceof Error)return e.message;if(typeof e==`string`)return e;try{return JSON.stringify(e)}catch{return`알 수 없는 오류가 발생했습니다.`}}function x(e){let t=(0,S.useRef)(0),n=(0,S.useCallback)(async()=>{await new Promise(e=>setTimeout(e,80));let e=t.current;if(e===0)throw Error(`첫 번째 시도에서 일시적 통신 오류가 발생했습니다.`);return(0,C.jsxs)(`div`,{className:`flex h-full flex-col items-center justify-center gap-2 text-center`,children:[(0,C.jsx)(`span`,{className:`text-xl font-bold text-emerald-500`,children:`성공!`}),(0,C.jsx)(`p`,{className:`text-xs text-areo-foreground`,children:`재시도 결과 정상적으로 데이터를 불러왔습니다.`}),(0,C.jsxs)(`span`,{className:`text-[10px] text-muted-foreground`,children:[`(총 시도 횟수: `,e+1,`)`]})]})},[]),r=(0,S.useCallback)((e,n)=>(0,C.jsxs)(`div`,{className:`flex h-full flex-col items-center justify-center gap-3 p-4 text-center`,children:[(0,C.jsx)(`span`,{className:`text-sm font-semibold text-destructive`,children:b(n)}),(0,C.jsx)(o,{size:`sm`,onClick:()=>{t.current+=1,e()},children:`다시 시도하여 복구하기`})]}),[]);return(0,C.jsx)(g,{loadingDelay:50,...e,fetchRenderer:n,errorFallback:r})}var S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),S=r(),a(),y(),C=i(),t(),{expect:w,spyOn:T,userEvent:E,within:D}=__STORYBOOK_MODULE_TEST__,O={title:`Components/FetchingInitializer`,component:g,parameters:{layout:`centered`},tags:[`autodocs`],args:{loadingDelay:300,fetchRenderer:()=>Promise.resolve((0,C.jsx)(`div`,{children:`기본 콘텐츠`}))},decorators:[e=>(0,C.jsx)(`div`,{className:`relative h-72 w-96 rounded-lg border bg-areo-background p-4 shadow-sm`,children:(0,C.jsx)(e,{})})]},k={args:{loadingDelay:50,fetchRenderer:async()=>(await new Promise(e=>setTimeout(e,120)),(0,C.jsxs)(`div`,{className:`flex h-full flex-col items-center justify-center gap-2 text-center`,children:[(0,C.jsx)(`span`,{className:`text-2xl font-bold text-emerald-500`,children:`✓`}),(0,C.jsx)(`h3`,{className:`font-semibold text-areo-foreground`,children:`데이터 로드 완료`}),(0,C.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:`비동기 컴포넌트가 성공적으로 렌더링되었습니다.`})]}))},play:async({canvasElement:e})=>{let t=D(e);await w(await t.findByText(`데이터 로드 완료`)).toBeInTheDocument()}},A={args:{loadingDelay:300,fetchRenderer:async()=>(await new Promise(e=>setTimeout(e,20)),null)}},j={beforeEach:()=>{let e=T(console,`error`).mockImplementation(()=>{});return()=>e.mockRestore()},args:{loadingDelay:50,fetchRenderer:async()=>{throw await new Promise(e=>setTimeout(e,80)),Error(`네트워크 연결이 원활하지 않습니다 (503 Service Unavailable)`)}},play:async({canvasElement:e})=>{let t=D(e),n=await t.findByRole(`button`,{name:`다시 로드하기`});await w(t.getByRole(`alert`)).toBeInTheDocument(),await E.click(n),await w(await t.findByRole(`button`,{name:`다시 로드하기`})).toBeInTheDocument()}},M={beforeEach:()=>{let e=T(console,`error`).mockImplementation(()=>{});return()=>e.mockRestore()},args:{loadingDelay:50,fetchRenderer:async()=>{throw await new Promise(e=>setTimeout(e,80)),Error(`인증 토큰이 만료되었습니다.`)},errorFallback:(e,t)=>{let n=b(t);return(0,C.jsxs)(`div`,{className:`flex h-full flex-col items-center justify-center gap-3 p-4 text-center`,children:[(0,C.jsx)(`div`,{className:`rounded-full bg-destructive/10 p-2 text-destructive`,children:`⚠️`}),(0,C.jsx)(`div`,{className:`text-xs font-semibold text-destructive`,children:n}),(0,C.jsx)(`p`,{className:`text-[11px] text-muted-foreground`,children:`사용자 정의 errorFallback 렌더러가 호출되었습니다.`}),(0,C.jsx)(o,{size:`sm`,variant:`outline-primary`,onClick:e,children:`재시도 수행`})]})}},play:async({canvasElement:e})=>{let t=D(e);await w(await t.findByText(`인증 토큰이 만료되었습니다.`)).toBeInTheDocument()}},N={beforeEach:()=>{let e=T(console,`error`).mockImplementation(()=>{});return()=>e.mockRestore()},render:e=>(0,C.jsx)(x,{...e}),play:async({canvasElement:e})=>{let t=D(e),n=await t.findByRole(`button`,{name:`다시 시도하여 복구하기`});await E.click(n),await w(await t.findByText(`재시도 결과 정상적으로 데이터를 불러왔습니다.`)).toBeInTheDocument()}},P=[`Success`,`FastResolutionNoSpinner`,`ErrorWithDefaultFallback`,`CustomErrorFallback`,`InteractiveRetrySuccess`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    loadingDelay: 50,
    fetchRenderer: async () => {
      await new Promise(resolve => setTimeout(resolve, 120));
      return (
        <div className="flex h-full flex-col items-center justify-center gap-2 text-center">
          <span className="text-2xl font-bold text-emerald-500">✓</span>
          <h3 className="font-semibold text-areo-foreground">
            데이터 로드 완료
          </h3>
          <p className="text-xs text-muted-foreground">
            비동기 컴포넌트가 성공적으로 렌더링되었습니다.
          </p>
        </div>
      );
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByText('데이터 로드 완료'),
    ).toBeInTheDocument();
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    loadingDelay: 300,
    fetchRenderer: async (): Promise<ReactNode> => {
      await new Promise(resolve => setTimeout(resolve, 20));
      return null;
    },
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  beforeEach: () => {
    const spy = spyOn(console, 'error').mockImplementation(() => {});
    return () => spy.mockRestore();
  },
  args: {
    loadingDelay: 50,
    fetchRenderer: async () => {
      await new Promise(resolve => setTimeout(resolve, 80));
      throw new Error(
        '네트워크 연결이 원활하지 않습니다 (503 Service Unavailable)',
      );
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const retryBtn = await canvas.findByRole('button', {
      name: '다시 로드하기',
    });
    await expect(canvas.getByRole('alert')).toBeInTheDocument();

    // 기본 폴백 재시도 버튼 클릭 -> handleRetry 실행
    await userEvent.click(retryBtn);
    await expect(
      await canvas.findByRole('button', { name: '다시 로드하기' }),
    ).toBeInTheDocument();
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  beforeEach: () => {
    const spy = spyOn(console, 'error').mockImplementation(() => {});
    return () => spy.mockRestore();
  },
  args: {
    loadingDelay: 50,
    fetchRenderer: async () => {
      await new Promise(resolve => setTimeout(resolve, 80));
      throw new Error('인증 토큰이 만료되었습니다.');
    },
    errorFallback: (retry, error) => {
      const message = getErrorMessage(error);
      return (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
          <div className="rounded-full bg-destructive/10 p-2 text-destructive">
            ⚠️
          </div>
          <div className="text-xs font-semibold text-destructive">
            {message}
          </div>
          <p className="text-[11px] text-muted-foreground">
            사용자 정의 errorFallback 렌더러가 호출되었습니다.
          </p>
          <Button size="sm" variant="outline-primary" onClick={retry}>
            재시도 수행
          </Button>
        </div>
      );
    },
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      await canvas.findByText('인증 토큰이 만료되었습니다.'),
    ).toBeInTheDocument();
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  beforeEach: () => {
    const spy = spyOn(console, 'error').mockImplementation(() => {});
    return () => spy.mockRestore();
  },
  render: args => <InteractiveRetryTestView {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const recoverBtn = await canvas.findByRole('button', {
      name: '다시 시도하여 복구하기',
    });

    await userEvent.click(recoverBtn);
    await expect(
      await canvas.findByText('재시도 결과 정상적으로 데이터를 불러왔습니다.'),
    ).toBeInTheDocument();
  },
}`,...N.parameters?.docs?.source}}}})))()}F();export{M as CustomErrorFallback,j as ErrorWithDefaultFallback,A as FastResolutionNoSpinner,N as InteractiveRetrySuccess,k as Success,P as __namedExportsOrder,O as default};