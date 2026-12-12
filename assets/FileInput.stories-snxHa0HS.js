import{n as e}from"./rolldown-runtime-DkW27tQK.js";import{n as t,t as n}from"./runtime-C_luqans.js";import{g as r,n as i}from"./iframe-DtYc1HNm.js";import{n as a,t as o}from"./FileInput-BjbKrAIo.js";var s,c,l,u,d,f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{n(),s=r(),a(),c=i(),t(),{expect:l,fireEvent:u,fn:d,userEvent:f,within:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/FileInput`,component:o,parameters:{layout:`centered`},tags:[`autodocs`],argTypes:{type:{control:`inline-radio`,options:[`file`,`folder`],description:`선택 모드 (단일/다중 파일 또는 폴더 선택)`},size:{control:`inline-radio`,options:[`sm`,`md`,`lg`],description:`버튼 크기`},disabled:{control:`boolean`,description:`비활성화 여부`},multiple:{control:`boolean`,description:`다중 파일 선택 허용 여부`},accept:{control:`text`,description:`허용할 파일 확장자 또는 MIME 타입 (예: .png, .jpg, image/*)`},resetOnChange:{control:`boolean`,description:`선택 완료 후 input value를 초기화하여 동일 파일 재선택 허용 여부`},children:{control:`text`,description:`버튼 라벨 텍스트`}},args:{type:`file`,size:`md`,disabled:!1,multiple:!1,resetOnChange:!0,children:`파일선택`,onChange:d()}},h={render:function(e){let{children:t,onChange:n,...r}=e,[i,a]=(0,s.useState)(``),l=e=>{n?.(e);let t=e[0];t&&a(t.name)},u=`선택한 파일 없음`;return i.length>0&&(u=i),(0,c.jsxs)(`div`,{className:`flex items-center gap-x-2`,children:[(0,c.jsx)(o,{...r,onChange:l,children:t??`파일선택`}),(0,c.jsx)(`span`,{className:`text-xs text-neutral-600 select-none`,children:u})]})},play:async({canvasElement:e,args:t})=>{let n=p(e),r=n.getByLabelText(`파일선택`);r.focus(),await f.keyboard(`{Escape}`),await u.keyDown(r,{key:`Enter`,isComposing:!0}),await f.keyboard(`{Enter}`),r.showPicker=()=>{throw new DOMException(`Blocked in cross-origin iframe`,`SecurityError`)};try{await f.keyboard(`{Enter}`)}finally{Reflect.deleteProperty(r,`showPicker`)}let i=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`showPicker`);i&&Reflect.deleteProperty(HTMLInputElement.prototype,`showPicker`);try{await f.keyboard(`{Enter}`)}finally{i&&Object.defineProperty(HTMLInputElement.prototype,"showPicker",i)}await u.change(r),await l(t.onChange).not.toHaveBeenCalled();let a=new File([`{"type":"FeatureCollection"}`],`roads.geojson`,{type:`application/geo+json`});await f.upload(r,a),await l(t.onChange).toHaveBeenCalledTimes(1),await l(n.getByText(`roads.geojson`)).toBeInTheDocument()}},g={...h,args:{disabled:!0},play:async({canvasElement:e})=>{let t=p(e).getByLabelText(`파일선택`);await l(t).toBeDisabled(),await u.keyDown(t,{key:`Enter`})}},_={args:{multiple:!0,resetOnChange:!1,children:`다중 파일선택`},render:function(e){let{children:t,onChange:n,...r}=e,[i,a]=(0,s.useState)(0),[l,u]=(0,s.useState)(``),d=e=>{n?.(e),a(e.length);let t=e[0];t&&u(t.name)},f=`선택한 파일 없음`;return i===1?f=l:i>1&&(f=`${l} 외 ${i-1}개 파일`),(0,c.jsxs)(`div`,{className:`flex items-center gap-x-2`,children:[(0,c.jsx)(o,{...r,onChange:d,children:t??`다중 파일선택`}),(0,c.jsx)(`span`,{className:`text-xs text-neutral-600 select-none`,children:f})]})},play:async({canvasElement:e,args:t})=>{let n=p(e),r=n.getByLabelText(`다중 파일선택`),i=[new File([`a`],`layer1.shp`,{type:`application/octet-stream`}),new File([`b`],`layer1.dbf`,{type:`application/octet-stream`})];await f.upload(r,i),await l(t.onChange).toHaveBeenCalledTimes(1),await l(n.getByText(`layer1.shp 외 1개 파일`)).toBeInTheDocument()}},v={args:{children:`폴더선택`},render:function(e){let{children:t,onChange:n,...r}=e,[i,a]=(0,s.useState)(``),l=e=>{n?.(e),e.length>0&&a(`총 ${e.length}개의 파일이 포함된 폴더가 선택되었습니다.`)},u=`선택한 폴더 없음`;return i.length>0&&(u=i),(0,c.jsxs)(`div`,{className:`flex items-center gap-x-2`,children:[(0,c.jsx)(o,{...r,type:`folder`,onKeyDown:e=>e.preventDefault(),onChange:l,children:t??`폴더선택`}),(0,c.jsx)(`span`,{className:`text-xs text-neutral-600 select-none`,children:u})]})},play:async({canvasElement:e})=>{p(e).getByLabelText(`폴더선택`).focus(),await f.keyboard(`{Enter}`)}},y={render:()=>(0,c.jsxs)(`div`,{className:`flex flex-col gap-3`,children:[(0,c.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,c.jsx)(o,{children:`파일선택 (기본값)`}),(0,c.jsx)(`span`,{className:`text-2xs text-neutral-500`,children:`Default`})]}),(0,c.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,c.jsx)(o,{size:`sm`,children:`파일선택 (sm)`}),(0,c.jsx)(`span`,{className:`text-2xs text-neutral-500`,children:`Small`})]}),(0,c.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,c.jsx)(o,{size:`md`,children:`파일선택 (md)`}),(0,c.jsx)(`span`,{className:`text-2xs text-neutral-500`,children:`Medium`})]}),(0,c.jsxs)(`div`,{className:`flex items-center gap-2`,children:[(0,c.jsx)(o,{size:`lg`,children:`파일선택 (lg)`}),(0,c.jsx)(`span`,{className:`text-2xs text-neutral-500`,children:`Large`})]})]})},b=[`Default`,`Disabled`,`Multiple`,`FolderSelect`,`Sizes`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const { children, onChange, ...rest } = args;
    const [selectedName, setSelectedName] = useState<string>('');

    const handleChange = (files: FileList) => {
      onChange?.(files);
      const first = files[0];
      if (first) {
        setSelectedName(first.name);
      }
    };

    let displayLabel = '선택한 파일 없음';
    if (selectedName.length > 0) {
      displayLabel = selectedName;
    }

    return (
      <div className="flex items-center gap-x-2">
        <FileInput {...rest} onChange={handleChange}>
          {children ?? '파일선택'}
        </FileInput>
        <span className="text-xs text-neutral-600 select-none">
          {displayLabel}
        </span>
      </div>
    );
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText<HTMLInputElement>('파일선택');

    // 1. 비대상 키 및 IME 조합 중 Enter 무시 분기
    input.focus();
    await userEvent.keyboard('{Escape}');
    await fireEvent.keyDown(input, { key: 'Enter', isComposing: true });

    // 2. 정상 showPicker() 호출 분기
    await userEvent.keyboard('{Enter}');

    // 3. showPicker() 예외 발생 시 catch -> input.click() 폴백 분기 (Line 63)
    input.showPicker = () => {
      throw new DOMException('Blocked in cross-origin iframe', 'SecurityError');
    };
    try {
      await userEvent.keyboard('{Enter}');
    } finally {
      Reflect.deleteProperty(input, 'showPicker');
    }

    // 4. 'showPicker' 미지원 브라우저 폴백 분기
    const showPickerDesc = Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'showPicker',
    );
    if (showPickerDesc) {
      Reflect.deleteProperty(HTMLInputElement.prototype, 'showPicker');
    }
    try {
      await userEvent.keyboard('{Enter}');
    } finally {
      if (showPickerDesc) {
        Object.defineProperty(
          HTMLInputElement.prototype,
          'showPicker',
          showPickerDesc,
        );
      }
    }

    // 5. 선택 파일이 비어있는 change 이벤트(files.length === 0) 무시 분기 (Line 88)
    await fireEvent.change(input);
    await expect(args.onChange).not.toHaveBeenCalled();

    // 6. 실제 파일 업로드 -> handleChange 및 resetOnChange=true 분기 실행
    const sampleFile = new File(
      ['{"type":"FeatureCollection"}'],
      'roads.geojson',
      {
        type: 'application/geo+json',
      },
    );
    await userEvent.upload(input, sampleFile);

    await expect(args.onChange).toHaveBeenCalledTimes(1);
    await expect(canvas.getByText('roads.geojson')).toBeInTheDocument();
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    disabled: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('파일선택');

    await expect(input).toBeDisabled();
    await fireEvent.keyDown(input, { key: 'Enter' });
  },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    multiple: true,
    resetOnChange: false,
    children: '다중 파일선택',
  },
  render: function Render(args) {
    const { children, onChange, ...rest } = args;
    const [fileCount, setFileCount] = useState<number>(0);
    const [firstName, setFirstName] = useState<string>('');

    const handleChange = (files: FileList) => {
      onChange?.(files);
      setFileCount(files.length);
      const first = files[0];
      if (first) {
        setFirstName(first.name);
      }
    };

    let displayText = '선택한 파일 없음';
    if (fileCount === 1) {
      displayText = firstName;
    } else if (fileCount > 1) {
      displayText = \`\${firstName} 외 \${fileCount - 1}개 파일\`;
    }

    return (
      <div className="flex items-center gap-x-2">
        <FileInput {...rest} onChange={handleChange}>
          {children ?? '다중 파일선택'}
        </FileInput>
        <span className="text-xs text-neutral-600 select-none">
          {displayText}
        </span>
      </div>
    );
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('다중 파일선택');

    const files = [
      new File(['a'], 'layer1.shp', { type: 'application/octet-stream' }),
      new File(['b'], 'layer1.dbf', { type: 'application/octet-stream' }),
    ];
    await userEvent.upload(input, files);

    await expect(args.onChange).toHaveBeenCalledTimes(1);
    await expect(
      canvas.getByText('layer1.shp 외 1개 파일'),
    ).toBeInTheDocument();
  },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    children: '폴더선택',
  },
  render: function Render(args) {
    const { children, onChange, ...rest } = args;
    const [folderInfo, setFolderInfo] = useState<string>('');

    const handleChange = (files: FileList) => {
      onChange?.(files);
      if (files.length > 0) {
        setFolderInfo(
          \`총 \${files.length}개의 파일이 포함된 폴더가 선택되었습니다.\`,
        );
      }
    };

    let displayText = '선택한 폴더 없음';
    if (folderInfo.length > 0) {
      displayText = folderInfo;
    }

    return (
      <div className="flex items-center gap-x-2">
        <FileInput
          {...rest}
          type="folder"
          onKeyDown={e => e.preventDefault()}
          onChange={handleChange}
        >
          {children ?? '폴더선택'}
        </FileInput>
        <span className="text-xs text-neutral-600 select-none">
          {displayText}
        </span>
      </div>
    );
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByLabelText('폴더선택');
    input.focus();
    await userEvent.keyboard('{Enter}');
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <FileInput>파일선택 (기본값)</FileInput>
        <span className="text-2xs text-neutral-500">Default</span>
      </div>
      <div className="flex items-center gap-2">
        <FileInput size="sm">파일선택 (sm)</FileInput>
        <span className="text-2xs text-neutral-500">Small</span>
      </div>
      <div className="flex items-center gap-2">
        <FileInput size="md">파일선택 (md)</FileInput>
        <span className="text-2xs text-neutral-500">Medium</span>
      </div>
      <div className="flex items-center gap-2">
        <FileInput size="lg">파일선택 (lg)</FileInput>
        <span className="text-2xs text-neutral-500">Large</span>
      </div>
    </div>
  ),
}`,...y.parameters?.docs?.source}}}})))()}x();export{h as Default,g as Disabled,v as FolderSelect,_ as Multiple,y as Sizes,b as __namedExportsOrder,m as default};