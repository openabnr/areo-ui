import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-B1HzWJJz.js";import{n as a,t as o}from"./Button-CSygPxA1.js";import{n as s,t as c}from"./Dialog-WY5I_RDl.js";import{o as l,s as u}from"./Select-DMehAw7i.js";function d(e,t=460,n=280){let r=document.implementation.createHTMLDocument(e),i=!1;return{popup:{document:r,location:{href:`about:blank`},outerWidth:t+20,outerHeight:n+40,innerWidth:t,innerHeight:n,screenX:150,screenY:150,screenLeft:150,screenTop:150,get closed(){return i},resizeTo:k(),close:()=>{i=!0},addEventListener:k(),removeEventListener:k()},markClosed:()=>{i=!0}}}function f(e){let[t,n]=(0,T.useState)(!0),[r,i]=(0,T.useState)(!0);return(0,E.jsxs)(`div`,{className:`relative flex h-screen w-screen items-center justify-center bg-neutral-100 p-6`,children:[!t&&(0,E.jsx)(o,{variant:`primary`,onClick:()=>n(!0),children:`다이얼로그 열기`}),t&&(0,E.jsx)(c,{...e,onBeforeClose:()=>!r,onClose:t=>{e.onClose?.(t),n(!1)},children:(0,E.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,E.jsxs)(`div`,{className:`space-y-2`,children:[(0,E.jsx)(`p`,{className:`font-semibold text-neutral-800`,children:`기본 대화상자 본문`}),(0,E.jsxs)(`div`,{className:`relative flex flex-col gap-2 p-2`,children:[`셀렉트`,(0,E.jsx)(l,{size:`md`,items:P})]})]}),(0,E.jsxs)(`div`,{className:`flex justify-end gap-2 pt-4`,children:[(0,E.jsx)(o,{variant:`secondary`,size:`sm`,onClick:()=>i(!1),children:`닫기 잠금 해제`}),(0,E.jsx)(o,{variant:`primary`,onClick:()=>n(!1),children:`확인`})]})]})})]})}function p(e){let[t,n]=(0,T.useState)(!0);return(0,E.jsxs)(`div`,{className:`relative flex h-screen w-screen items-center justify-center bg-neutral-100 p-6`,children:[!t&&(0,E.jsx)(o,{variant:`primary`,onClick:()=>n(!0),children:`리사이즈 다이얼로그 열기`}),t&&(0,E.jsx)(c,{...e,onClose:t=>{e.onClose?.(t),n(!1)},children:(0,E.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,E.jsx)(`div`,{className:`space-y-3`,children:(0,E.jsx)(`p`,{className:`font-medium text-neutral-800`,children:`좌/우/하단 및 모서리 테두리를 드래그하여 크기를 조절해 보세요.`})}),(0,E.jsx)(`div`,{className:`flex justify-end pt-4`,children:(0,E.jsx)(o,{variant:`primary`,onClick:()=>n(!1),children:`완료`})})]})})]})}async function m(e){let t=e.getBoundingClientRect();if(t.width===0&&t.height===0)return;let n=t.left+t.width/2,r=t.top+t.height/2;await O.mouseDown(e,{button:0,clientX:n,clientY:r}),await O.mouseMove(window,{button:0,clientX:n+20,clientY:r+15}),await O.mouseUp(window,{button:0,clientX:n+20,clientY:r+15})}function h(e){let[t,n]=(0,T.useState)(!0);return(0,E.jsxs)(`div`,{className:`relative flex h-screen w-screen items-center justify-center bg-neutral-200 p-6`,children:[!t&&(0,E.jsx)(o,{variant:`primary`,onClick:()=>n(!0),children:`모달 다이얼로그 열기`}),t&&(0,E.jsx)(c,{...e,onClose:t=>{e.onClose?.(t),n(!1)},children:(0,E.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,E.jsx)(`p`,{className:`text-neutral-700`,children:`어두운 배경 영역을 클릭하거나 ESC 키를 누르면 닫힙니다.`}),(0,E.jsx)(`div`,{className:`flex justify-end gap-2 pt-4`,children:(0,E.jsx)(o,{variant:`secondary`,onClick:()=>n(!1),children:`닫기`})})]})})]})}function g(e){let[t,n]=(0,T.useState)(!0);return(0,E.jsx)(`div`,{className:`relative flex h-screen w-screen items-center justify-center bg-neutral-100 p-6`,children:(0,E.jsx)(c,{...e,allowPopout:!1,loading:t,children:(0,E.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,E.jsx)(`p`,{className:`text-neutral-700`,children:`데이터 처리 중입니다. 로딩 스피너 오버레이가 표시됩니다.`}),(0,E.jsx)(`div`,{className:`flex justify-center pt-4`,children:(0,E.jsx)(o,{variant:`secondary`,size:`sm`,onClick:()=>n(e=>!e),children:t?`로딩 끄기`:`로딩 켜기`})})]})})})}function _(){let[e,t]=(0,T.useState)([{id:1,title:`대화상자 #1`,left:80,top:80},{id:2,title:`대화상자 #2`,left:160,top:140}]),[n,r]=(0,T.useState)(3),i=()=>{let i=e.length%8*30,a={id:n,title:`대화상자 #${n}`,left:100+i,top:100+i};t(e=>[...e,a]),r(e=>e+1)},a=e=>{t(t=>t.filter(t=>t.id!==e))};return(0,E.jsxs)(`div`,{className:`relative h-screen w-screen overflow-hidden bg-neutral-100 p-6`,children:[(0,E.jsx)(`div`,{className:`fixed top-4 left-4 z-9999`,children:(0,E.jsx)(o,{variant:`primary`,onClick:i,children:`+ 새 다이얼로그 추가`})}),e.map(e=>(0,E.jsx)(c,{title:e.title,left:e.left,top:e.top,width:400,height:260,resizable:!0,onClose:()=>a(e.id),children:(0,E.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,E.jsxs)(`p`,{className:`font-semibold text-neutral-800`,children:[e.title,` (ID: `,e.id,`)`]}),(0,E.jsx)(`div`,{className:`flex justify-end pt-2`,children:(0,E.jsx)(o,{variant:`secondary`,size:`sm`,onClick:()=>a(e.id),children:`닫기`})})]})},e.id))]})}function v(e){let[t,n]=(0,T.useState)(!1);return(0,E.jsxs)(`div`,{className:`relative flex h-screen w-screen flex-col items-center justify-center bg-neutral-100 p-6`,children:[(0,E.jsx)(`div`,{className:`mb-4 flex items-center gap-2`,children:(0,E.jsx)(o,{variant:`secondary`,onClick:()=>n(e=>!e),children:t?`본 화면으로 다이얼로그 복귀`:`외부 버튼으로 새 창 분리`})}),(0,E.jsx)(c,{...e,isPoppedOut:t,onPopoutChange:t=>{n(t),e.onPopoutChange?.(t)},children:(0,E.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,E.jsx)(`p`,{className:`font-semibold text-neutral-800`,children:`외부 제어형 팝아웃 다이얼로그`}),(0,E.jsx)(`div`,{className:`flex justify-end pt-4`,children:(0,E.jsx)(o,{variant:`primary`,onClick:()=>n(!1),children:`닫기 / 복귀`})})]})})]})}function y(e,t=480,n=300){let r=document.implementation.createHTMLDocument(e),i=new Map,a=!1;return{document:r,location:{href:`about:blank`},outerWidth:t+20,outerHeight:n+40,innerWidth:t,innerHeight:n,screenLeft:150,screenTop:150,get closed(){return a},resizeTo:k(),close:()=>{a=!0,i.get(`beforeunload`)?.forEach(e=>e(new Event(`beforeunload`)))},addEventListener:(e,t)=>{let n=i.get(e)??new Set;n.add(t),i.set(e,n)},removeEventListener:(e,t)=>{i.get(e)?.delete(t)}}}function b(){let[e,t]=(0,T.useState)(!0),[n,r]=(0,T.useState)(!1);return(0,E.jsxs)(`div`,{className:`relative flex h-screen w-screen items-center justify-center bg-neutral-100 p-6`,children:[!e&&(0,E.jsx)(o,{variant:`primary`,onClick:()=>t(!0),children:`상위 다이얼로그 다시 열기`}),e&&(0,E.jsx)(c,{title:`편집환경 설정`,width:640,height:420,resizable:!0,hasBackdrop:!0,allowPopout:!1,onClose:()=>t(!1),children:(0,E.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,E.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,E.jsx)(`p`,{className:`font-semibold text-neutral-800`,children:`상위 다이얼로그 본문`}),(0,E.jsx)(o,{variant:`outline-secondary`,size:`sm`,onClick:()=>r(!0),children:`레이어 관리 열기`})]}),n&&(0,E.jsx)(c,{title:`레이어 관리`,scoped:!0,hasBackdrop:!0,noTitle:!0,closeOnBackdropClick:!1,width:700,height:500,onClose:()=>r(!1),children:(0,E.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,E.jsx)(`p`,{className:`font-medium text-neutral-800`,children:`상위 다이얼로그 내부에 한정된 타이틀 없는 모달`}),(0,E.jsxs)(`div`,{className:`flex justify-end gap-2 pt-4`,children:[(0,E.jsx)(o,{variant:`outline-primary`,size:`sm`,onClick:()=>r(!1),children:`취소`}),(0,E.jsx)(o,{variant:`primary`,size:`sm`,onClick:()=>r(!1),children:`적용`})]})]})}),(0,E.jsx)(`div`,{className:`flex justify-end pt-4`,children:(0,E.jsx)(o,{variant:`primary`,onClick:()=>t(!1),children:`저장`})})]})})]})}function x(){let[e,t]=(0,T.useState)(null),[n,r]=(0,T.useState)(!0);return(0,E.jsx)(`div`,{className:`flex h-screen w-screen items-center justify-center bg-neutral-100 p-6`,children:(0,E.jsxs)(`div`,{ref:t,"data-testid":`scoped-portal-host`,className:`relative flex h-96 w-120 items-center justify-center border border-neutral-300 bg-white`,children:[!n&&(0,E.jsx)(o,{variant:`primary`,onClick:()=>r(!0),children:`컨테이너 모달 열기`}),n&&e&&(0,E.jsx)(c,{title:`컨테이너 포털 모달`,container:e,hasBackdrop:!0,noTitle:!0,width:320,height:180,onClose:()=>r(!1),children:(0,E.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,E.jsx)(`p`,{className:`text-neutral-800`,children:`지정된 container 내부로 Portal 렌더링된 모달입니다.`}),(0,E.jsx)(`div`,{className:`flex justify-end`,children:(0,E.jsx)(o,{variant:`primary`,size:`sm`,onClick:()=>r(!1),children:`확인`})})]})})]})})}function S(e){e.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0}))}async function C(e,t){return j(()=>{let n=e.document.body.querySelector(t);if(!n)throw Error(`Element not found in popup: ${t}`);return n})}function w(e){let[t,n]=(0,T.useState)(!0),[r,i]=(0,T.useState)(!0);return(0,E.jsxs)(`div`,{className:`relative flex h-screen w-screen items-center justify-center bg-neutral-100 p-6`,children:[!t&&(0,E.jsx)(o,{variant:`primary`,onClick:()=>n(!0),children:`팝아웃 헤더 다이얼로그 열기`}),t&&(0,E.jsx)(c,{...e,showPopoutHeader:!0,onBeforeClose:()=>!r,onClose:t=>{e.onClose?.(t),n(!1)},children:(0,E.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,E.jsx)(`p`,{className:`text-neutral-800`,children:`팝아웃 시 새 창 상단에 제목·본 창으로 복귀·닫기 헤더가 표시됩니다.`}),(0,E.jsx)(`div`,{className:`flex justify-end gap-2 pt-4`,children:(0,E.jsx)(o,{"data-testid":`popout-unlock-close`,"data-unlocked":String(!r),variant:`secondary`,size:`sm`,onClick:()=>i(!1),children:`닫기 잠금 해제`})})]})})]})}var T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J;function Y(){return(Y=e((()=>{n(),T=r(),a(),s(),u(),E=i(),t(),{expect:D,fireEvent:O,fn:k,userEvent:A,waitFor:j,within:M}=__STORYBOOK_MODULE_TEST__,N={title:`Components/Dialog`,component:c,parameters:{layout:`fullscreen`},tags:[`autodocs`],args:{title:`대화상자`,width:500,height:360,minWidth:240,minHeight:160,resizable:!1,hasBackdrop:!1,loading:!1,allowPopout:!0,showPopoutHeader:!1,noTitle:!1,usePortal:!1,onClose:k(),onBeforeClose:()=>!0,onResizeStart:k(),onResize:k(),onResizeStop:k(),onPopoutChange:k(),closeOnBackdropClick:!0,scoped:!1},argTypes:{title:{control:`text`,description:`대화상자 상단 헤더에 표시될 제목 문자열`},width:{control:{type:`range`,min:300,max:1200,step:20},description:`대화상자의 초기 너비 (px 단위)`},height:{control:{type:`range`,min:200,max:900,step:20},description:`대화상자의 초기 높이 (px 단위)`},minWidth:{control:{type:`number`},description:`리사이징 가능한 최소 너비 (기본값: 240px)`},minHeight:{control:{type:`number`},description:`리사이징 가능한 최소 높이 (기본값: 160px)`},left:{control:`number`,description:`초기 X 좌표 (미지정 시 화면 가로 중앙 배치)`},top:{control:`number`,description:`초기 Y 좌표 (미지정 시 화면 세로 중앙 배치)`},resizable:{control:`boolean`,description:`테두리 및 모서리 드래그 리사이징 활성화 여부`},allowPopout:{control:`boolean`,description:`우측 상단 독립 브라우저 창 분리(Pop-out) 버튼 제공 여부`},showPopoutHeader:{control:`boolean`,description:`팝아웃 새 창 내부에 제목 표시줄(제목, 본 창으로 복귀, 닫기) 표시 여부`},isPoppedOut:{control:`boolean`,description:`외부 제어용 팝아웃 상태`},hasBackdrop:{control:`boolean`,description:`배경 딤(Backdrop) 오버레이 활성화 및 모달 모드 여부`},backdropColor:{control:`color`,description:`배경 딤 커스텀 색상`},loading:{control:`boolean`,description:`비동기 작업 시 로딩 스피너 오버레이 표시 여부`},noTitle:{control:`boolean`,description:`헤더 바 숨김 여부 (헤더 숨김 시 중앙 고정)`},usePortal:{control:`boolean`,description:`"#areoDialogRoot" 또는 document.body로 포털 렌더링 여부`},closeOnBackdropClick:{control:`boolean`,description:`배경 딤(Backdrop) 클릭 시 다이얼로그 닫힘 여부`},scoped:{control:`boolean`,description:`true일 때 뷰포트(fixed)가 아닌 가장 가까운 relative 부모 영역 내부에 한정 표시`},container:{control:!1,description:`지정 시 해당 DOM 컨테이너 내부로 Portal 렌더링 (자동으로 scoped 적용)`}}},P=[{value:`epsg4326`,title:`WGS 84 (EPSG:4326)`},{value:`epsg5179`,title:`Korea 2000 (EPSG:5179)`},{value:`epsg54032`,title:`Azimuthal Equidistant (EPSG:54032)`},{value:`epsg3857`,title:`Web Mercator (EPSG:3857)`}],F={render:e=>(0,E.jsx)(f,{...e}),args:{title:`기본 정보`,width:480,height:300},play:async({canvasElement:e,args:t})=>{let n=M(e),r=e.querySelector(`.areo-dialog-handle`);if(r){let e=r.getBoundingClientRect();await O.mouseDown(r,{clientX:e.left+20,clientY:e.top+10}),await O.mouseMove(document,{clientX:e.left+60,clientY:e.top+30}),await O.mouseUp(document)}let i=n.getByText(`기본 대화상자 본문`);await O.contextMenu(i);let a=n.getByRole(`button`,{name:`닫기`});await A.click(a),await D(t.onClose).not.toHaveBeenCalled(),await A.click(n.getByRole(`button`,{name:`닫기 잠금 해제`})),await A.click(a),await D(t.onClose).toHaveBeenCalledTimes(1)}},I={render:e=>(0,E.jsx)(p,{...e}),args:{title:`레이어 속성 설정 (Resizable)`,width:560,height:380,left:120,top:100,resizable:!0,minWidth:320,minHeight:220},play:async({canvasElement:e,args:t})=>{let n=e.querySelector(`.areo-dialog-root`)?.lastElementChild;await(n?Array.from(n.children).filter(e=>e instanceof HTMLElement):[]).reduce((e,t)=>e.then(()=>m(t)),Promise.resolve()),await D(t.onResizeStart).toHaveBeenCalled(),await D(t.onResize).toHaveBeenCalled(),await D(t.onResizeStop).toHaveBeenCalled()}},L={render:e=>(0,E.jsx)(h,{...e}),args:{title:`작업 확인`,width:440,height:220,hasBackdrop:!0,backdropColor:`rgba(15, 23, 42, 0.45)`},play:async({args:e})=>{await A.keyboard(`a`),await D(e.onClose).not.toHaveBeenCalled(),await A.keyboard(`{Escape}`),await D(e.onClose).toHaveBeenCalledTimes(1)}},R={render:()=>(0,E.jsx)(`div`,{className:`relative h-screen w-screen bg-neutral-100`,children:(0,E.jsx)(c,{noTitle:!0,usePortal:!0,hasBackdrop:!0,allowPopout:!1,minWidth:`240px`,minHeight:`160px`,width:320,height:200,children:(0,E.jsx)(`div`,{className:`flex h-full items-center justify-center`,children:(0,E.jsx)(`span`,{children:`타이틀 없는 포털 대화상자`})})})})},z={render:e=>(0,E.jsx)(g,{...e}),args:{title:`데이터 로딩 중`,width:420,height:240,loading:!0},play:async({canvasElement:e})=>{let t=M(e);await D(t.queryByRole(`button`,{name:`새 창에서 보기`})).not.toBeInTheDocument()}},B={render:()=>(0,E.jsx)(_,{}),play:async({canvasElement:e})=>{let t=M(e);await A.click(t.getByText(`대화상자 #1 (ID: 1)`)),await A.click(t.getByRole(`button`,{name:`+ 새 다이얼로그 추가`}))}},V={render:e=>(0,E.jsx)(v,{...e}),args:{title:`제어형 다이얼로그`,width:460,height:280,allowPopout:!0},play:async({canvasElement:e,args:t})=>{let n=M(e),r=globalThis.open,i=d(`Controlled Dialog Popup`,460,280);globalThis.open=k(()=>i.popup);try{await A.click(n.getByRole(`button`,{name:`외부 버튼으로 새 창 분리`})),i.markClosed(),await new Promise(e=>setTimeout(e,260)),await D(t.onPopoutChange).toHaveBeenCalledWith(!1)}finally{globalThis.open=r}}},H={render:()=>(0,E.jsx)(`div`,{className:`relative h-screen w-screen bg-neutral-100`,children:(0,E.jsx)(c,{title:`비제어 팝아웃`,width:460,height:280,loading:!0,allowPopout:!0,children:(0,E.jsx)(`div`,{children:`비제어 팝아웃 본문`})})}),play:async({canvasElement:e})=>{let t=M(e),n=globalThis.open,r=y(`Uncontrolled 1`),i=y(`Uncontrolled 2`),a=0;globalThis.open=k(()=>(a+=1,a===1?r:i));try{await A.click(t.getByRole(`button`,{name:`새 창에서 보기`})),await D(t.queryByRole(`button`,{name:`새 창에서 보기`})).not.toBeInTheDocument(),r.close(),await D(await t.findByRole(`button`,{name:`새 창에서 보기`})).toBeInTheDocument(),await A.click(t.getByRole(`button`,{name:`새 창에서 보기`})),globalThis.dispatchEvent(new Event(`beforeunload`)),await D(i.closed).toBe(!0)}finally{globalThis.open=n}}},U={render:()=>{let e=document.querySelector(`#areoDialogRoot`);return e||(e=document.createElement(`div`),e.id=`areoDialogRoot`,document.body.appendChild(e)),(0,E.jsxs)(`div`,{className:`relative h-screen w-screen bg-neutral-100`,children:[(0,E.jsx)(c,{usePortal:!0,title:`포털 루트 및 최소 크기 폴백`,minWidth:NaN,minHeight:null,width:360,height:220,children:(0,E.jsx)(`div`,{children:`#areoDialogRoot 내부 렌더링`})}),(0,E.jsx)(c,{isPoppedOut:!0,title:`초기 팝아웃 다이얼로그`,width:360,height:220,children:(0,E.jsx)(`div`,{children:`초기 팝아웃 본문`})})]})},play:async()=>{let e=globalThis.open,t=d(`Initial Popout Dialog`,360,220);globalThis.open=k(()=>t.popup);try{let e=document.querySelector(`#areoDialogRoot`);await D(e).not.toBeNull(),e&&await D(M(e).getByText(`#areoDialogRoot 내부 렌더링`)).toBeInTheDocument(),e?.remove()}finally{globalThis.open=e}}},W={render:()=>(0,E.jsx)(b,{}),play:async({canvasElement:e})=>{let t=M(e);await A.click(t.getByRole(`button`,{name:`레이어 관리 열기`}));let n=await t.findByRole(`dialog`,{name:`레이어 관리`});await D(n).toHaveAttribute(`aria-modal`,`true`);let r=n.closest(`.areo-dialog-wrapper`);await D(r).toHaveClass(`absolute`);let i=t.getAllByRole(`button`,{name:`대화상자 닫기`}).at(-1);i&&await A.click(i),await D(t.getByRole(`dialog`,{name:`레이어 관리`})).toBeInTheDocument(),await A.keyboard(`{Escape}`),await D(t.queryByRole(`dialog`,{name:`레이어 관리`})).not.toBeInTheDocument(),await D(t.getByText(`상위 다이얼로그 본문`)).toBeInTheDocument(),await A.keyboard(`{Escape}`),await D(t.queryByText(`상위 다이얼로그 본문`)).not.toBeInTheDocument()}},G={render:()=>(0,E.jsx)(x,{}),play:async({canvasElement:e})=>{let t=M(e).getByTestId(`scoped-portal-host`),n=await M(t).findByRole(`dialog`,{name:`컨테이너 포털 모달`});await D(n).toBeInTheDocument(),await A.click(M(t).getByRole(`button`,{name:`대화상자 닫기`})),await D(M(t).queryByRole(`dialog`,{name:`컨테이너 포털 모달`})).not.toBeInTheDocument()}},K=`새 창에서 보기`,q={render:e=>(0,E.jsx)(w,{...e}),args:{title:`팝아웃 헤더 다이얼로그`,width:460,height:280,allowPopout:!0,showPopoutHeader:!0},play:async({canvasElement:e,args:t})=>{let n=M(e),r=globalThis.open,i=y(`Popout Header 1`,460,280),a=y(`Popout Header 2`,460,280),o=0;globalThis.open=k(()=>(o+=1,o===1?i:a));try{await A.click(n.getByRole(`button`,{name:K}));let e=await C(i,`button[aria-label="본 창으로 복귀"]`);await D(i.document.body.textContent).toContain(`팝아웃 헤더 다이얼로그`),await D(i.document.body.querySelector(`button[aria-label="${K}"]`)).toBeNull(),S(e),await j(async()=>{await D(t.onPopoutChange).toHaveBeenLastCalledWith(!1)}),await D(await n.findByRole(`button`,{name:K})).toBeInTheDocument(),await A.click(n.getByRole(`button`,{name:K}));let r=await C(a,`button[aria-label="닫기"]`);S(r),await D(t.onClose).not.toHaveBeenCalled(),await D(a.closed).toBe(!1);let o=await C(a,`[data-testid="popout-unlock-close"]`);S(o),await j(async()=>{await D(o.dataset.unlocked).toBe(`true`)}),S(r),await j(async()=>{await D(a.closed).toBe(!0),await D(t.onClose).toHaveBeenCalledTimes(1)})}finally{globalThis.open=r}}},J=[`Default`,`Resizable`,`WithBackdrop`,`NoTitlePortal`,`Loading`,`StackedDialogs`,`ControlledPopout`,`UncontrolledPopoutLifecycle`,`PortalRootAndMinFallback`,`ScopedNestedModal`,`ContainerPortalScoped`,`PopoutWithHeader`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: args => <DefaultDialogDemo {...args} />,
  args: {
    title: '기본 정보',
    width: 480,
    height: 300,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const handle = canvasElement.querySelector<HTMLElement>(
      '.areo-dialog-handle',
    );
    if (handle) {
      const rect = handle.getBoundingClientRect();
      await fireEvent.mouseDown(handle, {
        clientX: rect.left + 20,
        clientY: rect.top + 10,
      });
      await fireEvent.mouseMove(document, {
        clientX: rect.left + 60,
        clientY: rect.top + 30,
      });
      await fireEvent.mouseUp(document);
    }

    const bodyText = canvas.getByText('기본 대화상자 본문');
    await fireEvent.contextMenu(bodyText);

    // 1) onBeforeClose === false 일 때 닫기 차단 분기
    const closeBtn = canvas.getByRole('button', { name: '닫기' });
    await userEvent.click(closeBtn);
    await expect(args.onClose).not.toHaveBeenCalled();

    // 2) 잠금 해제 후 닫기 버튼 클릭 -> onClose 호출
    await userEvent.click(
      canvas.getByRole('button', { name: '닫기 잠금 해제' }),
    );
    await userEvent.click(closeBtn);
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: args => <ResizableDialogDemo {...args} />,
  args: {
    title: '레이어 속성 설정 (Resizable)',
    width: 560,
    height: 380,
    left: 120,
    top: 100,
    resizable: true,
    minWidth: 320,
    minHeight: 220,
  },
  play: async ({ canvasElement, args }) => {
    const root = canvasElement.querySelector<HTMLElement>('.areo-dialog-root');
    const handleContainer = root?.lastElementChild;
    const handles = handleContainer
      ? Array.from(handleContainer.children).filter(
          (el): el is HTMLElement => el instanceof HTMLElement,
        )
      : [];

    await handles.reduce(
      (chain, h) => chain.then(() => dragResizeHandle(h)),
      Promise.resolve(),
    );

    await expect(args.onResizeStart).toHaveBeenCalled();
    await expect(args.onResize).toHaveBeenCalled();
    await expect(args.onResizeStop).toHaveBeenCalled();
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: args => <WithBackdropDialogDemo {...args} />,
  args: {
    title: '작업 확인',
    width: 440,
    height: 220,
    hasBackdrop: true,
    backdropColor: 'rgba(15, 23, 42, 0.45)',
  },
  play: async ({ args }) => {
    await userEvent.keyboard('a');
    await expect(args.onClose).not.toHaveBeenCalled();

    await userEvent.keyboard('{Escape}');
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="relative h-screen w-screen bg-neutral-100">
      <Dialog
        noTitle
        usePortal
        hasBackdrop
        allowPopout={false}
        minWidth="240px"
        minHeight="160px"
        width={320}
        height={200}
      >
        <div className="flex h-full items-center justify-center">
          <span>타이틀 없는 포털 대화상자</span>
        </div>
      </Dialog>
    </div>
  ),
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: args => <LoadingDialogDemo {...args} />,
  args: {
    title: '데이터 로딩 중',
    width: 420,
    height: 240,
    loading: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.queryByRole('button', { name: '새 창에서 보기' }),
    ).not.toBeInTheDocument();
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <StackedDialogsDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText('대화상자 #1 (ID: 1)'));
    await userEvent.click(
      canvas.getByRole('button', { name: '+ 새 다이얼로그 추가' }),
    );
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledPopoutDemo {...args} />,
  args: {
    title: '제어형 다이얼로그',
    width: 460,
    height: 280,
    allowPopout: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const originalOpen = globalThis.open;
    const mock = createMockPopup('Controlled Dialog Popup', 460, 280);
    globalThis.open = fn(() => mock.popup);

    try {
      await userEvent.click(
        canvas.getByRole('button', { name: '외부 버튼으로 새 창 분리' }),
      );

      mock.markClosed();
      await new Promise(resolve => setTimeout(resolve, 260));
      await expect(args.onPopoutChange).toHaveBeenCalledWith(false);
    } finally {
      globalThis.open = originalOpen;
    }
  },
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="relative h-screen w-screen bg-neutral-100">
      <Dialog
        title="비제어 팝아웃"
        width={460}
        height={280}
        loading
        allowPopout
      >
        <div>비제어 팝아웃 본문</div>
      </Dialog>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const originalOpen = globalThis.open;

    const popup1 = createInteractiveMockPopup('Uncontrolled 1');
    const popup2 = createInteractiveMockPopup('Uncontrolled 2');
    let openCount = 0;
    globalThis.open = fn(() => {
      openCount += 1;
      return openCount === 1 ? popup1 : popup2;
    });

    try {
      await userEvent.click(
        canvas.getByRole('button', { name: '새 창에서 보기' }),
      );
      await expect(
        canvas.queryByRole('button', { name: '새 창에서 보기' }),
      ).not.toBeInTheDocument();

      popup1.close();
      await expect(
        await canvas.findByRole('button', { name: '새 창에서 보기' }),
      ).toBeInTheDocument();

      await userEvent.click(
        canvas.getByRole('button', { name: '새 창에서 보기' }),
      );
      globalThis.dispatchEvent(new Event('beforeunload'));
      await expect(popup2.closed).toBe(true);
    } finally {
      globalThis.open = originalOpen;
    }
  },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: () => {
    let rootEl = document.querySelector('#areoDialogRoot');
    if (!rootEl) {
      rootEl = document.createElement('div');
      rootEl.id = 'areoDialogRoot';
      document.body.appendChild(rootEl);
    }

    return (
      <div className="relative h-screen w-screen bg-neutral-100">
        <Dialog
          usePortal
          title="포털 루트 및 최소 크기 폴백"
          minWidth={Number.NaN}
          minHeight={null as unknown as number}
          width={360}
          height={220}
        >
          <div>#areoDialogRoot 내부 렌더링</div>
        </Dialog>

        <Dialog
          isPoppedOut
          title="초기 팝아웃 다이얼로그"
          width={360}
          height={220}
        >
          <div>초기 팝아웃 본문</div>
        </Dialog>
      </div>
    );
  },
  play: async () => {
    const originalOpen = globalThis.open;
    const mock = createMockPopup('Initial Popout Dialog', 360, 220);
    globalThis.open = fn(() => mock.popup);

    try {
      const portalRoot = document.querySelector('#areoDialogRoot');
      await expect(portalRoot).not.toBeNull();
      if (portalRoot) {
        await expect(
          within(portalRoot as HTMLElement).getByText(
            '#areoDialogRoot 내부 렌더링',
          ),
        ).toBeInTheDocument();
      }
      portalRoot?.remove();
    } finally {
      globalThis.open = originalOpen;
    }
  },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: () => <ScopedNestedModalDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 1) 내부 scoped 모달 열기
    await userEvent.click(
      canvas.getByRole('button', { name: '레이어 관리 열기' }),
    );
    const innerDialog = await canvas.findByRole('dialog', {
      name: '레이어 관리',
    });
    await expect(innerDialog).toHaveAttribute('aria-modal', 'true');

    const scopedWrapper = innerDialog.closest('.areo-dialog-wrapper');
    await expect(scopedWrapper).toHaveClass('absolute');

    // 2) closeOnBackdropClick=false 이므로 내부 백드롭 클릭 시 유지
    const backdropButtons = canvas.getAllByRole('button', {
      name: '대화상자 닫기',
    });
    const innerBackdrop = backdropButtons.at(-1);
    if (innerBackdrop) {
      await userEvent.click(innerBackdrop);
    }
    await expect(
      canvas.getByRole('dialog', { name: '레이어 관리' }),
    ).toBeInTheDocument();

    // 3) 첫 번째 ESC -> 최상단 내부 모달만 닫히고 상위 다이얼로그는 유지
    await userEvent.keyboard('{Escape}');
    await expect(
      canvas.queryByRole('dialog', { name: '레이어 관리' }),
    ).not.toBeInTheDocument();
    await expect(canvas.getByText('상위 다이얼로그 본문')).toBeInTheDocument();

    // 4) 두 번째 ESC -> 상위 다이얼로그 닫힘
    await userEvent.keyboard('{Escape}');
    await expect(
      canvas.queryByText('상위 다이얼로그 본문'),
    ).not.toBeInTheDocument();
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: () => <ContainerPortalScopedDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const host = canvas.getByTestId('scoped-portal-host');

    const dialog = await within(host).findByRole('dialog', {
      name: '컨테이너 포털 모달',
    });
    await expect(dialog).toBeInTheDocument();

    // 기본값 closeOnBackdropClick=true 이므로 백드롭 클릭 시 닫힘
    await userEvent.click(
      within(host).getByRole('button', { name: '대화상자 닫기' }),
    );
    await expect(
      within(host).queryByRole('dialog', { name: '컨테이너 포털 모달' }),
    ).not.toBeInTheDocument();
  },
}`,...G.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: args => <PopoutWithHeaderDemo {...args} />,
  args: {
    title: '팝아웃 헤더 다이얼로그',
    width: 460,
    height: 280,
    allowPopout: true,
    showPopoutHeader: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const originalOpen = globalThis.open;

    const popup1 = createInteractiveMockPopup('Popout Header 1', 460, 280);
    const popup2 = createInteractiveMockPopup('Popout Header 2', 460, 280);
    let openCount = 0;
    globalThis.open = fn(() => {
      openCount += 1;
      return openCount === 1 ? popup1 : popup2;
    });

    try {
      // 1) 팝아웃 후 새 창 내부 헤더(제목 / 본 창으로 복귀 / 닫기) 검증
      await userEvent.click(
        canvas.getByRole('button', { name: POPOUT_OPEN_LABEL }),
      );
      const popinBtn = await waitForPopupElement<HTMLButtonElement>(
        popup1,
        'button[aria-label="본 창으로 복귀"]',
      );
      await expect(popup1.document.body.textContent).toContain(
        '팝아웃 헤더 다이얼로그',
      );
      await expect(
        popup1.document.body.querySelector(
          \`button[aria-label="\${POPOUT_OPEN_LABEL}"]\`,
        ),
      ).toBeNull();

      // 2) 팝아웃 헤더의 '본 창으로 복귀' 클릭 -> 팝인 복귀 검증
      clickPopupElement(popinBtn);
      await waitFor(async () => {
        await expect(args.onPopoutChange).toHaveBeenLastCalledWith(false);
      });
      await expect(
        await canvas.findByRole('button', { name: POPOUT_OPEN_LABEL }),
      ).toBeInTheDocument();

      // 3) 다시 팝아웃 후 onBeforeClose === false 일 때 닫기 차단 검증
      await userEvent.click(
        canvas.getByRole('button', { name: POPOUT_OPEN_LABEL }),
      );
      const popupCloseBtn = await waitForPopupElement<HTMLButtonElement>(
        popup2,
        'button[aria-label="닫기"]',
      );
      clickPopupElement(popupCloseBtn);
      await expect(args.onClose).not.toHaveBeenCalled();
      await expect(popup2.closed).toBe(false);

      // 4) 잠금 해제 후 팝아웃 헤더 '닫기' 클릭 -> 팝업 종료 및 onClose 호출 검증
      const unlockBtn = await waitForPopupElement<HTMLButtonElement>(
        popup2,
        '[data-testid="popout-unlock-close"]',
      );
      clickPopupElement(unlockBtn);
      await waitFor(async () => {
        await expect(unlockBtn.dataset.unlocked).toBe('true');
      });
      clickPopupElement(popupCloseBtn);
      await waitFor(async () => {
        await expect(popup2.closed).toBe(true);
        await expect(args.onClose).toHaveBeenCalledTimes(1);
      });
    } finally {
      globalThis.open = originalOpen;
    }
  },
}`,...q.parameters?.docs?.source}}}})))()}Y();export{G as ContainerPortalScoped,V as ControlledPopout,F as Default,z as Loading,R as NoTitlePortal,q as PopoutWithHeader,U as PortalRootAndMinFallback,I as Resizable,W as ScopedNestedModal,B as StackedDialogs,H as UncontrolledPopoutLifecycle,L as WithBackdrop,J as __namedExportsOrder,N as default};