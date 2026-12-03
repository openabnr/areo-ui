import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-D2konXSb.js";import{g as r,n as i}from"./iframe-DDiSzWj6.js";import{n as a,t as o}from"./Switch-DDmoyp9Z.js";function s(e){let[t,n]=(0,c.useState)(!0);return(0,l.jsxs)(`div`,{className:`flex flex-col items-center gap-4`,children:[(0,l.jsxs)(`div`,{className:`rounded-sm border border-secondary-border bg-surface-muted px-3 py-1.5 text-xs`,children:[(0,l.jsx)(`strong`,{children:`현재 상태:`}),` `,t?`켜짐`:`꺼짐`]}),(0,l.jsx)(o,{...e,checked:t,onCheckedChange:(t,r)=>{n(t),e.onCheckedChange?.(t,r)},children:`실시간 동기화`})]})}var c,l,u,d,f,p,m,h,g,_,v,y,b,x,S;function C(){return(C=e((()=>{n(),c=r(),a(),l=i(),t(),{expect:u,fn:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/Switch`,component:o,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:`스위치 크기 (sm, md, lg)`},align:{control:`inline-radio`,options:[`left`,`right`],description:`스위치와 텍스트 라벨의 정렬 방향`},checked:{control:`boolean`,description:`토글 활성화 상태 (제어 컴포넌트)`},defaultChecked:{control:`boolean`,description:`초기 토글 상태 (비제어 컴포넌트)`},disabled:{control:`boolean`,description:`비활성화 여부`},children:{control:`text`,description:`라벨 텍스트`}},args:{size:`md`,align:`left`,disabled:!1,children:`알림 수신`,onCheckedChange:d()}},h={args:{defaultChecked:!1},play:async({canvasElement:e,args:t})=>{let n=p(e).getByRole(`switch`,{name:`알림 수신`});await u(n).not.toBeChecked(),await f.click(n),await u(n).toBeChecked(),await u(t.onCheckedChange).toHaveBeenCalledTimes(1)}},g={args:{children:void 0,"aria-label":`단독 스위치`},play:async({canvasElement:e})=>{let t=p(e).getByRole(`switch`,{name:`단독 스위치`});await f.click(t),await u(t).toBeChecked()}},_={args:{defaultChecked:!0,children:`활성화된 스위치`}},v={render:()=>(0,l.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,l.jsx)(o,{size:`sm`,defaultChecked:!0,children:`Small 크기 (sm - 24x14px)`}),(0,l.jsx)(o,{size:`md`,defaultChecked:!0,children:`Medium 크기 (md - 28x16px)`}),(0,l.jsx)(o,{size:`lg`,defaultChecked:!0,children:`Large 크기 (lg - 36x20px)`})]})},y={render:()=>(0,l.jsxs)(`div`,{className:`flex w-60 flex-col gap-4 rounded-sm border border-secondary-border p-3`,children:[(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Left 정렬 (스위치 + 라벨)`}),(0,l.jsx)(o,{align:`left`,defaultChecked:!0,children:`자동 저장`})]}),(0,l.jsxs)(`div`,{children:[(0,l.jsx)(`span`,{className:`mb-1 block text-2xs font-semibold text-neutral-500`,children:`Right 정렬 (라벨 + 스위치)`}),(0,l.jsx)(o,{align:`right`,defaultChecked:!0,children:`다크 모드`})]})]})},b={render:()=>(0,l.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,l.jsx)(o,{disabled:!0,children:`비활성화 (Unchecked)`}),(0,l.jsx)(o,{disabled:!0,defaultChecked:!0,children:`비활성화 (Checked)`})]})},x={render:e=>(0,l.jsx)(s,{...e}),play:async({canvasElement:e})=>{let t=p(e),n=t.getByRole(`switch`,{name:`실시간 동기화`});await f.click(n),await u(t.getByText(`꺼짐`)).toBeInTheDocument()}},S=[`Default`,`WithoutLabel`,`Checked`,`Sizes`,`Alignments`,`DisabledStates`,`Controlled`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    defaultChecked: false,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const switchEl = canvas.getByRole('switch', { name: '알림 수신' });

    await expect(switchEl).not.toBeChecked();
    await userEvent.click(switchEl);
    await expect(switchEl).toBeChecked();
    await expect(args.onCheckedChange).toHaveBeenCalledTimes(1);
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    children: undefined,
    'aria-label': '단독 스위치',
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const switchEl = canvas.getByRole('switch', { name: '단독 스위치' });

    await userEvent.click(switchEl);
    await expect(switchEl).toBeChecked();
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    defaultChecked: true,
    children: '활성화된 스위치',
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-3">
      <Switch size="sm" defaultChecked>
        Small 크기 (sm - 24x14px)
      </Switch>
      <Switch size="md" defaultChecked>
        Medium 크기 (md - 28x16px)
      </Switch>
      <Switch size="lg" defaultChecked>
        Large 크기 (lg - 36x20px)
      </Switch>
    </div>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex w-60 flex-col gap-4 rounded-sm border border-secondary-border p-3">
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Left 정렬 (스위치 + 라벨)
        </span>
        <Switch align="left" defaultChecked>
          자동 저장
        </Switch>
      </div>
      <div>
        <span className="mb-1 block text-2xs font-semibold text-neutral-500">
          Right 정렬 (라벨 + 스위치)
        </span>
        <Switch align="right" defaultChecked>
          다크 모드
        </Switch>
      </div>
    </div>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-3">
      <Switch disabled>비활성화 (Unchecked)</Switch>
      <Switch disabled defaultChecked>
        비활성화 (Checked)
      </Switch>
    </div>
  ),
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledSwitchDemo {...args} />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const switchEl = canvas.getByRole('switch', { name: '실시간 동기화' });

    await userEvent.click(switchEl);
    await expect(canvas.getByText('꺼짐')).toBeInTheDocument();
  },
}`,...x.parameters?.docs?.source}}}})))()}C();export{y as Alignments,_ as Checked,x as Controlled,h as Default,b as DisabledStates,v as Sizes,g as WithoutLabel,S as __namedExportsOrder,m as default};