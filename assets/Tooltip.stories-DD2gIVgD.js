import{a as e,n as t}from"./rolldown-runtime-DkW27tQK.js";import{n,t as r}from"./runtime-C_luqans.js";import{g as i,n as a}from"./iframe-BmnYyKw6.js";import{t as o}from"./react-dom-B29t46MS.js";import{l as s,t as c}from"./utils-CXswP1E2.js";import{F as l,I as u,R as d,S as f,b as p,g as m,h,l as g,m as _,r as v,s as y,t as b,v as x,x as S,y as C}from"./useRenderElement-DxU9HmDi.js";import{n as w,t as T}from"./Button-zbT8arY_.js";import{n as ee,t as te}from"./useMergedRef-DuVF1Dwz.js";import{i as E,r as ne,t as re}from"./addEventListener-Cwo1omR2.js";import{d as ie,n as D,u as ae}from"./element-Dt5P5KtW.js";import{C as O,D as oe,Dt as se,Et as ce,G as le,N as k,Ot as A,P as j,S as ue,T as de,Tt as fe,W as pe,X as me,Y as he,_ as ge,a as _e,c as ve,ft as ye,g as be,gt as xe,h as Se,i as Ce,m as we,mt as Te,n as Ee,o as De,p as Oe,pt as ke,r as Ae,s as je,t as Me,w as Ne,wt as Pe,x as M}from"./usePortalContainer-DN3JBAhO.js";import{A as N,D as Fe,M as P,O as Ie,d as Le,f as F,n as Re,s as ze,t as Be,x as Ve}from"./useBaseUiId-By8-OQF-.js";import{n as He,r as Ue,t as We}from"./useTimeout-Ca0R3_EU.js";import{d as Ge,f as Ke,p as qe}from"./DirectionContext-BcvnWdo6.js";import{A as Je,M as Ye}from"./composite-BL39C24U.js";import{n as Xe,t as Ze}from"./useOpenChangeComplete-CDznBroE.js";import{a as Qe,c as $e,d as et,f as I,i as tt,l as nt,n as rt,o as it,p as at,r as ot,s as st,t as ct,u as lt}from"./safePolygon-CGEHbete.js";import{n as ut,t as dt}from"./usePopupHandleStore-BLmWji04.js";import{n as ft,t as pt}from"./useFocus-BxKP7kCl.js";function mt(e,t){e.current=t.current}function ht(e){let{children:t,delay:n,timeoutMs:r=0}=e,i=L.useRef(n),a=L.useRef(n),o=L.useRef(null),s=L.useRef(null),c=Ue();return p(()=>{if(a.current=n,!o.current){i.current=n;return}i.current={open:I(i.current,`open`),close:I(n,`close`)}},[n,o,i,a]),(0,_t.jsx)(vt.Provider,{value:L.useMemo(()=>({hasProvider:!0,delayRef:i,initialDelayRef:a,currentIdRef:o,timeoutMs:r,currentContextRef:s,timeout:c}),[r,c]),children:t})}function gt(e,t={open:!1}){let{open:n}=t,r=e.useState(`floatingId`),{currentIdRef:i,delayRef:a,timeoutMs:o,initialDelayRef:s,currentContextRef:c,hasProvider:l,timeout:u}=L.useContext(vt),[d,f]=L.useState(!1),m=L.useRef(n);return p(()=>{m.current=n},[n]),p(()=>{function t(){c.current?.setIsInstantPhase(!1),i.current=null,c.current=null,a.current=s.current,u.clear()}if(i.current&&!n&&i.current===r){if(f(!1),o){let n=r;return u.start(o,()=>{e.select(`open`)||i.current&&i.current!==n||t()}),()=>{(m.current||i.current!==n)&&u.clear()}}t()}},[n,r,i,a,o,s,c,u,e]),p(()=>{if(!n)return;let t=c.current,o=i.current;u.clear(),c.current={onOpenChange:e.setOpen,setIsInstantPhase:f},i.current=r,a.current={open:0,close:I(s.current,`close`)},o!==null&&o!==r?(f(!0),t?.setIsInstantPhase(!0),t?.onOpenChange(!1,N(Ve))):(f(!1),t?.setIsInstantPhase(!1))},[n,r,e,i,a,s,c,u]),p(()=>()=>{if(i.current===r){if(c.current=null,!m.current)return;i.current=null,mt(a,s),u.clear()}},[c,i,a,r,s,u]),L.useMemo(()=>({activeIdRef:i,hasProvider:l,delayRef:a,isInstantPhase:d}),[i,l,a,d])}var L,_t,vt;function yt(){return(yt=t((()=>{L=e(i(),1),He(),C(),at(),P(),F(),_t=a(),vt=L.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new We,currentIdRef:{current:null},currentContextRef:{current:null}})})))()}function bt(e,t){let n=null,r=null,i=!1;return{contextElement:e||void 0,getBoundingClientRect(){let a=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},o=t.axis===`x`||t.axis===`both`,s=t.axis===`y`||t.axis===`both`,c=[`mouseenter`,`mousemove`].includes(t.dataRef.current.openEvent?.type||``)&&t.pointerType!==`touch`,l=t.axis===`y`?a.width:0,u=t.axis===`x`?a.height:0,d=a.x,f=a.y;return n==null&&t.x&&o&&(n=a.x-t.x),r==null&&t.y&&s&&(r=a.y-t.y),d-=n||0,f-=r||0,(!i||c)&&(d=o&&t.x!=null?t.x:d,f=s&&t.y!=null?t.y:f),i=!0,{width:l,height:u,x:d,y:f,top:f,right:d+l,bottom:f+u,left:d}}}}function xt(e){return e!=null&&e.clientX!=null}function St(e,t={}){let{enabled:n=!0,axis:r=`both`}=t,i=e.useState(`open`),a=e.useState(`floatingElement`),o=e.useState(`domReferenceElement`),s=e.context.dataRef,c=R.useRef(!1),u=R.useRef(null),[d,p]=R.useState(),[m,h]=R.useState([]),g=f(t=>{e.set(`positionReference`,t)}),_=f((t,n,i)=>{c.current||(!s.current.openEvent||xt(s.current.openEvent))&&e.set(`positionReference`,bt(i??o,{x:t,y:n,axis:r,dataRef:s,pointerType:d}))}),v=f(e=>{i?u.current||(_(e.clientX,e.clientY,e.currentTarget),h([])):_(e.clientX,e.clientY,e.currentTarget)}),y=Ye(d)?a:i;R.useEffect(()=>{if(!n){g(o);return}if(!y)return;function e(){u.current?.(),u.current=null}let t=l(a);function r(t){let n=qe(t);Ke(a,n)?e():_(t.clientX,t.clientY)}return!s.current.openEvent||xt(s.current.openEvent)?u.current=re(t,`mousemove`,r):g(o),e},[y,n,a,s,o,e,_,g,m]),R.useEffect(()=>()=>{e.set(`positionReference`,null)},[e]),R.useEffect(()=>{n&&!a&&(c.current=!1)},[n,a]),R.useEffect(()=>{!n&&i&&(c.current=!0)},[n,i]);let b=R.useMemo(()=>{function e(e){p(e.pointerType)}return{onPointerDown:e,onPointerEnter:e,onMouseMove:v,onMouseEnter:v}},[v]);return R.useMemo(()=>n?{reference:b,trigger:b}:{},[n,b])}var R;function Ct(){return(Ct=t((()=>{R=e(i(),1),S(),u(),D(),Je()})))()}function z(e){let t=wt.useContext(Tt);if(t===void 0&&!e)throw Error(_(72));return t}var wt,Tt;function B(){return(B=t((()=>{h(),wt=e(i(),1),Tt=wt.createContext(void 0)})))()}function Et(e,t,n,r=!1){return{...nt(t,n,r),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:`none`,disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function Dt(e){return{popupRef:Ot.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var Ot,kt,At;function jt(){return(jt=t((()=>{Ot=e(i(),1),fe(),P(),F(),M(),lt(),we(),kt={...et,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},At=class extends Pe{constructor(e,t,n){let r=new Oe;super(Et(e,r,t,n),Dt(r),kt)}setOpen=(e,t)=>{ge(this,e,t,{extraState:{openChangeReason:t.reason}})};cancelPendingOpen(e){this.state.floatingRootContext.dispatchOpenChange(!1,N(Ie,e))}}})))()}function Mt({store:e,disabled:t,trackCursorAxis:n}){let r=e.useState(`floatingRootContext`),i=j(r,{enabled:!t,referencePress:()=>e.select(`closeOnClick`)}),a=St(r,{enabled:!t&&n!==`none`,axis:n===`none`?void 0:n}),o=Nt.useMemo(()=>x(a.reference,i.reference),[a.reference,i.reference]);return Ne(e,{activeTriggerProps:o,inactiveTriggerProps:o,popupProps:i.floating??y}),null}var Nt,Pt,Ft;function It(){return(It=t((()=>{Nt=e(i(),1),A(),g(),C(),B(),Ct(),k(),P(),M(),m(),jt(),F(),Pt=a(),Ft=ce(function(e){let{disabled:t=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:a=`none`,actionsRef:o,onOpenChange:s,onOpenChangeComplete:c,handle:l,triggerId:u,defaultTriggerId:d=null,children:f}=e,m=de((e,t)=>new At({open:n,openProp:r,activeTriggerId:d,triggerIdProp:u},e,t));m.useControlledProp(`openProp`,r),m.useControlledProp(`triggerIdProp`,u),m.useContextCallback(`onOpenChange`,s),m.useContextCallback(`onOpenChangeComplete`,c);let h=m.useState(`open`),g=!t&&h,_=m.useState(`activeTriggerId`),v=m.useState(`mounted`),y=m.useState(`payload`);m.useSyncedValues({trackCursorAxis:a,disableHoverablePopup:i,disabled:t}),ue(m,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:b,transitionStatus:x}=O(g,m),S=m.useState(`isInstantPhase`),C=m.useState(`instantType`),w=m.useState(`lastOpenChangeReason`),T=Nt.useRef(null);p(()=>{h&&t&&m.setOpen(!1,N(ze))},[h,t,m]),p(()=>{x===`ending`&&w===`none`||x!==`ending`&&S?(C!==`delay`&&(T.current=C),m.set(`instantType`,`delay`)):T.current!==null&&(m.set(`instantType`,T.current),T.current=null)},[x,S,w,C,m]),p(()=>{g&&(_??m.set(`payload`,void 0))},[m,_,g]),Nt.useImperativeHandle(o,()=>({unmount:b,close:()=>m.setOpen(!1,N(Le))}),[b,m]);let ee=g||v||!t&&a!==`none`;return(0,Pt.jsxs)(Tt.Provider,{value:m,children:[l&&(0,Pt.jsx)(be,{handle:l,store:m}),ee&&(0,Pt.jsx)(Mt,{store:m,disabled:t,trackCursorAxis:a}),typeof f==`function`?f({payload:y}):f]})})})))()}function Lt(){return Rt.useContext(zt)}var Rt,zt;function Bt(){return(Bt=t((()=>{Rt=e(i(),1),zt=Rt.createContext(void 0)})))()}function Vt(e){let t=qe(e);return d(t)?t:null}var Ht,Ut,Wt;function Gt(){return(Gt=t((()=>{h(),Ht=e(i(),1),u(),A(),He(),ne(),B(),ye(),b(),dt(),M(),Be(),Bt(),ct(),yt(),pt(),ot(),D(),Je(),P(),F(),st(),at(),ae(),Ut=`data-base-ui-tooltip-trigger`,Wt=se(function(e,t){let{render:n,className:r,style:i,handle:a,payload:o,disabled:s,delay:c,closeOnClick:l=!0,closeDelay:u,id:d,...f}=e,p=z(!0),m=ut(a)??p;if(!m)throw Error(_(82));let h=Re(d),g=m.useState(`isTriggerActive`,h),y=m.useState(`isOpenedByTrigger`,h),b=m.useState(`floatingRootContext`),x=Ht.useRef(null),S=u??0,{registerTrigger:C,isMountedByThisTrigger:w}=oe(h,x,m,{payload:o,closeOnClick:l,closeDelay:S}),T=Lt(),{activeIdRef:ee,delayRef:te,isInstantPhase:ne,hasProvider:re}=gt(b,{open:y}),D=$e(b);m.useSyncedValue(`isInstantPhase`,ne);let ae=m.useState(`disabled`),O=s??ae,se=E(O),ce=m.useState(`trackCursorAxis`),le=m.useState(`disableHoverablePopup`),k=Ht.useRef(!1),A=Ue(),j=Ht.useRef(void 0);function ue(){return re&&ee.current!=null?0:c??T??600}function de(e){let t=x.current;if(!t||!e)return!1;let n=Ge(e,`[${Ut}]`);return n!==null&&n!==t&&Ke(t,n)}function fe(e){let t=de(e);return k.current=t,t&&(D.openChangeTimeout.clear(),D.restTimeout.clear(),D.restTimeoutPending=!1,A.clear()),t}let pe=tt(b,{enabled:!O,mouseOnly:!0,move:!1,handleClose:!le&&ce!==`both`?rt():null,restMs:ue,delay(){return u==null&&re?{close:I(te.current,`close`)}:{close:S}},triggerElementRef:x,isActiveTrigger:g,isClosing:()=>m.select(`transitionStatus`)===`ending`,shouldOpen(){return!k.current}}),me=ft(b,{enabled:!O}).reference,he=e=>{let t=k.current,n=Vt(e),r=fe(n),i=x.current,a=i&&n&&Ke(i,n);if(r&&m.select(`open`)&&m.select(`lastOpenChangeReason`)===`trigger-hover`){m.setOpen(!1,N(Fe,e));return}if(t&&!r&&a&&!se.current&&!m.select(`open`)&&i&&Ye(j.current)){let t=()=>{!k.current&&!se.current&&!m.select(`open`)&&m.setOpen(!0,N(Fe,e,i))},n=ue();n===0?(A.clear(),t()):A.start(n,t)}},ge=m.useState(`appliedTriggerProps`,w||ce!==`none`);return v(`button`,e,{state:{open:y},ref:[t,C,x],props:[pe,me,ge,{onMouseOver(e){he(e.nativeEvent)},onFocus(e){de(Vt(e.nativeEvent))&&e.preventBaseUIHandler()},onMouseLeave(){k.current=!1,A.clear(),j.current=void 0},onPointerEnter(e){j.current=e.pointerType},onPointerDown(e){j.current=e.pointerType,m.set(`closeOnClick`,l),l&&!m.select(`open`)&&m.cancelPendingOpen(e.nativeEvent)},onClick(e){l&&!m.select(`open`)&&m.cancelPendingOpen(e.nativeEvent)},id:h,[ie]:O?``:void 0,[Ut]:O?void 0:``},f],stateAttributesMapping:xe})})})))()}function Kt(){let e=qt.useContext(Jt);if(e===void 0)throw Error(_(70));return e}var qt,Jt;function Yt(){return(Yt=t((()=>{h(),qt=e(i(),1),Jt=qt.createContext(void 0)})))()}var Xt,Zt,Qt,$t;function en(){return(en=t((()=>{Xt=e(i(),1),Zt=e(o(),1),pe(),Qt=a(),$t=Xt.forwardRef(function(e,t){let{children:n,container:r,className:i,render:a,style:o,...s}=e,{node:c,subtree:l}=le({container:r,ref:t,componentProps:e,elementProps:s});return!l&&!c?null:(0,Qt.jsxs)(Xt.Fragment,{children:[l,c&&Zt.createPortal(n,c)]})})})))()}var tn,nn,rn;function an(){return(an=t((()=>{tn=e(i(),1),B(),Yt(),en(),nn=a(),rn=tn.forwardRef(function(e,t){let{keepMounted:n=!1,...r}=e;return z().useState(`mounted`)||n?(0,nn.jsx)(Jt.Provider,{value:n,children:(0,nn.jsx)($t,{ref:t,...r})}):null})})))()}function on(){let e=sn.useContext(cn);if(e===void 0)throw Error(_(71));return e}var sn,cn;function ln(){return(ln=t((()=>{h(),sn=e(i(),1),cn=sn.createContext(void 0)})))()}var un,dn,fn;function pn(){return(pn=t((()=>{un=e(i(),1),B(),ln(),je(),Yt(),me(),Ae(),dn=a(),fn=un.forwardRef(function(e,t){let{render:n,className:r,anchor:i,positionMethod:a=`absolute`,side:o=`top`,align:s=`center`,sideOffset:c=0,alignOffset:l=0,collisionBoundary:u=`clipping-ancestors`,collisionPadding:d=5,arrowPadding:f=5,sticky:p=!1,disableAnchorTracking:m=!1,collisionAvoidance:h=he,style:g,..._}=e,v=z(),y=Kt(),b=v.useState(`open`),x=v.useState(`mounted`),S=v.useState(`trackCursorAxis`),C=v.useState(`disableHoverablePopup`),w=v.useState(`floatingRootContext`),T=v.useState(`instantType`),ee=v.useState(`transitionStatus`),te=v.useState(`adaptiveOrigin`),E=ve({anchor:i,positionMethod:a,floatingRootContext:w,mounted:x,side:o,sideOffset:c,align:s,alignOffset:l,collisionBoundary:u,collisionPadding:d,sticky:p,arrowPadding:f,disableAnchorTracking:m,keepMounted:y,collisionAvoidance:h,adaptiveOrigin:te}),ne=un.useMemo(()=>({open:b,side:E.side,align:E.align,anchorHidden:E.anchorHidden,instant:S===`none`?T:`tracking-cursor`}),[b,E.side,E.align,E.anchorHidden,S,T]),re=Ce(e,ne,{styles:E.positionerStyles,transitionStatus:ee,props:_,refs:[t,v.useStateSetter(`positionerElement`)],hidden:!x,inert:!b||S===`both`||C});return(0,dn.jsx)(cn.Provider,{value:E,children:re})})})))()}var mn,hn;function gn(){return(gn=t((()=>{mn=e(i(),1),B(),ln(),ye(),Ze(),b(),De(),Qe(),M(),hn=mn.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=z(),{side:s,align:c}=on(),l=o.useState(`open`),u=o.useState(`instantType`),d=o.useState(`transitionStatus`),f=o.useState(`popupProps`),p=o.useState(`floatingRootContext`),m=o.useState(`disabled`),h=o.useState(`closeDelay`);Xe({open:l,ref:o.context.popupRef,onComplete(){l&&o.context.onOpenChangeComplete?.(!0)}}),it(p,{enabled:!m,closeDelay:h});let g=o.useStateSetter(`popupElement`);return v(`div`,e,{state:{open:l,side:s,align:c,instant:u,transitionStatus:d},ref:[t,o.context.popupRef,g],props:[Se,f,_e(d),a],stateAttributesMapping:Te})})})))()}var _n,vn;function yn(){return(yn=t((()=>{_n=e(i(),1),ln(),ye(),b(),B(),vn=_n.forwardRef(function(e,t){let{render:n,className:r,style:i,...a}=e,o=z(),{arrowRef:s,side:c,align:l,arrowUncentered:u,arrowStyles:d}=on(),f={open:o.useState(`open`),side:c,align:l,uncentered:u,instant:o.useState(`instantType`)};return v(`div`,e,{state:f,ref:[t,s],props:[{style:d,"aria-hidden":!0},a],stateAttributesMapping:ke})})})))()}var bn,xn,Sn;function Cn(){return(Cn=t((()=>{bn=e(i(),1),yt(),Bt(),xn=a(),Sn=function(e){let{delay:t,closeDelay:n,timeout:r=400}=e,i=bn.useMemo(()=>({open:t,close:n}),[t,n]);return(0,xn.jsx)(zt.Provider,{value:t,children:(0,xn.jsx)(ht,{delay:i,timeoutMs:r,children:e.children})})}})))()}function wn({delay:e=0,...t}){return(0,G.jsx)(Sn,{delay:e,...t})}function V(e){let{container:t,containerRef:n}=Ee(),r=(0,W.useMemo)(()=>({container:t,registerTriggerNode:n}),[t,n]);return(0,G.jsx)(On.Provider,{value:r,children:(0,G.jsx)(Ft,{...e})})}function H({ref:e,...t}){let n=(0,W.useContext)(On),r=ee(n?.registerTriggerNode,e);return(0,G.jsx)(Wt,{"data-slot":`tooltip-trigger`,ref:r,...t})}function U({className:e,side:t=`top`,sideOffset:n=6,align:r=`center`,alignOffset:i=0,container:a,showArrow:o=!0,children:s,...l}){let u=(0,W.useContext)(On),d=a===void 0?u?.container:a;return(0,G.jsx)(rn,{container:d,children:(0,G.jsx)(fn,{align:r,alignOffset:i,side:t,sideOffset:n,className:`isolate z-50 areo-root`,children:(0,G.jsxs)(hn,{"data-slot":`tooltip-content`,className:c(`inline-flex w-fit max-w-xs origin-(--transform-origin) items-center gap-x-1.5 gap-y-1.5 rounded-tl-md rounded-tr-md rounded-br-md rounded-bl-md bg-black pt-1.5 pr-3 pb-1.5 pl-3 font-sans text-xs text-white shadow-md`,`data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95`,`data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95`,`data-[side=bottom]:slide-in-from-top-1 data-[side=left]:slide-in-from-right-1 data-[side=right]:slide-in-from-left-1 data-[side=top]:slide-in-from-bottom-1`,`has-data-[slot=kbd]:pr-1.5`,Dn,e),...l,children:[s,o&&(0,G.jsx)(vn,{className:`pointer-events-none h-2 w-2 rotate-45 rounded-tl-[1px] rounded-tr-[1px] rounded-br-[1px] rounded-bl-[1px] bg-black data-[side=bottom]:-top-1 data-[side=left]:-right-1 data-[side=right]:-left-1 data-[side=top]:-bottom-1`})]})})})}function Tn({className:e,...t}){return(0,G.jsx)(`kbd`,{"data-slot":`kbd`,className:c(En,e),...t})}var W,G,En,Dn,On;function kn(){return(kn=t((()=>{W=i(),Cn(),It(),Gt(),an(),pn(),gn(),yn(),te(),Me(),s(),G=a(),En=`inline-flex h-4.75 min-w-4.75 items-center justify-center rounded-tl-[3px] rounded-tr-[3px] rounded-bl-[3px] rounded-br-[3px] border-t border-l border-r border-b-2 border-white/25 border-b-white/45 bg-white/15 pl-1.5 pr-1.5 font-sans text-2xs leading-none font-medium text-white shadow-[0_1px_1px_rgba(0,0,0,0.35)]`,Dn=[`**:data-[slot=kbd]:inline-flex **:data-[slot=kbd]:h-4.75 **:data-[slot=kbd]:min-w-4.75`,`**:data-[slot=kbd]:items-center **:data-[slot=kbd]:justify-center`,`**:data-[slot=kbd]:rounded-tl-[3px] **:data-[slot=kbd]:rounded-tr-[3px] **:data-[slot=kbd]:rounded-bl-[3px] **:data-[slot=kbd]:rounded-br-[3px] **:data-[slot=kbd]:border-t **:data-[slot=kbd]:border-l **:data-[slot=kbd]:border-r **:data-[slot=kbd]:border-b-2`,`**:data-[slot=kbd]:border-white/25 **:data-[slot=kbd]:border-b-white/45 **:data-[slot=kbd]:bg-white/15`,`**:data-[slot=kbd]:pl-1.5 **:data-[slot=kbd]:pr-1.5 **:data-[slot=kbd]:font-sans **:data-[slot=kbd]:text-2xs **:data-[slot=kbd]:leading-none **:data-[slot=kbd]:font-medium **:data-[slot=kbd]:text-white`,`**:data-[slot=kbd]:shadow-[0_1px_1px_rgba(0,0,0,0.35)]`].join(` `),On=(0,W.createContext)(null)})))()}var K,q,J,An,jn,Mn,Y,X,Z,Q,$,Nn;function Pn(){return(Pn=t((()=>{r(),It(),w(),kn(),K=a(),n(),{expect:q,screen:J,userEvent:An,within:jn}=__STORYBOOK_MODULE_TEST__,Mn={title:`Components/Tooltip`,component:U,tags:[`autodocs`],decorators:[e=>(0,K.jsx)(wn,{children:(0,K.jsx)(`div`,{className:`flex min-h-75 w-full items-center justify-center p-12`,children:(0,K.jsx)(e,{})})})],argTypes:{side:{control:`select`,options:[`top`,`bottom`,`left`,`right`],description:`툴팁이 노출될 방향`},align:{control:`select`,options:[`start`,`center`,`end`],description:`트리거 기준 정렬 방식`},sideOffset:{control:`number`,description:`트리거와의 거리 간격 (px)`},showArrow:{control:`boolean`,description:`화살표 노출 여부`}}},Y={args:{side:`top`,sideOffset:6,showArrow:!0},render:e=>(0,K.jsxs)(V,{children:[(0,K.jsx)(H,{render:(0,K.jsx)(T,{variant:`outline-secondary`,children:`마우스를 올려보세요`})}),(0,K.jsx)(U,{...e,children:`간단한 툴팁 메시지입니다.`})]}),play:async({canvasElement:e})=>{let t=jn(e).getByRole(`button`,{name:`마우스를 올려보세요`});await An.hover(t),await q(await J.findByText(`간단한 툴팁 메시지입니다.`)).toBeInTheDocument()}},X={render:()=>(0,K.jsxs)(`div`,{className:`flex flex-wrap items-center justify-center gap-6`,children:[(0,K.jsxs)(V,{children:[(0,K.jsx)(H,{render:(0,K.jsx)(T,{variant:`outline-secondary`,children:`Top`})}),(0,K.jsx)(U,{side:`top`,children:`Top 방향 툴팁`})]}),(0,K.jsxs)(V,{children:[(0,K.jsx)(H,{render:(0,K.jsx)(T,{variant:`outline-secondary`,children:`Bottom`})}),(0,K.jsx)(U,{side:`bottom`,children:`Bottom 방향 툴팁`})]}),(0,K.jsxs)(V,{children:[(0,K.jsx)(H,{render:(0,K.jsx)(T,{variant:`outline-secondary`,children:`Left`})}),(0,K.jsx)(U,{side:`left`,children:`Left 방향 툴팁`})]}),(0,K.jsxs)(V,{children:[(0,K.jsx)(H,{render:(0,K.jsx)(T,{variant:`outline-secondary`,children:`Right`})}),(0,K.jsx)(U,{side:`right`,children:`Right 방향 툴팁`})]})]})},Z={args:{side:`top`,showArrow:!1},render:e=>(0,K.jsxs)(`div`,{className:`flex items-center gap-4`,children:[(0,K.jsxs)(V,{children:[(0,K.jsx)(H,{render:(0,K.jsx)(T,{variant:`primary`,children:`화살표 없음`})}),(0,K.jsx)(U,{...e,container:document.body,children:`화살표가 제거된 미니멀 툴팁`})]}),(0,K.jsxs)(Ft,{children:[(0,K.jsx)(H,{render:(0,K.jsx)(T,{variant:`outline-secondary`,children:`컨텍스트 외부`})}),(0,K.jsx)(U,{side:`bottom`,children:`컨텍스트 없는 툴팁`})]})]}),play:async({canvasElement:e})=>{let t=jn(e).getByRole(`button`,{name:`화살표 없음`});await An.hover(t),await q(await J.findByText(`화살표가 제거된 미니멀 툴팁`)).toBeInTheDocument()}},Q={render:()=>(0,K.jsxs)(V,{children:[(0,K.jsx)(H,{render:(0,K.jsx)(T,{variant:`primary`,children:`저장`})}),(0,K.jsxs)(U,{side:`top`,children:[(0,K.jsx)(`span`,{children:`변경사항 저장`}),(0,K.jsxs)(`span`,{className:`inline-flex items-center gap-1`,children:[(0,K.jsx)(Tn,{children:`⌘`}),(0,K.jsx)(`span`,{children:`+`}),(0,K.jsx)(Tn,{children:`S`})]})]})]}),play:async({canvasElement:e})=>{let t=jn(e).getByRole(`button`,{name:`저장`});await An.hover(t),await q(await J.findByText(`⌘`)).toBeInTheDocument(),await q(J.getByText(`S`)).toBeInTheDocument()}},$={render:()=>(0,K.jsxs)(`div`,{className:`flex items-center gap-6`,children:[(0,K.jsx)(wn,{delay:0,children:(0,K.jsxs)(V,{children:[(0,K.jsx)(H,{render:(0,K.jsx)(T,{variant:`outline-secondary`,children:`즉시 노출 (0ms)`})}),(0,K.jsx)(U,{side:`top`,children:`즉시 나타납니다.`})]})}),(0,K.jsx)(wn,{delay:500,children:(0,K.jsxs)(V,{children:[(0,K.jsx)(H,{render:(0,K.jsx)(T,{variant:`outline-secondary`,children:`지연 노출 (500ms)`})}),(0,K.jsx)(U,{side:`top`,children:`0.5초 뒤에 나타납니다.`})]})})]})},Nn=[`Default`,`Sides`,`WithoutArrow`,`WithShortcut`,`InstantAndDelayed`],Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'top',
    sideOffset: 6,
    showArrow: true,
  },
  render: args => (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button variant="outline-secondary">마우스를 올려보세요</Button>
        }
      />
      <TooltipContent {...args}>간단한 툴팁 메시지입니다.</TooltipContent>
    </Tooltip>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: '마우스를 올려보세요' });

    await userEvent.hover(trigger);
    await expect(
      await screen.findByText('간단한 툴팁 메시지입니다.'),
    ).toBeInTheDocument();
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex flex-wrap items-center justify-center gap-6">
      <Tooltip>
        <TooltipTrigger
          render={<Button variant="outline-secondary">Top</Button>}
        />
        <TooltipContent side="top">Top 방향 툴팁</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger
          render={<Button variant="outline-secondary">Bottom</Button>}
        />
        <TooltipContent side="bottom">Bottom 방향 툴팁</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger
          render={<Button variant="outline-secondary">Left</Button>}
        />
        <TooltipContent side="left">Left 방향 툴팁</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger
          render={<Button variant="outline-secondary">Right</Button>}
        />
        <TooltipContent side="right">Right 방향 툴팁</TooltipContent>
      </Tooltip>
    </div>
  ),
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    side: 'top',
    showArrow: false,
  },
  render: args => (
    <div className="flex items-center gap-4">
      <Tooltip>
        <TooltipTrigger
          render={<Button variant="primary">화살표 없음</Button>}
        />
        <TooltipContent {...args} container={document.body}>
          화살표가 제거된 미니멀 툴팁
        </TooltipContent>
      </Tooltip>

      <TooltipPrimitive.Root>
        <TooltipTrigger
          render={<Button variant="outline-secondary">컨텍스트 외부</Button>}
        />
        <TooltipContent side="bottom">컨텍스트 없는 툴팁</TooltipContent>
      </TooltipPrimitive.Root>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: '화살표 없음' });

    await userEvent.hover(trigger);
    await expect(
      await screen.findByText('화살표가 제거된 미니멀 툴팁'),
    ).toBeInTheDocument();
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Tooltip>
      <TooltipTrigger render={<Button variant="primary">저장</Button>} />
      <TooltipContent side="top">
        <span>변경사항 저장</span>
        <span className="inline-flex items-center gap-1">
          <TooltipKbd>⌘</TooltipKbd>
          <span>+</span>
          <TooltipKbd>S</TooltipKbd>
        </span>
      </TooltipContent>
    </Tooltip>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole('button', { name: '저장' });

    await userEvent.hover(trigger);
    await expect(await screen.findByText('⌘')).toBeInTheDocument();
    await expect(screen.getByText('S')).toBeInTheDocument();
  },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="flex items-center gap-6">
      <TooltipProvider delay={0}>
        <Tooltip>
          <TooltipTrigger
            render={
              <Button variant="outline-secondary">즉시 노출 (0ms)</Button>
            }
          />
          <TooltipContent side="top">즉시 나타납니다.</TooltipContent>
        </Tooltip>
      </TooltipProvider>

      <TooltipProvider delay={500}>
        <Tooltip>
          <TooltipTrigger
            render={
              <Button variant="outline-secondary">지연 노출 (500ms)</Button>
            }
          />
          <TooltipContent side="top">0.5초 뒤에 나타납니다.</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </div>
  ),
}`,...$.parameters?.docs?.source}}}})))()}Pn();export{Y as Default,$ as InstantAndDelayed,X as Sides,Q as WithShortcut,Z as WithoutArrow,Nn as __namedExportsOrder,Mn as default};