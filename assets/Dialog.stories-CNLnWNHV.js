import{a as e,n as t,t as n}from"./rolldown-runtime-DkW27tQK.js";import{n as r,t as i}from"./runtime-C_luqans.js";import{g as a,n as o}from"./iframe-CAwqXhyQ.js";import{t as s}from"./react-dom-ks_PSezU.js";import{dt as c,l,t as u,ut as d}from"./utils-CXswP1E2.js";import{n as f,t as p}from"./Button-CksHjWky.js";import{o as m,s as h}from"./Select-KMF_Nsd-.js";import{a as g,b as _,m as ee}from"./icons-c5jB4rrG.js";import{n as te,t as ne}from"./useMergedRef-CVT4bH5D.js";import{n as re,t as ie}from"./CircularProgress-SAIw0Yr1.js";import{a as ae,i as oe,n as se,o as ce,r as le,t as ue}from"./NewWindow-CEYUUYnG.js";import{n as de,t as fe}from"./resizable-DLGdtL5M.js";var pe=n(((e,t)=>{t.exports=`SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`})),me=n(((e,t)=>{var n=pe();function r(){}function i(){}i.resetWarningCache=r,t.exports=function(){function e(e,t,r,i,a,o){if(o!==n){var s=Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");throw s.name=`Invariant Violation`,s}}e.isRequired=e;function t(){return e}var a={array:e,bigint:e,bool:e,func:e,number:e,object:e,string:e,symbol:e,any:e,arrayOf:t,element:e,elementType:e,instanceOf:t,node:e,objectOf:t,oneOf:t,oneOfType:t,shape:t,exact:t,checkPropTypes:i,resetWarningCache:r};return a.PropTypes=a,a}})),he=n(((e,t)=>{t.exports=me()()}));function ge(e,t){for(let n=0,r=e.length;n<r;n++)if(t.apply(t,[e[n],n,e]))return e[n]}function _e(e){return typeof e==`function`||Object.prototype.toString.call(e)===`[object Function]`}function v(e){return typeof e==`number`&&!isNaN(e)}function y(e){return parseInt(e,10)}function b(e,t,n){if(e[t])return Error(`Invalid prop ${t} passed to ${n} - do not set this, set it on the child.`)}function ve(e=`transform`){if(typeof window>`u`)return``;let t=window.document?.documentElement?.style;if(!t||e in t)return``;for(let n=0;n<We.length;n++)if(ye(e,We[n])in t)return We[n];return``}function ye(e,t){return t?`${t}${x(e)}`:e}function x(e){let t=``,n=!0;for(let r=0;r<e.length;r++)n?(t+=e[r].toUpperCase(),n=!1):e[r]===`-`?n=!0:t+=e[r];return t}function be(e,t){Ke||=ge([`matches`,`webkitMatchesSelector`,`mozMatchesSelector`,`msMatchesSelector`,`oMatchesSelector`],function(t){return _e(e[t])})??``;let n=e[Ke];return _e(n)?!!n.call(e,t):!1}function xe(e,t,n){let r=e;do{if(be(r,t))return!0;if(r===n)return!1;r=r.parentNode}while(r);return!1}function Se(e,t,n,r){if(!e)return;let i={capture:!0,...r},a=n;e.addEventListener?e.addEventListener(t,a,i):e.attachEvent?e.attachEvent(`on`+t,a):e[`on`+t]=a}function S(e,t,n,r){if(!e)return;let i={capture:!0,...r},a=n;e.removeEventListener?e.removeEventListener(t,a,i):e.detachEvent?e.detachEvent(`on`+t,a):e[`on`+t]=null}function Ce(e){let t=e.clientHeight,n=e.ownerDocument.defaultView.getComputedStyle(e);return t+=y(n.borderTopWidth),t+=y(n.borderBottomWidth),t}function C(e){let t=e.clientWidth,n=e.ownerDocument.defaultView.getComputedStyle(e);return t+=y(n.borderLeftWidth),t+=y(n.borderRightWidth),t}function we(e){let t=e.clientHeight,n=e.ownerDocument.defaultView.getComputedStyle(e);return t-=y(n.paddingTop),t-=y(n.paddingBottom),t}function w(e){let t=e.clientWidth,n=e.ownerDocument.defaultView.getComputedStyle(e);return t-=y(n.paddingLeft),t-=y(n.paddingRight),t}function Te(e,t,n){let r=t===t.ownerDocument.body?{left:0,top:0}:t.getBoundingClientRect();return{x:(e.clientX+t.scrollLeft-r.left)/n,y:(e.clientY+t.scrollTop-r.top)/n}}function T(e,t){let n=Ee(e,t,`px`);return{[ye(`transform`,Ge)]:n}}function E(e,t){return Ee(e,t,``)}function Ee({x:e,y:t},n,r){let i=`translate(${e}${r},${t}${r})`;return n&&(i=`translate(${`${typeof n.x==`string`?n.x:n.x+r}`}, ${`${typeof n.y==`string`?n.y:n.y+r}`})`+i),i}function De(e,t){return e.targetTouches&&ge(e.targetTouches,e=>t===e.identifier)||e.changedTouches&&ge(e.changedTouches,e=>t===e.identifier)}function Oe(e){if(e.targetTouches&&e.targetTouches[0])return e.targetTouches[0].identifier;if(e.changedTouches&&e.changedTouches[0])return e.changedTouches[0].identifier}function ke(){return typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}function D(e,t){if(!e)return;let n=e.getElementById(`react-draggable-style-el`);if(!n){n=e.createElement(`style`),n.type=`text/css`,n.id=`react-draggable-style-el`;let r=t??ke();r&&n.setAttribute(`nonce`,r),n.innerHTML=`.react-draggable-transparent-selection *::-moz-selection {all: inherit;}
`,n.innerHTML+=`.react-draggable-transparent-selection *::selection {all: inherit;}
`,e.getElementsByTagName(`head`)[0].appendChild(n)}e.body&&O(e.body,`react-draggable-transparent-selection`)}function Ae(e){window.requestAnimationFrame?window.requestAnimationFrame(()=>{je(e)}):je(e)}function je(e){if(e)try{e.body&&Me(e.body,`react-draggable-transparent-selection`);let t=e.selection;if(t)t.empty();else{let t=(e.defaultView||window).getSelection();t&&t.type!==`Caret`&&t.removeAllRanges()}}catch{}}function O(e,t){e.classList?e.classList.add(t):e.className.match(RegExp(`(?:^|\\s)${t}(?!\\S)`))||(e.className+=` ${t}`)}function Me(e,t){e.classList?e.classList.remove(t):e.className=e.className.replace(RegExp(`(?:^|\\s)${t}(?!\\S)`,`g`),``)}function Ne(e,t,n){if(!e.props.bounds)return[t,n];let{bounds:r}=e.props;r=typeof r==`string`?r:ze(r);let i=Be(e);if(typeof r==`string`){let{ownerDocument:e}=i,t=e.defaultView;if(!t)throw Error(`Cannot resolve the owner window of the draggable node.`);let n;if(n=r===`parent`?i.parentNode:i.getRootNode().querySelector(r),!(n instanceof t.HTMLElement))throw Error(`Bounds selector "`+r+`" could not find an element.`);let a=n,o=t.getComputedStyle(i),s=t.getComputedStyle(a);r={left:-i.offsetLeft+y(s.paddingLeft)+y(o.marginLeft),top:-i.offsetTop+y(s.paddingTop)+y(o.marginTop),right:w(a)-C(i)-i.offsetLeft+y(s.paddingRight)-y(o.marginRight),bottom:we(a)-Ce(i)-i.offsetTop+y(s.paddingBottom)-y(o.marginBottom)}}return v(r.right)&&(t=Math.min(t,r.right)),v(r.bottom)&&(n=Math.min(n,r.bottom)),v(r.left)&&(t=Math.max(t,r.left)),v(r.top)&&(n=Math.max(n,r.top)),[t,n]}function Pe(e,t,n){return[Math.round(t/e[0])*e[0],Math.round(n/e[1])*e[1]]}function Fe(e){return e.props.axis===`both`||e.props.axis===`x`}function Ie(e){return e.props.axis===`both`||e.props.axis===`y`}function Le(e,t,n){let r=typeof t==`number`?De(e,t):null;if(typeof t==`number`&&!r)return null;let i=Be(n),a=n.props.offsetParent||i.offsetParent||i.ownerDocument.body;return Te(r||e,a,n.props.scale)}function Re(e,t,n){let r=!v(e.lastX),i=Be(e);return r?{node:i,deltaX:0,deltaY:0,lastX:t,lastY:n,x:t,y:n}:{node:i,deltaX:t-e.lastX,deltaY:n-e.lastY,lastX:e.lastX,lastY:e.lastY,x:t,y:n}}function k(e,t){let n=e.props.scale;return{node:t.node,x:e.state.x+t.deltaX/n,y:e.state.y+t.deltaY/n,deltaX:t.deltaX/n,deltaY:t.deltaY/n,lastX:e.state.x,lastY:e.state.y}}function ze(e){return{left:e.left,top:e.top,right:e.right,bottom:e.bottom}}function Be(e){let t=e.findDOMNode();if(!t)throw Error(`<DraggableCore>: Unmounted during event!`);return t}var A,j,Ve,He,M,Ue,We,Ge,Ke,N,P,F,I,qe;function Je(){return(Je=t((()=>{A=e(a(),1),j=e(he(),1),Ve=e(s(),1),c(),He=e(a(),1),M=e(he(),1),Ue=e(s(),1),We=[`Moz`,`Webkit`,`O`,`ms`],Ge=ve(),Ke=``,N=typeof process<`u`&&{}.DRAGGABLE_DEBUG?console.log.bind(console):function(){},P={touch:{start:`touchstart`,move:`touchmove`,stop:`touchend`},mouse:{start:`mousedown`,move:`mousemove`,stop:`mouseup`}},F=P.mouse,I=class extends He.Component{constructor(){super(...arguments),this.dragging=!1,this.lastX=NaN,this.lastY=NaN,this.touchIdentifier=null,this.mounted=!1,this.handleDragStart=e=>{if(this.props.onMouseDown(e),!this.props.allowAnyClick&&(typeof e.button==`number`&&e.button!==0||e.ctrlKey))return!1;let t=this.findDOMNode();if(!t||!t.ownerDocument||!t.ownerDocument.body)throw Error(`<DraggableCore> not mounted on DragStart!`);let{ownerDocument:n}=t;if(this.props.disabled||!(e.target instanceof n.defaultView.Node)||this.props.handle&&!xe(e.target,this.props.handle,t)||this.props.cancel&&xe(e.target,this.props.cancel,t))return;e.type===`touchstart`&&!this.props.allowMobileScroll&&e.preventDefault();let r=Oe(e);this.touchIdentifier=r;let i=Le(e,r,this);if(i==null)return;let{x:a,y:o}=i,s=Re(this,a,o);N(`DraggableCore: handleDragStart: %j`,s),N(`calling`,this.props.onStart),this.props.onStart(e,s)!==!1&&this.mounted!==!1&&(this.props.enableUserSelectHack&&D(n,this.props.nonce),this.dragging=!0,this.lastX=a,this.lastY=o,Se(n,F.move,this.handleDrag),Se(n,F.stop,this.handleDragStop))},this.handleDrag=e=>{let t=Le(e,this.touchIdentifier,this);if(t==null)return;let{x:n,y:r}=t;if(Array.isArray(this.props.grid)){let e=n-this.lastX,t=r-this.lastY;if([e,t]=Pe(this.props.grid,e,t),!e&&!t)return;n=this.lastX+e,r=this.lastY+t}let i=Re(this,n,r);if(N(`DraggableCore: handleDrag: %j`,i),this.props.onDrag(e,i)===!1||this.mounted===!1){try{this.handleDragStop(new MouseEvent(`mouseup`))}catch{let e=document.createEvent(`MouseEvents`);e.initMouseEvent(`mouseup`,!0,!0,window,0,0,0,0,0,!1,!1,!1,!1,0,null),this.handleDragStop(e)}return}this.lastX=n,this.lastY=r},this.handleDragStop=e=>{if(!this.dragging)return;let t=Le(e,this.touchIdentifier,this);if(t==null)return;let{x:n,y:r}=t;if(Array.isArray(this.props.grid)){let e=n-this.lastX||0,t=r-this.lastY||0;[e,t]=Pe(this.props.grid,e,t),n=this.lastX+e,r=this.lastY+t}let i=Re(this,n,r);if(this.props.onStop(e,i)===!1||this.mounted===!1)return!1;let a=this.findDOMNode();a&&this.props.enableUserSelectHack&&Ae(a.ownerDocument),N(`DraggableCore: handleDragStop: %j`,i),this.dragging=!1,this.lastX=NaN,this.lastY=NaN,a&&(N(`DraggableCore: Removing handlers`),S(a.ownerDocument,F.move,this.handleDrag),S(a.ownerDocument,F.stop,this.handleDragStop))},this.onMouseDown=e=>(F=P.mouse,this.handleDragStart(e)),this.onMouseUp=e=>(F=P.mouse,this.handleDragStop(e)),this.onTouchStart=e=>(F=P.touch,this.handleDragStart(e)),this.onTouchEnd=e=>(F=P.touch,this.handleDragStop(e))}componentDidMount(){this.mounted=!0;let e=this.findDOMNode();e&&Se(e,P.touch.start,this.onTouchStart,{passive:!1})}componentWillUnmount(){this.mounted=!1;let e=this.findDOMNode();if(e){let{ownerDocument:t}=e;S(t,P.mouse.move,this.handleDrag),S(t,P.touch.move,this.handleDrag),S(t,P.mouse.stop,this.handleDragStop),S(t,P.touch.stop,this.handleDragStop),S(e,P.touch.start,this.onTouchStart,{passive:!1}),this.props.enableUserSelectHack&&Ae(t)}}findDOMNode(){if(this.props?.nodeRef)return this.props.nodeRef.current;let e=Ue.default;return typeof e.findDOMNode==`function`?e.findDOMNode(this):(N(`react-draggable: ReactDOM.findDOMNode is not available in React 19+. You must provide a nodeRef prop. See: https://github.com/react-grid-layout/react-draggable#noderef`),null)}render(){return He.cloneElement(He.Children.only(this.props.children),{onMouseDown:this.onMouseDown,onMouseUp:this.onMouseUp,onTouchEnd:this.onTouchEnd})}},I.displayName=`DraggableCore`,I.propTypes={allowAnyClick:M.default.bool,allowMobileScroll:M.default.bool,children:M.default.node.isRequired,disabled:M.default.bool,enableUserSelectHack:M.default.bool,offsetParent:function(e,t){if(e[t]&&e[t].nodeType!==1)throw Error(`Draggable's offsetParent must be a DOM Node.`)},grid:M.default.arrayOf(M.default.number),handle:M.default.string,cancel:M.default.string,nodeRef:M.default.object,nonce:M.default.string,onStart:M.default.func,onDrag:M.default.func,onStop:M.default.func,onMouseDown:M.default.func,scale:M.default.number,className:b,style:b,transform:b},I.defaultProps={allowAnyClick:!1,allowMobileScroll:!1,disabled:!1,enableUserSelectHack:!0,onStart:function(){},onDrag:function(){},onStop:function(){},onMouseDown:function(){},scale:1},qe=class extends A.Component{constructor(e){super(e),this.onDragStart=(e,t)=>{if(N(`Draggable: onDragStart: %j`,t),this.props.onStart(e,k(this,t))===!1)return!1;this.setState({dragging:!0,dragged:!0})},this.onDrag=(e,t)=>{if(!this.state.dragging)return!1;N(`Draggable: onDrag: %j`,t);let n=k(this,t),r={x:n.x,y:n.y,slackX:0,slackY:0};if(this.props.bounds){let{x:e,y:t}=r;r.x+=this.state.slackX,r.y+=this.state.slackY;let[i,a]=Ne(this,r.x,r.y);r.x=i,r.y=a,r.slackX=this.state.slackX+(e-r.x),r.slackY=this.state.slackY+(t-r.y),n.x=r.x,n.y=r.y,n.deltaX=r.x-this.state.x,n.deltaY=r.y-this.state.y}if(this.props.onDrag(e,n)===!1)return!1;this.setState(r)},this.onDragStop=(e,t)=>{if(!this.state.dragging||this.props.onStop(e,k(this,t))===!1)return!1;N(`Draggable: onDragStop: %j`,t);let n={dragging:!1,slackX:0,slackY:0};if(this.props.position){let{x:e,y:t}=this.props.position;n.x=e,n.y=t}this.setState(n)},this.state={dragging:!1,dragged:!1,x:e.position?e.position.x:e.defaultPosition.x,y:e.position?e.position.y:e.defaultPosition.y,prevPropsPosition:{...e.position},slackX:0,slackY:0,isElementSVG:!1},e.position&&!(e.onDrag||e.onStop)&&console.warn("A `position` was applied to this <Draggable>, without drag handlers. This will make this component effectively undraggable. Please attach `onDrag` or `onStop` handlers so you can adjust the `position` of this element.")}static getDerivedStateFromProps({position:e},{prevPropsPosition:t}){return e&&(!t||e.x!==t.x||e.y!==t.y)?(N(`Draggable: getDerivedStateFromProps %j`,{position:e,prevPropsPosition:t}),{x:e.x,y:e.y,prevPropsPosition:{...e}}):null}componentDidMount(){window.SVGElement!==void 0&&this.findDOMNode()instanceof window.SVGElement&&this.setState({isElementSVG:!0})}componentWillUnmount(){this.state.dragging&&this.setState({dragging:!1})}findDOMNode(){if(this.props?.nodeRef)return this.props.nodeRef.current;let e=Ve.default;return typeof e.findDOMNode==`function`?e.findDOMNode(this):null}render(){let{axis:e,bounds:t,children:n,defaultPosition:r,defaultClassName:i,defaultClassNameDragging:a,defaultClassNameDragged:o,position:s,positionOffset:c,scale:l,...u}=this.props,f={},p=null,m=!s||this.state.dragging,h=s||r,g={x:Fe(this)&&m?this.state.x:h.x,y:Ie(this)&&m?this.state.y:h.y};this.state.isElementSVG?p=E(g,c):f=T(g,c);let _=A.Children.only(n),ee=d(_.props.className||``,i,{[a]:this.state.dragging,[o]:this.state.dragged});return A.createElement(I,{...u,onStart:this.onDragStart,onDrag:this.onDrag,onStop:this.onDragStop},A.cloneElement(_,{className:ee,style:{..._.props.style,...f},transform:p}))}},qe.displayName=`Draggable`,qe.propTypes={...I.propTypes,axis:j.default.oneOf([`both`,`x`,`y`,`none`]),bounds:j.default.oneOfType([j.default.shape({left:j.default.number,right:j.default.number,top:j.default.number,bottom:j.default.number}),j.default.string,j.default.oneOf([!1])]),defaultClassName:j.default.string,defaultClassNameDragging:j.default.string,defaultClassNameDragged:j.default.string,defaultPosition:j.default.shape({x:j.default.number,y:j.default.number}),positionOffset:j.default.shape({x:j.default.oneOfType([j.default.number,j.default.string]),y:j.default.oneOfType([j.default.number,j.default.string])}),position:j.default.shape({x:j.default.number,y:j.default.number}),className:b,style:b,transform:b},qe.defaultProps={...I.defaultProps,axis:`both`,bounds:!1,defaultClassName:`react-draggable`,defaultClassNameDragging:`react-draggable-dragging`,defaultClassNameDragged:`react-draggable-dragged`,defaultPosition:{x:0,y:0},scale:1}})))()}var Ye;function Xe(){return(Xe=t((()=>{Je(),Ye=qe})))()}function Ze(){return Tt+=1,Tt}function Qe(e){if(e.key!==`Escape`)return;let t=H.at(-1);t&&(e.stopPropagation(),t.onClose())}function $e(e){let t=(0,z.useRef)(e);return(0,z.useEffect)(()=>{t.current=e},[e]),t}function et(e,t,n){let r=$e(n);(0,z.useEffect)(()=>{if(!t)return;let n={id:e,onClose:()=>r.current()};return H.length===0&&document.addEventListener(`keydown`,Qe),H.push(n),()=>{let e=H.lastIndexOf(n);e!==-1&&H.splice(e,1),H.length===0&&document.removeEventListener(`keydown`,Qe)}},[e,t,r])}function tt(e,t){let[n,r]=(0,z.useState)(null);return(0,z.useLayoutEffect)(()=>{if(!t)return;let n=()=>{let t=it(e.current);t.width<=0||t.height<=0||r(e=>e?.width===t.width&&e.height===t.height?e:t)};n(),globalThis.addEventListener(`resize`,n);let i=e.current;if(!i||typeof ResizeObserver>`u`)return()=>{globalThis.removeEventListener(`resize`,n)};let a=new ResizeObserver(n);return a.observe(i),()=>{a.disconnect(),globalThis.removeEventListener(`resize`,n)}},[e,t]),t?n:null}function nt(e,t){let[n,r]=(0,z.useState)(!1);return[e??n,(0,z.useCallback)(n=>{e===void 0&&r(n),t?.(n)},[e,t])]}function rt(e,t){let n=(0,z.useCallback)(()=>{t&&e.current&&(e.current.style.zIndex=String(Ze()))},[t,e]);return(0,z.useEffect)(()=>{n()},[n]),n}function L(e,t){if(typeof e==`number`)return Number.isFinite(e)?e:t;if(typeof e==`string`){let n=Number.parseFloat(e);return Number.isFinite(n)?n:t}return t}function it(e){return{width:Math.floor(e?.clientWidth??globalThis.innerWidth),height:Math.floor(e?.clientHeight??globalThis.innerHeight)}}function at(e,t){return t===void 0||t<=0?e:Math.min(e,t)}function ot(e,t,n,r,i){if(e&&t===void 0&&n===void 0)return null;let a=typeof globalThis.innerWidth==`number`?globalThis.innerWidth:1024,o=typeof globalThis.innerHeight==`number`?globalThis.innerHeight:768;return{x:t??Math.max(Math.floor((a-r)/2),0),y:n??Math.max(Math.floor((o-i)/2),0)}}function st(e,t,n,r,i){return e?!r||!i?e:{x:Math.max(0,Math.min(e.x,t)),y:Math.max(0,Math.min(e.y,n))}:{x:Math.max(Math.floor(t/2),0),y:Math.max(Math.floor(n/2),0)}}function ct(e){let{containerSize:t,isScoped:n,width:r,height:i,minW:a,minH:o,minWidth:s,minHeight:c,position:l}=e,u=n?24:20,d=t?Math.max(t.width-u,0):void 0,f=t?Math.max(t.height-u,0):void 0,p=n?at(r,d):r,m=n?at(i,f):i,h=t?Math.max(t.width-p,0):0,g=t?Math.max(t.height-m,0):0;return{maxWidth:d,maxHeight:f,effectiveWidth:p,effectiveHeight:m,effectiveMinWidth:n?at(a,d):s,effectiveMinHeight:n?at(o,f):c,bounds:{left:0,top:0,right:h,bottom:g},effectivePosition:st(l,h,g,n,t!==null)}}function lt(e,t,n,r){let i=n?.style.zIndex||`100`;return e&&t?{left:Math.round(t.offsetLeft),top:Math.round(t.offsetTop),width:Math.round(t.offsetWidth),height:Math.round(t.offsetHeight),zIndex:i}:{left:r.effectivePosition.x,top:r.effectivePosition.y,width:r.effectiveWidth,height:r.effectiveHeight,zIndex:i}}function ut(e,t,n){return e||{left:globalThis.screenLeft,top:globalThis.screenTop,width:Math.max(t,240),height:Math.max(n,160)}}function dt(e,t){return u(`areo-dialog-container pointer-events-none absolute top-0 right-0 bottom-0 left-0 overflow-hidden`,e&&`flex items-center justify-center`,e&&(t?`pt-3 pb-3 pl-3 pr-3`:`pt-2.5 pb-2.5 pl-2.5 pr-2.5`))}function ft(e,t,n){if(!e)return{left:globalThis.screenLeft,top:globalThis.screenTop,width:Math.max(t,240),height:Math.max(n,160)};let r=ce(e),[i,a]=oe();return{left:Math.round(r.left-a),top:Math.round(r.top-i),width:Math.max(Math.round(r.width),240),height:Math.max(Math.round(r.height),160)}}function pt(e,t){return t||(!e||typeof document>`u`?null:document.querySelector(`#areoDialogRoot`)??document.body)}function mt(e,t,n,r,i,a){let o=globalThis.self,s=se(o),[c,l]=le(o),u=(o.screenX??o.screenLeft??0)+c,d=(o.screenY??o.screenTop??0)+l;try{let e=o.top??o;s=se(e),[c,l]=le(e),u=(e.screenX??e.screenLeft??0)+c,d=(e.screenY??e.screenTop??0)+l;let t=o;for(;t!==e&&t.parent&&t!==t.parent;){let e=t.frameElement;if(e&&typeof e.getBoundingClientRect==`function`){let t=e.getBoundingClientRect();u+=t.left*s,d+=t.top*s}t=t.parent}}catch{}let f=s>0?s:1,p=Math.max(n-i,0),m=Math.max(r-a,0),h=Math.min(Math.max(0,(e-u)/f),p),g=Math.min(Math.max(0,(t-d)/f),m);return{x:Math.round(h),y:Math.round(g)}}function ht(e,t,n,r,i){let a=e===`left`||e===`topLeft`||e===`bottomLeft`,o=e===`right`||e===`topRight`||e===`bottomRight`,s=e===`top`||e===`topLeft`||e===`topRight`,c=e===`bottom`||e===`bottomLeft`||e===`bottomRight`,l=a?Math.min(Math.max(0,t.startX-n.width),t.startX+t.startWidth-i.width):t.startX,u=s?Math.min(Math.max(0,t.startY-n.height),t.startY+t.startHeight-i.height):t.startY,d=t.startWidth;if(o){let e=Math.max(r.width-t.startX,i.width);d=Math.min(Math.max(t.startWidth+n.width,i.width),e)}let f=t.startHeight;if(c){let e=Math.max(r.height-t.startY,i.height);f=Math.min(Math.max(t.startHeight+n.height,i.height),e)}return{nextX:Math.round(l),nextY:Math.round(u),currentW:Math.round(d),currentH:Math.round(f),isRight:o,isBottom:c}}function gt(e,t,n){e.isRight&&(t.style.width=`${e.currentW}px`),e.isBottom&&(t.style.height=`${e.currentH}px`),n&&(n.style.transform=`translate(${e.nextX}px, ${e.nextY}px)`)}function _t(e,t,n,r,i){let a=e===`left`||e===`topLeft`||e===`bottomLeft`,o=e===`top`||e===`topLeft`||e===`topRight`,s=t.startX,c=t.startWidth+n.width;if(a){let e=t.startX+t.startWidth;s=Math.min(Math.max(0,t.startX-n.width),e-i.width),c=e-s}else{let e=Math.max(r.width-s,i.width);c=Math.min(Math.max(c,i.width),e)}let l=t.startY,u=t.startHeight+n.height;if(o){let e=t.startY+t.startHeight;l=Math.min(Math.max(0,t.startY-n.height),e-i.height),u=e-l}else{let e=Math.max(r.height-l,i.height);u=Math.min(Math.max(u,i.height),e)}return{x:Math.round(s),y:Math.round(l),width:Math.round(c),height:Math.round(u)}}function vt({visible:e,isScoped:t,backdropColor:n,closeOnBackdropClick:r,onClose:i}){return e?(0,B.jsx)(`button`,{type:`button`,tabIndex:-1,"aria-label":`대화상자 닫기`,style:n?{background:n}:void 0,className:u(`pointer-events-auto top-0 right-0 bottom-0 left-0 mt-0 mr-0 mb-0 ml-0 border-none bg-black/40 pt-0 pr-0 pb-0 pl-0 backdrop-blur-xs transition-opacity outline-none`,t?`absolute`:`fixed`,!r&&`cursor-default`),onClick:r?i:void 0}):null}function yt({titleId:e,title:t,canPopout:n,onPopout:r,onClose:i}){return(0,B.jsxs)(`div`,{className:`areo-dialog-handle box-border flex h-7.5 w-full flex-none cursor-move items-center justify-between border-t border-r border-b border-l border-widget-head-border bg-widget-head-background pr-1.5 pl-3 text-widget-head-foreground select-none`,children:[(0,B.jsx)(`div`,{className:`pointer-events-none min-w-0 grow overflow-hidden`,children:(0,B.jsx)(`span`,{id:e,className:`block truncate text-xs font-bold tracking-tight text-white`,children:t})}),(0,B.jsxs)(`div`,{className:`flex shrink-0 items-center gap-x-0.5 gap-y-0.5`,children:[n&&(0,B.jsx)(p,{variant:`ghost`,iconOnly:!0,size:`sm`,title:`새 창에서 보기`,"aria-label":`새 창에서 보기`,onClick:r,className:`h-6 w-6 min-w-6 pt-0 pr-0 pb-0 pl-0 text-white/80 hover:bg-white/10 hover:text-white`,children:(0,B.jsx)(ee,{width:16,height:16,fill:`currentColor`})}),(0,B.jsx)(p,{variant:`ghost`,iconOnly:!0,size:`sm`,title:`닫기`,"aria-label":`닫기`,onClick:i,className:`h-6 w-6 min-w-6 pt-0 pr-0 pb-0 pl-0 text-white/80 hover:bg-white/10 hover:text-white`,children:(0,B.jsx)(g,{width:16,height:16,fill:`currentColor`})})]})]})}function bt({bodyClassName:e,loading:t,children:n,isPopout:r=!1}){return(0,B.jsxs)(`div`,{className:u(r?`relative box-border flex h-full w-full flex-col overflow-auto bg-widget-body-background pt-3 pr-3 pb-3 pl-3 font-sans text-xs text-widget-body-foreground`:`relative flex min-h-0 min-w-0 flex-auto flex-col overflow-auto border-t border-r border-b border-l border-widget-body-border bg-widget-body-background pt-3 pr-3 pb-3 pl-3 text-xs text-widget-body-foreground`,e),children:[n,t&&(0,B.jsx)(`div`,{className:`absolute top-0 right-0 bottom-0 left-0 z-50 flex items-center justify-center bg-black/10 backdrop-blur-[1px]`,children:(0,B.jsx)(ie,{size:`md`})})]})}function xt({dialogRef:e,title:t,hasBackdrop:n,width:r,height:i,className:a,bodyClassName:o,loading:s,children:c,rest:l}){let{style:d,...f}=l;return(0,B.jsx)(`dialog`,{ref:e,open:!0,"aria-modal":n,"aria-label":t,style:{width:`min(${r}px, 100%)`,height:`min(${i}px, 100%)`,...d},className:u(`areo-dialog-root pointer-events-auto static mt-0 mr-0 mb-0 ml-0 box-border flex max-h-full max-w-full flex-col border-t-0 border-r-0 border-b-0 border-l-0 bg-white pt-0 pr-0 pb-0 pl-0 text-inherit shadow-md outline-none`,a),children:(0,B.jsx)(`div`,{...f,className:`flex h-full w-full flex-col`,onContextMenu:e=>e.preventDefault(),children:(0,B.jsx)(bt,{bodyClassName:o,loading:s,children:c})})})}function St({draggableRef:e,handleResizableRef:t,titleId:n,title:r,isScoped:i,hasContainerSize:a,hasBackdrop:o,canPopout:s,layout:c,enableResizing:l,mergedHandleClasses:d,className:f,bodyClassName:p,loading:m,children:h,rest:g,onDrag:_,onResizeStart:ee,onResize:te,onResizeStop:ne,onPopout:re,onClose:ie}){return(0,B.jsx)(Ye,{nodeRef:e,scale:1,handle:`.areo-dialog-handle`,bounds:c.bounds,position:c.effectivePosition,onDrag:_,children:(0,B.jsx)(`div`,{ref:e,className:u(`pointer-events-auto absolute`,i&&!a&&`invisible`),children:(0,B.jsx)(fe,{ref:t,bounds:i?`parent`:`window`,size:{width:c.effectiveWidth,height:c.effectiveHeight},enable:l,minWidth:c.effectiveMinWidth,maxWidth:c.maxWidth,minHeight:c.effectiveMinHeight,maxHeight:c.maxHeight,handleClasses:d,boundsByDirection:!0,role:`dialog`,"aria-modal":o,"aria-labelledby":n,...g,className:u(`areo-dialog-root box-border flex flex-col bg-white shadow-md outline-none`,f),onResizeStart:ee,onResize:te,onResizeStop:ne,children:(0,B.jsxs)(`div`,{className:`flex h-full w-full flex-col`,onContextMenu:e=>e.preventDefault(),children:[(0,B.jsx)(yt,{titleId:n,title:r,canPopout:s,onPopout:re,onClose:ie}),(0,B.jsx)(bt,{bodyClassName:p,loading:m,children:h})]})})})})}function R({title:e=`대화상자`,onClose:t,onBeforeClose:n,children:r,loading:i=!1,hasBackdrop:a=!1,closeOnBackdropClick:o=!0,backdropColor:s,minWidth:c=240,minHeight:l=160,resizable:d=!1,resizeHandleClasses:f,allowPopout:p=!0,noTitle:m=!1,scoped:h=!1,usePortal:g=!1,container:_,className:ee,bodyClassName:ne,isPoppedOut:re,onPopoutChange:ie,onResizeStart:ae,onResize:se,onResizeStop:ce,left:le,top:de,width:fe=640,height:pe=480,ref:me,...he}){let ge=(0,z.useId)(),_e=(0,z.useRef)(null),v=te(_e,me),y=(0,z.useRef)(null),b=(0,z.useRef)(null),ve=(0,z.useRef)(null),ye=(0,z.useRef)(null),x=h||!!_,be=p&&!m&&!x,[xe,Se]=nt(re,ie),[S,Ce]=(0,z.useState)(null),[C,we]=(0,z.useState)(fe),[w,Te]=(0,z.useState)(pe),T=L(c,240),E=L(l,160),Ee=(0,z.useMemo)(()=>({...wt,...f}),[f]),[De,Oe]=(0,z.useState)(()=>ot(x,le,de,fe,pe)),ke=(0,z.useRef)({startX:0,startY:0,startWidth:0,startHeight:0}),D=d&&!m,Ae=(0,z.useMemo)(()=>({top:D,bottom:D,left:D,right:D,bottomRight:D,topLeft:!1,topRight:!1,bottomLeft:!1}),[D]),je=tt(y,!m&&!xe),O=(0,z.useMemo)(()=>ct({containerSize:je,isScoped:x,width:C,height:w,minW:T,minH:E,minWidth:c,minHeight:l,position:De}),[je,x,C,w,T,E,c,l,De]),Me=$e(O),Ne=rt(_e,!x&&!xe),Pe=(0,z.useCallback)(e=>{b.current=e?.resizable??null},[]),Fe=(e,t)=>{Oe({x:Math.floor(t.x),y:Math.floor(t.y)})},Ie=()=>{ke.current={startX:O.effectivePosition.x,startY:O.effectivePosition.y,startWidth:O.effectiveWidth,startHeight:O.effectiveHeight},ae?.()},Le=(e,t,n,r)=>{let i=ht(t,ke.current,r,it(y.current),{width:L(O.effectiveMinWidth,T),height:L(O.effectiveMinHeight,E)});gt(i,n,ve.current),se?.(i.currentW,i.currentH)},Re=(e,t,n,r)=>{let i=_t(t,ke.current,r,it(y.current),{width:L(O.effectiveMinWidth,T),height:L(O.effectiveMinHeight,E)});Oe({x:i.x,y:i.y}),we(i.width),Te(i.height),ce?.(i.width,i.height)},k=(0,z.useCallback)(()=>{(!n||n())&&t?.(lt(m,ye.current,_e.current,Me.current))},[Me,m,n,t]);et(ge,a,k);let ze=()=>{Ce(ft(b.current,C,w)),Se(!0)},Be=(e,t)=>{if(e)return;let{width:n,height:r}=it(y.current),i=Math.min(Math.max(t.width,T),n),a=Math.min(Math.max(t.height,E),r),[o,s]=oe(),c=mt(t.left+s,t.top+o,n,r,i,a);we(i),Te(a),Oe(c),Se(!1)};if(be&&xe)return(0,B.jsx)(ue,{title:e,onUnload:Be,features:ut(S,C,w),children:(0,B.jsx)(bt,{bodyClassName:ne,loading:i,isPopout:!0,children:r})});let A=(0,B.jsxs)(`div`,{ref:v,onMouseDownCapture:Ne,className:u(`areo-dialog-wrapper pointer-events-none top-0 right-0 bottom-0 left-0 overflow-hidden`,x?`absolute z-40`:`fixed`),children:[(0,B.jsx)(vt,{visible:a,isScoped:x,backdropColor:s,closeOnBackdropClick:o,onClose:k}),(0,B.jsx)(`div`,{ref:y,className:dt(m,x),children:m?(0,B.jsx)(xt,{dialogRef:ye,title:e,hasBackdrop:a,width:C,height:w,className:ee,bodyClassName:ne,loading:i,rest:he,children:r}):(0,B.jsx)(St,{draggableRef:ve,handleResizableRef:Pe,titleId:ge,title:e,isScoped:x,hasContainerSize:je!==null,hasBackdrop:a,canPopout:be,layout:O,enableResizing:Ae,mergedHandleClasses:Ee,className:ee,bodyClassName:ne,loading:i,rest:he,onDrag:Fe,onResizeStart:Ie,onResize:Le,onResizeStop:Re,onPopout:ze,onClose:k,children:r})})]}),j=pt(g,_);return j?(0,Ct.createPortal)(A,j):A}var z,Ct,B,V,wt,Tt,H;function Et(){return(Et=t((()=>{z=a(),Ct=s(),Xe(),ne(),l(),f(),re(),_(),ae(),de(),B=o(),V=`z-30 transition-colors hover:bg-resizable-background/20 active:bg-resizable-background/30`,wt={top:V,bottom:V,left:V,right:V,topRight:V,bottomRight:V,bottomLeft:V,topLeft:V},Tt=100,H=[]})))()}function Dt(e,t=460,n=280){let r=document.implementation.createHTMLDocument(e),i=!1;return{popup:{document:r,location:{href:`about:blank`},outerWidth:t+20,outerHeight:n+40,innerWidth:t,innerHeight:n,screenLeft:150,screenTop:150,get closed(){return i},resizeTo:q(),close:()=>{i=!0},addEventListener:q(),removeEventListener:q()},markClosed:()=>{i=!0}}}function Ot(e){let[t,n]=(0,U.useState)(!0),[r,i]=(0,U.useState)(!0);return(0,W.jsxs)(`div`,{className:`relative flex h-screen w-screen items-center justify-center bg-neutral-100 p-6`,children:[!t&&(0,W.jsx)(p,{variant:`primary`,onClick:()=>n(!0),children:`다이얼로그 열기`}),t&&(0,W.jsx)(R,{...e,onBeforeClose:()=>!r,onClose:t=>{e.onClose?.(t),n(!1)},children:(0,W.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,W.jsxs)(`div`,{className:`space-y-2`,children:[(0,W.jsx)(`p`,{className:`font-semibold text-neutral-800`,children:`기본 대화상자 본문`}),(0,W.jsxs)(`div`,{className:`relative flex flex-col gap-2 p-2`,children:[`셀렉트`,(0,W.jsx)(m,{size:`md`,items:zt})]})]}),(0,W.jsxs)(`div`,{className:`flex justify-end gap-2 pt-4`,children:[(0,W.jsx)(p,{variant:`secondary`,size:`sm`,onClick:()=>i(!1),children:`닫기 잠금 해제`}),(0,W.jsx)(p,{variant:`primary`,onClick:()=>n(!1),children:`확인`})]})]})})]})}function kt(e){let[t,n]=(0,U.useState)(!0);return(0,W.jsxs)(`div`,{className:`relative flex h-screen w-screen items-center justify-center bg-neutral-100 p-6`,children:[!t&&(0,W.jsx)(p,{variant:`primary`,onClick:()=>n(!0),children:`리사이즈 다이얼로그 열기`}),t&&(0,W.jsx)(R,{...e,onClose:t=>{e.onClose?.(t),n(!1)},children:(0,W.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,W.jsx)(`div`,{className:`space-y-3`,children:(0,W.jsx)(`p`,{className:`font-medium text-neutral-800`,children:`좌/우/하단 및 모서리 테두리를 드래그하여 크기를 조절해 보세요.`})}),(0,W.jsx)(`div`,{className:`flex justify-end pt-4`,children:(0,W.jsx)(p,{variant:`primary`,onClick:()=>n(!1),children:`완료`})})]})})]})}async function At(e){let t=e.getBoundingClientRect();if(t.width===0&&t.height===0)return;let n=t.left+t.width/2,r=t.top+t.height/2;await K.mouseDown(e,{button:0,clientX:n,clientY:r}),await K.mouseMove(window,{button:0,clientX:n+20,clientY:r+15}),await K.mouseUp(window,{button:0,clientX:n+20,clientY:r+15})}function jt(e){let[t,n]=(0,U.useState)(!0);return(0,W.jsxs)(`div`,{className:`relative flex h-screen w-screen items-center justify-center bg-neutral-200 p-6`,children:[!t&&(0,W.jsx)(p,{variant:`primary`,onClick:()=>n(!0),children:`모달 다이얼로그 열기`}),t&&(0,W.jsx)(R,{...e,onClose:t=>{e.onClose?.(t),n(!1)},children:(0,W.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,W.jsx)(`p`,{className:`text-neutral-700`,children:`어두운 배경 영역을 클릭하거나 ESC 키를 누르면 닫힙니다.`}),(0,W.jsx)(`div`,{className:`flex justify-end gap-2 pt-4`,children:(0,W.jsx)(p,{variant:`secondary`,onClick:()=>n(!1),children:`닫기`})})]})})]})}function Mt(e){let[t,n]=(0,U.useState)(!0);return(0,W.jsx)(`div`,{className:`relative flex h-screen w-screen items-center justify-center bg-neutral-100 p-6`,children:(0,W.jsx)(R,{...e,allowPopout:!1,loading:t,children:(0,W.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,W.jsx)(`p`,{className:`text-neutral-700`,children:`데이터 처리 중입니다. 로딩 스피너 오버레이가 표시됩니다.`}),(0,W.jsx)(`div`,{className:`flex justify-center pt-4`,children:(0,W.jsx)(p,{variant:`secondary`,size:`sm`,onClick:()=>n(e=>!e),children:t?`로딩 끄기`:`로딩 켜기`})})]})})})}function Nt(){let[e,t]=(0,U.useState)([{id:1,title:`대화상자 #1`,left:80,top:80},{id:2,title:`대화상자 #2`,left:160,top:140}]),[n,r]=(0,U.useState)(3),i=()=>{let i=e.length%8*30,a={id:n,title:`대화상자 #${n}`,left:100+i,top:100+i};t(e=>[...e,a]),r(e=>e+1)},a=e=>{t(t=>t.filter(t=>t.id!==e))};return(0,W.jsxs)(`div`,{className:`relative h-screen w-screen overflow-hidden bg-neutral-100 p-6`,children:[(0,W.jsx)(`div`,{className:`fixed top-4 left-4 z-9999`,children:(0,W.jsx)(p,{variant:`primary`,onClick:i,children:`+ 새 다이얼로그 추가`})}),e.map(e=>(0,W.jsx)(R,{title:e.title,left:e.left,top:e.top,width:400,height:260,resizable:!0,onClose:()=>a(e.id),children:(0,W.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,W.jsxs)(`p`,{className:`font-semibold text-neutral-800`,children:[e.title,` (ID: `,e.id,`)`]}),(0,W.jsx)(`div`,{className:`flex justify-end pt-2`,children:(0,W.jsx)(p,{variant:`secondary`,size:`sm`,onClick:()=>a(e.id),children:`닫기`})})]})},e.id))]})}function Pt(e){let[t,n]=(0,U.useState)(!1);return(0,W.jsxs)(`div`,{className:`relative flex h-screen w-screen flex-col items-center justify-center bg-neutral-100 p-6`,children:[(0,W.jsx)(`div`,{className:`mb-4 flex items-center gap-2`,children:(0,W.jsx)(p,{variant:`secondary`,onClick:()=>n(e=>!e),children:t?`본 화면으로 다이얼로그 복귀`:`외부 버튼으로 새 창 분리`})}),(0,W.jsx)(R,{...e,isPoppedOut:t,onPopoutChange:t=>{n(t),e.onPopoutChange?.(t)},children:(0,W.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,W.jsx)(`p`,{className:`font-semibold text-neutral-800`,children:`외부 제어형 팝아웃 다이얼로그`}),(0,W.jsx)(`div`,{className:`flex justify-end pt-4`,children:(0,W.jsx)(p,{variant:`primary`,onClick:()=>n(!1),children:`닫기 / 복귀`})})]})})]})}function Ft(e,t=480,n=300){let r=document.implementation.createHTMLDocument(e),i=new Map,a=!1;return{document:r,location:{href:`about:blank`},outerWidth:t+20,outerHeight:n+40,innerWidth:t,innerHeight:n,screenLeft:150,screenTop:150,get closed(){return a},resizeTo:q(),close:()=>{a=!0,i.get(`beforeunload`)?.forEach(e=>e(new Event(`beforeunload`)))},addEventListener:(e,t)=>{let n=i.get(e)??new Set;n.add(t),i.set(e,n)},removeEventListener:(e,t)=>{i.get(e)?.delete(t)}}}function It(){let[e,t]=(0,U.useState)(!0),[n,r]=(0,U.useState)(!1);return(0,W.jsxs)(`div`,{className:`relative flex h-screen w-screen items-center justify-center bg-neutral-100 p-6`,children:[!e&&(0,W.jsx)(p,{variant:`primary`,onClick:()=>t(!0),children:`상위 다이얼로그 다시 열기`}),e&&(0,W.jsx)(R,{title:`편집환경 설정`,width:640,height:420,resizable:!0,hasBackdrop:!0,allowPopout:!1,onClose:()=>t(!1),children:(0,W.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,W.jsxs)(`div`,{className:`flex items-center justify-between`,children:[(0,W.jsx)(`p`,{className:`font-semibold text-neutral-800`,children:`상위 다이얼로그 본문`}),(0,W.jsx)(p,{variant:`outline-secondary`,size:`sm`,onClick:()=>r(!0),children:`레이어 관리 열기`})]}),n&&(0,W.jsx)(R,{title:`레이어 관리`,scoped:!0,hasBackdrop:!0,noTitle:!0,closeOnBackdropClick:!1,width:700,height:500,onClose:()=>r(!1),children:(0,W.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,W.jsx)(`p`,{className:`font-medium text-neutral-800`,children:`상위 다이얼로그 내부에 한정된 타이틀 없는 모달`}),(0,W.jsxs)(`div`,{className:`flex justify-end gap-2 pt-4`,children:[(0,W.jsx)(p,{variant:`outline-primary`,size:`sm`,onClick:()=>r(!1),children:`취소`}),(0,W.jsx)(p,{variant:`primary`,size:`sm`,onClick:()=>r(!1),children:`적용`})]})]})}),(0,W.jsx)(`div`,{className:`flex justify-end pt-4`,children:(0,W.jsx)(p,{variant:`primary`,onClick:()=>t(!1),children:`저장`})})]})})]})}function Lt(){let[e,t]=(0,U.useState)(null),[n,r]=(0,U.useState)(!0);return(0,W.jsx)(`div`,{className:`flex h-screen w-screen items-center justify-center bg-neutral-100 p-6`,children:(0,W.jsxs)(`div`,{ref:t,"data-testid":`scoped-portal-host`,className:`relative flex h-96 w-120 items-center justify-center border border-neutral-300 bg-white`,children:[!n&&(0,W.jsx)(p,{variant:`primary`,onClick:()=>r(!0),children:`컨테이너 모달 열기`}),n&&e&&(0,W.jsx)(R,{title:`컨테이너 포털 모달`,container:e,hasBackdrop:!0,noTitle:!0,width:320,height:180,onClose:()=>r(!1),children:(0,W.jsxs)(`div`,{className:`flex h-full flex-col justify-between`,children:[(0,W.jsx)(`p`,{className:`text-neutral-800`,children:`지정된 container 내부로 Portal 렌더링된 모달입니다.`}),(0,W.jsx)(`div`,{className:`flex justify-end`,children:(0,W.jsx)(p,{variant:`primary`,size:`sm`,onClick:()=>r(!1),children:`확인`})})]})})]})})}var U,W,G,K,q,J,Y,Rt,zt,X,Z,Bt,Q,Vt,Ht,Ut,Wt,Gt,Kt,$,qt;function Jt(){return(Jt=t((()=>{i(),U=a(),f(),Et(),h(),W=o(),r(),{expect:G,fireEvent:K,fn:q,userEvent:J,within:Y}=__STORYBOOK_MODULE_TEST__,Rt={title:`Components/Dialog`,component:R,parameters:{layout:`fullscreen`},tags:[`autodocs`],args:{title:`대화상자`,width:500,height:360,minWidth:240,minHeight:160,resizable:!1,hasBackdrop:!1,loading:!1,allowPopout:!0,noTitle:!1,usePortal:!1,onClose:q(),onBeforeClose:()=>!0,onResizeStart:q(),onResize:q(),onResizeStop:q(),onPopoutChange:q(),closeOnBackdropClick:!0,scoped:!1},argTypes:{title:{control:`text`,description:`대화상자 상단 헤더에 표시될 제목 문자열`},width:{control:{type:`range`,min:300,max:1200,step:20},description:`대화상자의 초기 너비 (px 단위)`},height:{control:{type:`range`,min:200,max:900,step:20},description:`대화상자의 초기 높이 (px 단위)`},minWidth:{control:{type:`number`},description:`리사이징 가능한 최소 너비 (기본값: 240px)`},minHeight:{control:{type:`number`},description:`리사이징 가능한 최소 높이 (기본값: 160px)`},left:{control:`number`,description:`초기 X 좌표 (미지정 시 화면 가로 중앙 배치)`},top:{control:`number`,description:`초기 Y 좌표 (미지정 시 화면 세로 중앙 배치)`},resizable:{control:`boolean`,description:`테두리 및 모서리 드래그 리사이징 활성화 여부`},allowPopout:{control:`boolean`,description:`우측 상단 독립 브라우저 창 분리(Pop-out) 버튼 제공 여부`},isPoppedOut:{control:`boolean`,description:`외부 제어용 팝아웃 상태`},hasBackdrop:{control:`boolean`,description:`배경 딤(Backdrop) 오버레이 활성화 및 모달 모드 여부`},backdropColor:{control:`color`,description:`배경 딤 커스텀 색상`},loading:{control:`boolean`,description:`비동기 작업 시 로딩 스피너 오버레이 표시 여부`},noTitle:{control:`boolean`,description:`헤더 바 숨김 여부 (헤더 숨김 시 중앙 고정)`},usePortal:{control:`boolean`,description:`"#areoDialogRoot" 또는 document.body로 포털 렌더링 여부`},closeOnBackdropClick:{control:`boolean`,description:`배경 딤(Backdrop) 클릭 시 다이얼로그 닫힘 여부`},scoped:{control:`boolean`,description:`true일 때 뷰포트(fixed)가 아닌 가장 가까운 relative 부모 영역 내부에 한정 표시`},container:{control:!1,description:`지정 시 해당 DOM 컨테이너 내부로 Portal 렌더링 (자동으로 scoped 적용)`}}},zt=[{value:`epsg4326`,title:`WGS 84 (EPSG:4326)`},{value:`epsg5179`,title:`Korea 2000 (EPSG:5179)`},{value:`epsg54032`,title:`Azimuthal Equidistant (EPSG:54032)`},{value:`epsg3857`,title:`Web Mercator (EPSG:3857)`}],X={render:e=>(0,W.jsx)(Ot,{...e}),args:{title:`기본 정보`,width:480,height:300},play:async({canvasElement:e,args:t})=>{let n=Y(e),r=e.querySelector(`.areo-dialog-handle`);if(r){let e=r.getBoundingClientRect();await K.mouseDown(r,{clientX:e.left+20,clientY:e.top+10}),await K.mouseMove(document,{clientX:e.left+60,clientY:e.top+30}),await K.mouseUp(document)}let i=n.getByText(`기본 대화상자 본문`);await K.contextMenu(i);let a=n.getByRole(`button`,{name:`닫기`});await J.click(a),await G(t.onClose).not.toHaveBeenCalled(),await J.click(n.getByRole(`button`,{name:`닫기 잠금 해제`})),await J.click(a),await G(t.onClose).toHaveBeenCalledTimes(1)}},Z={render:e=>(0,W.jsx)(kt,{...e}),args:{title:`레이어 속성 설정 (Resizable)`,width:560,height:380,left:120,top:100,resizable:!0,minWidth:320,minHeight:220},play:async({canvasElement:e,args:t})=>{let n=e.querySelector(`.areo-dialog-root`)?.lastElementChild;await(n?Array.from(n.children).filter(e=>e instanceof HTMLElement):[]).reduce((e,t)=>e.then(()=>At(t)),Promise.resolve()),await G(t.onResizeStart).toHaveBeenCalled(),await G(t.onResize).toHaveBeenCalled(),await G(t.onResizeStop).toHaveBeenCalled()}},Bt={render:e=>(0,W.jsx)(jt,{...e}),args:{title:`작업 확인`,width:440,height:220,hasBackdrop:!0,backdropColor:`rgba(15, 23, 42, 0.45)`},play:async({args:e})=>{await J.keyboard(`a`),await G(e.onClose).not.toHaveBeenCalled(),await J.keyboard(`{Escape}`),await G(e.onClose).toHaveBeenCalledTimes(1)}},Q={render:()=>(0,W.jsx)(`div`,{className:`relative h-screen w-screen bg-neutral-100`,children:(0,W.jsx)(R,{noTitle:!0,usePortal:!0,hasBackdrop:!0,allowPopout:!1,minWidth:`240px`,minHeight:`160px`,width:320,height:200,children:(0,W.jsx)(`div`,{className:`flex h-full items-center justify-center`,children:(0,W.jsx)(`span`,{children:`타이틀 없는 포털 대화상자`})})})})},Vt={render:e=>(0,W.jsx)(Mt,{...e}),args:{title:`데이터 로딩 중`,width:420,height:240,loading:!0},play:async({canvasElement:e})=>{let t=Y(e);await G(t.queryByRole(`button`,{name:`새 창에서 보기`})).not.toBeInTheDocument()}},Ht={render:()=>(0,W.jsx)(Nt,{}),play:async({canvasElement:e})=>{let t=Y(e);await J.click(t.getByText(`대화상자 #1 (ID: 1)`)),await J.click(t.getByRole(`button`,{name:`+ 새 다이얼로그 추가`}))}},Ut={render:e=>(0,W.jsx)(Pt,{...e}),args:{title:`제어형 다이얼로그`,width:460,height:280,allowPopout:!0},play:async({canvasElement:e,args:t})=>{let n=Y(e),r=globalThis.open,i=Dt(`Controlled Dialog Popup`,460,280);globalThis.open=q(()=>i.popup);try{await J.click(n.getByRole(`button`,{name:`외부 버튼으로 새 창 분리`})),i.markClosed(),await new Promise(e=>setTimeout(e,260)),await G(t.onPopoutChange).toHaveBeenCalledWith(!1)}finally{globalThis.open=r}}},Wt={render:()=>(0,W.jsx)(`div`,{className:`relative h-screen w-screen bg-neutral-100`,children:(0,W.jsx)(R,{title:`비제어 팝아웃`,width:460,height:280,loading:!0,allowPopout:!0,children:(0,W.jsx)(`div`,{children:`비제어 팝아웃 본문`})})}),play:async({canvasElement:e})=>{let t=Y(e),n=globalThis.open,r=Ft(`Uncontrolled 1`),i=Ft(`Uncontrolled 2`),a=0;globalThis.open=q(()=>(a+=1,a===1?r:i));try{await J.click(t.getByRole(`button`,{name:`새 창에서 보기`})),await G(t.queryByRole(`button`,{name:`새 창에서 보기`})).not.toBeInTheDocument(),r.close(),await G(await t.findByRole(`button`,{name:`새 창에서 보기`})).toBeInTheDocument(),await J.click(t.getByRole(`button`,{name:`새 창에서 보기`})),globalThis.dispatchEvent(new Event(`beforeunload`)),await G(i.closed).toBe(!0)}finally{globalThis.open=n}}},Gt={render:()=>{let e=document.querySelector(`#areoDialogRoot`);return e||(e=document.createElement(`div`),e.id=`areoDialogRoot`,document.body.appendChild(e)),(0,W.jsxs)(`div`,{className:`relative h-screen w-screen bg-neutral-100`,children:[(0,W.jsx)(R,{usePortal:!0,title:`포털 루트 및 최소 크기 폴백`,minWidth:NaN,minHeight:null,width:360,height:220,children:(0,W.jsx)(`div`,{children:`#areoDialogRoot 내부 렌더링`})}),(0,W.jsx)(R,{isPoppedOut:!0,title:`초기 팝아웃 다이얼로그`,width:360,height:220,children:(0,W.jsx)(`div`,{children:`초기 팝아웃 본문`})})]})},play:async()=>{let e=globalThis.open,t=Dt(`Initial Popout Dialog`,360,220);globalThis.open=q(()=>t.popup);try{let e=document.querySelector(`#areoDialogRoot`);await G(e).not.toBeNull(),e&&await G(Y(e).getByText(`#areoDialogRoot 내부 렌더링`)).toBeInTheDocument(),e?.remove()}finally{globalThis.open=e}}},Kt={render:()=>(0,W.jsx)(It,{}),play:async({canvasElement:e})=>{let t=Y(e);await J.click(t.getByRole(`button`,{name:`레이어 관리 열기`}));let n=await t.findByRole(`dialog`,{name:`레이어 관리`});await G(n).toHaveAttribute(`aria-modal`,`true`);let r=n.closest(`.areo-dialog-wrapper`);await G(r).toHaveClass(`absolute`);let i=t.getAllByRole(`button`,{name:`대화상자 닫기`}).at(-1);i&&await J.click(i),await G(t.getByRole(`dialog`,{name:`레이어 관리`})).toBeInTheDocument(),await J.keyboard(`{Escape}`),await G(t.queryByRole(`dialog`,{name:`레이어 관리`})).not.toBeInTheDocument(),await G(t.getByText(`상위 다이얼로그 본문`)).toBeInTheDocument(),await J.keyboard(`{Escape}`),await G(t.queryByText(`상위 다이얼로그 본문`)).not.toBeInTheDocument()}},$={render:()=>(0,W.jsx)(Lt,{}),play:async({canvasElement:e})=>{let t=Y(e).getByTestId(`scoped-portal-host`),n=await Y(t).findByRole(`dialog`,{name:`컨테이너 포털 모달`});await G(n).toBeInTheDocument(),await J.click(Y(t).getByRole(`button`,{name:`대화상자 닫기`})),await G(Y(t).queryByRole(`dialog`,{name:`컨테이너 포털 모달`})).not.toBeInTheDocument()}},qt=[`Default`,`Resizable`,`WithBackdrop`,`NoTitlePortal`,`Loading`,`StackedDialogs`,`ControlledPopout`,`UncontrolledPopoutLifecycle`,`PortalRootAndMinFallback`,`ScopedNestedModal`,`ContainerPortalScoped`],X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: args => <DefaultDialogDemo {...args} />,
  args: {
    title: '기본 정보',
    width: 480,
    height: 300,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const handle = canvasElement.querySelector<HTMLElement>(
      '.areo-dialog-handle',
    );
    if (handle) {
      const rect = handle.getBoundingClientRect();
      await fireEvent.mouseDown(handle, {
        clientX: rect.left + 20,
        clientY: rect.top + 10,
      });
      await fireEvent.mouseMove(document, {
        clientX: rect.left + 60,
        clientY: rect.top + 30,
      });
      await fireEvent.mouseUp(document);
    }

    const bodyText = canvas.getByText('기본 대화상자 본문');
    await fireEvent.contextMenu(bodyText);

    // 1) onBeforeClose === false 일 때 닫기 차단 분기
    const closeBtn = canvas.getByRole('button', { name: '닫기' });
    await userEvent.click(closeBtn);
    await expect(args.onClose).not.toHaveBeenCalled();

    // 2) 잠금 해제 후 닫기 버튼 클릭 -> onClose 호출
    await userEvent.click(
      canvas.getByRole('button', { name: '닫기 잠금 해제' }),
    );
    await userEvent.click(closeBtn);
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: args => <ResizableDialogDemo {...args} />,
  args: {
    title: '레이어 속성 설정 (Resizable)',
    width: 560,
    height: 380,
    left: 120,
    top: 100,
    resizable: true,
    minWidth: 320,
    minHeight: 220,
  },
  play: async ({ canvasElement, args }) => {
    const root = canvasElement.querySelector<HTMLElement>('.areo-dialog-root');
    const handleContainer = root?.lastElementChild;
    const handles = handleContainer
      ? Array.from(handleContainer.children).filter(
          (el): el is HTMLElement => el instanceof HTMLElement,
        )
      : [];

    await handles.reduce(
      (chain, h) => chain.then(() => dragResizeHandle(h)),
      Promise.resolve(),
    );

    await expect(args.onResizeStart).toHaveBeenCalled();
    await expect(args.onResize).toHaveBeenCalled();
    await expect(args.onResizeStop).toHaveBeenCalled();
  },
}`,...Z.parameters?.docs?.source}}},Bt.parameters={...Bt.parameters,docs:{...Bt.parameters?.docs,source:{originalSource:`{
  render: args => <WithBackdropDialogDemo {...args} />,
  args: {
    title: '작업 확인',
    width: 440,
    height: 220,
    hasBackdrop: true,
    backdropColor: 'rgba(15, 23, 42, 0.45)',
  },
  play: async ({ args }) => {
    await userEvent.keyboard('a');
    await expect(args.onClose).not.toHaveBeenCalled();

    await userEvent.keyboard('{Escape}');
    await expect(args.onClose).toHaveBeenCalledTimes(1);
  },
}`,...Bt.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="relative h-screen w-screen bg-neutral-100">
      <Dialog
        noTitle
        usePortal
        hasBackdrop
        allowPopout={false}
        minWidth="240px"
        minHeight="160px"
        width={320}
        height={200}
      >
        <div className="flex h-full items-center justify-center">
          <span>타이틀 없는 포털 대화상자</span>
        </div>
      </Dialog>
    </div>
  ),
}`,...Q.parameters?.docs?.source}}},Vt.parameters={...Vt.parameters,docs:{...Vt.parameters?.docs,source:{originalSource:`{
  render: args => <LoadingDialogDemo {...args} />,
  args: {
    title: '데이터 로딩 중',
    width: 420,
    height: 240,
    loading: true,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.queryByRole('button', { name: '새 창에서 보기' }),
    ).not.toBeInTheDocument();
  },
}`,...Vt.parameters?.docs?.source}}},Ht.parameters={...Ht.parameters,docs:{...Ht.parameters?.docs,source:{originalSource:`{
  render: () => <StackedDialogsDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByText('대화상자 #1 (ID: 1)'));
    await userEvent.click(
      canvas.getByRole('button', { name: '+ 새 다이얼로그 추가' }),
    );
  },
}`,...Ht.parameters?.docs?.source}}},Ut.parameters={...Ut.parameters,docs:{...Ut.parameters?.docs,source:{originalSource:`{
  render: args => <ControlledPopoutDemo {...args} />,
  args: {
    title: '제어형 다이얼로그',
    width: 460,
    height: 280,
    allowPopout: true,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const originalOpen = globalThis.open;
    const mock = createMockPopup('Controlled Dialog Popup', 460, 280);
    globalThis.open = fn(() => mock.popup);

    try {
      await userEvent.click(
        canvas.getByRole('button', { name: '외부 버튼으로 새 창 분리' }),
      );

      mock.markClosed();
      await new Promise(resolve => setTimeout(resolve, 260));
      await expect(args.onPopoutChange).toHaveBeenCalledWith(false);
    } finally {
      globalThis.open = originalOpen;
    }
  },
}`,...Ut.parameters?.docs?.source}}},Wt.parameters={...Wt.parameters,docs:{...Wt.parameters?.docs,source:{originalSource:`{
  render: () => (
    <div className="relative h-screen w-screen bg-neutral-100">
      <Dialog
        title="비제어 팝아웃"
        width={460}
        height={280}
        loading
        allowPopout
      >
        <div>비제어 팝아웃 본문</div>
      </Dialog>
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const originalOpen = globalThis.open;

    const popup1 = createInteractiveMockPopup('Uncontrolled 1');
    const popup2 = createInteractiveMockPopup('Uncontrolled 2');
    let openCount = 0;
    globalThis.open = fn(() => {
      openCount += 1;
      return openCount === 1 ? popup1 : popup2;
    });

    try {
      await userEvent.click(
        canvas.getByRole('button', { name: '새 창에서 보기' }),
      );
      await expect(
        canvas.queryByRole('button', { name: '새 창에서 보기' }),
      ).not.toBeInTheDocument();

      popup1.close();
      await expect(
        await canvas.findByRole('button', { name: '새 창에서 보기' }),
      ).toBeInTheDocument();

      await userEvent.click(
        canvas.getByRole('button', { name: '새 창에서 보기' }),
      );
      globalThis.dispatchEvent(new Event('beforeunload'));
      await expect(popup2.closed).toBe(true);
    } finally {
      globalThis.open = originalOpen;
    }
  },
}`,...Wt.parameters?.docs?.source}}},Gt.parameters={...Gt.parameters,docs:{...Gt.parameters?.docs,source:{originalSource:`{
  render: () => {
    let rootEl = document.querySelector('#areoDialogRoot');
    if (!rootEl) {
      rootEl = document.createElement('div');
      rootEl.id = 'areoDialogRoot';
      document.body.appendChild(rootEl);
    }

    return (
      <div className="relative h-screen w-screen bg-neutral-100">
        <Dialog
          usePortal
          title="포털 루트 및 최소 크기 폴백"
          minWidth={Number.NaN}
          minHeight={null as unknown as number}
          width={360}
          height={220}
        >
          <div>#areoDialogRoot 내부 렌더링</div>
        </Dialog>

        <Dialog
          isPoppedOut
          title="초기 팝아웃 다이얼로그"
          width={360}
          height={220}
        >
          <div>초기 팝아웃 본문</div>
        </Dialog>
      </div>
    );
  },
  play: async () => {
    const originalOpen = globalThis.open;
    const mock = createMockPopup('Initial Popout Dialog', 360, 220);
    globalThis.open = fn(() => mock.popup);

    try {
      const portalRoot = document.querySelector('#areoDialogRoot');
      await expect(portalRoot).not.toBeNull();
      if (portalRoot) {
        await expect(
          within(portalRoot as HTMLElement).getByText(
            '#areoDialogRoot 내부 렌더링',
          ),
        ).toBeInTheDocument();
      }
      portalRoot?.remove();
    } finally {
      globalThis.open = originalOpen;
    }
  },
}`,...Gt.parameters?.docs?.source}}},Kt.parameters={...Kt.parameters,docs:{...Kt.parameters?.docs,source:{originalSource:`{
  render: () => <ScopedNestedModalDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    // 1) 내부 scoped 모달 열기
    await userEvent.click(
      canvas.getByRole('button', { name: '레이어 관리 열기' }),
    );
    const innerDialog = await canvas.findByRole('dialog', {
      name: '레이어 관리',
    });
    await expect(innerDialog).toHaveAttribute('aria-modal', 'true');

    const scopedWrapper = innerDialog.closest('.areo-dialog-wrapper');
    await expect(scopedWrapper).toHaveClass('absolute');

    // 2) closeOnBackdropClick=false 이므로 내부 백드롭 클릭 시 유지
    const backdropButtons = canvas.getAllByRole('button', {
      name: '대화상자 닫기',
    });
    const innerBackdrop = backdropButtons.at(-1);
    if (innerBackdrop) {
      await userEvent.click(innerBackdrop);
    }
    await expect(
      canvas.getByRole('dialog', { name: '레이어 관리' }),
    ).toBeInTheDocument();

    // 3) 첫 번째 ESC -> 최상단 내부 모달만 닫히고 상위 다이얼로그는 유지
    await userEvent.keyboard('{Escape}');
    await expect(
      canvas.queryByRole('dialog', { name: '레이어 관리' }),
    ).not.toBeInTheDocument();
    await expect(canvas.getByText('상위 다이얼로그 본문')).toBeInTheDocument();

    // 4) 두 번째 ESC -> 상위 다이얼로그 닫힘
    await userEvent.keyboard('{Escape}');
    await expect(
      canvas.queryByText('상위 다이얼로그 본문'),
    ).not.toBeInTheDocument();
  },
}`,...Kt.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  render: () => <ContainerPortalScopedDemo />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const host = canvas.getByTestId('scoped-portal-host');

    const dialog = await within(host).findByRole('dialog', {
      name: '컨테이너 포털 모달',
    });
    await expect(dialog).toBeInTheDocument();

    // 기본값 closeOnBackdropClick=true 이므로 백드롭 클릭 시 닫힘
    await userEvent.click(
      within(host).getByRole('button', { name: '대화상자 닫기' }),
    );
    await expect(
      within(host).queryByRole('dialog', { name: '컨테이너 포털 모달' }),
    ).not.toBeInTheDocument();
  },
}`,...$.parameters?.docs?.source}}}})))()}Jt();export{$ as ContainerPortalScoped,Ut as ControlledPopout,X as Default,Vt as Loading,Q as NoTitlePortal,Gt as PortalRootAndMinFallback,Z as Resizable,Kt as ScopedNestedModal,Ht as StackedDialogs,Wt as UncontrolledPopoutLifecycle,Bt as WithBackdrop,qt as __namedExportsOrder,Rt as default};