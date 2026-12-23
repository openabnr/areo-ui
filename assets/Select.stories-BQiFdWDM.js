import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-BTH7giWA.js";import{a,i as o,n as s,o as c,r as l,s as u,t as d}from"./Select-6m8v0AWc.js";function f({initialValue:e=`EPSG:5179`,...t}){let[n,r]=(0,v.useState)(e);return(0,y.jsxs)(`div`,{className:`flex w-80 flex-col gap-2`,children:[(0,y.jsx)(c,{...t,value:n,onValueChange:(e,n)=>{t.onValueChange?.(e,n),r(e)}}),(0,y.jsxs)(`div`,{className:`text-xs text-muted-foreground`,children:[`현재 선택된 Value:`,` `,(0,y.jsx)(`span`,{className:`font-mono font-semibold text-areo-foreground`,children:n||`없음`})]})]})}function p(e){let[t,n]=(0,v.useState)(`EPSG:5179`),[r,i]=(0,v.useState)(``);return(0,y.jsxs)(`div`,{className:`flex w-96 flex-col gap-5`,children:[(0,y.jsxs)(`div`,{"data-testid":`with-value-selected`,className:`flex flex-col gap-1.5`,children:[(0,y.jsx)(`span`,{className:`text-2xs font-semibold text-muted-foreground`,children:`선택 완료 시 코드 병기 (displayValue 우선 적용)`}),(0,y.jsx)(c,{...e,value:t,onValueChange:(t,r)=>{e.onValueChange?.(t,r),n(t)}}),(0,y.jsxs)(`div`,{className:`text-xs text-muted-foreground`,children:[`현재 선택된 Value:`,` `,(0,y.jsx)(`span`,{className:`font-mono font-semibold text-areo-foreground`,children:t||`없음`})]})]}),(0,y.jsxs)(`div`,{"data-testid":`with-value-empty`,className:`flex flex-col gap-1.5`,children:[(0,y.jsx)(`span`,{className:`text-2xs font-semibold text-muted-foreground`,children:`미선택 초기 상태 (빈 괄호 없이 placeholder 유지)`}),(0,y.jsx)(c,{...e,value:r,onValueChange:(t,n)=>{e.onValueChange?.(t,n),i(t)}})]})]})}function m(e){let[t,n]=(0,v.useState)(`EPSG:5179`),[r,i]=(0,v.useState)(`EPSG:4326`),[a,o]=(0,v.useState)(`EPSG:3857`);return(0,y.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,y.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,y.jsx)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Size: sm (21px)`}),(0,y.jsx)(c,{...e,size:`sm`,value:t,onValueChange:n})]}),(0,y.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,y.jsx)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Size: md (27px)`}),(0,y.jsx)(c,{...e,size:`md`,value:r,onValueChange:i})]}),(0,y.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,y.jsx)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Size: lg (32px)`}),(0,y.jsx)(c,{...e,size:`lg`,value:a,onValueChange:o})]})]})}function h(e){let[t,n]=(0,v.useState)(`EPSG:5179`),[r,i]=(0,v.useState)(`EPSG:3857`),[a,o]=(0,v.useState)(`EPSG:4326`);return(0,y.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,y.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,y.jsx)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Default`}),(0,y.jsx)(c,{...e,variant:`default`,value:t,onValueChange:(t,r)=>{e.onValueChange?.(t,r),n(t)}})]}),(0,y.jsxs)(`div`,{className:`flex flex-col gap-2 rounded-sm bg-surface-muted p-2`,children:[(0,y.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,y.jsx)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Ghost`}),(0,y.jsx)(c,{...e,variant:`ghost`,value:r,onValueChange:(t,n)=>{e.onValueChange?.(t,n),i(t)}})]}),(0,y.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,y.jsx)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Outline Ghost`}),(0,y.jsx)(c,{...e,variant:`outline-ghost`,value:a,onValueChange:(t,n)=>{e.onValueChange?.(t,n),o(t)}})]})]})]})}function g(){let[e,t]=(0,v.useState)(`point`);return(0,y.jsxs)(`div`,{className:`flex w-72 flex-col gap-2`,children:[(0,y.jsxs)(d,{value:e,onValueChange:e=>t(e),children:[(0,y.jsx)(o,{size:`md`,children:(0,y.jsx)(a,{placeholder:`심볼 형상 선택`})}),(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{value:`point`,displayValue:`PT`,label:`포인트 심볼 (Point)`,withValue:!0}),(0,y.jsx)(l,{value:`line`,label:`라인 심볼 (LineString)`,withValue:!0}),(0,y.jsx)(l,{value:`polygon`,label:`폴리곤 심볼 (Polygon)`,withValue:!0}),(0,y.jsx)(l,{value:`raster`,label:`래스터 레이어 (Raster)`,disabled:!0,withValue:!0})]})]}),(0,y.jsxs)(`div`,{className:`text-xs text-muted-foreground`,children:[`선택된 심볼 타입:`,` `,(0,y.jsx)(`span`,{className:`font-mono font-semibold text-areo-foreground`,children:e})]})]})}function _(e){let[t,n]=(0,v.useState)(``),r=t===``;return(0,y.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,y.jsxs)(`div`,{"data-testid":`invalid-live-section`,className:`flex flex-col gap-1`,children:[(0,y.jsx)(`span`,{className:`text-2xs font-semibold text-muted-foreground`,children:`실시간 검증 (좌표계 필수 선택)`}),(0,y.jsx)(c,{...e,value:t,invalid:r,onValueChange:(t,r)=>{e.onValueChange?.(t,r),n(t)}}),r&&(0,y.jsx)(`p`,{className:`text-2xs text-destructive`,children:k})]}),(0,y.jsxs)(`div`,{"data-testid":`invalid-ghost-section`,className:`flex flex-col gap-2 rounded-sm bg-surface-muted p-2`,children:[(0,y.jsx)(`span`,{className:`text-2xs font-semibold text-muted-foreground`,children:`Variant 조합 (Ghost / Outline Ghost)`}),(0,y.jsx)(c,{...e,variant:`ghost`,invalid:!0,defaultValue:`EPSG:5179`}),(0,y.jsx)(c,{...e,variant:`outline-ghost`,invalid:!0,defaultValue:`EPSG:4326`})]}),(0,y.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,y.jsx)(`span`,{className:`text-2xs font-semibold text-muted-foreground`,children:`ReadOnly / Disabled 조합`}),(0,y.jsx)(`div`,{"data-testid":`invalid-readonly-section`,children:(0,y.jsx)(c,{...e,invalid:!0,readOnly:!0,defaultValue:`EPSG:5179`})}),(0,y.jsx)(c,{...e,invalid:!0,disabled:!0,defaultValue:`EPSG:5179`})]}),(0,y.jsxs)(`div`,{"data-testid":`invalid-compound-section`,className:`flex flex-col gap-1`,children:[(0,y.jsx)(`span`,{className:`text-2xs font-semibold text-muted-foreground`,children:`Compound SelectTrigger + Invalid`}),(0,y.jsxs)(d,{defaultValue:``,children:[(0,y.jsx)(o,{size:`md`,invalid:!0,className:`w-full`,children:(0,y.jsx)(a,{placeholder:`심볼 형상을 선택하세요`})}),(0,y.jsxs)(s,{children:[(0,y.jsx)(l,{value:`point`,label:`포인트 심볼 (Point)`,withValue:!0}),(0,y.jsx)(l,{value:`line`,label:`라인 심볼 (LineString)`,withValue:!0})]})]})]})]})}var v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H;function U(){return(U=e((()=>{n(),v=r(),u(),y=i(),t(),{expect:b,fireEvent:x,fn:S,screen:C,userEvent:w,within:T}=__STORYBOOK_MODULE_TEST__,E=`aria-invalid`,D=`data-invalid`,O=`좌표계를 선택하세요`,k=`좌표계를 선택해 주세요.`,A=[{value:`EPSG:5179`,title:`Korea 2000 / Central Belt 2010`},{value:`EPSG:4326`,displayValue:`WGS84`,title:`WGS 84 (GPS 위경도)`},{value:`EPSG:3857`,title:`WGS 84 / Pseudo-Mercator (웹 지도)`},{value:`EPSG:5181`,title:`Korea 2000 / Central Belt (Kakao)`},{value:`EPSG:5186`,title:`Korea 2000 / East Belt (동부원점)`},{value:`EPSG:5174`,title:`Bessel 1841 / Korea Central Belt`}],j={title:`Components/Select`,component:c,parameters:{layout:`centered`},tags:[`autodocs`],args:{items:A,placeholder:O,size:`md`,variant:`default`,invalid:!1,withValue:!0,withValueOnSelect:!1,disabled:!1,readOnly:!1,emptyItem:`선택`,onValueChange:S()},argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`],description:`트리거 버튼 높이 및 폰트 규격`},variant:{control:`radio`,options:[`default`,`ghost`,`outline-ghost`],description:`트리거 테두리 및 배경 스타일 변형`},invalid:{control:`boolean`,description:`입력값 유효성 검증 실패(에러) 상태 표시 여부`},withValue:{control:`boolean`,description:`드롭다운 옵션 우측에 value 코드를 함께 표기할지 여부`},withValueOnSelect:{control:`boolean`,description:`선택 완료 후 표시되는 영역에도 라벨과 함께 value 코드를 표시할지 여부`},disabled:{control:`boolean`,description:`비활성화 여부`},readOnly:{control:`boolean`,description:`읽기 전용 여부 (팝업 차단 및 텍스트 드래그 선택 허용)`},placeholder:{control:`text`,description:`선택값이 없을 때 표시할 플레이스홀더`},emptyItem:{control:`text`,description:`아이템 목록이 비어있을 때 트리거에 표시할 문구`}}},M={render:e=>(0,y.jsx)(f,{...e}),play:async({canvasElement:e,args:t})=>{let n=T(e),r=n.getByRole(`combobox`);await w.click(r);let i=await C.findByRole(`option`,{name:/WGS 84 \(GPS 위경도\).*WGS84/});await w.click(i),await b(t.onValueChange).toHaveBeenCalledWith(`EPSG:4326`,A[1]),await b(n.getByText(`EPSG:4326`)).toBeInTheDocument()}},N={render:e=>(0,y.jsx)(p,{...e}),args:{withValueOnSelect:!0},play:async({canvasElement:e})=>{let t=T(e),n=T(t.getByTestId(`with-value-selected`)),r=n.getByRole(`combobox`),i=`Korea 2000 / Central Belt 2010 (EPSG:5179)`;await b(r).toHaveTextContent(i),await b(n.getByTitle(i)).toBeInTheDocument(),await w.click(r);let a=await C.findByRole(`option`,{name:/WGS 84 \(GPS 위경도\)/});await w.click(a);let o=`WGS 84 (GPS 위경도) (WGS84)`;await b(r).toHaveTextContent(o),await b(n.getByTitle(o)).toBeInTheDocument();let s=T(t.getByTestId(`with-value-empty`)),c=s.getByRole(`combobox`);await b(c).toHaveTextContent(O),await b(s.queryByTitle(/.+/)).not.toBeInTheDocument()}},P={render:e=>(0,y.jsx)(f,{...e,initialValue:`EPSG:4326`}),args:{withValue:!1},play:async({canvasElement:e})=>{let t=T(e),n=t.getByRole(`combobox`);await w.click(n);let r=await C.findByRole(`option`,{name:`Korea 2000 / East Belt (동부원점)`});await w.click(r),await b(n).toHaveTextContent(`Korea 2000 / East Belt (동부원점)`),await b(t.getByText(`EPSG:5186`)).toBeInTheDocument()}},F={render:e=>(0,y.jsx)(m,{...e})},I={render:e=>(0,y.jsx)(h,{...e})},L={render:e=>(0,y.jsx)(`div`,{className:`flex w-72 flex-col gap-2`,children:(0,y.jsx)(c,{...e})}),args:{items:[],emptyItem:`선택 가능한 레이어가 없습니다`},play:async({canvasElement:e})=>{let t=T(e).getByRole(`combobox`);await b(t).toHaveTextContent(`선택 가능한 레이어가 없습니다`),await w.click(t),await b(C.queryByRole(`listbox`)).not.toBeInTheDocument()}},R={render:e=>(0,y.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`span`,{className:`mb-1 block text-xs font-semibold text-muted-foreground`,children:`Disabled`}),(0,y.jsx)(c,{...e,disabled:!0,defaultValue:`EPSG:5179`})]}),(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`span`,{className:`mb-1 block text-xs font-semibold text-muted-foreground`,children:`ReadOnly (텍스트 마우스 드래그 선택 가능)`}),(0,y.jsx)(c,{...e,readOnly:!0,defaultValue:`EPSG:5179`})]})]}),play:async({canvasElement:e})=>{let[t,n]=T(e).getAllByRole(`combobox`);await b(t).toBeDisabled(),await b(n).toHaveAttribute(`aria-readonly`,`true`),await x.pointerDown(n),await w.click(n),n.focus(),await w.keyboard(`{Enter}{ArrowDown}{Escape}`),await b(C.queryByRole(`listbox`)).not.toBeInTheDocument()}},z={args:{defaultValue:`EPSG:5179`},render:e=>(0,y.jsx)(`div`,{className:`w-80`,children:(0,y.jsx)(c,{...e})}),play:async({canvasElement:e})=>{let t=T(e).getByRole(`combobox`);await w.click(t);let n=await C.findByRole(`option`,{name:/East Belt/});await w.click(n),await b(t).toHaveTextContent(`Korea 2000 / East Belt (동부원점)`)}},B={render:()=>(0,y.jsx)(g,{}),play:async({canvasElement:e})=>{let t=T(e).getByRole(`combobox`);await w.click(t);let n=await C.findByRole(`option`,{name:/폴리곤 심볼 \(Polygon\)/});await w.click(n),await b(t).toHaveTextContent(`polygon`)}},V={render:e=>(0,y.jsx)(_,{...e}),play:async({canvasElement:e})=>{let t=T(e),n=T(t.getByTestId(`invalid-live-section`)).getByRole(`combobox`);await b(n).toHaveAttribute(E,`true`),await b(n).toHaveAttribute(D,`true`),await b(t.getByText(k)).toBeInTheDocument(),await w.click(n);let r=await C.findByRole(`option`,{name:/WGS 84 \(GPS 위경도\)/});await w.click(r),await b(n).not.toHaveAttribute(E),await b(n).not.toHaveAttribute(D),await b(t.queryByText(k)).not.toBeInTheDocument();let[i,a]=T(t.getByTestId(`invalid-ghost-section`)).getAllByRole(`combobox`),o=T(t.getByTestId(`invalid-readonly-section`)).getByRole(`combobox`),s=T(t.getByTestId(`invalid-compound-section`)).getByRole(`combobox`);await b(i).toHaveAttribute(E,`true`),await b(a).toHaveAttribute(D,`true`),await b(o).toHaveAttribute(D,`true`),await b(s).toHaveAttribute(E,`true`)}},H=[`Default`,`WithValueOnSelect`,`WithoutValue`,`Sizes`,`Variants`,`EmptyItems`,`DisabledAndReadOnly`,`Uncontrolled`,`CompoundPattern`,`Invalid`],M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledSelectDemo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox');

    // 1) 트리거 클릭하여 Base UI Select 포털 팝업 열기
    await userEvent.click(trigger);

    // 2) 포털에 렌더링된 옵션 선택 -> displayValue(WGS84)가 우측에 표기됨
    const targetOption = await screen.findByRole('option', {
      name: /WGS 84 \\(GPS 위경도\\).*WGS84/,
    });
    await userEvent.click(targetOption);

    // 3) 콜백 및 선택 값 갱신 검증
    await expect(args.onValueChange).toHaveBeenCalledWith(
      'EPSG:4326',
      sampleCRSItems[1],
    );
    await expect(canvas.getByText('EPSG:4326')).toBeInTheDocument();
  },
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: args => <WithValueOnSelectDemo {...args} />,
  args: {
    withValueOnSelect: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 1) 초기 선택값에 title (value) 형식 및 title 툴팁 적용 확인
    const selectedSection = within(canvas.getByTestId('with-value-selected'));
    const selectedTrigger = selectedSection.getByRole('combobox');
    const initialDisplay = 'Korea 2000 / Central Belt 2010 (EPSG:5179)';
    await expect(selectedTrigger).toHaveTextContent(initialDisplay);
    await expect(
      selectedSection.getByTitle(initialDisplay),
    ).toBeInTheDocument();

    // 2) displayValue가 지정된 항목 선택 시 displayValue(WGS84)로 병기되는지 확인
    await userEvent.click(selectedTrigger);
    const wgsOption = await screen.findByRole('option', {
      name: /WGS 84 \\(GPS 위경도\\)/,
    });
    await userEvent.click(wgsOption);

    const wgsDisplay = 'WGS 84 (GPS 위경도) (WGS84)';
    await expect(selectedTrigger).toHaveTextContent(wgsDisplay);
    await expect(selectedSection.getByTitle(wgsDisplay)).toBeInTheDocument();

    // 3) 미선택 상태에서는 ' ()' 없이 placeholder 유지 및 title 미노출 확인
    const emptySection = within(canvas.getByTestId('with-value-empty'));
    const emptyTrigger = emptySection.getByRole('combobox');
    await expect(emptyTrigger).toHaveTextContent(CRS_PLACEHOLDER);
    await expect(emptySection.queryByTitle(/.+/)).not.toBeInTheDocument();
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledSelectDemo {...args} initialValue="EPSG:4326" />,
  args: {
    withValue: false,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox');

    await userEvent.click(trigger);
    const option = await screen.findByRole('option', {
      name: 'Korea 2000 / East Belt (동부원점)',
    });
    await userEvent.click(option);

    await expect(trigger).toHaveTextContent(
      'Korea 2000 / East Belt (동부원점)',
    );
    await expect(canvas.getByText('EPSG:5186')).toBeInTheDocument();
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: args => <SizesDemo {...args} />,
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: args => <VariantsDemo {...args} />,
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className="flex w-72 flex-col gap-2">
      <SimpleSelect {...args} />
    </div>
  ),
  args: {
    items: [],
    emptyItem: '선택 가능한 레이어가 없습니다',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox');

    await expect(trigger).toHaveTextContent('선택 가능한 레이어가 없습니다');
    await userEvent.click(trigger);
    await expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className="flex w-80 flex-col gap-4">
      <div>
        <span className="mb-1 block text-xs font-semibold text-muted-foreground">
          Disabled
        </span>
        <SimpleSelect {...args} disabled defaultValue="EPSG:5179" />
      </div>
      <div>
        <span className="mb-1 block text-xs font-semibold text-muted-foreground">
          ReadOnly (텍스트 마우스 드래그 선택 가능)
        </span>
        <SimpleSelect {...args} readOnly defaultValue="EPSG:5179" />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const [disabledTrigger, readOnlyTrigger] = canvas.getAllByRole('combobox');

    await expect(disabledTrigger).toBeDisabled();
    await expect(readOnlyTrigger).toHaveAttribute('aria-readonly', 'true');

    // ReadOnly 트리거에 대한 pointerDown, click, 차단 키(Enter, ArrowDown) 및 허용 키(Escape) 분기 실행
    await fireEvent.pointerDown(readOnlyTrigger);
    await userEvent.click(readOnlyTrigger);
    readOnlyTrigger.focus();
    await userEvent.keyboard('{Enter}{ArrowDown}{Escape}');

    await expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  },
}`,...R.parameters?.docs?.source}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: 'EPSG:5179',
  },
  render: args => (
    <div className="w-80">
      <SimpleSelect {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox');

    await userEvent.click(trigger);
    const option = await screen.findByRole('option', {
      name: /East Belt/,
    });
    await userEvent.click(option);

    await expect(trigger).toHaveTextContent(
      'Korea 2000 / East Belt (동부원점)',
    );
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <CompoundPatternDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('combobox');

    await userEvent.click(trigger);
    const polygonOption = await screen.findByRole('option', {
      name: /폴리곤 심볼 \\(Polygon\\)/,
    });
    await userEvent.click(polygonOption);

    await expect(trigger).toHaveTextContent('polygon');
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  render: args => <InvalidDemo {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const liveTrigger = within(
      canvas.getByTestId('invalid-live-section'),
    ).getByRole('combobox');

    // 1) 초기 미선택 -> invalid 상태 및 오류 문구 노출
    await expect(liveTrigger).toHaveAttribute(ATTR_ARIA_INVALID, 'true');
    await expect(liveTrigger).toHaveAttribute(ATTR_DATA_INVALID, 'true');
    await expect(canvas.getByText(CRS_REQUIRED_ERROR)).toBeInTheDocument();

    // 2) 항목 선택 -> invalid 해제 및 오류 문구 제거
    await userEvent.click(liveTrigger);
    const option = await screen.findByRole('option', {
      name: /WGS 84 \\(GPS 위경도\\)/,
    });
    await userEvent.click(option);

    await expect(liveTrigger).not.toHaveAttribute(ATTR_ARIA_INVALID);
    await expect(liveTrigger).not.toHaveAttribute(ATTR_DATA_INVALID);
    await expect(
      canvas.queryByText(CRS_REQUIRED_ERROR),
    ).not.toBeInTheDocument();

    // 3) Ghost / Outline Ghost / ReadOnly / Compound 조합 속성 확인
    const [ghostTrigger, outlineGhostTrigger] = within(
      canvas.getByTestId('invalid-ghost-section'),
    ).getAllByRole('combobox');
    const readOnlyTrigger = within(
      canvas.getByTestId('invalid-readonly-section'),
    ).getByRole('combobox');
    const compoundTrigger = within(
      canvas.getByTestId('invalid-compound-section'),
    ).getByRole('combobox');

    await expect(ghostTrigger).toHaveAttribute(ATTR_ARIA_INVALID, 'true');
    await expect(outlineGhostTrigger).toHaveAttribute(
      ATTR_DATA_INVALID,
      'true',
    );
    await expect(readOnlyTrigger).toHaveAttribute(ATTR_DATA_INVALID, 'true');
    await expect(compoundTrigger).toHaveAttribute(ATTR_ARIA_INVALID, 'true');
  },
}`,...V.parameters?.docs?.source}}}})))()}U();export{B as CompoundPattern,M as Default,R as DisabledAndReadOnly,L as EmptyItems,V as Invalid,F as Sizes,z as Uncontrolled,I as Variants,N as WithValueOnSelect,P as WithoutValue,H as __namedExportsOrder,j as default};