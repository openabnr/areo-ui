import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{n as r}from"./iframe-BMl9NrT2.js";import{l as i,t as a}from"./utils-CXswP1E2.js";import{n as o,t as s}from"./CircularProgress-DI4ev9hT.js";function c({className:e,...t}){return(0,l.jsx)(`div`,{className:a(`absolute top-0 left-0 z-1 flex h-full w-full flex-col items-center justify-center bg-black/10 text-center backdrop-blur-[0.5px]`,e),...t})}var l;function u(){return(u=e((()=>{i(),l=r()})))()}var d,f,p,m,h,g;function _(){return(_=e((()=>{n(),o(),u(),d=r(),t(),{expect:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/LoadingArea`,component:c,tags:[`autodocs`],parameters:{layout:`centered`}},h={render:e=>(0,d.jsxs)(`div`,{className:`relative h-40 w-64 border border-secondary-border bg-white p-4`,children:[(0,d.jsx)(`p`,{className:`text-xs text-muted-foreground`,children:`배경 콘텐츠 영역`}),(0,d.jsxs)(c,{...e,"data-testid":`loading-area`,children:[(0,d.jsx)(s,{}),(0,d.jsx)(`span`,{className:`mt-2 text-xs font-medium text-secondary-foreground`,children:`데이터 불러오는 중...`})]})]}),play:async({canvasElement:e})=>{let t=p(e),n=t.getByTestId(`loading-area`);await f(n).toBeInTheDocument(),await f(t.getByText(`데이터 불러오는 중...`)).toBeInTheDocument()}},g=[`Default`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className="relative h-40 w-64 border border-secondary-border bg-white p-4">
      <p className="text-xs text-muted-foreground">배경 콘텐츠 영역</p>
      <LoadingArea {...args} data-testid="loading-area">
        <CircularProgress />
        <span className="mt-2 text-xs font-medium text-secondary-foreground">
          데이터 불러오는 중...
        </span>
      </LoadingArea>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const overlay = canvas.getByTestId('loading-area');

    await expect(overlay).toBeInTheDocument();
    await expect(canvas.getByText('데이터 불러오는 중...')).toBeInTheDocument();
  },
}`,...h.parameters?.docs?.source}}}})))()}_();export{h as Default,g as __namedExportsOrder,m as default};