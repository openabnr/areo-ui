import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-BmnYyKw6.js";import{l as a,r as o,t as s}from"./utils-CXswP1E2.js";import{n as c,t as l}from"./dist-DxSsHBlF.js";function u(e,t){if(t<=0)return``;let n=``,r=0;for(let i of e){let e=o(i);if(r+e>t)break;r+=e,n+=i}return n}function d(e,t){Object.getOwnPropertyDescriptor(globalThis.HTMLTextAreaElement.prototype,`value`)?.set?.call(e,t),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function f({size:e=`md`,variant:t=`default`,value:n,defaultValue:r,className:i,length:a,onChange:c,onCompositionStart:l,onCompositionEnd:f,...g}){let _=n!==void 0,[v,y]=(0,p.useState)(r??``),b=(0,p.useRef)(!1),x=_?n:v,S=a!==void 0&&a>0;return(0,m.jsx)(`textarea`,{className:s(h({variant:t,size:e}),i),value:x,onChange:e=>{let t=b.current||e.nativeEvent instanceof InputEvent&&e.nativeEvent.isComposing,n=e.target.value;if(!t&&S&&o(n)>a){if(n=u(n,a),n===String(x))return;e.target.value=n}_||y(n),c?.(e)},onCompositionStart:e=>{b.current=!0,l?.(e)},onCompositionEnd:e=>{if(b.current=!1,f?.(e),S&&o(e.currentTarget.value)>a){let t=u(e.currentTarget.value,a);d(e.currentTarget,t)}},spellCheck:!1,autoComplete:`off`,...g})}var p,m,h;function g(){return(g=e((()=>{p=r(),c(),a(),m=i(),h=l([`font-sans`,`box-border w-full resize-none overflow-y-auto rounded-tl-none rounded-tr-none rounded-br-none rounded-bl-none border-t border-r border-b border-l text-xs font-normal shadow-none outline-none motion-safe:transition-colors`,`border-secondary-border bg-white pt-1 pr-1.75 pb-1 pl-1.75 text-secondary-foreground`,`placeholder:text-text-disabled`,`not-disabled:not-read-only:hover:border-secondary-border-hover not-disabled:not-read-only:focus:border-primary not-disabled:not-read-only:active:border-primary`,`read-only:not-disabled:cursor-default read-only:not-disabled:border-secondary-border read-only:not-disabled:text-muted-foreground read-only:not-disabled:focus:border-secondary-border-active`,`disabled:cursor-not-allowed disabled:border-border-disabled disabled:bg-surface-muted/50 disabled:text-text-disabled`],{variants:{variant:{default:``,ghost:[`border-transparent bg-transparent shadow-none`,`not-disabled:not-read-only:hover:border-transparent not-disabled:not-read-only:focus:border-transparent not-disabled:not-read-only:active:border-transparent`,`read-only:not-disabled:border-transparent read-only:not-disabled:focus:border-transparent`,`disabled:border-transparent disabled:bg-transparent`]},size:{sm:`min-h-5.25 pt-0.5 pb-0.5 leading-3.75`,md:`min-h-6.75 pt-1 pb-1 leading-4.25`,lg:`min-h-8 pt-1.5 pb-1.5 leading-4.5`}},defaultVariants:{variant:`default`,size:`md`}})})))()}var _,v,y,b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{n(),_=r(),g(),v=i(),t(),{expect:y,fireEvent:b,fn:x,userEvent:S,within:C}=__STORYBOOK_MODULE_TEST__,w={title:`Components/TextArea`,component:f,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{variant:{control:`inline-radio`,options:[`default`,`ghost`],description:`테두리 및 배경 테마 스타일`},size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:`높이 및 텍스트 행간 크기`},disabled:{control:`boolean`,description:`비활성화 여부`},readOnly:{control:`boolean`,description:`읽기 전용 여부`},length:{control:`number`,description:`최대 허용 바이트(Byte) 수`},placeholder:{control:`text`,description:`플레이스홀더 텍스트`},rows:{control:`number`,description:`기본 노출 행 수`}},args:{variant:`default`,size:`md`,disabled:!1,readOnly:!1,placeholder:`내용을 입력해주세요.`,rows:4,className:`w-80`,onChange:x()}},T={args:{defaultValue:`기본 텍스트 내용입니다.`},play:async({canvasElement:e,args:t})=>{let n=C(e).getByRole(`textbox`);await S.clear(n),await S.type(n,`EPSG:5179 좌표계 설명`),await y(n).toHaveValue(`EPSG:5179 좌표계 설명`),await y(t.onChange).toHaveBeenCalled(),await b.change(n,{target:{value:`변경된 텍스트`}}),(Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,`value`)?.set)?.call(n,`조합 중 텍스트`),n.dispatchEvent(new InputEvent(`input`,{bubbles:!0,isComposing:!0}))}},E={render:()=>(0,v.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Small (sm)`}),(0,v.jsx)(f,{size:`sm`,rows:3,placeholder:`Small 크기 텍스트영역`})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Medium (md - 기본값)`}),(0,v.jsx)(f,{size:`md`,rows:3,placeholder:`Medium 크기 텍스트영역`})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Large (lg)`}),(0,v.jsx)(f,{size:`lg`,rows:3,placeholder:`Large 크기 텍스트영역`})]})]})},D={render:()=>(0,v.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Default (테두리 및 흰색 배경)`}),(0,v.jsx)(f,{variant:`default`,rows:3,defaultValue:`테두리가 있는 기본 형태입니다.`})]}),(0,v.jsxs)(`div`,{className:`rounded-sm bg-neutral-100 p-2`,children:[(0,v.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Ghost (배경/테두리 투명)`}),(0,v.jsx)(f,{variant:`ghost`,rows:3,defaultValue:`투명한 배경과 테두리를 가진 Ghost 형태입니다.`})]})]})},O={render:()=>(0,v.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`ReadOnly (읽기 전용)`}),(0,v.jsx)(f,{readOnly:!0,rows:3,defaultValue:`이 텍스트는 수정할 수 없는 읽기 전용 상태입니다.`})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Disabled (비활성화)`}),(0,v.jsx)(f,{disabled:!0,rows:3,defaultValue:`비활성화되어 입력할 수 없습니다.`})]}),(0,v.jsxs)(`div`,{children:[(0,v.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Length 0 (바이트 제한 비활성 분기)`}),(0,v.jsx)(f,{length:0,rows:2,placeholder:`length=0 테스트`})]})]})},k={render:function(){let[e,t]=(0,_.useState)(``);return(0,v.jsxs)(`div`,{className:`flex w-80 flex-col gap-1.5`,children:[(0,v.jsx)(f,{length:20,rows:3,value:e,onChange:e=>t(e.target.value),placeholder:`최대 20바이트까지만 입력 가능합니다.`}),(0,v.jsx)(`div`,{className:`flex justify-end text-2xs text-neutral-500`,children:(0,v.jsxs)(`span`,{children:[`최대 제한: `,20,` Bytes (한글 약 6~10자)`]})})]})},play:async({canvasElement:e})=>{let t=C(e).getByRole(`textbox`);t.focus(),await S.paste(`12345678901234567890123`),await y(t).toHaveValue(`12345678901234567890`),await S.type(t,`9`),await y(t).toHaveValue(`12345678901234567890`),await S.clear(t),await b.compositionStart(t),await b.change(t,{target:{value:`가나다라마바사아자차카타파하`}}),await b.compositionEnd(t),await y(t.value.length).toBeLessThanOrEqual(10),await S.clear(t),await b.compositionStart(t),await b.change(t,{target:{value:`가나`}}),await b.compositionEnd(t),await y(t).toHaveValue(`가나`)}},A={render:function(e){let[t,n]=(0,_.useState)(`공간 쿼리 메모 작성`);return(0,v.jsxs)(`div`,{className:`flex w-80 flex-col items-center gap-3`,children:[(0,v.jsxs)(`div`,{className:`w-full rounded-sm border border-secondary-border bg-surface-muted px-3 py-1.5 text-xs`,children:[(0,v.jsx)(`strong`,{children:`현재 글자 수:`}),` `,t.length,`자`]}),(0,v.jsx)(f,{...e,value:t,onChange:t=>{n(t.target.value),e.onChange?.(t)}})]})},play:async({canvasElement:e,args:t})=>{let n=C(e),r=n.getByRole(`textbox`);await S.clear(r),await S.type(r,`PostGIS`),await y(n.getByText(/7자/)).toBeInTheDocument(),await y(t.onChange).toHaveBeenCalled()}},j=[`Default`,`Sizes`,`Variants`,`States`,`ByteLimit`,`Controlled`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: '기본 텍스트 내용입니다.',
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole<HTMLTextAreaElement>('textbox');

    await userEvent.clear(textarea);
    await userEvent.type(textarea, 'EPSG:5179 좌표계 설명');

    await expect(textarea).toHaveValue('EPSG:5179 좌표계 설명');
    await expect(args.onChange).toHaveBeenCalled();

    // 비-InputEvent change 및 네이티브 InputEvent(isComposing: true) 분기 커버
    await fireEvent.change(textarea, { target: { value: '변경된 텍스트' } });
    const nativeSetter = Object.getOwnPropertyDescriptor(
      HTMLTextAreaElement.prototype,
      'value',
    )?.set;
    nativeSetter?.call(textarea, '조합 중 텍스트');
    textarea.dispatchEvent(
      new InputEvent('input', { bubbles: true, isComposing: true }),
    );
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Small (sm)
        </span>
        <TextArea size="sm" rows={3} placeholder="Small 크기 텍스트영역" />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Medium (md - 기본값)
        </span>
        <TextArea size="md" rows={3} placeholder="Medium 크기 텍스트영역" />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Large (lg)
        </span>
        <TextArea size="lg" rows={3} placeholder="Large 크기 텍스트영역" />
      </div>
    </div>
  ),
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Default (테두리 및 흰색 배경)
        </span>
        <TextArea
          variant="default"
          rows={3}
          defaultValue="테두리가 있는 기본 형태입니다."
        />
      </div>
      <div className="rounded-sm bg-neutral-100 p-2">
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Ghost (배경/테두리 투명)
        </span>
        <TextArea
          variant="ghost"
          rows={3}
          defaultValue="투명한 배경과 테두리를 가진 Ghost 형태입니다."
        />
      </div>
    </div>
  ),
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-80 flex-col gap-4">
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          ReadOnly (읽기 전용)
        </span>
        <TextArea
          readOnly
          rows={3}
          defaultValue="이 텍스트는 수정할 수 없는 읽기 전용 상태입니다."
        />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Disabled (비활성화)
        </span>
        <TextArea
          disabled
          rows={3}
          defaultValue="비활성화되어 입력할 수 없습니다."
        />
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Length 0 (바이트 제한 비활성 분기)
        </span>
        <TextArea length={0} rows={2} placeholder="length=0 테스트" />
      </div>
    </div>
  ),
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const maxBytes = 20;
    const [text, setText] = useState('');

    return (
      <div className="flex w-80 flex-col gap-1.5">
        <TextArea
          length={maxBytes}
          rows={3}
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder={\`최대 \${maxBytes}바이트까지만 입력 가능합니다.\`}
        />
        <div className="flex justify-end text-2xs text-neutral-500">
          <span>최대 제한: {maxBytes} Bytes (한글 약 6~10자)</span>
        </div>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole<HTMLTextAreaElement>('textbox');

    // 1. 빈 상태에 20바이트 초과 문자열 붙여넣기 -> e.target.value = nextValue (Line 109) 커버
    textarea.focus();
    await userEvent.paste('12345678901234567890123');
    await expect(textarea).toHaveValue('12345678901234567890');

    // 2. 이미 20바이트가 찬 상태에서 추가 입력 -> nextValue === String(currentValue) 조기 return 커버
    await userEvent.type(textarea, '9');
    await expect(textarea).toHaveValue('12345678901234567890');

    // 3. IME 조합 중(compositionStart) 20바이트 초과 후 compositionEnd -> emitNativeTextAreaValue 실행
    await userEvent.clear(textarea);
    await fireEvent.compositionStart(textarea);
    await fireEvent.change(textarea, {
      target: { value: '가나다라마바사아자차카타파하' },
    });
    await fireEvent.compositionEnd(textarea);
    await expect(textarea.value.length).toBeLessThanOrEqual(10);

    // 4. IME 조합 후 바이트 제한 이내(<= 20) compositionEnd 분기 커버
    await userEvent.clear(textarea);
    await fireEvent.compositionStart(textarea);
    await fireEvent.change(textarea, { target: { value: '가나' } });
    await fireEvent.compositionEnd(textarea);
    await expect(textarea).toHaveValue('가나');
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [content, setContent] = useState('공간 쿼리 메모 작성');

    return (
      <div className="flex w-80 flex-col items-center gap-3">
        <div className="w-full rounded-sm border border-secondary-border bg-surface-muted px-3 py-1.5 text-xs">
          <strong>현재 글자 수:</strong> {content.length}자
        </div>
        <TextArea
          {...args}
          value={content}
          onChange={e => {
            setContent(e.target.value);
            args.onChange?.(e);
          }}
        />
      </div>
    );
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const textarea = canvas.getByRole('textbox');

    await userEvent.clear(textarea);
    await userEvent.type(textarea, 'PostGIS');

    await expect(canvas.getByText(/7자/)).toBeInTheDocument();
    await expect(args.onChange).toHaveBeenCalled();
  },
}`,...A.parameters?.docs?.source}}}})))()}M();export{k as ByteLimit,A as Controlled,T as Default,E as Sizes,O as States,D as Variants,j as __namedExportsOrder,w as default};