import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{n as r}from"./iframe-BMl9NrT2.js";import{n as i,t as a}from"./Button-B9WXOKFq.js";import{n as o,t as s}from"./plus-MlrI8ZOt.js";import{n as c,t as l}from"./settings-BZxG19pp.js";import{n as u,t as d}from"./trash-CExGdONJ.js";var f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),o(),c(),u(),i(),f=r(),t(),{expect:p,within:m}=__STORYBOOK_MODULE_TEST__,h={title:`Components/Button`,component:a,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{variant:{control:`select`,options:[`primary`,`secondary`,`outline-primary`,`outline-secondary`,`destructive`,`outline-destructive`,`ghost`],description:`버튼의 스타일 변형`},size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:`버튼의 크기`},iconOnly:{control:`boolean`,description:`아이콘 전용 버튼 여부 (패딩 축소)`},loading:{control:`boolean`,description:`로딩 상태 표시 여부 (스피너 노출 및 비활성화)`},fullWidth:{control:`boolean`,description:`전체 너비 사용 여부`},disabled:{control:`boolean`,description:`비활성화 여부`},children:{control:`text`,description:`버튼 내부 텍스트 또는 요소`},title:{control:`text`,description:`접근성 및 툴팁용 텍스트 (iconOnly일 때 스크린 리더용으로 필수 권장)`}},args:{variant:`primary`,size:`md`,iconOnly:!1,loading:!1,fullWidth:!1,disabled:!1,children:`버튼`}},g={args:{children:`Primary 버튼`}},_={render:()=>(0,f.jsxs)(`div`,{className:`flex flex-wrap items-center gap-3`,children:[(0,f.jsx)(a,{variant:`primary`,children:`Primary`}),(0,f.jsx)(a,{variant:`secondary`,children:`Secondary`}),(0,f.jsx)(a,{variant:`outline-primary`,children:`Outline Primary`}),(0,f.jsx)(a,{variant:`outline-secondary`,children:`Outline Secondary`}),(0,f.jsx)(a,{variant:`destructive`,children:`Destructive`}),(0,f.jsx)(a,{variant:`outline-destructive`,children:`Outline Destructive`}),(0,f.jsx)(a,{variant:`ghost`,children:`Ghost`})]})},v={render:()=>(0,f.jsxs)(`div`,{className:`flex w-64 flex-col gap-3`,children:[(0,f.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,f.jsx)(a,{size:`sm`,children:`Small (sm)`}),(0,f.jsx)(a,{size:`md`,children:`Medium (md)`}),(0,f.jsx)(a,{size:`lg`,children:`Large (lg)`})]}),(0,f.jsx)(a,{fullWidth:!0,children:`Full Width 버튼`})]})},y={render:()=>(0,f.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,f.jsxs)(a,{variant:`primary`,children:[(0,f.jsx)(s,{className:`mr-1.5 h-3.5 w-3.5`}),`항목 추가`]}),(0,f.jsxs)(a,{variant:`outline-secondary`,children:[(0,f.jsx)(l,{className:`mr-1.5 h-3.5 w-3.5`}),`설정`]}),(0,f.jsxs)(a,{variant:`destructive`,children:[(0,f.jsx)(d,{className:`mr-1.5 h-3.5 w-3.5`}),`삭제`]})]})},b={render:()=>(0,f.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,f.jsx)(a,{variant:`primary`,size:`sm`,iconOnly:!0,title:`추가`,children:(0,f.jsx)(s,{className:`h-3.5 w-3.5`})}),(0,f.jsx)(a,{variant:`outline-secondary`,size:`md`,iconOnly:!0,"aria-label":`설정 열기`,children:(0,f.jsx)(l,{className:`h-4 w-4`})}),(0,f.jsx)(a,{variant:`destructive`,size:`lg`,iconOnly:!0,title:`삭제`,children:(0,f.jsx)(d,{className:`h-4.5 w-4.5`})}),(0,f.jsx)(a,{variant:`ghost`,size:`md`,iconOnly:!0,loading:!0,title:`로딩 중`,children:(0,f.jsx)(l,{className:`h-4 w-4`})})]}),play:async({canvasElement:e})=>{let t=m(e);await p(t.getByRole(`button`,{name:`설정 열기`})).toBeInTheDocument(),await p(t.getByRole(`button`,{name:`로딩 중`})).toHaveAttribute(`aria-busy`,`true`)}},x={render:()=>(0,f.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,f.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,f.jsx)(a,{variant:`primary`,children:`기본 상태`}),(0,f.jsx)(a,{variant:`primary`,size:`sm`,loading:!0,children:`작은 로딩`}),(0,f.jsx)(a,{variant:`primary`,loading:!0,children:`로딩 중`}),(0,f.jsx)(a,{variant:`primary`,disabled:!0,children:`비활성화`})]}),(0,f.jsxs)(`div`,{className:`flex items-center gap-3`,children:[(0,f.jsx)(a,{variant:`outline-secondary`,children:`기본 상태`}),(0,f.jsx)(a,{variant:`outline-secondary`,loading:!0,children:`로딩 중`}),(0,f.jsx)(a,{variant:`outline-secondary`,disabled:!0,children:`비활성화`})]})]})},S=[`Default`,`AllVariants`,`Sizes`,`WithIcon`,`IconOnly`,`States`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'Primary 버튼',
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap items-center gap-3">
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline-primary">Outline Primary</Button>
      <Button variant="outline-secondary">Outline Secondary</Button>
      <Button variant="destructive">Destructive</Button>
      <Button variant="outline-destructive">Outline Destructive</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-64 flex-col gap-3">
      <div className="flex items-center gap-3">
        <Button size="sm">Small (sm)</Button>
        <Button size="md">Medium (md)</Button>
        <Button size="lg">Large (lg)</Button>
      </div>
      <Button fullWidth>Full Width 버튼</Button>
    </div>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex items-center gap-3">
      <Button variant="primary">
        <PlusIcon className="mr-1.5 h-3.5 w-3.5" />
        항목 추가
      </Button>
      <Button variant="outline-secondary">
        <SettingsIcon className="mr-1.5 h-3.5 w-3.5" />
        설정
      </Button>
      <Button variant="destructive">
        <Trash2Icon className="mr-1.5 h-3.5 w-3.5" />
        삭제
      </Button>
    </div>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex items-center gap-3">
      <Button variant="primary" size="sm" iconOnly title="추가">
        <PlusIcon className="h-3.5 w-3.5" />
      </Button>
      <Button
        variant="outline-secondary"
        size="md"
        iconOnly
        aria-label="설정 열기"
      >
        <SettingsIcon className="h-4 w-4" />
      </Button>
      <Button variant="destructive" size="lg" iconOnly title="삭제">
        <Trash2Icon className="h-4.5 w-4.5" />
      </Button>
      <Button variant="ghost" size="md" iconOnly loading title="로딩 중">
        <SettingsIcon className="h-4 w-4" />
      </Button>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByRole('button', { name: '설정 열기' }),
    ).toBeInTheDocument();
    await expect(
      canvas.getByRole('button', { name: '로딩 중' }),
    ).toHaveAttribute('aria-busy', 'true');
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <Button variant="primary">기본 상태</Button>
        <Button variant="primary" size="sm" loading>
          작은 로딩
        </Button>
        <Button variant="primary" loading>
          로딩 중
        </Button>
        <Button variant="primary" disabled>
          비활성화
        </Button>
      </div>
      <div className="flex items-center gap-3">
        <Button variant="outline-secondary">기본 상태</Button>
        <Button variant="outline-secondary" loading>
          로딩 중
        </Button>
        <Button variant="outline-secondary" disabled>
          비활성화
        </Button>
      </div>
    </div>
  ),
}`,...x.parameters?.docs?.source}}}})))()}C();export{_ as AllVariants,g as Default,b as IconOnly,v as Sizes,x as States,y as WithIcon,S as __namedExportsOrder,h as default};