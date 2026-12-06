import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-BMl9NrT2.js";import{t as a}from"./react-dom-DETny910.js";import{l as o,t as s}from"./utils-CXswP1E2.js";import{t as c}from"./server.browser-DCnTnXba.js";function l({container:e,className:t,children:n,...r}){let i=(0,u.useSyncExternalStore)(m,h,g)?globalThis.document?.body??null:null,a=e===void 0?i:e;return a?(0,d.createPortal)((0,f.jsx)(`div`,{"data-slot":`portal`,className:s(`areo-root font-sans`,t),...r,children:n}),a):null}var u,d,f,p,m,h,g;function _(){return(_=e((()=>{u=r(),d=a(),o(),f=i(),p=()=>{},m=()=>p,h=()=>!0,g=()=>!1})))()}function v(){let[e,t]=(0,b.useState)(null);return(0,S.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,S.jsxs)(`div`,{className:`border border-dashed border-primary p-3 text-xs`,children:[(0,S.jsx)(`span`,{children:`커스텀 타겟 컨테이너:`}),(0,S.jsx)(`div`,{ref:t,"data-testid":`custom-portal-target`})]}),e?(0,S.jsx)(l,{container:e,"data-testid":`custom-portal-content`,children:(0,S.jsx)(`span`,{className:`font-medium text-primary`,children:`지정된 엘리먼트 내부로 포털 렌더링`})}):null]})}function y(){let[e,t]=(0,b.useState)(!0);return(0,S.jsxs)(`div`,{"data-testid":`null-portal-wrapper`,className:`flex flex-col gap-2 text-xs`,children:[(0,S.jsx)(`span`,{children:`컨테이너가 null일 때는 포털 콘텐츠가 렌더링되지 않습니다.`}),e?(0,S.jsx)(l,{container:null,"data-testid":`null-portal-content`,children:(0,S.jsx)(`span`,{children:`보이지 않아야 하는 콘텐츠`})}):null,(0,S.jsx)(`button`,{type:`button`,className:`self-start underline`,onClick:()=>t(!1),children:`포털 언마운트`})]})}var b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{n(),b=r(),x=c(),_(),S=i(),t(),{expect:C,screen:w,userEvent:T,within:E}=__STORYBOOK_MODULE_TEST__,D={title:`Components/Portal`,component:l,tags:[`autodocs`],parameters:{layout:`centered`}},O={render:()=>(0,S.jsxs)(`div`,{className:`border border-secondary-border bg-white p-3 text-xs`,children:[(0,S.jsx)(`span`,{children:`기본 컨테이너 영역`}),(0,S.jsx)(l,{"data-testid":`body-portal`,children:(0,S.jsx)(`div`,{className:`fixed right-4 bottom-4 border border-primary bg-white px-3 py-1.5 text-xs shadow-sm`,children:`document.body로 렌더링된 포털`})})]}),play:async()=>{let e=await w.findByTestId(`body-portal`);await C(e).toBeInTheDocument(),await C(e.parentElement).toBe(document.body)}},k={render:()=>(0,S.jsx)(v,{}),play:async({canvasElement:e})=>{let t=E(e),n=t.getByTestId(`custom-portal-target`),r=await t.findByTestId(`custom-portal-content`);await C(n).toContainElement(r)}},A={render:()=>(0,S.jsx)(y,{}),play:async({canvasElement:e})=>{let t=E(e);await C(t.queryByTestId(`null-portal-content`)).not.toBeInTheDocument(),await T.click(t.getByRole(`button`,{name:`포털 언마운트`}));let n=(0,x.renderToString)((0,S.jsx)(l,{children:(0,S.jsx)(`span`,{children:`SSR 포털`})}));await C(n).toBe(``)}},j=[`DefaultBodyPortal`,`CustomContainer`,`NullContainer`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="border border-secondary-border bg-white p-3 text-xs">
      <span>기본 컨테이너 영역</span>
      <Portal data-testid="body-portal">
        <div className="fixed right-4 bottom-4 border border-primary bg-white px-3 py-1.5 text-xs shadow-sm">
          document.body로 렌더링된 포털
        </div>
      </Portal>
    </div>
  ),
  play: async () => {
    const portalElement = await screen.findByTestId('body-portal');
    await expect(portalElement).toBeInTheDocument();
    await expect(portalElement.parentElement).toBe(document.body);
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => <CustomContainerDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const target = canvas.getByTestId('custom-portal-target');
    const content = await canvas.findByTestId('custom-portal-content');

    await expect(target).toContainElement(content);
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <NullAndSsrPortalDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.queryByTestId('null-portal-content'),
    ).not.toBeInTheDocument();

    // 언마운트 시 useSyncExternalStore 구독 해제(noop) 커버
    await userEvent.click(
      canvas.getByRole('button', { name: '포털 언마운트' }),
    );

    // SSR 스냅샷(getServerSnapshot, Line 11) 및 비마운트 분기(Line 31) 커버
    const ssrHtml = renderToString(
      <Portal>
        <span>SSR 포털</span>
      </Portal>,
    );
    await expect(ssrHtml).toBe('');
  },
}`,...A.parameters?.docs?.source}}}})))()}M();export{k as CustomContainer,O as DefaultBodyPortal,A as NullContainer,j as __namedExportsOrder,D as default};