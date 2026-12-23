import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-BTH7giWA.js";import{n as a,t as o}from"./Combobox-B_lmPFvY.js";function s({initialValue:e=`EPSG:5179`,...t}){let[n,r]=(0,p.useState)(e);return(0,m.jsxs)(`div`,{className:`flex w-96 flex-col gap-2`,children:[(0,m.jsx)(o,{...t,value:n,onValueChange:e=>{t.onValueChange?.(e),r(e)}}),(0,m.jsxs)(`div`,{className:`text-xs text-muted-foreground`,children:[`선택된 Value:`,` `,(0,m.jsx)(`span`,{className:`font-mono font-semibold text-areo-foreground`,children:n??`null`})]})]})}function c(e){let[t,n]=(0,p.useState)(`EPSG:5179`),[r,i]=(0,p.useState)(null);return(0,m.jsxs)(`div`,{className:`flex w-96 flex-col gap-5`,children:[(0,m.jsxs)(`div`,{"data-testid":`with-value-basic`,className:`flex flex-col gap-1.5`,children:[(0,m.jsx)(`span`,{className:`text-2xs font-semibold text-muted-foreground`,children:`기본 (label + value 조합)`}),(0,m.jsx)(o,{...e,"aria-label":`기본 코드 병기 콤보박스`,value:t,onValueChange:t=>{e.onValueChange?.(t),n(t)}}),(0,m.jsxs)(`div`,{className:`text-xs text-muted-foreground`,children:[`선택된 Value:`,` `,(0,m.jsx)(`span`,{className:`font-mono font-semibold text-areo-foreground`,children:t??`null`})]})]}),(0,m.jsxs)(`div`,{"data-testid":`with-value-display-code`,className:`flex flex-col gap-1.5`,children:[(0,m.jsx)(`span`,{className:`text-2xs font-semibold text-muted-foreground`,children:`displayValue 지정 (검색 및 선택 표시에 별도 코드 사용)`}),(0,m.jsx)(o,{...e,items:E,"aria-label":`displayValue 코드 병기 콤보박스`,placeholder:`좌표계를 선택하세요`,value:r,onValueChange:t=>{e.onValueChange?.(t),i(t)}}),(0,m.jsxs)(`div`,{className:`text-xs text-muted-foreground`,children:[`선택된 Value:`,` `,(0,m.jsx)(`span`,{className:`font-mono font-semibold text-areo-foreground`,children:r??`null`})]})]})]})}function l(e){let[t,n]=(0,p.useState)(`EPSG:5179`),[r,i]=(0,p.useState)(`EPSG:4326`),[a,s]=(0,p.useState)(`EPSG:3857`);return(0,m.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,m.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,m.jsx)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Size: sm (21px)`}),(0,m.jsx)(o,{...e,size:`sm`,value:t,onValueChange:n})]}),(0,m.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,m.jsx)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Size: md (27px)`}),(0,m.jsx)(o,{...e,size:`md`,value:r,onValueChange:i})]}),(0,m.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,m.jsx)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Size: lg (32px)`}),(0,m.jsx)(o,{...e,size:`lg`,value:a,onValueChange:s})]})]})}function u(e){let[t,n]=(0,p.useState)(`EPSG:5179`),[r,i]=(0,p.useState)(`EPSG:4326`),[a,s]=(0,p.useState)(`EPSG:3857`);return(0,m.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,m.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,m.jsx)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Default`}),(0,m.jsx)(o,{...e,variant:`default`,value:t,onValueChange:n})]}),(0,m.jsxs)(`div`,{className:`flex flex-col gap-2 rounded-sm bg-surface-muted p-2`,children:[(0,m.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,m.jsx)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Ghost`}),(0,m.jsx)(o,{...e,variant:`ghost`,value:r,onValueChange:i})]}),(0,m.jsxs)(`div`,{className:`flex flex-col gap-1`,children:[(0,m.jsx)(`span`,{className:`text-xs font-semibold text-muted-foreground`,children:`Outline Ghost`}),(0,m.jsx)(o,{...e,variant:`outline-ghost`,value:a,onValueChange:s})]})]})]})}function d(e){let[t,n]=(0,p.useState)(`EPSG:5179`);return(0,m.jsx)(`div`,{className:`flex w-96 flex-col gap-2`,children:(0,m.jsx)(o,{...e,value:t,onValueChange:t=>{e.onValueChange?.(t),n(t)},renderItem:e=>(0,m.jsxs)(`div`,{className:`flex w-full items-center justify-between py-0.5`,children:[(0,m.jsx)(`span`,{className:`truncate font-medium`,children:e.label}),(0,m.jsx)(`span`,{className:`shrink-0 rounded-sm bg-primary/10 px-1 py-0.5 font-mono text-[10px] text-primary`,children:e.displayValue??e.value})]})})})}function f(e){let[t,n]=(0,p.useState)(null),r=t===null;return(0,m.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,m.jsxs)(`div`,{"data-testid":`invalid-live-section`,children:[(0,m.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-muted-foreground`,children:`실시간 검증 (좌표계 필수 선택)`}),(0,m.jsx)(o,{...e,"aria-label":`좌표계 필수 선택`,value:t,invalid:r,onValueChange:t=>{e.onValueChange?.(t),n(t)}}),r&&(0,m.jsx)(`p`,{className:`mt-1 text-2xs text-destructive`,children:w})]}),(0,m.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,m.jsx)(`span`,{className:`block text-2xs font-semibold text-muted-foreground`,children:`Variant 조합 (Ghost / Outline Ghost)`}),(0,m.jsxs)(`div`,{className:`flex flex-col gap-2 rounded-sm bg-surface-muted p-2`,children:[(0,m.jsx)(o,{...e,"aria-label":`Ghost 오류 콤보박스`,variant:`ghost`,invalid:!0,defaultValue:`EPSG:5179`}),(0,m.jsx)(o,{...e,"aria-label":`Outline Ghost 오류 콤보박스`,variant:`outline-ghost`,invalid:!0,defaultValue:`EPSG:4326`})]})]}),(0,m.jsxs)(`div`,{className:`flex flex-col gap-2`,children:[(0,m.jsx)(`span`,{className:`block text-2xs font-semibold text-muted-foreground`,children:`ReadOnly / Disabled 조합`}),(0,m.jsx)(o,{...e,"aria-label":`읽기 전용 오류 콤보박스`,invalid:!0,readOnly:!0,defaultValue:`EPSG:5179`}),(0,m.jsx)(o,{...e,"aria-label":`비활성 오류 콤보박스`,invalid:!0,disabled:!0,defaultValue:`EPSG:5179`})]})]})}var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R;function z(){return(z=e((()=>{n(),p=r(),a(),m=i(),t(),{expect:h,fn:g,screen:_,userEvent:v,within:y}=__STORYBOOK_MODULE_TEST__,b=`옵션 목록 열기`,x=`aria-invalid`,S=`data-invalid`,C=`placeholder`,w=`좌표계를 선택해 주세요.`,T=[{value:`EPSG:5179`,label:`Korea 2000 / Central Belt 2010`},{value:`EPSG:4326`,label:`WGS 84 (GPS 위경도)`},{value:`EPSG:3857`,label:`WGS 84 / Pseudo-Mercator (웹 지도)`},{value:`EPSG:5181`,label:`Korea 2000 / Central Belt (Kakao)`},{value:`EPSG:5186`,label:`Korea 2000 / East Belt (동부원점)`},{value:`EPSG:5174`,label:`Bessel 1841 / Korea Central Belt (구 지적도)`},{value:`EPSG:1000`,label:`Bessel 1841 / Korea Central Belt 좌표계 길어~ 타이틀 길면 어떻게?`},{value:`EPSG:900913`,label:`Google Mercator (레거시)`,readonly:!0},{value:`EPSG:0000`,label:`숨겨진 좌표계`,visible:!1}],E=[{value:`KR_2000_CENTRAL`,label:`중부원점 (TM)`,displayValue:`5179`},{value:`WGS_84_GPS`,label:`세계측지계 (GPS)`,displayValue:`4326`},{value:`WEB_MERCATOR`,label:`웹 메르카토르`,displayValue:`3857`}],D={title:`Components/Combobox`,component:o,parameters:{layout:`centered`},tags:[`autodocs`],args:{items:T,placeholder:`선택 또는 입력...`,size:`md`,variant:`default`,invalid:!1,labelOnly:!1,valueOnly:!1,withValueOnSelect:!1,autoHighlight:!0,disabled:!1,readOnly:!1,emptyText:`항목이 없습니다`,onValueChange:g(),onEnterKeyDown:g()},argTypes:{size:{control:`radio`,options:[`sm`,`md`,`lg`],description:`인풋 높이 및 폰트 규격`},variant:{control:`radio`,options:[`default`,`ghost`,`outline-ghost`],description:`배경 및 테두리 스타일 변형`},invalid:{control:`boolean`,description:`입력값 유효성 검증 실패(에러) 상태 표시 여부`},labelOnly:{control:`boolean`,description:`드롭다운 리스트에 라벨만 단독 표기할지 여부`},valueOnly:{control:`boolean`,description:`플레이스홀더 및 리스트에 코드(value)만 단독 표기할지 여부`},withValueOnSelect:{control:`boolean`,description:`선택 완료 후 입력창에도 라벨과 함께 value 코드를 표시할지 여부`},autoHighlight:{control:`boolean`,description:`검색 시 일치하는 첫 번째 항목 자동 포커스 여부`},disabled:{control:`boolean`,description:`비활성화 여부`},readOnly:{control:`boolean`,description:`읽기 전용 여부 (팝업 차단 및 텍스트 드래그 복사 허용)`},placeholder:{control:`text`,description:`선택된 값이 없을 때 노출되는 기본 플레이스홀더`},emptyText:{control:`text`,description:`일치하는 검색 결과가 없을 때 표시할 문구`}}},O={render:e=>(0,m.jsx)(s,{...e}),play:async({canvasElement:e,args:t})=>{let n=y(e),r=n.getByRole(`combobox`);r.focus(),await v.keyboard(`{Enter}`),await h(t.onEnterKeyDown).toHaveBeenCalledTimes(1),await v.type(r,`4326`);let i=await _.findByRole(`option`,{name:/WGS 84 \(GPS 위경도\)/});await v.click(i),await h(t.onValueChange).toHaveBeenCalledWith(`EPSG:4326`),await h(n.getByText(`EPSG:4326`)).toBeInTheDocument();let a=n.getByRole(`button`,{name:b});await v.click(a),await v.type(r,`East`),await v.keyboard(`{Escape}`),await v.keyboard(`{Escape}`),await h(n.getByText(`EPSG:4326`)).toBeInTheDocument()}},k={render:e=>(0,m.jsx)(c,{...e}),args:{withValueOnSelect:!0},play:async({canvasElement:e})=>{let t=y(e),n=y(t.getByTestId(`with-value-basic`)),r=n.getByRole(`combobox`);await h(r).toHaveAttribute(C,`Korea 2000 / Central Belt 2010 (EPSG:5179)`),await h(r).toHaveAttribute(`title`,`Korea 2000 / Central Belt 2010 (EPSG:5179)`),await v.click(n.getByRole(`button`,{name:b}));let i=await _.findByRole(`option`,{name:/WGS 84 \(GPS 위경도\)/});await v.click(i),await h(r).toHaveAttribute(C,`WGS 84 (GPS 위경도) (EPSG:4326)`);let a=y(t.getByTestId(`with-value-display-code`)),o=a.getByRole(`combobox`);await h(o).toHaveAttribute(C,`좌표계를 선택하세요`),await h(o).not.toHaveAttribute(`title`),await v.type(o,`5179`);let s=await _.findByRole(`option`,{name:/중부원점 \(TM\)/});await v.click(s),await h(o).toHaveAttribute(C,`중부원점 (TM) (5179)`),await h(o).toHaveAttribute(`title`,`중부원점 (TM) (5179)`),await h(a.getByText(`KR_2000_CENTRAL`)).toBeInTheDocument()}},A={render:e=>(0,m.jsx)(s,{...e}),args:{labelOnly:!0},play:async({canvasElement:e})=>{let t=y(e),n=t.getByRole(`combobox`),r=t.getByRole(`button`,{name:b});await v.click(r);let i=await _.findByRole(`option`,{name:`Korea 2000 / East Belt (동부원점)`});await v.click(i),await h(n).toHaveAttribute(C,`Korea 2000 / East Belt (동부원점)`),await h(t.getByText(`EPSG:5186`)).toBeInTheDocument()}},j={render:e=>(0,m.jsx)(s,{...e,initialValue:`EPSG:4326`}),args:{valueOnly:!0},play:async({canvasElement:e})=>{let t=y(e),n=t.getByRole(`combobox`),r=t.getByRole(`button`,{name:b});await v.click(r);let i=await _.findByRole(`option`,{name:`EPSG:3857`});await v.click(i),await h(n).toHaveAttribute(C,`EPSG:3857`),await h(t.getByText(`EPSG:3857`)).toBeInTheDocument()}},M={render:e=>(0,m.jsx)(l,{...e})},N={render:e=>(0,m.jsx)(u,{...e})},P={render:e=>(0,m.jsx)(d,{...e}),play:async({canvasElement:e})=>{let t=y(e),n=t.getByRole(`combobox`),r=t.getByRole(`button`,{name:b});await v.click(r);let i=await _.findByRole(`option`,{name:/구 지적도/});await v.click(i),await h(n).toHaveAttribute(C,`Bessel 1841 / Korea Central Belt (구 지적도)`)}},F={render:e=>(0,m.jsx)(`div`,{className:`w-80`,children:(0,m.jsx)(o,{...e})}),play:async({canvasElement:e})=>{let t=y(e),n=t.getByRole(`button`,{name:b});await v.click(n);let r=await _.findByRole(`option`,{name:/Kakao/});await v.click(r),await h(t.getByPlaceholderText(`Korea 2000 / Central Belt (Kakao)`)).toBeInTheDocument()}},I={render:e=>(0,m.jsxs)(`div`,{className:`flex w-80 flex-col gap-4`,children:[(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`span`,{className:`mb-1 block text-xs font-semibold text-muted-foreground`,children:`Disabled`}),(0,m.jsx)(o,{...e,"aria-label":`비활성 콤보박스`,disabled:!0,defaultValue:`EPSG:5179`})]}),(0,m.jsxs)(`div`,{children:[(0,m.jsx)(`span`,{className:`mb-1 block text-xs font-semibold text-muted-foreground`,children:`ReadOnly (텍스트 마우스 드래그 선택 가능)`}),(0,m.jsx)(o,{...e,"aria-label":`읽기 전용 콤보박스`,readOnly:!0,defaultValue:`EPSG:5179`})]})]}),play:async({canvasElement:e})=>{let t=y(e),n=t.getByRole(`combobox`,{name:`비활성 콤보박스`}),r=t.getByRole(`combobox`,{name:`읽기 전용 콤보박스`});await h(n).toBeDisabled(),await h(r).toHaveAttribute(`readonly`),await h(r).toHaveValue(`Korea 2000 / Central Belt 2010`)}},L={render:e=>(0,m.jsx)(f,{...e}),play:async({canvasElement:e})=>{let t=y(e),n=y(t.getByTestId(`invalid-live-section`)),r=n.getByRole(`combobox`,{name:`좌표계 필수 선택`});await h(r).toHaveAttribute(x,`true`),await h(r).toHaveAttribute(S,`true`),await h(t.getByText(w)).toBeInTheDocument();let i=n.getByRole(`button`,{name:b});await v.click(i);let a=await _.findByRole(`option`,{name:/WGS 84 \(GPS 위경도\)/});await v.click(a),await h(r).not.toHaveAttribute(x),await h(r).not.toHaveAttribute(S),await h(t.queryByText(w)).not.toBeInTheDocument();let o=t.getByRole(`combobox`,{name:`Ghost 오류 콤보박스`}),s=t.getByRole(`combobox`,{name:`Outline Ghost 오류 콤보박스`}),c=t.getByRole(`combobox`,{name:`읽기 전용 오류 콤보박스`});await h(o).toHaveAttribute(x,`true`),await h(s).toHaveAttribute(S,`true`),await h(c).toHaveAttribute(x,`true`)}},R=[`Default`,`WithValueOnSelect`,`LabelOnly`,`ValueOnly`,`Sizes`,`Variants`,`CustomItemRendering`,`Uncontrolled`,`DisabledAndReadOnly`,`Invalid`],O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledComboboxDemo {...args} />,
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');

    // 1) 팝업이 닫힌 상태에서 Enter 입력 -> onEnterKeyDown 호출
    input.focus();
    await userEvent.keyboard('{Enter}');
    await expect(args.onEnterKeyDown).toHaveBeenCalledTimes(1);

    // 2) 검색어 입력 -> filterComboboxItem 실행
    await userEvent.type(input, '4326');
    const option = await screen.findByRole('option', {
      name: /WGS 84 \\(GPS 위경도\\)/,
    });

    // 3) 옵션 클릭 -> onValueChange 호출
    await userEvent.click(option);
    await expect(args.onValueChange).toHaveBeenCalledWith('EPSG:4326');
    await expect(canvas.getByText('EPSG:4326')).toBeInTheDocument();

    // 4) 트리거 클릭 후 검색어 입력 -> Escape로 닫기
    const triggerBtn = canvas.getByRole('button', {
      name: TRIGGER_BUTTON_NAME,
    });
    await userEvent.click(triggerBtn);
    await userEvent.type(input, 'East');
    await userEvent.keyboard('{Escape}');

    // 5) 닫힌 상태에서 Escape 재입력 시 기존 선택값이 초기화되지 않는지 검증
    await userEvent.keyboard('{Escape}');
    await expect(canvas.getByText('EPSG:4326')).toBeInTheDocument();
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: args => <WithValueOnSelectDemo {...args} />,
  args: {
    withValueOnSelect: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 1) 초기 선택값에 라벨 (코드) 형식 및 title 툴팁 적용 확인
    const basicSection = within(canvas.getByTestId('with-value-basic'));
    const basicInput = basicSection.getByRole('combobox');
    await expect(basicInput).toHaveAttribute(
      ATTR_PLACEHOLDER,
      'Korea 2000 / Central Belt 2010 (EPSG:5179)',
    );
    await expect(basicInput).toHaveAttribute(
      'title',
      'Korea 2000 / Central Belt 2010 (EPSG:5179)',
    );

    await userEvent.click(
      basicSection.getByRole('button', { name: TRIGGER_BUTTON_NAME }),
    );
    const wgsOption = await screen.findByRole('option', {
      name: /WGS 84 \\(GPS 위경도\\)/,
    });
    await userEvent.click(wgsOption);
    await expect(basicInput).toHaveAttribute(
      ATTR_PLACEHOLDER,
      'WGS 84 (GPS 위경도) (EPSG:4326)',
    );

    // 2) 미선택 시 빈 괄호 없이 기본 placeholder 유지 확인
    const displaySection = within(
      canvas.getByTestId('with-value-display-code'),
    );
    const displayInput = displaySection.getByRole('combobox');
    await expect(displayInput).toHaveAttribute(
      ATTR_PLACEHOLDER,
      '좌표계를 선택하세요',
    );
    await expect(displayInput).not.toHaveAttribute('title');

    // 3) displayValue 텍스트로 검색 후 선택 시 displayValue 병기 확인
    await userEvent.type(displayInput, '5179');
    const customOption = await screen.findByRole('option', {
      name: /중부원점 \\(TM\\)/,
    });
    await userEvent.click(customOption);
    await expect(displayInput).toHaveAttribute(
      ATTR_PLACEHOLDER,
      '중부원점 (TM) (5179)',
    );
    await expect(displayInput).toHaveAttribute('title', '중부원점 (TM) (5179)');
    await expect(
      displaySection.getByText('KR_2000_CENTRAL'),
    ).toBeInTheDocument();
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledComboboxDemo {...args} />,
  args: {
    labelOnly: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');
    const triggerBtn = canvas.getByRole('button', {
      name: TRIGGER_BUTTON_NAME,
    });

    await userEvent.click(triggerBtn);
    const option = await screen.findByRole('option', {
      name: 'Korea 2000 / East Belt (동부원점)',
    });
    await userEvent.click(option);
    await expect(input).toHaveAttribute(
      ATTR_PLACEHOLDER,
      'Korea 2000 / East Belt (동부원점)',
    );
    await expect(canvas.getByText('EPSG:5186')).toBeInTheDocument();
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledComboboxDemo {...args} initialValue="EPSG:4326" />,
  args: {
    valueOnly: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');
    const triggerBtn = canvas.getByRole('button', {
      name: TRIGGER_BUTTON_NAME,
    });

    await userEvent.click(triggerBtn);
    const option = await screen.findByRole('option', { name: 'EPSG:3857' });
    await userEvent.click(option);
    await expect(input).toHaveAttribute(ATTR_PLACEHOLDER, 'EPSG:3857');
    await expect(canvas.getByText('EPSG:3857')).toBeInTheDocument();
  },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: args => <SizesDemo {...args} />,
}`,...M.parameters?.docs?.source}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: args => <VariantsDemo {...args} />,
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: args => <CustomItemRenderingDemo {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByRole('combobox');
    const triggerBtn = canvas.getByRole('button', {
      name: TRIGGER_BUTTON_NAME,
    });

    await userEvent.click(triggerBtn);
    const option = await screen.findByRole('option', {
      name: /구 지적도/,
    });
    await userEvent.click(option);
    await expect(input).toHaveAttribute(
      ATTR_PLACEHOLDER,
      'Bessel 1841 / Korea Central Belt (구 지적도)',
    );
  },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className="w-80">
      <Combobox {...args} />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const triggerBtn = canvas.getByRole('button', {
      name: TRIGGER_BUTTON_NAME,
    });

    await userEvent.click(triggerBtn);
    const option = await screen.findByRole('option', {
      name: /Kakao/,
    });
    await userEvent.click(option);
    await expect(
      canvas.getByPlaceholderText('Korea 2000 / Central Belt (Kakao)'),
    ).toBeInTheDocument();
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className="flex w-80 flex-col gap-4">
      <div>
        <span className="mb-1 block text-xs font-semibold text-muted-foreground">
          Disabled
        </span>
        <Combobox
          {...args}
          aria-label="비활성 콤보박스"
          disabled
          defaultValue="EPSG:5179"
        />
      </div>
      <div>
        <span className="mb-1 block text-xs font-semibold text-muted-foreground">
          ReadOnly (텍스트 마우스 드래그 선택 가능)
        </span>
        <Combobox
          {...args}
          aria-label="읽기 전용 콤보박스"
          readOnly
          defaultValue="EPSG:5179"
        />
      </div>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const disabledInput = canvas.getByRole('combobox', {
      name: '비활성 콤보박스',
    });
    const readOnlyInput = canvas.getByRole('combobox', {
      name: '읽기 전용 콤보박스',
    });

    await expect(disabledInput).toBeDisabled();
    await expect(readOnlyInput).toHaveAttribute('readonly');
    await expect(readOnlyInput).toHaveValue('Korea 2000 / Central Belt 2010');
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: args => <InvalidComboboxDemo {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const liveSection = within(canvas.getByTestId('invalid-live-section'));
    const liveInput = liveSection.getByRole('combobox', {
      name: '좌표계 필수 선택',
    });

    // 1) 초기 미선택 -> invalid 상태 및 오류 문구 노출
    await expect(liveInput).toHaveAttribute(ATTR_ARIA_INVALID, 'true');
    await expect(liveInput).toHaveAttribute(ATTR_DATA_INVALID, 'true');
    await expect(canvas.getByText(CRS_REQUIRED_ERROR)).toBeInTheDocument();

    // 2) 항목 선택 -> invalid 해제 및 오류 문구 제거
    const triggerBtn = liveSection.getByRole('button', {
      name: TRIGGER_BUTTON_NAME,
    });
    await userEvent.click(triggerBtn);
    const option = await screen.findByRole('option', {
      name: /WGS 84 \\(GPS 위경도\\)/,
    });
    await userEvent.click(option);

    await expect(liveInput).not.toHaveAttribute(ATTR_ARIA_INVALID);
    await expect(liveInput).not.toHaveAttribute(ATTR_DATA_INVALID);
    await expect(
      canvas.queryByText(CRS_REQUIRED_ERROR),
    ).not.toBeInTheDocument();

    // 3) Variant / ReadOnly 조합 속성 확인
    const ghostInput = canvas.getByRole('combobox', {
      name: 'Ghost 오류 콤보박스',
    });
    const outlineGhostInput = canvas.getByRole('combobox', {
      name: 'Outline Ghost 오류 콤보박스',
    });
    const readOnlyInput = canvas.getByRole('combobox', {
      name: '읽기 전용 오류 콤보박스',
    });
    await expect(ghostInput).toHaveAttribute(ATTR_ARIA_INVALID, 'true');
    await expect(outlineGhostInput).toHaveAttribute(ATTR_DATA_INVALID, 'true');
    await expect(readOnlyInput).toHaveAttribute(ATTR_ARIA_INVALID, 'true');
  },
}`,...L.parameters?.docs?.source}}}})))()}z();export{P as CustomItemRendering,O as Default,I as DisabledAndReadOnly,L as Invalid,A as LabelOnly,M as Sizes,F as Uncontrolled,j as ValueOnly,N as Variants,k as WithValueOnSelect,R as __namedExportsOrder,D as default};