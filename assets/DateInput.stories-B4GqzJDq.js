import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-B1HzWJJz.js";import{n as a,t as o}from"./DateInput-DWRX2onW.js";function s(e){let[t,n]=(0,l.useState)(`2026-11-01`);return(0,u.jsxs)(`div`,{className:`flex flex-col items-center gap-4`,children:[(0,u.jsxs)(`div`,{className:`rounded-sm border border-secondary-border bg-surface-muted px-3 py-1.5 text-xs`,children:[(0,u.jsx)(`strong`,{children:`현재 입력값:`}),` `,t.length>0?t:`선택된 날짜 없음`]}),(0,u.jsx)(o,{...e,value:t,onChange:t=>{n(t),e.onChange?.(t)}})]})}function c(){let[e,t]=(0,l.useState)(!1);return(0,u.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,u.jsx)(o,{"aria-label":`동적 읽기전용 날짜`,readOnly:e,defaultValue:`2026-11-01`}),(0,u.jsx)(`button`,{type:`button`,onClick:()=>t(e=>!e),children:`읽기전용 토글`})]})}var l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{n(),l=r(),a(),u=i(),t(),{expect:d,fireEvent:f,fn:p,screen:m,userEvent:h,within:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components/DateInput`,component:o,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{mode:{control:`inline-radio`,options:[`single`,`multiple`],description:`선택 모드 (단일 날짜 또는 콤마로 구분된 다중 날짜)`},size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:`입력창 크기`},value:{control:`text`,description:`입력 날짜 문자열 (YYYY-MM-DD 형식)`},defaultValue:{control:`text`,description:`초기 날짜 문자열`},readOnly:{control:`boolean`,description:`읽기 전용 모드`},disabled:{control:`boolean`,description:`비활성화 여부`},required:{control:`boolean`,description:`필수 입력 여부 (캘린더의 비우기 방지)`},closeOnSelect:{control:`boolean`,description:`날짜 선택 시 자동으로 팝업 닫기 (단일 모드 전용)`},today:{control:`boolean`,description:`캘린더 하단 오늘 버튼 노출 여부`},clear:{control:`boolean`,description:`캘린더 하단 지우기 버튼 노출 여부`},ok:{control:`boolean`,description:`캘린더 하단 확인 버튼 노출 여부`}},args:{mode:`single`,size:`md`,readOnly:!1,disabled:!1,required:!1,closeOnSelect:!1,today:!0,clear:!0,ok:!1,onChange:p()}},v={args:{defaultValue:`2026-11-01`},render:e=>(0,u.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,u.jsx)(o,{...e}),(0,u.jsx)(`button`,{type:`button`,children:`외부 영역`})]}),play:async({canvasElement:e,args:t})=>{let n=g(e),r=n.getByRole(`textbox`);await h.click(r),await d(await m.findByTitle(`이전 달`)).toBeInTheDocument(),await h.keyboard(`{Tab}`),await h.keyboard(`{Escape}`),await h.click(r),await h.keyboard(`{Enter}`),await h.keyboard(`{ArrowDown}`);let i=await m.findByRole(`button`,{name:`지우기`});await h.click(i),await d(t.onChange).toHaveBeenLastCalledWith(``),globalThis.dispatchEvent(new FocusEvent(`focusin`)),await h.click(r),await h.clear(r),await h.type(r,`invalid-date, , 2026-99-99`),await h.click(n.getByRole(`button`,{name:`외부 영역`})),await d(t.onChange).toHaveBeenLastCalledWith(``),await h.type(r,`2026-11-15`),await f.blur(r)}},y={args:{mode:`multiple`,defaultValue:`2026-11-01,2026-11-05,2026-11-12`,placeholder:`YYYY-MM-DD,YYYY-MM-DD`,className:`w-72`},play:async({canvasElement:e,args:t})=>{let n=g(e).getByRole(`textbox`);await h.click(n);let r=await m.findByRole(`button`,{name:/20일/});await h.click(r),await d(t.onChange).toHaveBeenCalled()}},b={args:{closeOnSelect:!0,defaultValue:`2026-11-01`},render:e=>(0,u.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,u.jsx)(o,{...e}),(0,u.jsx)(`button`,{type:`button`,children:`외부 닫기`})]}),play:async({canvasElement:e,args:t})=>{let n=g(e),r=n.getByRole(`textbox`);await h.click(r);let i=await m.findByRole(`button`,{name:/10일/});await h.click(i),await d(t.onChange).toHaveBeenCalledWith(`2026-11-10`),await new Promise(e=>setTimeout(e,30)),await h.click(r);let a=await m.findByRole(`button`,{name:/12일/});await h.click(a),await f.pointerDown(n.getByRole(`button`,{name:`외부 닫기`}))}},x={render:()=>(0,u.jsxs)(`div`,{className:`flex w-60 flex-col gap-4`,children:[(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Small (sm)`}),(0,u.jsx)(o,{size:`sm`,defaultValue:`2026-11-01`})]}),(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Medium (md)`}),(0,u.jsx)(o,{size:`md`,defaultValue:`2026-11-01`})]}),(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Large (lg)`}),(0,u.jsx)(o,{size:`lg`,defaultValue:`2026-11-01`})]})]})},S={render:e=>(0,u.jsx)(s,{...e})},C={render:()=>(0,u.jsxs)(`div`,{className:`flex w-60 flex-col gap-4`,children:[(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`읽기 전용`}),(0,u.jsx)(o,{"aria-label":`읽기 전용 날짜`,readOnly:!0,defaultValue:`2026-11-01`})]}),(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`비활성화 (disabled)`}),(0,u.jsx)(o,{"aria-label":`비활성화 날짜`,disabled:!0,defaultValue:`2026-11-01`})]}),(0,u.jsxs)(`div`,{children:[(0,u.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`하단 확인(ok) 버튼 포함`}),(0,u.jsx)(o,{"aria-label":`확인 버튼 날짜`,ok:{text:`선택완료`},defaultValue:`2026-11-01`})]}),(0,u.jsx)(c,{})]}),play:async({canvasElement:e})=>{let t=g(e),n=t.getByRole(`textbox`,{name:`읽기 전용 날짜`});await h.click(n),await f.keyDown(n,{key:`ArrowDown`});let r=t.getByRole(`textbox`,{name:`확인 버튼 날짜`});await h.click(r);let i=await m.findByRole(`button`,{name:`선택완료`});await h.click(i);let a=t.getByRole(`textbox`,{name:`동적 읽기전용 날짜`});await h.click(a);let o=document.querySelector(`[data-slot="popover-content"]`)?.querySelectorAll(`button, [tabindex]`)??[];o.forEach(e=>{e.setAttribute(`disabled`,`true`),e.setAttribute(`tabindex`,`-1`)}),await f.keyDown(a,{key:`Tab`}),o.forEach(e=>{e.removeAttribute(`disabled`),e.removeAttribute(`tabindex`)}),await h.click(t.getByRole(`button`,{name:`읽기전용 토글`})),await h.keyboard(`{Escape}`)}},w=[`Default`,`Multiple`,`CloseOnSelect`,`Sizes`,`Controlled`,`States`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '2026-11-01',
  },
  render: args => (
    <div className="flex flex-col gap-2">
      <DateInput {...args} />
      <button type="button">외부 영역</button>
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');

    // 1) 인풋 클릭 -> 팝오버 오픈 -> Tab 키로 팝오버 첫 버튼 포커스 진입 -> Escape 닫기
    await userEvent.click(input);
    await expect(await screen.findByTitle('이전 달')).toBeInTheDocument();
    await userEvent.keyboard('{Tab}');
    await userEvent.keyboard('{Escape}');

    // 2) ArrowDown 오픈 -> 캘린더 '지우기' 버튼 클릭(formatCalendarSelection(undefined) 커버) -> Enter 닫기
    await userEvent.click(input);
    await userEvent.keyboard('{Enter}');
    await userEvent.keyboard('{ArrowDown}');
    const clearBtn = await screen.findByRole('button', { name: '지우기' });
    await userEvent.click(clearBtn);
    await expect(args.onChange).toHaveBeenLastCalledWith('');

    // 3) Window(비-Node) 대상 focusin 이벤트 발생 -> isInsideInputOrPopover의 !(target instanceof Node) 커버
    globalThis.dispatchEvent(new FocusEvent('focusin'));

    // 4) 잘못된 텍스트 입력 후 외부 영역 클릭 -> useOutsideDismiss & normalizeDateInputValue 분기
    await userEvent.click(input);
    await userEvent.clear(input);
    await userEvent.type(input, 'invalid-date, , 2026-99-99');
    await userEvent.click(canvas.getByRole('button', { name: '외부 영역' }));
    await expect(args.onChange).toHaveBeenLastCalledWith('');

    // 5) 닫힌 상태에서 유효 날짜 입력 후 blur 정규화
    await userEvent.type(input, '2026-11-15');
    await fireEvent.blur(input);
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    mode: 'multiple',
    defaultValue: '2026-11-01,2026-11-05,2026-11-12',
    placeholder: 'YYYY-MM-DD,YYYY-MM-DD',
    className: 'w-72',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');
    await userEvent.click(input);

    const dayBtn = await screen.findByRole('button', { name: /20일/ });
    await userEvent.click(dayBtn);
    await expect(args.onChange).toHaveBeenCalled();
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    closeOnSelect: true,
    defaultValue: '2026-11-01',
  },
  render: args => (
    <div className="flex flex-col gap-2">
      <DateInput {...args} />
      <button type="button">외부 닫기</button>
    </div>
  ),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('textbox');

    // 1) 날짜 클릭 후 지연 닫기 완료 대기
    await userEvent.click(input);
    const day10 = await screen.findByRole('button', { name: /10일/ });
    await userEvent.click(day10);
    await expect(args.onChange).toHaveBeenCalledWith('2026-11-10');
    await new Promise(resolve => setTimeout(resolve, 30));

    // 2) 날짜 클릭 직후(0ms 타이머 만료 전) 외부 클릭 -> useDeferredClose cancel() 분기 커버
    await userEvent.click(input);
    const day12 = await screen.findByRole('button', { name: /12일/ });
    await userEvent.click(day12);
    await fireEvent.pointerDown(
      canvas.getByRole('button', { name: '외부 닫기' }),
    );
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-60 flex-col gap-4">
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Small (sm)
        </span>
        <DateInput size="sm" defaultValue="2026-11-01" />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Medium (md)
        </span>
        <DateInput size="md" defaultValue="2026-11-01" />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Large (lg)
        </span>
        <DateInput size="lg" defaultValue="2026-11-01" />
      </div>
    </div>
  ),
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledDateInputDemo {...args} />,
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-60 flex-col gap-4">
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          읽기 전용
        </span>
        <DateInput
          aria-label="읽기 전용 날짜"
          readOnly
          defaultValue="2026-11-01"
        />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          비활성화 (disabled)
        </span>
        <DateInput
          aria-label="비활성화 날짜"
          disabled
          defaultValue="2026-11-01"
        />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          하단 확인(ok) 버튼 포함
        </span>
        <DateInput
          aria-label="확인 버튼 날짜"
          ok={{ text: '선택완료' }}
          defaultValue="2026-11-01"
        />
      </div>
      <DynamicReadOnlyDemo />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 1) readOnly 차단 분기
    const readOnlyInput = canvas.getByRole('textbox', {
      name: '읽기 전용 날짜',
    });
    await userEvent.click(readOnlyInput);
    await fireEvent.keyDown(readOnlyInput, { key: 'ArrowDown' });

    // 2) ok 버튼 클릭 닫기 (closeFromButton) 분기
    const okInput = canvas.getByRole('textbox', { name: '확인 버튼 날짜' });
    await userEvent.click(okInput);
    const okBtn = await screen.findByRole('button', { name: '선택완료' });
    await userEvent.click(okBtn);

    // 3) 팝오버 내부 포커스 불가 상태에서 Tab 키 -> focusFirstPopoverElement의 !focusable 분기
    const dynamicInput = canvas.getByRole('textbox', {
      name: '동적 읽기전용 날짜',
    });
    await userEvent.click(dynamicInput);
    const popoverEl = document.querySelector<HTMLElement>(
      '[data-slot="popover-content"]',
    );
    const focusables =
      popoverEl?.querySelectorAll<HTMLElement>('button, [tabindex]') ?? [];
    focusables.forEach(el => {
      el.setAttribute('disabled', 'true');
      el.setAttribute('tabindex', '-1');
    });
    await fireEvent.keyDown(dynamicInput, { key: 'Tab' });
    focusables.forEach(el => {
      el.removeAttribute('disabled');
      el.removeAttribute('tabindex');
    });

    // 4) 팝오버가 열린 상태에서 동적으로 readOnly 전환 후 Escape -> handleOpenChange의 !isInteractive 분기
    await userEvent.click(
      canvas.getByRole('button', { name: '읽기전용 토글' }),
    );
    await userEvent.keyboard('{Escape}');
  },
}`,...C.parameters?.docs?.source}}}})))()}T();export{b as CloseOnSelect,S as Controlled,v as Default,y as Multiple,x as Sizes,C as States,w as __namedExportsOrder,_ as default};