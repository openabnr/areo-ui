import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-C-0mauIX.js";import{n as a,t as o}from"./TextField-BEDy-FI-.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),s=r(),a(),c=i(),t(),{expect:l,fireEvent:u,fn:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m=`aria-invalid`,h=`data-invalid`,g=`레이어 이름은 최소 2글자 이상이어야 합니다.`,_={title:`Components/TextField`,component:o,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{variant:{control:`inline-radio`,options:[`default`,`search`,`date`,`ghost`,`outline-ghost`],description:`인풋 스타일 변형`},size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:`인풋 높이 및 폰트 크기`},invalid:{control:`boolean`,description:`입력값 유효성 검증 실패(에러) 상태 표시 여부`},inputType:{control:`inline-radio`,options:[`string`,`integer`,`double`],description:`입력 데이터 타입 제한`},clearable:{control:`boolean`,description:`내용 지우기(X) 버튼 표시 여부`},showPasswordToggle:{control:`boolean`,description:`비밀번호 보이기/숨기기 토글 버튼 표시 여부 (type="password" 전용)`},disabled:{control:`boolean`,description:`비활성화 여부`},readOnly:{control:`boolean`,description:`읽기 전용 여부`},length:{control:`number`,description:`최대 허용 바이트(Byte) 수`},minValue:{control:`number`,description:`정수 입력 시 최소값 (블러 시 클램핑)`},maxValue:{control:`number`,description:`정수 입력 시 최대값 (블러 시 클램핑)`},placeholder:{control:`text`,description:`플레이스홀더 텍스트`}},args:{variant:`default`,size:`md`,invalid:!1,inputType:`string`,clearable:!1,showPasswordToggle:!1,disabled:!1,readOnly:!1,placeholder:`텍스트를 입력하세요`,className:`w-64`,onChange:d(),onClear:d(),onEnterKeyDown:d()}},v={args:{defaultValue:`기본 텍스트`},play:async({canvasElement:e,args:t})=>{let n=p(e).getByRole(`textbox`);await f.clear(n),await f.type(n,`공간정보 레이어`),await l(n).toHaveValue(`공간정보 레이어`),await l(t.onChange).toHaveBeenCalled()}},y={args:{variant:`search`,placeholder:`피처 및 레이어 검색...`,clearable:!0},play:async({canvasElement:e,args:t})=>{let n=p(e),r=n.getByRole(`textbox`);await f.click(r),await f.type(r,`도로망{Enter}`),await l(t.onEnterKeyDown).toHaveBeenCalledTimes(1);let i=n.getByRole(`button`,{name:`입력 내용 지우기`});await f.click(i),await l(r).toHaveValue(``),await l(t.onClear).toHaveBeenCalledTimes(1),await f.tab()}},b={args:{type:`password`,size:`md`,showPasswordToggle:!0,clearable:!0,defaultValue:`secretP@ssw0rd`},play:async({canvasElement:e})=>{let t=p(e),n=t.getByDisplayValue(`secretP@ssw0rd`);await f.click(n),await l(n).toHaveAttribute(`type`,`password`);let r=t.getByRole(`button`,{name:`비밀번호 보기`});await f.click(r),await l(n).toHaveAttribute(`type`,`text`);let i=t.getByRole(`button`,{name:`비밀번호 숨기기`});await f.click(i),await l(n).toHaveAttribute(`type`,`password`)}},x={args:{variant:`date`,placeholder:`YYYY-MM-DD`,defaultValue:`2026-11-01`}},S={render:()=>(0,c.jsxs)(`div`,{className:`flex w-130 flex-col gap-4`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Default`}),(0,c.jsxs)(`div`,{className:`flex gap-2`,children:[(0,c.jsx)(o,{variant:`default`,defaultValue:`일반 텍스트필드`}),(0,c.jsx)(o,{variant:`default`,defaultValue:`일반 텍스트필드`,readOnly:!0}),(0,c.jsx)(o,{variant:`default`,defaultValue:`일반 텍스트필드`,disabled:!0})]})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Search`}),(0,c.jsxs)(`div`,{className:`flex gap-2`,children:[(0,c.jsx)(o,{variant:`search`,placeholder:`검색어 입력...`}),(0,c.jsx)(o,{variant:`search`,placeholder:`검색어 입력...`,readOnly:!0}),(0,c.jsx)(o,{variant:`search`,placeholder:`검색어 입력...`,disabled:!0})]})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Date`}),(0,c.jsxs)(`div`,{className:`flex gap-2`,children:[(0,c.jsx)(o,{variant:`date`,defaultValue:`2026-11-01`}),(0,c.jsx)(o,{variant:`date`,defaultValue:`2026-11-01`,readOnly:!0}),(0,c.jsx)(o,{variant:`date`,defaultValue:`2026-11-01`,disabled:!0})]})]}),(0,c.jsxs)(`div`,{className:`rounded-sm bg-neutral-100 p-2`,children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Ghost`}),(0,c.jsxs)(`div`,{className:`flex gap-2`,children:[(0,c.jsx)(o,{variant:`ghost`,defaultValue:`Ghost 텍스트필드`}),(0,c.jsx)(o,{variant:`ghost`,defaultValue:`Ghost 텍스트필드`,readOnly:!0}),(0,c.jsx)(o,{variant:`ghost`,defaultValue:`Ghost 텍스트필드`,disabled:!0})]}),(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Outline Ghost`}),(0,c.jsxs)(`div`,{className:`flex gap-2`,children:[(0,c.jsx)(o,{variant:`outline-ghost`,defaultValue:`Outline Ghost 텍스트필드`}),(0,c.jsx)(o,{variant:`outline-ghost`,defaultValue:`Outline Ghost 텍스트필드`,readOnly:!0}),(0,c.jsx)(o,{variant:`outline-ghost`,defaultValue:`Outline Ghost 텍스트필드`,disabled:!0})]})]})]})},C={render:()=>(0,c.jsxs)(`div`,{className:`flex w-64 flex-col gap-4`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Small (sm - 21px)`}),(0,c.jsx)(o,{size:`sm`,defaultValue:`Small 텍스트`,clearable:!0})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Medium (md - 27px)`}),(0,c.jsx)(o,{size:`md`,defaultValue:`Medium 텍스트`,clearable:!0})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Large (lg - 32px)`}),(0,c.jsx)(o,{size:`lg`,defaultValue:`Large 텍스트`,clearable:!0})]})]}),play:async({canvasElement:e})=>{let t=p(e).getByDisplayValue(`Small 텍스트`);await f.click(t)}},w={render:()=>(0,c.jsxs)(`div`,{className:`flex w-64 flex-col gap-4`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`정수 (10 ~ 100 클램핑)`}),(0,c.jsx)(o,{inputType:`integer`,minValue:10,maxValue:100,defaultValue:`50`,placeholder:`10에서 100 사이`})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`실수/좌표 (Double)`}),(0,c.jsx)(o,{inputType:`double`,defaultValue:`127.0276`,placeholder:`실수 또는 음수 좌표`})]})]}),play:async({canvasElement:e})=>{let[t,n]=p(e).getAllByRole(`textbox`);await f.click(t),await f.tab(),await l(t).toHaveValue(`50`),await f.clear(t),await f.type(t,`abc500`),await l(t).toHaveValue(`500`),await f.tab(),await l(t).toHaveValue(`100`),await f.clear(t),await f.type(t,`5`),await f.tab(),await l(t).toHaveValue(`10`),await f.clear(t),await f.type(t,`-`),await f.tab(),await l(t).toHaveValue(``),await f.click(t),await f.tab(),await f.clear(n),await f.type(n,`-37.50`),await f.tab(),await l(n).toHaveValue(`-37.5`)}},T={args:{length:10,placeholder:`최대 10바이트 입력`},play:async({canvasElement:e})=>{let t=p(e).getByRole(`textbox`);await f.click(t),await f.paste(`123456789012`),await l(t).toHaveValue(`1234567890`),await f.type(t,`3`),await l(t).toHaveValue(`1234567890`),await f.clear(t),await u.compositionStart(t),await u.change(t,{target:{value:`가나다라마바사`}}),await u.compositionEnd(t),await l(t.value.length).toBeLessThanOrEqual(5),await f.clear(t),await u.compositionStart(t),await u.change(t,{target:{value:`가나`}}),await u.compositionEnd(t),await l(t).toHaveValue(`가나`)}},E={render:()=>(0,c.jsxs)(`div`,{className:`flex w-64 flex-col gap-4`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`ReadOnly`}),(0,c.jsx)(o,{readOnly:!0,defaultValue:`읽기 전용 데이터`})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Disabled`}),(0,c.jsx)(o,{disabled:!0,defaultValue:`비활성화된 인풋`})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Disabled Date & Prevented Enter`}),(0,c.jsx)(o,{variant:`date`,disabled:!0,defaultValue:`2026-11-01`}),(0,c.jsx)(o,{className:`mt-2 w-64`,placeholder:`Enter 기본 동작 차단`,onKeyDown:e=>{e.key===`Enter`&&e.preventDefault()}})]})]}),play:async({canvasElement:e})=>{let t=p(e),n=t.getByDisplayValue(`읽기 전용 데이터`);await f.click(n);let r=t.getByPlaceholderText(`Enter 기본 동작 차단`);await f.type(r,`테스트{Enter}`)}},D={render:function(e){let[t,n]=(0,s.useState)(`레이어 명칭`);return(0,c.jsxs)(`div`,{className:`flex w-64 flex-col items-center gap-3`,children:[(0,c.jsxs)(`div`,{className:`w-full rounded-sm border border-secondary-border bg-surface-muted px-3 py-1.5 text-xs`,children:[(0,c.jsx)(`strong`,{children:`입력값:`}),` `,t||`(빈 값)`]}),(0,c.jsx)(o,{...e,value:t,clearable:!0,onChange:t=>{n(t.target.value),e.onChange?.(t)},onClear:()=>{n(``),e.onClear?.()}})]})},play:async({canvasElement:e,args:t})=>{let n=p(e),r=n.getByRole(`textbox`);await f.click(r);let i=n.getByRole(`button`,{name:`입력 내용 지우기`});await f.click(i),await l(n.getByText(`(빈 값)`)).toBeInTheDocument(),await l(t.onClear).toHaveBeenCalledTimes(1)}},O={render:function(e){let[t,n]=(0,s.useState)(``),r=t.trim().length<2;return(0,c.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`label`,{htmlFor:`invalid-live-input`,className:`mb-1 block text-2xs font-semibold text-muted-foreground`,children:`실시간 검증 (2글자 이상 입력)`}),(0,c.jsx)(o,{...e,id:`invalid-live-input`,className:`w-full`,value:t,invalid:r,clearable:!0,placeholder:`레이어 이름을 2글자 이상 입력하세요`,"aria-describedby":r?`invalid-live-error`:void 0,onChange:t=>{n(t.target.value),e.onChange?.(t)},onClear:()=>{n(``),e.onClear?.()}}),r&&(0,c.jsx)(`p`,{id:`invalid-live-error`,className:`mt-1 text-2xs text-destructive`,children:g})]}),(0,c.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,c.jsx)(`span`,{className:`block text-2xs font-semibold text-muted-foreground`,children:`Variant 조합 (Search / Date / Ghost / Outline Ghost)`}),(0,c.jsx)(o,{variant:`search`,invalid:!0,defaultValue:`잘못된 검색식`,className:`w-full`}),(0,c.jsx)(o,{variant:`date`,invalid:!0,defaultValue:`2026-99-99`,className:`w-full`}),(0,c.jsxs)(`div`,{className:`flex flex-col gap-2 rounded-sm bg-surface-muted p-2`,children:[(0,c.jsx)(o,{variant:`ghost`,invalid:!0,defaultValue:`Ghost 오류 상태`,className:`w-full`}),(0,c.jsx)(o,{variant:`outline-ghost`,invalid:!0,defaultValue:`Outline Ghost 오류 상태`,className:`w-full`})]})]}),(0,c.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,c.jsx)(`span`,{className:`block text-2xs font-semibold text-muted-foreground`,children:`ReadOnly / Disabled 조합`}),(0,c.jsx)(o,{invalid:!0,readOnly:!0,defaultValue:`읽기 전용 오류 값`,className:`w-full`}),(0,c.jsx)(o,{invalid:!0,disabled:!0,defaultValue:`비활성 오류 값`,className:`w-full`})]})]})},play:async({canvasElement:e})=>{let t=p(e),n=t.getByLabelText(`실시간 검증 (2글자 이상 입력)`);await l(n).toHaveAttribute(m,`true`),await l(n).toHaveAttribute(h,`true`),await l(t.getByText(g)).toBeInTheDocument(),await f.click(n),await f.type(n,`도로망`),await l(n).not.toHaveAttribute(m),await l(n).not.toHaveAttribute(h),await l(t.queryByText(g)).not.toBeInTheDocument();let r=t.getByRole(`button`,{name:`입력 내용 지우기`});await f.click(r),await l(n).toHaveAttribute(m,`true`),await l(n).toHaveAttribute(h,`true`);let i=t.getByDisplayValue(`잘못된 검색식`),a=t.getByDisplayValue(`2026-99-99`),o=t.getByDisplayValue(`읽기 전용 오류 값`);await l(i).toHaveAttribute(m,`true`),await l(a).toHaveAttribute(h,`true`),await l(o).toHaveAttribute(m,`true`)}},k=[`Default`,`Search`,`Password`,`DateVariant`,`Variants`,`Sizes`,`NumberTypes`,`ByteLimit`,`States`,`Controlled`,`Invalid`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '기본 텍스트',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole<HTMLInputElement>('textbox');

    await userEvent.clear(input);
    await userEvent.type(input, '공간정보 레이어');
    await expect(input).toHaveValue('공간정보 레이어');
    await expect(args.onChange).toHaveBeenCalled();
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'search',
    placeholder: '피처 및 레이어 검색...',
    clearable: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole<HTMLInputElement>('textbox');

    await userEvent.click(input);
    await userEvent.type(input, '도로망{Enter}');
    await expect(args.onEnterKeyDown).toHaveBeenCalledTimes(1);

    const clearBtn = canvas.getByRole('button', { name: '입력 내용 지우기' });
    await userEvent.click(clearBtn);
    await expect(input).toHaveValue('');
    await expect(args.onClear).toHaveBeenCalledTimes(1);

    await userEvent.tab();
  },
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    type: 'password',
    size: 'md',
    showPasswordToggle: true,
    clearable: true,
    defaultValue: 'secretP@ssw0rd',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByDisplayValue<HTMLInputElement>('secretP@ssw0rd');

    await userEvent.click(input);
    await expect(input).toHaveAttribute('type', 'password');

    const showBtn = canvas.getByRole('button', { name: '비밀번호 보기' });
    await userEvent.click(showBtn);
    await expect(input).toHaveAttribute('type', 'text');

    const hideBtn = canvas.getByRole('button', { name: '비밀번호 숨기기' });
    await userEvent.click(hideBtn);
    await expect(input).toHaveAttribute('type', 'password');
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'date',
    placeholder: 'YYYY-MM-DD',
    defaultValue: '2026-11-01',
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-130 flex-col gap-4">
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Default
        </span>
        <div className="flex gap-2">
          <TextField variant="default" defaultValue="일반 텍스트필드" />
          <TextField
            variant="default"
            defaultValue="일반 텍스트필드"
            readOnly
          />
          <TextField
            variant="default"
            defaultValue="일반 텍스트필드"
            disabled
          />
        </div>
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Search
        </span>
        <div className="flex gap-2">
          <TextField variant="search" placeholder="검색어 입력..." />
          <TextField variant="search" placeholder="검색어 입력..." readOnly />
          <TextField variant="search" placeholder="검색어 입력..." disabled />
        </div>
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Date
        </span>
        <div className="flex gap-2">
          <TextField variant="date" defaultValue="2026-11-01" />
          <TextField variant="date" defaultValue="2026-11-01" readOnly />
          <TextField variant="date" defaultValue="2026-11-01" disabled />
        </div>
      </div>
      <div className="rounded-sm bg-neutral-100 p-2">
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Ghost
        </span>
        <div className="flex gap-2">
          <TextField variant="ghost" defaultValue="Ghost 텍스트필드" />
          <TextField variant="ghost" defaultValue="Ghost 텍스트필드" readOnly />
          <TextField variant="ghost" defaultValue="Ghost 텍스트필드" disabled />
        </div>

        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Outline Ghost
        </span>
        <div className="flex gap-2">
          <TextField
            variant="outline-ghost"
            defaultValue="Outline Ghost 텍스트필드"
          />
          <TextField
            variant="outline-ghost"
            defaultValue="Outline Ghost 텍스트필드"
            readOnly
          />
          <TextField
            variant="outline-ghost"
            defaultValue="Outline Ghost 텍스트필드"
            disabled
          />
        </div>
      </div>
    </div>
  ),
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Small (sm - 21px)
        </span>
        <TextField size="sm" defaultValue="Small 텍스트" clearable />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Medium (md - 27px)
        </span>
        <TextField size="md" defaultValue="Medium 텍스트" clearable />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Large (lg - 32px)
        </span>
        <TextField size="lg" defaultValue="Large 텍스트" clearable />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const smInput = canvas.getByDisplayValue('Small 텍스트');
    await userEvent.click(smInput);
  },
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          정수 (10 ~ 100 클램핑)
        </span>
        <TextField
          inputType="integer"
          minValue={10}
          maxValue={100}
          defaultValue="50"
          placeholder="10에서 100 사이"
        />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          실수/좌표 (Double)
        </span>
        <TextField
          inputType="double"
          defaultValue="127.0276"
          placeholder="실수 또는 음수 좌표"
        />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [intInput, doubleInput] =
      canvas.getAllByRole<HTMLInputElement>('textbox');

    // 1. 이미 유효한 범위 내 값('50') 상태에서 변경 없이 blur -> null 반환 분기
    await userEvent.click(intInput);
    await userEvent.tab();
    await expect(intInput).toHaveValue('50');

    // 2. integer: 최대값 클램핑(500 -> 100) 및 최소값 클램핑(5 -> 10)
    await userEvent.clear(intInput);
    await userEvent.type(intInput, 'abc500');
    await expect(intInput).toHaveValue('500');
    await userEvent.tab();
    await expect(intInput).toHaveValue('100');

    await userEvent.clear(intInput);
    await userEvent.type(intInput, '5');
    await userEvent.tab();
    await expect(intInput).toHaveValue('10');

    // 3. integer: 미완성 '-' 입력 후 blur -> '' 초기화, 이후 빈 값 상태에서 재blur -> null 반환
    await userEvent.clear(intInput);
    await userEvent.type(intInput, '-');
    await userEvent.tab();
    await expect(intInput).toHaveValue('');
    await userEvent.click(intInput);
    await userEvent.tab();

    // 4. double: 음수 소수점 입력 및 blur 정규화
    await userEvent.clear(doubleInput);
    await userEvent.type(doubleInput, '-37.50');
    await userEvent.tab();
    await expect(doubleInput).toHaveValue('-37.5');
  },
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    length: 10,
    placeholder: '최대 10바이트 입력',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole<HTMLInputElement>('textbox');

    // 1. 한 번에 초과 문자열 붙여넣기 -> e.target.value = inputValue (Line 360) 커버
    await userEvent.click(input);
    await userEvent.paste('123456789012');
    await expect(input).toHaveValue('1234567890');

    // 2. 추가 1글자 타이핑 -> inputValue === currentValue 조기 반환 커버
    await userEvent.type(input, '3');
    await expect(input).toHaveValue('1234567890');

    // 3. IME 조합 완료 시 바이트 초과 절삭 및 한도 이내 통과 분기
    await userEvent.clear(input);
    await fireEvent.compositionStart(input);
    await fireEvent.change(input, { target: { value: '가나다라마바사' } });
    await fireEvent.compositionEnd(input);
    await expect(input.value.length).toBeLessThanOrEqual(5);

    await userEvent.clear(input);
    await fireEvent.compositionStart(input);
    await fireEvent.change(input, { target: { value: '가나' } });
    await fireEvent.compositionEnd(input);
    await expect(input).toHaveValue('가나');
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          ReadOnly
        </span>
        <TextField readOnly defaultValue="읽기 전용 데이터" />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Disabled
        </span>
        <TextField disabled defaultValue="비활성화된 인풋" />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Disabled Date & Prevented Enter
        </span>
        <TextField variant="date" disabled defaultValue="2026-11-01" />
        <TextField
          className="mt-2 w-64"
          placeholder="Enter 기본 동작 차단"
          onKeyDown={e => {
            if (e.key === 'Enter') {
              e.preventDefault();
            }
          }}
        />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const readOnlyInput = canvas.getByDisplayValue('읽기 전용 데이터');
    await userEvent.click(readOnlyInput);

    const preventedInput = canvas.getByPlaceholderText('Enter 기본 동작 차단');
    await userEvent.type(preventedInput, '테스트{Enter}');
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [text, setText] = useState('레이어 명칭');

    return (
      <div className="flex w-64 flex-col items-center gap-3">
        <div className="w-full rounded-sm border border-secondary-border bg-surface-muted px-3 py-1.5 text-xs">
          <strong>입력값:</strong> {text || '(빈 값)'}
        </div>
        <TextField
          {...args}
          value={text}
          clearable
          onChange={e => {
            setText(e.target.value);
            args.onChange?.(e);
          }}
          onClear={() => {
            setText('');
            args.onClear?.();
          }}
        />
      </div>
    );
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole<HTMLInputElement>('textbox');

    await userEvent.click(input);
    const clearBtn = canvas.getByRole('button', { name: '입력 내용 지우기' });
    await userEvent.click(clearBtn);

    await expect(canvas.getByText('(빈 값)')).toBeInTheDocument();
    await expect(args.onClear).toHaveBeenCalledTimes(1);
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [layerName, setLayerName] = useState('');
    const isLayerNameInvalid = layerName.trim().length < 2;

    return (
      <div className="flex w-80 flex-col gap-4">
        <div>
          <label
            htmlFor="invalid-live-input"
            className="mb-1 block text-2xs font-semibold text-muted-foreground"
          >
            실시간 검증 (2글자 이상 입력)
          </label>
          <TextField
            {...args}
            id="invalid-live-input"
            className="w-full"
            value={layerName}
            invalid={isLayerNameInvalid}
            clearable
            placeholder="레이어 이름을 2글자 이상 입력하세요"
            aria-describedby={
              isLayerNameInvalid ? 'invalid-live-error' : undefined
            }
            onChange={e => {
              setLayerName(e.target.value);
              args.onChange?.(e);
            }}
            onClear={() => {
              setLayerName('');
              args.onClear?.();
            }}
          />
          {isLayerNameInvalid && (
            <p
              id="invalid-live-error"
              className="mt-1 text-2xs text-destructive"
            >
              {LAYER_NAME_ERROR_MESSAGE}
            </p>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <span className="block text-2xs font-semibold text-muted-foreground">
            Variant 조합 (Search / Date / Ghost / Outline Ghost)
          </span>
          <TextField
            variant="search"
            invalid
            defaultValue="잘못된 검색식"
            className="w-full"
          />
          <TextField
            variant="date"
            invalid
            defaultValue="2026-99-99"
            className="w-full"
          />
          <div className="flex flex-col gap-2 rounded-sm bg-surface-muted p-2">
            <TextField
              variant="ghost"
              invalid
              defaultValue="Ghost 오류 상태"
              className="w-full"
            />
            <TextField
              variant="outline-ghost"
              invalid
              defaultValue="Outline Ghost 오류 상태"
              className="w-full"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <span className="block text-2xs font-semibold text-muted-foreground">
            ReadOnly / Disabled 조합
          </span>
          <TextField
            invalid
            readOnly
            defaultValue="읽기 전용 오류 값"
            className="w-full"
          />
          <TextField
            invalid
            disabled
            defaultValue="비활성 오류 값"
            className="w-full"
          />
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const liveInput =
      canvas.getByLabelText<HTMLInputElement>('실시간 검증 (2글자 이상 입력)');

    // 1. 초기 빈 값 -> invalid 상태 및 에러 메시지 노출
    await expect(liveInput).toHaveAttribute(ATTR_ARIA_INVALID, 'true');
    await expect(liveInput).toHaveAttribute(ATTR_DATA_INVALID, 'true');
    await expect(
      canvas.getByText(LAYER_NAME_ERROR_MESSAGE),
    ).toBeInTheDocument();

    // 2. 유효한 값(2글자 이상) 입력 -> invalid 해제
    await userEvent.click(liveInput);
    await userEvent.type(liveInput, '도로망');
    await expect(liveInput).not.toHaveAttribute(ATTR_ARIA_INVALID);
    await expect(liveInput).not.toHaveAttribute(ATTR_DATA_INVALID);
    await expect(
      canvas.queryByText(LAYER_NAME_ERROR_MESSAGE),
    ).not.toBeInTheDocument();

    // 3. 초기화 버튼 클릭 -> 다시 invalid 상태 복귀
    const clearBtn = canvas.getByRole('button', { name: '입력 내용 지우기' });
    await userEvent.click(clearBtn);
    await expect(liveInput).toHaveAttribute(ATTR_ARIA_INVALID, 'true');
    await expect(liveInput).toHaveAttribute(ATTR_DATA_INVALID, 'true');

    // 4. Variant 및 ReadOnly 조합 속성 확인
    const searchInput = canvas.getByDisplayValue('잘못된 검색식');
    const dateInput = canvas.getByDisplayValue('2026-99-99');
    const readOnlyInput = canvas.getByDisplayValue('읽기 전용 오류 값');
    await expect(searchInput).toHaveAttribute(ATTR_ARIA_INVALID, 'true');
    await expect(dateInput).toHaveAttribute(ATTR_DATA_INVALID, 'true');
    await expect(readOnlyInput).toHaveAttribute(ATTR_ARIA_INVALID, 'true');
  },
}`,...O.parameters?.docs?.source}}}})))()}A();export{T as ByteLimit,D as Controlled,x as DateVariant,v as Default,O as Invalid,w as NumberTypes,b as Password,y as Search,C as Sizes,E as States,S as Variants,k as __namedExportsOrder,_ as default};