import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{n as r}from"./iframe-JHdihyN1.js";import{n as i,t as a}from"./resizer-B7ZPIkfX.js";var o,s,c,l,u,d,f,p;function m(){return(m=e((()=>{n(),i(),o=r(),t(),{expect:s,fireEvent:c,fn:l,within:u}=__STORYBOOK_MODULE_TEST__,d={title:`Internal/Resizer`,component:a,parameters:{layout:`centered`},tags:[`!autodocs`],args:{direction:`right`,onResizeStart:l()}},f={render:e=>(0,o.jsxs)(`div`,{className:`relative h-24 w-40 border border-secondary-border bg-white`,children:[(0,o.jsx)(a,{...e,direction:`right`}),(0,o.jsx)(a,{...e,direction:`bottomRight`,replaceStyles:{backgroundColor:`rgba(0, 0, 0, 0.05)`}})]}),play:async({args:e,canvasElement:t})=>{let n=u(t),r=n.getByRole(`button`,{name:`right resize handle`}),i=n.getByRole(`button`,{name:`bottomRight resize handle`});c.mouseDown(r,{button:2}),await s(e.onResizeStart).not.toHaveBeenCalled(),c.mouseDown(r,{button:0}),await s(e.onResizeStart).toHaveBeenCalledTimes(1),c.touchStart(i),await s(e.onResizeStart).toHaveBeenCalledTimes(2);let a=new KeyboardEvent(`keydown`,{key:`Enter`,bubbles:!0,cancelable:!0});r.dispatchEvent(a),await s(a.defaultPrevented).toBe(!0);let o=new KeyboardEvent(`keydown`,{key:` `,bubbles:!0,cancelable:!0});r.dispatchEvent(o),await s(o.defaultPrevented).toBe(!0);let l=new KeyboardEvent(`keydown`,{key:`Escape`,bubbles:!0,cancelable:!0});r.dispatchEvent(l),await s(l.defaultPrevented).toBe(!1)}},p=[`InteractionsAndCustomStyles`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => (
    <div className="relative h-24 w-40 border border-secondary-border bg-white">
      <Resizer {...args} direction="right" />
      <Resizer
        {...args}
        direction="bottomRight"
        replaceStyles={{ backgroundColor: 'rgba(0, 0, 0, 0.05)' }}
      />
    </div>
  ),
  play: async ({ args, canvasElement }) => {
    const canvas = within(canvasElement);
    const rightHandle = canvas.getByRole('button', {
      name: 'right resize handle',
    });
    const cornerHandle = canvas.getByRole('button', {
      name: 'bottomRight resize handle',
    });

    // 1. 우클릭(button !== 0) 시 onResizeStart 호출 안 됨 (Line 115 커버)
    void fireEvent.mouseDown(rightHandle, { button: 2 });
    await expect(args.onResizeStart).not.toHaveBeenCalled();

    // 2. 좌클릭(button === 0) 시 onResizeStart 호출
    void fireEvent.mouseDown(rightHandle, { button: 0 });
    await expect(args.onResizeStart).toHaveBeenCalledTimes(1);

    // 3. 터치 시작('button' in e === false) 시 onResizeStart 호출
    void fireEvent.touchStart(cornerHandle);
    await expect(args.onResizeStart).toHaveBeenCalledTimes(2);

    // 4. 키보드 Enter / Space 기본 동작 방지 및 일반 키 통과 (Lines 126-127 커버)
    const enterEvent = new KeyboardEvent('keydown', {
      key: 'Enter',
      bubbles: true,
      cancelable: true,
    });
    rightHandle.dispatchEvent(enterEvent);
    await expect(enterEvent.defaultPrevented).toBe(true);

    const spaceEvent = new KeyboardEvent('keydown', {
      key: ' ',
      bubbles: true,
      cancelable: true,
    });
    rightHandle.dispatchEvent(spaceEvent);
    await expect(spaceEvent.defaultPrevented).toBe(true);

    const escapeEvent = new KeyboardEvent('keydown', {
      key: 'Escape',
      bubbles: true,
      cancelable: true,
    });
    rightHandle.dispatchEvent(escapeEvent);
    await expect(escapeEvent.defaultPrevented).toBe(false);
  },
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as InteractionsAndCustomStyles,p as __namedExportsOrder,d as default};