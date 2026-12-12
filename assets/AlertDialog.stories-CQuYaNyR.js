import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-B1HzWJJz.js";import{n as a,t as o}from"./Button-CSygPxA1.js";import{t as s}from"./server.browser-BisMrdHt.js";import{c,l,s as u,u as d}from"./NewWindow-BbHvdqAA.js";import{n as f,t as p}from"./Dialog-WY5I_RDl.js";function m(){let[e,t]=(0,w.useState)(`없음`);return(0,E.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,E.jsxs)(`div`,{className:N,"data-testid":`all-types-status`,children:[`마지막 응답: `,e]}),(0,E.jsx)(`div`,{className:`grid grid-cols-1 gap-4 lg:grid-cols-2`,children:j.map(e=>(0,E.jsxs)(`div`,{className:`flex flex-col gap-1.5`,children:[(0,E.jsx)(`span`,{className:`font-sans text-xs font-medium text-secondary-foreground`,children:e.heading}),(0,E.jsx)(`div`,{className:M,children:(0,E.jsx)(u,{scoped:!0,type:e.type,title:e.heading,message:e.message,closeOnEscape:!1,onOK:()=>t(`${e.type}:OK`),onCancel:()=>t(`${e.type}:CANCEL`),onClose:()=>t(`${e.type}:CLOSE`)})})]},e.type))})]})}function h(){let[e,t]=(0,w.useState)(!1),[n,r]=(0,w.useState)(`대기 중`);return(0,E.jsxs)(`div`,{className:`flex flex-col items-start gap-2.5`,children:[(0,E.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,E.jsx)(o,{type:`button`,size:`md`,variant:`primary`,onClick:()=>t(!0),children:`전체 페이지 알림 열기`}),(0,E.jsxs)(`span`,{className:N,"data-testid":`portal-result`,children:[`결과: `,n]})]}),(0,E.jsx)(u,{open:e,type:`YESNOCANCEL`,title:`프로젝트 닫기`,message:`변경된 프로젝트 설정을 저장한 뒤 종료하시겠습니까?`,onOK:()=>{r(`저장 후 종료(예)`),t(!1)},onCancel:()=>{r(`저장 안 함(아니오)`),t(!1)},onClose:()=>{r(`취소됨`),t(!1)}})]})}function g(){return d(),(0,E.jsx)(`div`,{children:`unreachable`})}function _(){let{openAlert:e,closeAlert:t,closeAllAlerts:n}=d(),[r,i]=(0,w.useState)(`대기 중`);return(0,E.jsxs)(`div`,{className:`flex flex-wrap items-center gap-2`,children:[(0,E.jsx)(o,{type:`button`,size:`md`,variant:`primary`,onClick:()=>{let n=``,r=async()=>{await Promise.resolve(),i(`편집 취소(비동기 완료)`),t(n)};n=e((0,E.jsx)(u,{type:`YESNOCANCEL`,title:`편집 저장 확인`,message:`편집된 정보가 있습니다. 편집된 정보를 서버에 저장하시겠습니까?`,onOK:()=>{i(`서버 저장 완료`),t(n)},onCancel:()=>{r()},onClose:()=>{i(`닫기`),t(n)}}))},children:`편집 저장 확인 열기`}),(0,E.jsx)(o,{type:`button`,size:`md`,variant:`outline-primary`,onClick:()=>{e((0,E.jsx)(u,{type:`OKCANCEL`,title:`1단계 확인`,message:`다음 단계 알림을 추가로 띄우시겠습니까?`,onOK:()=>{e((0,E.jsx)(u,{type:`OK`,title:`2단계 완료`,message:`모든 알림을 한 번에 닫습니다.`,onOK:()=>{i(`2단계 모두 닫힘`),n()}}))},onCancel:()=>{i(`1단계 취소`),t()}}))},children:`중첩 알림 테스트`}),(0,E.jsxs)(`span`,{className:N,"data-testid":`context-status`,children:[`상태: `,r]})]})}function v(){let[e,t]=(0,w.useState)(!1);return(0,E.jsxs)(`div`,{className:`flex flex-col items-start gap-3`,children:[(0,E.jsx)(c,{children:(0,E.jsx)(_,{})}),(0,E.jsx)(o,{type:`button`,size:`sm`,variant:`outline-secondary`,onClick:()=>t(!0),children:`Provider 외부 에러 트리거`}),e?(0,E.jsx)(B,{testId:`alert-context-error`,children:(0,E.jsx)(g,{})}):null]})}function y(){let{openAlert:e,closeAlert:t}=d(),[n,r]=(0,w.useState)(`대기 중`);return(0,E.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,E.jsx)(`p`,{className:`mt-0 mb-0 text-xs text-secondary-foreground`,children:`Dialog 내부에서 별도 Provider 없이 openAlert 호출 시 현재 다이얼로그 프레임 내부에 자동으로 마운트됩니다.`}),(0,E.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,E.jsx)(o,{type:`button`,size:`md`,variant:`primary`,onClick:()=>{let n=e((0,E.jsx)(u,{type:`YESNO`,title:`속성 초기화`,message:`편집 중인 모든 레이어 속성을 기본값으로 되돌리시겠습니까?`,onOK:()=>{r(`초기화 완료`),t(n)},onCancel:()=>{r(`취소됨`),t(n)}}))},children:`다이얼로그 내 확인 창 열기`}),(0,E.jsxs)(`span`,{className:N,"data-testid":`dialog-alert-status`,children:[`상태: `,n]})]}),(0,E.jsx)(`div`,{className:`h-44 rounded-none border border-dashed border-secondary-border bg-surface-muted p-2 text-2xs text-muted-foreground`,children:`다이얼로그 스크롤 본문 영역`})]})}function b(){return(0,E.jsx)(c,{children:(0,E.jsx)(`div`,{className:`relative h-105 w-full overflow-hidden rounded-none border border-secondary-border bg-surface-muted`,children:(0,E.jsx)(p,{scoped:!0,title:`레이어 속성 편집기`,width:480,height:320,allowPopout:!1,children:(0,E.jsx)(y,{})})})})}function x({onResult:e}){let{openAlert:t,closeAlert:n}=d();return(0,E.jsxs)(`div`,{className:`flex flex-col items-start gap-3`,children:[(0,E.jsx)(`p`,{className:`mt-0 mb-0 text-xs text-secondary-foreground`,children:`일반 다이얼로그 상태에서는 다이얼로그 내부에, 새 창(Popout) 상태에서는 새 창 페이지 전체에 AlertDialog가 표시됩니다.`}),(0,E.jsx)(o,{type:`button`,size:`md`,variant:`outline-primary`,onClick:()=>{let r=t((0,E.jsx)(u,{type:`OKCANCEL`,title:`새 창 알림 테스트`,message:`현재 창 컨텍스트(ownerDocument) 기준으로 마운트 및 Escape 키가 동작합니다.`,onOK:()=>{e(`확인 클릭`),n(r)},onCancel:()=>{e(`취소 클릭`),n(r)}}))},children:`AlertDialog 띄우기`})]})}function S(){let[e,t]=(0,w.useState)(!1),[n,r]=(0,w.useState)(`대기 중`);return(0,E.jsx)(c,{children:(0,E.jsxs)(`div`,{className:`flex flex-col items-start gap-2.5`,children:[(0,E.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,E.jsx)(o,{type:`button`,size:`md`,variant:`primary`,onClick:()=>t(!0),children:`팝아웃 가능 다이얼로그 열기`}),(0,E.jsxs)(`span`,{className:N,children:[`마지막 결과: `,n]})]}),(0,E.jsx)(`p`,{className:`mt-0 mb-0 font-sans text-xs text-muted-foreground`,children:`다이얼로그 우측 상단의 "새 창에서 보기" 버튼으로 팝아웃한 뒤 내부 버튼을 클릭하면 새 창 페이지 전체를 덮는 AlertDialog가 열립니다.`}),e?(0,E.jsx)(p,{usePortal:!0,allowPopout:!0,title:`새 창 분리 테스트 다이얼로그`,width:460,height:260,onClose:()=>t(!1),children:(0,E.jsx)(x,{onResult:r})}):null]})})}function C(){let[e,t]=(0,w.useState)(null),[n,r]=(0,w.useState)(!0),[i,a]=(0,w.useState)(0);return(0,E.jsxs)(`div`,{className:`flex flex-col items-start gap-2.5`,children:[(0,E.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,E.jsx)(o,{type:`button`,size:`sm`,variant:`outline-secondary`,onClick:()=>r(!0),children:`다시 열기`}),(0,E.jsxs)(`span`,{className:N,"data-testid":`custom-dismiss-count`,children:[`닫힘 횟수: `,i]})]}),(0,E.jsx)(`div`,{ref:t,"data-testid":`custom-portal-host`,className:`relative h-64 w-110 overflow-hidden rounded-none border border-secondary-border bg-white p-3`,children:(0,E.jsx)(`span`,{className:`font-sans text-xs text-muted-foreground`,children:`명시적 container 포털 호스트 영역`})}),(0,E.jsx)(u,{open:n,container:e,type:`OK`,title:`긴 메시지 및 커스텀 옵션`,message:`이 메시지는 두 줄을 초과할 경우 자동으로 말줄임(line-clamp-2) 처리됩니다. 백드랍 클릭 시 닫히도록 closeOnBackdropClick=true 및 커스텀 버튼 라벨을 적용했습니다.`,okText:`알겠음`,closeOnBackdropClick:!0,backdropColor:`rgba(15, 23, 42, 0.35)`,onOK:()=>{a(e=>e+1),r(!1)},onClose:()=>{a(e=>e+1),r(!1)}})]})}var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G;function K(){return(K=e((()=>{n(),w=r(),T=s(),l(),a(),f(),E=i(),t(),{expect:D,fn:O,userEvent:k,within:A}=__STORYBOOK_MODULE_TEST__,j=[{type:`OK`,heading:`OK (확인)`,message:`작업이 정상적으로 완료되었습니다.`},{type:`OKCANCEL`,heading:`OKCANCEL (확인 / 취소)`,message:`선택한 레이어 설정을 초기값으로 되돌리시겠습니까?`},{type:`YESNO`,heading:`YESNO (예 / 아니오)`,message:`변경된 스타일을 현재 프로젝트에 적용하시겠습니까?`},{type:`YESNOCANCEL`,heading:`YESNOCANCEL (예 / 아니오 / 취소)`,message:`저장하지 않은 변경 사항이 있습니다. 닫기 전에 저장하시겠습니까?`}],M=`relative h-64 w-full overflow-hidden rounded-none border border-secondary-border bg-surface-muted`,N=`rounded-none border border-secondary-border bg-surface-muted px-2.5 py-1.5 font-sans text-2xs text-muted-foreground`,P=`레이어 삭제 확인`,F={title:`Components/AlertDialog`,component:u,tags:[`autodocs`],parameters:{layout:`padded`},argTypes:{type:{control:`inline-radio`,options:[`OK`,`OKCANCEL`,`YESNO`,`YESNOCANCEL`]},variant:{control:`inline-radio`,options:[`primary`,`destructive`]},open:{control:`boolean`},width:{control:{type:`number`,min:280,max:560,step:20}},height:{control:{type:`number`,min:140,max:320,step:20}},closeOnEscape:{control:`boolean`},closeOnBackdropClick:{control:`boolean`},scoped:{control:`boolean`}},args:{open:!0,type:`OKCANCEL`,variant:`primary`,title:P,message:`선택한 벡터 레이어를 작업공간에서 제거하시겠습니까?`,width:360,height:160,closeOnEscape:!0,closeOnBackdropClick:!1,scoped:!0,onOK:O(),onCancel:O(),onClose:O()}},I={render:e=>(0,E.jsxs)(`div`,{className:M,children:[(0,E.jsx)(`div`,{className:`p-4 font-sans text-xs text-muted-foreground`,children:`컨트롤 패널에서 type, variant, width, height, closeOnBackdropClick 옵션을 변경할 수 있습니다.`}),(0,E.jsx)(u,{...e})]}),play:async({canvasElement:e,args:t})=>{let n=await A(e).findByRole(`alertdialog`,{name:P});await D(n).toHaveAttribute(`aria-modal`,`true`),await D(n).toHaveAttribute(`data-variant`,`primary`),await k.click(A(n).getByRole(`button`,{name:`취소`})),await D(t.onCancel).toHaveBeenCalledTimes(1),await k.click(A(n).getByRole(`button`,{name:`확인`})),await D(t.onOK).toHaveBeenCalledTimes(1)}},L={args:{type:`OKCANCEL`,variant:`destructive`,title:`영구 삭제 확인`,message:`선택한 항목을 영구 삭제합니다. 이 작업은 되돌릴 수 없습니다.`,okText:`삭제`},render:e=>(0,E.jsx)(`div`,{className:M,children:(0,E.jsx)(u,{...e})}),play:async({canvasElement:e,args:t})=>{let n=await A(e).findByRole(`alertdialog`,{name:`영구 삭제 확인`}),r=A(n).getByRole(`button`,{name:`취소`}),i=A(n).getByRole(`button`,{name:`삭제`});await D(n).toHaveAttribute(`data-variant`,`destructive`),await D(r).toHaveFocus(),await k.click(r),await D(t.onCancel).toHaveBeenCalledTimes(1),await k.click(i),await D(t.onOK).toHaveBeenCalledTimes(1)}},R={render:()=>(0,E.jsx)(m,{}),play:async({canvasElement:e})=>{let t=A(e),n=t.getByTestId(`all-types-status`),r=await t.findByRole(`alertdialog`,{name:`OK (확인)`});await k.click(A(r).getByRole(`button`,{name:`확인`})),await D(n).toHaveTextContent(`OK:OK`);let i=t.getByRole(`alertdialog`,{name:`YESNOCANCEL (예 / 아니오 / 취소)`});await k.click(A(i).getByRole(`button`,{name:`아니오`})),await D(n).toHaveTextContent(`YESNOCANCEL:CANCEL`),await k.click(A(i).getByRole(`button`,{name:`취소`})),await D(n).toHaveTextContent(`YESNOCANCEL:CLOSE`),await k.click(A(i).getByRole(`button`,{name:`예`})),await D(n).toHaveTextContent(`YESNOCANCEL:OK`)}},z={render:()=>(0,E.jsx)(h,{}),play:async({canvasElement:e})=>{let t=A(e),n=A(e.ownerDocument.body),r=t.getByRole(`button`,{name:`전체 페이지 알림 열기`});await k.click(r);let i=await n.findByRole(`alertdialog`,{name:`프로젝트 닫기`}),a=A(i).getByRole(`button`,{name:`예`}),o=A(i).getByRole(`button`,{name:`취소`});await D(a).toHaveFocus(),await k.tab(),await D(o).toHaveFocus(),await k.tab({shift:!0}),await D(a).toHaveFocus(),await k.keyboard(`{Escape}`),await D(t.getByTestId(`portal-result`)).toHaveTextContent(`결과: 취소됨`),await D(r).toHaveFocus()}},B=class extends w.Component{state={error:null};static getDerivedStateFromError(e){return{error:e.message}}render(){return this.state.error?(0,E.jsx)(`div`,{"data-testid":this.props.testId,children:this.state.error}):this.props.children}},V={render:()=>(0,E.jsx)(v,{}),play:async({canvasElement:e})=>{let t=A(e),n=A(e.ownerDocument.body),r=t.getByTestId(`context-status`);await k.click(t.getByRole(`button`,{name:`편집 저장 확인 열기`}));let i=await n.findByRole(`alertdialog`,{name:`편집 저장 확인`});await k.click(A(i).getByRole(`button`,{name:`아니오`})),await D(r).toHaveTextContent(`상태: 편집 취소(비동기 완료)`),await k.click(t.getByRole(`button`,{name:`중첩 알림 테스트`}));let a=await n.findByRole(`alertdialog`,{name:`1단계 확인`});await k.click(A(a).getByRole(`button`,{name:`확인`}));let o=await n.findByRole(`alertdialog`,{name:`2단계 완료`});await k.click(A(o).getByRole(`button`,{name:`확인`})),await D(r).toHaveTextContent(`상태: 2단계 모두 닫힘`);let s=console.error;console.error=O();try{await k.click(t.getByRole(`button`,{name:`Provider 외부 에러 트리거`})),await t.findByTestId(`alert-context-error`)}finally{console.error=s}}},H={render:()=>(0,E.jsx)(b,{}),play:async({canvasElement:e})=>{let t=A(e);await k.click(t.getByRole(`button`,{name:`다이얼로그 내 확인 창 열기`}));let n=await t.findByRole(`alertdialog`,{name:`속성 초기화`}),r=n.closest(`[data-slot="alert-dialog-overlay"]`),i=e.querySelector(`.areo-dialog-root`);await D(r).toHaveAttribute(`data-scoped`,`true`),await D(i?.contains(n)).toBe(!0),await k.click(A(n).getByRole(`button`,{name:`예`})),await D(t.getByTestId(`dialog-alert-status`)).toHaveTextContent(`상태: 초기화 완료`)}},U={render:()=>(0,E.jsx)(S,{})},W={render:()=>(0,E.jsx)(C,{}),play:async({canvasElement:e})=>{let t=A(e),n=t.getByTestId(`custom-portal-host`),r=await A(n).findByRole(`alertdialog`,{name:`긴 메시지 및 커스텀 옵션`});await D(A(r).getByRole(`button`,{name:`알겠음`})).toBeInTheDocument(),await k.click(A(n).getByRole(`button`,{name:`알림 닫기`})),await D(t.getByTestId(`custom-dismiss-count`)).toHaveTextContent(`닫힘 횟수: 1`),await k.click(t.getByRole(`button`,{name:`다시 열기`}));let i=await A(n).findByRole(`alertdialog`);await k.click(A(i).getByRole(`button`,{name:`알겠음`})),await D(t.getByTestId(`custom-dismiss-count`)).toHaveTextContent(`닫힘 횟수: 2`);let a=(0,T.renderToString)((0,E.jsx)(u,{open:!1,title:`닫힘`,message:`표시 안 됨`}));await D(a).toBe(``);let o=(0,T.renderToString)((0,E.jsx)(u,{scoped:!0,title:`SSR 알림`,message:`서버 렌더링 메시지`}));await D(o).toContain(`SSR 알림`)}},G=[`Default`,`Destructive`,`AllTypes`,`PagePortalModal`,`ContextProviderWorkflow`,`InsideDialog`,`InsidePopoutWindow`,`CustomContainerAndOptions`],I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className={PREVIEW_FRAME_CLASSES}>
      <div className="p-4 font-sans text-xs text-muted-foreground">
        컨트롤 패널에서 type, variant, width, height, closeOnBackdropClick
        옵션을 변경할 수 있습니다.
      </div>
      <AlertDialog {...args} />
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const alertDialog = await canvas.findByRole('alertdialog', {
      name: DEFAULT_TITLE,
    });

    await expect(alertDialog).toHaveAttribute('aria-modal', 'true');
    await expect(alertDialog).toHaveAttribute('data-variant', 'primary');
    await userEvent.click(
      within(alertDialog).getByRole('button', { name: '취소' }),
    );
    await expect(args.onCancel).toHaveBeenCalledTimes(1);

    await userEvent.click(
      within(alertDialog).getByRole('button', { name: '확인' }),
    );
    await expect(args.onOK).toHaveBeenCalledTimes(1);
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'OKCANCEL',
    variant: 'destructive',
    title: '영구 삭제 확인',
    message: '선택한 항목을 영구 삭제합니다. 이 작업은 되돌릴 수 없습니다.',
    okText: '삭제',
  },
  render: args => (
    <div className={PREVIEW_FRAME_CLASSES}>
      <AlertDialog {...args} />
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const dialog = await canvas.findByRole('alertdialog', {
      name: '영구 삭제 확인',
    });

    const cancelBtn = within(dialog).getByRole('button', { name: '취소' });
    const deleteBtn = within(dialog).getByRole('button', { name: '삭제' });

    await expect(dialog).toHaveAttribute('data-variant', 'destructive');
    await expect(cancelBtn).toHaveFocus();

    await userEvent.click(cancelBtn);
    await expect(args.onCancel).toHaveBeenCalledTimes(1);

    await userEvent.click(deleteBtn);
    await expect(args.onOK).toHaveBeenCalledTimes(1);
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <AllTypesDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const status = canvas.getByTestId('all-types-status');

    const okDialog = await canvas.findByRole('alertdialog', {
      name: 'OK (확인)',
    });
    await userEvent.click(
      within(okDialog).getByRole('button', { name: '확인' }),
    );
    await expect(status).toHaveTextContent('OK:OK');

    const yesNoCancelDialog = canvas.getByRole('alertdialog', {
      name: 'YESNOCANCEL (예 / 아니오 / 취소)',
    });
    await userEvent.click(
      within(yesNoCancelDialog).getByRole('button', { name: '아니오' }),
    );
    await expect(status).toHaveTextContent('YESNOCANCEL:CANCEL');

    await userEvent.click(
      within(yesNoCancelDialog).getByRole('button', { name: '취소' }),
    );
    await expect(status).toHaveTextContent('YESNOCANCEL:CLOSE');

    await userEvent.click(
      within(yesNoCancelDialog).getByRole('button', { name: '예' }),
    );
    await expect(status).toHaveTextContent('YESNOCANCEL:OK');
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => <PagePortalModalDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const triggerBtn = canvas.getByRole('button', {
      name: '전체 페이지 알림 열기',
    });

    await userEvent.click(triggerBtn);

    const dialog = await body.findByRole('alertdialog', {
      name: '프로젝트 닫기',
    });
    const yesBtn = within(dialog).getByRole('button', { name: '예' });
    const closeBtn = within(dialog).getByRole('button', { name: '취소' });

    await expect(yesBtn).toHaveFocus();
    await userEvent.tab();
    await expect(closeBtn).toHaveFocus();
    await userEvent.tab({ shift: true });
    await expect(yesBtn).toHaveFocus();

    await userEvent.keyboard('{Escape}');
    await expect(canvas.getByTestId('portal-result')).toHaveTextContent(
      '결과: 취소됨',
    );
    await expect(triggerBtn).toHaveFocus();
  },
}`,...z.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: () => <ContextProviderWorkflowDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const body = within(canvasElement.ownerDocument.body);
    const status = canvas.getByTestId('context-status');

    await userEvent.click(
      canvas.getByRole('button', { name: '편집 저장 확인 열기' }),
    );
    const saveAlert = await body.findByRole('alertdialog', {
      name: '편집 저장 확인',
    });
    await userEvent.click(
      within(saveAlert).getByRole('button', { name: '아니오' }),
    );
    await expect(status).toHaveTextContent('상태: 편집 취소(비동기 완료)');

    await userEvent.click(
      canvas.getByRole('button', { name: '중첩 알림 테스트' }),
    );
    const step1 = await body.findByRole('alertdialog', { name: '1단계 확인' });
    await userEvent.click(within(step1).getByRole('button', { name: '확인' }));

    const step2 = await body.findByRole('alertdialog', { name: '2단계 완료' });
    await userEvent.click(within(step2).getByRole('button', { name: '확인' }));
    await expect(status).toHaveTextContent('상태: 2단계 모두 닫힘');

    const origConsoleError = console.error;
    console.error = fn();
    try {
      await userEvent.click(
        canvas.getByRole('button', { name: 'Provider 외부 에러 트리거' }),
      );
      await canvas.findByTestId('alert-context-error');
    } finally {
      console.error = origConsoleError;
    }
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => <InsideDialogDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.click(
      canvas.getByRole('button', { name: '다이얼로그 내 확인 창 열기' }),
    );

    const alertDialog = await canvas.findByRole('alertdialog', {
      name: '속성 초기화',
    });
    const overlay = alertDialog.closest('[data-slot="alert-dialog-overlay"]');
    const parentDialogRoot = canvasElement.querySelector('.areo-dialog-root');

    await expect(overlay).toHaveAttribute('data-scoped', 'true');
    await expect(parentDialogRoot?.contains(alertDialog)).toBe(true);

    await userEvent.click(
      within(alertDialog).getByRole('button', { name: '예' }),
    );
    await expect(canvas.getByTestId('dialog-alert-status')).toHaveTextContent(
      '상태: 초기화 완료',
    );
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => <PopoutDialogAlertDemo />,
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <CustomContainerAndOptionsDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const host = canvas.getByTestId('custom-portal-host');

    const alertDialog = await within(host).findByRole('alertdialog', {
      name: '긴 메시지 및 커스텀 옵션',
    });
    await expect(
      within(alertDialog).getByRole('button', { name: '알겠음' }),
    ).toBeInTheDocument();

    await userEvent.click(
      within(host).getByRole('button', { name: '알림 닫기' }),
    );
    await expect(canvas.getByTestId('custom-dismiss-count')).toHaveTextContent(
      '닫힘 횟수: 1',
    );

    await userEvent.click(canvas.getByRole('button', { name: '다시 열기' }));
    const reopened = await within(host).findByRole('alertdialog');
    await userEvent.click(
      within(reopened).getByRole('button', { name: '알겠음' }),
    );
    await expect(canvas.getByTestId('custom-dismiss-count')).toHaveTextContent(
      '닫힘 횟수: 2',
    );

    const closedHtml = renderToString(
      <AlertDialog open={false} title="닫힘" message="표시 안 됨" />,
    );
    await expect(closedHtml).toBe('');

    const scopedHtml = renderToString(
      <AlertDialog scoped title="SSR 알림" message="서버 렌더링 메시지" />,
    );
    await expect(scopedHtml).toContain('SSR 알림');
  },
}`,...W.parameters?.docs?.source}}}})))()}K();export{R as AllTypes,V as ContextProviderWorkflow,W as CustomContainerAndOptions,I as Default,L as Destructive,H as InsideDialog,U as InsidePopoutWindow,z as PagePortalModal,G as __namedExportsOrder,F as default};