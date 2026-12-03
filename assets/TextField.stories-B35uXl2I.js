import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-D2konXSb.js";import{g as r,n as i}from"./iframe-DDiSzWj6.js";import{n as a,t as o}from"./TextField-DXTvFDUt.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),s=r(),a(),c=i(),t(),{expect:l,fireEvent:u,fn:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/TextField`,component:o,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{variant:{control:`inline-radio`,options:[`default`,`search`,`date`,`ghost`],description:`인풋 스타일 변형`},size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:`인풋 높이 및 폰트 크기`},inputType:{control:`inline-radio`,options:[`string`,`integer`,`double`],description:`입력 데이터 타입 제한`},clearable:{control:`boolean`,description:`내용 지우기(X) 버튼 표시 여부`},showPasswordToggle:{control:`boolean`,description:`비밀번호 보이기/숨기기 토글 버튼 표시 여부 (type="password" 전용)`},disabled:{control:`boolean`,description:`비활성화 여부`},readOnly:{control:`boolean`,description:`읽기 전용 여부`},length:{control:`number`,description:`최대 허용 바이트(Byte) 수`},minValue:{control:`number`,description:`정수 입력 시 최소값 (블러 시 클램핑)`},maxValue:{control:`number`,description:`정수 입력 시 최대값 (블러 시 클램핑)`},placeholder:{control:`text`,description:`플레이스홀더 텍스트`}},args:{variant:`default`,size:`md`,inputType:`string`,clearable:!1,showPasswordToggle:!1,disabled:!1,readOnly:!1,placeholder:`텍스트를 입력하세요`,className:`w-64`,onChange:d(),onClear:d(),onEnterKeyDown:d()}},h={args:{defaultValue:`기본 텍스트`},play:async({canvasElement:e,args:t})=>{let n=p(e).getByRole(`textbox`);await f.clear(n),await f.type(n,`공간정보 레이어`),await l(n).toHaveValue(`공간정보 레이어`),await l(t.onChange).toHaveBeenCalled()}},g={args:{variant:`search`,placeholder:`피처 및 레이어 검색...`,clearable:!0},play:async({canvasElement:e,args:t})=>{let n=p(e),r=n.getByRole(`textbox`);await f.click(r),await f.type(r,`도로망{Enter}`),await l(t.onEnterKeyDown).toHaveBeenCalledTimes(1);let i=n.getByRole(`button`,{name:`입력 내용 지우기`});await f.click(i),await l(r).toHaveValue(``),await l(t.onClear).toHaveBeenCalledTimes(1),await f.tab()}},_={args:{type:`password`,size:`md`,showPasswordToggle:!0,clearable:!0,defaultValue:`secretP@ssw0rd`},play:async({canvasElement:e})=>{let t=p(e),n=t.getByDisplayValue(`secretP@ssw0rd`);await f.click(n),await l(n).toHaveAttribute(`type`,`password`);let r=t.getByRole(`button`,{name:`비밀번호 보기`});await f.click(r),await l(n).toHaveAttribute(`type`,`text`);let i=t.getByRole(`button`,{name:`비밀번호 숨기기`});await f.click(i),await l(n).toHaveAttribute(`type`,`password`)}},v={args:{variant:`date`,placeholder:`YYYY-MM-DD`,defaultValue:`2026-11-01`}},y={render:()=>(0,c.jsxs)(`div`,{className:`flex w-64 flex-col gap-4`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Default`}),(0,c.jsx)(o,{variant:`default`,defaultValue:`일반 텍스트필드`})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Search`}),(0,c.jsx)(o,{variant:`search`,placeholder:`검색어 입력...`})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Date`}),(0,c.jsx)(o,{variant:`date`,defaultValue:`2026-11-01`})]}),(0,c.jsxs)(`div`,{className:`rounded-sm bg-neutral-100 p-2`,children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Ghost`}),(0,c.jsx)(o,{variant:`ghost`,defaultValue:`Ghost 텍스트필드`})]})]})},b={render:()=>(0,c.jsxs)(`div`,{className:`flex w-64 flex-col gap-4`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Small (sm - 21px)`}),(0,c.jsx)(o,{size:`sm`,defaultValue:`Small 텍스트`,clearable:!0})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Medium (md - 27px)`}),(0,c.jsx)(o,{size:`md`,defaultValue:`Medium 텍스트`,clearable:!0})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Large (lg - 32px)`}),(0,c.jsx)(o,{size:`lg`,defaultValue:`Large 텍스트`,clearable:!0})]})]}),play:async({canvasElement:e})=>{let t=p(e).getByDisplayValue(`Small 텍스트`);await f.click(t)}},x={render:()=>(0,c.jsxs)(`div`,{className:`flex w-64 flex-col gap-4`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`정수 (10 ~ 100 클램핑)`}),(0,c.jsx)(o,{inputType:`integer`,minValue:10,maxValue:100,defaultValue:`50`,placeholder:`10에서 100 사이`})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`실수/좌표 (Double)`}),(0,c.jsx)(o,{inputType:`double`,defaultValue:`127.0276`,placeholder:`실수 또는 음수 좌표`})]})]}),play:async({canvasElement:e})=>{let[t,n]=p(e).getAllByRole(`textbox`);await f.click(t),await f.tab(),await l(t).toHaveValue(`50`),await f.clear(t),await f.type(t,`abc500`),await l(t).toHaveValue(`500`),await f.tab(),await l(t).toHaveValue(`100`),await f.clear(t),await f.type(t,`5`),await f.tab(),await l(t).toHaveValue(`10`),await f.clear(t),await f.type(t,`-`),await f.tab(),await l(t).toHaveValue(``),await f.click(t),await f.tab(),await f.clear(n),await f.type(n,`-37.50`),await f.tab(),await l(n).toHaveValue(`-37.5`)}},S={args:{length:10,placeholder:`최대 10바이트 입력`},play:async({canvasElement:e})=>{let t=p(e).getByRole(`textbox`);await f.click(t),await f.paste(`123456789012`),await l(t).toHaveValue(`1234567890`),await f.type(t,`3`),await l(t).toHaveValue(`1234567890`),await f.clear(t),await u.compositionStart(t),await u.change(t,{target:{value:`가나다라마바사`}}),await u.compositionEnd(t),await l(t.value.length).toBeLessThanOrEqual(5),await f.clear(t),await u.compositionStart(t),await u.change(t,{target:{value:`가나`}}),await u.compositionEnd(t),await l(t).toHaveValue(`가나`)}},C={render:()=>(0,c.jsxs)(`div`,{className:`flex w-64 flex-col gap-4`,children:[(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`ReadOnly`}),(0,c.jsx)(o,{readOnly:!0,defaultValue:`읽기 전용 데이터`})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Disabled`}),(0,c.jsx)(o,{disabled:!0,defaultValue:`비활성화된 인풋`})]}),(0,c.jsxs)(`div`,{children:[(0,c.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Disabled Date & Prevented Enter`}),(0,c.jsx)(o,{variant:`date`,disabled:!0,defaultValue:`2026-11-01`}),(0,c.jsx)(o,{className:`mt-2 w-64`,placeholder:`Enter 기본 동작 차단`,onKeyDown:e=>{e.key===`Enter`&&e.preventDefault()}})]})]}),play:async({canvasElement:e})=>{let t=p(e),n=t.getByDisplayValue(`읽기 전용 데이터`);await f.click(n);let r=t.getByPlaceholderText(`Enter 기본 동작 차단`);await f.type(r,`테스트{Enter}`)}},w={render:function(e){let[t,n]=(0,s.useState)(`레이어 명칭`);return(0,c.jsxs)(`div`,{className:`flex w-64 flex-col items-center gap-3`,children:[(0,c.jsxs)(`div`,{className:`w-full rounded-sm border border-secondary-border bg-surface-muted px-3 py-1.5 text-xs`,children:[(0,c.jsx)(`strong`,{children:`입력값:`}),` `,t||`(빈 값)`]}),(0,c.jsx)(o,{...e,value:t,clearable:!0,onChange:t=>{n(t.target.value),e.onChange?.(t)},onClear:()=>{n(``),e.onClear?.()}})]})},play:async({canvasElement:e,args:t})=>{let n=p(e),r=n.getByRole(`textbox`);await f.click(r);let i=n.getByRole(`button`,{name:`입력 내용 지우기`});await f.click(i),await l(n.getByText(`(빈 값)`)).toBeInTheDocument(),await l(t.onClear).toHaveBeenCalledTimes(1)}},T=[`Default`,`Search`,`Password`,`DateVariant`,`Variants`,`Sizes`,`NumberTypes`,`ByteLimit`,`States`,`Controlled`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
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
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    variant: 'date',
    placeholder: 'YYYY-MM-DD',
    defaultValue: '2026-11-01',
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-64 flex-col gap-4">
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Default
        </span>
        <TextField variant="default" defaultValue="일반 텍스트필드" />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Search
        </span>
        <TextField variant="search" placeholder="검색어 입력..." />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Date
        </span>
        <TextField variant="date" defaultValue="2026-11-01" />
      </div>
      <div className="rounded-sm bg-neutral-100 p-2">
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Ghost
        </span>
        <TextField variant="ghost" defaultValue="Ghost 텍스트필드" />
      </div>
    </div>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}}})))()}E();export{S as ByteLimit,w as Controlled,v as DateVariant,h as Default,x as NumberTypes,_ as Password,g as Search,b as Sizes,C as States,y as Variants,T as __namedExportsOrder,m as default};