const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index.esm-B9yK9rWr.js","assets/index.esm2017-DM8SyFG4.js","assets/index.esm-0wC29Slf.js","assets/index.esm-B5shWoOG.js","assets/PlaygroundPage-D2E5jYpE.js","assets/Markdown-C359sxgj.js","assets/pyodide-0OcjmCEp.js","assets/pencil-BOP0QPZA.js","assets/CoursesPage-7WGhSFUP.js","assets/search-COuWHffK.js","assets/PracticePage-Q2qjlfH_.js","assets/AccountPage-BcB6X68-.js","assets/calendar-days-sAIufv4T.js","assets/receipt-CQeRD2av.js","assets/lock-BN-u-bZN.js","assets/BlogPage-Dfpe41vm.js","assets/BlogThumb-BAQztMM8.js","assets/BlogPostPage-D94fiEBD.js","assets/Toc-CXWSUGtx.js","assets/link-2-CAjnCSr8.js","assets/TheoryPage-UOCnwkHr.js","assets/TheoryLessonPage-Da2vZOsC.js","assets/menu-D_p_eMnO.js","assets/AdminPage-CaYuu-C8.js","assets/VideoPlayer-klDEi5VS.js","assets/CourseLearnPage-DMI9Tjn7.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const r of a)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(a){const r={};return a.integrity&&(r.integrity=a.integrity),a.referrerPolicy&&(r.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?r.credentials="include":a.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(a){if(a.ep)return;a.ep=!0;const r=t(a);fetch(a.href,r)}})();function zd(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Vc={exports:{}},Qa={},Fc={exports:{}},z={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Li=Symbol.for("react.element"),Vd=Symbol.for("react.portal"),Fd=Symbol.for("react.fragment"),qd=Symbol.for("react.strict_mode"),Wd=Symbol.for("react.profiler"),Gd=Symbol.for("react.provider"),$d=Symbol.for("react.context"),Kd=Symbol.for("react.forward_ref"),Ud=Symbol.for("react.suspense"),Qd=Symbol.for("react.memo"),Xd=Symbol.for("react.lazy"),ml=Symbol.iterator;function Jd(n){return n===null||typeof n!="object"?null:(n=ml&&n[ml]||n["@@iterator"],typeof n=="function"?n:null)}var qc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Wc=Object.assign,Gc={};function Bt(n,e,t){this.props=n,this.context=e,this.refs=Gc,this.updater=t||qc}Bt.prototype.isReactComponent={};Bt.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Bt.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function $c(){}$c.prototype=Bt.prototype;function es(n,e,t){this.props=n,this.context=e,this.refs=Gc,this.updater=t||qc}var ts=es.prototype=new $c;ts.constructor=es;Wc(ts,Bt.prototype);ts.isPureReactComponent=!0;var pl=Array.isArray,Kc=Object.prototype.hasOwnProperty,is={current:null},Uc={key:!0,ref:!0,__self:!0,__source:!0};function Qc(n,e,t){var i,a={},r=null,s=null;if(e!=null)for(i in e.ref!==void 0&&(s=e.ref),e.key!==void 0&&(r=""+e.key),e)Kc.call(e,i)&&!Uc.hasOwnProperty(i)&&(a[i]=e[i]);var c=arguments.length-2;if(c===1)a.children=t;else if(1<c){for(var l=Array(c),u=0;u<c;u++)l[u]=arguments[u+2];a.children=l}if(n&&n.defaultProps)for(i in c=n.defaultProps,c)a[i]===void 0&&(a[i]=c[i]);return{$$typeof:Li,type:n,key:r,ref:s,props:a,_owner:is.current}}function Yd(n,e){return{$$typeof:Li,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function as(n){return typeof n=="object"&&n!==null&&n.$$typeof===Li}function Zd(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var fl=/\/+/g;function _r(n,e){return typeof n=="object"&&n!==null&&n.key!=null?Zd(""+n.key):e.toString(36)}function aa(n,e,t,i,a){var r=typeof n;(r==="undefined"||r==="boolean")&&(n=null);var s=!1;if(n===null)s=!0;else switch(r){case"string":case"number":s=!0;break;case"object":switch(n.$$typeof){case Li:case Vd:s=!0}}if(s)return s=n,a=a(s),n=i===""?"."+_r(s,0):i,pl(a)?(t="",n!=null&&(t=n.replace(fl,"$&/")+"/"),aa(a,e,t,"",function(u){return u})):a!=null&&(as(a)&&(a=Yd(a,t+(!a.key||s&&s.key===a.key?"":(""+a.key).replace(fl,"$&/")+"/")+n)),e.push(a)),1;if(s=0,i=i===""?".":i+":",pl(n))for(var c=0;c<n.length;c++){r=n[c];var l=i+_r(r,c);s+=aa(r,e,t,l,a)}else if(l=Jd(n),typeof l=="function")for(n=l.call(n),c=0;!(r=n.next()).done;)r=r.value,l=i+_r(r,c++),s+=aa(r,e,t,l,a);else if(r==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return s}function Hi(n,e,t){if(n==null)return n;var i=[],a=0;return aa(n,i,"","",function(r){return e.call(t,r,a++)}),i}function ng(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Nn={current:null},ra={transition:null},eg={ReactCurrentDispatcher:Nn,ReactCurrentBatchConfig:ra,ReactCurrentOwner:is};function Xc(){throw Error("act(...) is not supported in production builds of React.")}z.Children={map:Hi,forEach:function(n,e,t){Hi(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return Hi(n,function(){e++}),e},toArray:function(n){return Hi(n,function(e){return e})||[]},only:function(n){if(!as(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};z.Component=Bt;z.Fragment=Fd;z.Profiler=Wd;z.PureComponent=es;z.StrictMode=qd;z.Suspense=Ud;z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=eg;z.act=Xc;z.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Wc({},n.props),a=n.key,r=n.ref,s=n._owner;if(e!=null){if(e.ref!==void 0&&(r=e.ref,s=is.current),e.key!==void 0&&(a=""+e.key),n.type&&n.type.defaultProps)var c=n.type.defaultProps;for(l in e)Kc.call(e,l)&&!Uc.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&c!==void 0?c[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){c=Array(l);for(var u=0;u<l;u++)c[u]=arguments[u+2];i.children=c}return{$$typeof:Li,type:n.type,key:a,ref:r,props:i,_owner:s}};z.createContext=function(n){return n={$$typeof:$d,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Gd,_context:n},n.Consumer=n};z.createElement=Qc;z.createFactory=function(n){var e=Qc.bind(null,n);return e.type=n,e};z.createRef=function(){return{current:null}};z.forwardRef=function(n){return{$$typeof:Kd,render:n}};z.isValidElement=as;z.lazy=function(n){return{$$typeof:Xd,_payload:{_status:-1,_result:n},_init:ng}};z.memo=function(n,e){return{$$typeof:Qd,type:n,compare:e===void 0?null:e}};z.startTransition=function(n){var e=ra.transition;ra.transition={};try{n()}finally{ra.transition=e}};z.unstable_act=Xc;z.useCallback=function(n,e){return Nn.current.useCallback(n,e)};z.useContext=function(n){return Nn.current.useContext(n)};z.useDebugValue=function(){};z.useDeferredValue=function(n){return Nn.current.useDeferredValue(n)};z.useEffect=function(n,e){return Nn.current.useEffect(n,e)};z.useId=function(){return Nn.current.useId()};z.useImperativeHandle=function(n,e,t){return Nn.current.useImperativeHandle(n,e,t)};z.useInsertionEffect=function(n,e){return Nn.current.useInsertionEffect(n,e)};z.useLayoutEffect=function(n,e){return Nn.current.useLayoutEffect(n,e)};z.useMemo=function(n,e){return Nn.current.useMemo(n,e)};z.useReducer=function(n,e,t){return Nn.current.useReducer(n,e,t)};z.useRef=function(n){return Nn.current.useRef(n)};z.useState=function(n){return Nn.current.useState(n)};z.useSyncExternalStore=function(n,e,t){return Nn.current.useSyncExternalStore(n,e,t)};z.useTransition=function(){return Nn.current.useTransition()};z.version="18.3.1";Fc.exports=z;var b=Fc.exports;const Xa=zd(b);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tg=b,ig=Symbol.for("react.element"),ag=Symbol.for("react.fragment"),rg=Object.prototype.hasOwnProperty,og=tg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,sg={key:!0,ref:!0,__self:!0,__source:!0};function Jc(n,e,t){var i,a={},r=null,s=null;t!==void 0&&(r=""+t),e.key!==void 0&&(r=""+e.key),e.ref!==void 0&&(s=e.ref);for(i in e)rg.call(e,i)&&!sg.hasOwnProperty(i)&&(a[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)a[i]===void 0&&(a[i]=e[i]);return{$$typeof:ig,type:n,key:r,ref:s,props:a,_owner:og.current}}Qa.Fragment=ag;Qa.jsx=Jc;Qa.jsxs=Jc;Vc.exports=Qa;var o=Vc.exports,Yr={},Yc={exports:{}},Rn={},Zc={exports:{}},nh={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(w,j){var O=w.length;w.push(j);n:for(;0<O;){var G=O-1>>>1,I=w[G];if(0<a(I,j))w[G]=j,w[O]=I,O=G;else break n}}function t(w){return w.length===0?null:w[0]}function i(w){if(w.length===0)return null;var j=w[0],O=w.pop();if(O!==j){w[0]=O;n:for(var G=0,I=w.length,xn=I>>>1;G<xn;){var Cn=2*(G+1)-1,ke=w[Cn],Pn=Cn+1,We=w[Pn];if(0>a(ke,O))Pn<I&&0>a(We,ke)?(w[G]=We,w[Pn]=O,G=Pn):(w[G]=ke,w[Cn]=O,G=Cn);else if(Pn<I&&0>a(We,O))w[G]=We,w[Pn]=O,G=Pn;else break n}}return j}function a(w,j){var O=w.sortIndex-j.sortIndex;return O!==0?O:w.id-j.id}if(typeof performance=="object"&&typeof performance.now=="function"){var r=performance;n.unstable_now=function(){return r.now()}}else{var s=Date,c=s.now();n.unstable_now=function(){return s.now()-c}}var l=[],u=[],f=1,p=null,m=3,y=!1,v=!1,k=!1,A=typeof setTimeout=="function"?setTimeout:null,g=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function d(w){for(var j=t(u);j!==null;){if(j.callback===null)i(u);else if(j.startTime<=w)i(u),j.sortIndex=j.expirationTime,e(l,j);else break;j=t(u)}}function x(w){if(k=!1,d(w),!v)if(t(l)!==null)v=!0,tn(C);else{var j=t(u);j!==null&&Y(x,j.startTime-w)}}function C(w,j){v=!1,k&&(k=!1,g(P),P=-1),y=!0;var O=m;try{for(d(j),p=t(l);p!==null&&(!(p.expirationTime>j)||w&&!L());){var G=p.callback;if(typeof G=="function"){p.callback=null,m=p.priorityLevel;var I=G(p.expirationTime<=j);j=n.unstable_now(),typeof I=="function"?p.callback=I:p===t(l)&&i(l),d(j)}else i(l);p=t(l)}if(p!==null)var xn=!0;else{var Cn=t(u);Cn!==null&&Y(x,Cn.startTime-j),xn=!1}return xn}finally{p=null,m=O,y=!1}}var S=!1,T=null,P=-1,D=5,N=-1;function L(){return!(n.unstable_now()-N<D)}function H(){if(T!==null){var w=n.unstable_now();N=w;var j=!0;try{j=T(!0,w)}finally{j?q():(S=!1,T=null)}}else S=!1}var q;if(typeof h=="function")q=function(){h(H)};else if(typeof MessageChannel<"u"){var $=new MessageChannel,J=$.port2;$.port1.onmessage=H,q=function(){J.postMessage(null)}}else q=function(){A(H,0)};function tn(w){T=w,S||(S=!0,q())}function Y(w,j){P=A(function(){w(n.unstable_now())},j)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(w){w.callback=null},n.unstable_continueExecution=function(){v||y||(v=!0,tn(C))},n.unstable_forceFrameRate=function(w){0>w||125<w?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<w?Math.floor(1e3/w):5},n.unstable_getCurrentPriorityLevel=function(){return m},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(w){switch(m){case 1:case 2:case 3:var j=3;break;default:j=m}var O=m;m=j;try{return w()}finally{m=O}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(w,j){switch(w){case 1:case 2:case 3:case 4:case 5:break;default:w=3}var O=m;m=w;try{return j()}finally{m=O}},n.unstable_scheduleCallback=function(w,j,O){var G=n.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?G+O:G):O=G,w){case 1:var I=-1;break;case 2:I=250;break;case 5:I=1073741823;break;case 4:I=1e4;break;default:I=5e3}return I=O+I,w={id:f++,callback:j,priorityLevel:w,startTime:O,expirationTime:I,sortIndex:-1},O>G?(w.sortIndex=O,e(u,w),t(l)===null&&w===t(u)&&(k?(g(P),P=-1):k=!0,Y(x,O-G))):(w.sortIndex=I,e(l,w),v||y||(v=!0,tn(C))),w},n.unstable_shouldYield=L,n.unstable_wrapCallback=function(w){var j=m;return function(){var O=m;m=j;try{return w.apply(this,arguments)}finally{m=O}}}})(nh);Zc.exports=nh;var lg=Zc.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var cg=b,Hn=lg;function _(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var eh=new Set,gi={};function lt(n,e){Et(n,e),Et(n+"Capture",e)}function Et(n,e){for(gi[n]=e,n=0;n<e.length;n++)eh.add(e[n])}var pe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zr=Object.prototype.hasOwnProperty,hg=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,yl={},vl={};function ug(n){return Zr.call(vl,n)?!0:Zr.call(yl,n)?!1:hg.test(n)?vl[n]=!0:(yl[n]=!0,!1)}function dg(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function gg(n,e,t,i){if(e===null||typeof e>"u"||dg(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function jn(n,e,t,i,a,r,s){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=a,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=r,this.removeEmptyString=s}var vn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){vn[n]=new jn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];vn[e]=new jn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){vn[n]=new jn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){vn[n]=new jn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){vn[n]=new jn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){vn[n]=new jn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){vn[n]=new jn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){vn[n]=new jn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){vn[n]=new jn(n,5,!1,n.toLowerCase(),null,!1,!1)});var rs=/[\-:]([a-z])/g;function os(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(rs,os);vn[e]=new jn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(rs,os);vn[e]=new jn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(rs,os);vn[e]=new jn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){vn[n]=new jn(n,1,!1,n.toLowerCase(),null,!1,!1)});vn.xlinkHref=new jn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){vn[n]=new jn(n,1,!1,n.toLowerCase(),null,!0,!0)});function ss(n,e,t,i){var a=vn.hasOwnProperty(e)?vn[e]:null;(a!==null?a.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(gg(e,t,a,i)&&(t=null),i||a===null?ug(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):a.mustUseProperty?n[a.propertyName]=t===null?a.type===3?!1:"":t:(e=a.attributeName,i=a.attributeNamespace,t===null?n.removeAttribute(e):(a=a.type,t=a===3||a===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var be=cg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ri=Symbol.for("react.element"),dt=Symbol.for("react.portal"),gt=Symbol.for("react.fragment"),ls=Symbol.for("react.strict_mode"),no=Symbol.for("react.profiler"),th=Symbol.for("react.provider"),ih=Symbol.for("react.context"),cs=Symbol.for("react.forward_ref"),eo=Symbol.for("react.suspense"),to=Symbol.for("react.suspense_list"),hs=Symbol.for("react.memo"),_e=Symbol.for("react.lazy"),ah=Symbol.for("react.offscreen"),xl=Symbol.iterator;function Vt(n){return n===null||typeof n!="object"?null:(n=xl&&n[xl]||n["@@iterator"],typeof n=="function"?n:null)}var en=Object.assign,Cr;function Qt(n){if(Cr===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);Cr=e&&e[1]||""}return`
`+Cr+n}var Tr=!1;function Sr(n,e){if(!n||Tr)return"";Tr=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(n,[],e)}else{try{e.call()}catch(u){i=u}n.call(e.prototype)}else{try{throw Error()}catch(u){i=u}n()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var a=u.stack.split(`
`),r=i.stack.split(`
`),s=a.length-1,c=r.length-1;1<=s&&0<=c&&a[s]!==r[c];)c--;for(;1<=s&&0<=c;s--,c--)if(a[s]!==r[c]){if(s!==1||c!==1)do if(s--,c--,0>c||a[s]!==r[c]){var l=`
`+a[s].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=s&&0<=c);break}}}finally{Tr=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Qt(n):""}function mg(n){switch(n.tag){case 5:return Qt(n.type);case 16:return Qt("Lazy");case 13:return Qt("Suspense");case 19:return Qt("SuspenseList");case 0:case 2:case 15:return n=Sr(n.type,!1),n;case 11:return n=Sr(n.type.render,!1),n;case 1:return n=Sr(n.type,!0),n;default:return""}}function io(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case gt:return"Fragment";case dt:return"Portal";case no:return"Profiler";case ls:return"StrictMode";case eo:return"Suspense";case to:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case ih:return(n.displayName||"Context")+".Consumer";case th:return(n._context.displayName||"Context")+".Provider";case cs:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case hs:return e=n.displayName||null,e!==null?e:io(n.type)||"Memo";case _e:e=n._payload,n=n._init;try{return io(n(e))}catch{}}return null}function pg(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return io(e);case 8:return e===ls?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function He(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function rh(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function fg(n){var e=rh(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var a=t.get,r=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return a.call(this)},set:function(s){i=""+s,r.call(this,s)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(s){i=""+s},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function zi(n){n._valueTracker||(n._valueTracker=fg(n))}function oh(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=rh(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function ya(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ao(n,e){var t=e.checked;return en({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function bl(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=He(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function sh(n,e){e=e.checked,e!=null&&ss(n,"checked",e,!1)}function ro(n,e){sh(n,e);var t=He(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?oo(n,e.type,t):e.hasOwnProperty("defaultValue")&&oo(n,e.type,He(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function kl(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function oo(n,e,t){(e!=="number"||ya(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Xt=Array.isArray;function Ct(n,e,t,i){if(n=n.options,e){e={};for(var a=0;a<t.length;a++)e["$"+t[a]]=!0;for(t=0;t<n.length;t++)a=e.hasOwnProperty("$"+n[t].value),n[t].selected!==a&&(n[t].selected=a),a&&i&&(n[t].defaultSelected=!0)}else{for(t=""+He(t),e=null,a=0;a<n.length;a++){if(n[a].value===t){n[a].selected=!0,i&&(n[a].defaultSelected=!0);return}e!==null||n[a].disabled||(e=n[a])}e!==null&&(e.selected=!0)}}function so(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(_(91));return en({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function wl(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(_(92));if(Xt(t)){if(1<t.length)throw Error(_(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:He(t)}}function lh(n,e){var t=He(e.value),i=He(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function _l(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function ch(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function lo(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?ch(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Vi,hh=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,a){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,a)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Vi=Vi||document.createElement("div"),Vi.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Vi.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function mi(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ni={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},yg=["Webkit","ms","Moz","O"];Object.keys(ni).forEach(function(n){yg.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ni[e]=ni[n]})});function uh(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ni.hasOwnProperty(n)&&ni[n]?(""+e).trim():e+"px"}function dh(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,a=uh(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,a):n[t]=a}}var vg=en({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function co(n,e){if(e){if(vg[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(_(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(_(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(_(61))}if(e.style!=null&&typeof e.style!="object")throw Error(_(62))}}function ho(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var uo=null;function us(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var go=null,Tt=null,St=null;function Cl(n){if(n=Ai(n)){if(typeof go!="function")throw Error(_(280));var e=n.stateNode;e&&(e=er(e),go(n.stateNode,n.type,e))}}function gh(n){Tt?St?St.push(n):St=[n]:Tt=n}function mh(){if(Tt){var n=Tt,e=St;if(St=Tt=null,Cl(n),e)for(n=0;n<e.length;n++)Cl(e[n])}}function ph(n,e){return n(e)}function fh(){}var Nr=!1;function yh(n,e,t){if(Nr)return n(e,t);Nr=!0;try{return ph(n,e,t)}finally{Nr=!1,(Tt!==null||St!==null)&&(fh(),mh())}}function pi(n,e){var t=n.stateNode;if(t===null)return null;var i=er(t);if(i===null)return null;t=i[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(_(231,e,typeof t));return t}var mo=!1;if(pe)try{var Ft={};Object.defineProperty(Ft,"passive",{get:function(){mo=!0}}),window.addEventListener("test",Ft,Ft),window.removeEventListener("test",Ft,Ft)}catch{mo=!1}function xg(n,e,t,i,a,r,s,c,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(t,u)}catch(f){this.onError(f)}}var ei=!1,va=null,xa=!1,po=null,bg={onError:function(n){ei=!0,va=n}};function kg(n,e,t,i,a,r,s,c,l){ei=!1,va=null,xg.apply(bg,arguments)}function wg(n,e,t,i,a,r,s,c,l){if(kg.apply(this,arguments),ei){if(ei){var u=va;ei=!1,va=null}else throw Error(_(198));xa||(xa=!0,po=u)}}function ct(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function vh(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Tl(n){if(ct(n)!==n)throw Error(_(188))}function _g(n){var e=n.alternate;if(!e){if(e=ct(n),e===null)throw Error(_(188));return e!==n?null:n}for(var t=n,i=e;;){var a=t.return;if(a===null)break;var r=a.alternate;if(r===null){if(i=a.return,i!==null){t=i;continue}break}if(a.child===r.child){for(r=a.child;r;){if(r===t)return Tl(a),n;if(r===i)return Tl(a),e;r=r.sibling}throw Error(_(188))}if(t.return!==i.return)t=a,i=r;else{for(var s=!1,c=a.child;c;){if(c===t){s=!0,t=a,i=r;break}if(c===i){s=!0,i=a,t=r;break}c=c.sibling}if(!s){for(c=r.child;c;){if(c===t){s=!0,t=r,i=a;break}if(c===i){s=!0,i=r,t=a;break}c=c.sibling}if(!s)throw Error(_(189))}}if(t.alternate!==i)throw Error(_(190))}if(t.tag!==3)throw Error(_(188));return t.stateNode.current===t?n:e}function xh(n){return n=_g(n),n!==null?bh(n):null}function bh(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=bh(n);if(e!==null)return e;n=n.sibling}return null}var kh=Hn.unstable_scheduleCallback,Sl=Hn.unstable_cancelCallback,Cg=Hn.unstable_shouldYield,Tg=Hn.unstable_requestPaint,on=Hn.unstable_now,Sg=Hn.unstable_getCurrentPriorityLevel,ds=Hn.unstable_ImmediatePriority,wh=Hn.unstable_UserBlockingPriority,ba=Hn.unstable_NormalPriority,Ng=Hn.unstable_LowPriority,_h=Hn.unstable_IdlePriority,Ja=null,re=null;function jg(n){if(re&&typeof re.onCommitFiberRoot=="function")try{re.onCommitFiberRoot(Ja,n,void 0,(n.current.flags&128)===128)}catch{}}var Zn=Math.clz32?Math.clz32:Lg,Pg=Math.log,Eg=Math.LN2;function Lg(n){return n>>>=0,n===0?32:31-(Pg(n)/Eg|0)|0}var Fi=64,qi=4194304;function Jt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function ka(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,a=n.suspendedLanes,r=n.pingedLanes,s=t&268435455;if(s!==0){var c=s&~a;c!==0?i=Jt(c):(r&=s,r!==0&&(i=Jt(r)))}else s=t&~a,s!==0?i=Jt(s):r!==0&&(i=Jt(r));if(i===0)return 0;if(e!==0&&e!==i&&!(e&a)&&(a=i&-i,r=e&-e,a>=r||a===16&&(r&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Zn(e),a=1<<t,i|=n[t],e&=~a;return i}function Mg(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Dg(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,a=n.expirationTimes,r=n.pendingLanes;0<r;){var s=31-Zn(r),c=1<<s,l=a[s];l===-1?(!(c&t)||c&i)&&(a[s]=Mg(c,e)):l<=e&&(n.expiredLanes|=c),r&=~c}}function fo(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ch(){var n=Fi;return Fi<<=1,!(Fi&4194240)&&(Fi=64),n}function jr(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Mi(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Zn(e),n[e]=t}function Ag(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var a=31-Zn(t),r=1<<a;e[a]=0,i[a]=-1,n[a]=-1,t&=~r}}function gs(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Zn(t),a=1<<i;a&e|n[i]&e&&(n[i]|=e),t&=~a}}var W=0;function Th(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Sh,ms,Nh,jh,Ph,yo=!1,Wi=[],Pe=null,Ee=null,Le=null,fi=new Map,yi=new Map,Te=[],Og="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Nl(n,e){switch(n){case"focusin":case"focusout":Pe=null;break;case"dragenter":case"dragleave":Ee=null;break;case"mouseover":case"mouseout":Le=null;break;case"pointerover":case"pointerout":fi.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":yi.delete(e.pointerId)}}function qt(n,e,t,i,a,r){return n===null||n.nativeEvent!==r?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:r,targetContainers:[a]},e!==null&&(e=Ai(e),e!==null&&ms(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),n)}function Ig(n,e,t,i,a){switch(e){case"focusin":return Pe=qt(Pe,n,e,t,i,a),!0;case"dragenter":return Ee=qt(Ee,n,e,t,i,a),!0;case"mouseover":return Le=qt(Le,n,e,t,i,a),!0;case"pointerover":var r=a.pointerId;return fi.set(r,qt(fi.get(r)||null,n,e,t,i,a)),!0;case"gotpointercapture":return r=a.pointerId,yi.set(r,qt(yi.get(r)||null,n,e,t,i,a)),!0}return!1}function Eh(n){var e=Ue(n.target);if(e!==null){var t=ct(e);if(t!==null){if(e=t.tag,e===13){if(e=vh(t),e!==null){n.blockedOn=e,Ph(n.priority,function(){Nh(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function oa(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=vo(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);uo=i,t.target.dispatchEvent(i),uo=null}else return e=Ai(t),e!==null&&ms(e),n.blockedOn=t,!1;e.shift()}return!0}function jl(n,e,t){oa(n)&&t.delete(e)}function Bg(){yo=!1,Pe!==null&&oa(Pe)&&(Pe=null),Ee!==null&&oa(Ee)&&(Ee=null),Le!==null&&oa(Le)&&(Le=null),fi.forEach(jl),yi.forEach(jl)}function Wt(n,e){n.blockedOn===e&&(n.blockedOn=null,yo||(yo=!0,Hn.unstable_scheduleCallback(Hn.unstable_NormalPriority,Bg)))}function vi(n){function e(a){return Wt(a,n)}if(0<Wi.length){Wt(Wi[0],n);for(var t=1;t<Wi.length;t++){var i=Wi[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Pe!==null&&Wt(Pe,n),Ee!==null&&Wt(Ee,n),Le!==null&&Wt(Le,n),fi.forEach(e),yi.forEach(e),t=0;t<Te.length;t++)i=Te[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Te.length&&(t=Te[0],t.blockedOn===null);)Eh(t),t.blockedOn===null&&Te.shift()}var Nt=be.ReactCurrentBatchConfig,wa=!0;function Hg(n,e,t,i){var a=W,r=Nt.transition;Nt.transition=null;try{W=1,ps(n,e,t,i)}finally{W=a,Nt.transition=r}}function Rg(n,e,t,i){var a=W,r=Nt.transition;Nt.transition=null;try{W=4,ps(n,e,t,i)}finally{W=a,Nt.transition=r}}function ps(n,e,t,i){if(wa){var a=vo(n,e,t,i);if(a===null)Hr(n,e,i,_a,t),Nl(n,i);else if(Ig(a,n,e,t,i))i.stopPropagation();else if(Nl(n,i),e&4&&-1<Og.indexOf(n)){for(;a!==null;){var r=Ai(a);if(r!==null&&Sh(r),r=vo(n,e,t,i),r===null&&Hr(n,e,i,_a,t),r===a)break;a=r}a!==null&&i.stopPropagation()}else Hr(n,e,i,null,t)}}var _a=null;function vo(n,e,t,i){if(_a=null,n=us(i),n=Ue(n),n!==null)if(e=ct(n),e===null)n=null;else if(t=e.tag,t===13){if(n=vh(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return _a=n,null}function Lh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Sg()){case ds:return 1;case wh:return 4;case ba:case Ng:return 16;case _h:return 536870912;default:return 16}default:return 16}}var Ne=null,fs=null,sa=null;function Mh(){if(sa)return sa;var n,e=fs,t=e.length,i,a="value"in Ne?Ne.value:Ne.textContent,r=a.length;for(n=0;n<t&&e[n]===a[n];n++);var s=t-n;for(i=1;i<=s&&e[t-i]===a[r-i];i++);return sa=a.slice(n,1<i?1-i:void 0)}function la(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Gi(){return!0}function Pl(){return!1}function zn(n){function e(t,i,a,r,s){this._reactName=t,this._targetInst=a,this.type=i,this.nativeEvent=r,this.target=s,this.currentTarget=null;for(var c in n)n.hasOwnProperty(c)&&(t=n[c],this[c]=t?t(r):r[c]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Gi:Pl,this.isPropagationStopped=Pl,this}return en(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Gi)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Gi)},persist:function(){},isPersistent:Gi}),e}var Ht={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ys=zn(Ht),Di=en({},Ht,{view:0,detail:0}),zg=zn(Di),Pr,Er,Gt,Ya=en({},Di,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vs,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Gt&&(Gt&&n.type==="mousemove"?(Pr=n.screenX-Gt.screenX,Er=n.screenY-Gt.screenY):Er=Pr=0,Gt=n),Pr)},movementY:function(n){return"movementY"in n?n.movementY:Er}}),El=zn(Ya),Vg=en({},Ya,{dataTransfer:0}),Fg=zn(Vg),qg=en({},Di,{relatedTarget:0}),Lr=zn(qg),Wg=en({},Ht,{animationName:0,elapsedTime:0,pseudoElement:0}),Gg=zn(Wg),$g=en({},Ht,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Kg=zn($g),Ug=en({},Ht,{data:0}),Ll=zn(Ug),Qg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Xg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yg(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=Jg[n])?!!e[n]:!1}function vs(){return Yg}var Zg=en({},Di,{key:function(n){if(n.key){var e=Qg[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=la(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Xg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vs,charCode:function(n){return n.type==="keypress"?la(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?la(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),nm=zn(Zg),em=en({},Ya,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ml=zn(em),tm=en({},Di,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vs}),im=zn(tm),am=en({},Ht,{propertyName:0,elapsedTime:0,pseudoElement:0}),rm=zn(am),om=en({},Ya,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),sm=zn(om),lm=[9,13,27,32],xs=pe&&"CompositionEvent"in window,ti=null;pe&&"documentMode"in document&&(ti=document.documentMode);var cm=pe&&"TextEvent"in window&&!ti,Dh=pe&&(!xs||ti&&8<ti&&11>=ti),Dl=" ",Al=!1;function Ah(n,e){switch(n){case"keyup":return lm.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Oh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var mt=!1;function hm(n,e){switch(n){case"compositionend":return Oh(e);case"keypress":return e.which!==32?null:(Al=!0,Dl);case"textInput":return n=e.data,n===Dl&&Al?null:n;default:return null}}function um(n,e){if(mt)return n==="compositionend"||!xs&&Ah(n,e)?(n=Mh(),sa=fs=Ne=null,mt=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Dh&&e.locale!=="ko"?null:e.data;default:return null}}var dm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ol(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!dm[n.type]:e==="textarea"}function Ih(n,e,t,i){gh(i),e=Ca(e,"onChange"),0<e.length&&(t=new ys("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ii=null,xi=null;function gm(n){Kh(n,0)}function Za(n){var e=yt(n);if(oh(e))return n}function mm(n,e){if(n==="change")return e}var Bh=!1;if(pe){var Mr;if(pe){var Dr="oninput"in document;if(!Dr){var Il=document.createElement("div");Il.setAttribute("oninput","return;"),Dr=typeof Il.oninput=="function"}Mr=Dr}else Mr=!1;Bh=Mr&&(!document.documentMode||9<document.documentMode)}function Bl(){ii&&(ii.detachEvent("onpropertychange",Hh),xi=ii=null)}function Hh(n){if(n.propertyName==="value"&&Za(xi)){var e=[];Ih(e,xi,n,us(n)),yh(gm,e)}}function pm(n,e,t){n==="focusin"?(Bl(),ii=e,xi=t,ii.attachEvent("onpropertychange",Hh)):n==="focusout"&&Bl()}function fm(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Za(xi)}function ym(n,e){if(n==="click")return Za(e)}function vm(n,e){if(n==="input"||n==="change")return Za(e)}function xm(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var ee=typeof Object.is=="function"?Object.is:xm;function bi(n,e){if(ee(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var a=t[i];if(!Zr.call(e,a)||!ee(n[a],e[a]))return!1}return!0}function Hl(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Rl(n,e){var t=Hl(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=Hl(t)}}function Rh(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?Rh(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function zh(){for(var n=window,e=ya();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=ya(n.document)}return e}function bs(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function bm(n){var e=zh(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&Rh(t.ownerDocument.documentElement,t)){if(i!==null&&bs(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var a=t.textContent.length,r=Math.min(i.start,a);i=i.end===void 0?r:Math.min(i.end,a),!n.extend&&r>i&&(a=i,i=r,r=a),a=Rl(t,r);var s=Rl(t,i);a&&s&&(n.rangeCount!==1||n.anchorNode!==a.node||n.anchorOffset!==a.offset||n.focusNode!==s.node||n.focusOffset!==s.offset)&&(e=e.createRange(),e.setStart(a.node,a.offset),n.removeAllRanges(),r>i?(n.addRange(e),n.extend(s.node,s.offset)):(e.setEnd(s.node,s.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var km=pe&&"documentMode"in document&&11>=document.documentMode,pt=null,xo=null,ai=null,bo=!1;function zl(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;bo||pt==null||pt!==ya(i)||(i=pt,"selectionStart"in i&&bs(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ai&&bi(ai,i)||(ai=i,i=Ca(xo,"onSelect"),0<i.length&&(e=new ys("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=pt)))}function $i(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var ft={animationend:$i("Animation","AnimationEnd"),animationiteration:$i("Animation","AnimationIteration"),animationstart:$i("Animation","AnimationStart"),transitionend:$i("Transition","TransitionEnd")},Ar={},Vh={};pe&&(Vh=document.createElement("div").style,"AnimationEvent"in window||(delete ft.animationend.animation,delete ft.animationiteration.animation,delete ft.animationstart.animation),"TransitionEvent"in window||delete ft.transitionend.transition);function nr(n){if(Ar[n])return Ar[n];if(!ft[n])return n;var e=ft[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Vh)return Ar[n]=e[t];return n}var Fh=nr("animationend"),qh=nr("animationiteration"),Wh=nr("animationstart"),Gh=nr("transitionend"),$h=new Map,Vl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ve(n,e){$h.set(n,e),lt(e,[n])}for(var Or=0;Or<Vl.length;Or++){var Ir=Vl[Or],wm=Ir.toLowerCase(),_m=Ir[0].toUpperCase()+Ir.slice(1);Ve(wm,"on"+_m)}Ve(Fh,"onAnimationEnd");Ve(qh,"onAnimationIteration");Ve(Wh,"onAnimationStart");Ve("dblclick","onDoubleClick");Ve("focusin","onFocus");Ve("focusout","onBlur");Ve(Gh,"onTransitionEnd");Et("onMouseEnter",["mouseout","mouseover"]);Et("onMouseLeave",["mouseout","mouseover"]);Et("onPointerEnter",["pointerout","pointerover"]);Et("onPointerLeave",["pointerout","pointerover"]);lt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));lt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));lt("onBeforeInput",["compositionend","keypress","textInput","paste"]);lt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));lt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));lt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Yt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Cm=new Set("cancel close invalid load scroll toggle".split(" ").concat(Yt));function Fl(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,wg(i,e,void 0,n),n.currentTarget=null}function Kh(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],a=i.event;i=i.listeners;n:{var r=void 0;if(e)for(var s=i.length-1;0<=s;s--){var c=i[s],l=c.instance,u=c.currentTarget;if(c=c.listener,l!==r&&a.isPropagationStopped())break n;Fl(a,c,u),r=l}else for(s=0;s<i.length;s++){if(c=i[s],l=c.instance,u=c.currentTarget,c=c.listener,l!==r&&a.isPropagationStopped())break n;Fl(a,c,u),r=l}}}if(xa)throw n=po,xa=!1,po=null,n}function U(n,e){var t=e[To];t===void 0&&(t=e[To]=new Set);var i=n+"__bubble";t.has(i)||(Uh(e,n,2,!1),t.add(i))}function Br(n,e,t){var i=0;e&&(i|=4),Uh(t,n,i,e)}var Ki="_reactListening"+Math.random().toString(36).slice(2);function ki(n){if(!n[Ki]){n[Ki]=!0,eh.forEach(function(t){t!=="selectionchange"&&(Cm.has(t)||Br(t,!1,n),Br(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Ki]||(e[Ki]=!0,Br("selectionchange",!1,e))}}function Uh(n,e,t,i){switch(Lh(e)){case 1:var a=Hg;break;case 4:a=Rg;break;default:a=ps}t=a.bind(null,e,t,n),a=void 0,!mo||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),i?a!==void 0?n.addEventListener(e,t,{capture:!0,passive:a}):n.addEventListener(e,t,!0):a!==void 0?n.addEventListener(e,t,{passive:a}):n.addEventListener(e,t,!1)}function Hr(n,e,t,i,a){var r=i;if(!(e&1)&&!(e&2)&&i!==null)n:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var c=i.stateNode.containerInfo;if(c===a||c.nodeType===8&&c.parentNode===a)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===a||l.nodeType===8&&l.parentNode===a))return;s=s.return}for(;c!==null;){if(s=Ue(c),s===null)return;if(l=s.tag,l===5||l===6){i=r=s;continue n}c=c.parentNode}}i=i.return}yh(function(){var u=r,f=us(t),p=[];n:{var m=$h.get(n);if(m!==void 0){var y=ys,v=n;switch(n){case"keypress":if(la(t)===0)break n;case"keydown":case"keyup":y=nm;break;case"focusin":v="focus",y=Lr;break;case"focusout":v="blur",y=Lr;break;case"beforeblur":case"afterblur":y=Lr;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=El;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=Fg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=im;break;case Fh:case qh:case Wh:y=Gg;break;case Gh:y=rm;break;case"scroll":y=zg;break;case"wheel":y=sm;break;case"copy":case"cut":case"paste":y=Kg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=Ml}var k=(e&4)!==0,A=!k&&n==="scroll",g=k?m!==null?m+"Capture":null:m;k=[];for(var h=u,d;h!==null;){d=h;var x=d.stateNode;if(d.tag===5&&x!==null&&(d=x,g!==null&&(x=pi(h,g),x!=null&&k.push(wi(h,x,d)))),A)break;h=h.return}0<k.length&&(m=new y(m,v,null,t,f),p.push({event:m,listeners:k}))}}if(!(e&7)){n:{if(m=n==="mouseover"||n==="pointerover",y=n==="mouseout"||n==="pointerout",m&&t!==uo&&(v=t.relatedTarget||t.fromElement)&&(Ue(v)||v[fe]))break n;if((y||m)&&(m=f.window===f?f:(m=f.ownerDocument)?m.defaultView||m.parentWindow:window,y?(v=t.relatedTarget||t.toElement,y=u,v=v?Ue(v):null,v!==null&&(A=ct(v),v!==A||v.tag!==5&&v.tag!==6)&&(v=null)):(y=null,v=u),y!==v)){if(k=El,x="onMouseLeave",g="onMouseEnter",h="mouse",(n==="pointerout"||n==="pointerover")&&(k=Ml,x="onPointerLeave",g="onPointerEnter",h="pointer"),A=y==null?m:yt(y),d=v==null?m:yt(v),m=new k(x,h+"leave",y,t,f),m.target=A,m.relatedTarget=d,x=null,Ue(f)===u&&(k=new k(g,h+"enter",v,t,f),k.target=d,k.relatedTarget=A,x=k),A=x,y&&v)e:{for(k=y,g=v,h=0,d=k;d;d=ht(d))h++;for(d=0,x=g;x;x=ht(x))d++;for(;0<h-d;)k=ht(k),h--;for(;0<d-h;)g=ht(g),d--;for(;h--;){if(k===g||g!==null&&k===g.alternate)break e;k=ht(k),g=ht(g)}k=null}else k=null;y!==null&&ql(p,m,y,k,!1),v!==null&&A!==null&&ql(p,A,v,k,!0)}}n:{if(m=u?yt(u):window,y=m.nodeName&&m.nodeName.toLowerCase(),y==="select"||y==="input"&&m.type==="file")var C=mm;else if(Ol(m))if(Bh)C=vm;else{C=fm;var S=pm}else(y=m.nodeName)&&y.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(C=ym);if(C&&(C=C(n,u))){Ih(p,C,t,f);break n}S&&S(n,m,u),n==="focusout"&&(S=m._wrapperState)&&S.controlled&&m.type==="number"&&oo(m,"number",m.value)}switch(S=u?yt(u):window,n){case"focusin":(Ol(S)||S.contentEditable==="true")&&(pt=S,xo=u,ai=null);break;case"focusout":ai=xo=pt=null;break;case"mousedown":bo=!0;break;case"contextmenu":case"mouseup":case"dragend":bo=!1,zl(p,t,f);break;case"selectionchange":if(km)break;case"keydown":case"keyup":zl(p,t,f)}var T;if(xs)n:{switch(n){case"compositionstart":var P="onCompositionStart";break n;case"compositionend":P="onCompositionEnd";break n;case"compositionupdate":P="onCompositionUpdate";break n}P=void 0}else mt?Ah(n,t)&&(P="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(P="onCompositionStart");P&&(Dh&&t.locale!=="ko"&&(mt||P!=="onCompositionStart"?P==="onCompositionEnd"&&mt&&(T=Mh()):(Ne=f,fs="value"in Ne?Ne.value:Ne.textContent,mt=!0)),S=Ca(u,P),0<S.length&&(P=new Ll(P,n,null,t,f),p.push({event:P,listeners:S}),T?P.data=T:(T=Oh(t),T!==null&&(P.data=T)))),(T=cm?hm(n,t):um(n,t))&&(u=Ca(u,"onBeforeInput"),0<u.length&&(f=new Ll("onBeforeInput","beforeinput",null,t,f),p.push({event:f,listeners:u}),f.data=T))}Kh(p,e)})}function wi(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Ca(n,e){for(var t=e+"Capture",i=[];n!==null;){var a=n,r=a.stateNode;a.tag===5&&r!==null&&(a=r,r=pi(n,t),r!=null&&i.unshift(wi(n,r,a)),r=pi(n,e),r!=null&&i.push(wi(n,r,a))),n=n.return}return i}function ht(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function ql(n,e,t,i,a){for(var r=e._reactName,s=[];t!==null&&t!==i;){var c=t,l=c.alternate,u=c.stateNode;if(l!==null&&l===i)break;c.tag===5&&u!==null&&(c=u,a?(l=pi(t,r),l!=null&&s.unshift(wi(t,l,c))):a||(l=pi(t,r),l!=null&&s.push(wi(t,l,c)))),t=t.return}s.length!==0&&n.push({event:e,listeners:s})}var Tm=/\r\n?/g,Sm=/\u0000|\uFFFD/g;function Wl(n){return(typeof n=="string"?n:""+n).replace(Tm,`
`).replace(Sm,"")}function Ui(n,e,t){if(e=Wl(e),Wl(n)!==e&&t)throw Error(_(425))}function Ta(){}var ko=null,wo=null;function _o(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Co=typeof setTimeout=="function"?setTimeout:void 0,Nm=typeof clearTimeout=="function"?clearTimeout:void 0,Gl=typeof Promise=="function"?Promise:void 0,jm=typeof queueMicrotask=="function"?queueMicrotask:typeof Gl<"u"?function(n){return Gl.resolve(null).then(n).catch(Pm)}:Co;function Pm(n){setTimeout(function(){throw n})}function Rr(n,e){var t=e,i=0;do{var a=t.nextSibling;if(n.removeChild(t),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(i===0){n.removeChild(a),vi(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=a}while(t);vi(e)}function Me(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function $l(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Rt=Math.random().toString(36).slice(2),ae="__reactFiber$"+Rt,_i="__reactProps$"+Rt,fe="__reactContainer$"+Rt,To="__reactEvents$"+Rt,Em="__reactListeners$"+Rt,Lm="__reactHandles$"+Rt;function Ue(n){var e=n[ae];if(e)return e;for(var t=n.parentNode;t;){if(e=t[fe]||t[ae]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=$l(n);n!==null;){if(t=n[ae])return t;n=$l(n)}return e}n=t,t=n.parentNode}return null}function Ai(n){return n=n[ae]||n[fe],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function yt(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(_(33))}function er(n){return n[_i]||null}var So=[],vt=-1;function Fe(n){return{current:n}}function Q(n){0>vt||(n.current=So[vt],So[vt]=null,vt--)}function K(n,e){vt++,So[vt]=n.current,n.current=e}var Re={},_n=Fe(Re),Mn=Fe(!1),tt=Re;function Lt(n,e){var t=n.type.contextTypes;if(!t)return Re;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var a={},r;for(r in t)a[r]=e[r];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=a),a}function Dn(n){return n=n.childContextTypes,n!=null}function Sa(){Q(Mn),Q(_n)}function Kl(n,e,t){if(_n.current!==Re)throw Error(_(168));K(_n,e),K(Mn,t)}function Qh(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var a in i)if(!(a in e))throw Error(_(108,pg(n)||"Unknown",a));return en({},t,i)}function Na(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Re,tt=_n.current,K(_n,n),K(Mn,Mn.current),!0}function Ul(n,e,t){var i=n.stateNode;if(!i)throw Error(_(169));t?(n=Qh(n,e,tt),i.__reactInternalMemoizedMergedChildContext=n,Q(Mn),Q(_n),K(_n,n)):Q(Mn),K(Mn,t)}var he=null,tr=!1,zr=!1;function Xh(n){he===null?he=[n]:he.push(n)}function Mm(n){tr=!0,Xh(n)}function qe(){if(!zr&&he!==null){zr=!0;var n=0,e=W;try{var t=he;for(W=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}he=null,tr=!1}catch(a){throw he!==null&&(he=he.slice(n+1)),kh(ds,qe),a}finally{W=e,zr=!1}}return null}var xt=[],bt=0,ja=null,Pa=0,Fn=[],qn=0,it=null,ue=1,de="";function $e(n,e){xt[bt++]=Pa,xt[bt++]=ja,ja=n,Pa=e}function Jh(n,e,t){Fn[qn++]=ue,Fn[qn++]=de,Fn[qn++]=it,it=n;var i=ue;n=de;var a=32-Zn(i)-1;i&=~(1<<a),t+=1;var r=32-Zn(e)+a;if(30<r){var s=a-a%5;r=(i&(1<<s)-1).toString(32),i>>=s,a-=s,ue=1<<32-Zn(e)+a|t<<a|i,de=r+n}else ue=1<<r|t<<a|i,de=n}function ks(n){n.return!==null&&($e(n,1),Jh(n,1,0))}function ws(n){for(;n===ja;)ja=xt[--bt],xt[bt]=null,Pa=xt[--bt],xt[bt]=null;for(;n===it;)it=Fn[--qn],Fn[qn]=null,de=Fn[--qn],Fn[qn]=null,ue=Fn[--qn],Fn[qn]=null}var Bn=null,In=null,X=!1,Yn=null;function Yh(n,e){var t=Wn(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Ql(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,Bn=n,In=Me(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,Bn=n,In=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=it!==null?{id:ue,overflow:de}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Wn(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,Bn=n,In=null,!0):!1;default:return!1}}function No(n){return(n.mode&1)!==0&&(n.flags&128)===0}function jo(n){if(X){var e=In;if(e){var t=e;if(!Ql(n,e)){if(No(n))throw Error(_(418));e=Me(t.nextSibling);var i=Bn;e&&Ql(n,e)?Yh(i,t):(n.flags=n.flags&-4097|2,X=!1,Bn=n)}}else{if(No(n))throw Error(_(418));n.flags=n.flags&-4097|2,X=!1,Bn=n}}}function Xl(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Bn=n}function Qi(n){if(n!==Bn)return!1;if(!X)return Xl(n),X=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!_o(n.type,n.memoizedProps)),e&&(e=In)){if(No(n))throw Zh(),Error(_(418));for(;e;)Yh(n,e),e=Me(e.nextSibling)}if(Xl(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(_(317));n:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){In=Me(n.nextSibling);break n}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}In=null}}else In=Bn?Me(n.stateNode.nextSibling):null;return!0}function Zh(){for(var n=In;n;)n=Me(n.nextSibling)}function Mt(){In=Bn=null,X=!1}function _s(n){Yn===null?Yn=[n]:Yn.push(n)}var Dm=be.ReactCurrentBatchConfig;function $t(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(_(309));var i=t.stateNode}if(!i)throw Error(_(147,n));var a=i,r=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===r?e.ref:(e=function(s){var c=a.refs;s===null?delete c[r]:c[r]=s},e._stringRef=r,e)}if(typeof n!="string")throw Error(_(284));if(!t._owner)throw Error(_(290,n))}return n}function Xi(n,e){throw n=Object.prototype.toString.call(e),Error(_(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function Jl(n){var e=n._init;return e(n._payload)}function nu(n){function e(g,h){if(n){var d=g.deletions;d===null?(g.deletions=[h],g.flags|=16):d.push(h)}}function t(g,h){if(!n)return null;for(;h!==null;)e(g,h),h=h.sibling;return null}function i(g,h){for(g=new Map;h!==null;)h.key!==null?g.set(h.key,h):g.set(h.index,h),h=h.sibling;return g}function a(g,h){return g=Ie(g,h),g.index=0,g.sibling=null,g}function r(g,h,d){return g.index=d,n?(d=g.alternate,d!==null?(d=d.index,d<h?(g.flags|=2,h):d):(g.flags|=2,h)):(g.flags|=1048576,h)}function s(g){return n&&g.alternate===null&&(g.flags|=2),g}function c(g,h,d,x){return h===null||h.tag!==6?(h=Kr(d,g.mode,x),h.return=g,h):(h=a(h,d),h.return=g,h)}function l(g,h,d,x){var C=d.type;return C===gt?f(g,h,d.props.children,x,d.key):h!==null&&(h.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===_e&&Jl(C)===h.type)?(x=a(h,d.props),x.ref=$t(g,h,d),x.return=g,x):(x=pa(d.type,d.key,d.props,null,g.mode,x),x.ref=$t(g,h,d),x.return=g,x)}function u(g,h,d,x){return h===null||h.tag!==4||h.stateNode.containerInfo!==d.containerInfo||h.stateNode.implementation!==d.implementation?(h=Ur(d,g.mode,x),h.return=g,h):(h=a(h,d.children||[]),h.return=g,h)}function f(g,h,d,x,C){return h===null||h.tag!==7?(h=Ze(d,g.mode,x,C),h.return=g,h):(h=a(h,d),h.return=g,h)}function p(g,h,d){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Kr(""+h,g.mode,d),h.return=g,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Ri:return d=pa(h.type,h.key,h.props,null,g.mode,d),d.ref=$t(g,null,h),d.return=g,d;case dt:return h=Ur(h,g.mode,d),h.return=g,h;case _e:var x=h._init;return p(g,x(h._payload),d)}if(Xt(h)||Vt(h))return h=Ze(h,g.mode,d,null),h.return=g,h;Xi(g,h)}return null}function m(g,h,d,x){var C=h!==null?h.key:null;if(typeof d=="string"&&d!==""||typeof d=="number")return C!==null?null:c(g,h,""+d,x);if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Ri:return d.key===C?l(g,h,d,x):null;case dt:return d.key===C?u(g,h,d,x):null;case _e:return C=d._init,m(g,h,C(d._payload),x)}if(Xt(d)||Vt(d))return C!==null?null:f(g,h,d,x,null);Xi(g,d)}return null}function y(g,h,d,x,C){if(typeof x=="string"&&x!==""||typeof x=="number")return g=g.get(d)||null,c(h,g,""+x,C);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ri:return g=g.get(x.key===null?d:x.key)||null,l(h,g,x,C);case dt:return g=g.get(x.key===null?d:x.key)||null,u(h,g,x,C);case _e:var S=x._init;return y(g,h,d,S(x._payload),C)}if(Xt(x)||Vt(x))return g=g.get(d)||null,f(h,g,x,C,null);Xi(h,x)}return null}function v(g,h,d,x){for(var C=null,S=null,T=h,P=h=0,D=null;T!==null&&P<d.length;P++){T.index>P?(D=T,T=null):D=T.sibling;var N=m(g,T,d[P],x);if(N===null){T===null&&(T=D);break}n&&T&&N.alternate===null&&e(g,T),h=r(N,h,P),S===null?C=N:S.sibling=N,S=N,T=D}if(P===d.length)return t(g,T),X&&$e(g,P),C;if(T===null){for(;P<d.length;P++)T=p(g,d[P],x),T!==null&&(h=r(T,h,P),S===null?C=T:S.sibling=T,S=T);return X&&$e(g,P),C}for(T=i(g,T);P<d.length;P++)D=y(T,g,P,d[P],x),D!==null&&(n&&D.alternate!==null&&T.delete(D.key===null?P:D.key),h=r(D,h,P),S===null?C=D:S.sibling=D,S=D);return n&&T.forEach(function(L){return e(g,L)}),X&&$e(g,P),C}function k(g,h,d,x){var C=Vt(d);if(typeof C!="function")throw Error(_(150));if(d=C.call(d),d==null)throw Error(_(151));for(var S=C=null,T=h,P=h=0,D=null,N=d.next();T!==null&&!N.done;P++,N=d.next()){T.index>P?(D=T,T=null):D=T.sibling;var L=m(g,T,N.value,x);if(L===null){T===null&&(T=D);break}n&&T&&L.alternate===null&&e(g,T),h=r(L,h,P),S===null?C=L:S.sibling=L,S=L,T=D}if(N.done)return t(g,T),X&&$e(g,P),C;if(T===null){for(;!N.done;P++,N=d.next())N=p(g,N.value,x),N!==null&&(h=r(N,h,P),S===null?C=N:S.sibling=N,S=N);return X&&$e(g,P),C}for(T=i(g,T);!N.done;P++,N=d.next())N=y(T,g,P,N.value,x),N!==null&&(n&&N.alternate!==null&&T.delete(N.key===null?P:N.key),h=r(N,h,P),S===null?C=N:S.sibling=N,S=N);return n&&T.forEach(function(H){return e(g,H)}),X&&$e(g,P),C}function A(g,h,d,x){if(typeof d=="object"&&d!==null&&d.type===gt&&d.key===null&&(d=d.props.children),typeof d=="object"&&d!==null){switch(d.$$typeof){case Ri:n:{for(var C=d.key,S=h;S!==null;){if(S.key===C){if(C=d.type,C===gt){if(S.tag===7){t(g,S.sibling),h=a(S,d.props.children),h.return=g,g=h;break n}}else if(S.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===_e&&Jl(C)===S.type){t(g,S.sibling),h=a(S,d.props),h.ref=$t(g,S,d),h.return=g,g=h;break n}t(g,S);break}else e(g,S);S=S.sibling}d.type===gt?(h=Ze(d.props.children,g.mode,x,d.key),h.return=g,g=h):(x=pa(d.type,d.key,d.props,null,g.mode,x),x.ref=$t(g,h,d),x.return=g,g=x)}return s(g);case dt:n:{for(S=d.key;h!==null;){if(h.key===S)if(h.tag===4&&h.stateNode.containerInfo===d.containerInfo&&h.stateNode.implementation===d.implementation){t(g,h.sibling),h=a(h,d.children||[]),h.return=g,g=h;break n}else{t(g,h);break}else e(g,h);h=h.sibling}h=Ur(d,g.mode,x),h.return=g,g=h}return s(g);case _e:return S=d._init,A(g,h,S(d._payload),x)}if(Xt(d))return v(g,h,d,x);if(Vt(d))return k(g,h,d,x);Xi(g,d)}return typeof d=="string"&&d!==""||typeof d=="number"?(d=""+d,h!==null&&h.tag===6?(t(g,h.sibling),h=a(h,d),h.return=g,g=h):(t(g,h),h=Kr(d,g.mode,x),h.return=g,g=h),s(g)):t(g,h)}return A}var Dt=nu(!0),eu=nu(!1),Ea=Fe(null),La=null,kt=null,Cs=null;function Ts(){Cs=kt=La=null}function Ss(n){var e=Ea.current;Q(Ea),n._currentValue=e}function Po(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function jt(n,e){La=n,Cs=kt=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Ln=!0),n.firstContext=null)}function $n(n){var e=n._currentValue;if(Cs!==n)if(n={context:n,memoizedValue:e,next:null},kt===null){if(La===null)throw Error(_(308));kt=n,La.dependencies={lanes:0,firstContext:n}}else kt=kt.next=n;return e}var Qe=null;function Ns(n){Qe===null?Qe=[n]:Qe.push(n)}function tu(n,e,t,i){var a=e.interleaved;return a===null?(t.next=t,Ns(e)):(t.next=a.next,a.next=t),e.interleaved=t,ye(n,i)}function ye(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Ce=!1;function js(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function iu(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function me(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function De(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,F&2){var a=i.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),i.pending=e,ye(n,t)}return a=i.interleaved,a===null?(e.next=e,Ns(i)):(e.next=a.next,a.next=e),i.interleaved=e,ye(n,t)}function ca(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,gs(n,t)}}function Yl(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var a=null,r=null;if(t=t.firstBaseUpdate,t!==null){do{var s={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};r===null?a=r=s:r=r.next=s,t=t.next}while(t!==null);r===null?a=r=e:r=r.next=e}else a=r=e;t={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:r,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Ma(n,e,t,i){var a=n.updateQueue;Ce=!1;var r=a.firstBaseUpdate,s=a.lastBaseUpdate,c=a.shared.pending;if(c!==null){a.shared.pending=null;var l=c,u=l.next;l.next=null,s===null?r=u:s.next=u,s=l;var f=n.alternate;f!==null&&(f=f.updateQueue,c=f.lastBaseUpdate,c!==s&&(c===null?f.firstBaseUpdate=u:c.next=u,f.lastBaseUpdate=l))}if(r!==null){var p=a.baseState;s=0,f=u=l=null,c=r;do{var m=c.lane,y=c.eventTime;if((i&m)===m){f!==null&&(f=f.next={eventTime:y,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});n:{var v=n,k=c;switch(m=e,y=t,k.tag){case 1:if(v=k.payload,typeof v=="function"){p=v.call(y,p,m);break n}p=v;break n;case 3:v.flags=v.flags&-65537|128;case 0:if(v=k.payload,m=typeof v=="function"?v.call(y,p,m):v,m==null)break n;p=en({},p,m);break n;case 2:Ce=!0}}c.callback!==null&&c.lane!==0&&(n.flags|=64,m=a.effects,m===null?a.effects=[c]:m.push(c))}else y={eventTime:y,lane:m,tag:c.tag,payload:c.payload,callback:c.callback,next:null},f===null?(u=f=y,l=p):f=f.next=y,s|=m;if(c=c.next,c===null){if(c=a.shared.pending,c===null)break;m=c,c=m.next,m.next=null,a.lastBaseUpdate=m,a.shared.pending=null}}while(!0);if(f===null&&(l=p),a.baseState=l,a.firstBaseUpdate=u,a.lastBaseUpdate=f,e=a.shared.interleaved,e!==null){a=e;do s|=a.lane,a=a.next;while(a!==e)}else r===null&&(a.shared.lanes=0);rt|=s,n.lanes=s,n.memoizedState=p}}function Zl(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],a=i.callback;if(a!==null){if(i.callback=null,i=t,typeof a!="function")throw Error(_(191,a));a.call(i)}}}var Oi={},oe=Fe(Oi),Ci=Fe(Oi),Ti=Fe(Oi);function Xe(n){if(n===Oi)throw Error(_(174));return n}function Ps(n,e){switch(K(Ti,e),K(Ci,n),K(oe,Oi),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:lo(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=lo(e,n)}Q(oe),K(oe,e)}function At(){Q(oe),Q(Ci),Q(Ti)}function au(n){Xe(Ti.current);var e=Xe(oe.current),t=lo(e,n.type);e!==t&&(K(Ci,n),K(oe,t))}function Es(n){Ci.current===n&&(Q(oe),Q(Ci))}var Z=Fe(0);function Da(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Vr=[];function Ls(){for(var n=0;n<Vr.length;n++)Vr[n]._workInProgressVersionPrimary=null;Vr.length=0}var ha=be.ReactCurrentDispatcher,Fr=be.ReactCurrentBatchConfig,at=0,nn=null,un=null,gn=null,Aa=!1,ri=!1,Si=0,Am=0;function bn(){throw Error(_(321))}function Ms(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!ee(n[t],e[t]))return!1;return!0}function Ds(n,e,t,i,a,r){if(at=r,nn=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ha.current=n===null||n.memoizedState===null?Hm:Rm,n=t(i,a),ri){r=0;do{if(ri=!1,Si=0,25<=r)throw Error(_(301));r+=1,gn=un=null,e.updateQueue=null,ha.current=zm,n=t(i,a)}while(ri)}if(ha.current=Oa,e=un!==null&&un.next!==null,at=0,gn=un=nn=null,Aa=!1,e)throw Error(_(300));return n}function As(){var n=Si!==0;return Si=0,n}function ie(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?nn.memoizedState=gn=n:gn=gn.next=n,gn}function Kn(){if(un===null){var n=nn.alternate;n=n!==null?n.memoizedState:null}else n=un.next;var e=gn===null?nn.memoizedState:gn.next;if(e!==null)gn=e,un=n;else{if(n===null)throw Error(_(310));un=n,n={memoizedState:un.memoizedState,baseState:un.baseState,baseQueue:un.baseQueue,queue:un.queue,next:null},gn===null?nn.memoizedState=gn=n:gn=gn.next=n}return gn}function Ni(n,e){return typeof e=="function"?e(n):e}function qr(n){var e=Kn(),t=e.queue;if(t===null)throw Error(_(311));t.lastRenderedReducer=n;var i=un,a=i.baseQueue,r=t.pending;if(r!==null){if(a!==null){var s=a.next;a.next=r.next,r.next=s}i.baseQueue=a=r,t.pending=null}if(a!==null){r=a.next,i=i.baseState;var c=s=null,l=null,u=r;do{var f=u.lane;if((at&f)===f)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:n(i,u.action);else{var p={lane:f,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(c=l=p,s=i):l=l.next=p,nn.lanes|=f,rt|=f}u=u.next}while(u!==null&&u!==r);l===null?s=i:l.next=c,ee(i,e.memoizedState)||(Ln=!0),e.memoizedState=i,e.baseState=s,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){a=n;do r=a.lane,nn.lanes|=r,rt|=r,a=a.next;while(a!==n)}else a===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Wr(n){var e=Kn(),t=e.queue;if(t===null)throw Error(_(311));t.lastRenderedReducer=n;var i=t.dispatch,a=t.pending,r=e.memoizedState;if(a!==null){t.pending=null;var s=a=a.next;do r=n(r,s.action),s=s.next;while(s!==a);ee(r,e.memoizedState)||(Ln=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),t.lastRenderedState=r}return[r,i]}function ru(){}function ou(n,e){var t=nn,i=Kn(),a=e(),r=!ee(i.memoizedState,a);if(r&&(i.memoizedState=a,Ln=!0),i=i.queue,Os(cu.bind(null,t,i,n),[n]),i.getSnapshot!==e||r||gn!==null&&gn.memoizedState.tag&1){if(t.flags|=2048,ji(9,lu.bind(null,t,i,a,e),void 0,null),mn===null)throw Error(_(349));at&30||su(t,e,a)}return a}function su(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=nn.updateQueue,e===null?(e={lastEffect:null,stores:null},nn.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function lu(n,e,t,i){e.value=t,e.getSnapshot=i,hu(e)&&uu(n)}function cu(n,e,t){return t(function(){hu(e)&&uu(n)})}function hu(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!ee(n,t)}catch{return!0}}function uu(n){var e=ye(n,1);e!==null&&ne(e,n,1,-1)}function nc(n){var e=ie();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ni,lastRenderedState:n},e.queue=n,n=n.dispatch=Bm.bind(null,nn,n),[e.memoizedState,n]}function ji(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=nn.updateQueue,e===null?(e={lastEffect:null,stores:null},nn.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function du(){return Kn().memoizedState}function ua(n,e,t,i){var a=ie();nn.flags|=n,a.memoizedState=ji(1|e,t,void 0,i===void 0?null:i)}function ir(n,e,t,i){var a=Kn();i=i===void 0?null:i;var r=void 0;if(un!==null){var s=un.memoizedState;if(r=s.destroy,i!==null&&Ms(i,s.deps)){a.memoizedState=ji(e,t,r,i);return}}nn.flags|=n,a.memoizedState=ji(1|e,t,r,i)}function ec(n,e){return ua(8390656,8,n,e)}function Os(n,e){return ir(2048,8,n,e)}function gu(n,e){return ir(4,2,n,e)}function mu(n,e){return ir(4,4,n,e)}function pu(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function fu(n,e,t){return t=t!=null?t.concat([n]):null,ir(4,4,pu.bind(null,e,n),t)}function Is(){}function yu(n,e){var t=Kn();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Ms(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function vu(n,e){var t=Kn();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Ms(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function xu(n,e,t){return at&21?(ee(t,e)||(t=Ch(),nn.lanes|=t,rt|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Ln=!0),n.memoizedState=t)}function Om(n,e){var t=W;W=t!==0&&4>t?t:4,n(!0);var i=Fr.transition;Fr.transition={};try{n(!1),e()}finally{W=t,Fr.transition=i}}function bu(){return Kn().memoizedState}function Im(n,e,t){var i=Oe(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},ku(n))wu(e,t);else if(t=tu(n,e,t,i),t!==null){var a=Sn();ne(t,n,i,a),_u(t,e,i)}}function Bm(n,e,t){var i=Oe(n),a={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(ku(n))wu(e,a);else{var r=n.alternate;if(n.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var s=e.lastRenderedState,c=r(s,t);if(a.hasEagerState=!0,a.eagerState=c,ee(c,s)){var l=e.interleaved;l===null?(a.next=a,Ns(e)):(a.next=l.next,l.next=a),e.interleaved=a;return}}catch{}finally{}t=tu(n,e,a,i),t!==null&&(a=Sn(),ne(t,n,i,a),_u(t,e,i))}}function ku(n){var e=n.alternate;return n===nn||e!==null&&e===nn}function wu(n,e){ri=Aa=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function _u(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,gs(n,t)}}var Oa={readContext:$n,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useInsertionEffect:bn,useLayoutEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useMutableSource:bn,useSyncExternalStore:bn,useId:bn,unstable_isNewReconciler:!1},Hm={readContext:$n,useCallback:function(n,e){return ie().memoizedState=[n,e===void 0?null:e],n},useContext:$n,useEffect:ec,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,ua(4194308,4,pu.bind(null,e,n),t)},useLayoutEffect:function(n,e){return ua(4194308,4,n,e)},useInsertionEffect:function(n,e){return ua(4,2,n,e)},useMemo:function(n,e){var t=ie();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=ie();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=Im.bind(null,nn,n),[i.memoizedState,n]},useRef:function(n){var e=ie();return n={current:n},e.memoizedState=n},useState:nc,useDebugValue:Is,useDeferredValue:function(n){return ie().memoizedState=n},useTransition:function(){var n=nc(!1),e=n[0];return n=Om.bind(null,n[1]),ie().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=nn,a=ie();if(X){if(t===void 0)throw Error(_(407));t=t()}else{if(t=e(),mn===null)throw Error(_(349));at&30||su(i,e,t)}a.memoizedState=t;var r={value:t,getSnapshot:e};return a.queue=r,ec(cu.bind(null,i,r,n),[n]),i.flags|=2048,ji(9,lu.bind(null,i,r,t,e),void 0,null),t},useId:function(){var n=ie(),e=mn.identifierPrefix;if(X){var t=de,i=ue;t=(i&~(1<<32-Zn(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Si++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=Am++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},Rm={readContext:$n,useCallback:yu,useContext:$n,useEffect:Os,useImperativeHandle:fu,useInsertionEffect:gu,useLayoutEffect:mu,useMemo:vu,useReducer:qr,useRef:du,useState:function(){return qr(Ni)},useDebugValue:Is,useDeferredValue:function(n){var e=Kn();return xu(e,un.memoizedState,n)},useTransition:function(){var n=qr(Ni)[0],e=Kn().memoizedState;return[n,e]},useMutableSource:ru,useSyncExternalStore:ou,useId:bu,unstable_isNewReconciler:!1},zm={readContext:$n,useCallback:yu,useContext:$n,useEffect:Os,useImperativeHandle:fu,useInsertionEffect:gu,useLayoutEffect:mu,useMemo:vu,useReducer:Wr,useRef:du,useState:function(){return Wr(Ni)},useDebugValue:Is,useDeferredValue:function(n){var e=Kn();return un===null?e.memoizedState=n:xu(e,un.memoizedState,n)},useTransition:function(){var n=Wr(Ni)[0],e=Kn().memoizedState;return[n,e]},useMutableSource:ru,useSyncExternalStore:ou,useId:bu,unstable_isNewReconciler:!1};function Xn(n,e){if(n&&n.defaultProps){e=en({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Eo(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:en({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var ar={isMounted:function(n){return(n=n._reactInternals)?ct(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Sn(),a=Oe(n),r=me(i,a);r.payload=e,t!=null&&(r.callback=t),e=De(n,r,a),e!==null&&(ne(e,n,a,i),ca(e,n,a))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Sn(),a=Oe(n),r=me(i,a);r.tag=1,r.payload=e,t!=null&&(r.callback=t),e=De(n,r,a),e!==null&&(ne(e,n,a,i),ca(e,n,a))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Sn(),i=Oe(n),a=me(t,i);a.tag=2,e!=null&&(a.callback=e),e=De(n,a,i),e!==null&&(ne(e,n,i,t),ca(e,n,i))}};function tc(n,e,t,i,a,r,s){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,r,s):e.prototype&&e.prototype.isPureReactComponent?!bi(t,i)||!bi(a,r):!0}function Cu(n,e,t){var i=!1,a=Re,r=e.contextType;return typeof r=="object"&&r!==null?r=$n(r):(a=Dn(e)?tt:_n.current,i=e.contextTypes,r=(i=i!=null)?Lt(n,a):Re),e=new e(t,r),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ar,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=a,n.__reactInternalMemoizedMaskedChildContext=r),e}function ic(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&ar.enqueueReplaceState(e,e.state,null)}function Lo(n,e,t,i){var a=n.stateNode;a.props=t,a.state=n.memoizedState,a.refs={},js(n);var r=e.contextType;typeof r=="object"&&r!==null?a.context=$n(r):(r=Dn(e)?tt:_n.current,a.context=Lt(n,r)),a.state=n.memoizedState,r=e.getDerivedStateFromProps,typeof r=="function"&&(Eo(n,e,r,t),a.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(e=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),e!==a.state&&ar.enqueueReplaceState(a,a.state,null),Ma(n,t,a,i),a.state=n.memoizedState),typeof a.componentDidMount=="function"&&(n.flags|=4194308)}function Ot(n,e){try{var t="",i=e;do t+=mg(i),i=i.return;while(i);var a=t}catch(r){a=`
Error generating stack: `+r.message+`
`+r.stack}return{value:n,source:e,stack:a,digest:null}}function Gr(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Mo(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var Vm=typeof WeakMap=="function"?WeakMap:Map;function Tu(n,e,t){t=me(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Ba||(Ba=!0,Fo=i),Mo(n,e)},t}function Su(n,e,t){t=me(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var a=e.value;t.payload=function(){return i(a)},t.callback=function(){Mo(n,e)}}var r=n.stateNode;return r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){Mo(n,e),typeof i!="function"&&(Ae===null?Ae=new Set([this]):Ae.add(this));var s=e.stack;this.componentDidCatch(e.value,{componentStack:s!==null?s:""})}),t}function ac(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new Vm;var a=new Set;i.set(e,a)}else a=i.get(e),a===void 0&&(a=new Set,i.set(e,a));a.has(t)||(a.add(t),n=ep.bind(null,n,e,t),e.then(n,n))}function rc(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function oc(n,e,t,i,a){return n.mode&1?(n.flags|=65536,n.lanes=a,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=me(-1,1),e.tag=2,De(t,e,1))),t.lanes|=1),n)}var Fm=be.ReactCurrentOwner,Ln=!1;function Tn(n,e,t,i){e.child=n===null?eu(e,null,t,i):Dt(e,n.child,t,i)}function sc(n,e,t,i,a){t=t.render;var r=e.ref;return jt(e,a),i=Ds(n,e,t,i,r,a),t=As(),n!==null&&!Ln?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~a,ve(n,e,a)):(X&&t&&ks(e),e.flags|=1,Tn(n,e,i,a),e.child)}function lc(n,e,t,i,a){if(n===null){var r=t.type;return typeof r=="function"&&!Ws(r)&&r.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=r,Nu(n,e,r,i,a)):(n=pa(t.type,null,i,e,e.mode,a),n.ref=e.ref,n.return=e,e.child=n)}if(r=n.child,!(n.lanes&a)){var s=r.memoizedProps;if(t=t.compare,t=t!==null?t:bi,t(s,i)&&n.ref===e.ref)return ve(n,e,a)}return e.flags|=1,n=Ie(r,i),n.ref=e.ref,n.return=e,e.child=n}function Nu(n,e,t,i,a){if(n!==null){var r=n.memoizedProps;if(bi(r,i)&&n.ref===e.ref)if(Ln=!1,e.pendingProps=i=r,(n.lanes&a)!==0)n.flags&131072&&(Ln=!0);else return e.lanes=n.lanes,ve(n,e,a)}return Do(n,e,t,i,a)}function ju(n,e,t){var i=e.pendingProps,a=i.children,r=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},K(_t,On),On|=t;else{if(!(t&1073741824))return n=r!==null?r.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,K(_t,On),On|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=r!==null?r.baseLanes:t,K(_t,On),On|=i}else r!==null?(i=r.baseLanes|t,e.memoizedState=null):i=t,K(_t,On),On|=i;return Tn(n,e,a,t),e.child}function Pu(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Do(n,e,t,i,a){var r=Dn(t)?tt:_n.current;return r=Lt(e,r),jt(e,a),t=Ds(n,e,t,i,r,a),i=As(),n!==null&&!Ln?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~a,ve(n,e,a)):(X&&i&&ks(e),e.flags|=1,Tn(n,e,t,a),e.child)}function cc(n,e,t,i,a){if(Dn(t)){var r=!0;Na(e)}else r=!1;if(jt(e,a),e.stateNode===null)da(n,e),Cu(e,t,i),Lo(e,t,i,a),i=!0;else if(n===null){var s=e.stateNode,c=e.memoizedProps;s.props=c;var l=s.context,u=t.contextType;typeof u=="object"&&u!==null?u=$n(u):(u=Dn(t)?tt:_n.current,u=Lt(e,u));var f=t.getDerivedStateFromProps,p=typeof f=="function"||typeof s.getSnapshotBeforeUpdate=="function";p||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==i||l!==u)&&ic(e,s,i,u),Ce=!1;var m=e.memoizedState;s.state=m,Ma(e,i,s,a),l=e.memoizedState,c!==i||m!==l||Mn.current||Ce?(typeof f=="function"&&(Eo(e,t,f,i),l=e.memoizedState),(c=Ce||tc(e,t,c,i,m,l,u))?(p||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),s.props=i,s.state=l,s.context=u,i=c):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,iu(n,e),c=e.memoizedProps,u=e.type===e.elementType?c:Xn(e.type,c),s.props=u,p=e.pendingProps,m=s.context,l=t.contextType,typeof l=="object"&&l!==null?l=$n(l):(l=Dn(t)?tt:_n.current,l=Lt(e,l));var y=t.getDerivedStateFromProps;(f=typeof y=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==p||m!==l)&&ic(e,s,i,l),Ce=!1,m=e.memoizedState,s.state=m,Ma(e,i,s,a);var v=e.memoizedState;c!==p||m!==v||Mn.current||Ce?(typeof y=="function"&&(Eo(e,t,y,i),v=e.memoizedState),(u=Ce||tc(e,t,u,i,m,v,l)||!1)?(f||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,v,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,v,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||c===n.memoizedProps&&m===n.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===n.memoizedProps&&m===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),s.props=i,s.state=v,s.context=l,i=u):(typeof s.componentDidUpdate!="function"||c===n.memoizedProps&&m===n.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===n.memoizedProps&&m===n.memoizedState||(e.flags|=1024),i=!1)}return Ao(n,e,t,i,r,a)}function Ao(n,e,t,i,a,r){Pu(n,e);var s=(e.flags&128)!==0;if(!i&&!s)return a&&Ul(e,t,!1),ve(n,e,r);i=e.stateNode,Fm.current=e;var c=s&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&s?(e.child=Dt(e,n.child,null,r),e.child=Dt(e,null,c,r)):Tn(n,e,c,r),e.memoizedState=i.state,a&&Ul(e,t,!0),e.child}function Eu(n){var e=n.stateNode;e.pendingContext?Kl(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Kl(n,e.context,!1),Ps(n,e.containerInfo)}function hc(n,e,t,i,a){return Mt(),_s(a),e.flags|=256,Tn(n,e,t,i),e.child}var Oo={dehydrated:null,treeContext:null,retryLane:0};function Io(n){return{baseLanes:n,cachePool:null,transitions:null}}function Lu(n,e,t){var i=e.pendingProps,a=Z.current,r=!1,s=(e.flags&128)!==0,c;if((c=s)||(c=n!==null&&n.memoizedState===null?!1:(a&2)!==0),c?(r=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(a|=1),K(Z,a&1),n===null)return jo(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(s=i.children,n=i.fallback,r?(i=e.mode,r=e.child,s={mode:"hidden",children:s},!(i&1)&&r!==null?(r.childLanes=0,r.pendingProps=s):r=sr(s,i,0,null),n=Ze(n,i,t,null),r.return=e,n.return=e,r.sibling=n,e.child=r,e.child.memoizedState=Io(t),e.memoizedState=Oo,n):Bs(e,s));if(a=n.memoizedState,a!==null&&(c=a.dehydrated,c!==null))return qm(n,e,s,i,c,a,t);if(r){r=i.fallback,s=e.mode,a=n.child,c=a.sibling;var l={mode:"hidden",children:i.children};return!(s&1)&&e.child!==a?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Ie(a,l),i.subtreeFlags=a.subtreeFlags&14680064),c!==null?r=Ie(c,r):(r=Ze(r,s,t,null),r.flags|=2),r.return=e,i.return=e,i.sibling=r,e.child=i,i=r,r=e.child,s=n.child.memoizedState,s=s===null?Io(t):{baseLanes:s.baseLanes|t,cachePool:null,transitions:s.transitions},r.memoizedState=s,r.childLanes=n.childLanes&~t,e.memoizedState=Oo,i}return r=n.child,n=r.sibling,i=Ie(r,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Bs(n,e){return e=sr({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function Ji(n,e,t,i){return i!==null&&_s(i),Dt(e,n.child,null,t),n=Bs(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function qm(n,e,t,i,a,r,s){if(t)return e.flags&256?(e.flags&=-257,i=Gr(Error(_(422))),Ji(n,e,s,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(r=i.fallback,a=e.mode,i=sr({mode:"visible",children:i.children},a,0,null),r=Ze(r,a,s,null),r.flags|=2,i.return=e,r.return=e,i.sibling=r,e.child=i,e.mode&1&&Dt(e,n.child,null,s),e.child.memoizedState=Io(s),e.memoizedState=Oo,r);if(!(e.mode&1))return Ji(n,e,s,null);if(a.data==="$!"){if(i=a.nextSibling&&a.nextSibling.dataset,i)var c=i.dgst;return i=c,r=Error(_(419)),i=Gr(r,i,void 0),Ji(n,e,s,i)}if(c=(s&n.childLanes)!==0,Ln||c){if(i=mn,i!==null){switch(s&-s){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(i.suspendedLanes|s)?0:a,a!==0&&a!==r.retryLane&&(r.retryLane=a,ye(n,a),ne(i,n,a,-1))}return qs(),i=Gr(Error(_(421))),Ji(n,e,s,i)}return a.data==="$?"?(e.flags|=128,e.child=n.child,e=tp.bind(null,n),a._reactRetry=e,null):(n=r.treeContext,In=Me(a.nextSibling),Bn=e,X=!0,Yn=null,n!==null&&(Fn[qn++]=ue,Fn[qn++]=de,Fn[qn++]=it,ue=n.id,de=n.overflow,it=e),e=Bs(e,i.children),e.flags|=4096,e)}function uc(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Po(n.return,e,t)}function $r(n,e,t,i,a){var r=n.memoizedState;r===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:a}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=t,r.tailMode=a)}function Mu(n,e,t){var i=e.pendingProps,a=i.revealOrder,r=i.tail;if(Tn(n,e,i.children,t),i=Z.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&uc(n,t,e);else if(n.tag===19)uc(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if(K(Z,i),!(e.mode&1))e.memoizedState=null;else switch(a){case"forwards":for(t=e.child,a=null;t!==null;)n=t.alternate,n!==null&&Da(n)===null&&(a=t),t=t.sibling;t=a,t===null?(a=e.child,e.child=null):(a=t.sibling,t.sibling=null),$r(e,!1,a,t,r);break;case"backwards":for(t=null,a=e.child,e.child=null;a!==null;){if(n=a.alternate,n!==null&&Da(n)===null){e.child=a;break}n=a.sibling,a.sibling=t,t=a,a=n}$r(e,!0,t,null,r);break;case"together":$r(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function da(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function ve(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),rt|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(_(153));if(e.child!==null){for(n=e.child,t=Ie(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Ie(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Wm(n,e,t){switch(e.tag){case 3:Eu(e),Mt();break;case 5:au(e);break;case 1:Dn(e.type)&&Na(e);break;case 4:Ps(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,a=e.memoizedProps.value;K(Ea,i._currentValue),i._currentValue=a;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(K(Z,Z.current&1),e.flags|=128,null):t&e.child.childLanes?Lu(n,e,t):(K(Z,Z.current&1),n=ve(n,e,t),n!==null?n.sibling:null);K(Z,Z.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Mu(n,e,t);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),K(Z,Z.current),i)break;return null;case 22:case 23:return e.lanes=0,ju(n,e,t)}return ve(n,e,t)}var Du,Bo,Au,Ou;Du=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Bo=function(){};Au=function(n,e,t,i){var a=n.memoizedProps;if(a!==i){n=e.stateNode,Xe(oe.current);var r=null;switch(t){case"input":a=ao(n,a),i=ao(n,i),r=[];break;case"select":a=en({},a,{value:void 0}),i=en({},i,{value:void 0}),r=[];break;case"textarea":a=so(n,a),i=so(n,i),r=[];break;default:typeof a.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Ta)}co(t,i);var s;t=null;for(u in a)if(!i.hasOwnProperty(u)&&a.hasOwnProperty(u)&&a[u]!=null)if(u==="style"){var c=a[u];for(s in c)c.hasOwnProperty(s)&&(t||(t={}),t[s]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(gi.hasOwnProperty(u)?r||(r=[]):(r=r||[]).push(u,null));for(u in i){var l=i[u];if(c=a!=null?a[u]:void 0,i.hasOwnProperty(u)&&l!==c&&(l!=null||c!=null))if(u==="style")if(c){for(s in c)!c.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(t||(t={}),t[s]="");for(s in l)l.hasOwnProperty(s)&&c[s]!==l[s]&&(t||(t={}),t[s]=l[s])}else t||(r||(r=[]),r.push(u,t)),t=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,c=c?c.__html:void 0,l!=null&&c!==l&&(r=r||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(r=r||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(gi.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&U("scroll",n),r||c===l||(r=[])):(r=r||[]).push(u,l))}t&&(r=r||[]).push("style",t);var u=r;(e.updateQueue=u)&&(e.flags|=4)}};Ou=function(n,e,t,i){t!==i&&(e.flags|=4)};function Kt(n,e){if(!X)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function kn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var a=n.child;a!==null;)t|=a.lanes|a.childLanes,i|=a.subtreeFlags&14680064,i|=a.flags&14680064,a.return=n,a=a.sibling;else for(a=n.child;a!==null;)t|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=n,a=a.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function Gm(n,e,t){var i=e.pendingProps;switch(ws(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return kn(e),null;case 1:return Dn(e.type)&&Sa(),kn(e),null;case 3:return i=e.stateNode,At(),Q(Mn),Q(_n),Ls(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Qi(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Yn!==null&&(Go(Yn),Yn=null))),Bo(n,e),kn(e),null;case 5:Es(e);var a=Xe(Ti.current);if(t=e.type,n!==null&&e.stateNode!=null)Au(n,e,t,i,a),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(_(166));return kn(e),null}if(n=Xe(oe.current),Qi(e)){i=e.stateNode,t=e.type;var r=e.memoizedProps;switch(i[ae]=e,i[_i]=r,n=(e.mode&1)!==0,t){case"dialog":U("cancel",i),U("close",i);break;case"iframe":case"object":case"embed":U("load",i);break;case"video":case"audio":for(a=0;a<Yt.length;a++)U(Yt[a],i);break;case"source":U("error",i);break;case"img":case"image":case"link":U("error",i),U("load",i);break;case"details":U("toggle",i);break;case"input":bl(i,r),U("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!r.multiple},U("invalid",i);break;case"textarea":wl(i,r),U("invalid",i)}co(t,r),a=null;for(var s in r)if(r.hasOwnProperty(s)){var c=r[s];s==="children"?typeof c=="string"?i.textContent!==c&&(r.suppressHydrationWarning!==!0&&Ui(i.textContent,c,n),a=["children",c]):typeof c=="number"&&i.textContent!==""+c&&(r.suppressHydrationWarning!==!0&&Ui(i.textContent,c,n),a=["children",""+c]):gi.hasOwnProperty(s)&&c!=null&&s==="onScroll"&&U("scroll",i)}switch(t){case"input":zi(i),kl(i,r,!0);break;case"textarea":zi(i),_l(i);break;case"select":case"option":break;default:typeof r.onClick=="function"&&(i.onclick=Ta)}i=a,e.updateQueue=i,i!==null&&(e.flags|=4)}else{s=a.nodeType===9?a:a.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ch(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=s.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=s.createElement(t,{is:i.is}):(n=s.createElement(t),t==="select"&&(s=n,i.multiple?s.multiple=!0:i.size&&(s.size=i.size))):n=s.createElementNS(n,t),n[ae]=e,n[_i]=i,Du(n,e,!1,!1),e.stateNode=n;n:{switch(s=ho(t,i),t){case"dialog":U("cancel",n),U("close",n),a=i;break;case"iframe":case"object":case"embed":U("load",n),a=i;break;case"video":case"audio":for(a=0;a<Yt.length;a++)U(Yt[a],n);a=i;break;case"source":U("error",n),a=i;break;case"img":case"image":case"link":U("error",n),U("load",n),a=i;break;case"details":U("toggle",n),a=i;break;case"input":bl(n,i),a=ao(n,i),U("invalid",n);break;case"option":a=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},a=en({},i,{value:void 0}),U("invalid",n);break;case"textarea":wl(n,i),a=so(n,i),U("invalid",n);break;default:a=i}co(t,a),c=a;for(r in c)if(c.hasOwnProperty(r)){var l=c[r];r==="style"?dh(n,l):r==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&hh(n,l)):r==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&mi(n,l):typeof l=="number"&&mi(n,""+l):r!=="suppressContentEditableWarning"&&r!=="suppressHydrationWarning"&&r!=="autoFocus"&&(gi.hasOwnProperty(r)?l!=null&&r==="onScroll"&&U("scroll",n):l!=null&&ss(n,r,l,s))}switch(t){case"input":zi(n),kl(n,i,!1);break;case"textarea":zi(n),_l(n);break;case"option":i.value!=null&&n.setAttribute("value",""+He(i.value));break;case"select":n.multiple=!!i.multiple,r=i.value,r!=null?Ct(n,!!i.multiple,r,!1):i.defaultValue!=null&&Ct(n,!!i.multiple,i.defaultValue,!0);break;default:typeof a.onClick=="function"&&(n.onclick=Ta)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break n;case"img":i=!0;break n;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return kn(e),null;case 6:if(n&&e.stateNode!=null)Ou(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(_(166));if(t=Xe(Ti.current),Xe(oe.current),Qi(e)){if(i=e.stateNode,t=e.memoizedProps,i[ae]=e,(r=i.nodeValue!==t)&&(n=Bn,n!==null))switch(n.tag){case 3:Ui(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ui(i.nodeValue,t,(n.mode&1)!==0)}r&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[ae]=e,e.stateNode=i}return kn(e),null;case 13:if(Q(Z),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(X&&In!==null&&e.mode&1&&!(e.flags&128))Zh(),Mt(),e.flags|=98560,r=!1;else if(r=Qi(e),i!==null&&i.dehydrated!==null){if(n===null){if(!r)throw Error(_(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(_(317));r[ae]=e}else Mt(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;kn(e),r=!1}else Yn!==null&&(Go(Yn),Yn=null),r=!0;if(!r)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Z.current&1?dn===0&&(dn=3):qs())),e.updateQueue!==null&&(e.flags|=4),kn(e),null);case 4:return At(),Bo(n,e),n===null&&ki(e.stateNode.containerInfo),kn(e),null;case 10:return Ss(e.type._context),kn(e),null;case 17:return Dn(e.type)&&Sa(),kn(e),null;case 19:if(Q(Z),r=e.memoizedState,r===null)return kn(e),null;if(i=(e.flags&128)!==0,s=r.rendering,s===null)if(i)Kt(r,!1);else{if(dn!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(s=Da(n),s!==null){for(e.flags|=128,Kt(r,!1),i=s.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)r=t,n=i,r.flags&=14680066,s=r.alternate,s===null?(r.childLanes=0,r.lanes=n,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=s.childLanes,r.lanes=s.lanes,r.child=s.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=s.memoizedProps,r.memoizedState=s.memoizedState,r.updateQueue=s.updateQueue,r.type=s.type,n=s.dependencies,r.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return K(Z,Z.current&1|2),e.child}n=n.sibling}r.tail!==null&&on()>It&&(e.flags|=128,i=!0,Kt(r,!1),e.lanes=4194304)}else{if(!i)if(n=Da(s),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Kt(r,!0),r.tail===null&&r.tailMode==="hidden"&&!s.alternate&&!X)return kn(e),null}else 2*on()-r.renderingStartTime>It&&t!==1073741824&&(e.flags|=128,i=!0,Kt(r,!1),e.lanes=4194304);r.isBackwards?(s.sibling=e.child,e.child=s):(t=r.last,t!==null?t.sibling=s:e.child=s,r.last=s)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=on(),e.sibling=null,t=Z.current,K(Z,i?t&1|2:t&1),e):(kn(e),null);case 22:case 23:return Fs(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?On&1073741824&&(kn(e),e.subtreeFlags&6&&(e.flags|=8192)):kn(e),null;case 24:return null;case 25:return null}throw Error(_(156,e.tag))}function $m(n,e){switch(ws(e),e.tag){case 1:return Dn(e.type)&&Sa(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return At(),Q(Mn),Q(_n),Ls(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return Es(e),null;case 13:if(Q(Z),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(_(340));Mt()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Q(Z),null;case 4:return At(),null;case 10:return Ss(e.type._context),null;case 22:case 23:return Fs(),null;case 24:return null;default:return null}}var Yi=!1,wn=!1,Km=typeof WeakSet=="function"?WeakSet:Set,E=null;function wt(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){an(n,e,i)}else t.current=null}function Ho(n,e,t){try{t()}catch(i){an(n,e,i)}}var dc=!1;function Um(n,e){if(ko=wa,n=zh(),bs(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else n:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var a=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{t.nodeType,r.nodeType}catch{t=null;break n}var s=0,c=-1,l=-1,u=0,f=0,p=n,m=null;e:for(;;){for(var y;p!==t||a!==0&&p.nodeType!==3||(c=s+a),p!==r||i!==0&&p.nodeType!==3||(l=s+i),p.nodeType===3&&(s+=p.nodeValue.length),(y=p.firstChild)!==null;)m=p,p=y;for(;;){if(p===n)break e;if(m===t&&++u===a&&(c=s),m===r&&++f===i&&(l=s),(y=p.nextSibling)!==null)break;p=m,m=p.parentNode}p=y}t=c===-1||l===-1?null:{start:c,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(wo={focusedElem:n,selectionRange:t},wa=!1,E=e;E!==null;)if(e=E,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,E=n;else for(;E!==null;){e=E;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var k=v.memoizedProps,A=v.memoizedState,g=e.stateNode,h=g.getSnapshotBeforeUpdate(e.elementType===e.type?k:Xn(e.type,k),A);g.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var d=e.stateNode.containerInfo;d.nodeType===1?d.textContent="":d.nodeType===9&&d.documentElement&&d.removeChild(d.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(_(163))}}catch(x){an(e,e.return,x)}if(n=e.sibling,n!==null){n.return=e.return,E=n;break}E=e.return}return v=dc,dc=!1,v}function oi(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var r=a.destroy;a.destroy=void 0,r!==void 0&&Ho(e,t,r)}a=a.next}while(a!==i)}}function rr(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Ro(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Iu(n){var e=n.alternate;e!==null&&(n.alternate=null,Iu(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[ae],delete e[_i],delete e[To],delete e[Em],delete e[Lm])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Bu(n){return n.tag===5||n.tag===3||n.tag===4}function gc(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||Bu(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function zo(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Ta));else if(i!==4&&(n=n.child,n!==null))for(zo(n,e,t),n=n.sibling;n!==null;)zo(n,e,t),n=n.sibling}function Vo(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Vo(n,e,t),n=n.sibling;n!==null;)Vo(n,e,t),n=n.sibling}var fn=null,Jn=!1;function we(n,e,t){for(t=t.child;t!==null;)Hu(n,e,t),t=t.sibling}function Hu(n,e,t){if(re&&typeof re.onCommitFiberUnmount=="function")try{re.onCommitFiberUnmount(Ja,t)}catch{}switch(t.tag){case 5:wn||wt(t,e);case 6:var i=fn,a=Jn;fn=null,we(n,e,t),fn=i,Jn=a,fn!==null&&(Jn?(n=fn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):fn.removeChild(t.stateNode));break;case 18:fn!==null&&(Jn?(n=fn,t=t.stateNode,n.nodeType===8?Rr(n.parentNode,t):n.nodeType===1&&Rr(n,t),vi(n)):Rr(fn,t.stateNode));break;case 4:i=fn,a=Jn,fn=t.stateNode.containerInfo,Jn=!0,we(n,e,t),fn=i,Jn=a;break;case 0:case 11:case 14:case 15:if(!wn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){a=i=i.next;do{var r=a,s=r.destroy;r=r.tag,s!==void 0&&(r&2||r&4)&&Ho(t,e,s),a=a.next}while(a!==i)}we(n,e,t);break;case 1:if(!wn&&(wt(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(c){an(t,e,c)}we(n,e,t);break;case 21:we(n,e,t);break;case 22:t.mode&1?(wn=(i=wn)||t.memoizedState!==null,we(n,e,t),wn=i):we(n,e,t);break;default:we(n,e,t)}}function mc(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new Km),e.forEach(function(i){var a=ip.bind(null,n,i);t.has(i)||(t.add(i),i.then(a,a))})}}function Qn(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var a=t[i];try{var r=n,s=e,c=s;n:for(;c!==null;){switch(c.tag){case 5:fn=c.stateNode,Jn=!1;break n;case 3:fn=c.stateNode.containerInfo,Jn=!0;break n;case 4:fn=c.stateNode.containerInfo,Jn=!0;break n}c=c.return}if(fn===null)throw Error(_(160));Hu(r,s,a),fn=null,Jn=!1;var l=a.alternate;l!==null&&(l.return=null),a.return=null}catch(u){an(a,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Ru(e,n),e=e.sibling}function Ru(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Qn(e,n),te(n),i&4){try{oi(3,n,n.return),rr(3,n)}catch(k){an(n,n.return,k)}try{oi(5,n,n.return)}catch(k){an(n,n.return,k)}}break;case 1:Qn(e,n),te(n),i&512&&t!==null&&wt(t,t.return);break;case 5:if(Qn(e,n),te(n),i&512&&t!==null&&wt(t,t.return),n.flags&32){var a=n.stateNode;try{mi(a,"")}catch(k){an(n,n.return,k)}}if(i&4&&(a=n.stateNode,a!=null)){var r=n.memoizedProps,s=t!==null?t.memoizedProps:r,c=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{c==="input"&&r.type==="radio"&&r.name!=null&&sh(a,r),ho(c,s);var u=ho(c,r);for(s=0;s<l.length;s+=2){var f=l[s],p=l[s+1];f==="style"?dh(a,p):f==="dangerouslySetInnerHTML"?hh(a,p):f==="children"?mi(a,p):ss(a,f,p,u)}switch(c){case"input":ro(a,r);break;case"textarea":lh(a,r);break;case"select":var m=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!r.multiple;var y=r.value;y!=null?Ct(a,!!r.multiple,y,!1):m!==!!r.multiple&&(r.defaultValue!=null?Ct(a,!!r.multiple,r.defaultValue,!0):Ct(a,!!r.multiple,r.multiple?[]:"",!1))}a[_i]=r}catch(k){an(n,n.return,k)}}break;case 6:if(Qn(e,n),te(n),i&4){if(n.stateNode===null)throw Error(_(162));a=n.stateNode,r=n.memoizedProps;try{a.nodeValue=r}catch(k){an(n,n.return,k)}}break;case 3:if(Qn(e,n),te(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{vi(e.containerInfo)}catch(k){an(n,n.return,k)}break;case 4:Qn(e,n),te(n);break;case 13:Qn(e,n),te(n),a=n.child,a.flags&8192&&(r=a.memoizedState!==null,a.stateNode.isHidden=r,!r||a.alternate!==null&&a.alternate.memoizedState!==null||(zs=on())),i&4&&mc(n);break;case 22:if(f=t!==null&&t.memoizedState!==null,n.mode&1?(wn=(u=wn)||f,Qn(e,n),wn=u):Qn(e,n),te(n),i&8192){if(u=n.memoizedState!==null,(n.stateNode.isHidden=u)&&!f&&n.mode&1)for(E=n,f=n.child;f!==null;){for(p=E=f;E!==null;){switch(m=E,y=m.child,m.tag){case 0:case 11:case 14:case 15:oi(4,m,m.return);break;case 1:wt(m,m.return);var v=m.stateNode;if(typeof v.componentWillUnmount=="function"){i=m,t=m.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(k){an(i,t,k)}}break;case 5:wt(m,m.return);break;case 22:if(m.memoizedState!==null){fc(p);continue}}y!==null?(y.return=m,E=y):fc(p)}f=f.sibling}n:for(f=null,p=n;;){if(p.tag===5){if(f===null){f=p;try{a=p.stateNode,u?(r=a.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"):(c=p.stateNode,l=p.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,c.style.display=uh("display",s))}catch(k){an(n,n.return,k)}}}else if(p.tag===6){if(f===null)try{p.stateNode.nodeValue=u?"":p.memoizedProps}catch(k){an(n,n.return,k)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===n)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===n)break n;for(;p.sibling===null;){if(p.return===null||p.return===n)break n;f===p&&(f=null),p=p.return}f===p&&(f=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Qn(e,n),te(n),i&4&&mc(n);break;case 21:break;default:Qn(e,n),te(n)}}function te(n){var e=n.flags;if(e&2){try{n:{for(var t=n.return;t!==null;){if(Bu(t)){var i=t;break n}t=t.return}throw Error(_(160))}switch(i.tag){case 5:var a=i.stateNode;i.flags&32&&(mi(a,""),i.flags&=-33);var r=gc(n);Vo(n,r,a);break;case 3:case 4:var s=i.stateNode.containerInfo,c=gc(n);zo(n,c,s);break;default:throw Error(_(161))}}catch(l){an(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function Qm(n,e,t){E=n,zu(n)}function zu(n,e,t){for(var i=(n.mode&1)!==0;E!==null;){var a=E,r=a.child;if(a.tag===22&&i){var s=a.memoizedState!==null||Yi;if(!s){var c=a.alternate,l=c!==null&&c.memoizedState!==null||wn;c=Yi;var u=wn;if(Yi=s,(wn=l)&&!u)for(E=a;E!==null;)s=E,l=s.child,s.tag===22&&s.memoizedState!==null?yc(a):l!==null?(l.return=s,E=l):yc(a);for(;r!==null;)E=r,zu(r),r=r.sibling;E=a,Yi=c,wn=u}pc(n)}else a.subtreeFlags&8772&&r!==null?(r.return=a,E=r):pc(n)}}function pc(n){for(;E!==null;){var e=E;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:wn||rr(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!wn)if(t===null)i.componentDidMount();else{var a=e.elementType===e.type?t.memoizedProps:Xn(e.type,t.memoizedProps);i.componentDidUpdate(a,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var r=e.updateQueue;r!==null&&Zl(e,r,i);break;case 3:var s=e.updateQueue;if(s!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}Zl(e,s,t)}break;case 5:var c=e.stateNode;if(t===null&&e.flags&4){t=c;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var f=u.memoizedState;if(f!==null){var p=f.dehydrated;p!==null&&vi(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(_(163))}wn||e.flags&512&&Ro(e)}catch(m){an(e,e.return,m)}}if(e===n){E=null;break}if(t=e.sibling,t!==null){t.return=e.return,E=t;break}E=e.return}}function fc(n){for(;E!==null;){var e=E;if(e===n){E=null;break}var t=e.sibling;if(t!==null){t.return=e.return,E=t;break}E=e.return}}function yc(n){for(;E!==null;){var e=E;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{rr(4,e)}catch(l){an(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var a=e.return;try{i.componentDidMount()}catch(l){an(e,a,l)}}var r=e.return;try{Ro(e)}catch(l){an(e,r,l)}break;case 5:var s=e.return;try{Ro(e)}catch(l){an(e,s,l)}}}catch(l){an(e,e.return,l)}if(e===n){E=null;break}var c=e.sibling;if(c!==null){c.return=e.return,E=c;break}E=e.return}}var Xm=Math.ceil,Ia=be.ReactCurrentDispatcher,Hs=be.ReactCurrentOwner,Gn=be.ReactCurrentBatchConfig,F=0,mn=null,ln=null,yn=0,On=0,_t=Fe(0),dn=0,Pi=null,rt=0,or=0,Rs=0,si=null,En=null,zs=0,It=1/0,ce=null,Ba=!1,Fo=null,Ae=null,Zi=!1,je=null,Ha=0,li=0,qo=null,ga=-1,ma=0;function Sn(){return F&6?on():ga!==-1?ga:ga=on()}function Oe(n){return n.mode&1?F&2&&yn!==0?yn&-yn:Dm.transition!==null?(ma===0&&(ma=Ch()),ma):(n=W,n!==0||(n=window.event,n=n===void 0?16:Lh(n.type)),n):1}function ne(n,e,t,i){if(50<li)throw li=0,qo=null,Error(_(185));Mi(n,t,i),(!(F&2)||n!==mn)&&(n===mn&&(!(F&2)&&(or|=t),dn===4&&Se(n,yn)),An(n,i),t===1&&F===0&&!(e.mode&1)&&(It=on()+500,tr&&qe()))}function An(n,e){var t=n.callbackNode;Dg(n,e);var i=ka(n,n===mn?yn:0);if(i===0)t!==null&&Sl(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&Sl(t),e===1)n.tag===0?Mm(vc.bind(null,n)):Xh(vc.bind(null,n)),jm(function(){!(F&6)&&qe()}),t=null;else{switch(Th(i)){case 1:t=ds;break;case 4:t=wh;break;case 16:t=ba;break;case 536870912:t=_h;break;default:t=ba}t=Uu(t,Vu.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Vu(n,e){if(ga=-1,ma=0,F&6)throw Error(_(327));var t=n.callbackNode;if(Pt()&&n.callbackNode!==t)return null;var i=ka(n,n===mn?yn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=Ra(n,i);else{e=i;var a=F;F|=2;var r=qu();(mn!==n||yn!==e)&&(ce=null,It=on()+500,Ye(n,e));do try{Zm();break}catch(c){Fu(n,c)}while(!0);Ts(),Ia.current=r,F=a,ln!==null?e=0:(mn=null,yn=0,e=dn)}if(e!==0){if(e===2&&(a=fo(n),a!==0&&(i=a,e=Wo(n,a))),e===1)throw t=Pi,Ye(n,0),Se(n,i),An(n,on()),t;if(e===6)Se(n,i);else{if(a=n.current.alternate,!(i&30)&&!Jm(a)&&(e=Ra(n,i),e===2&&(r=fo(n),r!==0&&(i=r,e=Wo(n,r))),e===1))throw t=Pi,Ye(n,0),Se(n,i),An(n,on()),t;switch(n.finishedWork=a,n.finishedLanes=i,e){case 0:case 1:throw Error(_(345));case 2:Ke(n,En,ce);break;case 3:if(Se(n,i),(i&130023424)===i&&(e=zs+500-on(),10<e)){if(ka(n,0)!==0)break;if(a=n.suspendedLanes,(a&i)!==i){Sn(),n.pingedLanes|=n.suspendedLanes&a;break}n.timeoutHandle=Co(Ke.bind(null,n,En,ce),e);break}Ke(n,En,ce);break;case 4:if(Se(n,i),(i&4194240)===i)break;for(e=n.eventTimes,a=-1;0<i;){var s=31-Zn(i);r=1<<s,s=e[s],s>a&&(a=s),i&=~r}if(i=a,i=on()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*Xm(i/1960))-i,10<i){n.timeoutHandle=Co(Ke.bind(null,n,En,ce),i);break}Ke(n,En,ce);break;case 5:Ke(n,En,ce);break;default:throw Error(_(329))}}}return An(n,on()),n.callbackNode===t?Vu.bind(null,n):null}function Wo(n,e){var t=si;return n.current.memoizedState.isDehydrated&&(Ye(n,e).flags|=256),n=Ra(n,e),n!==2&&(e=En,En=t,e!==null&&Go(e)),n}function Go(n){En===null?En=n:En.push.apply(En,n)}function Jm(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var a=t[i],r=a.getSnapshot;a=a.value;try{if(!ee(r(),a))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Se(n,e){for(e&=~Rs,e&=~or,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Zn(e),i=1<<t;n[t]=-1,e&=~i}}function vc(n){if(F&6)throw Error(_(327));Pt();var e=ka(n,0);if(!(e&1))return An(n,on()),null;var t=Ra(n,e);if(n.tag!==0&&t===2){var i=fo(n);i!==0&&(e=i,t=Wo(n,i))}if(t===1)throw t=Pi,Ye(n,0),Se(n,e),An(n,on()),t;if(t===6)throw Error(_(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,Ke(n,En,ce),An(n,on()),null}function Vs(n,e){var t=F;F|=1;try{return n(e)}finally{F=t,F===0&&(It=on()+500,tr&&qe())}}function ot(n){je!==null&&je.tag===0&&!(F&6)&&Pt();var e=F;F|=1;var t=Gn.transition,i=W;try{if(Gn.transition=null,W=1,n)return n()}finally{W=i,Gn.transition=t,F=e,!(F&6)&&qe()}}function Fs(){On=_t.current,Q(_t)}function Ye(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,Nm(t)),ln!==null)for(t=ln.return;t!==null;){var i=t;switch(ws(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Sa();break;case 3:At(),Q(Mn),Q(_n),Ls();break;case 5:Es(i);break;case 4:At();break;case 13:Q(Z);break;case 19:Q(Z);break;case 10:Ss(i.type._context);break;case 22:case 23:Fs()}t=t.return}if(mn=n,ln=n=Ie(n.current,null),yn=On=e,dn=0,Pi=null,Rs=or=rt=0,En=si=null,Qe!==null){for(e=0;e<Qe.length;e++)if(t=Qe[e],i=t.interleaved,i!==null){t.interleaved=null;var a=i.next,r=t.pending;if(r!==null){var s=r.next;r.next=a,i.next=s}t.pending=i}Qe=null}return n}function Fu(n,e){do{var t=ln;try{if(Ts(),ha.current=Oa,Aa){for(var i=nn.memoizedState;i!==null;){var a=i.queue;a!==null&&(a.pending=null),i=i.next}Aa=!1}if(at=0,gn=un=nn=null,ri=!1,Si=0,Hs.current=null,t===null||t.return===null){dn=1,Pi=e,ln=null;break}n:{var r=n,s=t.return,c=t,l=e;if(e=yn,c.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,f=c,p=f.tag;if(!(f.mode&1)&&(p===0||p===11||p===15)){var m=f.alternate;m?(f.updateQueue=m.updateQueue,f.memoizedState=m.memoizedState,f.lanes=m.lanes):(f.updateQueue=null,f.memoizedState=null)}var y=rc(s);if(y!==null){y.flags&=-257,oc(y,s,c,r,e),y.mode&1&&ac(r,u,e),e=y,l=u;var v=e.updateQueue;if(v===null){var k=new Set;k.add(l),e.updateQueue=k}else v.add(l);break n}else{if(!(e&1)){ac(r,u,e),qs();break n}l=Error(_(426))}}else if(X&&c.mode&1){var A=rc(s);if(A!==null){!(A.flags&65536)&&(A.flags|=256),oc(A,s,c,r,e),_s(Ot(l,c));break n}}r=l=Ot(l,c),dn!==4&&(dn=2),si===null?si=[r]:si.push(r),r=s;do{switch(r.tag){case 3:r.flags|=65536,e&=-e,r.lanes|=e;var g=Tu(r,l,e);Yl(r,g);break n;case 1:c=l;var h=r.type,d=r.stateNode;if(!(r.flags&128)&&(typeof h.getDerivedStateFromError=="function"||d!==null&&typeof d.componentDidCatch=="function"&&(Ae===null||!Ae.has(d)))){r.flags|=65536,e&=-e,r.lanes|=e;var x=Su(r,c,e);Yl(r,x);break n}}r=r.return}while(r!==null)}Gu(t)}catch(C){e=C,ln===t&&t!==null&&(ln=t=t.return);continue}break}while(!0)}function qu(){var n=Ia.current;return Ia.current=Oa,n===null?Oa:n}function qs(){(dn===0||dn===3||dn===2)&&(dn=4),mn===null||!(rt&268435455)&&!(or&268435455)||Se(mn,yn)}function Ra(n,e){var t=F;F|=2;var i=qu();(mn!==n||yn!==e)&&(ce=null,Ye(n,e));do try{Ym();break}catch(a){Fu(n,a)}while(!0);if(Ts(),F=t,Ia.current=i,ln!==null)throw Error(_(261));return mn=null,yn=0,dn}function Ym(){for(;ln!==null;)Wu(ln)}function Zm(){for(;ln!==null&&!Cg();)Wu(ln)}function Wu(n){var e=Ku(n.alternate,n,On);n.memoizedProps=n.pendingProps,e===null?Gu(n):ln=e,Hs.current=null}function Gu(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=$m(t,e),t!==null){t.flags&=32767,ln=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{dn=6,ln=null;return}}else if(t=Gm(t,e,On),t!==null){ln=t;return}if(e=e.sibling,e!==null){ln=e;return}ln=e=n}while(e!==null);dn===0&&(dn=5)}function Ke(n,e,t){var i=W,a=Gn.transition;try{Gn.transition=null,W=1,np(n,e,t,i)}finally{Gn.transition=a,W=i}return null}function np(n,e,t,i){do Pt();while(je!==null);if(F&6)throw Error(_(327));t=n.finishedWork;var a=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(_(177));n.callbackNode=null,n.callbackPriority=0;var r=t.lanes|t.childLanes;if(Ag(n,r),n===mn&&(ln=mn=null,yn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||Zi||(Zi=!0,Uu(ba,function(){return Pt(),null})),r=(t.flags&15990)!==0,t.subtreeFlags&15990||r){r=Gn.transition,Gn.transition=null;var s=W;W=1;var c=F;F|=4,Hs.current=null,Um(n,t),Ru(t,n),bm(wo),wa=!!ko,wo=ko=null,n.current=t,Qm(t),Tg(),F=c,W=s,Gn.transition=r}else n.current=t;if(Zi&&(Zi=!1,je=n,Ha=a),r=n.pendingLanes,r===0&&(Ae=null),jg(t.stateNode),An(n,on()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)a=e[t],i(a.value,{componentStack:a.stack,digest:a.digest});if(Ba)throw Ba=!1,n=Fo,Fo=null,n;return Ha&1&&n.tag!==0&&Pt(),r=n.pendingLanes,r&1?n===qo?li++:(li=0,qo=n):li=0,qe(),null}function Pt(){if(je!==null){var n=Th(Ha),e=Gn.transition,t=W;try{if(Gn.transition=null,W=16>n?16:n,je===null)var i=!1;else{if(n=je,je=null,Ha=0,F&6)throw Error(_(331));var a=F;for(F|=4,E=n.current;E!==null;){var r=E,s=r.child;if(E.flags&16){var c=r.deletions;if(c!==null){for(var l=0;l<c.length;l++){var u=c[l];for(E=u;E!==null;){var f=E;switch(f.tag){case 0:case 11:case 15:oi(8,f,r)}var p=f.child;if(p!==null)p.return=f,E=p;else for(;E!==null;){f=E;var m=f.sibling,y=f.return;if(Iu(f),f===u){E=null;break}if(m!==null){m.return=y,E=m;break}E=y}}}var v=r.alternate;if(v!==null){var k=v.child;if(k!==null){v.child=null;do{var A=k.sibling;k.sibling=null,k=A}while(k!==null)}}E=r}}if(r.subtreeFlags&2064&&s!==null)s.return=r,E=s;else n:for(;E!==null;){if(r=E,r.flags&2048)switch(r.tag){case 0:case 11:case 15:oi(9,r,r.return)}var g=r.sibling;if(g!==null){g.return=r.return,E=g;break n}E=r.return}}var h=n.current;for(E=h;E!==null;){s=E;var d=s.child;if(s.subtreeFlags&2064&&d!==null)d.return=s,E=d;else n:for(s=h;E!==null;){if(c=E,c.flags&2048)try{switch(c.tag){case 0:case 11:case 15:rr(9,c)}}catch(C){an(c,c.return,C)}if(c===s){E=null;break n}var x=c.sibling;if(x!==null){x.return=c.return,E=x;break n}E=c.return}}if(F=a,qe(),re&&typeof re.onPostCommitFiberRoot=="function")try{re.onPostCommitFiberRoot(Ja,n)}catch{}i=!0}return i}finally{W=t,Gn.transition=e}}return!1}function xc(n,e,t){e=Ot(t,e),e=Tu(n,e,1),n=De(n,e,1),e=Sn(),n!==null&&(Mi(n,1,e),An(n,e))}function an(n,e,t){if(n.tag===3)xc(n,n,t);else for(;e!==null;){if(e.tag===3){xc(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Ae===null||!Ae.has(i))){n=Ot(t,n),n=Su(e,n,1),e=De(e,n,1),n=Sn(),e!==null&&(Mi(e,1,n),An(e,n));break}}e=e.return}}function ep(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Sn(),n.pingedLanes|=n.suspendedLanes&t,mn===n&&(yn&t)===t&&(dn===4||dn===3&&(yn&130023424)===yn&&500>on()-zs?Ye(n,0):Rs|=t),An(n,e)}function $u(n,e){e===0&&(n.mode&1?(e=qi,qi<<=1,!(qi&130023424)&&(qi=4194304)):e=1);var t=Sn();n=ye(n,e),n!==null&&(Mi(n,e,t),An(n,t))}function tp(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),$u(n,t)}function ip(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,a=n.memoizedState;a!==null&&(t=a.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(_(314))}i!==null&&i.delete(e),$u(n,t)}var Ku;Ku=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Mn.current)Ln=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Ln=!1,Wm(n,e,t);Ln=!!(n.flags&131072)}else Ln=!1,X&&e.flags&1048576&&Jh(e,Pa,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;da(n,e),n=e.pendingProps;var a=Lt(e,_n.current);jt(e,t),a=Ds(null,e,i,n,a,t);var r=As();return e.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Dn(i)?(r=!0,Na(e)):r=!1,e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,js(e),a.updater=ar,e.stateNode=a,a._reactInternals=e,Lo(e,i,n,t),e=Ao(null,e,i,!0,r,t)):(e.tag=0,X&&r&&ks(e),Tn(null,e,a,t),e=e.child),e;case 16:i=e.elementType;n:{switch(da(n,e),n=e.pendingProps,a=i._init,i=a(i._payload),e.type=i,a=e.tag=rp(i),n=Xn(i,n),a){case 0:e=Do(null,e,i,n,t);break n;case 1:e=cc(null,e,i,n,t);break n;case 11:e=sc(null,e,i,n,t);break n;case 14:e=lc(null,e,i,Xn(i.type,n),t);break n}throw Error(_(306,i,""))}return e;case 0:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:Xn(i,a),Do(n,e,i,a,t);case 1:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:Xn(i,a),cc(n,e,i,a,t);case 3:n:{if(Eu(e),n===null)throw Error(_(387));i=e.pendingProps,r=e.memoizedState,a=r.element,iu(n,e),Ma(e,i,null,t);var s=e.memoizedState;if(i=s.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){a=Ot(Error(_(423)),e),e=hc(n,e,i,t,a);break n}else if(i!==a){a=Ot(Error(_(424)),e),e=hc(n,e,i,t,a);break n}else for(In=Me(e.stateNode.containerInfo.firstChild),Bn=e,X=!0,Yn=null,t=eu(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Mt(),i===a){e=ve(n,e,t);break n}Tn(n,e,i,t)}e=e.child}return e;case 5:return au(e),n===null&&jo(e),i=e.type,a=e.pendingProps,r=n!==null?n.memoizedProps:null,s=a.children,_o(i,a)?s=null:r!==null&&_o(i,r)&&(e.flags|=32),Pu(n,e),Tn(n,e,s,t),e.child;case 6:return n===null&&jo(e),null;case 13:return Lu(n,e,t);case 4:return Ps(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=Dt(e,null,i,t):Tn(n,e,i,t),e.child;case 11:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:Xn(i,a),sc(n,e,i,a,t);case 7:return Tn(n,e,e.pendingProps,t),e.child;case 8:return Tn(n,e,e.pendingProps.children,t),e.child;case 12:return Tn(n,e,e.pendingProps.children,t),e.child;case 10:n:{if(i=e.type._context,a=e.pendingProps,r=e.memoizedProps,s=a.value,K(Ea,i._currentValue),i._currentValue=s,r!==null)if(ee(r.value,s)){if(r.children===a.children&&!Mn.current){e=ve(n,e,t);break n}}else for(r=e.child,r!==null&&(r.return=e);r!==null;){var c=r.dependencies;if(c!==null){s=r.child;for(var l=c.firstContext;l!==null;){if(l.context===i){if(r.tag===1){l=me(-1,t&-t),l.tag=2;var u=r.updateQueue;if(u!==null){u=u.shared;var f=u.pending;f===null?l.next=l:(l.next=f.next,f.next=l),u.pending=l}}r.lanes|=t,l=r.alternate,l!==null&&(l.lanes|=t),Po(r.return,t,e),c.lanes|=t;break}l=l.next}}else if(r.tag===10)s=r.type===e.type?null:r.child;else if(r.tag===18){if(s=r.return,s===null)throw Error(_(341));s.lanes|=t,c=s.alternate,c!==null&&(c.lanes|=t),Po(s,t,e),s=r.sibling}else s=r.child;if(s!==null)s.return=r;else for(s=r;s!==null;){if(s===e){s=null;break}if(r=s.sibling,r!==null){r.return=s.return,s=r;break}s=s.return}r=s}Tn(n,e,a.children,t),e=e.child}return e;case 9:return a=e.type,i=e.pendingProps.children,jt(e,t),a=$n(a),i=i(a),e.flags|=1,Tn(n,e,i,t),e.child;case 14:return i=e.type,a=Xn(i,e.pendingProps),a=Xn(i.type,a),lc(n,e,i,a,t);case 15:return Nu(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:Xn(i,a),da(n,e),e.tag=1,Dn(i)?(n=!0,Na(e)):n=!1,jt(e,t),Cu(e,i,a),Lo(e,i,a,t),Ao(null,e,i,!0,n,t);case 19:return Mu(n,e,t);case 22:return ju(n,e,t)}throw Error(_(156,e.tag))};function Uu(n,e){return kh(n,e)}function ap(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Wn(n,e,t,i){return new ap(n,e,t,i)}function Ws(n){return n=n.prototype,!(!n||!n.isReactComponent)}function rp(n){if(typeof n=="function")return Ws(n)?1:0;if(n!=null){if(n=n.$$typeof,n===cs)return 11;if(n===hs)return 14}return 2}function Ie(n,e){var t=n.alternate;return t===null?(t=Wn(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function pa(n,e,t,i,a,r){var s=2;if(i=n,typeof n=="function")Ws(n)&&(s=1);else if(typeof n=="string")s=5;else n:switch(n){case gt:return Ze(t.children,a,r,e);case ls:s=8,a|=8;break;case no:return n=Wn(12,t,e,a|2),n.elementType=no,n.lanes=r,n;case eo:return n=Wn(13,t,e,a),n.elementType=eo,n.lanes=r,n;case to:return n=Wn(19,t,e,a),n.elementType=to,n.lanes=r,n;case ah:return sr(t,a,r,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case th:s=10;break n;case ih:s=9;break n;case cs:s=11;break n;case hs:s=14;break n;case _e:s=16,i=null;break n}throw Error(_(130,n==null?n:typeof n,""))}return e=Wn(s,t,e,a),e.elementType=n,e.type=i,e.lanes=r,e}function Ze(n,e,t,i){return n=Wn(7,n,i,e),n.lanes=t,n}function sr(n,e,t,i){return n=Wn(22,n,i,e),n.elementType=ah,n.lanes=t,n.stateNode={isHidden:!1},n}function Kr(n,e,t){return n=Wn(6,n,null,e),n.lanes=t,n}function Ur(n,e,t){return e=Wn(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function op(n,e,t,i,a){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=jr(0),this.expirationTimes=jr(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=jr(0),this.identifierPrefix=i,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Gs(n,e,t,i,a,r,s,c,l){return n=new op(n,e,t,c,l),e===1?(e=1,r===!0&&(e|=8)):e=0,r=Wn(3,null,null,e),n.current=r,r.stateNode=n,r.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},js(r),n}function sp(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:dt,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Qu(n){if(!n)return Re;n=n._reactInternals;n:{if(ct(n)!==n||n.tag!==1)throw Error(_(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break n;case 1:if(Dn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break n}}e=e.return}while(e!==null);throw Error(_(171))}if(n.tag===1){var t=n.type;if(Dn(t))return Qh(n,t,e)}return e}function Xu(n,e,t,i,a,r,s,c,l){return n=Gs(t,i,!0,n,a,r,s,c,l),n.context=Qu(null),t=n.current,i=Sn(),a=Oe(t),r=me(i,a),r.callback=e??null,De(t,r,a),n.current.lanes=a,Mi(n,a,i),An(n,i),n}function lr(n,e,t,i){var a=e.current,r=Sn(),s=Oe(a);return t=Qu(t),e.context===null?e.context=t:e.pendingContext=t,e=me(r,s),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=De(a,e,s),n!==null&&(ne(n,a,s,r),ca(n,a,s)),s}function za(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function bc(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function $s(n,e){bc(n,e),(n=n.alternate)&&bc(n,e)}function lp(){return null}var Ju=typeof reportError=="function"?reportError:function(n){console.error(n)};function Ks(n){this._internalRoot=n}cr.prototype.render=Ks.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(_(409));lr(n,e,null,null)};cr.prototype.unmount=Ks.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;ot(function(){lr(null,n,null,null)}),e[fe]=null}};function cr(n){this._internalRoot=n}cr.prototype.unstable_scheduleHydration=function(n){if(n){var e=jh();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Te.length&&e!==0&&e<Te[t].priority;t++);Te.splice(t,0,n),t===0&&Eh(n)}};function Us(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function hr(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function kc(){}function cp(n,e,t,i,a){if(a){if(typeof i=="function"){var r=i;i=function(){var u=za(s);r.call(u)}}var s=Xu(e,i,n,0,null,!1,!1,"",kc);return n._reactRootContainer=s,n[fe]=s.current,ki(n.nodeType===8?n.parentNode:n),ot(),s}for(;a=n.lastChild;)n.removeChild(a);if(typeof i=="function"){var c=i;i=function(){var u=za(l);c.call(u)}}var l=Gs(n,0,!1,null,null,!1,!1,"",kc);return n._reactRootContainer=l,n[fe]=l.current,ki(n.nodeType===8?n.parentNode:n),ot(function(){lr(e,l,t,i)}),l}function ur(n,e,t,i,a){var r=t._reactRootContainer;if(r){var s=r;if(typeof a=="function"){var c=a;a=function(){var l=za(s);c.call(l)}}lr(e,s,n,a)}else s=cp(t,e,n,a,i);return za(s)}Sh=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Jt(e.pendingLanes);t!==0&&(gs(e,t|1),An(e,on()),!(F&6)&&(It=on()+500,qe()))}break;case 13:ot(function(){var i=ye(n,1);if(i!==null){var a=Sn();ne(i,n,1,a)}}),$s(n,1)}};ms=function(n){if(n.tag===13){var e=ye(n,134217728);if(e!==null){var t=Sn();ne(e,n,134217728,t)}$s(n,134217728)}};Nh=function(n){if(n.tag===13){var e=Oe(n),t=ye(n,e);if(t!==null){var i=Sn();ne(t,n,e,i)}$s(n,e)}};jh=function(){return W};Ph=function(n,e){var t=W;try{return W=n,e()}finally{W=t}};go=function(n,e,t){switch(e){case"input":if(ro(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var a=er(i);if(!a)throw Error(_(90));oh(i),ro(i,a)}}}break;case"textarea":lh(n,t);break;case"select":e=t.value,e!=null&&Ct(n,!!t.multiple,e,!1)}};ph=Vs;fh=ot;var hp={usingClientEntryPoint:!1,Events:[Ai,yt,er,gh,mh,Vs]},Ut={findFiberByHostInstance:Ue,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},up={bundleType:Ut.bundleType,version:Ut.version,rendererPackageName:Ut.rendererPackageName,rendererConfig:Ut.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:be.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=xh(n),n===null?null:n.stateNode},findFiberByHostInstance:Ut.findFiberByHostInstance||lp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var na=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!na.isDisabled&&na.supportsFiber)try{Ja=na.inject(up),re=na}catch{}}Rn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=hp;Rn.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Us(e))throw Error(_(200));return sp(n,e,null,t)};Rn.createRoot=function(n,e){if(!Us(n))throw Error(_(299));var t=!1,i="",a=Ju;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(a=e.onRecoverableError)),e=Gs(n,1,!1,null,null,t,!1,i,a),n[fe]=e.current,ki(n.nodeType===8?n.parentNode:n),new Ks(e)};Rn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(_(188)):(n=Object.keys(n).join(","),Error(_(268,n)));return n=xh(e),n=n===null?null:n.stateNode,n};Rn.flushSync=function(n){return ot(n)};Rn.hydrate=function(n,e,t){if(!hr(e))throw Error(_(200));return ur(null,n,e,!0,t)};Rn.hydrateRoot=function(n,e,t){if(!Us(n))throw Error(_(405));var i=t!=null&&t.hydratedSources||null,a=!1,r="",s=Ju;if(t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),e=Xu(e,null,n,1,t??null,a,!1,r,s),n[fe]=e.current,ki(n),i)for(n=0;n<i.length;n++)t=i[n],a=t._getVersion,a=a(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,a]:e.mutableSourceEagerHydrationData.push(t,a);return new cr(e)};Rn.render=function(n,e,t){if(!hr(e))throw Error(_(200));return ur(null,n,e,!1,t)};Rn.unmountComponentAtNode=function(n){if(!hr(n))throw Error(_(40));return n._reactRootContainer?(ot(function(){ur(null,null,n,!1,function(){n._reactRootContainer=null,n[fe]=null})}),!0):!1};Rn.unstable_batchedUpdates=Vs;Rn.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!hr(t))throw Error(_(200));if(n==null||n._reactInternals===void 0)throw Error(_(38));return ur(n,e,t,!1,i)};Rn.version="18.3.1-next-f1338f8080-20240426";function Yu(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Yu)}catch(n){console.error(n)}}Yu(),Yc.exports=Rn;var dp=Yc.exports,wc=dp;Yr.createRoot=wc.createRoot,Yr.hydrateRoot=wc.hydrateRoot;const gp="modulepreload",mp=function(n){return"/ong-ban-chi-code/"+n},_c={},pn=function(e,t,i){let a=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),c=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));a=Promise.allSettled(t.map(l=>{if(l=mp(l),l in _c)return;_c[l]=!0;const u=l.endsWith(".css"),f=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${f}`))return;const p=document.createElement("link");if(p.rel=u?"stylesheet":gp,u||(p.as="script"),p.crossOrigin="",p.href=l,c&&p.setAttribute("nonce",c),document.head.appendChild(p),u)return new Promise((m,y)=>{p.addEventListener("load",m),p.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(s){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=s,window.dispatchEvent(c),!c.defaultPrevented)throw s}return a.then(s=>{for(const c of s||[])c.status==="rejected"&&r(c.reason);return e().catch(r)})};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pp=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Zu=(...n)=>n.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var fp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yp=b.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:a="",children:r,iconNode:s,...c},l)=>b.createElement("svg",{ref:l,...fp,width:e,height:e,stroke:n,strokeWidth:i?Number(t)*24/Number(e):t,className:Zu("lucide",a),...c},[...s.map(([u,f])=>b.createElement(u,f)),...Array.isArray(r)?r:[r]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M=(n,e)=>{const t=b.forwardRef(({className:i,...a},r)=>b.createElement(yp,{ref:r,iconNode:e,className:Zu(`lucide-${pp(n)}`,i),...a}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nd=M("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ea=M("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vp=M("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xp=M("AtSign",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8",key:"7n84p3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bp=M("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ii=M("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kp=M("Bug",[["path",{d:"m8 2 1.88 1.88",key:"fmnt4t"}],["path",{d:"M14.12 3.88 16 2",key:"qol33r"}],["path",{d:"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1",key:"d7y7pr"}],["path",{d:"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6",key:"xs1cw7"}],["path",{d:"M12 20v-9",key:"1qisl0"}],["path",{d:"M6.53 9C4.6 8.8 3 7.1 3 5",key:"32zzws"}],["path",{d:"M6 13H2",key:"82j7cp"}],["path",{d:"M3 21c0-2.1 1.7-3.9 3.8-4",key:"4p0ekp"}],["path",{d:"M20.97 5c0 2.1-1.6 3.8-3.5 4",key:"18gb23"}],["path",{d:"M22 13h-4",key:"1jl80f"}],["path",{d:"M17.2 17c2.1.1 3.8 1.9 3.8 4",key:"k3fwyw"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=M("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qs=M("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xs=M("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=M("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st=M("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cp=M("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dr=M("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tp=M("CloudOff",[["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193",key:"yfwify"}],["path",{d:"M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07",key:"jlfiyv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sp=M("Cloud",[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Va=M("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ed=M("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Js=M("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Np=M("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ys=M("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jp=M("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pp=M("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ep=M("Gamepad2",[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fa=M("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const td=M("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const id=M("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qa=M("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lp=M("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mp=M("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ei=M("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dp=M("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ap=M("MailCheck",[["path",{d:"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8",key:"12jkf8"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}],["path",{d:"m16 19 2 2 4-4",key:"1b14m6"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ad=M("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Op=M("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ip=M("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bp=M("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rd=M("Newspaper",[["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2",key:"7pis2x"}],["path",{d:"M18 14h-8",key:"sponae"}],["path",{d:"M15 18h-5",key:"95g1m2"}],["path",{d:"M10 6h8v4h-8V6Z",key:"smlsk5"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hp=M("Palette",[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rp=M("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $o=M("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const od=M("QrCode",[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zp=M("Quote",[["path",{d:"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"rib7q0"}],["path",{d:"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"1ymkrd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vp=M("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=M("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sd=M("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ld=M("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=M("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cd=M("ShoppingCart",[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gr=M("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ko=M("SquareTerminal",[["path",{d:"m7 11 2-2-2-2",key:"1lz0vl"}],["path",{d:"M11 13h4",key:"1p7l4v"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zs=M("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wp=M("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=M("Tag",[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $p=M("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=M("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hd=M("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Up=M("UserRound",[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ud=M("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe=M("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qp=M("Youtube",[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=M("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),Wa={guest:{vi:"Khách (chưa đăng nhập)",short:"Khách"},learner:{vi:"Học viên chưa mua khóa",short:"Học viên"},buyer:{vi:"Học viên đã mua mọi khóa",short:"Học viên Pro"}},Ga="obcc_view_as",Uo=new Set;function Cc(){try{const n=localStorage.getItem(Ga);return Wa[n]?n:null}catch{return null}}function Qo(n){try{n?localStorage.setItem(Ga,n):localStorage.removeItem(Ga)}catch{}Uo.forEach(e=>e(n||null))}function Jp(){const[n,e]=b.useState(Cc);return b.useEffect(()=>{Uo.add(e);const t=i=>i.key===Ga&&e(Cc());return window.addEventListener("storage",t),()=>{Uo.delete(e),window.removeEventListener("storage",t)}},[]),n}const ci={home:id,book:Ii,cap:Fa,code:Va,terminal:Ko,route:Vp,trophy:hd,news:rd,info:qa,youtube:Qp,users:ud,sparkles:gr,link:Js,heart:td,game:Ep,mail:ad},$a={sky:"bg-sky-500/15 text-sky-400",violet:"bg-violet-500/15 text-violet-300",emerald:"bg-emerald-500/15 text-emerald-300",amber:"bg-amber-500/15 text-amber-400",rose:"bg-rose-500/15 text-rose-400",cyan:"bg-cyan-500/15 text-cyan-300",indigo:"bg-indigo-500/15 text-indigo-300"},lx={home:"Trang chủ",roadmap:"Lộ trình học",courses:"Khóa học",theory:"Lý thuyết",practice:"Luyện code",playground:"Sân chơi code",leaderboard:"Bảng xếp hạng",blog:"Blog",about:"Giới thiệu & Liên hệ",account:"Tài khoản"},Yp=[{id:"home",page:"home",label:{vi:"Trang chủ",en:"Home"}},{id:"about",page:"about",label:{vi:"Giới thiệu",en:"About"}},{id:"learn",label:{vi:"Góc học tập",en:"Learn"},children:[{id:"roadmap",page:"roadmap",icon:"route",tone:"amber",label:{vi:"Lộ trình học",en:"Learning paths"},desc:{vi:"Chọn mục tiêu, học đúng thứ tự từng bước",en:"Pick a goal, learn step by step"}},{id:"courses",page:"courses",icon:"book",tone:"sky",label:{vi:"Khóa học",en:"Courses"},desc:{vi:"Khóa video bài bản, từ miễn phí đến Pro",en:"Structured video courses, free to Pro"}},{id:"theory",page:"theory",icon:"cap",tone:"violet",label:{vi:"Lý thuyết",en:"Theory"},desc:{vi:"Ngôn ngữ, công cụ, kiến thức nền tảng — đọc là hiểu",en:"Languages, tools and fundamentals made simple"}},{id:"practice",page:"practice",icon:"code",tone:"emerald",label:{vi:"Luyện code",en:"Practice"},desc:{vi:"Bài tập 3 cấp độ, chấm điểm tự động",en:"Auto-graded exercises in 3 levels"}}]},{id:"community",label:{vi:"Cộng đồng",en:"Community"},children:[{id:"leaderboard",page:"leaderboard",icon:"trophy",tone:"amber",label:{vi:"Bảng xếp hạng",en:"Leaderboard"},desc:{vi:"Đua top XP tuần này cùng các bạn",en:"Race for the weekly XP top spot"}},{id:"contact",page:"about",params:["lien-he"],icon:"mail",tone:"rose",label:{vi:"Liên hệ & góp ý",en:"Contact & feedback"},desc:{vi:"Hỏi đáp, hợp tác, gợi ý bài học mới",en:"Questions, partnerships, lesson ideas"}}]},{id:"blog",page:"blog",label:{vi:"Blog",en:"Blog"}}];function nl(n,e){return n.href?n.href:e(n.page||"home",...n.params||[])}function dd(n,e){return n.page&&n.page===e&&!n.params?!0:(n.children||[]).some(t=>t.page===e&&!t.params)}const Xo={apiKey:"AIzaSyB3dKv7zpOk8QAolBx0-UB3Cfcb8JpOo6M",authDomain:"ong-ban-chi-code.firebaseapp.com",projectId:"ong-ban-chi-code",storageBucket:"ong-ban-chi-code.firebasestorage.app",messagingSenderId:"378512873866",appId:"1:378512873866:web:ee5ebfdab0b795dc471073"},hn=!!(Xo.apiKey&&Xo.projectId);let Qr=null;function R(){return hn?(Qr||(Qr=(async()=>{const[{initializeApp:n},e,t]=await Promise.all([pn(()=>import("./index.esm-B9yK9rWr.js"),__vite__mapDeps([0,1])),pn(()=>import("./index.esm-0wC29Slf.js"),__vite__mapDeps([2,1])),pn(()=>import("./index.esm-B5shWoOG.js"),__vite__mapDeps([3,1]))]),i=n(Xo),a=e.getAuth(i);a.useDeviceLanguage();const r=t.getFirestore(i);return{app:i,auth:a,db:r,authMod:e,fsMod:t}})()),Qr):Promise.resolve(null)}const gd="users.ongbanchicode.invalid",mr=n=>String(n||"").endsWith(`@${gd}`);function Je(n){var t;if(!n)return null;const e=mr(n.email)?"":n.email||"";return{uid:n.uid,name:n.displayName||e.split("@")[0]||"Bạn Chí Code",email:e,authEmail:n.email||"",emailVerified:!!n.emailVerified,photoURL:n.photoURL||"",createdAt:((t=n.metadata)==null?void 0:t.creationTime)||""}}async function Zp(n){const e=await R();return e?e.authMod.onAuthStateChanged(e.auth,t=>n(Je(t))):()=>{}}const el=/^[a-z0-9](?:[a-z0-9_.]{1,18})[a-z0-9]$/,ze=n=>String(n||"").trim().toLowerCase().replace(/^@/,"");function nt(n){const e=new Error(n);return e.code=n,e}async function pr(n){const{db:e,fsMod:t}=await R();return(await t.getDoc(t.doc(e,"usernames",ze(n)))).exists()}async function md(n,e,t){const{db:i,fsMod:a}=await R();await a.setDoc(a.doc(i,"usernames",n),{uid:e,email:t}),await a.setDoc(a.doc(i,"users",e),{username:n,displayName:n,email:mr(t)?"":t},{merge:!0})}async function nf(n,e){const t=String(n||"").trim(),{auth:i,authMod:a}=await R();if(t.includes("@")){const c=await a.createUserWithEmailAndPassword(i,t,e),l=await pd(Je(c.user));return l&&await a.updateProfile(c.user,{displayName:l}),{...Je(c.user),name:l||Je(c.user).name,username:l}}const r=ze(t);if(!el.test(r))throw nt("app/username-invalid");if(await pr(r))throw nt("app/username-taken");const s=await a.createUserWithEmailAndPassword(i,`${r}@${gd}`,e);try{await md(r,s.user.uid,s.user.email),await a.updateProfile(s.user,{displayName:r})}catch(c){throw await s.user.delete().catch(()=>{}),(c==null?void 0:c.code)==="permission-denied"?nt("app/username-taken"):c}return{...Je(s.user),name:r,username:r}}async function ef(n,e,t,i){const a=ze(t);if(a===e)return a;if(!el.test(a))throw nt("app/username-invalid");if(await pr(a))throw nt("app/username-taken");const{db:r,fsMod:s}=await R();return await s.setDoc(s.doc(r,"usernames",a),{uid:n,email:i}),await s.setDoc(s.doc(r,"users",n),{username:a},{merge:!0}),e&&await s.deleteDoc(s.doc(r,"usernames",e)).catch(()=>{}),a}async function tf(n){const{auth:e,authMod:t}=await R();await t.verifyBeforeUpdateEmail(e.currentUser,n.trim())}async function af(n,e,t){if(!n)return;const{db:i,fsMod:a}=await R(),r=a.doc(i,"usernames",n),s=await a.getDoc(r);s.exists()&&s.data().uid===e&&s.data().email!==t&&(await a.setDoc(r,{uid:e,email:t}),await a.setDoc(a.doc(i,"users",e),{email:mr(t)?"":t},{merge:!0}))}async function rf(n,e){const t=String(n||"").trim();let i=t;if(!t.includes("@")){const{db:c,fsMod:l}=await R(),u=await l.getDoc(l.doc(c,"usernames",ze(t)));if(!u.exists())throw nt("auth/invalid-credential");i=u.data().email}const{auth:a,authMod:r}=await R(),s=await r.signInWithEmailAndPassword(a,i,e);return Je(s.user)}async function pd(n){const e=ze((n.email||"ban").split("@")[0]).replace(/[^a-z0-9_.]/g,"").slice(0,14).replace(/^[._]+|[._]+$/g,"")||"ban",t=e.length<3?`${e}code`:e;for(let i=0;i<6;i++){const a=i===0?t:`${t}${Math.floor(100+Math.random()*900)}`;try{if(await pr(a))continue;return await md(a,n.uid,n.authEmail||n.email),a}catch{}}return""}async function of(n,{displayName:e,bio:t}){const{auth:i,authMod:a,db:r,fsMod:s}=await R();i.currentUser&&e&&await a.updateProfile(i.currentUser,{displayName:e}),await s.setDoc(s.doc(r,"users",n),{displayName:e,bio:t},{merge:!0})}async function sf(n){const{db:e,fsMod:t}=await R();await t.setDoc(t.doc(e,"orders",n.code),{...n,status:"pending",createdAt:t.serverTimestamp()})}async function lf(n){const{db:e,fsMod:t}=await R(),i=t.query(t.collection(e,"orders"),t.where("uid","==",n));return(await t.getDocs(i)).docs.map(r=>{var s,c;return{...r.data(),createdAt:((c=(s=r.data().createdAt)==null?void 0:s.toDate)==null?void 0:c.call(s).toISOString())||""}}).sort((r,s)=>s.createdAt.localeCompare(r.createdAt))}async function cf(){const{auth:n,authMod:e}=await R(),t=new e.GoogleAuthProvider;t.setCustomParameters({prompt:"select_account"});const i=await e.signInWithPopup(n,t);return Je(i.user)}async function hf(n){const e=String(n||"").trim();let t=e;if(!e.includes("@")){const{db:r,fsMod:s}=await R(),c=await s.getDoc(s.doc(r,"usernames",ze(e)));t=c.exists()?c.data().email:""}if(!t||mr(t))throw nt("auth/missing-email");const{auth:i,authMod:a}=await R();await a.sendPasswordResetEmail(i,t)}async function Tc(){const n=await R();n&&await n.authMod.signOut(n.auth)}async function uf(n){const{db:e,fsMod:t}=await R(),i=await t.getDoc(t.doc(e,"users",n));return i.exists()?i.data():null}async function Sc(n,e){const{db:t,fsMod:i}=await R(),{ownedCourseIds:a,...r}=e;e=r,await i.setDoc(i.doc(t,"users",n),{...e,updatedAt:i.serverTimestamp()},{merge:!0})}function df(n){const e=(n==null?void 0:n.code)||"";return{"auth/email-already-in-use":"auth.errEmailInUse","auth/invalid-email":"auth.errInvalidEmail","auth/weak-password":"auth.errWeakPassword","auth/invalid-credential":"auth.errWrongLogin","auth/wrong-password":"auth.errWrongLogin","auth/user-not-found":"auth.errWrongLogin","auth/too-many-requests":"auth.errTooMany","auth/network-request-failed":"auth.errNetwork","auth/popup-closed-by-user":"auth.errPopupClosed","auth/cancelled-popup-request":"auth.errPopupClosed","auth/popup-blocked":"auth.errPopupBlocked","auth/unauthorized-domain":"auth.errDomain","auth/operation-not-allowed":"auth.errNotEnabled","app/username-taken":"auth.errUsernameTaken","app/username-invalid":"auth.errUsernameInvalid","permission-denied":"auth.errGeneric","auth/requires-recent-login":"auth.errRecentLogin","auth/missing-email":"auth.errNoEmail"}[e]||"auth.errGeneric"}async function cx(){const{auth:n,authMod:e}=await R();n.currentUser&&await e.sendEmailVerification(n.currentUser)}async function gf({kind:n,message:e,email:t,page:i,uid:a,username:r,name:s=""}){const{db:c,fsMod:l}=await R();await l.addDoc(l.collection(c,"feedback"),{kind:n,name:String(s||"").slice(0,60),message:String(e).slice(0,2e3),email:String(t||"").slice(0,120),page:String(i||"").slice(0,200),uid:a||"",username:r||"",status:"new",createdAt:l.serverTimestamp()})}async function mf(n,e){const{db:t,fsMod:i}=await R();await i.setDoc(i.doc(t,"leaderboard",n),{name:String(e.name||"").slice(0,60),username:String(e.username||"").slice(0,30),xp:Math.max(0,Math.round(e.xp||0)),weekXp:Math.max(0,Math.round(e.weekXp||0)),weekStart:e.weekStart||"",streak:Math.max(0,Math.round(e.streak||0)),updatedAt:i.serverTimestamp()})}async function pf(n){const{db:e,fsMod:t}=await R();await t.deleteDoc(t.doc(e,"leaderboard",n))}async function hx(n="xp",e=100){const{db:t,fsMod:i}=await R(),a=await i.getDocs(i.query(i.collection(t,"leaderboard"),i.orderBy(n,"desc"),i.limit(e))),r=[];return a.forEach(s=>r.push({uid:s.id,...s.data()})),r}async function ff(n){var u;const{auth:e,authMod:t,db:i,fsMod:a}=await R(),r=e.currentUser;if(!r)throw Object.assign(new Error("not-signed-in"),{code:"auth/no-current-user"});const s=Date.parse(((u=r.metadata)==null?void 0:u.lastSignInTime)||"")||0;if(Date.now()-s>4.5*60*1e3)throw Object.assign(new Error("recent-login"),{code:"auth/requires-recent-login"});const c=r.uid,l=async f=>{const p=await a.getDocs(a.query(a.collection(i,f),a.where("uid","==",c)));await Promise.all(p.docs.map(m=>a.deleteDoc(m.ref).catch(()=>{})))};await Promise.all([l("course_notes"),l("course_comments"),l("course_progress")]).catch(()=>{}),await a.deleteDoc(a.doc(i,"leaderboard",c)).catch(()=>{}),n&&await a.deleteDoc(a.doc(i,"usernames",n)).catch(()=>{}),await a.deleteDoc(a.doc(i,"users",c)).catch(()=>{}),await t.deleteUser(r)}const yf="chicongnguyen.dev@gmail.com";async function vf(){const n=await R();if(!n)return null;const{db:e,fsMod:t}=n,i=async f=>{const p=await t.getDocs(t.collection(e,f)),m={};return p.forEach(y=>{const{updatedAt:v,...k}=y.data();m[y.id]=k}),m},[a,r,s,c]=await Promise.all([t.getDoc(t.doc(e,"cms","site")),i("cms_courses"),i("cms_posts"),i("cms_lessons")]),l={};for(const[f,p]of Object.entries(c))l[f.replace("__","/")]=p;const u=a.exists()?a.data():{};return delete u.updatedAt,{site:u,courses:r,posts:s,lessons:l}}async function fr(n,e,t=!1){const{db:i,fsMod:a}=await R();await a.setDoc(a.doc(i,...n),{...e,updatedAt:a.serverTimestamp()},{merge:t})}async function tl(n){const{db:e,fsMod:t}=await R();await t.deleteDoc(t.doc(e,...n))}const yr=n=>JSON.parse(JSON.stringify(n)),ux=n=>fr(["cms","site"],yr(n)),dx=(n,e)=>fr(["cms_courses",n],yr(e)),gx=n=>tl(["cms_courses",n]),mx=(n,e)=>fr(["cms_posts",n],yr(e)),px=n=>tl(["cms_posts",n]),fx=(n,e)=>fr(["cms_lessons",n.replace("/","__")],yr(e)),yx=n=>tl(["cms_lessons",n.replace("/","__")]);async function vx(){const{db:n,fsMod:e}=await R();return(await e.getDocs(e.collection(n,"orders"))).docs.map(i=>{var a,r;return{...i.data(),createdAt:((r=(a=i.data().createdAt)==null?void 0:a.toDate)==null?void 0:r.call(a).toISOString())||""}}).sort((i,a)=>a.createdAt.localeCompare(i.createdAt))}async function xx(n){const{db:e,fsMod:t}=await R(),i=t.writeBatch(e);i.update(t.doc(e,"orders",n.code),{status:"paid",paidAt:t.serverTimestamp()}),i.set(t.doc(e,"users",n.uid),{ownedCourseIds:t.arrayUnion(...(n.items||[]).map(a=>a.id))},{merge:!0}),await i.commit()}async function bx(n){const{db:e,fsMod:t}=await R();await t.updateDoc(t.doc(e,"orders",n.code),{status:"cancelled"})}async function kx(){const{db:n,fsMod:e}=await R(),t=await e.getDocs(e.collection(n,"users")),i=[];return t.forEach(a=>{var s,c;const r=a.data();i.push({uid:a.id,username:r.username||"",displayName:r.displayName||"",email:r.email||"",bio:r.bio||"",xp:r.xp||0,streak:r.streak||0,lastActive:r.lastActive||"",solved:(r.solvedIds||[]).length,read:(r.readLessonIds||[]).length,ownedCourseIds:r.ownedCourseIds||[],locked:!!r.locked,lockReason:r.lockReason||"",updatedAt:((c=(s=r.updatedAt)==null?void 0:s.toMillis)==null?void 0:c.call(s))||0})}),i}async function wx(n,e){const{db:t,fsMod:i}=await R();await i.setDoc(i.doc(t,"users",n),{ownedCourseIds:e},{merge:!0})}async function _x(n,e,t=""){const{db:i,fsMod:a}=await R();await a.setDoc(a.doc(i,"users",n),{locked:e,lockReason:e?t:""},{merge:!0})}async function Cx(){const{db:n,fsMod:e}=await R(),t=await e.getDocs(e.query(e.collection(n,"feedback"),e.orderBy("createdAt","desc"),e.limit(300))),i=[];return t.forEach(a=>{var s,c;const r=a.data();i.push({id:a.id,...r,createdAt:((c=(s=r.createdAt)==null?void 0:s.toMillis)==null?void 0:c.call(s))||0})}),i}async function Tx(n,e){const{db:t,fsMod:i}=await R();await i.updateDoc(i.doc(t,"feedback",n),{status:e})}async function Sx(n){const{db:e,fsMod:t}=await R();await t.deleteDoc(t.doc(e,"feedback",n))}async function Nx(n){const{db:e,fsMod:t}=await R();await(async a=>{const r=await t.getDocs(t.query(t.collection(e,a),t.where("uid","==",n.uid)));await Promise.all(r.docs.map(s=>t.deleteDoc(s.ref)))})("course_comments").catch(()=>{}),await t.deleteDoc(t.doc(e,"leaderboard",n.uid)).catch(()=>{}),n.username&&await t.deleteDoc(t.doc(e,"usernames",n.username)).catch(()=>{}),await t.deleteDoc(t.doc(e,"users",n.uid))}const jx=["Tất cả","Web Frontend","JavaScript & React","Python & AI","Thuật toán","Backend & Firebase"],Nc=[{id:"web-basic-01",title:"Web Basic Thực Chiến: HTML5, CSS3 & Responsive",shortDesc:"Tự tay dựng 5 giao diện thực tế từ con số 0, làm chủ Flexbox, Grid và tư duy chia layout.",category:"Web Frontend",level:"Cơ bản",duration:"14 giờ",lessons:36,students:4820,rating:4.9,price:0,originalPrice:0,tag:"Miễn phí",accent:"from-sky-500 to-cyan-400",instructor:"Ông Bạn Chí Code",languageId:"htmlcss",highlights:["Nắm chắc cấu trúc Semantic HTML chuẩn SEO","Thành thạo CSS Flexbox, Grid và Responsive mọi màn hình","Hoàn thiện Portfolio cá nhân & đưa lên GitHub Pages"],syllabus:[{module:"Chương 1: Khởi động cùng HTML5 chuẩn chỉnh",items:["Cấu trúc trang web & DevTools","Thẻ ngữ nghĩa & Biểu mẫu Form","Thực hành: Trang hồ sơ cá nhân"]},{module:"Chương 2: Làm chủ CSS Layout & Flexbox",items:["Box Model không còn nhầm lẫn","Flexbox cho thanh điều hướng & Card","CSS Grid cho bố cục phức tạp"]},{module:"Chương 3: Responsive & Triển khai thực tế",items:["Media Queries chuẩn Mobile-first","Hiệu ứng mượt với Transition","Deploy miễn phí lên GitHub Pages"]}]},{id:"js-core-02",title:"JavaScript Từ Bản Chất Đến Làm Dự Án",shortDesc:"Hiểu sâu ES6+, DOM, Async/Await, Fetch API và tư duy giải quyết vấn đề thông qua 45 bài code chấm tự động.",category:"JavaScript & React",level:"Cơ bản - Trung cấp",duration:"22 giờ",lessons:54,students:3910,rating:4.9,price:0,originalPrice:0,tag:"Miễn phí",accent:"from-amber-400 to-orange-500",instructor:"Ông Bạn Chí Code",languageId:"javascript",highlights:["Hiểu bản chất Scope, Closure, Event Loop không học vẹt","Xử lý mảng/object mượt mà với map, filter, reduce","Thực chiến xây ứng dụng quản lý chi tiêu & gọi API thật"],syllabus:[{module:"Chương 1: Nền tảng & Tư duy logic JS",items:["Biến, Kiểu dữ liệu & Ép kiểu","Hàm, Arrow Function & Scope","Mảng & Phương thức xử lý dữ liệu"]},{module:"Chương 2: Tương tác DOM & Sự kiện",items:["Truy vấn & Thao tác DOM hiệu quả","Event Delegation & Validation","Lưu trữ dữ liệu với LocalStorage"]},{module:"Chương 3: Bất đồng bộ & Dự án cuối khóa",items:["Promise, Async/Await dễ hiểu","Gọi REST API & xử lý lỗi","Dự án: App Quản lý Công việc Pro"]}]},{id:"react-tailwind-pro-03",title:"ReactJS + Tailwind CSS + Vite Pro: Dựng Hệ Thống Thật",shortDesc:"Lộ trình toàn diện xây dựng ứng dụng SPA tốc độ cao, kiến trúc Component chuẩn sạch, kết nối Firebase.",category:"JavaScript & React",level:"Trung cấp",duration:"34 giờ",lessons:78,students:2450,rating:5,price:79e4,originalPrice:129e4,tag:"Bán chạy",accent:"from-sky-500 to-indigo-500",instructor:"Ông Bạn Chí Code",languageId:"javascript",highlights:["Tư duy chia Component, Custom Hooks & State Management","Thiết kế UI chuẩn Dribbble bằng Tailwind CSS & Dark Mode","Tích hợp Authentication, Firestore & triển khai Production"],syllabus:[{module:"Chương 1: Kiến trúc React hiện đại với Vite",items:["JSX, Props & State tư duy một chiều","useEffect đúng cách không bị vòng lặp","Custom Hooks tái sử dụng logic"]},{module:"Chương 2: UI/UX chuyên nghiệp với Tailwind CSS",items:["Design Token & Dark Mode mượt mà","Modal, Drawer, Toast không cần thư viện nặng","Tối ưu Responsive & Hiệu năng render"]},{module:"Chương 3: Fullstack cùng Firebase",items:["Đăng nhập Google / Email với Auth","CRUD dữ liệu thời gian thực Firestore","Build & Deploy tối ưu SEO"]}]},{id:"python-ai-04",title:"Python Thực Chiến: Tự Động Hóa & Nhập Môn AI Agent",shortDesc:"Học Python từ đầu theo hướng ứng dụng: xử lý file, crawl dữ liệu, viết script tự động và gọi LLM API.",category:"Python & AI",level:"Cơ bản - Trung cấp",duration:"26 giờ",lessons:62,students:1980,rating:4.9,price:69e4,originalPrice:109e4,tag:"Pro",accent:"from-emerald-400 to-teal-500",instructor:"Ông Bạn Chí Code",languageId:"python",highlights:["Nắm vững cấu trúc dữ liệu List, Dict, Set & OOP trong Python","Tự viết tool xử lý Excel, PDF, đổi tên file hàng loạt","Xây dựng trợ lý AI cá nhân chạy cục bộ với Python Engine"],syllabus:[{module:"Chương 1: Python cốt lõi nhanh & gọn",items:["Cú pháp sạch chuẩn PEP8","List Comprehension & Lambda","Xử lý ngoại lệ & Module hóa"]},{module:"Chương 2: Tự động hóa công việc hàng ngày",items:["Đọc ghi CSV, JSON, Excel tự động","Gọi API & thu thập dữ liệu web","Lập lịch chạy script thông minh"]},{module:"Chương 3: Xây dựng AI Assistant cơ bản",items:["Kết nối API mô hình ngôn ngữ","Quản lý ngữ cảnh & Prompt động","Đóng gói công cụ desktop"]}]},{id:"dsa-cpp-05",title:"Cấu Trúc Dữ Liệu & Giải Thuật Với C++ (Luyện Phỏng Vấn)",shortDesc:"Gỡ rối tư duy thuật toán qua hình ảnh trực quan, 80+ bài tập chia cấp độ từ Easy đến Hard.",category:"Thuật toán",level:"Trung cấp - Nâng cao",duration:"30 giờ",lessons:70,students:1640,rating:4.8,price:59e4,originalPrice:95e4,tag:"Pro",accent:"from-violet-500 to-fuchsia-500",instructor:"Ông Bạn Chí Code",languageId:"cpp",highlights:["Đánh giá độ phức tạp Big-O không còn mơ hồ","Làm chủ Two Pointers, Sliding Window, Hash Map, BFS/DFS","Bộ đề phỏng vấn thực tế tại các công ty công nghệ"],syllabus:[{module:"Chương 1: Phân tích Big-O & STL C++",items:["Vector, Unordered Map, Set, Priority Queue","Kỹ thuật Hai con trỏ & Cửa sổ trượt","Sắp xếp & Tìm kiếm nhị phân"]},{module:"Chương 2: Cấu trúc dữ liệu cốt lõi",items:["Linked List, Stack & Queue","Cây nhị phân & Đệ quy","Đồ thị: BFS, DFS & Đường đi ngắn nhất"]},{module:"Chương 3: Quy hoạch động & Thực chiến",items:["Tư duy chia nhỏ bài toán DP","Giải 15 bài LeetCode kinh điển","Chiến thuật trả lời phỏng vấn live coding"]}]},{id:"firebase-fullstack-06",title:"Xây Dựng Web App Fullstack Với Java & Spring / REST API",shortDesc:"Thiết kế hệ thống Backend chuẩn doanh nghiệp, bảo mật JWT, phân quyền và quản lý cơ sở dữ liệu.",category:"Backend & Firebase",level:"Nâng cao",duration:"28 giờ",lessons:64,students:1290,rating:4.9,price:89e4,originalPrice:145e4,tag:"Mới nhất",accent:"from-rose-500 to-orange-500",instructor:"Ông Bạn Chí Code",languageId:"java",highlights:["Thành thạo lập trình hướng đối tượng (OOP) chuẩn Java","Thiết kế RESTful API chuẩn sạch, dễ mở rộng","Xác thực người dùng, phân quyền & triển khai Docker"],syllabus:[{module:"Chương 1: Java OOP & Collection Framework",items:["4 tính chất OOP qua bài toán thật","Stream API & Optional","Xử lý ngoại lệ & Generic"]},{module:"Chương 2: Xây dựng REST API thực tế",items:["Kiến trúc Controller - Service - Repository","Kết nối Database & Validation","Xác thực JWT & Phân quyền Role"]},{module:"Chương 3: Kiểm thử & Triển khai",items:["Unit Test cơ bản","Tối ưu truy vấn & Logging","Đóng gói hệ thống lên Cloud"]}]}];let Zt=null;function xf(n){Zt=n}const bf={title:"",shortDesc:"",category:"Web Frontend",level:"Cơ bản",duration:"10 giờ",lessons:10,students:0,rating:5,price:0,originalPrice:0,tag:"Mới nhất",accent:"from-sky-500 to-cyan-400",instructor:"Ông Bạn Chí Code",languageId:"javascript",highlights:[],syllabus:[]};function hi({includeDeleted:n=!1}={}){const e=Nc.map((i,a)=>({order:a,...i,...(Zt==null?void 0:Zt[i.id])||{},id:i.id,builtin:!0})),t=Object.entries(Zt||{}).filter(([i])=>!Nc.some(a=>a.id===i)).map(([i,a])=>({...bf,order:100,...a,id:i}));return[...e,...t].filter(i=>n||!i.deleted).sort((i,a)=>(i.order??0)-(a.order??0))}const kf=`---
title: Stop fearing error messages — decode any error in 3 steps
description: A wall of red English text? Here's how to read Python and JavaScript errors the way experienced developers do every day.
date: 2026-12-10
tags: [Study tips, Debugging]
cover: rose
---

Beginners who see an error often think "I'm just bad at this". In reality, good programmers **hit more errors** than you — they just read them faster. Here are 3 steps to do the same.

## Step 1: Find the error name

The error name usually sits on the **last line**, as \`ErrorName: description\`:

\`\`\`text
Traceback (most recent call last):
  File "main.py", line 3, in <module>
    print(age + 1)
TypeError: can only concatenate str (not "int") to str
\`\`\`

The name is \`TypeError\` — a **wrong data type**.

## Step 2: Find the line number

\`line 3\` tells you where it broke. Open that exact line. Here, \`age\` is a string (from \`input()\`), so you can't add a number to it.

> [!TIP]
> Sometimes the real mistake is on the **line just above** the reported one, especially a missing bracket or quote.

## Step 3: Check the common-errors table

| Error | Means | Usually caused by |
| --- | --- | --- |
| \`SyntaxError\` | invalid syntax | missing \`:\`, \`)\` or quote |
| \`IndentationError\` | bad indentation (Python) | mixing tabs and spaces |
| \`NameError\` / \`ReferenceError\` | unknown name | typo in a variable name, variable never created |
| \`TypeError\` | wrong data type | adding a string to a number, calling a non-function |
| \`IndexError\` | past the end of a list | reading item 5 of a 5-item list |
| \`ZeroDivisionError\` | divided by zero | forgot to check the divisor |

## Try it in JavaScript

Press **Run**, read the error in the Console, then press **Edit** to fix it:

\`\`\`js run
const name = "Chí Code";
console.log("Hello " + nme);
\`\`\`

> [!NOTE]
> Hint: \`ReferenceError: nme is not defined\` means JS can't find a variable called \`nme\`. Which letter is missing?

## Still stuck?

1. Copy the **exact** last error line and search it.
2. Ask an AI (ChatGPT, Claude): paste the code and the error and ask *"explain this error to a beginner"*.
3. Add a print (\`print\`, \`console.log\`) before the failing line to see what your variables hold.

Errors aren't your enemy. They're a grumpy old friend who always tells the truth!
`,wf=`---
title: Đọc thông báo lỗi không còn sợ — 3 bước "dịch" lỗi
description: Màn hình đỏ lòm toàn chữ tiếng Anh? Đây là cách đọc lỗi Python và JavaScript mà dân code lâu năm vẫn làm mỗi ngày.
date: 2026-12-10
tags: [Mẹo học, Sửa lỗi]
cover: rose
---

Người mới thấy lỗi thường nghĩ "mình dốt quá". Thật ra lập trình viên giỏi **gặp lỗi nhiều hơn** bạn, chỉ là họ đọc lỗi nhanh hơn. Hôm nay mình chỉ bạn 3 bước để làm được điều đó.

## Bước 1: Tìm tên lỗi

Tên lỗi thường nằm ở **dòng cuối cùng**, dạng \`TenLoi: mô tả\`:

\`\`\`text
Traceback (most recent call last):
  File "main.py", line 3, in <module>
    print(tuoi + 1)
TypeError: can only concatenate str (not "int") to str
\`\`\`

Tên lỗi là \`TypeError\` — lỗi **sai kiểu dữ liệu**.

## Bước 2: Tìm số dòng

Dòng \`line 3\` cho biết lỗi nằm ở dòng số 3. Mở đúng dòng đó ra xem. Ở ví dụ trên, \`tuoi\` là chuỗi (lấy từ \`input()\`), không cộng với số được.

> [!TIP]
> Đôi khi lỗi thật nằm ở **dòng ngay phía trên** dòng được báo, nhất là khi quên đóng ngoặc hoặc quên dấu nháy.

## Bước 3: Đối chiếu bảng lỗi hay gặp

| Lỗi | Nghĩa là | Thường do |
| --- | --- | --- |
| \`SyntaxError\` | sai cú pháp | thiếu \`:\`, \`)\`, dấu nháy |
| \`IndentationError\` | thụt lề sai (Python) | trộn Tab và dấu cách |
| \`NameError\` / \`ReferenceError\` | dùng tên chưa tồn tại | gõ sai tên biến, quên tạo biến |
| \`TypeError\` | sai kiểu dữ liệu | cộng chuỗi với số, gọi thứ không phải hàm |
| \`IndexError\` | vượt quá danh sách | lấy phần tử thứ 5 của danh sách 5 phần tử |
| \`ZeroDivisionError\` | chia cho 0 | quên kiểm tra mẫu số |

## Thử ngay trong JavaScript

Bấm **Chạy thử**, đọc lỗi trong Console, rồi bấm **Sửa code** để chữa:

\`\`\`js run
const ten = "Chí Code";
console.log("Xin chào " + tn);
\`\`\`

> [!NOTE]
> Gợi ý: \`ReferenceError: tn is not defined\` nghĩa là JS không tìm thấy biến \`tn\`. Bạn gõ thiếu chữ gì?

## Khi vẫn bí

1. Copy **nguyên văn** dòng lỗi cuối, dán lên Google.
2. Hỏi AI (ChatGPT, Claude): dán cả code và lỗi, hỏi *"giải thích lỗi này cho người mới"*.
3. Thêm lệnh in (\`print\`, \`console.log\`) trước dòng lỗi để xem biến đang chứa gì.

Lỗi không phải kẻ thù. Nó là ông bạn khó tính nhưng luôn nói thật!
`,_f=`---
title: Đưa website lên mạng miễn phí với GitHub Pages
description: Làm xong trang HTML đầu tiên rồi? Chỉ 5 bước là bạn có đường link gửi cho cả lớp xem, không tốn đồng nào.
date: 2026-12-06
tags: [Web, Git & GitHub]
cover: emerald
---

Trang web này của mình cũng đang chạy trên **GitHub Pages** đấy! Dịch vụ này miễn phí, không cần thuê hosting, rất hợp để đăng portfolio, bài tập hay web thiệp mời.

## Chuẩn bị

- Một tài khoản [GitHub](https://github.com) (miễn phí).
- Thư mục website có file \`index.html\` — đây là trang được mở đầu tiên.

## 5 bước đưa web lên mạng

1. Trên GitHub, bấm **New repository**, đặt tên (ví dụ \`trang-cua-minh\`), chọn **Public**.
2. Bấm **uploading an existing file**, kéo thả toàn bộ file website vào, rồi bấm **Commit changes**.
3. Vào **Settings** → **Pages**.
4. Ở mục **Branch**, chọn \`main\` và thư mục \`/ (root)\`, bấm **Save**.
5. Đợi 1–2 phút, tải lại trang: GitHub hiện đường link dạng \`https://ten-ban.github.io/trang-cua-minh/\`.

> [!TIP]
> Đặt tên repository là \`ten-ban.github.io\` (đúng tên tài khoản) thì web của bạn có địa chỉ gọn nhất: \`https://ten-ban.github.io\`.

## Dùng Git cho chuyên nghiệp

Upload bằng tay thì dễ, nhưng mỗi lần sửa lại phải kéo thả. Dân code dùng **Git**:

\`\`\`bash
git init
git add .
git commit -m "Trang web đầu tiên"
git branch -M main
git remote add origin https://github.com/ten-ban/trang-cua-minh.git
git push -u origin main
\`\`\`

Từ lần sau chỉ cần ba lệnh:

\`\`\`bash
git add .
git commit -m "Cập nhật nội dung"
git push
\`\`\`

> [!WARN]
> Đường dẫn ảnh và file CSS nên viết **tương đối** (\`img/logo.png\`, \`style.css\`), không viết \`C:\\Users\\...\`. Đường dẫn trên máy bạn sẽ không tồn tại trên GitHub.

## Lỗi hay gặp

| Hiện tượng | Cách sửa |
| --- | --- |
| Báo lỗi 404 | kiểm tra có file \`index.html\` (chữ thường) ở thư mục gốc chưa |
| Mất CSS, ảnh | sửa đường dẫn thành tương đối; tên file phân biệt hoa thường |
| Sửa rồi mà web chưa đổi | đợi 1–2 phút rồi nhấn Ctrl + F5 |

Xong rồi thì gửi link cho mình xem với nhé, mình rất thích ngắm thành quả của các bạn!
`,Cf=`---
title: Which programming language should a beginner learn first?
description: Python, JavaScript, C++ or Scratch? Choose by your goal rather than by hype, plus a 4-week starter plan.
date: 2026-12-13
tags: [Learning path, Beginners]
cover: indigo
featured: true
---

The question I get most on the channel is: *"Which language should I learn first?"*. The short answer: **any of them, as long as you see it through**. The longer answer depends on your goal.

## Choose by goal

| You want to… | Start with | Why |
| --- | --- | --- |
| Build websites and see results fast | HTML, CSS → JavaScript | open a browser and it runs, results are visible instantly |
| Automate office work, build AI | Python | reads like English, huge library ecosystem |
| Compete in programming contests | C++ | very fast, the "standard" contest language |
| Build Android apps or enterprise backends | Java | strict, lots of jobs |
| Kids under 10 | Scratch | drag-and-drop blocks, no syntax errors |

> [!TIP]
> No clear goal yet? Pick **Python**. It's the easiest to read, and the thinking you learn carries over 100% to other languages.

## What matters more than the language

Variables, conditions, loops, functions… **every language has them**; only the spelling differs. Open [Theory](#/ly-thuyet) and check the *Quick comparison* — the same loop looks almost identical in 4 languages.

So once your first language is solid, the second takes half the time.

## Your first 4 weeks

1. **Week 1** — Printing, variables, data types. Retype 3–5 examples a day; don't just read.
2. **Week 2** — \`if/else\`. Try "grade the score" or "is it a leap year?".
3. **Week 3** — Loops. Sums, counting, multiplication tables.
4. **Week 4** — Functions, then a **small project**: a bill splitter or a number-guessing game.

> [!NOTE]
> 30 minutes a day beats 5 hours on Sunday. Your brain needs time to absorb — that's why your account tracks your streak.

## Three common beginner mistakes

- **Watching without typing.** Watching swimming doesn't teach you to swim.
- **Hopping between languages.** A week of Python, then JavaScript looks "hot"… and you never leave the starting line.
- **Fearing errors.** An error message is a free teacher — read it instead of closing it.

Decided? Then head to [Practice](#/luyen-code) and write your first exercise today!
`,Tf=`---
title: Mới học lập trình nên bắt đầu từ ngôn ngữ nào?
description: Python, JavaScript, C++ hay Scratch? Chọn theo mục tiêu của bạn thay vì theo lời đồn, kèm lộ trình 4 tuần đầu tiên.
date: 2026-12-13
tags: [Lộ trình, Người mới]
cover: indigo
featured: true
---

Câu hỏi mình nhận nhiều nhất trên kênh là: *"Ông ơi, cháu/em/con nên học ngôn ngữ nào trước?"*. Câu trả lời ngắn: **ngôn ngữ nào cũng được, miễn là bạn học đến nơi đến chốn**. Câu trả lời dài hơn nằm ở mục tiêu của bạn.

## Chọn theo mục tiêu

| Bạn muốn… | Nên bắt đầu với | Vì sao |
| --- | --- | --- |
| Làm website, thấy kết quả ngay | HTML, CSS → JavaScript | mở trình duyệt là chạy, nhìn thấy ngay thành quả |
| Tự động hóa việc văn phòng, làm AI | Python | cú pháp gần tiếng Anh, thư viện cực nhiều |
| Thi học sinh giỏi Tin, Olympic | C++ | chạy nhanh, là "ngôn ngữ chuẩn" của các kỳ thi |
| Làm app Android, backend doanh nghiệp | Java | chặt chẽ, nhiều việc làm |
| Trẻ dưới 10 tuổi | Scratch | kéo thả khối, không lo gõ sai cú pháp |

> [!TIP]
> Chưa có mục tiêu rõ ràng? Chọn **Python**. Nó dễ đọc nhất, và tư duy học được dùng lại 100% khi chuyển sang ngôn ngữ khác.

## Điều quan trọng hơn ngôn ngữ

Biến, điều kiện, vòng lặp, hàm… **ngôn ngữ nào cũng có**, chỉ khác cách viết. Vào mục [Lý thuyết](#/ly-thuyet) và xem phần *So sánh nhanh*, bạn sẽ thấy cùng một vòng lặp viết bằng 4 ngôn ngữ trông na ná nhau.

Nghĩa là: học vững một ngôn ngữ đầu tiên thì ngôn ngữ thứ hai chỉ mất một nửa thời gian.

## Lộ trình 4 tuần đầu tiên

1. **Tuần 1** — In ra màn hình, biến, kiểu dữ liệu. Mỗi ngày gõ lại 3–5 ví dụ, đừng chỉ đọc.
2. **Tuần 2** — Câu điều kiện \`if/else\`. Làm bài kiểu "xếp loại học lực", "kiểm tra năm nhuận".
3. **Tuần 3** — Vòng lặp. Tính tổng, đếm số, in bảng cửu chương.
4. **Tuần 4** — Hàm, rồi làm một **dự án nhỏ**: máy tính chia tiền, game đoán số.

> [!NOTE]
> 30 phút mỗi ngày tốt hơn 5 tiếng vào Chủ nhật. Não cần thời gian "ngấm" — đó là lý do tài khoản của bạn có chuỗi Streak.

## Ba sai lầm người mới hay mắc

- **Xem video mà không gõ lại.** Xem bơi không làm bạn biết bơi.
- **Nhảy ngôn ngữ liên tục.** Học Python 1 tuần, thấy JavaScript "hot" lại đổi. Cứ thế mãi ở vạch xuất phát.
- **Sợ lỗi.** Thông báo lỗi là người thầy miễn phí, hãy đọc nó thay vì tắt đi.

Chọn xong rồi thì bắt đầu thôi: vào [Luyện code](#/luyen-code) gõ bài đầu tiên ngay hôm nay nhé!
`;function fd(n){const e=n.replace(/\r\n/g,`
`),t=e.match(/^---\n([\s\S]*?)\n---\n?/);if(!t)return{data:{},body:e};const i={};for(const a of t[1].split(`
`)){const r=a.match(/^([\w-]+)\s*:\s*(.*)$/);if(!r)continue;let s=r[2].trim();s.startsWith("[")&&s.endsWith("]")?s=s.slice(1,-1).split(",").map(c=>c.trim().replace(/^["']|["']$/g,"")).filter(Boolean):(s=s.replace(/^["']|["']$/g,""),/^\d+$/.test(s)&&(s=Number(s))),i[r[1]]=s}return{data:i,body:e.slice(t[0].length)}}function Sf(n){return String(n).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}const jc={TIP:"tip",NOTE:"note",WARN:"warn",WARNING:"warn",INFO:"note"};function Ka(n){const e=n.replace(/\r\n/g,`
`).split(`
`),t=[];let i=0;const a=r=>!r||!r.trim();for(;i<e.length;){const r=e[i];if(a(r)){i++;continue}const s=r.match(/^```\s*([\w+#-]*)\s*(.*)$/);if(s){const m=(s[1]||"text").toLowerCase(),y=s[2]||"",v=(y.match(/title="([^"]*)"/)||[])[1]||"",k=/\brun\b/.test(y),A=/\bpreview\b/.test(y),g=[];for(i++;i<e.length&&!/^```\s*$/.test(e[i]);)g.push(e[i++]);i++,t.push({type:"code",lang:m,title:v,run:k,preview:A,code:g.join(`
`)});continue}const c=r.match(/^(#{1,4})\s+(.*)$/);if(c){const m=c[2].trim();t.push({type:"heading",level:c[1].length,text:m,id:Sf(m)}),i++;continue}if(/^(-{3,}|\*{3,})\s*$/.test(r)){t.push({type:"hr"}),i++;continue}const l=r.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/);if(l){t.push({type:"image",alt:l[1],src:l[2],caption:l[3]||l[1]}),i++;continue}if(/^>\s?/.test(r)){const m=[];for(;i<e.length&&/^>\s?/.test(e[i]);)m.push(e[i++].replace(/^>\s?/,""));const y=m[0].match(/^\[!(\w+)\]\s*(.*)$/);if(y&&jc[y[1].toUpperCase()]){const v=[y[2],...m.slice(1)].filter(k=>k!==void 0);t.push({type:"callout",variant:jc[y[1].toUpperCase()],blocks:Ka(v.join(`
`))})}else t.push({type:"quote",blocks:Ka(m.join(`
`))});continue}if(/^\|.*\|\s*$/.test(r)&&i+1<e.length&&/^\|[\s:|-]+\|\s*$/.test(e[i+1])){const m=k=>k.trim().replace(/^\||\|$/g,"").split(new RegExp("(?<!\\\\)\\|")).map(A=>A.trim().replace(/\\\|/g,"|")),y=m(r);i+=2;const v=[];for(;i<e.length&&/^\|.*\|\s*$/.test(e[i]);)v.push(m(e[i++]));t.push({type:"table",head:y,rows:v});continue}const u=r.match(/^\s*[-*]\s+(.*)$/),f=r.match(/^\s*\d+[.)]\s+(.*)$/);if(u||f){const m=!!f,y=[],v=m?/^\s*\d+[.)]\s+(.*)$/:/^\s*[-*]\s+(.*)$/;for(;i<e.length;){const k=e[i].match(v);if(k)y.push(k[1]),i++;else if(!a(e[i])&&/^\s{2,}\S/.test(e[i])&&y.length)y[y.length-1]+=" "+e[i].trim(),i++;else break}t.push({type:m?"ol":"ul",items:y});continue}const p=[];for(;i<e.length&&!a(e[i])&&!/^(```|#{1,4}\s|>\s?|\s*[-*]\s+|\s*\d+[.)]\s+|\|.*\|\s*$|(-{3,})\s*$)/.test(e[i]);)p.push(e[i++].trim());p.length?t.push({type:"p",text:p.join(" ")}):i++}return t}function Px(n){const e=[],t=/(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*\s][^*]*\*)|(\[[^\]]+\]\([^)\s]+\))/g;let i=0,a;for(;a=t.exec(n);){a.index>i&&e.push({t:"text",v:n.slice(i,a.index)});const r=a[0];if(a[1])e.push({t:"code",v:r.slice(1,-1)});else if(a[2])e.push({t:"strong",v:r.slice(2,-2)});else if(a[3])e.push({t:"em",v:r.slice(1,-1)});else if(a[4]){const s=r.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);e.push({t:"link",v:s[1],href:s[2]})}i=a.index+r.length}return i<n.length&&e.push({t:"text",v:n.slice(i)}),e}function yd(n){const e=n.replace(/```[\s\S]*?```/g," ").split(/\s+/).filter(Boolean).length;return Math.max(1,Math.round(e/200))}function vd(n){return n.filter(e=>e.type==="heading"&&e.level>=2&&e.level<=3)}const Nf=Object.assign({"./blog/doc-thong-bao-loi-khong-con-so.en.md":kf,"./blog/doc-thong-bao-loi-khong-con-so.vi.md":wf,"./blog/dua-website-len-github-pages.vi.md":_f,"./blog/nen-hoc-ngon-ngu-lap-trinh-nao-truoc.en.md":Cf,"./blog/nen-hoc-ngon-ngu-lap-trinh-nao-truoc.vi.md":Tf}),et={};for(const[n,e]of Object.entries(Nf)){const t=n.match(/\/([^/]+)\.(vi|en)\.md$/);if(!t)continue;const{data:i,body:a}=fd(e);et[t[1]]=et[t[1]]||{},et[t[1]][t[2]]={data:i,body:a}}let il={},ui={};function jf(n,e,t,i,a={}){const r=Ka(i||"");return{slug:n,locale:e,title:t.title||n,description:t.description||"",date:String(t.date||""),tags:Array.isArray(t.tags)?t.tags:t.tags?String(t.tags).split(",").map(s=>s.trim()).filter(Boolean):[],cover:a.cover||t.cover||"sky",image:a.image||t.image||"",featured:a.featured??(t.featured==="true"||t.featured===!0),readMinutes:yd(i||""),blocks:r,headings:vd(r)}}function Pf(n){var a,r,s,c;const e=il[n];if(e)return{slug:n,source:"cms",...e};const t=et[n];if(!t)return null;const i=l=>l?{title:l.data.title||"",description:l.data.description||"",date:String(l.data.date||""),tags:l.data.tags||[],body:l.body}:null;return{slug:n,source:"file",hidden:!1,draft:!1,featured:((a=t.vi)==null?void 0:a.data.featured)==="true"||((r=t.vi)==null?void 0:r.data.featured)===!0,cover:((s=t.vi)==null?void 0:s.data.cover)||"sky",image:((c=t.vi)==null?void 0:c.data.image)||"",vi:i(t.vi),en:i(t.en)}}function Ef(){return Array.from(new Set([...Object.keys(et),...Object.keys(il)]))}function xd(){var n,e,t,i;ui={};for(const a of Ef()){const r=Pf(a);if(!(!r||r.hidden||r.draft||r.deleted)&&!(r.source==="file"&&(((n=et[a].vi)==null?void 0:n.data.draft)==="true"||((e=et[a].vi)==null?void 0:e.data.draft)===!0))){ui[a]={};for(const s of["vi","en"])((t=r[s])!=null&&t.title||(i=r[s])!=null&&i.body)&&(ui[a][s]=jf(a,s,r[s],r[s].body,{cover:r.cover,image:r.image,featured:r.featured}))}}}xd();function Lf(n){il=n||{},xd()}function bd(n,e){const t=n[e]||n.vi||n.en;return t?{...t,fallback:t.locale!==e}:null}function Mf(n){return Object.values(ui).map(e=>bd(e,n)).filter(Boolean).sort((e,t)=>t.featured-e.featured||t.date.localeCompare(e.date))}function Ex(n,e){const t=ui[n];return t?bd(t,e):null}const Df=`---
title: Meet C++ & your first program
summary: What C++ is used for, the structure of a program and printing with cout.
concept: intro
minutes: 6
---

## Why learn C++?

C++ is **very fast**. It powers game engines, system software and is the go-to language for **programming contests**. It's a little stricter than Python, but it teaches you exactly how computers work.

## Your first program

\`\`\`cpp title="main.cpp"
#include <iostream>
using namespace std;

int main() {
    cout << "Hi, I'm Chí Code!" << endl;
    cout << 2 + 3 << endl;
    return 0;
}
\`\`\`

Output:

\`\`\`text
Hi, I'm Chí Code!
5
\`\`\`

## Line by line

| Line | Meaning |
| --- | --- |
| \`#include <iostream>\` | "borrow" the input/output library for \`cout\`, \`cin\` |
| \`using namespace std;\` | write \`cout\` instead of \`std::cout\` |
| \`int main() { ... }\` | the **main function** — the program starts here |
| \`cout << ...\` | print to the screen (\`<<\` shows data flowing out) |
| \`endl\` | new line |
| \`return 0;\` | report that the program finished successfully |

> [!WARN]
> Every C++ statement ends with a **semicolon** \`;\`. Forgetting it is the most common beginner error.

## Compile and run

C++ must be **compiled** (translated to machine code) before it runs:

\`\`\`bash
g++ main.cpp -o main
./main
\`\`\`

> [!TIP]
> Beginners can use **Code::Blocks** or **Dev-C++** (compiler included, press F9 to run), or an online site such as onlinegdb.com.

## Comments

\`\`\`cpp
// One-line comment
/* Multi-line
   comment */
\`\`\`
`,Af=`---
title: Làm quen C++ & chương trình đầu tiên
summary: C++ dùng để làm gì, cấu trúc một chương trình và cách in ra màn hình bằng cout.
concept: intro
minutes: 6
---

## Vì sao học C++?

C++ là ngôn ngữ **chạy rất nhanh**, được dùng cho game engine, phần mềm hệ thống và đặc biệt là **thi Tin học** (học sinh giỏi, Olympic). C++ chặt chẽ hơn Python một chút, nhưng học xong bạn hiểu rất rõ máy tính làm việc thế nào.

## Chương trình đầu tiên

\`\`\`cpp title="main.cpp"
#include <iostream>
using namespace std;

int main() {
    cout << "Xin chào, mình là Chí Code!" << endl;
    cout << 2 + 3 << endl;
    return 0;
}
\`\`\`

Kết quả:

\`\`\`text
Xin chào, mình là Chí Code!
5
\`\`\`

## Giải thích từng dòng

| Dòng | Ý nghĩa |
| --- | --- |
| \`#include <iostream>\` | "mượn" thư viện nhập/xuất để dùng \`cout\`, \`cin\` |
| \`using namespace std;\` | viết \`cout\` thay vì \`std::cout\` cho gọn |
| \`int main() { ... }\` | **hàm chính** — chương trình bắt đầu chạy từ đây |
| \`cout << ...\` | in ra màn hình (mũi tên \`<<\` chỉ hướng dữ liệu chảy ra) |
| \`endl\` | xuống dòng |
| \`return 0;\` | báo chương trình kết thúc thành công |

> [!WARN]
> Mỗi câu lệnh C++ phải kết thúc bằng dấu **chấm phẩy** \`;\`. Quên dấu này là lỗi phổ biến nhất của người mới.

## Biên dịch và chạy

C++ cần **biên dịch** (dịch code sang ngôn ngữ máy) trước khi chạy:

\`\`\`bash
g++ main.cpp -o main
./main
\`\`\`

> [!TIP]
> Người mới nên dùng **Code::Blocks** hoặc **Dev-C++** (có sẵn trình biên dịch, bấm F9 là chạy), hoặc trang online như onlinegdb.com.

## Chú thích

\`\`\`cpp
// Chú thích một dòng
/* Chú thích
   nhiều dòng */
\`\`\`
`,Of='---\ntitle: Variables, data types & input with cin\nsummary: Declare typed variables, read keyboard input and do calculations.\nconcept: variables\nminutes: 7\n---\n\n## Declaring variables: type + name\n\nUnlike Python, C++ makes you write the **data type** before the name. Each box holds one kind of thing:\n\n```cpp\nint age = 13;             // whole number\ndouble score = 9.5;       // decimal number\nchar grade = \'A\';         // one character (single quotes)\nbool isStudying = true;   // true / false\nstring name = "Minh";     // text (needs #include <string>)\n```\n\n| Type | Stores | Example |\n| --- | --- | --- |\n| `int` | whole number | `42` |\n| `long long` | very large whole number | `9000000000` |\n| `double` | decimal number | `3.14` |\n| `char` | 1 character | `\'A\'` |\n| `bool` | true/false | `true` |\n| `string` | text | `"Chí Code"` |\n\n> [!TIP]\n> Contest problems often use huge numbers. Above about 2 billion, use `long long` instead of `int` to avoid **overflow**.\n\n## Reading input with cin\n\n`cin >>` reads from the keyboard into a variable (the arrows show data flowing **into** it):\n\n```cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cout << "Enter two numbers: ";\n    cin >> a >> b;\n    cout << "Sum = " << a + b << endl;\n    return 0;\n}\n```\n\n## Operators\n\n| Operation | Example | Result |\n| --- | --- | --- |\n| `+ - *` | `3 + 2 * 4` | `11` |\n| `/` with two ints | `7 / 2` | `3` (decimal dropped!) |\n| `/` with a decimal | `7.0 / 2` | `3.5` |\n| `%` | `7 % 2` | `1` |\n\n> [!WARN]\n> `7 / 2` gives `3` because both are `int`. To get `3.5`, make at least one a decimal: `7.0 / 2` or `(double)a / b`.\n\n## Constants\n\n```cpp\nconst double PI = 3.14159;\n// PI = 3; // ❌ error: constants can\'t change\n```\n',If='---\ntitle: Biến, kiểu dữ liệu & nhập với cin\nsummary: Khai báo biến có kiểu rõ ràng, nhập dữ liệu từ bàn phím và tính toán.\nconcept: variables\nminutes: 7\n---\n\n## Khai báo biến: kiểu + tên\n\nKhác Python, C++ bắt bạn ghi **kiểu dữ liệu** trước tên biến. Hộp nào đựng đồ nấy:\n\n```cpp\nint tuoi = 13;            // số nguyên\ndouble diem = 9.5;        // số thực\nchar xepLoai = \'A\';       // một ký tự (nháy đơn)\nbool dangHoc = true;      // đúng / sai\nstring ten = "Minh";      // chuỗi (cần #include <string>)\n```\n\n| Kiểu | Lưu gì | Ví dụ |\n| --- | --- | --- |\n| `int` | số nguyên | `42` |\n| `long long` | số nguyên rất lớn | `9000000000` |\n| `double` | số thực | `3.14` |\n| `char` | 1 ký tự | `\'A\'` |\n| `bool` | đúng/sai | `true` |\n| `string` | chuỗi chữ | `"Chí Code"` |\n\n> [!TIP]\n> Bài thi Tin học hay có số rất lớn. Gặp số vượt 2 tỷ thì dùng `long long` thay cho `int` để không bị **tràn số**.\n\n## Nhập dữ liệu với cin\n\n`cin >>` đọc từ bàn phím vào biến (mũi tên chỉ dữ liệu chảy **vào** biến):\n\n```cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cout << "Nhập hai số: ";\n    cin >> a >> b;\n    cout << "Tổng = " << a + b << endl;\n    return 0;\n}\n```\n\n## Phép toán\n\n| Phép | Ví dụ | Kết quả |\n| --- | --- | --- |\n| `+ - *` | `3 + 2 * 4` | `11` |\n| `/` với 2 số nguyên | `7 / 2` | `3` (bỏ phần lẻ!) |\n| `/` có số thực | `7.0 / 2` | `3.5` |\n| `%` | `7 % 2` | `1` |\n\n> [!WARN]\n> `7 / 2` ra `3` vì cả hai là `int`. Muốn ra `3.5`, ít nhất một số phải là số thực: `7.0 / 2` hoặc `(double)a / b`.\n\n## Hằng số\n\n```cpp\nconst double PI = 3.14159;\n// PI = 3; // ❌ lỗi: không được đổi hằng số\n```\n',Bf=`---
title: if / else & switch
summary: Branch your program with if, else if, else and switch.
concept: conditions
minutes: 6
---

## if / else if / else

The condition goes in round brackets \`( )\`, the block in curly braces \`{ }\`:

\`\`\`cpp
double score;
cin >> score;

if (score >= 8) {
    cout << "Excellent";
} else if (score >= 6.5) {
    cout << "Good";
} else if (score >= 5) {
    cout << "Pass";
} else {
    cout << "Keep trying";
}
\`\`\`

## Comparison and logic operators

| Symbol | Meaning |
| --- | --- |
| \`==\`, \`!=\` | equal, not equal |
| \`>\`, \`<\`, \`>=\`, \`<=\` | greater / less |
| \`&&\` | and |
| \`\\|\\|\` | or |
| \`!\` | not |

\`\`\`cpp
int year;
cin >> year;
if ((year % 4 == 0 && year % 100 != 0) || year % 400 == 0) {
    cout << year << " is a leap year";
}
\`\`\`

> [!WARN]
> Don't confuse \`=\` (assign) with \`==\` (compare). \`if (x = 5)\` compiles, is always true and even changes x!

## switch: choose by exact value

When you compare one variable against many exact values, \`switch\` is tidier than a chain of ifs:

\`\`\`cpp
int day;
cin >> day;
switch (day) {
    case 1: cout << "Monday"; break;
    case 2: cout << "Tuesday"; break;
    case 7: cout << "Sunday"; break;
    default: cout << "Another day";
}
\`\`\`

> [!NOTE]
> Without \`break\`, C++ "falls through" into the next \`case\`. Always end each \`case\` with \`break\`.
`,Hf=`---
title: Câu điều kiện if / else & switch
summary: Rẽ nhánh chương trình với if, else if, else và switch.
concept: conditions
minutes: 6
---

## if / else if / else

Điều kiện đặt trong ngoặc tròn \`( )\`, khối lệnh đặt trong ngoặc nhọn \`{ }\`:

\`\`\`cpp
double diem;
cin >> diem;

if (diem >= 8) {
    cout << "Giỏi";
} else if (diem >= 6.5) {
    cout << "Khá";
} else if (diem >= 5) {
    cout << "Trung bình";
} else {
    cout << "Cố gắng thêm nhé";
}
\`\`\`

## Toán tử so sánh và logic

| Ký hiệu | Nghĩa |
| --- | --- |
| \`==\`, \`!=\` | bằng, khác |
| \`>\`, \`<\`, \`>=\`, \`<=\` | so sánh lớn nhỏ |
| \`&&\` | và |
| \`\\|\\|\` | hoặc |
| \`!\` | phủ định (không phải) |

\`\`\`cpp
int nam;
cin >> nam;
if ((nam % 4 == 0 && nam % 100 != 0) || nam % 400 == 0) {
    cout << nam << " là năm nhuận";
}
\`\`\`

> [!WARN]
> Đừng nhầm \`=\` (gán) với \`==\` (so sánh). Viết \`if (x = 5)\` không báo lỗi nhưng luôn đúng và còn đổi giá trị của x!

## switch: chọn theo từng giá trị

Khi so sánh một biến với nhiều giá trị cụ thể, \`switch\` gọn hơn chuỗi if:

\`\`\`cpp
int thu;
cin >> thu;
switch (thu) {
    case 2: cout << "Thứ Hai"; break;
    case 3: cout << "Thứ Ba"; break;
    case 8: cout << "Chủ nhật"; break;
    default: cout << "Ngày khác";
}
\`\`\`

> [!NOTE]
> Quên \`break\` thì C++ sẽ chạy "lọt" xuống các \`case\` bên dưới. Luôn kết thúc mỗi \`case\` bằng \`break\`.
`,Rf=`---
title: for, while loops & arrays
summary: Repeat with for and while, and store many values in arrays and vectors.
concept: loops
minutes: 7
---

## The for loop

\`\`\`cpp
for (int i = 1; i <= 5; i++) {
    cout << "Round " << i << endl;
}
\`\`\`

Three parts: **initialise** \`int i = 1\` → **condition** \`i <= 5\` → **step** \`i++\`.

## Sum from 1 to n

\`\`\`cpp
int n;
cin >> n;
long long total = 0;
for (int i = 1; i <= n; i++) {
    total += i;
}
cout << total;
\`\`\`

## while and do-while

\`\`\`cpp
int n = 1234, digits = 0;
while (n > 0) {
    n /= 10;
    digits++;
}
cout << digits; // 4
\`\`\`

\`do { ... } while (condition);\` runs **at least once** before checking — handy for menus that ask the user.

## Arrays and vectors

An array stores many values of the same type, indexed from **0**:

\`\`\`cpp
int scores[5] = {7, 9, 6, 8, 10};
cout << scores[0]; // 7
\`\`\`

A \`vector\` is a "stretchy array" you can grow and shrink — contest programmers use it all the time:

\`\`\`cpp
#include <vector>

vector<int> list = {4, 8, 15};
list.push_back(16);            // add to the end
for (int x : list) {           // visit each item
    cout << x << " ";
}
cout << "\\nThere are " << list.size() << " items";
\`\`\`

> [!WARN]
> Reading \`scores[5]\` when the array has 5 items (indexes 0→4) goes **out of bounds**. C++ won't warn you clearly — you get garbage values or a crash.

## break and continue

- \`break\`: leave the loop.
- \`continue\`: skip the rest of this round.
`,zf=`---
title: Vòng lặp for, while & mảng
summary: Lặp với for và while, lưu nhiều giá trị trong mảng và vector.
concept: loops
minutes: 7
---

## Vòng lặp for

\`\`\`cpp
for (int i = 1; i <= 5; i++) {
    cout << "Lần " << i << endl;
}
\`\`\`

Ba phần: **khởi tạo** \`int i = 1\` → **điều kiện** \`i <= 5\` → **bước nhảy** \`i++\`.

## Tính tổng 1 đến n

\`\`\`cpp
int n;
cin >> n;
long long tong = 0;
for (int i = 1; i <= n; i++) {
    tong += i;
}
cout << tong;
\`\`\`

## while và do-while

\`\`\`cpp
int n = 1234, demChuSo = 0;
while (n > 0) {
    n /= 10;
    demChuSo++;
}
cout << demChuSo; // 4
\`\`\`

\`do { ... } while (dieuKien);\` chạy **ít nhất một lần** rồi mới kiểm tra điều kiện — hợp với menu hỏi người dùng.

## Mảng và vector

Mảng lưu nhiều giá trị cùng kiểu, đánh số từ **0**:

\`\`\`cpp
int diem[5] = {7, 9, 6, 8, 10};
cout << diem[0]; // 7
\`\`\`

\`vector\` là "mảng co giãn", thêm bớt phần tử thoải mái — dân thi Tin dùng rất nhiều:

\`\`\`cpp
#include <vector>

vector<int> ds = {4, 8, 15};
ds.push_back(16);              // thêm vào cuối
for (int x : ds) {             // duyệt từng phần tử
    cout << x << " ";
}
cout << "\\nCó " << ds.size() << " phần tử";
\`\`\`

> [!WARN]
> Truy cập \`diem[5]\` khi mảng chỉ có 5 phần tử (chỉ số 0→4) là **vượt mảng**. C++ không báo lỗi rõ ràng mà cho kết quả rác hoặc làm chương trình dừng đột ngột.

## break và continue

- \`break\`: thoát vòng lặp.
- \`continue\`: bỏ qua phần còn lại của lượt hiện tại.
`,Vf=`---
title: Functions in C++
summary: Write functions with return types, pass parameters and understand pass-by-reference with &.
concept: functions
minutes: 7
---

## Anatomy of a function

\`\`\`cpp
returnType functionName(type param1, type param2) {
    // body
    return result;
}
\`\`\`

\`\`\`cpp
#include <iostream>
using namespace std;

int add(int a, int b) {
    return a + b;
}

bool isEven(int n) {
    return n % 2 == 0;
}

int main() {
    cout << add(2, 3) << endl;     // 5
    cout << isEven(7) << endl;     // 0 (false)
    return 0;
}
\`\`\`

> [!NOTE]
> A function must be written (or declared) **above** where it's called, usually above \`main()\`.

## Functions with no result: void

\`\`\`cpp
void greet(string name) {
    cout << "Hi " << name << "!" << endl;
}
\`\`\`

## Pass by value vs. by reference

By default C++ **copies** the value into the function, so changes inside don't affect the original. Add \`&\` to work on the original variable:

\`\`\`cpp
void addOne(int &x) {
    x++;
}

int main() {
    int score = 9;
    addOne(score);
    cout << score; // 10
}
\`\`\`

> [!TIP]
> The built-in \`swap(a, b)\` uses exactly this reference trick to swap two variables.

## Example: prime check

\`\`\`cpp
bool isPrime(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}
\`\`\`

Checking up to the square root of \`n\` (\`i * i <= n\`) is enough — a classic contest optimisation.
`,Ff=`---
title: Hàm trong C++
summary: Viết hàm có kiểu trả về, truyền tham số và hiểu truyền tham chiếu với dấu &.
concept: functions
minutes: 7
---

## Cấu trúc một hàm

\`\`\`cpp
kieuTraVe tenHam(kieu thamSo1, kieu thamSo2) {
    // thân hàm
    return ketQua;
}
\`\`\`

\`\`\`cpp
#include <iostream>
using namespace std;

int tong(int a, int b) {
    return a + b;
}

bool laSoChan(int n) {
    return n % 2 == 0;
}

int main() {
    cout << tong(2, 3) << endl;      // 5
    cout << laSoChan(7) << endl;     // 0 (false)
    return 0;
}
\`\`\`

> [!NOTE]
> Hàm phải được viết (hoặc khai báo) **phía trên** chỗ gọi nó, thường là trên \`main()\`.

## Hàm không trả về: void

\`\`\`cpp
void chao(string ten) {
    cout << "Chào " << ten << "!" << endl;
}
\`\`\`

## Truyền giá trị và truyền tham chiếu

Mặc định C++ **sao chép** giá trị vào hàm, sửa bên trong không ảnh hưởng bên ngoài. Thêm dấu \`&\` để hàm làm việc trực tiếp trên biến gốc:

\`\`\`cpp
void tangMot(int &x) {
    x++;
}

int main() {
    int diem = 9;
    tangMot(diem);
    cout << diem; // 10
}
\`\`\`

> [!TIP]
> Hàm \`swap(a, b)\` có sẵn trong C++ dùng chính kỹ thuật tham chiếu này để đổi chỗ hai biến.

## Ví dụ: kiểm tra số nguyên tố

\`\`\`cpp
bool laNguyenTo(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}
\`\`\`

Chỉ cần thử đến căn bậc hai của \`n\` (\`i * i <= n\`) là đủ — mẹo tối ưu kinh điển trong các đề thi.
`,qf=`---
title: Thuật toán là gì?
summary: Thuật toán là các bước rõ ràng để giải một bài toán; cấu trúc dữ liệu là cách sắp xếp dữ liệu để dùng cho tiện.
concept: intro
minutes: 6
---

## Thuật toán = công thức nấu ăn

Một **thuật toán** là danh sách **các bước rõ ràng, có thứ tự** để giải quyết một việc. Công thức nấu mì cũng là thuật toán:

1. Đun sôi 400ml nước.
2. Cho mì và gói gia vị vào.
3. Đợi 3 phút.
4. Tắt bếp, đổ ra bát.

Một thuật toán tốt phải:

- **Rõ ràng**: ai làm theo cũng ra cùng kết quả.
- **Có điểm dừng**: không chạy mãi mãi.
- **Đúng**: giải được bài toán.

## Ví dụ: tìm số lớn nhất

Bằng lời: *Nhớ số đầu tiên là "lớn nhất". Xem lần lượt từng số; nếu số nào lớn hơn thì nhớ số đó. Hết danh sách thì số đang nhớ là đáp án.*

\`\`\`python run
diem = [7, 9, 4, 10, 8]

lon_nhat = diem[0]
for d in diem:
    if d > lon_nhat:
        lon_nhat = d

print("Điểm cao nhất:", lon_nhat)
\`\`\`

## Cấu trúc dữ liệu = cách xếp đồ

Tưởng tượng tủ quần áo: xếp **lộn xộn** thì tìm một chiếc áo rất lâu; **chia ngăn** gọn gàng thì lấy ngay.

**Cấu trúc dữ liệu** là cách **sắp xếp dữ liệu** trong máy tính sao cho thêm, tìm, xoá được nhanh.

| Cấu trúc | Giống như | Bài |
| --- | --- | --- |
| Danh sách (mảng) | hàng ghế đánh số | Bài 3 |
| Ngăn xếp (stack) | chồng đĩa | Bài 4 |
| Hàng đợi (queue) | xếp hàng mua vé | Bài 4 |
| Bảng băm (dict) | danh bạ điện thoại | Bài 8 |

> [!NOTE]
> Các đề thi **Tin học trẻ** và học sinh giỏi Tin đều xoay quanh thuật toán và cấu trúc dữ liệu. Bắt đầu từ những bài này là chuẩn bị rất tốt!
`,Wf=`---
title: Thuật toán nhanh hay chậm?
summary: So sánh thuật toán bằng cách đếm số bước khi dữ liệu lớn dần — làm quen ý tưởng độ phức tạp O(n).
concept: complexity
minutes: 7
---

## Hai cách tính tổng 1 + 2 + ... + n

**Cách 1** — cộng lần lượt từng số:

\`\`\`python run
n = 100
tong = 0
so_buoc = 0
for i in range(1, n + 1):
    tong += i
    so_buoc += 1
print("Tổng:", tong, "| Số bước:", so_buoc)
\`\`\`

**Cách 2** — công thức của nhà toán học Gauss khi ông còn là học sinh tiểu học:

\`\`\`python run
n = 100
tong = n * (n + 1) // 2
print("Tổng:", tong, "| Số bước: 1")
\`\`\`

Với \`n = 1 000 000\`, cách 1 cần **một triệu** bước, cách 2 vẫn chỉ **một** bước!

## Đếm bước theo kích thước dữ liệu

Ta không đo bằng giây (vì máy nhanh máy chậm), mà xem **số bước tăng thế nào khi dữ liệu tăng**. Người ta ghi bằng ký hiệu **O(...)** (đọc là "Ô lớn").

| Ký hiệu | Tên gọi | Dữ liệu ×10 thì số bước | Ví dụ |
| --- | --- | --- | --- |
| O(1) | hằng số | không đổi | công thức Gauss, lấy \`ds[0]\` |
| O(log n) | logarit | chỉ tăng thêm vài bước | tìm kiếm nhị phân |
| O(n) | tuyến tính | ×10 | duyệt danh sách một lượt |
| O(n²) | bình phương | ×100 | hai vòng lặp lồng nhau |

## Cảm nhận bằng số liệu

\`\`\`python run
import math

for n in [10, 100, 1000, 10000]:
    print(f"n={n:>6} | O(log n)≈{round(math.log2(n)):>3} | O(n)={n:>6} | O(n²)={n*n:>10}")
\`\`\`

> [!TIP]
> Quy tắc nhanh: **một vòng lặp** qua dữ liệu thường là O(n), **hai vòng lặp lồng nhau** thường là O(n²). Khi thi, n lớn (100 000) mà dùng O(n²) là dễ bị "quá thời gian".
`,Gf=`---
title: Danh sách (mảng) — hàng ghế đánh số
summary: Truy cập theo chỉ số rất nhanh, nhưng chèn/xoá ở giữa phải dịch chuyển nhiều phần tử.
concept: list
minutes: 6
---

## Hàng ghế trong rạp

**Mảng** giống hàng ghế đánh số 0, 1, 2... Muốn ngồi ghế số 5? Đi thẳng tới — **không cần đếm từ đầu**. Vì vậy lấy phần tử theo chỉ số là **O(1)**.

\`\`\`python run
hang_ghe = ["An", "Bình", "Chi", "Dũng", "Em"]
print(hang_ghe[3])        # lấy ngay, không cần duyệt
\`\`\`

## Nhưng chen vào giữa thì mệt

Muốn chen bạn "Hoa" vào ghế số 1: mọi người từ ghế 1 trở đi phải **dịch sang phải một ghế**.

\`\`\`python run
hang_ghe = ["An", "Bình", "Chi", "Dũng", "Em"]
hang_ghe.insert(1, "Hoa")   # 4 người phải dịch chỗ
print(hang_ghe)

hang_ghe.pop(0)             # bạn đầu tiên ra về → mọi người dịch trái
print(hang_ghe)
\`\`\`

| Thao tác | Tốc độ | Vì sao |
| --- | --- | --- |
| Lấy \`ds[i]\` | O(1) — rất nhanh | đi thẳng tới ghế |
| Thêm cuối \`append\` | O(1) | ghế cuối còn trống |
| Chèn/xoá ở đầu, giữa | O(n) — chậm | phải dịch nhiều người |
| Tìm "Chi" ngồi đâu | O(n) | phải nhìn từng ghế |

## Mảng hai chiều — bàn cờ

\`\`\`python run
ban_co = [
    ["X", "O", "X"],
    [" ", "X", "O"],
    ["O", " ", "X"],
]

for hang in ban_co:
    print(" | ".join(hang))

print("Ô giữa:", ban_co[1][1])
\`\`\`

\`ban_co[hàng][cột]\` — dùng cho bản đồ game, ảnh (lưới điểm ảnh), bảng điểm...

> [!TIP]
> Chọn cấu trúc theo việc làm nhiều nhất: cần **lấy theo vị trí** thì mảng rất hợp; cần **chèn/xoá ở đầu liên tục** thì xem bài sau (hàng đợi).
`,$f=`---
title: Ngăn xếp và hàng đợi
summary: Stack vào sau ra trước như chồng đĩa; Queue vào trước ra trước như xếp hàng mua vé.
concept: stack-queue
minutes: 7
---

## Ngăn xếp (Stack) — chồng đĩa

Rửa xong đĩa nào thì **đặt lên trên cùng**. Lấy đĩa cũng lấy **cái trên cùng**. Đĩa vào **sau** lại ra **trước** — gọi là **LIFO** (*Last In, First Out*).

\`\`\`python run
chong_dia = []

chong_dia.append("đĩa 1")   # đặt lên (push)
chong_dia.append("đĩa 2")
chong_dia.append("đĩa 3")
print("Chồng đĩa:", chong_dia)

print("Lấy ra:", chong_dia.pop())   # lấy trên cùng (pop)
print("Lấy ra:", chong_dia.pop())
print("Còn lại:", chong_dia)
\`\`\`

Stack có ở khắp nơi: nút **Undo (Ctrl+Z)**, nút **Back** của trình duyệt.

## Ứng dụng: nút Hoàn tác

\`\`\`python run
van_ban = ""
lich_su = []

for chu in ["Xin", " chào", " các", " bạn"]:
    lich_su.append(van_ban)     # lưu trạng thái cũ
    van_ban += chu
print("Đang gõ:", van_ban)

van_ban = lich_su.pop()         # Ctrl+Z
print("Sau Undo:", van_ban)
van_ban = lich_su.pop()         # Ctrl+Z lần nữa
print("Sau Undo:", van_ban)
\`\`\`

## Hàng đợi (Queue) — xếp hàng mua vé

Ai đến **trước** được phục vụ **trước** — **FIFO** (*First In, First Out*).

\`\`\`python run
from collections import deque

hang = deque()
hang.append("An")      # vào cuối hàng
hang.append("Bình")
hang.append("Chi")

print("Phục vụ:", hang.popleft())   # người đầu hàng
print("Phục vụ:", hang.popleft())
print("Còn chờ:", list(hang))
\`\`\`

> [!NOTE]
> Dùng \`deque\` thay cho list vì \`list.pop(0)\` phải dịch cả hàng (O(n)), còn \`deque.popleft()\` chỉ O(1).

| | Stack 🥞 | Queue 🎟️ |
| --- | --- | --- |
| Quy tắc | Vào sau, ra trước | Vào trước, ra trước |
| Thêm | \`append()\` | \`append()\` |
| Lấy | \`pop()\` | \`popleft()\` |
| Ví dụ | Undo, nút Back | máy in, hàng chờ game online |
`,Kf=`---
title: Tìm kiếm tuyến tính và nhị phân
summary: Tìm lần lượt từng phần tử, hoặc chia đôi liên tục trên danh sách đã sắp xếp để tìm cực nhanh.
concept: search
minutes: 8
---

## Trò chơi đoán số

Mình nghĩ một số từ **1 đến 100**. Mỗi lần bạn đoán, mình nói "lớn hơn" hoặc "nhỏ hơn". Cần đoán **tối đa bao nhiêu lần**?

- Đoán 1, 2, 3, 4... → tệ nhất **100 lần**.
- Đoán **50** trước, rồi chia đôi phần còn lại → tối đa chỉ **7 lần**!

Đó chính là hai thuật toán tìm kiếm.

## Tìm kiếm tuyến tính — xem từng cái

\`\`\`python run
def tim_tuyen_tinh(ds, x):
    for i in range(len(ds)):
        if ds[i] == x:
            return i
    return -1          # không thấy

ds = [12, 7, 3, 25, 8, 19]
print(tim_tuyen_tinh(ds, 25))
print(tim_tuyen_tinh(ds, 100))
\`\`\`

Đơn giản, dùng được với **mọi danh sách**, nhưng chậm: **O(n)**.

## Tìm kiếm nhị phân — chia đôi liên tục

Chỉ dùng được khi danh sách **đã sắp xếp**. Nhìn phần tử ở **giữa**:

- Bằng \`x\` → tìm thấy!
- Lớn hơn \`x\` → bỏ nửa **phải**.
- Nhỏ hơn \`x\` → bỏ nửa **trái**.

\`\`\`python run
def tim_nhi_phan(ds, x):
    trai, phai = 0, len(ds) - 1
    lan = 0
    while trai <= phai:
        lan += 1
        giua = (trai + phai) // 2
        print(f"  Lần {lan}: xét vị trí {giua} (giá trị {ds[giua]})")
        if ds[giua] == x:
            return giua
        if ds[giua] < x:
            trai = giua + 1
        else:
            phai = giua - 1
    return -1

so = list(range(1, 101))        # 1, 2, ..., 100 (đã sắp xếp)
print("Vị trí:", tim_nhi_phan(so, 73))
\`\`\`

Mỗi lần bỏ đi **một nửa** → **O(log n)**. Danh sách 1 tỷ phần tử cũng chỉ cần khoảng **30 lần**!

| | Tuyến tính | Nhị phân |
| --- | --- | --- |
| Cần sắp xếp trước? | Không | **Có** |
| 100 phần tử | tối đa 100 lần | tối đa 7 lần |
| 1 000 000 phần tử | tối đa 1 000 000 lần | tối đa 20 lần |

> [!NOTE]
> Bạn đã dùng tìm kiếm nhị phân ngoài đời: tra **từ điển giấy** — mở giữa, xem chữ cái, rồi lật về trước hoặc sau.
`,Uf=`---
title: Sắp xếp — nổi bọt và chọn
summary: Hai thuật toán sắp xếp dễ hiểu nhất, đếm số bước và so sánh với hàm sort có sẵn.
concept: sort
minutes: 8
---

## Vì sao cần sắp xếp?

Bảng xếp hạng game, danh sách điểm thi, sản phẩm "giá thấp đến cao"... và bài trước: muốn tìm kiếm nhị phân thì **phải sắp xếp trước**.

## Sắp xếp nổi bọt (Bubble Sort)

Đi từ đầu đến cuối, **so sánh hai bạn đứng cạnh nhau**, ai cao hơn thì đổi chỗ ra sau. Sau mỗi lượt, số lớn nhất "**nổi**" lên cuối — như bong bóng nổi lên mặt nước.

\`\`\`python run
def noi_bot(ds):
    ds = ds[:]                       # làm trên bản sao
    n = len(ds)
    for luot in range(n - 1):
        for i in range(n - 1 - luot):
            if ds[i] > ds[i + 1]:
                ds[i], ds[i + 1] = ds[i + 1], ds[i]   # đổi chỗ
        print(f"Sau lượt {luot + 1}: {ds}")
    return ds

noi_bot([5, 1, 4, 2, 8])
\`\`\`

## Sắp xếp chọn (Selection Sort)

Mỗi lượt **chọn bạn thấp nhất** trong nhóm chưa xếp, đưa lên đầu.

\`\`\`python run
def sap_xep_chon(ds):
    ds = ds[:]
    n = len(ds)
    for i in range(n):
        vi_tri_min = i
        for j in range(i + 1, n):
            if ds[j] < ds[vi_tri_min]:
                vi_tri_min = j
        ds[i], ds[vi_tri_min] = ds[vi_tri_min], ds[i]
    return ds

print(sap_xep_chon([29, 10, 14, 37, 13]))
\`\`\`

Cả hai đều có **hai vòng lặp lồng nhau** → **O(n²)**: dễ hiểu nhưng chậm với dữ liệu lớn.

## Dùng hàm có sẵn

Python có \`sorted()\` dùng thuật toán thông minh hơn nhiều (**O(n log n)**):

\`\`\`python run
diem = [7.5, 9, 6, 10, 8]
print(sorted(diem))                  # tăng dần
print(sorted(diem, reverse=True))    # giảm dần

hoc_sinh = [("An", 8), ("Bình", 9.5), ("Chi", 7)]
print(sorted(hoc_sinh, key=lambda hs: hs[1], reverse=True))   # xếp theo điểm
\`\`\`

> [!TIP]
> Khi làm dự án, cứ dùng \`sorted()\`. Còn học nổi bọt, chọn là để **hiểu cách máy tính suy nghĩ** — và chúng rất hay xuất hiện trong đề thi Tin học!
`,Qf=`---
title: Đệ quy — hàm tự gọi chính nó
summary: Chia bài toán thành phiên bản nhỏ hơn của chính nó, luôn có điểm dừng — qua giai thừa, đếm ngược và Fibonacci.
concept: recursion
minutes: 7
---

## Búp bê Nga

Mở một con búp bê Matryoshka, bên trong có con **nhỏ hơn**, mở tiếp lại có con nhỏ hơn nữa... cho đến **con nhỏ nhất** không mở được.

**Đệ quy** cũng vậy: một hàm **tự gọi chính nó** với bài toán **nhỏ hơn**, cho đến khi gặp trường hợp **đơn giản nhất** thì dừng.

## Đếm ngược

\`\`\`python run
def dem_nguoc(n):
    if n == 0:                 # điểm dừng
        print("🚀 Phóng!")
        return
    print(n)
    dem_nguoc(n - 1)           # tự gọi với bài toán nhỏ hơn

dem_nguoc(5)
\`\`\`

Mọi hàm đệ quy đều có **2 phần**:

1. **Điểm dừng** (trường hợp cơ sở): đủ nhỏ để trả lời ngay.
2. **Bước đệ quy**: gọi lại chính mình với dữ liệu nhỏ hơn.

> [!WARN]
> Quên điểm dừng → hàm gọi mãi không thôi → chương trình báo lỗi **RecursionError**. Giống búp bê không bao giờ hết!

## Giai thừa

\`5! = 5 × 4 × 3 × 2 × 1\`. Để ý: \`5! = 5 × 4!\` — bài toán lớn chứa bài toán nhỏ hơn!

\`\`\`python run
def giai_thua(n):
    if n <= 1:
        return 1
    return n * giai_thua(n - 1)

for i in range(1, 7):
    print(f"{i}! = {giai_thua(i)}")
\`\`\`

## Dãy Fibonacci

Mỗi số bằng tổng hai số trước: 1, 1, 2, 3, 5, 8, 13...

\`\`\`python run
def fib(n):
    if n <= 2:
        return 1
    return fib(n - 1) + fib(n - 2)

print([fib(i) for i in range(1, 13)])
\`\`\`

> [!NOTE]
> Cách viết trên đẹp nhưng **tính lặp lại rất nhiều lần** — thử \`fib(35)\` sẽ thấy chậm. Lên cấp cao hơn bạn sẽ học cách "nhớ kết quả" (quy hoạch động) để chạy nhanh như chớp.
`,Xf=`---
title: Bảng băm (dict) — tra cứu tức thì
summary: Dict lưu theo cặp khóa – giá trị, tìm theo khóa gần như ngay lập tức; ứng dụng đếm tần suất và danh bạ.
concept: dict
minutes: 7
---

## Danh bạ điện thoại

Tìm số của "Mẹ" trong danh bạ, bạn **không** lướt từng người từ chữ A. Bạn gõ tên → số hiện ra ngay. **Bảng băm** (trong Python là \`dict\`) hoạt động như vậy: tra theo **khóa** gần như **tức thì — O(1)**.

\`\`\`python run
danh_ba = {
    "Mẹ": "0901 234 567",
    "Bố": "0912 345 678",
    "Cô giáo": "0987 654 321",
}

print(danh_ba["Mẹ"])
danh_ba["Bạn thân"] = "0933 111 222"    # thêm
print("Bố" in danh_ba)                   # có khóa này không?
\`\`\`

## Vì sao nhanh?

Máy tính dùng một **hàm băm** biến khóa (ví dụ chữ "Mẹ") thành **số thứ tự ngăn kéo**. Lần sau tra "Mẹ", tính lại ra đúng ngăn đó và mở luôn — không cần lục từng ngăn.

\`\`\`python run
for ten in ["Mẹ", "Bố", "Cô giáo"]:
    print(ten, "→ ngăn số", hash(ten) % 8)
\`\`\`

## So sánh tốc độ với list

\`\`\`python run
import time

n = 200_000
ds = list(range(n))
bang = set(ds)            # set cũng là bảng băm

t = time.time()
for _ in range(200):
    (n - 1) in ds         # list: phải xem từng phần tử
print("list:", round(time.time() - t, 4), "giây")

t = time.time()
for _ in range(200):
    (n - 1) in bang       # bảng băm: tra thẳng
print("set :", round(time.time() - t, 4), "giây")
\`\`\`

## Ứng dụng kinh điển: đếm tần suất

Đếm mỗi chữ xuất hiện bao nhiêu lần trong câu:

\`\`\`python run
cau = "con mèo con chó con gà"
dem = {}
for tu in cau.split():
    dem[tu] = dem.get(tu, 0) + 1

print(dem)
\`\`\`

> [!TIP]
> Gặp bài "đếm bao nhiêu lần", "có trùng không", "tìm cặp có tổng bằng X" — hãy nghĩ ngay đến **dict/set**. Thường biến lời giải O(n²) thành O(n)!

## Tổng kết cả khóa

| Cấu trúc | Mạnh nhất ở | Yếu ở |
| --- | --- | --- |
| Mảng (list) | lấy theo vị trí | chèn/xoá đầu, tìm giá trị |
| Stack | hoàn tác, quay lại | chỉ lấy được phần tử trên cùng |
| Queue | phục vụ theo thứ tự | không lấy ngẫu nhiên được |
| Dict/Set | tra cứu theo khóa | không có thứ tự vị trí |
`,Jf=`---
title: Làm quen với GameMaker
summary: GameMaker là gì, bốn thứ tạo nên một game — Sprite, Object, Room, Event — và cài đặt miễn phí.
concept: intro
minutes: 6
---

## GameMaker là gì?

**GameMaker** là phần mềm làm game 2D rất nổi tiếng. Nhiều game thật trên Steam và Nintendo Switch như *Undertale*, *Hotline Miami* được làm bằng GameMaker. Bạn có thể dùng **miễn phí** cho mục đích học và làm game không bán.

GameMaker có hai cách lập trình:

- **GML Visual**: kéo thả khối (giống Scratch, hợp khi mới bắt đầu).
- **GML Code**: gõ code — ngôn ngữ **GML** khá giống JavaScript.

Trong các bài này, mình dùng **GML Code** vì ngắn gọn và dễ chép.

## Bốn "nguyên liệu" của mọi game

| Thành phần | Giống như | Ví dụ |
| --- | --- | --- |
| **Sprite** | bức ảnh / bộ ảnh hoạt hình | hình nhân vật, đồng xu |
| **Object** | "diễn viên" biết hành động | \`obj_player\`, \`obj_coin\` |
| **Room** | màn chơi, nơi đặt các object | \`rm_level1\` |
| **Event** | "khi nào thì làm gì" | khi tạo ra, mỗi khung hình, khi va chạm |

> [!NOTE]
> **Sprite** chỉ là hình ảnh, không biết làm gì. **Object** mới là thứ có code. Một object thường *mặc* một sprite.

## Mỗi thứ đặt trên Room là một "instance"

Bạn tạo **một** object \`obj_coin\`, rồi kéo **20** đồng xu vào room. 20 đồng xu đó là 20 **instance** (bản sao) của cùng một object — chung code nhưng mỗi cái có vị trí riêng.

## Quy tắc đặt tên

Đặt tiền tố để không nhầm: \`spr_\` cho sprite, \`obj_\` cho object, \`rm_\` cho room, \`snd_\` cho âm thanh.

\`\`\`gml
// Ví dụ tên chuẩn
spr_player
obj_player
rm_level1
snd_jump
\`\`\`
`,Yf=`---
title: Sự kiện Create, Step và Draw
summary: Ba sự kiện quan trọng nhất: chạy một lần khi tạo, chạy mỗi khung hình và vẽ lên màn hình.
concept: events
minutes: 7
---

## Game chạy theo từng khung hình

Game giống phim hoạt hình: mỗi giây vẽ lại màn hình khoảng **60 lần** (60 khung hình — FPS). Mỗi lần vẽ lại, GameMaker chạy code trong các **sự kiện** của từng object.

| Sự kiện | Chạy khi nào | Thường dùng để |
| --- | --- | --- |
| **Create** | **một lần** khi instance được tạo | đặt giá trị ban đầu: máu, tốc độ |
| **Step** | **mỗi khung hình** (60 lần/giây) | di chuyển, kiểm tra phím, va chạm |
| **Draw** | mỗi khung hình, lúc vẽ | vẽ chữ, thanh máu, hình |

## Ví dụ: đồng xu xoay tròn

**Create** của \`obj_coin\`:

\`\`\`gml
// Chạy một lần
toc_do_xoay = 3;
\`\`\`

**Step** của \`obj_coin\`:

\`\`\`gml
// Chạy 60 lần mỗi giây
image_angle += toc_do_xoay;
\`\`\`

\`image_angle\` là **góc xoay** của hình. Mỗi khung hình cộng thêm 3 độ → đồng xu quay liên tục.

## Biến có sẵn của mọi object

| Biến | Ý nghĩa |
| --- | --- |
| \`x\`, \`y\` | vị trí (y tăng là đi **xuống**!) |
| \`image_angle\` | góc xoay |
| \`image_xscale\` | lật hoặc phóng to theo chiều ngang (\`-1\` là lật) |
| \`speed\`, \`direction\` | tốc độ và hướng tự di chuyển |
| \`visible\` | có hiển thị hay không |

> [!WARN]
> Khác với toán học, trong GameMaker **y tăng là đi xuống dưới**. Góc trên cùng bên trái của room là (0, 0).

## Vẽ chữ trong Draw

\`\`\`gml
draw_self();                       // vẽ sprite của chính mình
draw_text(x, y - 40, "Xin chào!"); // vẽ chữ phía trên đầu
\`\`\`

> [!TIP]
> Khi đã viết sự kiện **Draw**, nhớ gọi \`draw_self();\` — nếu không, nhân vật sẽ biến mất vì bạn đã "giành" quyền vẽ.
`,Zf=`---
title: Điều khiển nhân vật bằng bàn phím
summary: Dùng keyboard_check để di chuyển 4 hướng, lật hình theo hướng đi và giới hạn trong màn hình.
concept: conditions
minutes: 7
---

## Kiểm tra phím

| Hàm | Đúng khi |
| --- | --- |
| \`keyboard_check(vk_right)\` | **đang giữ** phím → |
| \`keyboard_check_pressed(vk_space)\` | **vừa bấm** Space (chỉ 1 khung hình) |
| \`keyboard_check(ord("A"))\` | đang giữ phím chữ A |

## Di chuyển 4 hướng

**Create** của \`obj_player\`:

\`\`\`gml
toc_do = 4;
\`\`\`

**Step** của \`obj_player\`:

\`\`\`gml
if (keyboard_check(vk_right)) x += toc_do;
if (keyboard_check(vk_left))  x -= toc_do;
if (keyboard_check(vk_down))  y += toc_do;
if (keyboard_check(vk_up))    y -= toc_do;
\`\`\`

## Gọn hơn và lật hình theo hướng đi

\`\`\`gml
// Phải = 1, trái = -1, không bấm = 0
var ngang = keyboard_check(vk_right) - keyboard_check(vk_left);
var doc   = keyboard_check(vk_down)  - keyboard_check(vk_up);

x += ngang * toc_do;
y += doc * toc_do;

// Quay mặt theo hướng đi
if (ngang != 0) image_xscale = ngang;
\`\`\`

\`keyboard_check\` trả về \`1\` (đang bấm) hoặc \`0\`. Lấy *phải trừ trái* là ra hướng đi!

> [!NOTE]
> \`var\` tạo **biến tạm**, chỉ sống trong lần chạy Step này. Biến không có \`var\` (như \`toc_do\`) là của object, sống mãi.

## Không cho chạy ra khỏi màn hình

\`\`\`gml
x = clamp(x, 0, room_width);
y = clamp(y, 0, room_height);
\`\`\`

\`clamp(giá_trị, nhỏ_nhất, lớn_nhất)\` "kẹp" giá trị nằm trong khoảng cho phép.

## Thử thách

Giữ **Shift** để chạy nhanh gấp đôi (gợi ý: \`keyboard_check(vk_shift)\`).
`,ny=`---
title: Va chạm — chạm tường, nhặt đồ
summary: Dùng place_meeting để chặn tường và sự kiện Collision để nhặt đồng xu, chạm kẻ địch.
concept: collision
minutes: 8
---

## Hai cách kiểm tra va chạm

1. **Sự kiện Collision**: GameMaker tự gọi khi hai object chạm nhau — hợp với nhặt đồ, trúng đạn.
2. **Hàm \`place_meeting\`**: tự hỏi "*nếu mình đi tới chỗ kia thì có chạm không?*" — hợp với chặn tường.

## Nhặt đồng xu

Trong \`obj_player\`, thêm sự kiện **Collision → obj_coin**:

\`\`\`gml
// other = đồng xu vừa chạm vào
instance_destroy(other);
global.diem += 1;
audio_play_sound(snd_coin, 1, false);
\`\`\`

\`other\` là **đối tượng còn lại** trong vụ va chạm.

## Chặn tường

Tạo \`obj_wall\` (bức tường). Trong **Step** của \`obj_player\`:

\`\`\`gml
var ngang = keyboard_check(vk_right) - keyboard_check(vk_left);
var doc   = keyboard_check(vk_down)  - keyboard_check(vk_up);

// Chỉ di chuyển nếu chỗ sắp tới KHÔNG có tường
if (!place_meeting(x + ngang * toc_do, y, obj_wall)) x += ngang * toc_do;
if (!place_meeting(x, y + doc * toc_do, obj_wall))  y += doc * toc_do;
\`\`\`

> [!TIP]
> Kiểm tra **ngang** và **dọc** riêng nhau giúp nhân vật "trượt" dọc theo tường thay vì đứng khựng lại.

## Chạm kẻ địch

Sự kiện **Collision → obj_enemy** của \`obj_player\`:

\`\`\`gml
global.mang -= 1;
x = xstart;   // quay về vị trí ban đầu
y = ystart;

if (global.mang <= 0) {
    room_restart();
}
\`\`\`

| Hàm | Tác dụng |
| --- | --- |
| \`instance_destroy()\` | xoá chính mình |
| \`instance_destroy(other)\` | xoá object còn lại |
| \`place_meeting(x, y, obj)\` | ở vị trí (x, y) có chạm obj không |
| \`room_restart()\` | chơi lại màn |
`,ey=`---
title: Biến toàn cục, điểm số và giao diện
summary: Dùng biến global để lưu điểm và mạng, vẽ chữ HUD lên màn hình bằng sự kiện Draw GUI.
concept: variables
minutes: 7
---

## Ba loại biến trong GameMaker

| Loại | Viết | Sống ở đâu |
| --- | --- | --- |
| Biến tạm | \`var a = 1;\` | chỉ trong đoạn code đang chạy |
| Biến của object | \`mau = 100;\` | trong từng instance (mỗi quái có máu riêng) |
| Biến toàn cục | \`global.diem = 0;\` | dùng chung cho cả game |

Điểm số, mạng sống dùng chung cho cả game nên đặt là **global**.

## Object quản lý game

Tạo \`obj_game\` (không cần sprite), đặt **một** cái vào room.

**Create**:

\`\`\`gml
global.diem = 0;
global.mang = 3;
\`\`\`

**Draw GUI** (vẽ cố định trên màn hình, không trôi theo camera):

\`\`\`gml
draw_set_color(c_white);
draw_text(16, 16, "Điểm: " + string(global.diem));
draw_text(16, 40, "Mạng: " + string(global.mang));
\`\`\`

> [!WARN]
> Phải dùng \`string()\` để đổi số thành chữ trước khi ghép bằng dấu \`+\`. Viết \`"Điểm: " + global.diem\` sẽ báo lỗi.

## Vẽ mạng bằng hình trái tim

\`\`\`gml
for (var i = 0; i < global.mang; i++) {
    draw_sprite(spr_heart, 0, 16 + i * 36, 70);
}
\`\`\`

Mỗi vòng lặp vẽ một trái tim, cách nhau 36 pixel.

## Thắng khi đủ điểm

**Step** của \`obj_game\`:

\`\`\`gml
if (global.diem >= 10) {
    room_goto_next();   // sang màn tiếp theo
}
\`\`\`
`,ty=`---
title: Tạo và xoá instance — bắn đạn, sinh quái
summary: Dùng instance_create_layer để bắn đạn, alarm để sinh kẻ địch theo thời gian và xoá khi ra khỏi màn hình.
concept: functions
minutes: 8
---

## Bắn đạn

Tạo \`obj_bullet\` với sprite viên đạn.

**Create** của \`obj_bullet\`:

\`\`\`gml
speed = 10;   // tự bay với tốc độ 10
\`\`\`

**Step** của \`obj_player\` — bấm Space để bắn:

\`\`\`gml
if (keyboard_check_pressed(vk_space)) {
    var dan = instance_create_layer(x, y, "Instances", obj_bullet);
    dan.direction = 90;   // 90 độ = bay lên trên
    audio_play_sound(snd_shoot, 1, false);
}
\`\`\`

\`instance_create_layer(x, y, lớp, object)\` tạo một instance mới và **trả về** nó để ta chỉnh tiếp.

| Góc \`direction\` | Hướng |
| --- | --- |
| 0 | phải |
| 90 | lên |
| 180 | trái |
| 270 | xuống |

## Xoá đạn khi bay ra ngoài

Sự kiện **Other → Outside Room** của \`obj_bullet\`:

\`\`\`gml
instance_destroy();
\`\`\`

> [!WARN]
> Không xoá thì đạn bay mãi ngoài màn hình, hàng nghìn viên tích tụ làm game **chậm dần**.

## Sinh kẻ địch mỗi giây bằng Alarm

**Alarm** là đồng hồ hẹn giờ, tính bằng **khung hình** (60 khung = 1 giây).

**Create** của \`obj_game\`:

\`\`\`gml
alarm[0] = 60;
\`\`\`

**Alarm 0** của \`obj_game\`:

\`\`\`gml
var vi_tri_x = irandom_range(32, room_width - 32);
instance_create_layer(vi_tri_x, -32, "Instances", obj_enemy);
alarm[0] = 60;   // hẹn giờ lại → lặp mãi
\`\`\`

## Đạn trúng kẻ địch

Sự kiện **Collision → obj_enemy** của \`obj_bullet\`:

\`\`\`gml
instance_destroy(other);   // xoá kẻ địch
instance_destroy();        // xoá viên đạn
global.diem += 1;
\`\`\`
`,iy=`---
title: Dự án — Game bắn phi thuyền
summary: Ghép toàn bộ kiến thức thành game bắn súng không gian có điểm, mạng, kẻ địch và màn Game Over.
concept: project
minutes: 12
---

## Kế hoạch

| Object | Nhiệm vụ |
| --- | --- |
| \`obj_ship\` | di chuyển trái/phải, bắn đạn |
| \`obj_bullet\` | bay lên, trúng địch thì cộng điểm |
| \`obj_enemy\` | rơi xuống, chạm tàu thì mất mạng |
| \`obj_game\` | lưu điểm, sinh địch, vẽ HUD, xử lý thua |

## obj_game

**Create**

\`\`\`gml
global.diem = 0;
global.mang = 3;
alarm[0] = 60;
\`\`\`

**Alarm 0**

\`\`\`gml
instance_create_layer(irandom_range(32, room_width - 32), -32, "Instances", obj_enemy);
// Càng nhiều điểm, địch ra càng nhanh (nhanh nhất mỗi 20 khung hình)
alarm[0] = max(20, 60 - global.diem * 2);
\`\`\`

**Draw GUI**

\`\`\`gml
draw_text(16, 16, "Điểm: " + string(global.diem));
draw_text(16, 40, "Mạng: " + string(global.mang));

if (global.mang <= 0) {
    draw_set_halign(fa_center);
    draw_text(display_get_gui_width() / 2, 200, "GAME OVER - bấm R để chơi lại");
    draw_set_halign(fa_left);
}
\`\`\`

**Step**

\`\`\`gml
if (global.mang <= 0 && keyboard_check_pressed(ord("R"))) {
    room_restart();
}
\`\`\`

## obj_ship

**Step**

\`\`\`gml
if (global.mang <= 0) exit;   // thua rồi thì không điều khiển nữa

var ngang = keyboard_check(vk_right) - keyboard_check(vk_left);
x = clamp(x + ngang * 6, 16, room_width - 16);

if (keyboard_check_pressed(vk_space)) {
    var dan = instance_create_layer(x, y - 20, "Instances", obj_bullet);
    dan.direction = 90;
    dan.speed = 12;
}
\`\`\`

**Collision → obj_enemy**

\`\`\`gml
instance_destroy(other);
global.mang -= 1;
\`\`\`

## obj_enemy

**Create**

\`\`\`gml
direction = 270;            // rơi xuống
speed = random_range(2, 4);
\`\`\`

**Outside Room**

\`\`\`gml
instance_destroy();
\`\`\`

## obj_bullet

**Collision → obj_enemy**

\`\`\`gml
instance_destroy(other);
instance_destroy();
global.diem += 1;
\`\`\`

**Outside Room**

\`\`\`gml
instance_destroy();
\`\`\`

> [!TIP]
> Nhấn **F5** để chạy thử. Game lỗi? Mở cửa sổ **Output** phía dưới — GameMaker ghi rõ lỗi ở object nào, sự kiện nào, dòng nào.

## Nâng cấp

- Thêm **vụ nổ**: tạo \`obj_explosion\` tại chỗ địch bị bắn, tự xoá khi hết hoạt ảnh (sự kiện *Animation End*).
- Thêm **vật phẩm hồi mạng** rơi ngẫu nhiên.
- Lưu **điểm cao nhất** bằng \`ini_write_real\`.
`,ay=`---
title: The structure of an HTML page
summary: What HTML is, how tags work and the standard skeleton of every web page.
concept: intro
minutes: 6
---

## HTML is the skeleton

**HTML** (HyperText Markup Language) isn't a programming language but a **markup** language: you use **tags** to tell the browser "this is a heading", "this is a paragraph", "this is an image".

\`\`\`html preview
<h1>Hello!</h1>
<p>This is my very first web page.</p>
\`\`\`

Press **Edit** to change the text — the result below updates instantly.

## Opening and closing tags

\`\`\`html
<p>Content sits between the opening and closing tag</p>
\`\`\`

- \`<p>\` is the **opening tag**, \`</p>\` is the **closing tag** (with \`/\`).
- Some tags don't need closing, such as \`<img>\`, \`<br>\` and \`<input>\`.

## The standard skeleton

Every \`.html\` file should have this skeleton:

\`\`\`html title="index.html"
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>My page</title>
  </head>
  <body>
    <h1>Hello!</h1>
  </body>
</html>
\`\`\`

| Part | Role |
| --- | --- |
| \`<!DOCTYPE html>\` | says this is HTML5 |
| \`<head>\` | backstage info: tab title, encoding, CSS |
| \`<meta charset="UTF-8">\` | shows every character correctly |
| \`<body>\` | everything the visitor sees |

> [!TIP]
> In VS Code, type \`!\` and press **Tab** to generate this skeleton automatically.

## Attributes

Tags can carry **attributes** with extra information, written inside the opening tag:

\`\`\`html preview
<a href="https://www.youtube.com/@ongbanchicode">Chí Code's YouTube channel</a>
\`\`\`

\`href\` tells the link where to go.
`,ry=`---
title: Cấu trúc một trang HTML
summary: HTML là gì, thẻ hoạt động thế nào và bộ khung chuẩn của mọi trang web.
concept: intro
minutes: 6
---

## HTML là bộ khung

**HTML** (HyperText Markup Language) không phải ngôn ngữ lập trình mà là ngôn ngữ **đánh dấu**: bạn dùng các **thẻ** để nói với trình duyệt "đây là tiêu đề", "đây là đoạn văn", "đây là ảnh".

\`\`\`html preview
<h1>Xin chào!</h1>
<p>Đây là trang web đầu tiên của mình.</p>
\`\`\`

Bấm **Sửa code** để đổi chữ, kết quả bên dưới cập nhật ngay.

## Thẻ mở, thẻ đóng

\`\`\`html
<p>Nội dung nằm giữa thẻ mở và thẻ đóng</p>
\`\`\`

- \`<p>\` là **thẻ mở**, \`</p>\` là **thẻ đóng** (có dấu \`/\`).
- Một số thẻ không cần đóng như \`<img>\`, \`<br>\`, \`<input>\`.

## Bộ khung chuẩn

Mọi file \`.html\` đều nên có bộ khung này:

\`\`\`html title="index.html"
<!DOCTYPE html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Trang của mình</title>
  </head>
  <body>
    <h1>Xin chào!</h1>
  </body>
</html>
\`\`\`

| Phần | Vai trò |
| --- | --- |
| \`<!DOCTYPE html>\` | báo đây là HTML5 |
| \`<head>\` | thông tin "hậu trường": tên tab, mã hóa chữ, CSS |
| \`<meta charset="UTF-8">\` | hiện đúng tiếng Việt có dấu |
| \`<body>\` | mọi thứ người xem nhìn thấy |

> [!TIP]
> Trong VS Code, gõ \`!\` rồi nhấn **Tab** là tự sinh bộ khung trên. Tiết kiệm cả phút gõ tay!

## Thuộc tính

Thẻ có thể mang thêm **thuộc tính** để bổ sung thông tin, viết trong thẻ mở:

\`\`\`html preview
<a href="https://www.youtube.com/@ongbanchicode">Kênh YouTube của Chí Code</a>
\`\`\`

\`href\` là thuộc tính cho biết liên kết dẫn đi đâu.
`,oy=`---
title: The most useful HTML tags
summary: Headings, paragraphs, lists, links, images and buttons — enough to build most web pages.
concept: tags
minutes: 7
---

## Headings and paragraphs

There are 6 heading levels, from \`<h1>\` (largest) to \`<h6>\` (smallest):

\`\`\`html preview
<h1>Main heading</h1>
<h2>Sub-heading</h2>
<p>A normal paragraph with <strong>bold</strong> and <em>italic</em> text.</p>
\`\`\`

> [!TIP]
> Use only **one** \`<h1>\` per page. Google uses it to understand what your page is about.

## Lists

\`\`\`html preview
<p>To-do today:</p>
<ul>
  <li>Learn HTML</li>
  <li>Solve 1 coding exercise</li>
</ul>

<p>How to make noodles:</p>
<ol>
  <li>Boil water</li>
  <li>Add the noodles</li>
  <li>Wait 3 minutes</li>
</ol>
\`\`\`

- \`<ul>\`: bullet list (unordered).
- \`<ol>\`: numbered list (ordered).
- \`<li>\`: each item.

## Links and images

\`\`\`html preview
<a href="https://www.python.org" target="_blank">Python home page</a>
<br />
<img src="https://placehold.co/240x120/0ea5e9/ffffff?text=Chi+Code" alt="Example image" />
\`\`\`

- \`target="_blank"\` opens the link in a new tab.
- \`alt\` describes the image; it shows when the image fails and lets screen-reader users hear it.

## Buttons and inputs

\`\`\`html preview
<input type="text" placeholder="Enter your name" />
<button>Send</button>
\`\`\`

## Grouping: div and span

- \`<div>\`: a block "box" that takes a full row, used for layout.
- \`<span>\`: a small inline box for styling a few words.

> [!NOTE]
> HTML5 has **semantic** tags like \`<header>\`, \`<nav>\`, \`<main>\` and \`<footer>\`. They behave like \`<div>\` but have meaningful names — good for SEO and for anyone reading your code.
`,sy=`---
title: Các thẻ HTML hay dùng nhất
summary: Tiêu đề, đoạn văn, danh sách, liên kết, hình ảnh và nút bấm — đủ để dựng hầu hết trang web.
concept: tags
minutes: 7
---

## Tiêu đề và đoạn văn

Có 6 cấp tiêu đề từ \`<h1>\` (to nhất) đến \`<h6>\` (nhỏ nhất):

\`\`\`html preview
<h1>Tiêu đề chính</h1>
<h2>Tiêu đề phụ</h2>
<p>Một đoạn văn bình thường với chữ <strong>in đậm</strong> và <em>in nghiêng</em>.</p>
\`\`\`

> [!TIP]
> Mỗi trang chỉ nên có **một** \`<h1>\`. Google dựa vào nó để hiểu trang của bạn nói về gì.

## Danh sách

\`\`\`html preview
<p>Việc cần làm hôm nay:</p>
<ul>
  <li>Học HTML</li>
  <li>Luyện 1 bài code</li>
</ul>

<p>Các bước pha mì:</p>
<ol>
  <li>Đun nước</li>
  <li>Thả mì vào</li>
  <li>Đợi 3 phút</li>
</ol>
\`\`\`

- \`<ul>\`: danh sách dấu chấm (không thứ tự).
- \`<ol>\`: danh sách đánh số (có thứ tự).
- \`<li>\`: từng mục bên trong.

## Liên kết và hình ảnh

\`\`\`html preview
<a href="https://www.python.org" target="_blank">Trang chủ Python</a>
<br />
<img src="https://placehold.co/240x120/0ea5e9/ffffff?text=Chi+Code" alt="Ảnh minh họa" />
\`\`\`

- \`target="_blank"\` mở liên kết ở tab mới.
- \`alt\` là mô tả ảnh, hiện ra khi ảnh lỗi và giúp người khiếm thị nghe được nội dung.

## Nút bấm và ô nhập

\`\`\`html preview
<input type="text" placeholder="Nhập tên của bạn" />
<button>Gửi</button>
\`\`\`

## Thẻ nhóm: div và span

- \`<div>\`: một "hộp" khối, chiếm trọn một hàng, dùng để chia bố cục.
- \`<span>\`: hộp nhỏ nằm trong dòng chữ, dùng để tô điểm một vài chữ.

> [!NOTE]
> HTML5 có các thẻ **ngữ nghĩa** như \`<header>\`, \`<nav>\`, \`<main>\`, \`<footer>\`. Chúng hoạt động như \`<div>\` nhưng có tên rõ nghĩa, tốt cho SEO và người đọc code.
`,ly=`---
title: CSS basics — colouring your page
summary: How to write CSS, pick elements with selectors and change colours, sizes and fonts.
concept: css
minutes: 7
---

## CSS is the outfit

If HTML is the skeleton, **CSS** (Cascading Style Sheets) is the clothes and make-up: colours, font sizes, spacing and layout.

\`\`\`html preview
<style>
  h1 {
    color: #0ea5e9;
    font-family: sans-serif;
  }
  p {
    color: #475569;
    font-size: 18px;
  }
</style>

<h1>Ông Bạn Chí Code</h1>
<p>I just code, the rest is up to you!</p>
\`\`\`

## Anatomy of a CSS rule

\`\`\`css
selector {
  property: value;
}
\`\`\`

- **selector**: which elements to style.
- **property**: what to change (colour, size…).
- **value**: what to change it to. Each line ends with \`;\`.

## Three common selectors

| Selector | Write | Selects |
| --- | --- | --- |
| Tag | \`p\` | every \`<p>\` |
| Class | \`.highlight\` | every element with \`class="highlight"\` |
| ID | \`#logo\` | the one element with \`id="logo"\` |

\`\`\`html preview
<style>
  .highlight {
    background: #fef3c7;
    padding: 4px 8px;
    border-radius: 6px;
  }
</style>

<p>Today we learn <span class="highlight">CSS selectors</span>!</p>
<p>A class can be reused <span class="highlight">many times</span>.</p>
\`\`\`

> [!TIP]
> Prefer **classes**. An ID can only be used once per page, so it's hard to reuse.

## Common properties

| Property | Example |
| --- | --- |
| \`color\` | \`color: red;\` |
| \`background\` | \`background: #0ea5e9;\` |
| \`font-size\` | \`font-size: 20px;\` |
| \`font-weight\` | \`font-weight: bold;\` |
| \`text-align\` | \`text-align: center;\` |
| \`border-radius\` | \`border-radius: 12px;\` |

## Where does CSS go?

1. Inside a \`<style>\` tag in the \`<head>\` (as above).
2. In a **separate file** \`style.css\`, linked from HTML: \`<link rel="stylesheet" href="style.css">\` — the most common way.
`,cy=`---
title: CSS cơ bản — tô màu cho trang web
summary: Cách viết CSS, chọn phần tử bằng selector và đổi màu, cỡ chữ, phông chữ.
concept: css
minutes: 7
---

## CSS là lớp áo

Nếu HTML là bộ khung thì **CSS** (Cascading Style Sheets) là quần áo và lớp trang điểm: màu sắc, cỡ chữ, khoảng cách, bố cục.

\`\`\`html preview
<style>
  h1 {
    color: #0ea5e9;
    font-family: sans-serif;
  }
  p {
    color: #475569;
    font-size: 18px;
  }
</style>

<h1>Ông Bạn Chí Code</h1>
<p>Ông bạn chỉ code, còn lại bạn tự làm nhé!</p>
\`\`\`

## Cú pháp một quy tắc CSS

\`\`\`css
selector {
  thuoc-tinh: gia-tri;
}
\`\`\`

- **selector**: chọn phần tử nào để tô.
- **thuộc tính**: muốn đổi cái gì (màu, cỡ chữ…).
- **giá trị**: đổi thành gì. Mỗi dòng kết thúc bằng \`;\`.

## Ba loại selector hay dùng

| Selector | Viết | Chọn |
| --- | --- | --- |
| Thẻ | \`p\` | mọi thẻ \`<p>\` |
| Class | \`.noi-bat\` | mọi phần tử có \`class="noi-bat"\` |
| ID | \`#logo\` | phần tử duy nhất có \`id="logo"\` |

\`\`\`html preview
<style>
  .noi-bat {
    background: #fef3c7;
    padding: 4px 8px;
    border-radius: 6px;
  }
</style>

<p>Hôm nay học <span class="noi-bat">CSS selector</span> nhé!</p>
<p>Class dùng lại được <span class="noi-bat">nhiều lần</span>.</p>
\`\`\`

> [!TIP]
> Ưu tiên dùng **class**. ID chỉ dùng một lần mỗi trang nên khó tái sử dụng.

## Thuộc tính hay gặp

| Thuộc tính | Ví dụ |
| --- | --- |
| \`color\` | \`color: red;\` |
| \`background\` | \`background: #0ea5e9;\` |
| \`font-size\` | \`font-size: 20px;\` |
| \`font-weight\` | \`font-weight: bold;\` |
| \`text-align\` | \`text-align: center;\` |
| \`border-radius\` | \`border-radius: 12px;\` |

## Viết CSS ở đâu?

1. Trong thẻ \`<style>\` ở phần \`<head>\` (như ví dụ trên).
2. **File riêng** \`style.css\`, rồi nối vào HTML: \`<link rel="stylesheet" href="style.css">\` — cách được dùng nhiều nhất.
`,hy=`---
title: The Box Model — everything is a box
summary: Understand content, padding, border and margin so spacing stops being guesswork.
concept: boxmodel
minutes: 6
---

## Every element is a box

The browser treats every element as a box with 4 layers, from the inside out:

1. **content** — the text or image.
2. **padding** — inner space between the content and the border.
3. **border** — the outline.
4. **margin** — outer space that pushes other boxes away.

> [!TIP]
> Think of a framed picture: the picture is the **content**, the white mat around it is the **padding**, the wooden frame is the **border**, and the wall space between frames is the **margin**.

\`\`\`html preview
<style>
  .box {
    background: #e0f2fe;
    padding: 20px;
    border: 4px solid #0ea5e9;
    margin: 16px;
    font-family: sans-serif;
  }
</style>

<div class="box">Padding 20px, border 4px, margin 16px</div>
<div class="box">The second box is pushed down by the margin</div>
\`\`\`

Try changing \`padding\` and \`margin\` to see the difference.

## Shorthand for 4 sides

| Code | Meaning |
| --- | --- |
| \`padding: 10px;\` | all 4 sides 10px |
| \`padding: 10px 20px;\` | top-bottom 10px, left-right 20px |
| \`padding: 5px 10px 15px 20px;\` | top, right, bottom, left (clockwise) |

## box-sizing: border-box

By default \`width: 200px\` only counts the content; add padding and border and the box ends up **wider** than 200px. Layouts break easily!

\`\`\`css
* {
  box-sizing: border-box;
}
\`\`\`

> [!NOTE]
> This makes \`width\` include padding and border. Almost every project puts it at the top of the CSS file.

## Centring a block

\`\`\`css
.container {
  width: 600px;
  margin: 0 auto; /* 0 top-bottom, left-right split automatically */
}
\`\`\`
`,uy=`---
title: Box Model — mọi thứ đều là chiếc hộp
summary: Hiểu content, padding, border, margin để căn khoảng cách không còn "đoán mò".
concept: boxmodel
minutes: 6
---

## Mỗi phần tử là một chiếc hộp

Trình duyệt coi mọi phần tử như một chiếc hộp gồm 4 lớp, từ trong ra ngoài:

1. **content** — nội dung (chữ, ảnh).
2. **padding** — đệm bên trong, giữa nội dung và viền.
3. **border** — đường viền.
4. **margin** — khoảng cách bên ngoài, đẩy các hộp khác ra xa.

> [!TIP]
> Nghĩ tới một bức tranh đóng khung: tranh là **content**, phần giấy trắng quanh tranh là **padding**, khung gỗ là **border**, khoảng tường trống giữa các bức tranh là **margin**.

\`\`\`html preview
<style>
  .hop {
    background: #e0f2fe;
    padding: 20px;
    border: 4px solid #0ea5e9;
    margin: 16px;
    font-family: sans-serif;
  }
</style>

<div class="hop">Padding 20px, viền 4px, margin 16px</div>
<div class="hop">Hộp thứ hai bị margin đẩy xuống</div>
\`\`\`

Thử sửa \`padding\` và \`margin\` để thấy khác biệt.

## Viết tắt 4 cạnh

| Cách viết | Nghĩa |
| --- | --- |
| \`padding: 10px;\` | 4 cạnh đều 10px |
| \`padding: 10px 20px;\` | trên-dưới 10px, trái-phải 20px |
| \`padding: 5px 10px 15px 20px;\` | trên, phải, dưới, trái (theo chiều kim đồng hồ) |

## box-sizing: border-box

Mặc định, \`width: 200px\` chỉ tính phần content, cộng thêm padding và border là hộp **to hơn** 200px. Rất dễ vỡ bố cục!

\`\`\`css
* {
  box-sizing: border-box;
}
\`\`\`

> [!NOTE]
> Dòng trên khiến \`width\` tính luôn cả padding và border. Hầu như mọi dự án đều đặt nó ngay đầu file CSS.

## Căn giữa một khối

\`\`\`css
.khung {
  width: 600px;
  margin: 0 auto; /* trên-dưới 0, trái-phải tự chia đều */
}
\`\`\`
`,dy=`---
title: Flexbox — line things up neatly
summary: Use display flex to arrange items in a row, centre them and space them evenly with a few lines of CSS.
concept: flexbox
minutes: 7
---

## The problem: putting boxes side by side

By default \`<div>\`s stack from top to bottom. To place them side by side, like a menu bar or a row of product cards, use **Flexbox**.

\`\`\`html preview
<style>
  .row {
    display: flex;
    gap: 12px;
    font-family: sans-serif;
  }
  .cell {
    background: #0ea5e9;
    color: white;
    padding: 16px 20px;
    border-radius: 10px;
  }
</style>

<div class="row">
  <div class="cell">One</div>
  <div class="cell">Two</div>
  <div class="cell">Three</div>
</div>
\`\`\`

Just add \`display: flex\` to the **parent**, and the children line up in a row. \`gap\` adds space between them.

## Horizontal alignment: justify-content

| Value | Result |
| --- | --- |
| \`flex-start\` | pushed to the left (default) |
| \`center\` | gathered in the middle |
| \`flex-end\` | pushed to the right |
| \`space-between\` | first and last touch the edges, the rest spread evenly |
| \`space-around\` | equal space around each item |

## Vertical alignment: align-items

\`\`\`html preview
<style>
  .bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #0f172a;
    color: white;
    padding: 12px 20px;
    border-radius: 12px;
    font-family: sans-serif;
  }
  .btn {
    background: #10b981;
    padding: 8px 14px;
    border-radius: 8px;
  }
</style>

<div class="bar">
  <strong>Chí Code</strong>
  <span class="btn">Sign up</span>
</div>
\`\`\`

> [!TIP]
> Centring something perfectly inside a box — the classic web question — takes just 3 lines:
> \`display: flex; justify-content: center; align-items: center;\`

## Changing direction and wrapping

- \`flex-direction: column;\` — stack vertically instead.
- \`flex-wrap: wrap;\` — move to a new row when space runs out (great on phones).
- \`flex: 1;\` on a child — that child grows to fill the remaining space.

> [!NOTE]
> **justify-content** works along the main axis (horizontal in \`row\`), **align-items** along the cross axis (vertical in \`row\`). Switch to \`column\` and the axes swap.
`,gy=`---
title: Flexbox — xếp hàng thẳng tắp
summary: Dùng display flex để xếp ngang, căn giữa và chia đều khoảng cách chỉ với vài dòng CSS.
concept: flexbox
minutes: 7
---

## Vấn đề: xếp các ô nằm ngang

Mặc định các \`<div>\` xếp chồng từ trên xuống. Muốn chúng nằm cạnh nhau như thanh menu hay hàng thẻ sản phẩm, hãy dùng **Flexbox**.

\`\`\`html preview
<style>
  .hang {
    display: flex;
    gap: 12px;
    font-family: sans-serif;
  }
  .o {
    background: #0ea5e9;
    color: white;
    padding: 16px 20px;
    border-radius: 10px;
  }
</style>

<div class="hang">
  <div class="o">Một</div>
  <div class="o">Hai</div>
  <div class="o">Ba</div>
</div>
\`\`\`

Chỉ cần \`display: flex\` trên **hộp cha**, các hộp con tự xếp ngang. \`gap\` tạo khoảng cách giữa chúng.

## Căn theo chiều ngang: justify-content

| Giá trị | Kết quả |
| --- | --- |
| \`flex-start\` | dồn về bên trái (mặc định) |
| \`center\` | dồn vào giữa |
| \`flex-end\` | dồn về bên phải |
| \`space-between\` | hai ô đầu-cuối sát mép, còn lại chia đều |
| \`space-around\` | khoảng trống đều quanh mỗi ô |

## Căn theo chiều dọc: align-items

\`\`\`html preview
<style>
  .thanh {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #0f172a;
    color: white;
    padding: 12px 20px;
    border-radius: 12px;
    font-family: sans-serif;
  }
  .nut {
    background: #10b981;
    padding: 8px 14px;
    border-radius: 8px;
  }
</style>

<div class="thanh">
  <strong>Chí Code</strong>
  <span class="nut">Đăng ký</span>
</div>
\`\`\`

> [!TIP]
> Căn giữa một thứ vào chính giữa hộp — câu hỏi kinh điển của dân web — chỉ cần 3 dòng:
> \`display: flex; justify-content: center; align-items: center;\`

## Đổi hướng và xuống dòng

- \`flex-direction: column;\` — xếp dọc thay vì ngang.
- \`flex-wrap: wrap;\` — hết chỗ thì tự xuống hàng (rất hợp cho giao diện điện thoại).
- \`flex: 1;\` đặt trên hộp con — hộp đó giãn ra chiếm phần trống còn lại.

> [!NOTE]
> **justify-content** đi theo trục chính (ngang khi \`row\`), **align-items** đi theo trục phụ (dọc khi \`row\`). Đổi sang \`column\` thì hai trục đổi chỗ cho nhau.
`,my=`---
title: Màu sắc, chữ và hình nền
summary: Chọn màu bằng mã hex/rgb, đổi phông chữ, cỡ chữ và tạo nền chuyển màu.
concept: colors
minutes: 6
---

## Ba cách viết màu

\`\`\`html preview
<style>
  .a { color: red; }                 /* tên màu */
  .b { color: #0ea5e9; }             /* mã hex */
  .c { color: rgb(16, 185, 129); }   /* đỏ, xanh lá, xanh dương: 0–255 */
</style>
<p class="a">Màu theo tên</p>
<p class="b">Màu theo mã hex</p>
<p class="c">Màu theo rgb</p>
\`\`\`

> [!TIP]
> Không cần nhớ mã màu! Trong VS Code, rê chuột lên mã màu sẽ hiện bảng chọn. Trang **coolors.co** giúp bạn tìm bộ màu đẹp.

## Chữ: phông, cỡ, độ đậm

\`\`\`html preview
<style>
  h1 {
    font-family: Georgia, serif;
    font-size: 32px;
    font-weight: bold;
    text-align: center;
  }
  p {
    font-family: Arial, sans-serif;
    font-size: 16px;
    line-height: 1.6;
    letter-spacing: 1px;
  }
</style>
<h1>Tiêu đề sang trọng</h1>
<p>Đoạn văn dễ đọc nhờ khoảng cách dòng 1.6 và giãn chữ một chút.</p>
\`\`\`

| Thuộc tính | Ý nghĩa |
| --- | --- |
| \`font-family\` | phông chữ |
| \`font-size\` | cỡ chữ |
| \`font-weight\` | độ đậm (\`normal\`, \`bold\`, 100–900) |
| \`text-align\` | căn trái / giữa / phải |
| \`line-height\` | khoảng cách giữa các dòng |

## Hình nền và nền chuyển màu

\`\`\`html preview
<style>
  .the {
    padding: 24px;
    border-radius: 16px;
    color: white;
    background: linear-gradient(135deg, #0ea5e9, #6366f1);
  }
</style>
<div class="the">
  <h3>Thẻ thành viên</h3>
  <p>Nền chuyển màu chỉ với một dòng CSS.</p>
</div>
\`\`\`

Muốn dùng ảnh làm nền: \`background-image: url("anh.jpg"); background-size: cover;\`.
`,py=`---
title: Form — ô nhập, nút bấm, lựa chọn
summary: Tạo biểu mẫu đăng ký với input, label, select, checkbox và nút gửi.
concept: forms
minutes: 7
---

## Form dùng để làm gì?

Mọi chỗ bạn **gõ thông tin** trên web — đăng nhập, tìm kiếm, bình luận — đều là **form**.

\`\`\`html preview
<form>
  <label for="ten">Họ tên</label><br>
  <input id="ten" type="text" placeholder="Nguyễn Văn A"><br><br>

  <label for="email">Email</label><br>
  <input id="email" type="email" placeholder="ban@gmail.com"><br><br>

  <label for="mk">Mật khẩu</label><br>
  <input id="mk" type="password"><br><br>

  <button type="submit">Đăng ký</button>
</form>
\`\`\`

- \`label\` + \`for\` giúp bấm vào chữ là con trỏ nhảy vào ô.
- \`type\` quyết định ô nhập trông và hoạt động thế nào.

## Các loại ô nhập

\`\`\`html preview
<p>Tuổi: <input type="number" min="6" max="18" value="12"></p>
<p>Ngày sinh: <input type="date"></p>
<p>Màu yêu thích: <input type="color" value="#0ea5e9"></p>
<p>Âm lượng: <input type="range" min="0" max="100"></p>

<p>Lớp:
  <select>
    <option>Lớp 6</option>
    <option>Lớp 7</option>
    <option>Lớp 8</option>
  </select>
</p>

<p>
  <label><input type="checkbox"> Tôi thích lập trình</label><br>
  <label><input type="radio" name="gt"> Nam</label>
  <label><input type="radio" name="gt"> Nữ</label>
</p>

<textarea rows="3" cols="30" placeholder="Lời nhắn..."></textarea>
\`\`\`

> [!NOTE]
> Các ô \`radio\` có **cùng \`name\`** thì chỉ chọn được **một** trong nhóm.

## Bắt buộc nhập

Thêm \`required\`, trình duyệt sẽ tự nhắc nếu bỏ trống:

\`\`\`html preview
<form>
  <input type="email" required placeholder="Email bắt buộc">
  <button>Gửi</button>
</form>
\`\`\`

## Làm form đẹp hơn với CSS

\`\`\`html preview
<style>
  .o {
    display: block; width: 100%; max-width: 280px;
    padding: 10px 12px; margin-bottom: 12px;
    border: 2px solid #cbd5e1; border-radius: 10px; font-size: 15px;
  }
  .o:focus { outline: none; border-color: #0ea5e9; }
  .nut {
    background: #0ea5e9; color: white; border: 0;
    padding: 10px 20px; border-radius: 10px; font-weight: bold; cursor: pointer;
  }
</style>
<input class="o" placeholder="Tên đăng nhập">
<input class="o" type="password" placeholder="Mật khẩu">
<button class="nut">Đăng nhập</button>
\`\`\`
`,fy=`---
title: CSS Grid — chia lưới như bàn cờ
summary: Dùng display grid để chia trang thành hàng, cột và làm thư viện ảnh, bố cục trang.
concept: grid
minutes: 7
---

## Flexbox và Grid khác nhau thế nào?

- **Flexbox**: xếp theo **một hàng** (hoặc một cột).
- **Grid**: xếp theo **hàng và cột cùng lúc** — như bàn cờ, bảng tính.

## Lưới 3 cột

\`\`\`html preview
<style>
  .luoi {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    gap: 10px;
    font-family: sans-serif;
  }
  .o { background: #6366f1; color: white; padding: 20px; border-radius: 10px; text-align: center; }
</style>
<div class="luoi">
  <div class="o">1</div><div class="o">2</div><div class="o">3</div>
  <div class="o">4</div><div class="o">5</div><div class="o">6</div>
</div>
\`\`\`

\`1fr\` nghĩa là "**một phần** chỗ trống". Ba cột \`1fr 1fr 1fr\` chia đều; \`2fr 1fr\` thì cột đầu rộng gấp đôi.

> [!TIP]
> Viết gọn: \`grid-template-columns: repeat(3, 1fr);\`

## Ô chiếm nhiều cột

\`\`\`html preview
<style>
  .trang {
    display: grid;
    grid-template-columns: 160px 1fr;
    gap: 8px;
    font-family: sans-serif;
  }
  .trang > div { padding: 14px; border-radius: 8px; color: white; }
  .dau { grid-column: span 2; background: #0ea5e9; }
  .ben { background: #64748b; }
  .chinh { background: #10b981; min-height: 80px; }
  .cuoi { grid-column: span 2; background: #334155; }
</style>
<div class="trang">
  <div class="dau">Đầu trang</div>
  <div class="ben">Menu bên</div>
  <div class="chinh">Nội dung chính</div>
  <div class="cuoi">Chân trang</div>
</div>
\`\`\`

\`grid-column: span 2\` = ô này **chiếm 2 cột**.

## Thư viện ảnh tự co giãn

\`\`\`html preview
<style>
  .anh {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(90px, 1fr));
    gap: 8px;
  }
  .anh div { aspect-ratio: 1; border-radius: 10px; background: linear-gradient(135deg, #f59e0b, #ef4444); }
</style>
<div class="anh">
  <div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div>
</div>
\`\`\`

Dòng \`repeat(auto-fill, minmax(90px, 1fr))\` nghĩa là: *xếp được bao nhiêu ô rộng ít nhất 90px thì xếp bấy nhiêu*. Thu nhỏ cửa sổ, số cột tự giảm!
`,yy=`---
title: Responsive — đẹp trên cả điện thoại
summary: Dùng thẻ viewport, đơn vị co giãn và media query để trang web tự thích nghi mọi màn hình.
concept: responsive
minutes: 7
---

## Responsive là gì?

Một trang web **responsive** tự sắp xếp lại khi màn hình to hay nhỏ: máy tính thấy 3 cột, điện thoại chỉ còn 1 cột. Hơn một nửa người dùng web hiện nay xem bằng điện thoại!

## Bước 1: Thẻ viewport (bắt buộc)

Đặt trong \`<head>\`, nếu thiếu thì điện thoại sẽ thu nhỏ cả trang như xem ảnh chụp:

\`\`\`html
<meta name="viewport" content="width=device-width, initial-scale=1">
\`\`\`

## Bước 2: Dùng kích thước co giãn

| Thay vì | Dùng | Vì sao |
| --- | --- | --- |
| \`width: 800px\` | \`max-width: 800px; width: 100%\` | không tràn màn hình nhỏ |
| \`font-size: 14px\` cố định | \`rem\` | đổi theo cỡ chữ gốc |
| ảnh to cố định | \`img { max-width: 100%; }\` | ảnh tự co lại |

## Bước 3: Media query — "nếu màn hình như thế này thì..."

\`\`\`html preview
<style>
  .hop {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 8px;
    font-family: sans-serif;
  }
  .hop div { background: #0ea5e9; color: white; padding: 16px; border-radius: 8px; }

  /* Màn hình hẹp hơn 500px: chỉ 1 cột */
  @media (max-width: 500px) {
    .hop { grid-template-columns: 1fr; }
    .hop div { background: #10b981; }
  }
</style>
<div class="hop">
  <div>Thẻ 1</div><div>Thẻ 2</div><div>Thẻ 3</div>
</div>
<p>👉 Thu nhỏ cửa sổ trình duyệt (hoặc mở trên điện thoại) để thấy thẻ chuyển thành 1 cột màu xanh lá.</p>
\`\`\`

> [!TIP]
> Mẹo **Mobile first**: viết CSS cho điện thoại trước, rồi dùng \`@media (min-width: 768px)\` để thêm bố cục cho màn to. Code gọn hơn và ít lỗi hơn.

## Kiểm tra trên máy tính

Nhấn **F12** → bấm biểu tượng điện thoại 📱 (Toggle device toolbar) để xem trang như trên iPhone, Samsung...
`,vy=`---
title: Dự án — Trang giới thiệu bản thân
summary: Ghép HTML, CSS, Flexbox, Grid và responsive thành một trang hồ sơ cá nhân hoàn chỉnh.
concept: project
minutes: 10
---

## Mục tiêu

Làm trang **"Về mình"** gồm: ảnh đại diện, lời chào, sở thích dạng thẻ và nút liên hệ. Trang phải đẹp trên cả điện thoại.

\`\`\`html preview
<style>
  * { box-sizing: border-box; }
  body { font-family: system-ui, sans-serif; margin: 0; background: #f1f5f9; color: #0f172a; }
  .dau {
    display: flex; align-items: center; gap: 16px;
    padding: 24px; background: linear-gradient(135deg, #0ea5e9, #6366f1); color: white;
  }
  .avatar {
    width: 72px; height: 72px; border-radius: 50%;
    background: white; display: grid; place-items: center; font-size: 36px;
  }
  .dau h1 { margin: 0; font-size: 22px; }
  .dau p { margin: 4px 0 0; opacity: .9; }
  .noi-dung { padding: 20px; }
  .the-ds {
    display: grid; gap: 12px;
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  }
  .the {
    background: white; padding: 16px; border-radius: 14px;
    box-shadow: 0 2px 8px rgba(0,0,0,.06); transition: transform .2s;
  }
  .the:hover { transform: translateY(-4px); }
  .the b { display: block; font-size: 26px; }
  .nut {
    display: inline-block; margin-top: 16px; padding: 10px 18px;
    background: #0ea5e9; color: white; text-decoration: none;
    border-radius: 999px; font-weight: bold;
  }
  @media (max-width: 400px) {
    .dau { flex-direction: column; text-align: center; }
  }
</style>

<header class="dau">
  <div class="avatar">🧑‍💻</div>
  <div>
    <h1>Xin chào, mình là Minh!</h1>
    <p>Học sinh lớp 7 · Thích code và chơi game</p>
  </div>
</header>

<main class="noi-dung">
  <h2>Sở thích</h2>
  <div class="the-ds">
    <div class="the"><b>🎮</b>Làm game Scratch</div>
    <div class="the"><b>🐍</b>Học Python</div>
    <div class="the"><b>⚽</b>Đá bóng</div>
    <div class="the"><b>🎨</b>Vẽ tranh</div>
  </div>
  <a class="nut" href="#">📩 Liên hệ với mình</a>
</main>
\`\`\`

## Bạn đã dùng những gì?

| Kiến thức | Ở đâu trong dự án |
| --- | --- |
| Thẻ HTML ngữ nghĩa | \`header\`, \`main\`, \`h1\`, \`a\` |
| Box model | \`padding\`, \`border-radius\`, \`box-sizing\` |
| Flexbox | phần đầu trang (ảnh + lời chào) |
| Grid | các thẻ sở thích |
| Hiệu ứng | \`transition\` + \`:hover\` nâng thẻ lên |
| Responsive | \`@media\` xếp dọc trên màn hẹp |

## Tự làm của riêng bạn

1. Đổi tên, emoji, màu nền chuyển màu theo phong cách của bạn.
2. Thêm mục **"Dự án của mình"** với ảnh chụp màn hình.
3. Đưa trang lên mạng miễn phí bằng **GitHub Pages** (xem bài blog hướng dẫn trên website).
`,xy=`---
title: Meet JavaScript & your first line of code
summary: What JavaScript is, where it runs, and how to print text with console.log.
concept: intro
minutes: 5
---

## What is JavaScript?

If a web page is a house, **HTML** is the frame, **CSS** is the paint and furniture, and **JavaScript** is the electrical system: flip a switch and the light turns on, click a button and the menu opens.

JavaScript (**JS** for short) runs in every browser, so you can start without installing anything. Beyond the web, JS also powers servers (Node.js), mobile apps and small games.

## Your first line of code

\`console.log()\` prints whatever you put inside the brackets. Press **Run** to see the result:

\`\`\`js title="hello.js" run
console.log("Hi, I'm Chí Code!");
console.log(2 + 3);
console.log("This year is", 2026);
\`\`\`

- Text must be inside quotes: \`"..."\` or \`'...'\`.
- Numbers are written as they are, and JS does the maths.
- You can print several things at once, separated by commas.

> [!TIP]
> In your browser, press **F12** → **Console** tab to type JavaScript directly. It's every web developer's free playground.

## Comments

A line starting with \`//\` is a note for humans; the computer skips it:

\`\`\`js run
// This line does not run
console.log("This one does"); // a note at the end of a line works too
\`\`\`

## Cheat sheet

| You want to | Write |
| --- | --- |
| Print to the screen | \`console.log(...)\` |
| Write a one-line note | \`// note\` |
| End a statement | \`;\` (recommended for tidiness) |
`,by=`---
title: Làm quen JavaScript & dòng code đầu tiên
summary: JavaScript là gì, chạy ở đâu và cách in chữ ra màn hình bằng console.log.
concept: intro
minutes: 5
---

## JavaScript là gì?

Nếu trang web là một ngôi nhà thì **HTML** là khung nhà, **CSS** là sơn và nội thất, còn **JavaScript** là hệ thống điện: bấm công tắc thì đèn sáng, bấm nút thì menu mở ra.

JavaScript (viết tắt **JS**) chạy sẵn trong mọi trình duyệt, nên bạn không cần cài gì cũng học được. Ngoài web, JS còn dùng để làm server (Node.js), app điện thoại và cả game nhỏ.

## Dòng code đầu tiên

Lệnh \`console.log()\` in ra bất cứ thứ gì bạn đặt trong ngoặc. Bấm **Chạy thử** để xem kết quả:

\`\`\`js title="hello.js" run
console.log("Xin chào, mình là Chí Code!");
console.log(2 + 3);
console.log("Năm nay là", 2026);
\`\`\`

- Chữ phải nằm trong dấu nháy: \`"..."\` hoặc \`'...'\`.
- Số thì viết thẳng, JS tự tính toán.
- Có thể in nhiều thứ một lúc, ngăn cách bằng dấu phẩy.

> [!TIP]
> Trên trình duyệt, nhấn **F12** → tab **Console** để gõ thử JavaScript trực tiếp. Đây là "sân tập" miễn phí của mọi lập trình viên web.

## Chú thích (comment)

Dòng bắt đầu bằng \`//\` là ghi chú cho người đọc, máy sẽ bỏ qua:

\`\`\`js run
// Dòng này không chạy
console.log("Dòng này thì có"); // ghi chú cuối dòng cũng được
\`\`\`

## Ghi nhớ nhanh

| Bạn muốn | Viết |
| --- | --- |
| In ra màn hình | \`console.log(...)\` |
| Ghi chú một dòng | \`// ghi chú\` |
| Kết thúc câu lệnh | dấu \`;\` (nên có cho gọn gàng) |
`,ky='---\ntitle: Variables & data types\nsummary: Store data in a "labelled box" with let and const, and meet the basic data types.\nconcept: variables\nminutes: 7\n---\n\n## A variable is a labelled box\n\nImagine a set of boxes. Each box has a label (the variable name) and holds one item (the value). Call the label and you get the item.\n\n```js run\nlet name = "Minh";\nlet age = 13;\nconsole.log(name, "is", age, "years old");\n\nage = 14; // after the birthday, swap what\'s in the box\nconsole.log("Next year:", age);\n```\n\n## let or const?\n\n- `let`: a box whose contents **can change**.\n- `const`: a box **taped shut** — once filled, it stays the same.\n\n```js run\nconst daysInWeek = 7;\n// daysInWeek = 8; // ❌ Error: you can\'t reassign a const\nconsole.log(daysInWeek);\n```\n\n> [!TIP]\n> Use `const` by default. Switch to `let` only when you know the value will change. `var` is the old way and you can skip it.\n\n## Common data types\n\n| Type | Example | Used for |\n| --- | --- | --- |\n| `string` | `"Hello"` | text, names, messages |\n| `number` | `42`, `9.5` | age, scores, prices |\n| `boolean` | `true`, `false` | yes/no, on/off |\n| `array` | `[1, 2, 3]` | a list of things |\n| `object` | `{ name: "Chí" }` | a "profile" with several details |\n\nWant to know a value\'s type? Use `typeof`:\n\n```js run\nconsole.log(typeof "Chí");  // string\nconsole.log(typeof 9.5);    // number\nconsole.log(typeof true);   // boolean\n```\n\n## Template strings\n\nUse backticks (the key under Esc) and `${...}` to drop variables into a sentence — tidier than adding strings together:\n\n```js run\nconst name = "Hạnh";\nconst score = 9;\nconsole.log(`${name} scored ${score} points, amazing!`);\n```\n\n> [!WARN]\n> `"5" + 2` gives `"52"`, not `7`, because JS sees a string and joins text. To add numbers, convert first: `Number("5") + 2`.\n',wy='---\ntitle: Biến & kiểu dữ liệu\nsummary: Cất dữ liệu vào "chiếc hộp có dán nhãn" với let và const, và làm quen với các kiểu dữ liệu cơ bản.\nconcept: variables\nminutes: 7\n---\n\n## Biến là chiếc hộp có dán nhãn\n\nHãy tưởng tượng bạn có những chiếc hộp. Mỗi hộp dán một cái nhãn (tên biến) và bên trong đựng một món đồ (giá trị). Khi cần, bạn gọi tên nhãn là lấy được món đồ.\n\n```js run\nlet ten = "Minh";\nlet tuoi = 13;\nconsole.log(ten, "năm nay", tuoi, "tuổi");\n\ntuoi = 14; // sinh nhật xong, đổi đồ trong hộp\nconsole.log("Sang năm:", tuoi);\n```\n\n## let hay const?\n\n- `let`: hộp **đổi được** đồ bên trong.\n- `const`: hộp **dán băng keo**, đặt vào rồi không đổi nữa.\n\n```js run\nconst soNgayTrongTuan = 7;\n// soNgayTrongTuan = 8; // ❌ Lỗi: không gán lại được const\nconsole.log(soNgayTrongTuan);\n```\n\n> [!TIP]\n> Mặc định hãy dùng `const`. Chỉ khi chắc chắn giá trị sẽ thay đổi mới dùng `let`. Còn `var` là cách viết cũ, bạn có thể bỏ qua.\n\n## Các kiểu dữ liệu hay gặp\n\n| Kiểu | Ví dụ | Dùng cho |\n| --- | --- | --- |\n| `string` (chuỗi) | `"Xin chào"` | chữ, tên, tin nhắn |\n| `number` (số) | `42`, `9.5` | tuổi, điểm, giá tiền |\n| `boolean` | `true`, `false` | đúng/sai, bật/tắt |\n| `array` (mảng) | `[1, 2, 3]` | danh sách nhiều thứ |\n| `object` | `{ ten: "Chí" }` | một "hồ sơ" có nhiều thông tin |\n\nMuốn biết một giá trị thuộc kiểu gì? Dùng `typeof`:\n\n```js run\nconsole.log(typeof "Chí");  // string\nconsole.log(typeof 9.5);    // number\nconsole.log(typeof true);   // boolean\n```\n\n## Ghép chuỗi bằng template string\n\nDùng dấu backtick (phím ngay dưới Esc) và `${...}` để chèn biến vào câu, gọn hơn cộng chuỗi:\n\n```js run\nconst ten = "Hạnh";\nconst diem = 9;\nconsole.log(`Bạn ${ten} được ${diem} điểm, giỏi quá!`);\n```\n\n> [!WARN]\n> `"5" + 2` ra `"52"` chứ không phải `7`, vì JS thấy chuỗi nên nối chữ. Muốn cộng số, đổi chuỗi sang số trước: `Number("5") + 2`.\n',_y=`---
title: If / else conditions
summary: Let your program make "if… then…" decisions, just like you do.
concept: conditions
minutes: 6
---

## If it rains, take an umbrella

Every day you decide things like *if it rains, take an umbrella; otherwise, don't*. Code works the same way with \`if\` and \`else\`.

\`\`\`js run
const isRaining = true;

if (isRaining) {
  console.log("Don't forget your umbrella!");
} else {
  console.log("Let's go out!");
}
\`\`\`

Change \`true\` to \`false\` and run it again.

## Comparison operators

| Symbol | Meaning | True example |
| --- | --- | --- |
| \`===\` | equal (value and type) | \`5 === 5\` |
| \`!==\` | not equal | \`3 !== 4\` |
| \`>\` / \`<\` | greater / less than | \`10 > 2\` |
| \`>=\` / \`<=\` | greater / less than or equal | \`8 >= 8\` |

> [!WARN]
> Use \`===\` instead of \`==\`. Double equals converts types, so \`"5" == 5\` is \`true\` — a classic source of sneaky bugs.

## Several cases with else if

\`\`\`js run
const score = 7.5;

if (score >= 8) {
  console.log("Excellent");
} else if (score >= 6.5) {
  console.log("Good");
} else if (score >= 5) {
  console.log("Pass");
} else {
  console.log("Keep trying");
}
\`\`\`

JS checks from top to bottom and runs the **first** block whose condition is true, skipping the rest.

## Combining conditions: && and ||

- \`&&\` (and): both must be true.
- \`||\` (or): at least one must be true.

\`\`\`js run
const age = 15;
const hasTicket = true;

if (age >= 13 && hasTicket) {
  console.log("Welcome to the cinema!");
}

const isWeekend = false;
const isHoliday = true;
if (isWeekend || isHoliday) {
  console.log("Day off!");
}
\`\`\`

> [!TIP]
> Shortcut for a simple if/else: \`const result = score >= 5 ? "Pass" : "Fail";\` (the ternary operator).
`,Cy=`---
title: Câu điều kiện if / else
summary: Giúp chương trình biết tự quyết định "nếu… thì…" như con người.
concept: conditions
minutes: 6
---

## Nếu trời mưa thì mang ô

Mỗi ngày bạn ra quyết định kiểu: *nếu trời mưa thì mang ô, không thì thôi*. Code cũng vậy, và từ khóa là \`if\` (nếu) và \`else\` (không thì).

\`\`\`js run
const troiMua = true;

if (troiMua) {
  console.log("Nhớ mang ô nhé!");
} else {
  console.log("Đi chơi thôi!");
}
\`\`\`

Đổi \`true\` thành \`false\` rồi chạy lại để xem kết quả khác.

## Phép so sánh

| Ký hiệu | Nghĩa | Ví dụ đúng |
| --- | --- | --- |
| \`===\` | bằng (cả giá trị lẫn kiểu) | \`5 === 5\` |
| \`!==\` | khác | \`3 !== 4\` |
| \`>\` / \`<\` | lớn hơn / nhỏ hơn | \`10 > 2\` |
| \`>=\` / \`<=\` | lớn hơn hoặc bằng / nhỏ hơn hoặc bằng | \`8 >= 8\` |

> [!WARN]
> Dùng \`===\` thay vì \`==\`. Dấu \`==\` tự đổi kiểu nên \`"5" == 5\` lại ra \`true\`, rất dễ gây lỗi khó tìm.

## Nhiều trường hợp với else if

\`\`\`js run
const diem = 7.5;

if (diem >= 8) {
  console.log("Giỏi");
} else if (diem >= 6.5) {
  console.log("Khá");
} else if (diem >= 5) {
  console.log("Trung bình");
} else {
  console.log("Cố gắng thêm nhé");
}
\`\`\`

JS kiểm tra từ trên xuống, gặp điều kiện đúng **đầu tiên** thì chạy khối đó rồi bỏ qua phần còn lại.

## Kết hợp điều kiện: && và ||

- \`&&\` (và): cả hai đều đúng.
- \`||\` (hoặc): chỉ cần một cái đúng.

\`\`\`js run
const tuoi = 15;
const coVe = true;

if (tuoi >= 13 && coVe) {
  console.log("Mời bạn vào rạp!");
}

const laCuoiTuan = false;
const laNgayLe = true;
if (laCuoiTuan || laNgayLe) {
  console.log("Được nghỉ!");
}
\`\`\`

> [!TIP]
> Viết tắt cho if/else đơn giản: \`const ketQua = diem >= 5 ? "Đạt" : "Chưa đạt";\` (gọi là toán tử ba ngôi).
`,Ty=`---
title: for & while loops
summary: Tell the computer to repeat a task without copying the same code again and again.
concept: loops
minutes: 7
---

## Why loops?

A teacher asks you to write "I will not talk in class" 100 times. Humans get tired; a computer just needs **one loop**.

## The for loop

\`\`\`js run
for (let i = 1; i <= 5; i++) {
  console.log(\`Time \${i}: I will not talk in class\`);
}
\`\`\`

The three parts inside \`for (...)\`:

1. \`let i = 1\` — **start** counting at 1.
2. \`i <= 5\` — keep looping **while this is true**.
3. \`i++\` — after each round, **add** 1 to i.

## Looping over a list

The most common way is \`for...of\`, which reads each item in an array:

\`\`\`js run
const subjects = ["Maths", "Literature", "Computing"];

for (const subject of subjects) {
  console.log("Today we study", subject);
}
\`\`\`

## The while loop

\`while\` repeats **as long as** its condition is true. Use it when you don't know in advance how many rounds you need:

\`\`\`js run
let money = 100000;
let days = 0;

while (money >= 30000) {
  money -= 30000; // spend 30k per day
  days++;
}
console.log(\`Enough for \${days} days, \${money} left\`);
\`\`\`

> [!WARN]
> If a \`while\` condition never becomes false, the loop runs forever and freezes the browser. Always change something inside the loop.

## break and continue

- \`break\`: stop the loop completely.
- \`continue\`: skip this round and go to the next.

\`\`\`js run
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue; // skip even numbers
  if (i > 7) break;          // stop after 7
  console.log(i);
}
\`\`\`
`,Sy=`---
title: Vòng lặp for & while
summary: Bảo máy tính làm đi làm lại một việc mà không phải chép code nhiều lần.
concept: loops
minutes: 7
---

## Vì sao cần vòng lặp?

Cô giáo phạt chép "Em sẽ không nói chuyện" 100 lần. Con người thì mỏi tay, còn máy tính chỉ cần **một vòng lặp**.

## Vòng lặp for

\`\`\`js run
for (let i = 1; i <= 5; i++) {
  console.log(\`Lần thứ \${i}: Em sẽ không nói chuyện\`);
}
\`\`\`

Ba phần trong ngoặc của \`for\`:

1. \`let i = 1\` — **bắt đầu** đếm từ 1.
2. \`i <= 5\` — **còn đúng** thì còn lặp.
3. \`i++\` — sau mỗi vòng, **tăng** i thêm 1.

## Duyệt qua một danh sách

Cách hay dùng nhất là \`for...of\`, đọc từng phần tử trong mảng:

\`\`\`js run
const monHoc = ["Toán", "Văn", "Tin học"];

for (const mon of monHoc) {
  console.log("Hôm nay học", mon);
}
\`\`\`

## Vòng lặp while

\`while\` lặp **chừng nào** điều kiện còn đúng. Hợp khi bạn không biết trước phải lặp bao nhiêu lần:

\`\`\`js run
let tien = 100000;
let soNgay = 0;

while (tien >= 30000) {
  tien -= 30000; // mỗi ngày tiêu 30 nghìn
  soNgay++;
}
console.log(\`Đủ tiêu \${soNgay} ngày, còn dư \${tien}đ\`);
\`\`\`

> [!WARN]
> Nếu điều kiện của \`while\` không bao giờ sai, chương trình sẽ lặp mãi và treo trình duyệt. Luôn nhớ thay đổi biến bên trong vòng lặp.

## break và continue

- \`break\`: dừng hẳn vòng lặp.
- \`continue\`: bỏ qua lượt hiện tại, sang lượt tiếp theo.

\`\`\`js run
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue; // bỏ số chẵn
  if (i > 7) break;          // quá 7 thì dừng
  console.log(i);
}
\`\`\`
`,Ny=`---
title: Functions
summary: Package a task into a named "recipe" you can reuse as many times as you like.
concept: functions
minutes: 7
---

## A function is like a recipe

A "bubble tea" recipe lists the steps once. Next time, you just say "make bubble tea" instead of repeating every step. **Functions** work the same way.

\`\`\`js run
function greet() {
  console.log("Hello!");
  console.log("Have fun learning!");
}

greet(); // call the function
greet(); // and again
\`\`\`

## Parameters: the ingredients

\`\`\`js run
function sayHi(name) {
  console.log(\`Hi \${name}, what are we learning today?\`);
}

sayHi("Minh");
sayHi("Hạnh");
\`\`\`

\`name\` is a **parameter**: a blank you fill in when you call the function.

## return: send the result back

A function can calculate something and **return** it to the caller:

\`\`\`js run
function totalPrice(price, quantity) {
  return price * quantity;
}

const total = totalPrice(25000, 3);
console.log("Total:", total);
\`\`\`

> [!NOTE]
> A function stops as soon as it hits \`return\`. Lines below it in the same function won't run.

## Arrow functions: the short form

\`\`\`js run
const square = (x) => x * x;
const add = (a, b) => a + b;

console.log(square(4)); // 16
console.log(add(2, 3)); // 5
\`\`\`

You'll see arrow functions a lot with arrays:

\`\`\`js run
const scores = [4, 8, 6.5, 9];
const passed = scores.filter((s) => s >= 5);
console.log(passed); // [8, 6.5, 9]
\`\`\`

> [!TIP]
> Name functions with a **verb** describing what they do: \`calculateTotal\`, \`checkPassword\`, \`showMessage\`. The name alone should tell you what it does.
`,jy=`---
title: Hàm (function)
summary: Đóng gói một việc thành "công thức" có tên để gọi lại bao nhiêu lần cũng được.
concept: functions
minutes: 7
---

## Hàm giống công thức nấu ăn

Công thức "pha trà sữa" ghi các bước một lần. Lần sau muốn pha, bạn chỉ cần nói "pha trà sữa" thay vì kể lại từng bước. **Hàm** trong code cũng vậy.

\`\`\`js run
function chaoHoi() {
  console.log("Xin chào!");
  console.log("Chúc bạn học vui!");
}

chaoHoi(); // gọi hàm
chaoHoi(); // gọi lại lần nữa
\`\`\`

## Tham số: nguyên liệu đầu vào

\`\`\`js run
function chao(ten) {
  console.log(\`Chào \${ten}, hôm nay học gì nào?\`);
}

chao("Minh");
chao("Hạnh");
\`\`\`

\`ten\` là **tham số**: chỗ trống chờ bạn điền khi gọi hàm.

## return: trả kết quả về

Hàm có thể tính toán rồi **trả** kết quả cho người gọi bằng \`return\`:

\`\`\`js run
function tinhTien(gia, soLuong) {
  return gia * soLuong;
}

const tong = tinhTien(25000, 3);
console.log("Tổng tiền:", tong);
\`\`\`

> [!NOTE]
> Gặp \`return\` là hàm kết thúc ngay. Những dòng bên dưới \`return\` trong cùng hàm sẽ không chạy.

## Arrow function: cách viết ngắn

\`\`\`js run
const binhPhuong = (x) => x * x;
const cong = (a, b) => a + b;

console.log(binhPhuong(4)); // 16
console.log(cong(2, 3));    // 5
\`\`\`

Arrow function rất hay gặp khi làm việc với mảng:

\`\`\`js run
const diem = [4, 8, 6.5, 9];
const diemDat = diem.filter((d) => d >= 5);
console.log(diemDat); // [8, 6.5, 9]
\`\`\`

> [!TIP]
> Đặt tên hàm bằng **động từ** mô tả việc nó làm: \`tinhTong\`, \`kiemTraMatKhau\`, \`hienThongBao\`. Đọc tên là hiểu hàm làm gì.
`,Py=`---
title: Mảng — cất nhiều thứ vào một chỗ
summary: Dùng mảng (array) để lưu danh sách, lấy phần tử theo vị trí, thêm/bớt và duyệt qua từng phần tử.
concept: list
minutes: 7
---

## Mảng giống một hàng tủ đựng đồ

Thay vì tạo 5 biến \`diem1\`, \`diem2\`, \`diem3\`... bạn chỉ cần **một mảng** chứa cả 5 điểm. Mỗi ô trong mảng có một **số thứ tự (chỉ số)**, đếm **từ 0**.

\`\`\`js run
let traiCay = ["táo", "chuối", "xoài"];

console.log(traiCay[0]);      // ô đầu tiên
console.log(traiCay[2]);      // ô thứ ba
console.log(traiCay.length);  // có bao nhiêu phần tử
\`\`\`

> [!WARN]
> Ô đầu tiên là \`[0]\` chứ không phải \`[1]\`. Mảng có 3 phần tử thì chỉ số cuối là \`2\`.

## Thêm, bớt, sửa

\`\`\`js run
let balo = ["sách", "bút"];

balo.push("thước");     // thêm vào cuối
balo.unshift("nước");   // thêm vào đầu
console.log(balo);

balo[1] = "vở";         // sửa ô số 1
let boRa = balo.pop();  // lấy ra phần tử cuối
console.log("Bỏ ra:", boRa);
console.log(balo);
\`\`\`

## Duyệt mảng bằng vòng lặp

\`\`\`js run
let diem = [8, 9.5, 7, 10];
let tong = 0;

for (const d of diem) {
  tong += d;
}

console.log("Tổng:", tong);
console.log("Trung bình:", tong / diem.length);
\`\`\`

\`for...of\` lấy lần lượt **từng phần tử** — dễ đọc hơn vòng \`for\` có chỉ số.

## Một vài lệnh hay dùng

\`\`\`js run
let so = [5, 2, 9, 1];

console.log(so.includes(9));   // có số 9 không?
console.log(so.indexOf(2));    // số 2 nằm ở ô nào?
console.log(so.join(" - "));   // nối thành chuỗi
console.log([...so].sort((a, b) => a - b)); // sắp xếp tăng dần
\`\`\`

> [!TIP]
> Viết \`sort((a, b) => a - b)\` khi sắp xếp **số**. Nếu chỉ viết \`sort()\`, JS sắp theo kiểu chữ nên \`10\` sẽ đứng trước \`9\`.

## Ghi nhớ

| Muốn | Viết |
| --- | --- |
| Tạo mảng | \`[1, 2, 3]\` |
| Lấy phần tử | \`mang[0]\` |
| Số phần tử | \`mang.length\` |
| Thêm cuối / bỏ cuối | \`push()\` / \`pop()\` |
| Kiểm tra có không | \`includes()\` |
`,Ey=`---
title: Object — hồ sơ của một thứ
summary: Gom nhiều thông tin về một đối tượng vào object, đọc và sửa bằng tên thuộc tính.
concept: dict
minutes: 7
---

## Object giống một tấm thẻ học sinh

Mảng đánh số từng ô. Còn **object** đặt **tên** cho từng ô: tên, tuổi, lớp... Mỗi cặp \`tên: giá trị\` gọi là một **thuộc tính**.

\`\`\`js run
let hocSinh = {
  ten: "Lan",
  tuoi: 13,
  lop: "7A",
  thichCode: true,
};

console.log(hocSinh.ten);       // dùng dấu chấm
console.log(hocSinh["lop"]);    // hoặc ngoặc vuông
\`\`\`

## Sửa, thêm, xoá thuộc tính

\`\`\`js run
let nhanVat = { ten: "Hiệp sĩ", mau: 100 };

nhanVat.mau = 80;          // sửa
nhanVat.vuKhi = "kiếm";    // thêm mới
delete nhanVat.vuKhi;      // xoá

console.log(nhanVat);
\`\`\`

## Object chứa hàm: phương thức

Object không chỉ lưu dữ liệu mà còn có thể **làm việc**:

\`\`\`js run
let meo = {
  ten: "Mướp",
  keu() {
    console.log(this.ten + " kêu: Meo meo!");
  },
};

meo.keu();
\`\`\`

\`this\` nghĩa là "chính object này".

## Mảng chứa object — cách lưu dữ liệu phổ biến nhất

\`\`\`js run
let lop = [
  { ten: "An", diem: 8 },
  { ten: "Bình", diem: 9.5 },
  { ten: "Chi", diem: 7 },
];

for (const hs of lop) {
  console.log(\`\${hs.ten}: \${hs.diem} điểm\`);
}
\`\`\`

> [!NOTE]
> Dữ liệu trên hầu hết website (danh sách sản phẩm, bài viết, bình luận) đều có dạng **mảng các object** như trên.

## Duyệt mọi thuộc tính

\`\`\`js run
let sach = { ten: "Dế Mèn", tacGia: "Tô Hoài", nam: 1941 };

for (const [khoa, giaTri] of Object.entries(sach)) {
  console.log(khoa, "→", giaTri);
}
\`\`\`
`,Ly=`---
title: Xử lý chuỗi
summary: Ghép chuỗi bằng template string, cắt, tìm, đổi hoa thường và tách chuỗi thành mảng.
concept: strings
minutes: 6
---

## Template string — ghép chữ dễ như điền vào chỗ trống

Dùng dấu huyền \`\` \` \`\` và \`\${...}\` để chèn biến vào giữa câu:

\`\`\`js run
let ten = "Minh";
let diem = 9;

console.log("Bạn " + ten + " được " + diem + " điểm"); // cách cũ
console.log(\`Bạn \${ten} được \${diem} điểm\`);           // cách mới, gọn hơn
console.log(\`Nếu thêm 1 điểm: \${diem + 1}\`);           // tính toán ngay bên trong
\`\`\`

## Các lệnh hay dùng

\`\`\`js run
let cau = "Học lập trình thật vui";

console.log(cau.length);             // số ký tự
console.log(cau.toUpperCase());      // VIẾT HOA
console.log(cau.includes("vui"));    // có chữ "vui" không?
console.log(cau.slice(0, 3));        // cắt từ ô 0 đến trước ô 3
console.log(cau.replace("vui", "hay"));
\`\`\`

## Tách và nối

\`\`\`js run
let danhSach = "táo,cam,ổi";
let mang = danhSach.split(",");   // chuỗi → mảng
console.log(mang);

console.log(mang.join(" | "));    // mảng → chuỗi
\`\`\`

## Dọn khoảng trắng khi người dùng nhập

\`\`\`js run
let nhap = "   chicode@gmail.com   ";
console.log(\`[\${nhap.trim()}]\`);
\`\`\`

> [!TIP]
> Luôn \`trim()\` dữ liệu người dùng gõ vào ô nhập (email, tên đăng nhập) trước khi kiểm tra. Rất nhiều lỗi "sai mật khẩu" chỉ vì thừa một dấu cách!

## Thử thách nhỏ

Đếm xem trong câu có bao nhiêu chữ \`a\`:

\`\`\`js run
let cau = "Ba ba ăn cá ở ao";
let dem = 0;
for (const kyTu of cau.toLowerCase()) {
  if (kyTu === "a") dem++;
}
console.log("Số chữ a:", dem);
\`\`\`
`,My=`---
title: DOM — JavaScript điều khiển trang web
summary: Tìm phần tử trên trang bằng querySelector rồi đổi chữ, màu sắc, thêm phần tử mới.
concept: dom
minutes: 8
---

## DOM là gì?

Khi trình duyệt đọc file HTML, nó dựng thành một **cây** các phần tử gọi là **DOM**. JavaScript có thể "với tay" vào cây này để **đổi chữ, đổi màu, thêm, xoá** bất kỳ thứ gì trên trang.

## Bước 1: Tìm phần tử

\`\`\`js
document.querySelector("#tieu-de");   // tìm theo id
document.querySelector(".nut");       // phần tử đầu tiên có class "nut"
document.querySelectorAll("li");      // tất cả thẻ <li>
\`\`\`

Cách viết bên trong giống hệt bộ chọn của CSS.

## Bước 2: Thay đổi nó

Bấm **Xem kết quả** để thấy trang web bị JavaScript thay đổi:

\`\`\`html preview
<h2 id="tieu-de">Chào bạn!</h2>
<p class="mo-ta">Dòng này sẽ đổi màu.</p>

<script>
  const tieuDe = document.querySelector("#tieu-de");
  tieuDe.textContent = "JavaScript vừa sửa tiêu đề 🎉";

  const moTa = document.querySelector(".mo-ta");
  moTa.style.color = "crimson";
  moTa.style.fontWeight = "bold";
<\/script>
\`\`\`

| Thuộc tính | Dùng để |
| --- | --- |
| \`textContent\` | đổi chữ bên trong |
| \`style.xxx\` | đổi CSS (viết kiểu \`fontSize\`, không có gạch ngang) |
| \`classList.add("x")\` | thêm class CSS |
| \`classList.toggle("x")\` | bật/tắt class |

## Bước 3: Tạo phần tử mới

\`\`\`html preview
<ul id="ds"></ul>

<script>
  const ds = document.querySelector("#ds");
  const monHoc = ["Toán", "Tin", "Anh"];

  for (const mon of monHoc) {
    const li = document.createElement("li");
    li.textContent = "Môn " + mon;
    ds.appendChild(li);
  }
<\/script>
\`\`\`

> [!NOTE]
> Đây chính là cách các trang như YouTube hiển thị danh sách video: dữ liệu là **mảng**, JavaScript tạo **một phần tử cho mỗi mục**.
`,Dy=`---
title: Sự kiện — khi người dùng bấm, gõ, di chuột
summary: Dùng addEventListener để trang web phản ứng khi người dùng tương tác.
concept: events
minutes: 8
---

## Sự kiện là gì?

**Sự kiện** (event) là những việc xảy ra trên trang: bấm chuột, gõ phím, di chuột vào... Ta "dặn" JavaScript: *khi việc này xảy ra thì làm việc kia*.

\`\`\`js
nut.addEventListener("click", () => {
  // việc cần làm khi bấm
});
\`\`\`

## Nút đếm số lần bấm

\`\`\`html preview
<button id="nut" style="font-size:18px;padding:8px 16px">Bấm tôi!</button>
<p id="kq">Bạn đã bấm 0 lần</p>

<script>
  let dem = 0;
  const nut = document.querySelector("#nut");
  const kq = document.querySelector("#kq");

  nut.addEventListener("click", () => {
    dem++;
    kq.textContent = \`Bạn đã bấm \${dem} lần\`;
  });
<\/script>
\`\`\`

## Đọc chữ người dùng gõ

\`\`\`html preview
<input id="o" placeholder="Gõ tên của bạn..." style="font-size:16px;padding:6px">
<h3 id="chao">Xin chào!</h3>

<script>
  const o = document.querySelector("#o");
  o.addEventListener("input", () => {
    document.querySelector("#chao").textContent = "Xin chào, " + o.value + "!";
  });
<\/script>
\`\`\`

## Những sự kiện hay gặp

| Sự kiện | Xảy ra khi |
| --- | --- |
| \`click\` | bấm chuột |
| \`input\` | nội dung ô nhập thay đổi |
| \`keydown\` | nhấn một phím |
| \`mouseenter\` | di chuột vào |
| \`submit\` | gửi form |

## Bật/tắt chế độ tối chỉ với vài dòng

\`\`\`html preview
<style>
  body.toi { background: #0f172a; color: white; }
</style>
<button id="doi">🌙 Đổi giao diện</button>
<p>Website của bạn cũng làm được như thế này.</p>

<script>
  document.querySelector("#doi").addEventListener("click", () => {
    document.body.classList.toggle("toi");
  });
<\/script>
\`\`\`

> [!TIP]
> Công thức chung của mọi tính năng tương tác: **tìm phần tử → gắn sự kiện → thay đổi DOM**.
`,Ay=`---
title: Hàm mũi tên và map, filter, reduce
summary: Viết hàm gọn bằng mũi tên, biến đổi và lọc mảng không cần vòng lặp.
concept: comprehension
minutes: 8
---

## Hàm mũi tên — viết hàm thật gọn

\`\`\`js run
// Cách thường
function nhanDoi(x) {
  return x * 2;
}

// Hàm mũi tên
const nhanDoi2 = (x) => x * 2;

console.log(nhanDoi(5), nhanDoi2(5));
\`\`\`

Nếu thân hàm chỉ có **một biểu thức**, không cần \`{}\` và \`return\`.

## map — biến đổi từng phần tử

\`map\` giống chiếc máy: cho mảng vào, mỗi phần tử đi qua máy và ra một mảng mới.

\`\`\`js run
let gia = [10000, 25000, 40000];
let giaGiam = gia.map((g) => g * 0.9);
console.log(giaGiam);
\`\`\`

## filter — giữ lại những phần tử thoả điều kiện

\`\`\`js run
let diem = [4, 9, 6.5, 3, 10, 8];
let dau = diem.filter((d) => d >= 5);
console.log("Các bài đạt:", dau);
\`\`\`

## reduce — gộp cả mảng thành một giá trị

\`\`\`js run
let gioHang = [12000, 30000, 8000];
let tong = gioHang.reduce((cong, gia) => cong + gia, 0);
console.log("Tổng tiền:", tong);
\`\`\`

\`cong\` là "kết quả tạm", bắt đầu từ \`0\`, lần lượt cộng thêm từng \`gia\`.

## Kết hợp: dữ liệu thật

\`\`\`js run
const lop = [
  { ten: "An", diem: 8 },
  { ten: "Bình", diem: 4 },
  { ten: "Chi", diem: 9.5 },
];

const tenHocSinhGioi = lop
  .filter((hs) => hs.diem >= 8)
  .map((hs) => hs.ten);

console.log(tenHocSinhGioi);
\`\`\`

> [!NOTE]
> Viết nối chuỗi \`.filter().map()\` đọc như một câu: *lọc học sinh điểm ≥ 8, rồi lấy tên*. Lập trình viên React dùng cách này hằng ngày.

| Lệnh | Kết quả |
| --- | --- |
| \`map\` | mảng mới, **cùng số phần tử** |
| \`filter\` | mảng mới, **ít hơn hoặc bằng** |
| \`reduce\` | **một giá trị** |
| \`find\` | **phần tử đầu tiên** thoả điều kiện |
`,Oy=`---
title: Dự án nhỏ — Danh sách việc cần làm
summary: Ghép biến, mảng, hàm, DOM và sự kiện thành một ứng dụng To-do hoàn chỉnh.
concept: project
minutes: 10
---

## Mục tiêu

Làm một ứng dụng **To-do**: gõ việc cần làm → bấm Thêm → việc hiện ra danh sách → bấm vào để đánh dấu xong. Dùng lại mọi thứ đã học:

- **Mảng** lưu danh sách việc
- **Object** cho từng việc \`{ ten, xong }\`
- **Hàm** vẽ lại danh sách
- **DOM + sự kiện** để tương tác

## Toàn bộ code

Bấm **Xem kết quả**, thử thêm vài việc rồi bấm vào chúng:

\`\`\`html preview
<style>
  body { font-family: sans-serif; }
  li { cursor: pointer; padding: 4px 0; }
  li.xong { text-decoration: line-through; color: #94a3b8; }
</style>

<h3>📝 Việc cần làm</h3>
<input id="o" placeholder="VD: Làm bài tập Toán">
<button id="them">Thêm</button>
<ul id="ds"></ul>
<p id="dem"></p>

<script>
  const viec = [];

  function veLai() {
    const ds = document.querySelector("#ds");
    ds.innerHTML = "";
    viec.forEach((v, i) => {
      const li = document.createElement("li");
      li.textContent = v.ten;
      if (v.xong) li.classList.add("xong");
      li.addEventListener("click", () => {
        viec[i].xong = !viec[i].xong;
        veLai();
      });
      ds.appendChild(li);
    });
    const conLai = viec.filter((v) => !v.xong).length;
    document.querySelector("#dem").textContent = \`Còn \${conLai} việc chưa xong\`;
  }

  document.querySelector("#them").addEventListener("click", () => {
    const o = document.querySelector("#o");
    const ten = o.value.trim();
    if (ten === "") return;
    viec.push({ ten, xong: false });
    o.value = "";
    veLai();
  });

  veLai();
<\/script>
\`\`\`

## Hiểu luồng chạy

1. Người dùng bấm **Thêm** → thêm object mới vào mảng \`viec\`.
2. Gọi \`veLai()\` → xoá danh sách cũ, tạo lại \`<li>\` cho từng việc.
3. Bấm vào một việc → đảo \`xong\` thành \`true/false\` → lại gọi \`veLai()\`.

> [!TIP]
> Ý tưởng "**dữ liệu thay đổi → vẽ lại giao diện**" chính là cách React (thư viện làm nên website này) hoạt động.

## Tự nâng cấp

- Thêm nút ❌ để xoá một việc (gợi ý: \`viec.splice(i, 1)\`).
- Cho phép nhấn **Enter** để thêm (sự kiện \`keydown\`, kiểm tra \`e.key === "Enter"\`).
- Đếm thêm số việc **đã xong**.
`,Iy=`---
title: Lập trình hướng đối tượng là gì?
summary: Hiểu class là bản thiết kế, object là sản phẩm, thuộc tính là đặc điểm và phương thức là hành động — qua ví dụ game nhập vai.
concept: intro
minutes: 7
---

## Thử nghĩ như một nhà làm game

Nếu cả lớp cùng làm một **game nhập vai**, trong game sẽ có những gì? Nhân vật, quái vật, vật phẩm, thú cưng, NPC bán hàng...

Mỗi thứ đó đều có:

- **Đặc điểm** — tên, máu, cấp độ → gọi là **thuộc tính** (attribute).
- **Hành động** — di chuyển, tấn công, hồi máu → gọi là **phương thức** (method).

Lập trình hướng đối tượng (**OOP** — *Object-Oriented Programming*) là cách **tổ chức chương trình thành các đối tượng**, mỗi đối tượng tự giữ đặc điểm và hành động của riêng nó.

| 🧙 Pháp sư | |
| --- | --- |
| Thuộc tính | tên, máu, năng lượng, cấp độ |
| Phương thức | di chuyển, tung phép, hồi máu |

## Class và Object

- **Class (lớp)** = **bản thiết kế**. Giống bản vẽ của một chiếc xe.
- **Object (đối tượng)** = **sản phẩm thật** làm theo bản thiết kế. Từ một bản vẽ, nhà máy làm ra hàng nghìn chiếc xe, mỗi chiếc một màu.

\`\`\`python run
class NhanVat:
    def __init__(self, ten, mau):
        self.ten = ten      # thuộc tính
        self.mau = mau

    def chao(self):         # phương thức
        print(f"Ta là {self.ten}, máu {self.mau}")

# Từ MỘT class tạo ra NHIỀU object
a = NhanVat("Hiệp sĩ", 120)
b = NhanVat("Pháp sư", 80)

a.chao()
b.chao()
\`\`\`

- \`__init__\` chạy **tự động** khi tạo object — dùng để gán thuộc tính ban đầu.
- \`self\` nghĩa là "**chính mình**" — object đang được nói tới.

> [!NOTE]
> Bạn đã dùng object từ lâu mà không biết! Trong Python, chuỗi \`"abc"\` là một object, nên mới gọi được \`"abc".upper()\`.

## Bốn tính chất của OOP

Để dùng OOP hiệu quả, có 4 ý tưởng quan trọng — mỗi bài tiếp theo học một ý:

| Tính chất | Nhớ bằng một từ |
| --- | --- |
| 🔒 Đóng gói | **Bảo vệ** |
| 🧬 Kế thừa | **Tái sử dụng** |
| 🎭 Đa hình | **Linh hoạt** |
| 🎮 Trừu tượng | **Đơn giản hóa** |
`,By=`---
title: Đóng gói — bảo vệ dữ liệu
summary: Gom dữ liệu với phương thức liên quan và chỉ cho phép thay đổi dữ liệu qua những "cửa" được kiểm soát.
concept: encapsulation
minutes: 7
---

## Câu hỏi mở đầu

Nếu người chơi có thể tự sửa máu nhân vật từ **100** thành **999999** thì sao?

→ Game mất cân bằng, ai cũng gian lận được. Vì vậy, **cách thay đổi máu phải được kiểm soát**.

| Hành động | Cho phép? |
| --- | --- |
| Tự gõ máu = 999999 | ❌ |
| Uống bình hồi máu | ✅ |
| Bị quái vật đánh | ✅ |
| Hồi máu vượt quá tối đa | ❌ |

## Code không đóng gói — dễ bị phá

\`\`\`python run
class NguoiChoi:
    def __init__(self):
        self.mau = 100

p = NguoiChoi()
p.mau = 999999      # sửa thẳng, không ai ngăn được!
print(p.mau)
\`\`\`

## Code có đóng gói

Đặt hai dấu gạch dưới \`__\` trước tên để biến thuộc tính thành **"riêng tư"**, rồi chỉ cho sửa qua phương thức:

\`\`\`python run
class NguoiChoi:
    MAU_TOI_DA = 100

    def __init__(self):
        self.__mau = 100

    def hoi_mau(self, luong):
        if luong > 0:
            self.__mau = min(self.MAU_TOI_DA, self.__mau + luong)

    def bi_danh(self, sat_thuong):
        if sat_thuong > 0:
            self.__mau = max(0, self.__mau - sat_thuong)

    def lay_mau(self):
        return self.__mau


p = NguoiChoi()
p.bi_danh(30)
p.hoi_mau(500)            # muốn hồi 500 cũng chỉ lên tối đa 100
print("Máu:", p.lay_mau())
\`\`\`

Mọi thay đổi máu đều phải đi qua \`hoi_mau\` hoặc \`bi_danh\` — nơi đã có **luật kiểm tra**.

## Liên hệ đời thật

Máy **ATM** cho bạn rút tiền qua các nút có sẵn. Bạn **không thể** mở máy ra sửa số dư tài khoản. Ngân hàng đã "đóng gói" số dư lại.

> [!TIP]
> **Chốt:** Đóng gói = gom dữ liệu và phương thức liên quan vào cùng một lớp, đồng thời **kiểm soát** cách dữ liệu được đọc và thay đổi.
`,Hy=`---
title: Kế thừa — tận dụng những gì đã có
summary: Lớp con nhận lại thuộc tính và phương thức của lớp cha, chỉ cần viết thêm phần riêng.
concept: inheritance
minutes: 7
---

## Câu hỏi mở đầu

Game có **Chiến binh, Pháp sư, Cung thủ**. Cả ba đều có tên, máu và biết di chuyển. Có cần viết lại đoạn code giống nhau **ba lần** không?

→ Không cần! Dùng **kế thừa**.

\`\`\`text
            Nhân vật
      (tên, máu, di chuyển)
       /        |        \\
 Chiến binh   Pháp sư   Cung thủ
  (đỡ đòn) (dịch chuyển) (tăng tốc)
\`\`\`

## Lớp cha và lớp con

\`\`\`python run
class NhanVat:                      # lớp CHA
    def __init__(self, ten):
        self.ten = ten
        self.mau = 100

    def di_chuyen(self):
        print(f"{self.ten} đang di chuyển")


class PhapSu(NhanVat):              # lớp CON: viết tên cha trong ngoặc
    def dich_chuyen(self):
        print(f"{self.ten} dịch chuyển tức thời! ✨")


class ChienBinh(NhanVat):
    def do_don(self):
        print(f"{self.ten} giơ khiên đỡ đòn! 🛡️")


p = PhapSu("Merlin")
p.di_chuyen()       # không viết trong PhapSu, nhưng vẫn dùng được!
p.dich_chuyen()

c = ChienBinh("Arthur")
c.di_chuyen()
c.do_don()
print(c.mau)
\`\`\`

## Câu hỏi kiểm tra

Trong lớp \`PhapSu\`, mình **không hề viết** \`di_chuyen()\`. Vậy tại sao pháp sư vẫn di chuyển được?

→ Vì \`PhapSu\` đã **kế thừa** phương thức đó từ \`NhanVat\`.

## Lợi ích

- **Viết một lần, dùng nhiều nơi**: sửa \`di_chuyen\` ở lớp cha → mọi lớp con tự cập nhật.
- **Dễ mở rộng**: muốn thêm *Sát thủ*, chỉ cần tạo lớp con mới.

> [!NOTE]
> Trong đời thật: con cái thừa hưởng đặc điểm từ bố mẹ (màu mắt, dáng người) nhưng vẫn có tài năng riêng.

> [!TIP]
> **Chốt:** Kế thừa cho phép lớp con **dùng lại** thuộc tính, phương thức của lớp cha và **phát triển thêm** đặc điểm riêng.
`,Ry=`---
title: Đa hình — cùng một lệnh, nhiều cách làm
summary: Các đối tượng khác nhau cùng nhận một lời gọi phương thức nhưng mỗi đối tượng thực hiện theo cách riêng.
concept: polymorphism
minutes: 6
---

## Câu hỏi mở đầu

Khi bạn bấm nút **Tấn công**, mọi nhân vật có làm cùng một việc không?

| Nhân vật | Cùng nhận lệnh \`tan_cong()\` | Kết quả |
| --- | --- | --- |
| ⚔️ Chiến binh | Tấn công | Vung kiếm |
| 🧙 Pháp sư | Tấn công | Tung cầu lửa |
| 🏹 Cung thủ | Tấn công | Bắn tên |

**Cùng một lệnh**, nhưng **mỗi đối tượng làm theo kiểu của mình** — đó là **đa hình** (*nhiều hình dạng*).

## Code minh họa

\`\`\`python run
class NhanVat:
    def tan_cong(self):
        print("Đấm một cái...")

class ChienBinh(NhanVat):
    def tan_cong(self):
        print("⚔️ Vung kiếm!")

class PhapSu(NhanVat):
    def tan_cong(self):
        print("🔥 Tung cầu lửa!")

class CungThu(NhanVat):
    def tan_cong(self):
        print("🏹 Bắn tên!")


doi_hinh = [ChienBinh(), PhapSu(), CungThu(), NhanVat()]

for nv in doi_hinh:
    nv.tan_cong()     # cùng một dòng lệnh
\`\`\`

Lớp con viết lại phương thức cùng tên với lớp cha — gọi là **ghi đè** (override).

## Vì sao hữu ích?

Vòng lặp \`for\` ở trên **không cần biết** ai là chiến binh, ai là pháp sư. Thêm *Sát thủ* vào đội hình? Không phải sửa vòng lặp một chữ nào!

> [!NOTE]
> Đời thật: cô giáo bảo cả lớp "**vẽ một con vật**". Cùng một yêu cầu, bạn vẽ mèo, bạn vẽ cá, bạn vẽ khủng long.

> [!TIP]
> **Chốt:** Đa hình cho phép các đối tượng khác nhau **phản hồi cùng một lời gọi** theo **những cách khác nhau**.
`,zy=`---
title: Trừu tượng — ẩn đi sự phức tạp
summary: Người dùng chỉ cần biết dùng chức năng gì, còn chi tiết xử lý phức tạp được giấu bên trong.
concept: abstraction
minutes: 6
---

## Câu hỏi mở đầu

Để nhân vật **nhảy**, bạn làm gì? → Nhấn phím **Space**.

Bạn có phải tự tính trọng lực, vận tốc, độ cao, thời gian tiếp đất không? → **Không!**

| Người chơi thấy | Chương trình làm bên trong |
| --- | --- |
| Nhấn Space để nhảy | Kiểm tra đang đứng trên đất |
| | Tính vận tốc bật lên |
| | Áp dụng trọng lực |
| | Chạy hoạt ảnh nhảy |
| | Kiểm tra va chạm khi rơi |

## Code minh họa

\`\`\`python run
class NguoiChoi:
    def __init__(self):
        self.tren_mat_dat = True

    # ----- Phần "bên trong", người dùng không cần biết -----
    def _kiem_tra_mat_dat(self):
        return self.tren_mat_dat

    def _tinh_van_toc(self):
        print("  ...tính vận tốc bật lên")

    def _ap_dung_trong_luc(self):
        print("  ...kéo xuống bằng trọng lực")

    def _chay_hoat_anh(self):
        print("  ...phát hoạt ảnh nhảy")

    # ----- Phần người dùng thấy: chỉ MỘT lệnh -----
    def nhay(self):
        if self._kiem_tra_mat_dat():
            print("Nhảy!")
            self._tinh_van_toc()
            self._ap_dung_trong_luc()
            self._chay_hoat_anh()


p = NguoiChoi()
p.nhay()      # chỉ cần biết dòng này
\`\`\`

Dấu \`_\` ở đầu tên là quy ước của Python: "*đây là đồ dùng nội bộ, bên ngoài đừng gọi*".

## Phân biệt với Đóng gói

Hai tính chất này dễ nhầm nhất:

| Đóng gói 🔒 | Trừu tượng 🎮 |
| --- | --- |
| Kiểm soát quyền **thay đổi dữ liệu** | **Giấu chi tiết** xử lý phức tạp |
| "Tôi được phép sửa những gì?" | "Tôi cần biết gì để sử dụng?" |
| Không được tự sửa số dư ATM | Chỉ cần biết bấm nút để rút tiền |

> [!NOTE]
> Đời thật: bạn bấm điều khiển TV để chuyển kênh mà không cần biết mạch điện bên trong hoạt động ra sao.

> [!TIP]
> **Chốt:** Trừu tượng = tập trung vào **chức năng cần thiết**, ẩn đi **chi tiết phức tạp** bên trong.
`,Vy=`---
title: Tổng kết và minigame đoán tính chất
summary: Bảng tóm tắt 4 tính chất OOP, câu thần chú dễ nhớ và 8 tình huống để tự kiểm tra.
concept: project
minutes: 6
---

## Bảng ghi vở

| Tính chất | Tiếng Anh | Từ khóa | Ví dụ trong game |
| --- | --- | --- | --- |
| 🔒 Đóng gói | Encapsulation | Bảo vệ | Máu chỉ đổi qua hồi máu / bị đánh |
| 🧬 Kế thừa | Inheritance | Tái sử dụng | Pháp sư kế thừa Nhân vật |
| 🎭 Đa hình | Polymorphism | Linh hoạt | Cùng tấn công, mỗi lớp một kiểu |
| 🎮 Trừu tượng | Abstraction | Đơn giản hóa | Nhấn Space là nhảy |

## Câu thần chú

> **Đóng gói để bảo vệ – Kế thừa để tái sử dụng – Đa hình để linh hoạt – Trừu tượng để đơn giản hóa.**

## Ghép cả 4 trong một chương trình

\`\`\`python run
class NhanVat:                                  # trừu tượng: người dùng chỉ cần gọi hanh_dong()
    def __init__(self, ten):
        self.ten = ten
        self.__mau = 100                        # đóng gói

    def bi_danh(self, n):
        self.__mau = max(0, self.__mau - n)

    def lay_mau(self):
        return self.__mau

    def tan_cong(self):
        return "đấm"

    def hanh_dong(self):
        print(f"{self.ten} {self.tan_cong()} (máu {self.lay_mau()})")


class ChienBinh(NhanVat):                       # kế thừa
    def tan_cong(self):                         # đa hình
        return "vung kiếm ⚔️"


class PhapSu(NhanVat):
    def tan_cong(self):
        return "tung phép 🔥"


doi = [ChienBinh("Arthur"), PhapSu("Merlin")]
doi[1].bi_danh(25)
for nv in doi:
    nv.hanh_dong()
\`\`\`

## Minigame: giơ ngón tay!

**1** = Đóng gói · **2** = Kế thừa · **3** = Đa hình · **4** = Trừu tượng

| # | Tình huống | Đáp án |
| --- | --- | --- |
| 1 | Chó và mèo đều có ăn, ngủ nhờ lớp *Động vật*. | 2 |
| 2 | Gọi \`keu()\`: chó "gâu gâu", mèo "meo meo". | 3 |
| 3 | Học sinh không tự sửa được điểm trên hệ thống nhà trường. | 1 |
| 4 | Bấm một nút để chụp ảnh, không cần hiểu camera xử lý thế nào. | 4 |
| 5 | Xe điện và xe xăng cùng *khởi động* nhưng chạy khác nhau. | 3 |
| 6 | Nhân vật chỉ tăng cấp bằng cách tích lũy kinh nghiệm. | 1 |
| 7 | Lớp *Boss* làm từ lớp *Quái vật* và có thêm chiêu đặc biệt. | 2 |
| 8 | Bấm *Lưu game* mà không cần biết dữ liệu ghi xuống ổ cứng ra sao. | 4 |

> [!TIP]
> Muốn đi sâu hơn? Sau khi vững 4 ý trên, hãy tìm hiểu thêm \`super()\`, \`@property\` và lớp trừu tượng \`ABC\` trong Python.
`,Fy=`---
title: Meet Python & the print command
summary: Why Python suits beginners, how to install it and how to print your first line.
chapter: Chapter 1 · Getting started
concept: intro
minutes: 5
---

## What is Python?

Python reads **almost like English**, with very few cryptic symbols, which makes it a great first language. People use it to automate work (rename hundreds of files, process Excel sheets), analyse data and build **AI**.

## Install in 2 minutes

1. Go to [python.org/downloads](https://www.python.org/downloads/) and download the latest version.
2. On Windows, **tick "Add Python to PATH"** during setup.
3. Open Terminal / Command Prompt and type \`python --version\` to check.

> [!TIP]
> Not ready to install? Every Python example on this site has a **Run** button that runs right in your browser. The first run takes a few seconds to load Python.

## Your first line of code

\`\`\`python run title="hello.py"
print("Hi, I'm Chí Code!")
print(2 + 3)
print("This year is", 2026)
\`\`\`

Output:

\`\`\`text
Hi, I'm Chí Code!
5
This year is 2026
\`\`\`

## Comments

A line starting with \`#\` is a note; Python skips it:

\`\`\`python run
# This is a comment
print("This line runs")  # a note at the end of a line
\`\`\`

## Reading error messages

Typos happen to everyone. Python reports the error with a **line number**:

\`\`\`python run
print("Missing quote)
\`\`\`

\`\`\`text
SyntaxError: unterminated string literal (detected at line 1)
\`\`\`

> [!NOTE]
> Read errors **from the bottom up**: the last line names the error type, the lines above show where it happened.
`,qy=`---
title: Làm quen Python & lệnh print
summary: Vì sao Python hợp cho người mới, cách cài đặt và in dòng chữ đầu tiên.
chapter: Chương 1 · Khởi động
concept: intro
minutes: 5
---

## Python là gì?

Python là ngôn ngữ lập trình đọc **gần giống tiếng Anh**, ít ký hiệu rườm rà, nên rất hợp để bắt đầu. Python được dùng để tự động hóa công việc (đổi tên hàng trăm file, xử lý Excel), phân tích dữ liệu và làm **AI**.

## Cài đặt trong 2 phút

1. Vào [python.org/downloads](https://www.python.org/downloads/) tải bản mới nhất.
2. Khi cài trên Windows, **nhớ tích ô "Add Python to PATH"**.
3. Mở Terminal / Command Prompt, gõ \`python --version\` để kiểm tra.

> [!TIP]
> Chưa muốn cài? Mọi ví dụ Python trên trang này đều có nút **Chạy thử** — bấm là chạy ngay trên trình duyệt. Lần đầu sẽ mất vài giây để tải trình chạy Python.

## Dòng code đầu tiên

\`\`\`python run title="hello.py"
print("Xin chào, mình là Chí Code!")
print(2 + 3)
print("Năm nay là", 2026)
\`\`\`

Kết quả:

\`\`\`text
Xin chào, mình là Chí Code!
5
Năm nay là 2026
\`\`\`

## Chú thích

Dòng bắt đầu bằng \`#\` là ghi chú, Python bỏ qua:

\`\`\`python run
# Đây là ghi chú
print("Dòng này chạy")  # ghi chú cuối dòng
\`\`\`

## Đọc thông báo lỗi

Gõ sai là chuyện bình thường. Python sẽ báo lỗi kèm **số dòng**:

\`\`\`python run
print("Thiếu dấu nháy)
\`\`\`

\`\`\`text
SyntaxError: unterminated string literal (detected at line 1)
\`\`\`

> [!NOTE]
> Đọc lỗi từ **dòng cuối lên**: dòng cuối cho biết loại lỗi, các dòng trên chỉ ra lỗi nằm ở đâu.
`,Wy='---\ntitle: Variables, data types & input\nsummary: Store data in variables, tell strings from numbers and ask the user for input.\nchapter: Chapter 1 · Getting started\nconcept: variables\nminutes: 7\n---\n\n## Creating variables\n\nIn Python you just pick a name and use `=`. No extra keyword needed:\n\n```python run\nname = "Minh"\nage = 13\nheight = 1.55\nis_studying = True\n\nprint(name, age, height, is_studying)\n```\n\n> [!TIP]\n> Python variable names are lowercase joined with underscores: `average_score`, `item_count`. This style is called **snake_case**.\n\n## Basic data types\n\n| Type | Example | Meaning |\n| --- | --- | --- |\n| `str` | `"Hello"` | text |\n| `int` | `42` | whole number |\n| `float` | `9.5` | decimal number |\n| `bool` | `True`, `False` | true / false |\n| `list` | `[1, 2, 3]` | a list |\n\nCheck a type with `type()`:\n\n```python run\nprint(type("Chí"))   # <class \'str\'>\nprint(type(9.5))     # <class \'float\'>\n```\n\n## f-strings: put variables in a sentence\n\nAdd `f` before the quote and put variables inside `{}`:\n\n```python run\nname = "Hạnh"\nscore = 9\nprint(f"{name} scored {score} points!")\n```\n\n## Asking the user with input()\n\n```python run\nname = input("What\'s your name? ")\nprint(f"Hi {name}!")\n```\n\n> [!WARN]\n> `input()` **always returns a string**. Convert it before doing maths:\n> `age = int(input("How old are you? "))`\n\n```python run\nbirth_year = int(input("What year were you born? "))\nprint(f"In 2026 you are {2026 - birth_year}")\n```\n\n## Handy operators\n\n| Operation | Example | Result |\n| --- | --- | --- |\n| Add, subtract, multiply | `3 + 2 * 4` | `11` |\n| Divide | `7 / 2` | `3.5` |\n| Floor divide | `7 // 2` | `3` |\n| Remainder | `7 % 2` | `1` |\n| Power | `2 ** 3` | `8` |\n',Gy='---\ntitle: Biến, kiểu dữ liệu & input\nsummary: Lưu dữ liệu vào biến, phân biệt chuỗi/số và hỏi người dùng nhập vào.\nchapter: Chương 1 · Khởi động\nconcept: variables\nminutes: 7\n---\n\n## Tạo biến\n\nTrong Python, chỉ cần đặt tên và dùng dấu `=`. Không cần từ khóa gì thêm:\n\n```python run\nten = "Minh"\ntuoi = 13\nchieu_cao = 1.55\ndang_hoc = True\n\nprint(ten, tuoi, chieu_cao, dang_hoc)\n```\n\n> [!TIP]\n> Tên biến Python viết thường, nối bằng dấu gạch dưới: `diem_trung_binh`, `so_luong`. Cách này gọi là **snake_case**.\n\n## Các kiểu dữ liệu cơ bản\n\n| Kiểu | Ví dụ | Ý nghĩa |\n| --- | --- | --- |\n| `str` | `"Xin chào"` | chuỗi chữ |\n| `int` | `42` | số nguyên |\n| `float` | `9.5` | số thực (có phần thập phân) |\n| `bool` | `True`, `False` | đúng / sai |\n| `list` | `[1, 2, 3]` | danh sách |\n\nKiểm tra kiểu bằng `type()`:\n\n```python run\nprint(type("Chí"))   # <class \'str\'>\nprint(type(9.5))     # <class \'float\'>\n```\n\n## f-string: chèn biến vào câu\n\nThêm chữ `f` trước dấu nháy và đặt biến trong `{}`:\n\n```python run\nten = "Hạnh"\ndiem = 9\nprint(f"Bạn {ten} được {diem} điểm!")\n```\n\n## Hỏi người dùng với input()\n\n```python run\nten = input("Bạn tên gì? ")\nprint(f"Chào {ten}!")\n```\n\n> [!WARN]\n> `input()` **luôn trả về chuỗi**. Muốn tính toán phải đổi sang số:\n> `tuoi = int(input("Bạn bao nhiêu tuổi? "))`\n\n```python run\nnam_sinh = int(input("Bạn sinh năm nào? "))\nprint(f"Năm 2026 bạn {2026 - nam_sinh} tuổi")\n```\n\n## Phép toán hay dùng\n\n| Phép | Ví dụ | Kết quả |\n| --- | --- | --- |\n| Cộng, trừ, nhân | `3 + 2 * 4` | `11` |\n| Chia | `7 / 2` | `3.5` |\n| Chia lấy nguyên | `7 // 2` | `3` |\n| Chia lấy dư | `7 % 2` | `1` |\n| Lũy thừa | `2 ** 3` | `8` |\n',$y='---\ntitle: Strings — working with text\nsummary: Slice, join, search, replace and format strings — things you\'ll do every day.\nchapter: Chapter 1 · Getting started\nconcept: strings\nminutes: 8\n---\n\n## A string is a sequence of characters\n\nStrings go inside single `\'...\'` or double `"..."` quotes. Each character has an **index** (position), starting at **0**:\n\n```text\n C   h   í   C   o   d   e\n 0   1   2   3   4   5   6\n-7  -6  -5  -4  -3  -2  -1\n```\n\n```python run\nname = "ChíCode"\nprint(name[0])    # C  — first character\nprint(name[-1])   # e  — last character (counting back)\nprint(len(name))  # 7  — length\n```\n\n## Slicing\n\n`text[start:end]` takes characters from `start` up to **but not including** `end`:\n\n```python run\ns = "Learning Python"\nprint(s[0:8])    # Learning\nprint(s[9:])     # Python  (blank = to the end)\nprint(s[:5])     # Learn\nprint(s[::-1])   # reversed\n```\n\n## Handy methods\n\n| Method | Does | Example → result |\n| --- | --- | --- |\n| `upper()` / `lower()` | upper / lower case | `"abc".upper()` → `"ABC"` |\n| `title()` | capitalise each word | `"chí code".title()` → `"Chí Code"` |\n| `strip()` | trim spaces at both ends | `"  hi ".strip()` → `"hi"` |\n| `replace(a, b)` | swap a for b | `"cat".replace("c", "b")` → `"bat"` |\n| `split()` | split into a list | `"a b c".split()` → `[\'a\',\'b\',\'c\']` |\n| `join(list)` | join a list into a string | `"-".join([\'a\',\'b\'])` → `"a-b"` |\n| `find(x)` | first position of x | `"hello".find("l")` → `2` |\n| `count(x)` | how many times x appears | `"banana".count("a")` → `3` |\n| `startswith(x)` | starts with x? | `"python".startswith("py")` → `True` |\n\n```python run\nline = "  i just code, the rest is up to you  "\nline = line.strip()\nprint(line.title())\nprint(line.count("o"), "letter o\'s")\nprint(line.replace("code", "CODE"))\nwords = line.split()\nprint(len(words), "words")\n```\n\n> [!NOTE]\n> Strings **can\'t be changed in place**: `s[0] = "X"` is an error. Methods like `upper()` return a **new string**, so reassign it: `s = s.upper()`.\n\n## Advanced f-strings\n\n```python run\nprice = 1250000\nscore = 8.6666\nprint(f"Price: {price:,}")        # thousands separator\nprint(f"Score: {score:.1f}")      # 1 decimal place\nprint(f"[{\'Chí\':^10}]")           # centred in 10 spaces\n```\n\n## Looping over characters\n\n```python run\npassword = "ChiCode2026"\nhas_digit = any(c.isdigit() for c in password)\nhas_upper = any(c.isupper() for c in password)\nprint("Strong!" if len(password) >= 8 and has_digit and has_upper else "Weak password")\n```\n\n> [!TIP]\n> `"code" in "Ông Bạn Chí Code".lower()` returns `True` — the quickest way to check whether a string contains some text.\n',Ky='---\ntitle: Chuỗi (string) — làm việc với chữ\nsummary: Cắt, ghép, tìm, thay thế và định dạng chuỗi — những việc bạn sẽ làm mỗi ngày.\nchapter: Chương 1 · Khởi động\nconcept: strings\nminutes: 8\n---\n\n## Chuỗi là một dãy ký tự\n\nChuỗi đặt trong nháy đơn `\'...\'` hoặc nháy kép `"..."`. Mỗi ký tự có một **chỉ số** (vị trí), bắt đầu từ **0**:\n\n```text\n C   h   í   C   o   d   e\n 0   1   2   3   4   5   6\n-7  -6  -5  -4  -3  -2  -1\n```\n\n```python run\nten = "ChíCode"\nprint(ten[0])    # C  — ký tự đầu\nprint(ten[-1])   # e  — ký tự cuối (đếm ngược)\nprint(len(ten))  # 7  — độ dài\n```\n\n## Cắt chuỗi (slicing)\n\nCú pháp `chuoi[bat_dau:ket_thuc]` lấy từ vị trí `bat_dau` đến **trước** `ket_thuc`:\n\n```python run\ns = "Lập trình Python"\nprint(s[0:9])    # Lập trình\nprint(s[10:])    # Python  (bỏ trống = đến hết)\nprint(s[:3])     # Lập\nprint(s[::-1])   # đảo ngược chuỗi\n```\n\n## Các phương thức hay dùng\n\n| Phương thức | Tác dụng | Ví dụ → kết quả |\n| --- | --- | --- |\n| `upper()` / `lower()` | viết hoa / thường | `"abc".upper()` → `"ABC"` |\n| `title()` | viết hoa chữ đầu mỗi từ | `"chí code".title()` → `"Chí Code"` |\n| `strip()` | bỏ khoảng trắng 2 đầu | `"  hi ".strip()` → `"hi"` |\n| `replace(a, b)` | thay a bằng b | `"mèo".replace("m", "k")` → `"kèo"` |\n| `split()` | tách thành danh sách | `"a b c".split()` → `[\'a\',\'b\',\'c\']` |\n| `join(ds)` | nối danh sách thành chuỗi | `"-".join([\'a\',\'b\'])` → `"a-b"` |\n| `find(x)` | vị trí xuất hiện đầu tiên | `"hello".find("l")` → `2` |\n| `count(x)` | đếm số lần xuất hiện | `"banana".count("a")` → `3` |\n| `startswith(x)` | có bắt đầu bằng x không | `"python".startswith("py")` → `True` |\n\n```python run\ncau = "  ông bạn chỉ code, còn lại bạn tự làm nhé  "\ncau = cau.strip()\nprint(cau.title())\nprint(cau.count("bạn"), "lần chữ \'bạn\'")\nprint(cau.replace("code", "CODE"))\ntu = cau.split()\nprint(len(tu), "từ")\n```\n\n> [!NOTE]\n> Chuỗi **không thể sửa trực tiếp**: `s[0] = "X"` sẽ báo lỗi. Các phương thức như `upper()` đều tạo ra **chuỗi mới**, nên phải gán lại: `s = s.upper()`.\n\n## f-string nâng cao\n\n```python run\ngia = 1250000\ndiem = 8.6666\nprint(f"Giá: {gia:,}đ")          # thêm dấu phân cách nghìn\nprint(f"Điểm: {diem:.1f}")       # làm tròn 1 chữ số\nprint(f"[{\'Chí\':^10}]")          # căn giữa trong 10 ô\n```\n\n## Duyệt từng ký tự và kiểm tra\n\n```python run\nmat_khau = "ChiCode2026"\nco_so = any(c.isdigit() for c in mat_khau)\nco_hoa = any(c.isupper() for c in mat_khau)\nprint("Đủ mạnh!" if len(mat_khau) >= 8 and co_so and co_hoa else "Mật khẩu yếu")\n```\n\n> [!TIP]\n> `"code" in "Ông bạn Chí Code".lower()` trả về `True` — cách nhanh nhất để kiểm tra một chuỗi có chứa chữ nào đó không.\n',Uy=`---
title: if / elif / else
summary: Let your program make decisions — and why indentation matters so much in Python.
chapter: Chapter 2 · Control flow & functions
concept: conditions
minutes: 6
---

## The basic structure

\`\`\`python run
score = 7.5

if score >= 8:
    print("Excellent")
elif score >= 6.5:
    print("Good")
elif score >= 5:
    print("Pass")
else:
    print("Keep trying")
\`\`\`

Three things to remember:

1. \`if\`, \`elif\` and \`else\` lines always end with a **colon** \`:\`.
2. The lines inside must be **indented by 4 spaces**.
3. Python checks from the top and stops at the first true condition.

> [!WARN]
> Python uses **indentation** instead of curly braces. One space off and you get an \`IndentationError\`. Let your editor indent with the Tab key.

## Comparisons

| Symbol | Meaning |
| --- | --- |
| \`==\` | equal |
| \`!=\` | not equal |
| \`>\`, \`<\`, \`>=\`, \`<=\` | greater, less… |
| \`in\` | is it inside a list/string |

\`\`\`python run
favourites = ["Computing", "Maths"]
if "Computing" in favourites:
    print("A true coder!")
\`\`\`

## and, or, not

Python uses **words** instead of symbols, so it reads like English:

\`\`\`python run
age = 15
has_ticket = True

if age >= 13 and has_ticket:
    print("Welcome to the cinema!")

if not has_ticket:
    print("Please buy a ticket first")
\`\`\`

## Small example: odd or even

\`\`\`python run
n = int(input("Enter a number: "))
if n % 2 == 0:
    print(f"{n} is even")
else:
    print(f"{n} is odd")
\`\`\`

> [!TIP]
> One-line version: \`result = "Pass" if score >= 5 else "Fail"\`
`,Qy=`---
title: if / elif / else
summary: Chương trình biết tự quyết định — và vì sao thụt lề cực kỳ quan trọng trong Python.
chapter: Chương 2 · Điều khiển luồng & hàm
concept: conditions
minutes: 6
---

## Cấu trúc cơ bản

\`\`\`python run
diem = 7.5

if diem >= 8:
    print("Giỏi")
elif diem >= 6.5:
    print("Khá")
elif diem >= 5:
    print("Trung bình")
else:
    print("Cố gắng thêm nhé")
\`\`\`

Ba điều cần nhớ:

1. Cuối dòng \`if\`, \`elif\`, \`else\` luôn có **dấu hai chấm** \`:\`.
2. Các lệnh bên trong phải **thụt vào 4 dấu cách**.
3. Python kiểm tra từ trên xuống, gặp điều kiện đúng đầu tiên là dừng.

> [!WARN]
> Python dùng **thụt lề** thay cho dấu ngoặc nhọn. Thụt lệch một dấu cách là báo lỗi \`IndentationError\`. Hãy để trình soạn thảo tự thụt lề bằng phím Tab.

## Phép so sánh

| Ký hiệu | Nghĩa |
| --- | --- |
| \`==\` | bằng |
| \`!=\` | khác |
| \`>\`, \`<\`, \`>=\`, \`<=\` | lớn hơn, nhỏ hơn… |
| \`in\` | có nằm trong danh sách/chuỗi không |

\`\`\`python run
mon_yeu_thich = ["Tin học", "Toán"]
if "Tin học" in mon_yeu_thich:
    print("Chuẩn dân code!")
\`\`\`

## and, or, not

Python dùng **chữ** thay vì ký hiệu, đọc như câu tiếng Anh:

\`\`\`python run
tuoi = 15
co_ve = True

if tuoi >= 13 and co_ve:
    print("Mời vào rạp!")

if not co_ve:
    print("Bạn cần mua vé trước")
\`\`\`

## Ví dụ nhỏ: kiểm tra chẵn lẻ

\`\`\`python run
so = int(input("Nhập một số: "))
if so % 2 == 0:
    print(f"{so} là số chẵn")
else:
    print(f"{so} là số lẻ")
\`\`\`

> [!TIP]
> Viết gọn trên một dòng: \`ket_qua = "Đạt" if diem >= 5 else "Chưa đạt"\`
`,Xy=`---
title: for, while & range
summary: Repeat work with for and while, and count with range().
chapter: Chapter 2 · Control flow & functions
concept: loops
minutes: 7
---

## for with range()

\`range(a, b)\` makes numbers from \`a\` up to **but not including** \`b\`:

\`\`\`python run
for i in range(1, 6):
    print("Round", i)
\`\`\`

\`\`\`text
Round 1
Round 2
Round 3
Round 4
Round 5
\`\`\`

| Code | Numbers |
| --- | --- |
| \`range(5)\` | 0, 1, 2, 3, 4 |
| \`range(1, 6)\` | 1, 2, 3, 4, 5 |
| \`range(0, 10, 2)\` | 0, 2, 4, 6, 8 |
| \`range(5, 0, -1)\` | 5, 4, 3, 2, 1 |

> [!NOTE]
> \`range\` **excludes the end number**. To count to 10, write \`range(1, 11)\`.

## for over lists and strings

\`\`\`python run
subjects = ["Maths", "Literature", "Computing"]
for subject in subjects:
    print("Today we study", subject)

for letter in "CODE":
    print(letter)
\`\`\`

## while: repeat while a condition is true

\`\`\`python run
money = 100000
days = 0
while money >= 30000:
    money -= 30000
    days += 1
print(f"Enough for {days} days, {money} left")
\`\`\`

## break and continue

\`\`\`python run
while True:
    password = input("Enter password: ")
    if password == "chicode":
        print("Correct, come in!")
        break
    print("Wrong, try again")
\`\`\`

- \`break\`: leave the loop immediately.
- \`continue\`: skip the rest of this round.

## Example: sum 1 to 100

\`\`\`python run
total = 0
for i in range(1, 101):
    total += i
print(total)  # 5050
\`\`\`

> [!TIP]
> Python has a built-in \`sum()\`: \`print(sum(range(1, 101)))\` gives the same result in one line.
`,Jy=`---
title: Vòng lặp for, while & range
summary: Lặp lại công việc với for và while, đếm số bằng range().
chapter: Chương 2 · Điều khiển luồng & hàm
concept: loops
minutes: 7
---

## for với range()

\`range(a, b)\` tạo dãy số từ \`a\` đến **trước** \`b\`:

\`\`\`python run
for i in range(1, 6):
    print("Lần", i)
\`\`\`

\`\`\`text
Lần 1
Lần 2
Lần 3
Lần 4
Lần 5
\`\`\`

| Viết | Dãy số |
| --- | --- |
| \`range(5)\` | 0, 1, 2, 3, 4 |
| \`range(1, 6)\` | 1, 2, 3, 4, 5 |
| \`range(0, 10, 2)\` | 0, 2, 4, 6, 8 |
| \`range(5, 0, -1)\` | 5, 4, 3, 2, 1 |

> [!NOTE]
> \`range\` **không lấy số cuối**. Muốn đếm đến 10 thì viết \`range(1, 11)\`.

## for duyệt danh sách và chuỗi

\`\`\`python run
mon_hoc = ["Toán", "Văn", "Tin học"]
for mon in mon_hoc:
    print("Hôm nay học", mon)

for chu in "CODE":
    print(chu)
\`\`\`

## while: lặp khi điều kiện còn đúng

\`\`\`python run
tien = 100000
so_ngay = 0
while tien >= 30000:
    tien -= 30000
    so_ngay += 1
print(f"Đủ tiêu {so_ngay} ngày, dư {tien}đ")
\`\`\`

## break và continue

\`\`\`python run
while True:
    mat_khau = input("Nhập mật khẩu: ")
    if mat_khau == "chicode":
        print("Đúng rồi, mời vào!")
        break
    print("Sai rồi, thử lại nhé")
\`\`\`

- \`break\`: thoát khỏi vòng lặp ngay.
- \`continue\`: bỏ qua phần còn lại của lượt này.

## Ví dụ: tính tổng 1 đến 100

\`\`\`python run
tong = 0
for i in range(1, 101):
    tong += i
print(tong)  # 5050
\`\`\`

> [!TIP]
> Python có sẵn hàm \`sum()\`: \`print(sum(range(1, 101)))\` cho cùng kết quả trong một dòng.
`,Yy=`---
title: Functions with def
summary: Create your own commands with def, pass parameters and return results.
chapter: Chapter 2 · Control flow & functions
concept: functions
minutes: 7
---

## Defining a function

\`\`\`python run
def greet():
    print("Hello!")
    print("Have fun learning!")

greet()
greet()
\`\`\`

Like \`if\`, the \`def\` line ends with \`:\` and the body is indented.

## Parameters and default values

\`\`\`python run
def say_hi(name, wish="have fun"):
    print(f"Hi {name}, {wish}!")

say_hi("Minh")
say_hi("Hạnh", "good luck in the exam")
\`\`\`

\`wish\` has a default value, so you can leave it out.

## return: give back a result

\`\`\`python run
def total_price(price, quantity):
    return price * quantity

total = total_price(25000, 3)
print(f"Total: {total}")
\`\`\`

> [!NOTE]
> A function without \`return\` gives back \`None\` (meaning "nothing").

## Returning several values

Python can return several values at once — very handy:

\`\`\`python run
def stats(numbers):
    return min(numbers), max(numbers), sum(numbers) / len(numbers)

low, high, avg = stats([7, 9, 5.5, 8])
print(f"Lowest {low}, highest {high}, average {avg}")
\`\`\`

## Example: bill splitter

\`\`\`python run
def split_bill(total, people):
    each = total / people
    return round(each)

print(split_bill(350000, 4))  # 87500
\`\`\`

> [!TIP]
> Each function should do **one job** and be named with a verb: \`calculate_total\`, \`check_password\`. Your code becomes much easier to read and fix.
`,Zy=`---
title: Hàm với def
summary: Tự tạo "lệnh riêng" bằng def, truyền tham số và trả kết quả với return.
chapter: Chương 2 · Điều khiển luồng & hàm
concept: functions
minutes: 7
---

## Tạo hàm bằng def

\`\`\`python run
def chao_hoi():
    print("Xin chào!")
    print("Chúc bạn học vui!")

chao_hoi()
chao_hoi()
\`\`\`

Giống \`if\`, dòng \`def\` kết thúc bằng dấu \`:\` và thân hàm phải thụt lề.

## Tham số và giá trị mặc định

\`\`\`python run
def chao(ten, loi_chuc="học vui"):
    print(f"Chào {ten}, chúc bạn {loi_chuc}!")

chao("Minh")
chao("Hạnh", "thi tốt")
\`\`\`

\`loi_chuc\` có giá trị mặc định nên khi gọi có thể bỏ qua.

## return: trả kết quả

\`\`\`python run
def tinh_tien(gia, so_luong):
    return gia * so_luong

tong = tinh_tien(25000, 3)
print(f"Tổng: {tong}đ")
\`\`\`

> [!NOTE]
> Hàm không có \`return\` sẽ trả về \`None\` (nghĩa là "không có gì").

## Trả về nhiều giá trị

Python cho phép trả nhiều giá trị một lúc, rất tiện:

\`\`\`python run
def thong_ke(danh_sach):
    return min(danh_sach), max(danh_sach), sum(danh_sach) / len(danh_sach)

thap, cao, tb = thong_ke([7, 9, 5.5, 8])
print(f"Thấp nhất {thap}, cao nhất {cao}, trung bình {tb}")
\`\`\`

## Ví dụ: máy tính chia tiền

\`\`\`python run
def chia_tien(tong_tien, so_nguoi):
    moi_nguoi = tong_tien / so_nguoi
    return round(moi_nguoi)

print(chia_tien(350000, 4))  # 87500
\`\`\`

> [!TIP]
> Mỗi hàm chỉ nên làm **một việc** và đặt tên bằng động từ: \`tinh_tong\`, \`kiem_tra_mat_khau\`. Code sẽ dễ đọc và dễ sửa hơn rất nhiều.
`,n0=`---
title: Lists
summary: Keep many values in one variable — add, remove, sort and loop over lists.
chapter: Chapter 3 · Data structures
concept: lists
minutes: 8
---

## What is a list?

A list is like a **shopping list**: several items in order, easy to add to or remove from. Write it in square brackets \`[ ]\`, items separated by commas:

\`\`\`python run
subjects = ["Maths", "Literature", "Computing"]
scores = [8, 9.5, 7, 10]
mixed = ["Chí", 13, True]   # mixed types are fine

print(subjects[0])     # Maths
print(scores[-1])      # 10
print(len(subjects))   # 3
\`\`\`

Indexing and slicing work exactly like strings: \`scores[1:3]\` → \`[9.5, 7]\`.

## Add, change, remove

\`\`\`python run
items = ["Maths", "Literature"]
items.append("Computing")       # add to the end
items.insert(0, "English")      # insert at position 0
items[1] = "Advanced Maths"     # change an item
items.remove("Literature")      # remove by value
last = items.pop()              # take out & remove the last item
print(items, "| just removed:", last)
\`\`\`

| Method | Does |
| --- | --- |
| \`append(x)\` | add x to the end |
| \`insert(i, x)\` | insert x at position i |
| \`remove(x)\` | remove the first item equal to x |
| \`pop()\` / \`pop(i)\` | take out the last / i-th item |
| \`sort()\` | sort ascending (\`reverse=True\` for descending) |
| \`reverse()\` | reverse the order |
| \`index(x)\` | position of x |
| \`count(x)\` | how many times x appears |

> [!NOTE]
> Unlike strings, lists **can be changed in place** (they're *mutable*). \`items.sort()\` changes \`items\` and returns \`None\`; \`sorted(items)\` returns a new sorted list.

## Built-in functions for number lists

\`\`\`python run
scores = [7, 9.5, 6, 8, 10]
print("Highest:", max(scores))
print("Lowest:", min(scores))
print("Total:", sum(scores))
print("Average:", round(sum(scores) / len(scores), 2))
print("Ascending:", sorted(scores))
print("Any 10s?", 10 in scores)
\`\`\`

## Looping over a list

\`\`\`python run
friends = ["Minh", "Hạnh", "Huân"]

for name in friends:
    print("Hi", name)

# Need the position too? Use enumerate
for i, name in enumerate(friends, start=1):
    print(f"{i}. {name}")
\`\`\`

## Nested lists (tables)

\`\`\`python run
grades = [
    ["Minh", 8, 9],
    ["Hạnh", 10, 9.5],
]
for row in grades:
    name, maths, computing = row
    print(f"{name}: average = {(maths + computing) / 2}")
\`\`\`

> [!WARN]
> \`b = a\` does **not** copy a list — it just gives the same list a second name, so changing \`b\` changes \`a\`. For an independent copy, use \`b = a.copy()\`.
`,e0=`---
title: List — danh sách
summary: Lưu nhiều giá trị trong một biến, thêm, xóa, sắp xếp và duyệt danh sách.
chapter: Chương 3 · Cấu trúc dữ liệu
concept: lists
minutes: 8
---

## List là gì?

List giống một **danh sách đi chợ**: nhiều món xếp theo thứ tự, thêm bớt thoải mái. Viết trong ngoặc vuông \`[ ]\`, các phần tử cách nhau bởi dấu phẩy:

\`\`\`python run
mon_hoc = ["Toán", "Văn", "Tin học"]
diem = [8, 9.5, 7, 10]
hon_hop = ["Chí", 13, True]   # chứa nhiều kiểu cũng được

print(mon_hoc[0])     # Toán
print(diem[-1])       # 10
print(len(mon_hoc))   # 3
\`\`\`

Chỉ số và cắt (slicing) giống hệt chuỗi: \`diem[1:3]\` → \`[9.5, 7]\`.

## Thêm, sửa, xóa

\`\`\`python run
ds = ["Toán", "Văn"]
ds.append("Tin học")       # thêm vào cuối
ds.insert(0, "Anh")        # chèn vào vị trí 0
ds[1] = "Toán nâng cao"    # sửa phần tử
ds.remove("Văn")           # xóa theo giá trị
cuoi = ds.pop()            # lấy ra & xóa phần tử cuối
print(ds, "| vừa lấy ra:", cuoi)
\`\`\`

| Phương thức | Tác dụng |
| --- | --- |
| \`append(x)\` | thêm x vào cuối |
| \`insert(i, x)\` | chèn x vào vị trí i |
| \`remove(x)\` | xóa phần tử có giá trị x (đầu tiên) |
| \`pop()\` / \`pop(i)\` | lấy ra và xóa phần tử cuối / thứ i |
| \`sort()\` | sắp xếp tăng dần (thêm \`reverse=True\` để giảm dần) |
| \`reverse()\` | đảo ngược thứ tự |
| \`index(x)\` | vị trí của x |
| \`count(x)\` | số lần x xuất hiện |

> [!NOTE]
> Khác chuỗi, list **sửa trực tiếp được** (gọi là *mutable*). \`ds.sort()\` sửa luôn \`ds\` và trả về \`None\`, còn \`sorted(ds)\` tạo ra list mới đã sắp xếp.

## Các hàm có sẵn cho list số

\`\`\`python run
diem = [7, 9.5, 6, 8, 10]
print("Cao nhất:", max(diem))
print("Thấp nhất:", min(diem))
print("Tổng:", sum(diem))
print("Trung bình:", round(sum(diem) / len(diem), 2))
print("Tăng dần:", sorted(diem))
print("Có điểm 10?", 10 in diem)
\`\`\`

## Duyệt list

\`\`\`python run
ban_be = ["Minh", "Hạnh", "Huân"]

for ten in ban_be:
    print("Chào", ten)

# Cần cả vị trí lẫn giá trị: dùng enumerate
for i, ten in enumerate(ban_be, start=1):
    print(f"{i}. {ten}")
\`\`\`

## List lồng nhau (bảng)

\`\`\`python run
bang_diem = [
    ["Minh", 8, 9],
    ["Hạnh", 10, 9.5],
]
for hang in bang_diem:
    ten, toan, tin = hang
    print(f"{ten}: TB = {(toan + tin) / 2}")
\`\`\`

> [!WARN]
> \`b = a\` **không** sao chép list mà chỉ đặt thêm một cái tên cho cùng một list — sửa \`b\` thì \`a\` cũng đổi theo. Muốn bản sao độc lập, dùng \`b = a.copy()\`.
`,t0=`---
title: Tuples & Sets
summary: Tuples — "locked" lists that can't change; sets — collections with no duplicates.
chapter: Chapter 3 · Data structures
concept: tuples-sets
minutes: 6
---

## Tuples: lists that don't change

Tuples use round brackets \`( )\`. You read them like lists, but you **can't add, change or remove** items. Use them for fixed data: coordinates, dates, RGB colours.

\`\`\`python run
point = (10, 20)
blue = (14, 165, 233)
print(point[0], blue)

# point[0] = 5   # ❌ TypeError: tuples can't be changed
\`\`\`

### Unpacking

\`\`\`python run
x, y = (3, 7)
print(x, y)

# Swap two variables in one line
a, b = 1, 2
a, b = b, a
print(a, b)   # 2 1
\`\`\`

> [!TIP]
> When a function does \`return a, b\`, it actually returns a **tuple**. That's why you can write \`low, high = stats(numbers)\`.

## Sets: no duplicates

Sets use curly braces \`{ }\`. Each value appears **only once** and there's **no order**:

\`\`\`python run
class_list = ["Minh", "Hạnh", "Minh", "Huân", "Hạnh"]
unique = set(class_list)
print(unique)
print(len(unique), "different students")
\`\`\`

\`\`\`python run
s = {"Python", "JS"}
s.add("C++")
s.add("Python")      # already there, not added again
s.discard("JS")
print(s, "Python" in s)
\`\`\`

## Set operations

\`\`\`python run
likes_maths = {"Minh", "Hạnh", "Huân"}
likes_coding = {"Hạnh", "Huân", "Chí"}

print("Both:", likes_maths & likes_coding)          # intersection
print("At least one:", likes_maths | likes_coding)  # union
print("Only maths:", likes_maths - likes_coding)    # difference
\`\`\`

## Which one to use?

| You need | Choose |
| --- | --- |
| An ordered list that changes often | \`list\` |
| Fixed data nobody should change | \`tuple\` |
| Remove duplicates, very fast "is it in there?" checks | \`set\` |

> [!WARN]
> An empty \`{}\` is an empty **dict**, not a set. For an empty set write \`set()\`.
`,i0=`---
title: Tuple & Set
summary: Tuple — danh sách "khóa cứng" không đổi được; Set — tập hợp không trùng lặp.
chapter: Chương 3 · Cấu trúc dữ liệu
concept: tuples-sets
minutes: 6
---

## Tuple: danh sách không đổi

Tuple viết trong ngoặc tròn \`( )\`. Đọc như list, nhưng **không thêm, sửa, xóa** được. Dùng cho dữ liệu cố định: tọa độ, ngày tháng, màu RGB.

\`\`\`python run
toa_do = (10, 20)
mau_xanh = (14, 165, 233)
print(toa_do[0], mau_xanh)

# toa_do[0] = 5   # ❌ TypeError: tuple không sửa được
\`\`\`

### Gán nhiều biến cùng lúc (unpacking)

\`\`\`python run
x, y = (3, 7)
print(x, y)

# Đổi chỗ hai biến chỉ trong 1 dòng
a, b = 1, 2
a, b = b, a
print(a, b)   # 2 1
\`\`\`

> [!TIP]
> Khi một hàm \`return a, b\`, thực chất nó trả về một **tuple**. Đó là lý do bạn viết được \`thap, cao = thong_ke(ds)\`.

## Set: tập hợp không trùng lặp

Set viết trong ngoặc nhọn \`{ }\`. Mỗi giá trị chỉ xuất hiện **một lần** và **không có thứ tự**:

\`\`\`python run
lop = ["Minh", "Hạnh", "Minh", "Huân", "Hạnh"]
khong_trung = set(lop)
print(khong_trung)
print("Có", len(khong_trung), "bạn khác nhau")
\`\`\`

\`\`\`python run
s = {"Python", "JS"}
s.add("C++")
s.add("Python")      # đã có rồi, không thêm nữa
s.discard("JS")
print(s, "Python" in s)
\`\`\`

## Phép toán tập hợp

\`\`\`python run
thich_toan = {"Minh", "Hạnh", "Huân"}
thich_tin = {"Hạnh", "Huân", "Chí"}

print("Thích cả hai:", thich_toan & thich_tin)     # giao
print("Thích ít nhất 1 môn:", thich_toan | thich_tin)  # hợp
print("Chỉ thích Toán:", thich_toan - thich_tin)   # hiệu
\`\`\`

## Khi nào dùng gì?

| Cần | Chọn |
| --- | --- |
| Danh sách có thứ tự, hay thay đổi | \`list\` |
| Dữ liệu cố định, không muốn ai sửa | \`tuple\` |
| Loại trùng lặp, kiểm tra "có trong đó không" thật nhanh | \`set\` |

> [!WARN]
> \`{}\` rỗng là **dict** rỗng, không phải set. Muốn set rỗng phải viết \`set()\`.
`,a0=`---
title: Dictionaries
summary: Store data as "key: value" pairs for lookups as quick as a real dictionary.
chapter: Chapter 3 · Data structures
concept: dicts
minutes: 8
---

## Looking things up

In a real dictionary you look up a **word** (key) to get its **meaning** (value). Python dictionaries work the same way, written \`{key: value}\`:

\`\`\`python run
student = {
    "name": "Minh",
    "age": 13,
    "class": "7A",
}
print(student["name"])       # Minh
print(len(student))          # 3 pairs
\`\`\`

Instead of remembering "position 0 is the name, 1 is the age" like a list, you ask for the information **by name**.

## Add, change, remove

\`\`\`python run
st = {"name": "Minh", "age": 13}
st["age"] = 14                 # change
st["favourite"] = "Coding"     # add a new key
del st["name"]                 # remove
print(st)
\`\`\`

## Safe reading with get()

\`\`\`python run
st = {"name": "Hạnh"}
# print(st["age"])               # ❌ KeyError: no "age" key
print(st.get("age"))             # None, no error
print(st.get("age", "unknown"))  # default value
print("name" in st)              # True
\`\`\`

## Looping over a dictionary

\`\`\`python run
scores = {"Maths": 8, "Literature": 7.5, "Computing": 10}

for subject in scores:                  # keys
    print(subject)

for subject, s in scores.items():       # keys and values
    print(f"{subject}: {s}")

print("Average:", sum(scores.values()) / len(scores))
\`\`\`

| Method | Returns |
| --- | --- |
| \`keys()\` | the keys |
| \`values()\` | the values |
| \`items()\` | (key, value) pairs |
| \`get(k, d)\` | the value of k, or d if missing |
| \`pop(k)\` | take out & remove key k |
| \`update(d2)\` | merge in dict d2 |

## Example: counting words

\`\`\`python run
sentence = "learn code learn english learn drawing"
counts = {}
for word in sentence.split():
    counts[word] = counts.get(word, 0) + 1
print(counts)   # {'learn': 3, 'code': 1, ...}
\`\`\`

## A list of dicts — a "data table"

\`\`\`python run
class_list = [
    {"name": "Minh", "score": 8.5},
    {"name": "Hạnh", "score": 9.5},
    {"name": "Huân", "score": 7},
]
best = max(class_list, key=lambda s: s["score"])
print("Top score:", best["name"])
\`\`\`

> [!TIP]
> Data from the internet (APIs, JSON files) almost always looks like **dicts inside lists inside dicts**. Master dicts and you can read real-world data.

> [!NOTE]
> Keys must be **unchangeable** types (strings, numbers, tuples). A list can't be a key.
`,r0=`---
title: Dictionary — từ điển
summary: Lưu dữ liệu theo cặp "khóa: giá trị" để tra cứu nhanh như từ điển thật.
chapter: Chương 3 · Cấu trúc dữ liệu
concept: dicts
minutes: 8
---

## Tra từ điển

Từ điển Anh–Việt: tra **từ** (khóa) ra **nghĩa** (giá trị). Dictionary trong Python cũng vậy, viết bằng \`{khoa: gia_tri}\`:

\`\`\`python run
hoc_sinh = {
    "ten": "Minh",
    "tuoi": 13,
    "lop": "7A",
}
print(hoc_sinh["ten"])       # Minh
print(len(hoc_sinh))         # 3 cặp
\`\`\`

Thay vì nhớ "vị trí số 0 là tên, số 1 là tuổi" như list, bạn gọi thẳng **tên** của thông tin.

## Thêm, sửa, xóa

\`\`\`python run
hs = {"ten": "Minh", "tuoi": 13}
hs["tuoi"] = 14            # sửa
hs["mon_thich"] = "Tin"    # thêm khóa mới
del hs["ten"]              # xóa
print(hs)
\`\`\`

## Đọc an toàn với get()

\`\`\`python run
hs = {"ten": "Hạnh"}
# print(hs["tuoi"])              # ❌ KeyError vì không có khóa "tuoi"
print(hs.get("tuoi"))            # None, không báo lỗi
print(hs.get("tuoi", "chưa rõ")) # giá trị mặc định
print("ten" in hs)               # True
\`\`\`

## Duyệt dictionary

\`\`\`python run
diem = {"Toán": 8, "Văn": 7.5, "Tin": 10}

for mon in diem:                       # duyệt khóa
    print(mon)

for mon, d in diem.items():            # duyệt cả khóa lẫn giá trị
    print(f"{mon}: {d}")

print("Trung bình:", sum(diem.values()) / len(diem))
\`\`\`

| Phương thức | Trả về |
| --- | --- |
| \`keys()\` | các khóa |
| \`values()\` | các giá trị |
| \`items()\` | các cặp (khóa, giá trị) |
| \`get(k, md)\` | giá trị của k, không có thì trả md |
| \`pop(k)\` | lấy ra & xóa khóa k |
| \`update(d2)\` | gộp thêm dict d2 |

## Ví dụ: đếm số lần xuất hiện

\`\`\`python run
cau = "học code học tiếng anh học vẽ"
dem = {}
for tu in cau.split():
    dem[tu] = dem.get(tu, 0) + 1
print(dem)   # {'học': 3, 'code': 1, ...}
\`\`\`

## Danh sách các dict — "bảng dữ liệu"

\`\`\`python run
lop = [
    {"ten": "Minh", "diem": 8.5},
    {"ten": "Hạnh", "diem": 9.5},
    {"ten": "Huân", "diem": 7},
]
gioi_nhat = max(lop, key=lambda hs: hs["diem"])
print("Điểm cao nhất:", gioi_nhat["ten"])
\`\`\`

> [!TIP]
> Dữ liệu từ Internet (API, file JSON) gần như luôn có dạng **dict lồng list lồng dict**. Thành thạo dict là bạn đọc được dữ liệu thật.

> [!NOTE]
> Khóa phải là kiểu **không đổi được** (chuỗi, số, tuple). Không dùng list làm khóa.
`,o0=`---
title: List comprehensions — the Pythonic shortcut
summary: Build lists and dicts from existing data in one line, with optional filtering.
chapter: Chapter 3 · Data structures
concept: comprehensions
minutes: 6
---

## From 4 lines to 1

You want a list of squares from 1 to 5. The usual way:

\`\`\`python run
squares = []
for x in range(1, 6):
    squares.append(x * x)
print(squares)
\`\`\`

The Python way (list comprehension):

\`\`\`python run
squares = [x * x for x in range(1, 6)]
print(squares)   # [1, 4, 9, 16, 25]
\`\`\`

It reads like English: *"x times x, **for** each x **in** range(1, 6)"*.

## Structure

\`\`\`text
[ expression  for  item  in  collection  if  condition ]
     ①             ②                       ③ (optional)
\`\`\`

1. **Expression**: what each item becomes.
2. **Loop**: where the items come from.
3. **Condition**: keep only matching items.

## Filtering

\`\`\`python run
scores = [4, 8, 6.5, 9, 3, 10]
passed = [s for s in scores if s >= 5]
print("Passed:", passed)

names = ["minh", "hạnh", "huân"]
print([n.title() for n in names])

evens = [n for n in range(20) if n % 2 == 0]
print(evens)
\`\`\`

## Dict comprehensions

\`\`\`python run
names = ["Minh", "Hạnh", "Huân"]
lengths = {n: len(n) for n in names}
print(lengths)

prices = {"bubble tea": 30000, "bánh mì": 20000}
sale = {item: int(p * 0.8) for item, p in prices.items()}
print(sale)
\`\`\`

> [!TIP]
> Comprehensions make code shorter and faster, but if one line gets hard to read, go back to a normal \`for\` loop. **Readable beats short.**

> [!NOTE]
> Swap the square brackets for round ones and you get a *generator*: \`sum(x * x for x in range(1000))\` adds things up without building the whole list in memory.
`,s0=`---
title: List comprehension — viết gọn kiểu Python
summary: Tạo list, dict từ dữ liệu có sẵn chỉ trong một dòng, kèm lọc điều kiện.
chapter: Chương 3 · Cấu trúc dữ liệu
concept: comprehensions
minutes: 6
---

## Từ 4 dòng xuống 1 dòng

Muốn tạo list bình phương các số từ 1 đến 5. Cách thường:

\`\`\`python run
binh_phuong = []
for x in range(1, 6):
    binh_phuong.append(x * x)
print(binh_phuong)
\`\`\`

Cách Python (list comprehension):

\`\`\`python run
binh_phuong = [x * x for x in range(1, 6)]
print(binh_phuong)   # [1, 4, 9, 16, 25]
\`\`\`

Đọc như câu tiếng Anh: *"x nhân x, **for** mỗi x **in** range(1, 6)"*.

## Cấu trúc

\`\`\`text
[ biểu_thức  for  phần_tử  in  danh_sách  if  điều_kiện ]
     ①            ②                         ③ (không bắt buộc)
\`\`\`

1. **Biểu thức**: mỗi phần tử biến thành gì.
2. **Vòng lặp**: lấy phần tử từ đâu.
3. **Điều kiện**: chỉ giữ phần tử thỏa mãn.

## Lọc dữ liệu

\`\`\`python run
diem = [4, 8, 6.5, 9, 3, 10]
dat = [d for d in diem if d >= 5]
print("Điểm đạt:", dat)

ten = ["minh", "hạnh", "huân"]
print([t.title() for t in ten])

chan = [n for n in range(20) if n % 2 == 0]
print(chan)
\`\`\`

## Dict comprehension

\`\`\`python run
ten = ["Minh", "Hạnh", "Huân"]
do_dai = {t: len(t) for t in ten}
print(do_dai)

gia = {"trà sữa": 30000, "bánh mì": 20000}
giam_gia = {mon: int(g * 0.8) for mon, g in gia.items()}
print(giam_gia)
\`\`\`

> [!TIP]
> Comprehension giúp code ngắn và nhanh hơn, nhưng nếu một dòng dài quá khó đọc, hãy quay về vòng \`for\` bình thường. **Dễ đọc quan trọng hơn ngắn.**

> [!NOTE]
> Đổi ngoặc vuông thành ngoặc tròn sẽ được *generator*: \`sum(x * x for x in range(1000))\` tính tổng mà không cần tạo cả list trong bộ nhớ.
`,l0=`---
title: Handling errors with try / except
summary: Keep your program from crashing when users type the wrong thing or something unexpected happens.
chapter: Chapter 4 · Real programs
concept: errors
minutes: 7
---

## Why handle errors?

You ask for an age and the user types \`"thirteen"\`. Without handling, the program stops with a \`ValueError\`. With \`try / except\` you **catch** it and respond politely:

\`\`\`python run
text = "thirteen"   # try changing it to "13"

try:
    age = int(text)
    print(f"Next year you'll be {age + 1}")
except ValueError:
    print("Please type your age as a number!")
\`\`\`

## The full structure

\`\`\`python run
def divide(a, b):
    try:
        result = a / b
    except ZeroDivisionError:
        print("Can't divide by 0")
    except TypeError:
        print("Only numbers can be divided")
    else:
        print("Result:", result)       # runs when there's NO error
    finally:
        print("— division done —")     # always runs

divide(10, 2)
divide(10, 0)
divide(10, "two")
\`\`\`

| Block | Runs when |
| --- | --- |
| \`try\` | always tried first |
| \`except Error\` | that exact error happens |
| \`else\` | no error at all |
| \`finally\` | always (clean-up, closing files…) |

## Getting the error details

\`\`\`python run
try:
    items = [1, 2, 3]
    print(items[10])
except IndexError as e:
    print("Oops:", e)
\`\`\`

## Ask again until the input is valid

A very common pattern — \`while True\` with \`try\` and \`break\`:

\`\`\`python
while True:
    try:
        n = int(input("Enter a whole number: "))
        break
    except ValueError:
        print("Not quite, try again!")
print("You entered", n)
\`\`\`

## Raising your own errors

\`\`\`python run
def set_age(age):
    if age < 0:
        raise ValueError("Age can't be negative")
    return age

try:
    set_age(-5)
except ValueError as e:
    print("Caught:", e)
\`\`\`

> [!WARN]
> Avoid a bare \`except:\`. It swallows **every** error, even a typo in a variable name, so you never find out what broke. Always name the error you expect.
`,c0=`---
title: Xử lý lỗi với try / except
summary: Giữ cho chương trình không "sập" khi người dùng nhập sai hoặc có sự cố bất ngờ.
chapter: Chương 4 · Viết chương trình thật
concept: errors
minutes: 7
---

## Vì sao cần xử lý lỗi?

Bạn hỏi tuổi, người dùng lại gõ \`"mười ba"\`. Không xử lý thì chương trình dừng ngay với \`ValueError\`. Với \`try / except\`, bạn **bắt** lỗi đó và phản ứng lịch sự:

\`\`\`python run
nhap = "mười ba"   # thử đổi thành "13"

try:
    tuoi = int(nhap)
    print(f"Sang năm bạn {tuoi + 1} tuổi")
except ValueError:
    print("Bạn hãy nhập tuổi bằng số nhé!")
\`\`\`

## Cấu trúc đầy đủ

\`\`\`python run
def chia(a, b):
    try:
        kq = a / b
    except ZeroDivisionError:
        print("Không chia được cho 0")
    except TypeError:
        print("Chỉ chia được số với số")
    else:
        print("Kết quả:", kq)      # chạy khi KHÔNG có lỗi
    finally:
        print("— xong phép chia —") # luôn chạy

chia(10, 2)
chia(10, 0)
chia(10, "hai")
\`\`\`

| Khối | Chạy khi |
| --- | --- |
| \`try\` | luôn thử chạy trước |
| \`except Loi\` | xảy ra đúng loại lỗi đó |
| \`else\` | không có lỗi nào |
| \`finally\` | lúc nào cũng chạy (dọn dẹp, đóng file…) |

## Lấy thông tin lỗi

\`\`\`python run
try:
    ds = [1, 2, 3]
    print(ds[10])
except IndexError as e:
    print("Lỗi rồi:", e)
\`\`\`

## Hỏi lại đến khi nhập đúng

Mẫu rất hay dùng — kết hợp \`while True\`, \`try\` và \`break\`:

\`\`\`python
while True:
    try:
        so = int(input("Nhập một số nguyên: "))
        break
    except ValueError:
        print("Chưa đúng, thử lại nhé!")
print("Bạn đã nhập", so)
\`\`\`

## Tự báo lỗi với raise

\`\`\`python run
def dat_tuoi(tuoi):
    if tuoi < 0:
        raise ValueError("Tuổi không thể âm")
    return tuoi

try:
    dat_tuoi(-5)
except ValueError as e:
    print("Bắt được:", e)
\`\`\`

> [!WARN]
> Tránh viết \`except:\` trống không. Nó nuốt **mọi** lỗi, kể cả lỗi gõ sai tên biến, khiến bạn không biết chương trình hỏng ở đâu. Luôn ghi rõ loại lỗi muốn bắt.
`,h0=`---
title: Reading and writing files
summary: Save data to files so it survives a restart, and read text and CSV files back.
chapter: Chapter 4 · Real programs
concept: files
minutes: 7
---

## Why files?

Variables only live while the program runs. To **keep** a to-do list, scores or a spending log, you write it to a **file**.

## Writing a file

\`\`\`python run
with open("notes.txt", "w", encoding="utf-8") as f:
    f.write("Learn Python\\n")
    f.write("Solve 1 exercise\\n")
print("Saved!")
\`\`\`

- \`"w"\` (write): new file, **wipes** old content.
- \`"a"\` (append): **adds** to the end.
- \`"r"\` (read): read only (default).
- \`encoding="utf-8"\`: so accented characters don't break.

> [!TIP]
> Always use \`with open(...) as f:\`. When the \`with\` block ends, Python **closes the file** for you, even if an error happens.

## Reading a file

\`\`\`python run
# create a sample file first
with open("todo.txt", "w", encoding="utf-8") as f:
    f.write("Learn Python\\nRead a book\\nExercise\\n")

# read everything
with open("todo.txt", encoding="utf-8") as f:
    print(f.read())

# read line by line
with open("todo.txt", encoding="utf-8") as f:
    for i, line in enumerate(f, start=1):
        print(i, line.strip())
\`\`\`

## Appending

\`\`\`python run
with open("diary.txt", "a", encoding="utf-8") as f:
    f.write("Finished the files lesson today!\\n")

with open("diary.txt", encoding="utf-8") as f:
    print(f.read())
\`\`\`

Run it a few times and watch the diary grow.

## CSV files — spreadsheets as text

CSV is a table format Excel can open: one row per line, columns separated by commas:

\`\`\`python run
import csv

with open("scores.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["Name", "Score"])
    w.writerow(["Minh", 8.5])
    w.writerow(["Hạnh", 9.5])

with open("scores.csv", encoding="utf-8") as f:
    for row in csv.DictReader(f):
        print(row["Name"], "→", row["Score"])
\`\`\`

> [!WARN]
> Reading a file that doesn't exist raises \`FileNotFoundError\`. Wrap it in \`try / except FileNotFoundError\` as in the previous lesson.

> [!NOTE]
> These examples run on the browser's virtual disk and disappear on reload. On your computer, files appear next to your \`.py\` file.
`,u0=`---
title: Đọc và ghi file
summary: Lưu dữ liệu ra file để tắt máy không mất, đọc lại file văn bản và CSV.
chapter: Chương 4 · Viết chương trình thật
concept: files
minutes: 7
---

## Vì sao cần file?

Biến chỉ sống khi chương trình đang chạy. Muốn **lưu lại** danh sách việc cần làm, điểm số, nhật ký chi tiêu… bạn phải ghi ra **file**.

## Ghi file

\`\`\`python run
with open("ghi_chu.txt", "w", encoding="utf-8") as f:
    f.write("Học Python\\n")
    f.write("Luyện 1 bài code\\n")
print("Đã ghi xong!")
\`\`\`

- \`"w"\` (write): ghi mới, **xóa sạch** nội dung cũ.
- \`"a"\` (append): ghi **nối thêm** vào cuối.
- \`"r"\` (read): chỉ đọc (mặc định).
- \`encoding="utf-8"\`: để tiếng Việt có dấu không bị lỗi font.

> [!TIP]
> Luôn dùng \`with open(...) as f:\`. Ra khỏi khối \`with\`, Python tự **đóng file** giúp bạn, kể cả khi có lỗi.

## Đọc file

\`\`\`python run
# tạo file mẫu trước
with open("viec_can_lam.txt", "w", encoding="utf-8") as f:
    f.write("Học Python\\nĐọc sách\\nTập thể dục\\n")

# đọc toàn bộ
with open("viec_can_lam.txt", encoding="utf-8") as f:
    print(f.read())

# đọc từng dòng
with open("viec_can_lam.txt", encoding="utf-8") as f:
    for i, dong in enumerate(f, start=1):
        print(i, dong.strip())
\`\`\`

## Ghi nối thêm (append)

\`\`\`python run
with open("nhat_ky.txt", "a", encoding="utf-8") as f:
    f.write("Hôm nay học xong bài file!\\n")

with open("nhat_ky.txt", encoding="utf-8") as f:
    print(f.read())
\`\`\`

Chạy ô trên vài lần, bạn sẽ thấy nhật ký dài dần.

## File CSV — bảng tính dạng chữ

CSV là file bảng mà Excel mở được, mỗi dòng một hàng, các cột cách nhau bằng dấu phẩy:

\`\`\`python run
import csv

with open("diem.csv", "w", newline="", encoding="utf-8") as f:
    w = csv.writer(f)
    w.writerow(["Tên", "Điểm"])
    w.writerow(["Minh", 8.5])
    w.writerow(["Hạnh", 9.5])

with open("diem.csv", encoding="utf-8") as f:
    for hang in csv.DictReader(f):
        print(hang["Tên"], "→", hang["Điểm"])
\`\`\`

> [!WARN]
> Đọc file không tồn tại sẽ báo \`FileNotFoundError\`. Hãy bọc trong \`try / except FileNotFoundError\` như bài trước.

> [!NOTE]
> Các ví dụ ở đây chạy trong "ổ đĩa ảo" của trình duyệt, tải lại trang là mất. Trên máy bạn, file sẽ nằm cạnh file \`.py\`.
`,d0=`---
title: Modules & libraries
summary: Reuse ready-made code with import — random, math, datetime — and install more with pip.
chapter: Chapter 4 · Real programs
concept: modules
minutes: 7
---

## Don't reinvent the wheel

Python ships with hundreds of **modules** (code others have written) for all kinds of jobs. Just \`import\` and use them.

\`\`\`python run
import math

print(math.sqrt(16))     # 4.0 — square root
print(math.pi)           # 3.14159...
print(math.ceil(4.2))    # 5   — round up
\`\`\`

## Three ways to import

\`\`\`python run
import random                    # 1. the whole module
print(random.randint(1, 6))

from math import sqrt, pi        # 2. just what you need
print(sqrt(25), pi)

import datetime as dt            # 3. a short alias
print(dt.date.today())
\`\`\`

## Handy built-in modules

| Module | For | Example |
| --- | --- | --- |
| \`random\` | random numbers, draws | \`random.choice(items)\` |
| \`math\` | maths | \`math.sqrt(x)\` |
| \`datetime\` | dates and times | \`datetime.date.today()\` |
| \`time\` | timing, pausing | \`time.sleep(1)\` |
| \`os\` | folders and files | \`os.listdir()\` |
| \`json\` | JSON data | \`json.dumps(d)\` |
| \`csv\` | CSV spreadsheets | \`csv.reader(f)\` |

## Example: picking who cleans today

\`\`\`python run
import random

students = ["Minh", "Hạnh", "Huân", "Chí", "Lan"]
print("On duty today:", random.choice(students))
random.shuffle(students)
print("Presentation order:", students)
\`\`\`

## Days until a birthday

\`\`\`python run
from datetime import date

today = date.today()
birthday = date(today.year, 12, 25)
if birthday < today:
    birthday = date(today.year + 1, 12, 25)
print((birthday - today).days, "days to go")
\`\`\`

## Your own module

Every \`.py\` file is a module. Create \`tools.py\`:

\`\`\`python title="tools.py"
def greet(name):
    return f"Hi {name}!"
\`\`\`

Then in another file in the same folder:

\`\`\`python title="main.py"
from tools import greet
print(greet("Minh"))
\`\`\`

## Third-party libraries with pip

Beyond the built-ins, the community has published **500,000+ packages** on PyPI. Install them from the terminal:

\`\`\`bash
pip install requests
\`\`\`

| Library | Lets you |
| --- | --- |
| \`requests\` | call APIs, download web data |
| \`pandas\` | work with data tables and Excel |
| \`matplotlib\` | draw charts |
| \`pygame\` | make 2D games |
| \`openpyxl\` | read/write Excel files |

> [!TIP]
> Name your files **differently** from built-in modules. Call a file \`random.py\` and \`import random\` picks up your file instead, with confusing errors.
`,g0=`---
title: Module & thư viện
summary: Dùng lại code có sẵn với import — random, math, datetime — và cài thêm thư viện bằng pip.
chapter: Chương 4 · Viết chương trình thật
concept: modules
minutes: 7
---

## Đừng phát minh lại bánh xe

Python có sẵn hàng trăm **module** (file code người khác đã viết) cho đủ thứ việc. Bạn chỉ cần \`import\` là dùng được.

\`\`\`python run
import math

print(math.sqrt(16))     # 4.0 — căn bậc hai
print(math.pi)           # 3.14159...
print(math.ceil(4.2))    # 5   — làm tròn lên
\`\`\`

## Ba cách import

\`\`\`python run
import random                    # 1. cả module
print(random.randint(1, 6))

from math import sqrt, pi        # 2. lấy vài thứ cần dùng
print(sqrt(25), pi)

import datetime as dt            # 3. đặt tên ngắn
print(dt.date.today())
\`\`\`

## Các module hay dùng

| Module | Dùng để | Ví dụ |
| --- | --- | --- |
| \`random\` | số ngẫu nhiên, bốc thăm | \`random.choice(ds)\` |
| \`math\` | toán học | \`math.sqrt(x)\` |
| \`datetime\` | ngày giờ | \`datetime.date.today()\` |
| \`time\` | đo thời gian, tạm dừng | \`time.sleep(1)\` |
| \`os\` | làm việc với thư mục, file | \`os.listdir()\` |
| \`json\` | đọc/ghi dữ liệu JSON | \`json.dumps(d)\` |
| \`csv\` | file bảng tính CSV | \`csv.reader(f)\` |

## Ví dụ: bốc thăm trực nhật

\`\`\`python run
import random

lop = ["Minh", "Hạnh", "Huân", "Chí", "Lan"]
print("Hôm nay trực nhật:", random.choice(lop))
random.shuffle(lop)
print("Thứ tự lên bảng:", lop)
\`\`\`

## Tính số ngày đến sinh nhật

\`\`\`python run
from datetime import date

hom_nay = date.today()
sinh_nhat = date(hom_nay.year, 12, 25)
if sinh_nhat < hom_nay:
    sinh_nhat = date(hom_nay.year + 1, 12, 25)
print("Còn", (sinh_nhat - hom_nay).days, "ngày nữa")
\`\`\`

## Tự tạo module

Mọi file \`.py\` đều là một module. Tạo file \`cong_cu.py\`:

\`\`\`python title="cong_cu.py"
def chao(ten):
    return f"Chào {ten}!"
\`\`\`

Rồi ở file khác cùng thư mục:

\`\`\`python title="main.py"
from cong_cu import chao
print(chao("Minh"))
\`\`\`

## Thư viện bên ngoài với pip

Ngoài thư viện có sẵn, cộng đồng còn viết hơn **500.000 gói** trên PyPI. Cài bằng lệnh trong Terminal:

\`\`\`bash
pip install requests
\`\`\`

| Thư viện | Làm được |
| --- | --- |
| \`requests\` | gọi API, tải dữ liệu từ web |
| \`pandas\` | xử lý bảng dữ liệu, Excel |
| \`matplotlib\` | vẽ biểu đồ |
| \`pygame\` | làm game 2D |
| \`openpyxl\` | đọc/ghi file Excel |

> [!TIP]
> Đặt tên file của bạn **khác** tên module có sẵn. Đặt file là \`random.py\` thì \`import random\` sẽ gọi nhầm file của bạn và báo lỗi khó hiểu.
`,m0=`---
title: Classes & objects (OOP basics)
summary: Bundle data and actions into a "mould" to create many similar objects.
chapter: Chapter 4 · Real programs
concept: classes
minutes: 9
---

## Moulds and cakes

A **class** is a cake mould. Each **object** is a cake made with it: same shape, but the filling can differ.

Take a \`Student\` class: every student has a **name and score** (data — *attributes*) and can **introduce themselves and get a grade** (actions — *methods*).

\`\`\`python run
class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    def introduce(self):
        print(f"I'm {self.name}, score {self.score}")

    def grade(self):
        if self.score >= 8:
            return "Excellent"
        return "Good" if self.score >= 6.5 else "Average"

minh = Student("Minh", 8.5)
hanh = Student("Hạnh", 7)
minh.introduce()
print(hanh.name, "→", hanh.grade())
\`\`\`

## Explained

| Part | Meaning |
| --- | --- |
| \`class Student:\` | declares the mould, named in **PascalCase** |
| \`__init__\` | the constructor, runs automatically for each new object |
| \`self\` | "this object" — always the first parameter |
| \`self.name = name\` | attaches data to the object |
| \`Student("Minh", 8.5)\` | makes a new cake from the mould |

> [!NOTE]
> \`self\` is like the word "me": when Minh calls \`introduce()\`, \`self\` is Minh; when Hạnh calls it, \`self\` is Hạnh.

## Changing an object's state

\`\`\`python run
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def deposit(self, amount):
        self.balance += amount

    def withdraw(self, amount):
        if amount > self.balance:
            print("Not enough money!")
        else:
            self.balance -= amount

    def __str__(self):
        return f"{self.owner}: {self.balance:,}"

acc = Account("Chí", 100000)
acc.deposit(50000)
acc.withdraw(300000)
acc.withdraw(20000)
print(acc)
\`\`\`

\`__str__\` decides how the object looks when you \`print()\` it.

## Inheritance: child moulds reuse the parent

\`\`\`python run
class Animal:
    def __init__(self, name):
        self.name = name

    def sound(self):
        return "..."

    def introduce(self):
        print(f"{self.name} says: {self.sound()}")

class Cat(Animal):
    def sound(self):
        return "Meow"

class Dog(Animal):
    def sound(self):
        return "Woof"

for pet in [Cat("Mimi"), Dog("Lu")]:
    pet.introduce()
\`\`\`

\`Cat\` and \`Dog\` **inherit** everything from \`Animal\` and only rewrite what's different.

> [!TIP]
> When should you use a class? When you have **many things of the same kind**, each with its own data but the same actions: game characters, shop products, user accounts.
`,p0=`---
title: Class & đối tượng (OOP cơ bản)
summary: Gom dữ liệu và hành động vào một "khuôn" để tạo ra nhiều đối tượng giống nhau.
chapter: Chương 4 · Viết chương trình thật
concept: classes
minutes: 9
---

## Khuôn bánh và chiếc bánh

**Class** là chiếc khuôn bánh. Mỗi **đối tượng** (object) là một chiếc bánh đổ từ khuôn đó: cùng hình dạng nhưng nhân có thể khác nhau.

Ví dụ class \`HocSinh\`: mỗi học sinh đều có **tên, điểm** (dữ liệu — gọi là *thuộc tính*) và đều biết **giới thiệu, xếp loại** (hành động — gọi là *phương thức*).

\`\`\`python run
class HocSinh:
    def __init__(self, ten, diem):
        self.ten = ten
        self.diem = diem

    def gioi_thieu(self):
        print(f"Mình là {self.ten}, điểm {self.diem}")

    def xep_loai(self):
        if self.diem >= 8:
            return "Giỏi"
        return "Khá" if self.diem >= 6.5 else "Trung bình"

minh = HocSinh("Minh", 8.5)
hanh = HocSinh("Hạnh", 7)
minh.gioi_thieu()
print(hanh.ten, "→", hanh.xep_loai())
\`\`\`

## Giải thích

| Thành phần | Ý nghĩa |
| --- | --- |
| \`class HocSinh:\` | khai báo khuôn, tên viết **HoaChữĐầu** |
| \`__init__\` | hàm khởi tạo, chạy tự động khi tạo đối tượng mới |
| \`self\` | "chính đối tượng này" — luôn là tham số đầu tiên |
| \`self.ten = ten\` | gắn dữ liệu vào đối tượng |
| \`HocSinh("Minh", 8.5)\` | đổ khuôn ra một chiếc bánh mới |

> [!NOTE]
> \`self\` giống như chữ "tôi": khi Minh gọi \`gioi_thieu()\`, \`self\` là Minh; khi Hạnh gọi, \`self\` là Hạnh.

## Thay đổi trạng thái đối tượng

\`\`\`python run
class TaiKhoan:
    def __init__(self, chu, so_du=0):
        self.chu = chu
        self.so_du = so_du

    def nap(self, tien):
        self.so_du += tien

    def rut(self, tien):
        if tien > self.so_du:
            print("Không đủ tiền!")
        else:
            self.so_du -= tien

    def __str__(self):
        return f"{self.chu}: {self.so_du:,}đ"

tk = TaiKhoan("Chí", 100000)
tk.nap(50000)
tk.rut(300000)
tk.rut(20000)
print(tk)
\`\`\`

\`__str__\` quyết định đối tượng hiện ra thế nào khi \`print()\`.

## Kế thừa: khuôn con dùng lại khuôn cha

\`\`\`python run
class ConVat:
    def __init__(self, ten):
        self.ten = ten

    def keu(self):
        return "..."

    def gioi_thieu(self):
        print(f"{self.ten} kêu: {self.keu()}")

class Meo(ConVat):
    def keu(self):
        return "Meo meo"

class Cho(ConVat):
    def keu(self):
        return "Gâu gâu"

for con in [Meo("Mimi"), Cho("Lu")]:
    con.gioi_thieu()
\`\`\`

\`Meo\` và \`Cho\` **kế thừa** mọi thứ từ \`ConVat\`, chỉ viết lại phần khác biệt.

> [!TIP]
> Khi nào nên dùng class? Khi bạn có **nhiều thứ cùng loại**, mỗi thứ có dữ liệu riêng và hành động giống nhau: nhân vật game, sản phẩm trong cửa hàng, tài khoản người dùng.
`,f0=`---
title: Final project — a mini expense tracker
summary: Combine everything (variables, conditions, loops, functions, lists, dicts, files, error handling) into one complete program.
chapter: Chapter 4 · Real programs
concept: project
minutes: 10
---

## Goal

Build a terminal **expense tracker** that can:

- Add an expense (name, amount, category).
- List expenses with a total.
- Summarise by category (food, transport…).
- Save to a file so data is still there next time.

## Step 1: Data and helper functions

Each expense is a **dict**; the whole log is a **list**. Run the core:

\`\`\`python run
expenses = []

def add(name, amount, category):
    expenses.append({"name": name, "amount": amount, "category": category})

def total():
    return sum(e["amount"] for e in expenses)

def by_category():
    result = {}
    for e in expenses:
        result[e["category"]] = result.get(e["category"], 0) + e["amount"]
    return result

add("Bubble tea", 30000, "Food")
add("Petrol", 50000, "Transport")
add("Bánh mì", 20000, "Food")

for i, e in enumerate(expenses, start=1):
    print(f"{i}. {e['name']:<10} {e['amount']:>8,}  [{e['category']}]")
print(f"Total: {total():,}")
for cat, amount in sorted(by_category().items(), key=lambda x: -x[1]):
    print(f"  {cat}: {amount:,}")
\`\`\`

## Step 2: Saving and loading JSON

\`\`\`python run
import json

expenses = [{"name": "Bubble tea", "amount": 30000, "category": "Food"}]

def save(file="expenses.json"):
    with open(file, "w", encoding="utf-8") as f:
        json.dump(expenses, f, ensure_ascii=False, indent=2)

def load(file="expenses.json"):
    try:
        with open(file, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []   # no file the first time

save()
print(load())
\`\`\`

## Step 3: The complete program

Put it together with a menu, \`input()\` and error handling. Save as \`expenses.py\` and run it on your computer (or press **Run** — the browser will ask via pop-up boxes):

\`\`\`python run title="expenses.py"
import json

FILE = "expenses.json"

def load():
    try:
        with open(FILE, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

def save(items):
    with open(FILE, "w", encoding="utf-8") as f:
        json.dump(items, f, ensure_ascii=False, indent=2)

def ask_number(question):
    while True:
        try:
            n = int(input(question))
            if n <= 0:
                raise ValueError
            return n
        except ValueError:
            print("  → Please enter a positive number!")

def show(items):
    if not items:
        print("  The log is empty.")
        return
    for i, e in enumerate(items, start=1):
        print(f"  {i}. {e['name']:<12} {e['amount']:>9,}  [{e['category']}]")
    print(f"  TOTAL: {sum(e['amount'] for e in items):,}")

def summary(items):
    cats = {}
    for e in items:
        cats[e["category"]] = cats.get(e["category"], 0) + e["amount"]
    for name, amount in sorted(cats.items(), key=lambda x: -x[1]):
        print(f"  {name:<10} {amount:>9,}")

def main():
    items = load()
    while True:
        print("\\n=== EXPENSE TRACKER ===")
        print("1. Add expense   2. Show log   3. Summary   0. Quit")
        choice = input("Choose: ").strip()
        if choice == "1":
            name = input("Expense name: ").strip() or "Unnamed"
            amount = ask_number("Amount: ")
            category = input("Category (Food, Transport...): ").strip().title() or "Other"
            items.append({"name": name, "amount": amount, "category": category})
            save(items)
            print("  ✔ Saved!")
        elif choice == "2":
            show(items)
        elif choice == "3":
            summary(items)
        elif choice == "0":
            print("See you!")
            break
        else:
            print("  Please choose 0, 1, 2 or 3.")

main()
\`\`\`

## What you used

| Lesson | Where |
| --- | --- |
| Variables, strings, f-strings | aligned table \`{:<12}\`, \`{:,}\` |
| Conditions, loops | \`while True\` menu + \`if/elif\` |
| Functions | \`load\`, \`save\`, \`show\`, \`summary\`, \`ask_number\` |
| Lists, dicts | each expense is a dict, the log is a list |
| Error handling | bad amounts, missing file |
| Files, modules | JSON saving with \`import json\` |

> [!TIP]
> Level up: add **delete an expense**, store the **date** with \`datetime\`, or rewrite it as an \`ExpenseTracker\` **class**. Manage that and your Python basics are solid!
`,y0=`---
title: Dự án tổng kết — Sổ chi tiêu mini
summary: Ghép mọi kiến thức đã học (biến, điều kiện, vòng lặp, hàm, list, dict, file, xử lý lỗi) thành một chương trình hoàn chỉnh.
chapter: Chương 4 · Viết chương trình thật
concept: project
minutes: 10
---

## Mục tiêu

Viết chương trình **ghi chép chi tiêu** chạy trong Terminal:

- Thêm khoản chi (tên, số tiền, nhóm).
- Xem danh sách và tổng tiền.
- Thống kê theo nhóm (ăn uống, đi lại…).
- Lưu ra file để lần sau mở lại vẫn còn.

## Bước 1: Dữ liệu và hàm xử lý

Mỗi khoản chi là một **dict**, cả sổ là một **list**. Chạy thử phần lõi:

\`\`\`python run
chi_tieu = []

def them(ten, tien, nhom):
    chi_tieu.append({"ten": ten, "tien": tien, "nhom": nhom})

def tong():
    return sum(k["tien"] for k in chi_tieu)

def theo_nhom():
    kq = {}
    for k in chi_tieu:
        kq[k["nhom"]] = kq.get(k["nhom"], 0) + k["tien"]
    return kq

them("Trà sữa", 30000, "Ăn uống")
them("Xăng xe", 50000, "Đi lại")
them("Bánh mì", 20000, "Ăn uống")

for i, k in enumerate(chi_tieu, start=1):
    print(f"{i}. {k['ten']:<10} {k['tien']:>8,}đ  [{k['nhom']}]")
print(f"Tổng: {tong():,}đ")
for nhom, tien in sorted(theo_nhom().items(), key=lambda x: -x[1]):
    print(f"  {nhom}: {tien:,}đ")
\`\`\`

## Bước 2: Lưu và đọc file JSON

\`\`\`python run
import json

chi_tieu = [{"ten": "Trà sữa", "tien": 30000, "nhom": "Ăn uống"}]

def luu(file="chi_tieu.json"):
    with open(file, "w", encoding="utf-8") as f:
        json.dump(chi_tieu, f, ensure_ascii=False, indent=2)

def doc(file="chi_tieu.json"):
    try:
        with open(file, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []   # lần đầu chưa có file

luu()
print(doc())
\`\`\`

## Bước 3: Chương trình hoàn chỉnh

Ghép lại với menu, \`input()\` và xử lý lỗi. Lưu thành \`so_chi_tieu.py\` rồi chạy trên máy (hoặc bấm **Chạy thử** — trình duyệt sẽ hỏi bằng hộp thoại):

\`\`\`python run title="so_chi_tieu.py"
import json

FILE = "chi_tieu.json"

def doc():
    try:
        with open(FILE, encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

def luu(ds):
    with open(FILE, "w", encoding="utf-8") as f:
        json.dump(ds, f, ensure_ascii=False, indent=2)

def nhap_so(cau_hoi):
    while True:
        try:
            so = int(input(cau_hoi))
            if so <= 0:
                raise ValueError
            return so
        except ValueError:
            print("  → Hãy nhập một số dương nhé!")

def xem(ds):
    if not ds:
        print("  Sổ đang trống.")
        return
    for i, k in enumerate(ds, start=1):
        print(f"  {i}. {k['ten']:<12} {k['tien']:>9,}đ  [{k['nhom']}]")
    print(f"  TỔNG: {sum(k['tien'] for k in ds):,}đ")

def thong_ke(ds):
    nhom = {}
    for k in ds:
        nhom[k["nhom"]] = nhom.get(k["nhom"], 0) + k["tien"]
    for ten, tien in sorted(nhom.items(), key=lambda x: -x[1]):
        print(f"  {ten:<10} {tien:>9,}đ")

def main():
    ds = doc()
    while True:
        print("\\n=== SỔ CHI TIÊU ===")
        print("1. Thêm khoản chi   2. Xem sổ   3. Thống kê   0. Thoát")
        chon = input("Chọn: ").strip()
        if chon == "1":
            ten = input("Tên khoản chi: ").strip() or "Không tên"
            tien = nhap_so("Số tiền: ")
            nhom = input("Nhóm (Ăn uống, Đi lại...): ").strip().title() or "Khác"
            ds.append({"ten": ten, "tien": tien, "nhom": nhom})
            luu(ds)
            print("  ✔ Đã lưu!")
        elif chon == "2":
            xem(ds)
        elif chon == "3":
            thong_ke(ds)
        elif chon == "0":
            print("Hẹn gặp lại!")
            break
        else:
            print("  Chọn 0, 1, 2 hoặc 3 thôi nhé.")

main()
\`\`\`

## Kiến thức đã dùng

| Bài | Dùng ở đâu |
| --- | --- |
| Biến, chuỗi, f-string | in bảng thẳng hàng \`{:<12}\`, \`{:,}\` |
| Điều kiện, vòng lặp | menu \`while True\` + \`if/elif\` |
| Hàm | \`doc\`, \`luu\`, \`xem\`, \`thong_ke\`, \`nhap_so\` |
| List, dict | mỗi khoản chi là dict, cả sổ là list |
| Xử lý lỗi | nhập sai số tiền, chưa có file |
| File, module | lưu JSON bằng \`import json\` |

> [!TIP]
> Thử nâng cấp: thêm chức năng **xóa khoản chi**, lưu **ngày** bằng \`datetime\`, hoặc viết lại bằng **class** \`SoChiTieu\`. Làm được là bạn đã vững Python cơ bản rồi đấy!
`,v0=`---
title: Làm quen với Qt Designer
summary: Qt Designer là gì, cài PySide6 và mở trình thiết kế giao diện để làm phần mềm có cửa sổ, nút bấm thật.
concept: intro
minutes: 7
---

## Từ chương trình "màn hình đen" đến phần mềm có cửa sổ

Các chương trình Python bạn viết đến giờ đều chạy trong cửa sổ dòng lệnh. Muốn làm **phần mềm thật** như máy tính bỏ túi, trình phát nhạc, phần mềm quản lý điểm... bạn cần **giao diện đồ họa** (GUI): cửa sổ, nút bấm, ô nhập chữ.

**Qt** là bộ công cụ làm giao diện rất nổi tiếng (dùng trong VLC, Telegram Desktop, phần mềm của ô tô...). **Qt Designer** là phần mềm cho phép bạn **kéo thả** để vẽ giao diện, giống như vẽ trong PowerPoint, rồi dùng Python để "thổi hồn" cho nó.

| Phần việc | Làm bằng |
| --- | --- |
| Vẽ giao diện (cửa sổ, nút, ô nhập) | **Qt Designer** — kéo thả, lưu file \`.ui\` |
| Xử lý khi bấm nút, tính toán | **Python** + thư viện **PySide6** |

> [!NOTE]
> Có hai thư viện Python dùng Qt: **PySide6** (của chính hãng Qt, miễn phí cho mọi mục đích) và **PyQt6**. Cách viết gần như giống hệt nhau. Các bài này dùng **PySide6**.

## Cài đặt

Mở **Terminal** (macOS) hoặc **Command Prompt** (Windows) và gõ:

\`\`\`sh
pip install pyside6
\`\`\`

Sau khi cài xong, mở Qt Designer bằng lệnh:

\`\`\`sh
pyside6-designer
\`\`\`

> [!TIP]
> Nếu máy báo không tìm thấy lệnh, thử \`python -m pip install pyside6\`, rồi tìm file \`designer\` trong thư mục cài đặt PySide6. Trên Windows có thể gõ \`pyside6-designer.exe\`.

## Các vùng trong Qt Designer

| Vùng | Dùng để |
| --- | --- |
| **Widget Box** (bên trái) | kho các thành phần: nút, nhãn, ô nhập, danh sách… |
| **Khung thiết kế** (giữa) | nơi kéo thả và sắp xếp giao diện |
| **Object Inspector** (trên, phải) | cây các thành phần, nơi đặt **tên** cho từng cái |
| **Property Editor** (dưới, phải) | chỉnh thuộc tính: chữ, cỡ chữ, màu, kích thước |

## Chương trình cửa sổ đầu tiên (chưa cần Designer)

Chạy thử file \`chao.py\` này trên máy của bạn:

\`\`\`python
import sys
from PySide6.QtWidgets import QApplication, QLabel

app = QApplication(sys.argv)          # 1. tạo ứng dụng
nhan = QLabel("Xin chào Qt! 👋")       # 2. tạo một nhãn chữ
nhan.resize(300, 100)
nhan.show()                            # 3. hiện cửa sổ
sys.exit(app.exec())                   # 4. chạy vòng lặp sự kiện
\`\`\`

Mọi phần mềm Qt đều có 4 bước này. Dòng \`app.exec()\` giữ cửa sổ mở và **chờ người dùng bấm, gõ** — gọi là **vòng lặp sự kiện**.
`,x0=`---
title: Các widget cơ bản
summary: Nhãn, nút, ô nhập, hộp chọn, danh sách — kéo vào cửa sổ, đặt tên objectName và chỉnh thuộc tính.
concept: widgets
minutes: 7
---

## Widget là gì?

Mỗi thành phần trên giao diện — nút, ô nhập, nhãn chữ — gọi là một **widget**. Trong Qt Designer, bạn kéo widget từ **Widget Box** thả vào cửa sổ.

## Tạo cửa sổ mới

1. Mở Qt Designer → chọn **Main Window** → **Create**.
2. Kéo các widget vào cửa sổ.
3. **File → Save** thành \`giaodien.ui\`.

## Những widget hay dùng nhất

| Widget | Tên lớp | Dùng để |
| --- | --- | --- |
| Label | \`QLabel\` | hiện chữ hoặc ảnh |
| Push Button | \`QPushButton\` | nút bấm |
| Line Edit | \`QLineEdit\` | ô nhập một dòng (tên, email) |
| Text Edit | \`QTextEdit\` | ô nhập nhiều dòng |
| Spin Box | \`QSpinBox\` | chọn số bằng mũi tên lên/xuống |
| Combo Box | \`QComboBox\` | danh sách thả xuống |
| Check Box | \`QCheckBox\` | ô tích chọn |
| List Widget | \`QListWidget\` | danh sách nhiều dòng |

## Quan trọng nhất: đặt tên (objectName)

Qt Designer tự đặt tên kiểu \`pushButton_2\`, \`lineEdit_3\` — đọc code sẽ rất rối. Hãy chọn widget, rồi trong **Property Editor** sửa **objectName** thành tên dễ hiểu:

| Widget | Tên nên đặt |
| --- | --- |
| Ô nhập tên | \`txtTen\` |
| Nút tính | \`btnTinh\` |
| Nhãn kết quả | \`lblKetQua\` |

> [!TIP]
> Quy ước đặt tên: 3 chữ đầu cho biết **loại widget** (\`btn\`, \`txt\`, \`lbl\`, \`cbo\`, \`lst\`, \`chk\`), phần sau cho biết **công dụng**. Python sẽ gọi widget đúng bằng tên này.

## Chỉnh thuộc tính

Chọn widget → **Property Editor**:

- \`text\`: chữ hiển thị trên nút / nhãn.
- \`font\`: phông và cỡ chữ.
- \`placeholderText\` (của Line Edit): chữ mờ gợi ý, ví dụ *"Nhập tên của bạn…"*.
- \`styleSheet\`: tô màu bằng cú pháp giống CSS:

\`\`\`css
background-color: #0ea5e9;
color: white;
border-radius: 8px;
padding: 6px;
\`\`\`

Nhấn **Ctrl + R** (macOS: **⌘ + R**) để **xem trước** giao diện mà không cần chạy Python.
`,b0=`---
title: Layout — sắp xếp tự co giãn
summary: Dùng Vertical, Horizontal, Grid và Form layout để giao diện gọn gàng và tự co giãn khi phóng to cửa sổ.
concept: layout
minutes: 7
---

## Vấn đề khi thả widget "tự do"

Nếu chỉ kéo thả widget vào vị trí bất kỳ, khi người dùng **phóng to cửa sổ**, các widget vẫn đứng yên ở góc, để lại khoảng trống xấu xí. **Layout** giải quyết việc này: widget tự xếp hàng và tự co giãn.

## Bốn loại layout

| Layout | Sắp xếp | Giống trong CSS |
| --- | --- | --- |
| **Vertical** (\`QVBoxLayout\`) | xếp chồng từ trên xuống | \`flex-direction: column\` |
| **Horizontal** (\`QHBoxLayout\`) | xếp hàng ngang | \`flex-direction: row\` |
| **Grid** (\`QGridLayout\`) | lưới hàng × cột | \`display: grid\` |
| **Form** (\`QFormLayout\`) | hai cột: nhãn bên trái, ô nhập bên phải | form đăng ký |

## Cách dùng trong Qt Designer

1. Chọn (giữ **Ctrl/⌘** để chọn nhiều) các widget muốn xếp chung.
2. Bấm chuột phải → **Lay out** → chọn kiểu layout.
3. Cuối cùng, bấm vào **nền cửa sổ** (chỗ trống) → chuột phải → **Lay out → Lay out Vertically**. Bước này giúp mọi thứ co giãn theo cửa sổ.

> [!WARN]
> Quên bước 3 là lỗi phổ biến nhất! Nếu trong Object Inspector, \`centralwidget\` có biểu tượng 🚫 màu đỏ, nghĩa là cửa sổ chưa có layout.

## Ví dụ bố cục máy tính cộng

\`\`\`text
┌──────────────────────────────┐
│ Số thứ nhất:  [ txtA       ] │  ← Form layout
│ Số thứ hai:   [ txtB       ] │
├──────────────────────────────┤
│   [ Cộng ]   [ Trừ ]  [Xóa]  │  ← Horizontal layout
├──────────────────────────────┤
│        Kết quả: lblKetQua    │
└──────────────────────────────┘
      cả cửa sổ: Vertical layout
\`\`\`

## Khoảng trống co giãn (Spacer)

Kéo **Horizontal Spacer** (biểu tượng lò xo 🌀) vào layout để đẩy các nút sang phải hoặc căn giữa — giống \`justify-content\` trong CSS.

## Layout bằng code

Đây là cùng ý tưởng nếu viết bằng Python thuần:

\`\`\`python
from PySide6.QtWidgets import QWidget, QVBoxLayout, QHBoxLayout, QPushButton, QLineEdit

khung = QWidget()
doc = QVBoxLayout(khung)          # xếp dọc
doc.addWidget(QLineEdit())

hang_nut = QHBoxLayout()          # một hàng nút
hang_nut.addWidget(QPushButton("Cộng"))
hang_nut.addWidget(QPushButton("Trừ"))
doc.addLayout(hang_nut)           # đặt hàng nút vào layout dọc
\`\`\`
`,k0=`---
title: Nạp file .ui vào Python
summary: Hai cách đưa giao diện thiết kế vào code — nạp trực tiếp bằng QUiLoader hoặc dịch sang file .py bằng pyside6-uic.
concept: modules
minutes: 7
---

## Cách 1: Dịch file .ui thành code Python (khuyên dùng)

Mở Terminal ở thư mục chứa \`giaodien.ui\` và chạy:

\`\`\`sh
pyside6-uic giaodien.ui -o ui_giaodien.py
\`\`\`

Lệnh này tạo file \`ui_giaodien.py\` chứa lớp \`Ui_MainWindow\`. Rồi viết file \`main.py\`:

\`\`\`python
import sys
from PySide6.QtWidgets import QApplication, QMainWindow
from ui_giaodien import Ui_MainWindow


class CuaSoChinh(QMainWindow):
    def __init__(self):
        super().__init__()
        self.ui = Ui_MainWindow()
        self.ui.setupUi(self)          # "dựng" giao diện lên cửa sổ

        # Gọi widget bằng objectName đã đặt trong Designer
        self.ui.lblKetQua.setText("Sẵn sàng!")


app = QApplication(sys.argv)
cua_so = CuaSoChinh()
cua_so.show()
sys.exit(app.exec())
\`\`\`

> [!WARN]
> Mỗi lần sửa giao diện trong Designer, nhớ chạy lại lệnh \`pyside6-uic\`. **Đừng sửa tay** file \`ui_giaodien.py\` — lần dịch sau sẽ ghi đè mất.

## Cách 2: Nạp file .ui trực tiếp khi chạy

Không cần bước dịch, tiện khi đang thử nghiệm:

\`\`\`python
import sys
from PySide6.QtWidgets import QApplication
from PySide6.QtUiTools import QUiLoader
from PySide6.QtCore import QFile

app = QApplication(sys.argv)

file = QFile("giaodien.ui")
file.open(QFile.ReadOnly)
cua_so = QUiLoader().load(file)
file.close()

cua_so.lblKetQua.setText("Nạp trực tiếp!")
cua_so.show()
sys.exit(app.exec())
\`\`\`

| | Cách 1: \`pyside6-uic\` | Cách 2: \`QUiLoader\` |
| --- | --- | --- |
| Gợi ý code trong VS Code | ✅ có | ❌ không |
| Sửa giao diện xong chạy luôn | ❌ phải dịch lại | ✅ |
| Dùng khi | làm dự án thật | thử nhanh |

## Ý tưởng chính: tách giao diện và xử lý

- File \`.ui\` / \`ui_giaodien.py\`: **trông như thế nào** — do Designer quản lý.
- File \`main.py\`: **làm gì khi bấm** — do bạn viết.

Đây chính là tính **đóng gói** và **trừu tượng** trong bài OOP: mỗi phần lo một việc.
`,w0='---\ntitle: Signal và Slot — khi bấm nút thì làm gì?\nsummary: Nối tín hiệu clicked, textChanged với hàm xử lý; đọc chữ từ ô nhập và hiện kết quả.\nconcept: events\nminutes: 8\n---\n\n## Signal & Slot là gì?\n\n- **Signal** (tín hiệu): widget "hô lên" khi có chuyện xảy ra — nút được bấm (`clicked`), chữ trong ô thay đổi (`textChanged`).\n- **Slot** (khe cắm): **hàm** của bạn, chạy khi nhận tín hiệu.\n\nNối hai thứ bằng `.connect()`:\n\n```python\nself.ui.btnTinh.clicked.connect(self.tinh_tong)\n```\n\nĐọc là: *khi nút `btnTinh` được bấm, hãy gọi hàm `tinh_tong`*. Giống `addEventListener("click", ...)` trong JavaScript!\n\n> [!WARN]\n> Viết `connect(self.tinh_tong)` — **không có dấu ngoặc** `()`. Có ngoặc nghĩa là gọi hàm ngay lập tức, chứ không phải "đưa hàm để gọi sau".\n\n## Ví dụ: máy tính cộng\n\nGiao diện có `txtA`, `txtB` (Line Edit), `btnCong` (Push Button), `lblKetQua` (Label).\n\n```python\nclass CuaSoChinh(QMainWindow):\n    def __init__(self):\n        super().__init__()\n        self.ui = Ui_MainWindow()\n        self.ui.setupUi(self)\n        self.ui.btnCong.clicked.connect(self.cong)\n\n    def cong(self):\n        a = float(self.ui.txtA.text())      # đọc chữ trong ô → đổi thành số\n        b = float(self.ui.txtB.text())\n        self.ui.lblKetQua.setText(f"Kết quả: {a + b}")\n```\n\n| Muốn | Viết |\n| --- | --- |\n| Đọc chữ trong ô nhập | `self.ui.txtA.text()` |\n| Ghi chữ vào nhãn | `self.ui.lblKetQua.setText("...")` |\n| Xóa ô nhập | `self.ui.txtA.clear()` |\n| Lấy mục đang chọn của Combo Box | `self.ui.cboLop.currentText()` |\n| Kiểm tra Check Box | `self.ui.chkDongY.isChecked()` |\n\n## Bắt lỗi khi người dùng gõ chữ thay vì số\n\n```python\n    def cong(self):\n        try:\n            a = float(self.ui.txtA.text())\n            b = float(self.ui.txtB.text())\n        except ValueError:\n            self.ui.lblKetQua.setText("⚠️ Hãy nhập số!")\n            return\n        self.ui.lblKetQua.setText(f"Kết quả: {a + b}")\n```\n\n## Một vài tín hiệu hay dùng\n\n| Widget | Signal | Xảy ra khi |\n| --- | --- | --- |\n| `QPushButton` | `clicked` | bấm nút |\n| `QLineEdit` | `textChanged` | gõ từng chữ |\n| `QLineEdit` | `returnPressed` | nhấn Enter |\n| `QComboBox` | `currentIndexChanged` | đổi lựa chọn |\n| `QListWidget` | `itemDoubleClicked` | nháy đúp vào một dòng |\n\n> [!TIP]\n> Nối `returnPressed` của ô nhập với cùng hàm của nút để người dùng nhấn **Enter** cũng tính được — trải nghiệm tốt hơn hẳn!\n',_0=`---
title: Hộp thoại và danh sách
summary: Hiện thông báo bằng QMessageBox, hỏi xác nhận, mở file bằng QFileDialog và quản lý QListWidget.
concept: dialogs
minutes: 7
---

## Hộp thông báo QMessageBox

\`\`\`python
from PySide6.QtWidgets import QMessageBox

QMessageBox.information(self, "Thành công", "Đã lưu điểm của bạn!")
QMessageBox.warning(self, "Chú ý", "Bạn chưa nhập tên.")
QMessageBox.critical(self, "Lỗi", "Không mở được file.")
\`\`\`

## Hỏi Có / Không

\`\`\`python
tra_loi = QMessageBox.question(self, "Xác nhận", "Xóa toàn bộ danh sách?")
if tra_loi == QMessageBox.Yes:
    self.ui.lstViec.clear()
\`\`\`

## Chọn file với QFileDialog

\`\`\`python
from PySide6.QtWidgets import QFileDialog

duong_dan, _ = QFileDialog.getOpenFileName(self, "Chọn ảnh", "", "Ảnh (*.png *.jpg)")
if duong_dan:
    self.ui.lblDuongDan.setText(duong_dan)
\`\`\`

\`getOpenFileName\` trả về **2 giá trị**; ta chỉ cần cái đầu nên dùng \`_\` cho cái thứ hai.

## Làm việc với QListWidget

| Muốn | Viết |
| --- | --- |
| Thêm một dòng | \`self.ui.lstViec.addItem("Học Qt")\` |
| Lấy dòng đang chọn | \`self.ui.lstViec.currentItem()\` |
| Xóa dòng đang chọn | \`self.ui.lstViec.takeItem(self.ui.lstViec.currentRow())\` |
| Số dòng | \`self.ui.lstViec.count()\` |
| Xóa hết | \`self.ui.lstViec.clear()\` |

\`\`\`python
    def xoa_viec(self):
        hang = self.ui.lstViec.currentRow()
        if hang < 0:
            QMessageBox.warning(self, "Chú ý", "Hãy chọn một việc để xóa.")
            return
        self.ui.lstViec.takeItem(hang)
\`\`\`

> [!NOTE]
> \`currentRow()\` trả về \`-1\` khi chưa chọn dòng nào. Luôn kiểm tra trước khi xóa để chương trình không bị lỗi.
`,C0=`---
title: Dự án — Ứng dụng quản lý việc cần làm
summary: Thiết kế giao diện bằng Qt Designer, nối signal & slot, lưu danh sách ra file JSON và đóng gói thành file chạy được.
concept: project
minutes: 12
---

## Giao diện cần vẽ trong Qt Designer

\`\`\`text
┌────────────────────────────────────────┐
│  📝 Việc cần làm                        │  lblTieuDe
│  [ txtViec .................. ] [Thêm] │  btnThem
│  ┌──────────────────────────────────┐  │
│  │ lstViec                          │  │
│  └──────────────────────────────────┘  │
│  [Xong ✓]   [Xóa]          lblDem      │  btnXong, btnXoa
└────────────────────────────────────────┘
\`\`\`

Nhớ đặt **objectName** đúng như trên và đặt **layout** cho cửa sổ. Lưu thành \`todo.ui\`, rồi dịch:

\`\`\`sh
pyside6-uic todo.ui -o ui_todo.py
\`\`\`

## main.py

\`\`\`python
import sys, json, os
from PySide6.QtWidgets import QApplication, QMainWindow, QMessageBox
from ui_todo import Ui_MainWindow

FILE_LUU = "viec.json"


class TodoApp(QMainWindow):
    def __init__(self):
        super().__init__()
        self.ui = Ui_MainWindow()
        self.ui.setupUi(self)

        self.ui.btnThem.clicked.connect(self.them)
        self.ui.txtViec.returnPressed.connect(self.them)
        self.ui.btnXong.clicked.connect(self.danh_dau_xong)
        self.ui.btnXoa.clicked.connect(self.xoa)

        self.tai()

    # ---------- xử lý ----------
    def them(self):
        ten = self.ui.txtViec.text().strip()
        if not ten:
            return
        self.ui.lstViec.addItem(ten)
        self.ui.txtViec.clear()
        self.cap_nhat()

    def danh_dau_xong(self):
        muc = self.ui.lstViec.currentItem()
        if muc and not muc.text().startswith("✓ "):
            muc.setText("✓ " + muc.text())
            self.cap_nhat()

    def xoa(self):
        hang = self.ui.lstViec.currentRow()
        if hang < 0:
            QMessageBox.warning(self, "Chú ý", "Hãy chọn một việc.")
            return
        self.ui.lstViec.takeItem(hang)
        self.cap_nhat()

    # ---------- lưu & đọc file ----------
    def cap_nhat(self):
        viec = [self.ui.lstViec.item(i).text() for i in range(self.ui.lstViec.count())]
        con_lai = sum(1 for v in viec if not v.startswith("✓ "))
        self.ui.lblDem.setText(f"Còn {con_lai} việc")
        with open(FILE_LUU, "w", encoding="utf-8") as f:
            json.dump(viec, f, ensure_ascii=False)

    def tai(self):
        if os.path.exists(FILE_LUU):
            with open(FILE_LUU, encoding="utf-8") as f:
                for v in json.load(f):
                    self.ui.lstViec.addItem(v)
        self.cap_nhat()


app = QApplication(sys.argv)
cua_so = TodoApp()
cua_so.show()
sys.exit(app.exec())
\`\`\`

## Bạn đã dùng

| Kiến thức | Ở đâu |
| --- | --- |
| Widget + objectName | \`txtViec\`, \`lstViec\`, \`lblDem\`… |
| Layout | cửa sổ tự co giãn |
| Signal & Slot | \`clicked\`, \`returnPressed\` |
| Hộp thoại | cảnh báo khi chưa chọn việc |
| Class (OOP) | \`TodoApp\` kế thừa \`QMainWindow\` |
| File JSON | lưu danh sách, mở lại vẫn còn |

## Đóng gói thành phần mềm gửi bạn bè

\`\`\`sh
pip install pyinstaller
pyinstaller --onefile --windowed main.py
\`\`\`

File chạy được nằm trong thư mục \`dist/\` — bạn bè mở là dùng, không cần cài Python.

> [!TIP]
> Nâng cấp: thêm \`QComboBox\` chọn mức ưu tiên, tô màu việc quan trọng bằng \`item.setForeground(...)\`, hoặc dùng \`styleSheet\` để làm giao diện tối như website này.
`,T0=`---
title: Làm quen với Scratch
summary: Scratch là gì, các vùng trên màn hình, nhân vật, sân khấu và chương trình đầu tiên.
concept: intro
minutes: 6
---

## Lập trình bằng cách xếp khối

**Scratch** là ngôn ngữ lập trình do Đại học MIT (Mỹ) tạo ra cho học sinh. Thay vì gõ chữ, bạn **kéo thả các khối lệnh** ghép với nhau như xếp LEGO. Không lo gõ sai chính tả, không lo thiếu dấu chấm phẩy!

Mở trình duyệt, vào **scratch.mit.edu** → bấm **Sáng tạo** là dùng được ngay, miễn phí.

## Bốn vùng trên màn hình

| Vùng | Dùng để |
| --- | --- |
| **Bảng khối lệnh** (bên trái) | chọn khối theo màu: Chuyển động, Hiển thị, Âm thanh... |
| **Vùng lập trình** (giữa) | kéo khối vào và ghép lại |
| **Sân khấu** (trên, phải) | nơi chương trình chạy |
| **Khu nhân vật** (dưới, phải) | thêm, chọn nhân vật và phông nền |

- **Nhân vật** (sprite): chú mèo, quả bóng, con cá... — những thứ biết làm theo lệnh.
- **Sân khấu** (stage): phông nền phía sau.

## Chương trình đầu tiên

Kéo các khối sau và ghép lại cho chú mèo:

\`\`\`scratch title="Mèo chào hỏi"
event: khi bấm vào 🏁
looks: nói [Xin chào! Mình là mèo Scratch] trong (2) giây
motion: di chuyển (50) bước
sound: phát âm thanh [Meo] đến hết
\`\`\`

Bấm lá cờ xanh 🏁 phía trên sân khấu để chạy, bấm biển đỏ 🛑 để dừng.

> [!TIP]
> Khối có **đầu tròn** như *khi bấm vào 🏁* là **khối mũ**: chương trình luôn bắt đầu từ đây. Không có khối mũ, các khối bên dưới sẽ không tự chạy.

## Màu sắc của khối

Mỗi nhóm khối có một màu riêng — nhìn màu là biết khối làm gì. Bên dưới mỗi ví dụ trong bài học có chú thích màu giống hệt trong Scratch.
`,S0=`---
title: Chuyển động và tọa độ
summary: Di chuyển, xoay, lướt và hiểu tọa độ x, y trên sân khấu Scratch.
concept: motion
minutes: 7
---

## Sân khấu là một tờ giấy kẻ ô

Sân khấu rộng **480** và cao **360**. Điểm chính giữa là **(x: 0, y: 0)**.

- **x** tăng khi đi sang **phải**, giảm khi sang **trái** (từ -240 đến 240).
- **y** tăng khi đi **lên**, giảm khi đi **xuống** (từ -180 đến 180).

## Các khối chuyển động hay dùng

\`\`\`scratch title="Đi dạo quanh sân khấu"
event: khi bấm vào 🏁
motion: đi tới x: (0) y: (0)
motion: lướt trong (1) giây tới x: (150) y: (100)
motion: xoay ↻ (90) độ
motion: lướt trong (1) giây tới x: (-150) y: (-100)
motion: thay đổi x một lượng (20)
\`\`\`

| Khối | Tác dụng |
| --- | --- |
| *di chuyển (10) bước* | đi theo hướng đang quay mặt |
| *đi tới x: y:* | dịch ngay lập tức đến một điểm |
| *lướt trong (1) giây tới...* | di chuyển mượt đến một điểm |
| *xoay ↻ (15) độ* | quay theo chiều kim đồng hồ |
| *thay đổi x một lượng (10)* | dịch ngang 10 đơn vị |

## Điều khiển bằng bàn phím

\`\`\`scratch title="Bấm mũi tên để di chuyển"
event: khi bấm phím [mũi tên phải]
motion: thay đổi x một lượng (10)

event: khi bấm phím [mũi tên trái]
motion: thay đổi x một lượng (-10)
\`\`\`

> [!NOTE]
> Một nhân vật có thể có **nhiều kịch bản** cùng lúc, mỗi kịch bản bắt đầu bằng một khối mũ riêng.

## Thử thách

Thêm hai kịch bản cho phím **mũi tên lên** và **mũi tên xuống** (gợi ý: dùng *thay đổi y một lượng*).
`,N0=`---
title: Hiển thị, trang phục và âm thanh
summary: Đổi trang phục để tạo hoạt hình, nói và nghĩ, đổi kích thước, hiệu ứng màu và phát âm thanh.
concept: looks
minutes: 6
---

## Hoạt hình = đổi trang phục thật nhanh

Mỗi nhân vật có nhiều **trang phục** (costume) — giống các trang của sách lật. Đổi trang phục liên tục sẽ tạo cảm giác **chuyển động**.

\`\`\`scratch title="Mèo bước đi"
event: khi bấm vào 🏁
control: lặp lại mãi
  motion: di chuyển (10) bước
  looks: trang phục kế tiếp
  control: đợi (0.2) giây
  motion: nếu chạm cạnh, bật lại
end
\`\`\`

## Nói và nghĩ

\`\`\`scratch title="Hội thoại"
event: khi bấm vào 🏁
looks: nói [Hôm nay học Scratch nhé!] trong (2) giây
looks: nghĩ [Hmm... làm game gì đây?] trong (2) giây
\`\`\`

## Kích thước và hiệu ứng

\`\`\`scratch title="Phép thuật biến hình"
event: khi nhân vật này được bấm
looks: thay đổi kích thước một lượng (20)
looks: thay đổi hiệu ứng [màu] một lượng (25)
sound: phát âm thanh [Pop]
\`\`\`

| Khối | Tác dụng |
| --- | --- |
| *hiện* / *ẩn* | cho nhân vật xuất hiện hoặc biến mất |
| *đặt kích thước thành (100)%* | về kích thước gốc |
| *xóa hiệu ứng đồ họa* | trở lại màu ban đầu |
| *chuyển phông nền thành...* | đổi cảnh (sân khấu) |

> [!TIP]
> Bấm tab **Trang phục** hoặc **Âm thanh** (phía trên bảng khối) để vẽ trang phục mới hoặc thu âm giọng của chính bạn.
`,j0=`---
title: Vòng lặp — làm đi làm lại
summary: Dùng lặp lại N lần, lặp lại mãi và lặp lại cho đến khi để khỏi kéo cùng một khối nhiều lần.
concept: loops
minutes: 6
---

## Vì sao cần vòng lặp?

Muốn mèo vẽ hình vuông, bạn phải *đi 100 bước, xoay 90 độ* — **4 lần**. Thay vì kéo 8 khối, dùng **một vòng lặp**:

\`\`\`scratch title="Vẽ hình vuông"
event: khi bấm vào 🏁
pen: xóa tất cả
pen: đặt bút xuống
control: lặp lại (4)
  motion: di chuyển (100) bước
  motion: xoay ↻ (90) độ
end
pen: nhấc bút lên
\`\`\`

> [!NOTE]
> Khối **Bút vẽ** nằm trong phần **Tiện ích mở rộng** (nút xanh dưới cùng bên trái).

## Ba loại vòng lặp

| Khối | Chạy bao nhiêu lần |
| --- | --- |
| *lặp lại (10)* | đúng 10 lần |
| *lặp lại mãi* | không bao giờ dừng (cho đến khi bấm 🛑) |
| *lặp lại cho đến khi < >* | đến khi điều kiện đúng thì dừng |

## Bông hoa từ hình vuông

Lồng vòng lặp trong vòng lặp:

\`\`\`scratch title="Bông hoa"
event: khi bấm vào 🏁
pen: đặt bút xuống
control: lặp lại (12)
  control: lặp lại (4)
    motion: di chuyển (80) bước
    motion: xoay ↻ (90) độ
  end
  motion: xoay ↻ (30) độ
end
\`\`\`

12 hình vuông × xoay 30° = vừa tròn **360°**.

## Thử thách

Đổi số để vẽ **tam giác** (gợi ý: 3 cạnh, mỗi lần xoay 120°) và **ngôi sao** (5 cạnh, xoay 144°).
`,P0=`---
title: Điều kiện và cảm biến
summary: Dùng nếu... thì để nhân vật phản ứng khi chạm vật, chạm màu hoặc khi bấm phím.
concept: conditions
minutes: 7
---

## Nếu... thì

Trò chơi nào cũng cần **ra quyết định**: *nếu* chạm quái vật *thì* mất mạng. Khối **nếu < > thì** chỉ chạy các khối bên trong khi điều kiện **đúng**.

Điều kiện là khối **lục giác** (hình có 6 cạnh), thường lấy từ nhóm **Cảm biến**.

\`\`\`scratch title="Chạm vào cá mập là thua"
event: khi bấm vào 🏁
control: lặp lại mãi
  motion: đi tới [con trỏ chuột]
  control: nếu <đang chạm [Cá mập]?> thì
    looks: nói [Ối! Thua rồi!] trong (1) giây
    control: dừng [tất cả]
  end
end
\`\`\`

> [!WARN]
> Điều kiện phải nằm **trong vòng lặp mãi** để Scratch kiểm tra liên tục. Nếu chỉ kiểm tra một lần lúc bấm cờ thì hầu như không bao giờ đúng!

## Nếu... thì... nếu không thì

\`\`\`scratch title="Đèn giao thông"
event: khi bấm phím [phím trắng]
control: nếu <(trang phục [số]) = (1)> thì
  looks: nói [Đèn đỏ: dừng lại!]
control: nếu không thì
  looks: nói [Đèn xanh: đi thôi!]
end
\`\`\`

## Các cảm biến hay dùng

| Khối cảm biến | Đúng khi |
| --- | --- |
| *đang chạm [nhân vật]?* | chạm vào nhân vật khác |
| *đang chạm màu [ ]?* | chạm vào một màu (ví dụ tường đỏ) |
| *phím [space] được bấm?* | đang giữ phím |
| *chuột được nhấn?* | đang nhấn chuột |

> [!TIP]
> Mẹo làm mê cung: vẽ tường cùng **một màu**, rồi dùng *đang chạm màu* để chặn nhân vật đi xuyên tường.
`,E0=`---
title: Biến — điểm số, mạng sống, thời gian
summary: Tạo biến để đếm điểm, mạng và thời gian; dùng khối phép toán để tính.
concept: variables
minutes: 7
---

## Biến là chiếc hộp có tên

Muốn trò chơi **nhớ** điểm số, bạn cần một **biến**: chiếc hộp có tên \`Điểm\`, bên trong chứa một con số có thể thay đổi.

Vào nhóm **Các biến số** → **Tạo một biến** → đặt tên \`Điểm\`.

\`\`\`scratch title="Hứng sao được điểm"
event: khi bấm vào 🏁
variable: đặt [Điểm] thành (0)
control: lặp lại mãi
  control: nếu <đang chạm [Ngôi sao]?> thì
    variable: thay đổi [Điểm] một lượng (1)
    sound: phát âm thanh [Ting]
    control: đợi (0.5) giây
  end
end
\`\`\`

| Khối | Tác dụng |
| --- | --- |
| *đặt [Điểm] thành (0)* | gán giá trị — thường đặt lại khi bắt đầu game |
| *thay đổi [Điểm] một lượng (1)* | cộng thêm (số âm là trừ đi) |
| *hiện / ẩn biến* | bật tắt ô hiển thị trên sân khấu |

## Phép toán

Nhóm **Các phép toán** (màu xanh lá) giúp tính toán và so sánh:

\`\`\`scratch title="Đồng hồ đếm ngược"
event: khi bấm vào 🏁
variable: đặt [Thời gian] thành (30)
control: lặp lại cho đến khi <(Thời gian) = (0)>
  control: đợi (1) giây
  variable: thay đổi [Thời gian] một lượng (-1)
end
looks: nói (kết hợp [Hết giờ! Điểm: ] (Điểm))
control: dừng [tất cả]
\`\`\`

> [!NOTE]
> Khối **tròn** (như \`(Điểm)\`) là **giá trị** — đặt được vào ô số. Khối **lục giác** là **đúng/sai** — đặt vào điều kiện.

## Số ngẫu nhiên

*lấy ngẫu nhiên từ (1) đến (10)* giúp game không bao giờ lặp lại y hệt: vị trí sao rơi, tốc độ quái vật...
`,L0=`---
title: Phát tin — các nhân vật nói chuyện với nhau
summary: Dùng phát tin và khi nhận tin để phối hợp nhiều nhân vật, chuyển cảnh và kết thúc game.
concept: events
minutes: 6
---

## Vấn đề

Khi game kết thúc, **nhiều** nhân vật cần cùng làm một việc: quái vật dừng lại, phông nền đổi thành "Game Over", nhạc tắt... Làm sao để chúng biết?

## Phát tin = hô to cho cả lớp nghe

Một nhân vật **phát tin** "thua", mọi nhân vật đang **chờ tin** "thua" sẽ cùng phản ứng.

\`\`\`scratch title="Nhân vật chính"
event: khi bấm vào 🏁
control: lặp lại mãi
  control: nếu <đang chạm [Quái vật]?> thì
    event: phát tin [thua]
  end
end
\`\`\`

\`\`\`scratch title="Sân khấu"
event: khi nhận được [thua]
looks: chuyển phông nền thành [Game Over]
sound: dừng mọi âm thanh
\`\`\`

\`\`\`scratch title="Quái vật"
event: khi nhận được [thua]
looks: ẩn
\`\`\`

## Chuyển màn chơi

\`\`\`scratch title="Cổng qua màn"
event: khi bấm vào 🏁
control: đợi cho đến khi <đang chạm [Mèo]?>
event: phát tin [màn 2] và đợi
looks: nói [Chào mừng đến màn 2!] trong (2) giây
\`\`\`

> [!TIP]
> Đặt tên tin nhắn rõ ràng như \`bắt đầu\`, \`thua\`, \`thắng\`, \`màn 2\`. Game càng lớn, bạn càng cảm ơn bản thân vì điều này!

| Khối | Tác dụng |
| --- | --- |
| *phát tin [ ]* | gửi tin rồi chạy tiếp ngay |
| *phát tin [ ] và đợi* | gửi tin, đợi mọi người xử lý xong mới chạy tiếp |
| *khi nhận được [ ]* | khối mũ: bắt đầu khi có tin |
`,M0=`---
title: Dự án — Game hứng táo
summary: Ghép chuyển động, vòng lặp, điều kiện, biến và phát tin thành một trò chơi hoàn chỉnh.
concept: project
minutes: 12
---

## Luật chơi

Táo rơi từ trên trời xuống ở vị trí ngẫu nhiên. Người chơi điều khiển **cái giỏ** bằng phím mũi tên. Hứng được táo **+1 điểm**, để rơi **-1 mạng**. Hết 3 mạng là thua.

## Chuẩn bị

1. Xoá mèo, thêm nhân vật **Bowl** (giỏ) và **Apple** (táo).
2. Chọn phông nền tuỳ thích.
3. Tạo 2 biến: \`Điểm\` và \`Mạng\`.

## Kịch bản của Giỏ

\`\`\`scratch title="Giỏ"
event: khi bấm vào 🏁
variable: đặt [Điểm] thành (0)
variable: đặt [Mạng] thành (3)
motion: đi tới x: (0) y: (-140)
control: lặp lại mãi
  control: nếu <phím [mũi tên phải] được bấm?> thì
    motion: thay đổi x một lượng (8)
  end
  control: nếu <phím [mũi tên trái] được bấm?> thì
    motion: thay đổi x một lượng (-8)
  end
end
\`\`\`

## Kịch bản của Táo

\`\`\`scratch title="Táo"
event: khi bấm vào 🏁
control: lặp lại mãi
  motion: đi tới x: (lấy ngẫu nhiên từ (-220) đến (220)) y: (170)
  control: lặp lại cho đến khi <<đang chạm [Bowl]?> hoặc <(tọa độ y) < (-170)>>
    motion: thay đổi y một lượng (-5)
  end
  control: nếu <đang chạm [Bowl]?> thì
    variable: thay đổi [Điểm] một lượng (1)
    sound: phát âm thanh [Chomp]
  control: nếu không thì
    variable: thay đổi [Mạng] một lượng (-1)
  end
  control: nếu <(Mạng) = (0)> thì
    event: phát tin [thua]
  end
end
\`\`\`

## Kịch bản Sân khấu

\`\`\`scratch title="Sân khấu"
event: khi nhận được [thua]
looks: chuyển phông nền thành [Game Over]
control: dừng [tất cả]
\`\`\`

## Bạn đã dùng

| Kiến thức | Ở đâu |
| --- | --- |
| Tọa độ | vị trí giỏ, táo rơi từ y = 170 |
| Vòng lặp | giỏ nghe phím liên tục, táo rơi liên tục |
| Điều kiện | hứng trúng hay để rơi |
| Biến | điểm và mạng |
| Số ngẫu nhiên | táo rơi ở chỗ khác nhau |
| Phát tin | báo cho sân khấu khi thua |

## Nâng cấp

- Táo rơi **nhanh dần** khi điểm cao (thay \`-5\` bằng một biến \`Tốc độ\`).
- Thêm **quả bom**: hứng trúng là mất mạng.
- Chia sẻ game: bấm **Chia sẻ** trên Scratch để bạn bè cùng chơi.
`,D0=[{id:"languages",label:{vi:"Ngôn ngữ lập trình",en:"Programming languages"},desc:{vi:"Cú pháp, ví dụ chạy được ngay — đổi qua lại giữa các ngôn ngữ cùng một khái niệm.",en:"Syntax with runnable examples — switch languages on the same concept."}},{id:"tools",label:{vi:"Kéo thả, làm game & phần mềm",en:"Visual tools, games & apps"},desc:{vi:"Scratch, GameMaker, Qt Designer — làm ra sản phẩm có hình ảnh, cửa sổ thật.",en:"Scratch, GameMaker, Qt Designer — build visual games and desktop apps."}},{id:"foundations",label:{vi:"Kiến thức nền tảng",en:"Computer science fundamentals"},desc:{vi:"Tư duy dùng được với mọi ngôn ngữ: hướng đối tượng, thuật toán, cấu trúc dữ liệu.",en:"Ideas that work in any language: OOP, algorithms, data structures."}}],vr=[{id:"javascript",group:"languages",name:"JavaScript",shortTag:"JS",badgeColor:"bg-amber-400/15 text-amber-300 border-amber-400/30",glowColor:"hover:border-amber-400/50",accent:"from-amber-400 to-orange-500",practiceId:"javascript",desc:{vi:"Làm web động, game nhỏ và cả server Node.js.",en:"Interactive websites, small games and Node.js servers."}},{id:"python",group:"languages",name:"Python",shortTag:"PY",badgeColor:"bg-emerald-400/15 text-emerald-300 border-emerald-400/30",glowColor:"hover:border-emerald-400/50",accent:"from-emerald-400 to-teal-500",practiceId:"python",desc:{vi:"Dễ đọc như tiếng Anh, hợp người mới, AI.",en:"Reads like English — great for beginners and AI."}},{id:"htmlcss",group:"languages",name:"HTML & CSS",shortTag:"UI",badgeColor:"bg-sky-400/15 text-sky-300 border-sky-400/30",glowColor:"hover:border-sky-400/50",accent:"from-sky-500 to-cyan-400",practiceId:"htmlcss",desc:{vi:"Khung và giao diện của mọi trang web.",en:"The structure and style of every web page."}},{id:"cpp",group:"languages",name:"C++",shortTag:"C++",badgeColor:"bg-violet-400/15 text-violet-300 border-violet-400/30",glowColor:"hover:border-violet-400/50",accent:"from-violet-500 to-fuchsia-500",practiceId:"cpp",desc:{vi:"Nhanh, mạnh: thi Tin học, thuật toán, game.",en:"Fast and powerful: contests, algorithms, games."}},{id:"scratch",group:"tools",name:"Scratch",shortTag:"SC",badgeColor:"bg-orange-400/15 text-orange-300 border-orange-400/30",glowColor:"hover:border-orange-400/50",accent:"from-orange-400 to-amber-500",practiceId:null,desc:{vi:"Kéo thả khối lệnh, làm game và hoạt hình.",en:"Drag-and-drop blocks to make games and animations."}},{id:"gamemaker",group:"tools",name:"GameMaker",shortTag:"GM",badgeColor:"bg-rose-400/15 text-rose-300 border-rose-400/30",glowColor:"hover:border-rose-400/50",accent:"from-rose-500 to-orange-500",practiceId:null,desc:{vi:"Làm game 2D thật với ngôn ngữ GML.",en:"Build real 2D games with the GML language."}},{id:"qtdesigner",group:"tools",name:"Qt Designer",shortTag:"QT",badgeColor:"bg-lime-400/15 text-lime-300 border-lime-400/30",glowColor:"hover:border-lime-400/50",accent:"from-lime-400 to-emerald-500",practiceId:null,desc:{vi:"Kéo thả giao diện, làm phần mềm Python có cửa sổ.",en:"Drag-and-drop UIs for desktop Python apps."}},{id:"oop",group:"foundations",name:"Hướng đối tượng",nameEn:"Object-Oriented",shortTag:"OOP",badgeColor:"bg-indigo-400/15 text-indigo-300 border-indigo-400/30",glowColor:"hover:border-indigo-400/50",accent:"from-indigo-500 to-violet-500",practiceId:"python",desc:{vi:"4 tính chất OOP qua ví dụ game nhập vai.",en:"The 4 pillars of OOP through an RPG game."}},{id:"dsa",group:"foundations",name:"Thuật toán & CTDL",nameEn:"Algorithms & DS",shortTag:"DSA",badgeColor:"bg-teal-400/15 text-teal-300 border-teal-400/30",glowColor:"hover:border-teal-400/50",accent:"from-teal-400 to-cyan-500",practiceId:"python",desc:{vi:"Tìm kiếm, sắp xếp, đệ quy — nền tảng thi Tin.",en:"Searching, sorting, recursion — contest basics."}}],A0=Object.assign({"./theory/cpp/01-lam-quen.en.md":Df,"./theory/cpp/01-lam-quen.vi.md":Af,"./theory/cpp/02-bien.en.md":Of,"./theory/cpp/02-bien.vi.md":If,"./theory/cpp/03-dieu-kien.en.md":Bf,"./theory/cpp/03-dieu-kien.vi.md":Hf,"./theory/cpp/04-vong-lap.en.md":Rf,"./theory/cpp/04-vong-lap.vi.md":zf,"./theory/cpp/05-ham.en.md":Vf,"./theory/cpp/05-ham.vi.md":Ff,"./theory/dsa/01-thuat-toan.vi.md":qf,"./theory/dsa/02-do-phuc-tap.vi.md":Wf,"./theory/dsa/03-mang.vi.md":Gf,"./theory/dsa/04-stack-queue.vi.md":$f,"./theory/dsa/05-tim-kiem.vi.md":Kf,"./theory/dsa/06-sap-xep.vi.md":Uf,"./theory/dsa/07-de-quy.vi.md":Qf,"./theory/dsa/08-bang-bam.vi.md":Xf,"./theory/gamemaker/01-lam-quen.vi.md":Jf,"./theory/gamemaker/02-su-kien.vi.md":Yf,"./theory/gamemaker/03-di-chuyen.vi.md":Zf,"./theory/gamemaker/04-va-cham.vi.md":ny,"./theory/gamemaker/05-bien-diem.vi.md":ey,"./theory/gamemaker/06-tao-xoa.vi.md":ty,"./theory/gamemaker/07-du-an.vi.md":iy,"./theory/htmlcss/01-cau-truc-trang.en.md":ay,"./theory/htmlcss/01-cau-truc-trang.vi.md":ry,"./theory/htmlcss/02-the-thuong-dung.en.md":oy,"./theory/htmlcss/02-the-thuong-dung.vi.md":sy,"./theory/htmlcss/03-css-co-ban.en.md":ly,"./theory/htmlcss/03-css-co-ban.vi.md":cy,"./theory/htmlcss/04-box-model.en.md":hy,"./theory/htmlcss/04-box-model.vi.md":uy,"./theory/htmlcss/05-flexbox.en.md":dy,"./theory/htmlcss/05-flexbox.vi.md":gy,"./theory/htmlcss/06-mau-chu.vi.md":my,"./theory/htmlcss/07-form.vi.md":py,"./theory/htmlcss/08-grid.vi.md":fy,"./theory/htmlcss/09-responsive.vi.md":yy,"./theory/htmlcss/10-du-an.vi.md":vy,"./theory/javascript/01-lam-quen.en.md":xy,"./theory/javascript/01-lam-quen.vi.md":by,"./theory/javascript/02-bien.en.md":ky,"./theory/javascript/02-bien.vi.md":wy,"./theory/javascript/03-dieu-kien.en.md":_y,"./theory/javascript/03-dieu-kien.vi.md":Cy,"./theory/javascript/04-vong-lap.en.md":Ty,"./theory/javascript/04-vong-lap.vi.md":Sy,"./theory/javascript/05-ham.en.md":Ny,"./theory/javascript/05-ham.vi.md":jy,"./theory/javascript/06-mang.vi.md":Py,"./theory/javascript/07-object.vi.md":Ey,"./theory/javascript/08-chuoi.vi.md":Ly,"./theory/javascript/09-dom.vi.md":My,"./theory/javascript/10-su-kien.vi.md":Dy,"./theory/javascript/11-ham-mang.vi.md":Ay,"./theory/javascript/12-du-an.vi.md":Oy,"./theory/oop/01-oop-la-gi.vi.md":Iy,"./theory/oop/02-dong-goi.vi.md":By,"./theory/oop/03-ke-thua.vi.md":Hy,"./theory/oop/04-da-hinh.vi.md":Ry,"./theory/oop/05-truu-tuong.vi.md":zy,"./theory/oop/06-tong-ket.vi.md":Vy,"./theory/python/01-lam-quen.en.md":Fy,"./theory/python/01-lam-quen.vi.md":qy,"./theory/python/02-bien.en.md":Wy,"./theory/python/02-bien.vi.md":Gy,"./theory/python/03-chuoi.en.md":$y,"./theory/python/03-chuoi.vi.md":Ky,"./theory/python/04-dieu-kien.en.md":Uy,"./theory/python/04-dieu-kien.vi.md":Qy,"./theory/python/05-vong-lap.en.md":Xy,"./theory/python/05-vong-lap.vi.md":Jy,"./theory/python/06-ham.en.md":Yy,"./theory/python/06-ham.vi.md":Zy,"./theory/python/07-list.en.md":n0,"./theory/python/07-list.vi.md":e0,"./theory/python/08-tuple-set.en.md":t0,"./theory/python/08-tuple-set.vi.md":i0,"./theory/python/09-dict.en.md":a0,"./theory/python/09-dict.vi.md":r0,"./theory/python/10-comprehension.en.md":o0,"./theory/python/10-comprehension.vi.md":s0,"./theory/python/11-xu-ly-loi.en.md":l0,"./theory/python/11-xu-ly-loi.vi.md":c0,"./theory/python/12-file.en.md":h0,"./theory/python/12-file.vi.md":u0,"./theory/python/13-module.en.md":d0,"./theory/python/13-module.vi.md":g0,"./theory/python/14-class.en.md":m0,"./theory/python/14-class.vi.md":p0,"./theory/python/15-du-an.en.md":f0,"./theory/python/15-du-an.vi.md":y0,"./theory/qtdesigner/01-lam-quen.vi.md":v0,"./theory/qtdesigner/02-widget.vi.md":x0,"./theory/qtdesigner/03-layout.vi.md":b0,"./theory/qtdesigner/04-nap-ui.vi.md":k0,"./theory/qtdesigner/05-signal-slot.vi.md":w0,"./theory/qtdesigner/06-hop-thoai.vi.md":_0,"./theory/qtdesigner/07-du-an.vi.md":C0,"./theory/scratch/01-lam-quen.vi.md":T0,"./theory/scratch/02-chuyen-dong.vi.md":S0,"./theory/scratch/03-hien-thi-am-thanh.vi.md":N0,"./theory/scratch/04-vong-lap.vi.md":j0,"./theory/scratch/05-dieu-kien.vi.md":P0,"./theory/scratch/06-bien.vi.md":E0,"./theory/scratch/07-phat-tin.vi.md":L0,"./theory/scratch/08-du-an.vi.md":M0}),di={};for(const[n,e]of Object.entries(A0)){const t=n.match(/\/theory\/([^/]+)\/(\d+)-([^/]+)\.(vi|en)\.md$/);if(!t)continue;const[,i,a,r,s]=t,c=`${i}/${r}`,{data:l,body:u}=fd(e);di[c]=di[c]||{track:i,slug:r,order:Number(a)},di[c][s]={data:l,body:u}}let al={},ut={};function O0(n){const e=al[n];if(e)return{key:n,source:"cms",...e};const t=di[n];if(!t)return null;const i=a=>a?{title:a.data.title||"",summary:a.data.summary||"",chapter:a.data.chapter||"",concept:a.data.concept||"",minutes:Number(a.data.minutes)||0,body:a.body}:null;return{key:n,source:"file",track:t.track,slug:t.slug,order:t.order,hidden:!1,vi:i(t.vi),en:i(t.en)}}function I0(){return Array.from(new Set([...Object.keys(di),...Object.keys(al)]))}function kd(){ut={};for(const n of I0()){const e=O0(n);if(!(!e||e.hidden||e.deleted)){ut[e.track]=ut[e.track]||{},ut[e.track][e.slug]={};for(const t of["vi","en"]){const i=e[t];if(!i||!(i.title||i.body))continue;const a=Ka(i.body||"");ut[e.track][e.slug][t]={id:`${e.track}/${e.slug}`,track:e.track,slug:e.slug,locale:t,order:Number(e.order)||0,title:i.title||e.slug,summary:i.summary||"",concept:i.concept||e.slug,chapter:i.chapter||"",minutes:Number(i.minutes)||yd(i.body||""),blocks:a,headings:vd(a)}}}}}kd();function B0(n){al=n||{},kd()}function H0(n,e){const t=n[e]||n.vi||n.en;return t?{...t,fallback:t.locale!==e}:null}function R0(n){return vr.filter(e=>e.group===n)}function z0(n,e){return e==="en"&&(n==null?void 0:n.nameEn)||(n==null?void 0:n.name)||""}function Lx(n){return vr.find(e=>e.id===n)||null}function rl(n,e){return Object.values(ut[n]||{}).map(t=>H0(t,e)).filter(Boolean).sort((t,i)=>t.order-i.order)}function Mx(n,e,t){const i=rl(n,t);return i.length?{lesson:i.find(r=>r.slug===e)||(e?null:i[0]),lessons:i}:{lesson:null,lessons:i}}function Dx(n,e,t,i){const a=rl(n,i);return a.find(r=>r.concept===e)||a.find(r=>r.order===t)||a[0]||null}const wd="obcc_cms_v1",_d={site:{},courses:{},posts:{},lessons:{}};function Pc(n){xf(n.courses||{}),Lf(n.posts||{}),B0(n.lessons||{})}function V0(){try{const n=localStorage.getItem(wd);return n?JSON.parse(n):null}catch{return null}}const Cd=b.createContext({..._d,version:0,reload:()=>{}});function F0({children:n}){const[e,t]=b.useState(()=>{const a=hn&&V0()||_d;return Pc(a),{...a,version:0}}),i=b.useCallback(async()=>{if(hn)try{const a=await vf();if(!a)return;Pc(a);try{localStorage.setItem(wd,JSON.stringify(a))}catch{}t(r=>({...a,version:r.version+1}))}catch{}},[]);return b.useEffect(()=>{i()},[i]),o.jsx(Cd.Provider,{value:{...e,reload:i},children:n})}function Bi(){return b.useContext(Cd)}function Td(){var t;const n=Bi();return(Array.isArray((t=n.site)==null?void 0:t.nav)&&n.site.nav.length?n.site.nav:Yp).filter(i=>!i.hidden)}function Xr({code:n,className:e="h-6 w-6"}){return n==="vi"?o.jsxs("svg",{viewBox:"0 0 32 32",className:`${e} shrink-0 rounded-full`,"aria-hidden":!0,children:[o.jsx("circle",{cx:"16",cy:"16",r:"16",fill:"#DA251D"}),o.jsx("path",{fill:"#FFCD00",d:"M16 7.2l2.06 6.34h6.66l-5.39 3.92 2.06 6.34L16 19.88l-5.39 3.92 2.06-6.34-5.39-3.92h6.66z"})]}):o.jsxs("svg",{viewBox:"0 0 32 32",className:`${e} shrink-0 rounded-full`,"aria-hidden":!0,children:[o.jsx("defs",{children:o.jsx("clipPath",{id:"flag-uk-c",children:o.jsx("circle",{cx:"16",cy:"16",r:"16"})})}),o.jsxs("g",{clipPath:"url(#flag-uk-c)",children:[o.jsx("rect",{width:"32",height:"32",fill:"#012169"}),o.jsx("path",{d:"M-4 -4 36 36M36 -4 -4 36",stroke:"#fff",strokeWidth:"6.4"}),o.jsx("path",{d:"M-4 -4 36 36M36 -4 -4 36",stroke:"#C8102E",strokeWidth:"2.6"}),o.jsx("path",{d:"M16 -4v40M-4 16h40",stroke:"#fff",strokeWidth:"10"}),o.jsx("path",{d:"M16 -4v40M-4 16h40",stroke:"#C8102E",strokeWidth:"6"})]})]})}const q0={"brand.tagline":"Ông bạn Chí Code, giúp mấy ní dốt, chỉ dạy ý tốt!","brand.motto":"Từ số không tròn, tới khi code chuẩn.","meta.home":"Ông Bạn Chí Code — Học Lập Trình Thực Chiến & Luyện Code Tương Tác","cta.startFree":"Bắt đầu miễn phí","cta.startShort":"Bắt đầu","auth.slogan":"Gỡ rối công nghệ, kết nối đam mê.","auth.identifier":"Email hoặc username","auth.regHint":"Nhập email hoặc tự đặt username — bổ sung cái còn lại sau trong hồ sơ","auth.regEmailHint":"Username sẽ được tạo tự động, đổi lại được trong hồ sơ","auth.errNeedId":"Nhập email hoặc username nhé.","auth.errRecentLogin":"Vì bảo mật, hãy đăng xuất rồi đăng nhập lại trước khi đổi email.","auth.errNoEmail":"Tài khoản này chưa có email nên chưa đặt lại mật khẩu được. Liên hệ hỗ trợ ở chân trang nhé.","acc.username":"Username","acc.email":"Email","acc.emailPh":"Thêm email để khôi phục mật khẩu","acc.emailSent":"Đã gửi thư xác nhận tới {email}. Bấm link trong thư để đổi email, sau đó đăng nhập lại.","acc.noEmailWarn":"Chưa có email — thêm email để có thể lấy lại mật khẩu khi quên.","auth.usernameRule":"3–20 ký tự: chữ thường, số, dấu . hoặc _","auth.usernameChecking":"Đang kiểm tra…","auth.usernameOk":"Username này dùng được","auth.errUsernameTaken":"Username đã có người dùng","auth.errUsernameInvalid":"Username chỉ gồm 3–20 ký tự: chữ thường, số, dấu . hoặc _","legal.privacyShort":"Chính sách bảo mật","acc.editProfile":"Chỉnh sửa hồ sơ","acc.displayName":"Tên hiển thị","acc.bio":"Giới thiệu ngắn","acc.bioPh":"Ví dụ: Học sinh lớp 9, mê làm game","acc.deleteTitle":"Xóa tài khoản vĩnh viễn","acc.deleteWarn":"Xóa toàn bộ hồ sơ, XP, tiến độ học, ghi chú, bình luận và tên trên bảng xếp hạng. Khóa học đã mua sẽ mất và không thể khôi phục.","acc.deleteType":"Gõ {word} để xác nhận","acc.deleteConfirm":"Xóa vĩnh viễn","acc.deleteRelogin":"Vì an toàn, hãy đăng xuất rồi đăng nhập lại, sau đó xóa trong vòng 5 phút.","acc.deleteError":"Chưa xóa được tài khoản, bạn thử lại sau nhé.","acc.deleted":"Đã xóa tài khoản. Hẹn gặp lại bạn!","acc.deleteTitle":"Delete account permanently","acc.deleteWarn":"Removes your profile, XP, progress, notes, comments and leaderboard entry. Purchased courses are lost and cannot be restored.","acc.deleteType":"Type {word} to confirm","acc.deleteConfirm":"Delete forever","acc.deleteRelogin":"For safety, log out and log back in, then delete within 5 minutes.","acc.deleteError":"Could not delete the account, please try again later.","acc.deleted":"Account deleted. Hope to see you again!","acc.save":"Lưu","acc.cancel":"Hủy","acc.saved":"Đã lưu hồ sơ!","acc.yearTotal":"{n} hoạt động trong 12 tháng qua","acc.currentStreak":"Chuỗi hiện tại","acc.longestStreak":"Chuỗi dài nhất","acc.activeDays":"Ngày có học","acc.bestDay":"Ngày học nhiều nhất","acc.ordersTitle":"Đơn hàng","acc.orderPending":"Chờ xác nhận","acc.orderPaid":"Đã thanh toán","acc.noOrders":"Chưa có đơn hàng nào.","pay.title":"Quét mã QR để thanh toán","pay.doneTitle":"Đã ghi nhận đơn hàng","pay.back":"Quay lại giỏ hàng","pay.step1":"Giỏ hàng","pay.step2":"Chuyển khoản","pay.step3":"Xác nhận","pay.toPayment":"Tiếp tục thanh toán","pay.loginToPay":"Đăng nhập để thanh toán","pay.scan":"Mở app ngân hàng hoặc ví điện tử, quét mã QR rồi chuyển khoản.","pay.qrAlt":"Mã QR chuyển khoản","pay.qrMissing":"Chưa có ảnh mã QR. Chủ web đặt ảnh vào:","pay.amount":"Số tiền","pay.content":"Nội dung CK","pay.bank":"Ngân hàng","pay.accountNumber":"Số tài khoản","pay.accountName":"Chủ tài khoản","pay.contentNote":"Ghi đúng nội dung chuyển khoản {code} và đúng số tiền để khóa học được mở nhanh nhất.","pay.iPaid":"Tôi đã chuyển khoản","pay.iPaidNote":"Bấm sau khi chuyển khoản thành công","pay.error":"Chưa ghi nhận được đơn hàng. Kiểm tra mạng rồi thử lại nhé.","pay.pending":"Chờ xác nhận thanh toán","pay.thanks":"Cảm ơn bạn đã ủng hộ!","pay.doneSub":"Khóa học sẽ được mở trong tài khoản ngay khi tiền về, chậm nhất {hours} giờ. Bạn có thể theo dõi trạng thái đơn trong trang tài khoản.","pay.orderCode":"Mã đơn","pay.viewOrders":"Xem đơn hàng của tôi","pay.activationNote":"Thanh toán bằng chuyển khoản QR; khóa học được mở sau khi xác nhận, chậm nhất {hours} giờ.","common.free":"Miễn phí","nav.themeDark":"Chuyển giao diện tối","nav.themeLight":"Chuyển giao diện sáng","nav.feedback":"Gửi góp ý","nav.more":"Thêm","fab.label":"Thử code nhanh","fab.full":"Mở toàn màn hình","nav.roadmap":"Lộ trình học","nav.playground":"Sân chơi code","nav.leaderboard":"Bảng xếp hạng","nav.about":"Giới thiệu","fb.title":"Gửi góp ý cho Ông Bạn","fb.sub":"Mọi ý kiến đều được đọc kỹ nhé!","fb.kind.idea":"Ý tưởng","fb.kind.bug":"Báo lỗi","fb.kind.love":"Lời khen","fb.ph.idea":"Bạn muốn website có thêm bài học, tính năng gì?","fb.ph.bug":"Lỗi xảy ra ở trang nào, bạn đã bấm gì?","fb.ph.love":"Điều bạn thích nhất ở website là gì?","fb.email":"Email để Ông Bạn trả lời (không bắt buộc)","fb.send":"Gửi góp ý","fb.thanks":"Cảm ơn bạn rất nhiều!","fb.thanksSub":"Góp ý đã đến tay Ông Bạn Chí Code.","fb.error":"Chưa gửi được, bạn thử lại sau ít phút nhé.","toast.locked":"Tài khoản này đã bị khóa. Liên hệ chicongnguyen.dev@gmail.com nếu có nhầm lẫn.","common.close":"Đóng","common.and":"và","common.addToCart":"Thêm vào giỏ hàng","common.lessonsCount":"{n} bài học","common.lessonsShort":"{n} bài","common.exercisesCount":"{n} bài tập","content.fallback":"Bài này hiện chỉ có bản tiếng Việt.","lang.label":"Ngôn ngữ","lang.autoNote":"Lần đầu vào web, ngôn ngữ được chọn theo cài đặt trình duyệt của bạn.","nav.aria":"Điều hướng chính","nav.home":"Trang chủ","nav.courses":"Khóa học","nav.theory":"Lý thuyết","nav.practice":"Luyện code","nav.blog":"Blog","nav.learn":"Góc học tập","nav.coursesDesc":"Lộ trình bài bản từ miễn phí đến Pro","nav.theoryDesc":"Ngôn ngữ, công cụ, kiến thức nền tảng — đọc là hiểu","nav.practiceDesc":"Gõ code ngay trên trình duyệt, chấm điểm tự động","nav.account":"Tài khoản","nav.profile":"Hồ sơ của bạn","nav.myCourses":"Khóa học của tôi","nav.myProgress":"Tiến độ học tập","nav.myBadges":"Huy hiệu","nav.admin":"Quản trị website","nav.streakDays":"{n} ngày","acc.tabOverview":"Tổng quan","acc.tabProgress":"Tiến độ","acc.tabCourses":"Khóa học","acc.tabBadges":"Huy hiệu","acc.signInTitle":"Đăng nhập để xem tài khoản","acc.signInSub":"Tạo tài khoản miễn phí để lưu điểm XP, chuỗi Streak, tiến độ lý thuyết và khóa học của bạn.","acc.streakLabel":"ngày học liên tiếp","acc.lessonsLabel":"bài lý thuyết đã hiểu","acc.memberSince":"Thành viên Ông Bạn Chí Code","acc.seeAll":"Xem tất cả","acc.badgesTitle":"Huy hiệu đã mở ({n}/{total})","nav.openCart":"Mở giỏ hàng","nav.openMenu":"Mở menu","nav.logout":"Đăng xuất","nav.xpStreak":"{xp} XP • Streak {streak} ngày","toast.welcome":"Chào mừng {name} gia nhập Ông Bạn Chí Code!","toast.logout":"Đã đăng xuất tài khoản.","toast.addedToCart":"Đã thêm khóa học vào giỏ hàng.","toast.checkout":"Thanh toán thành công! Khóa học đã được mở khóa trong tài khoản của bạn.","toast.solved":"Xuất sắc! Bạn nhận được +{xp} XP.","toast.lessonRead":"Đã hiểu bài! +10 XP","home.badge":"Lý thuyết dễ hiểu + Luyện code tương tác + Lộ trình thực chiến","home.titleLead":"Học lập trình cùng","home.subtitle":"Đọc lý thuyết ngắn gọn, dễ hiểu cho nhiều ngôn ngữ, gõ code trực tiếp trên trình duyệt với hệ thống chấm test tự động, tích lũy XP mỗi ngày và bứt tốc qua các khóa học Pro thực chiến.","home.ctaPractice":"Vào luyện code ngay","home.ctaTheory":"Học lý thuyết ({n} chủ đề)","home.statLearnersValue":"15.000+","home.statExercisesValue":"200+","home.statRatingValue":"4.9/5","home.statLearners":"Học viên đang luyện","home.statExercises":"Bài tập chấm tự động","home.statRating":"Đánh giá khóa học","home.codeComment":"// Mỗi ngày một chút, code là hiểu","home.codeResult":"// Kết quả chạy thử","home.passedAll":"Vượt qua toàn bộ Test Cases!","home.passedSub":"+50 XP • Giữ vững chuỗi học tập","home.tryNow":"Thử ngay","home.langEyebrow":"Chọn ngôn ngữ bạn muốn chinh phục","home.langTitle":"Học lý thuyết và luyện code cùng một chỗ","home.langAll":"Xem tất cả ngôn ngữ","home.practiceNow":"Luyện ngay","home.theoryEyebrow":"Lý thuyết lập trình","home.theoryTitle":"Hiểu bản chất trước, gõ code sau","home.theorySub":"Mỗi bài ngắn gọn, có ví dụ chạy thử ngay trong trang và mẹo nhớ nhanh.","home.theoryAll":"Vào mục Lý thuyết","home.whyTitle":"Vì sao học viên chọn Ông Bạn Chí Code?","home.whySub":"Thiết kế tối ưu theo hành trình người học lập trình thực tế: học xong hiểu bản chất, có sản phẩm mang đi xin việc.","home.why1Title":"Học đến đâu, thực hành đến đó","home.why1Desc":"IDE 3 khung trực quan với gợi ý mở dần từng bước giúp bạn tự giải được bài thay vì chép đáp án.","home.why2Title":"Gamification giữ lửa mỗi ngày","home.why2Desc":"Tích điểm XP, duy trì chuỗi Streak và theo dõi bản đồ nhiệt 12 tuần ngay trong trang tài khoản.","home.why3Title":"Lộ trình Pro gắn dự án thật","home.why3Desc":"Các khóa học trả phí đi sâu vào kiến trúc dự án React, Tailwind, Python AI và phỏng vấn thực chiến.","home.featuredEyebrow":"Khóa học nổi bật","home.featuredTitle":"Từ nền tảng miễn phí đến dự án Pro","home.featuredAll":"Khám phá toàn bộ khóa học","home.blogEyebrow":"Blog","home.testiEyebrow":"Testimonials","home.testiTitle":"What learners say about Ông Bạn Chí Code","home.testiSample":"SAMPLE — shown only in local dev, replace with real quotes","home.testiEyebrow":"Cảm nhận học viên","home.testiTitle":"Học viên nói gì về Ông Bạn Chí Code","home.testiSample":"MẪU — chỉ hiện khi chạy thử, thay bằng cảm nhận thật","home.blogTitle":"Bài viết mới từ Ông Bạn Chí Code","home.blogAll":"Xem tất cả bài viết","home.bannerCoupon":"Mã ưu đãi cho thành viên mới: CHICODE20 (-20%)","home.bannerTitle":"Sẵn sàng viết dòng code đầu tiên hôm nay chưa?","home.bannerSub":"Tạo tài khoản trong 10 giây để lưu toàn bộ tiến độ luyện tập, điểm XP và mở khóa kho bài tập miễn phí.","home.openDashboard":"Mở tài khoản","home.startFreeNow":"Bắt đầu miễn phí ngay","home.viewCourses":"Xem khóa học","courses.badge":"Hệ thống khóa học Ông Bạn Chí Code","courses.title":"Lộ trình bài bản từ con số 0 đến làm dự án thật","courses.couponPre":"Nhập mã","courses.couponPost":"trong giỏ hàng để được giảm ngay 20% mọi khóa học Pro.","courses.search":"Tìm khóa học React, Python, C++...","courses.all":"Tất cả","courses.pro":"Khóa Pro","courses.emptyTitle":"Không tìm thấy khóa học phù hợp","courses.emptySub":'Thử đổi từ khóa hoặc chọn lại bộ lọc "Tất cả".',"courses.viewSyllabus":"Xem lộ trình","courses.startLearning":"Vào học & Luyện code ngay","courses.inCart":"Đã thêm vào giỏ hàng","detail.students":"{n} học viên","detail.outcomes":"Bạn sẽ làm được gì sau khóa học?","detail.syllabus":"Nội dung chương trình học","detail.preview":"Học thử","detail.start":"Vào học ngay","detail.inCart":"Đã ở trong giỏ","practice.step1":"Bước 1/2 • Chọn ngôn ngữ lập trình","practice.pickTitle":"Hôm nay bạn muốn luyện ngôn ngữ nào?","practice.pickSub":"Chọn ngôn ngữ phù hợp với mục tiêu của bạn để mở không gian luyện tập 3 khung kèm bộ chấm Test Case tự động và tích điểm XP.","practice.exerciseCount":"{n} bài thực hành","practice.progress":"Tiến độ","practice.start":"Bắt đầu luyện {name}","practice.changeLang":"Đổi ngôn ngữ","practice.exerciseN":"Bài {n}","practice.reset":"Đặt lại","practice.paneTask":"Đề bài","practice.level.basic":"Cơ bản","practice.level.intermediate":"Trung bình","practice.level.advanced":"Nâng cao","practice.grading":"Đang chấm…","practice.pyFirstLoad":"Lần đầu cần vài giây để tải Python, các lần sau sẽ nhanh.","practice.nextExercise":"Bài tiếp","practice.paneCode":"Code","practice.paneResult":"Kết quả","practice.run":"Chạy & Chấm bài","practice.solved":"Đã giải","practice.readTheory":"Ôn lý thuyết {name}","practice.examples":"Ví dụ mẫu","practice.hints":"Gợi ý từng bước","practice.nextHint":"Mở gợi ý tiếp","practice.fillSolution":"Điền code mẫu","practice.hintN":"Gợi ý {n}","practice.lines":"{n} dòng","practice.previewNote":"Kết quả hiển thị trực tiếp từ code HTML/CSS của bạn:","practice.notRun":"Chưa chạy kiểm thử","practice.notRunSub":'Nhấn "Chạy & Chấm bài" để kiểm tra các Test Cases và nhận XP.',"practice.compileError":"Lỗi biên dịch / thực thi","practice.allPassed":"Chính xác 100%! +{xp} XP","practice.notAllPassed":"Chưa vượt qua toàn bộ Test Cases","practice.expected":"Kỳ vọng","practice.actual":"Thực tế","dash.hello":"Chào {name}!","dash.userSub":"Tiến độ luyện code và khóa học của bạn được đồng bộ trực tiếp tại đây.","dash.toNextLevel":"{cur}/250 XP lên Level {next}","dash.keepPracticing":"Luyện code tiếp","dash.kpiStreak":"Chuỗi Streak","dash.days":"{n} ngày","dash.kpiStreakSub":"Học mỗi ngày để giữ chuỗi","dash.kpiXp":"Tổng điểm XP","dash.kpiXpSub":"Cấp độ hiện tại: Lv.{level}","dash.kpiSolved":"Bài đã giải","dash.exercises":"{n} bài","dash.kpiSolvedSub":"Đã hiểu {n} bài lý thuyết","dash.kpiCourses":"Khóa học sở hữu","dash.courses":"{n} khóa","dash.kpiCoursesSub":"{n} khóa Pro đã mở khóa","dash.weekTitle":"Thời gian học 7 ngày qua","dash.weekTotal":"375 phút / tuần","dash.minShort":"p","dash.heatTitle":"Bản đồ hoạt động (12 tuần)","dash.heatSub":"Mỗi ô là một ngày, càng sáng là bạn học càng nhiều.","dash.less":"Ít","dash.more":"Nhiều","dash.heatCell":"{day}: {val} hoạt động","dash.langProgress":"Tiến độ theo ngôn ngữ","dash.theoryTitle":"Tiến độ đọc lý thuyết","dash.theoryOpen":"Mở Lý thuyết","dash.yourCourses":"Khóa học của bạn","dash.exploreMore":"Khám phá thêm","dash.continue":"Học tiếp","dash.badges":"Huy hiệu thành tích","auth.title":"Bắt đầu hành trình lập trình cùng Ông Bạn Chí Code","auth.sub":"Một tài khoản duy nhất để luyện code 5 ngôn ngữ, lưu điểm XP và học toàn bộ khóa học Pro.","auth.perk1":"Chấm code trực tiếp trên trình duyệt","auth.perk2":"Lưu Streak & tiến độ trong tài khoản","auth.perk3":"Tặng mã CHICODE20 giảm 20% khóa Pro","auth.register":"Đăng ký","auth.login":"Đăng nhập","auth.name":"Tên hiển thị của bạn","auth.namePh":"Ví dụ: Nguyễn Chí Công","auth.password":"Mật khẩu","auth.agreePre":"Tôi đồng ý với","auth.agreeMid":"và cho phép xử lý dữ liệu cá nhân theo","auth.submitRegister":"Bắt đầu học miễn phí","auth.mobileTitle":"Tạo tài khoản miễn phí","auth.welcomeBack":"Chào mừng quay lại!","auth.google":"Tiếp tục với Google","auth.orEmail":"hoặc dùng email","auth.forgot":"Quên mật khẩu?","auth.pwHint":"Ít nhất 6 ký tự","auth.showPw":"Hiện mật khẩu","auth.hidePw":"Ẩn mật khẩu","auth.noAccount":"Chưa có tài khoản?","auth.haveAccount":"Đã có tài khoản?","auth.backToLogin":"Quay lại đăng nhập","auth.resetTitle":"Đặt lại mật khẩu","auth.resetSub":"Nhập email hoặc username, mình sẽ gửi đường link tạo mật khẩu mới tới email của tài khoản.","auth.sendReset":"Gửi link đặt lại mật khẩu","auth.resetSent":"Đã gửi email tới {email}. Mở hộp thư (kể cả mục Spam) và bấm vào link để đặt mật khẩu mới.","auth.localMode":"Chế độ thử: web chưa kết nối Firebase nên tài khoản chỉ lưu trên trình duyệt này.","auth.errAgree":"Bạn cần đồng ý Điều khoản sử dụng để tạo tài khoản.","auth.errEmailInUse":"Email này đã có tài khoản. Hãy chuyển sang Đăng nhập.","auth.errInvalidEmail":"Email chưa đúng định dạng.","auth.errWeakPassword":"Mật khẩu cần ít nhất 6 ký tự.","auth.errWrongLogin":"Email hoặc mật khẩu chưa đúng.","auth.errTooMany":"Bạn thử quá nhiều lần. Đợi vài phút rồi thử lại nhé.","auth.errNetwork":"Mất kết nối mạng. Kiểm tra Internet rồi thử lại.","auth.errPopupClosed":"Bạn đã đóng cửa sổ đăng nhập Google.","auth.errPopupBlocked":"Trình duyệt chặn cửa sổ đăng nhập. Hãy cho phép pop-up rồi thử lại.","auth.errDomain":"Tên miền này chưa được thêm vào Firebase (Authentication → Settings → Authorized domains).","auth.errNotEnabled":"Phương thức đăng nhập này chưa được bật trong Firebase.","auth.errGeneric":"Có lỗi xảy ra, bạn thử lại nhé.","nav.login":"Đăng nhập","nav.practiceShort":"Luyện code","sync.loading":"Đang tải tiến độ…","sync.saving":"Đang lưu…","sync.saved":"Đã đồng bộ lên đám mây","sync.error":"Chưa lưu được — sẽ thử lại khi có mạng","toast.loginToBuy":"Đăng nhập để mua khóa học và lưu vào tài khoản nhé!","acc.loading":"Đang tải tài khoản…","acc.activities":"hoạt động","acc.weekTitle":"Hoạt động 7 ngày qua","acc.weekTotal":"{n} hoạt động / tuần","acc.heatEmpty":"Chưa có hoạt động nào. Đọc một bài lý thuyết hoặc giải một bài tập để ô đầu tiên sáng lên!","acc.joined":"Tham gia {date}","auth.submitLogin":"Tiếp tục vào học","auth.or":"hoặc","auth.demo":"Vào nhanh bằng tài khoản Demo","cart.title":"Giỏ hàng ({n})","cart.empty":"Giỏ hàng đang trống","cart.emptySub":"Chọn khóa học Pro bạn muốn nâng cấp ở trang Khóa học nhé.","cart.remove":"Xóa khóa học","cart.couponPh":"Nhập mã CHICODE20","cart.apply":"Áp dụng","cart.couponOk":"Áp dụng thành công mã CHICODE20 (-20%)!","cart.couponBad":"Mã không hợp lệ. Thử nhập: CHICODE20","cart.subtotal":"Tạm tính","cart.discount":"Giảm giá (CHICODE20)","cart.total":"Tổng thanh toán","cart.taxIncluded":"Giá đã bao gồm thuế theo quy định.","cart.deliveryNote":"Khóa học trực tuyến, không phí giao hàng; kích hoạt ngay khi thanh toán được xác nhận.","cart.agreePre":"Tôi đã đọc và đồng ý với","cart.checkout":"Thanh toán & Mở khóa ngay","legal.terms":"Điều khoản sử dụng","legal.privacy":"Chính sách bảo vệ dữ liệu cá nhân","legal.refund":"Chính sách hoàn tiền","legal.viOnly":"","ds.eyebrow":"Tài liệu nội bộ UI Kit","ds.sub":"Quy chuẩn màu sắc & typography dùng chung cho toàn bộ dự án React + Tailwind. Nhấn vào ô màu để sao chép mã HEX.","ds.typo":"Typography chuẩn","footer.followTitle":"Theo dõi Ông Bạn Chí Code","footer.followSub":"Video mẹo tin học, lập trình và AI mỗi ngày — ngắn gọn, làm theo được ngay.","footer.ytHandle":"@ongbanchicode","footer.ttHandle":"@ongbanchicode","footer.fbHandle":"Fanpage Ông Bạn Chí Code","footer.ghHandle":"@congnc-mindx","footer.slogan":"Từ số không tròn, tới khi code chuẩn. Học lập trình thực chiến và luyện code tương tác.","footer.explore":"Khám phá","footer.about":"Giới thiệu","footer.policies":"Chính sách","footer.contact":"Liên hệ","footer.moit":"Đã thông báo Bộ Công Thương","footer.rights":"Bảo lưu mọi quyền.","footer.designSystem":"Design System (Nội bộ)","md.copy":"Sao chép","md.copied":"Đã chép","md.run":"Chạy thử","md.running":"Đang chạy…","md.pyLoading":"Đang tải trình chạy Python (chỉ lần đầu, vài giây)…","md.pyLoadError":"Không tải được trình chạy Python. Kiểm tra kết nối mạng rồi thử lại.","md.edit":"Sửa code","md.reset":"Khôi phục code gốc","md.preview":"Xem kết quả","md.result":"Kết quả","md.noOutput":"Chương trình chạy xong, không in gì ra.","md.tip":"Mẹo nhỏ","md.note":"Ghi chú","md.warn":"Cẩn thận","md.toc":"Trên trang này","blog.badge":"Blog Ông Bạn Chí Code","blog.title":"Chuyện code, mẹo học và kinh nghiệm thật","blog.sub":"Bài viết ngắn gọn, dễ đọc cho người mới lẫn người đã biết code: lộ trình học, sửa lỗi, công cụ và AI.","blog.search":"Tìm bài viết...","blog.allTags":"Tất cả","blog.latest":"Bài nổi bật","blog.read":"Đọc bài","blog.readMinutes":"{n} phút đọc","blog.emptyTitle":"Chưa có bài viết phù hợp","blog.emptySub":'Thử từ khóa khác hoặc chọn lại "Tất cả".',"blog.back":"Tất cả bài viết","blog.notFound":"Không tìm thấy bài viết này.","blog.share":"Thấy hay thì chia sẻ cho bạn bè nhé!","blog.copyLink":"Sao chép link","blog.related":"Đọc tiếp","blog.authorRole":"Tác giả","blog.ctaTheory":"Học lý thuyết dễ hiểu","blog.ctaTheorySub":"Lập trình, Scratch, GameMaker, OOP, thuật toán","blog.ctaPractice":"Luyện code có chấm điểm","blog.ctaPracticeSub":"Gõ code, nhận XP, giữ Streak","theory.badge":"Lý thuyết lập trình • Miễn phí","theory.titleLead":"Lý thuyết lập trình","theory.titleHighlight":"đọc là hiểu","theory.sub":"Mỗi bài ngắn gọn, ví dụ đời thường, code chạy thử ngay trong trang. Chọn một ngôn ngữ và học theo thứ tự, hoặc so sánh nhanh cách viết giữa các ngôn ngữ.","theory.how1":"Đọc ý chính","theory.how1Desc":"Giải thích bằng ví dụ quen thuộc, không thuật ngữ khó.","theory.how2":"Chạy thử code","theory.how2Desc":'Nhấn "Chạy thử" hoặc sửa code ngay trong bài.',"theory.how3":"Luyện tập","theory.how3Desc":"Sang mục Luyện code làm bài có chấm điểm.","theory.pickEyebrow":"Chọn chủ đề","theory.pickTitle":"Hôm nay bạn muốn học gì?","theory.completed":"Hoàn thành","theory.moreLessons":"+{n} bài nữa","theory.minutes":"{n} phút","theory.start":"Học {name}","theory.continue":"Học tiếp","theory.compareEyebrow":"So sánh nhanh","theory.compareTitle":"Cùng một ý tưởng, bốn cách viết","theory.compareSub":"Chọn một khái niệm để xem Python, JavaScript, C++ và Java viết khác nhau thế nào.","theory.notFound":"Không tìm thấy bài lý thuyết này.","theory.backAll":"Tất cả ngôn ngữ","theory.progressOf":"Đã hiểu {done}/{total} bài","theory.topicsCount":"{n} chủ đề","theory.switchLang":"Xem bài này bằng:","theory.lessonN":"Bài {n}/{total}","theory.allLessons":"Danh sách bài","theory.understood":"Đã hiểu","theory.markRead":"Đánh dấu đã hiểu","theory.checkTitle":"Hiểu bài rồi chứ?","theory.doneTitle":"Tuyệt vời, bạn đã hiểu bài này!","theory.checkSub":"Đánh dấu để theo dõi tiến độ (+10 XP), rồi làm bài tập để nhớ lâu hơn.","theory.practice":"Luyện {name}","theory.lessonNav":"Chuyển bài","theory.prev":"Bài trước","theory.next":"Bài tiếp theo","theory.trackDone":"Hết bài rồi!","theory.pickAnother":"Chọn ngôn ngữ khác để học tiếp"},W0={"brand.tagline":"Your coding buddy — plain lessons, good ideas!","brand.motto":"From absolute zero to clean code.","meta.home":"Ông Bạn Chí Code — Practical Programming & Interactive Coding","cta.startFree":"Start for free","cta.startShort":"Start","auth.slogan":"Untangling tech, connecting passions.","auth.identifier":"Email or username","auth.regHint":"Enter an email or pick a username — add the other later in your profile","auth.regEmailHint":"A username is created for you; change it in your profile","auth.errNeedId":"Enter an email or a username.","auth.errRecentLogin":"For security, log out and log back in before changing your email.","auth.errNoEmail":"This account has no email yet, so the password can’t be reset. Contact support in the footer.","acc.username":"Username","acc.email":"Email","acc.emailPh":"Add an email to recover your password","acc.emailSent":"Confirmation sent to {email}. Click the link in it to change your email, then log in again.","acc.noEmailWarn":"No email yet — add one so you can recover your password.","auth.usernameRule":"3–20 characters: lowercase letters, numbers, . or _","auth.usernameChecking":"Checking…","auth.usernameOk":"This username is available","auth.errUsernameTaken":"That username is taken","auth.errUsernameInvalid":"Usernames are 3–20 characters: lowercase letters, numbers, . or _","legal.privacyShort":"Privacy Policy","acc.editProfile":"Edit profile","acc.displayName":"Display name","acc.bio":"Short bio","acc.bioPh":"e.g. 9th grader who loves making games","acc.save":"Save","acc.cancel":"Cancel","acc.saved":"Profile saved!","acc.yearTotal":"{n} activities in the last 12 months","acc.currentStreak":"Current streak","acc.longestStreak":"Longest streak","acc.activeDays":"Active days","acc.bestDay":"Busiest day","acc.ordersTitle":"Orders","acc.orderPending":"Awaiting confirmation","acc.orderPaid":"Paid","acc.noOrders":"No orders yet.","pay.title":"Scan the QR code to pay","pay.doneTitle":"Order received","pay.back":"Back to cart","pay.step1":"Cart","pay.step2":"Transfer","pay.step3":"Confirm","pay.toPayment":"Continue to payment","pay.loginToPay":"Log in to pay","pay.scan":"Open your banking or e-wallet app, scan the QR code and transfer.","pay.qrAlt":"Payment QR code","pay.qrMissing":"No QR image yet. The site owner should place it at:","pay.amount":"Amount","pay.content":"Transfer note","pay.bank":"Bank","pay.accountNumber":"Account number","pay.accountName":"Account holder","pay.contentNote":"Use the exact transfer note {code} and amount so your course is unlocked as fast as possible.","pay.iPaid":"I've made the transfer","pay.iPaidNote":"Press after your transfer succeeds","pay.error":"Couldn't record your order. Check your connection and try again.","pay.pending":"Awaiting payment confirmation","pay.thanks":"Thank you for your support!","pay.doneSub":"Your course will be unlocked in your account as soon as the payment arrives, within {hours} hours at most. Track the order status on your account page.","pay.orderCode":"Order code","pay.viewOrders":"View my orders","pay.activationNote":"Pay by QR bank transfer; the course is unlocked after confirmation, within {hours} hours.","common.free":"Free","nav.themeDark":"Switch to dark mode","nav.themeLight":"Switch to light mode","nav.feedback":"Send feedback","nav.more":"More","fab.label":"Quick code","fab.full":"Open full page","nav.roadmap":"Learning paths","nav.playground":"Playground","nav.leaderboard":"Leaderboard","nav.about":"About","fb.title":"Send feedback","fb.sub":"Every message gets read!","fb.kind.idea":"Idea","fb.kind.bug":"Bug","fb.kind.love":"Praise","fb.ph.idea":"Which lessons or features would you like to see?","fb.ph.bug":"Which page broke, and what did you click?","fb.ph.love":"What do you like most about the site?","fb.email":"Your email for a reply (optional)","fb.send":"Send feedback","fb.thanks":"Thank you so much!","fb.thanksSub":"Your feedback has reached Ông Bạn Chí Code.","fb.error":"Could not send — please try again in a moment.","toast.locked":"This account has been locked. Contact chicongnguyen.dev@gmail.com if this is a mistake.","common.close":"Close","common.and":"and","common.addToCart":"Add to cart","common.lessonsCount":"{n} lessons","common.lessonsShort":"{n} lessons","common.exercisesCount":"{n} exercises","content.fallback":"This article is currently only available in Vietnamese.","lang.label":"Language","lang.autoNote":"On your first visit, the language follows your browser settings.","nav.aria":"Main navigation","nav.home":"Home","nav.courses":"Courses","nav.theory":"Theory","nav.practice":"Practice","nav.blog":"Blog","nav.learn":"Learn","nav.coursesDesc":"Structured paths, from free to Pro","nav.theoryDesc":"Fundamentals of 5 languages, made easy","nav.practiceDesc":"Code in your browser with automatic grading","nav.account":"Account","nav.profile":"Your profile","nav.myCourses":"My courses","nav.myProgress":"Learning progress","nav.myBadges":"Badges","nav.admin":"Site admin","nav.streakDays":"{n} days","acc.tabOverview":"Overview","acc.tabProgress":"Progress","acc.tabCourses":"Courses","acc.tabBadges":"Badges","acc.signInTitle":"Sign in to view your account","acc.signInSub":"Create a free account to keep your XP, streak, theory progress and courses.","acc.streakLabel":"day learning streak","acc.lessonsLabel":"theory lessons understood","acc.memberSince":"Ông Bạn Chí Code member","acc.seeAll":"See all","acc.badgesTitle":"Badges unlocked ({n}/{total})","nav.openCart":"Open cart","nav.openMenu":"Open menu","nav.logout":"Log out","nav.xpStreak":"{xp} XP • {streak}-day streak","toast.welcome":"Welcome to Ông Bạn Chí Code, {name}!","toast.logout":"You have been logged out.","toast.addedToCart":"Course added to your cart.","toast.checkout":"Payment successful! Your courses are unlocked in your account.","toast.solved":"Excellent! You earned +{xp} XP.","toast.lessonRead":"Lesson understood! +10 XP","home.badge":"Easy theory + Interactive coding + Practical learning paths","home.titleLead":"Learn to code with","home.subtitle":"Read short, clear theory for many languages, write code right in your browser with automatic test grading, earn XP every day and level up with hands-on Pro courses.","home.ctaPractice":"Start practising","home.ctaTheory":"Learn the theory ({n} topics)","home.statLearnersValue":"15,000+","home.statExercisesValue":"200+","home.statRatingValue":"4.9/5","home.statLearners":"Active learners","home.statExercises":"Auto-graded exercises","home.statRating":"Course rating","home.codeComment":"// A little every day — code until it clicks","home.codeResult":"// Test run","home.passedAll":"All test cases passed!","home.passedSub":"+50 XP • Keep your streak going","home.tryNow":"Try it","home.langEyebrow":"Pick the language you want to master","home.langTitle":"Theory and practice in one place","home.langAll":"See all languages","home.practiceNow":"Practise now","home.theoryEyebrow":"Programming theory","home.theoryTitle":"Understand first, then type","home.theorySub":"Short lessons with runnable examples right on the page and quick tips to remember.","home.theoryAll":"Open Theory","home.whyTitle":"Why learners choose Ông Bạn Chí Code","home.whySub":"Designed around how people really learn to code: understand the fundamentals and finish with projects you can show.","home.why1Title":"Learn a bit, practise a bit","home.why1Desc":"A clear 3-pane IDE with step-by-step hints helps you solve problems yourself instead of copying answers.","home.why2Title":"Gamification keeps you going","home.why2Desc":"Earn XP, keep your streak and follow a 12-week heatmap on your account page.","home.why3Title":"Pro paths with real projects","home.why3Desc":"Paid courses go deep into React, Tailwind and Python AI project architecture plus real interview practice.","home.featuredEyebrow":"Featured courses","home.featuredTitle":"From free foundations to Pro projects","home.featuredAll":"Browse all courses","home.blogEyebrow":"Blog","home.blogTitle":"Latest from Ông Bạn Chí Code","home.blogAll":"See all articles","home.bannerCoupon":"New member code: CHICODE20 (-20%)","home.bannerTitle":"Ready to write your first line of code today?","home.bannerSub":"Create an account in 10 seconds to save your progress and XP and unlock the free exercise library.","home.openDashboard":"Open my account","home.startFreeNow":"Start for free now","home.viewCourses":"View courses","courses.badge":"Ông Bạn Chí Code courses","courses.title":"Structured paths from zero to real projects","courses.couponPre":"Enter","courses.couponPost":"in your cart to get 20% off any Pro course.","courses.search":"Search React, Python, C++ courses...","courses.all":"All","courses.pro":"Pro","courses.emptyTitle":"No matching courses","courses.emptySub":'Try another keyword or reset the filter to "All".',"courses.viewSyllabus":"View syllabus","courses.startLearning":"Start learning & practising","courses.inCart":"Added to cart","detail.students":"{n} learners","detail.outcomes":"What you will be able to do","detail.syllabus":"Syllabus","detail.preview":"Preview","detail.start":"Start learning","detail.inCart":"In your cart","practice.step1":"Step 1/2 • Choose a programming language","practice.pickTitle":"Which language do you want to practise today?","practice.pickSub":"Pick a language that fits your goal to open the 3-pane workspace with automatic test grading and XP.","practice.exerciseCount":"{n} exercises","practice.progress":"Progress","practice.start":"Practise {name}","practice.changeLang":"Change language","practice.exerciseN":"Task {n}","practice.reset":"Reset","practice.paneTask":"Task","practice.level.basic":"Basic","practice.level.intermediate":"Intermediate","practice.level.advanced":"Advanced","practice.grading":"Grading…","practice.pyFirstLoad":"The first run takes a few seconds to load Python; later runs are fast.","practice.nextExercise":"Next","practice.paneCode":"Code","practice.paneResult":"Result","practice.run":"Run & grade","practice.solved":"Solved","practice.readTheory":"Review {name} theory","practice.examples":"Examples","practice.hints":"Step-by-step hints","practice.nextHint":"Show next hint","practice.fillSolution":"Fill in solution","practice.hintN":"Hint {n}","practice.lines":"{n} lines","practice.previewNote":"Live result of your HTML/CSS code:","practice.notRun":"Tests not run yet","practice.notRunSub":'Press "Run & grade" to check the test cases and earn XP.',"practice.compileError":"Compile / runtime error","practice.allPassed":"100% correct! +{xp} XP","practice.notAllPassed":"Not all test cases passed yet","practice.expected":"Expected","practice.actual":"Actual","dash.hello":"Hi {name}!","dash.userSub":"Your coding progress and courses are synced here.","dash.toNextLevel":"{cur}/250 XP to Level {next}","dash.keepPracticing":"Keep practising","dash.kpiStreak":"Streak","dash.days":"{n} days","dash.kpiStreakSub":"Learn daily to keep it going","dash.kpiXp":"Total XP","dash.kpiXpSub":"Current level: Lv.{level}","dash.kpiSolved":"Solved","dash.exercises":"{n} tasks","dash.kpiSolvedSub":"{n} theory lessons understood","dash.kpiCourses":"Courses owned","dash.courses":"{n} courses","dash.kpiCoursesSub":"{n} Pro courses unlocked","dash.weekTitle":"Study time, last 7 days","dash.weekTotal":"375 min / week","dash.minShort":"m","dash.heatTitle":"Activity map (12 weeks)","dash.heatSub":"Each square is a day — the brighter, the more you learned.","dash.less":"Less","dash.more":"More","dash.heatCell":"{day}: {val} activities","dash.langProgress":"Progress by language","dash.theoryTitle":"Theory reading progress","dash.theoryOpen":"Open Theory","dash.yourCourses":"Your courses","dash.exploreMore":"Explore more","dash.continue":"Continue","dash.badges":"Achievements","auth.title":"Start your coding journey with Ông Bạn Chí Code","auth.sub":"One account to practise 5 languages, save your XP and take every Pro course.","auth.perk1":"Code graded right in your browser","auth.perk2":"Streak & progress saved to your account","auth.perk3":"CHICODE20: 20% off Pro courses","auth.register":"Sign up","auth.login":"Log in","auth.name":"Display name","auth.namePh":"e.g. Alex Nguyen","auth.password":"Password","auth.agreePre":"I agree to the","auth.agreeMid":"and allow my personal data to be processed under the","auth.submitRegister":"Start learning for free","auth.mobileTitle":"Create a free account","auth.welcomeBack":"Welcome back!","auth.google":"Continue with Google","auth.orEmail":"or use email","auth.forgot":"Forgot password?","auth.pwHint":"At least 6 characters","auth.showPw":"Show password","auth.hidePw":"Hide password","auth.noAccount":"Don't have an account?","auth.haveAccount":"Already have an account?","auth.backToLogin":"Back to log in","auth.resetTitle":"Reset your password","auth.resetSub":"Enter your email or username and we'll send a reset link to the account's email.","auth.sendReset":"Send reset link","auth.resetSent":"Email sent to {email}. Open your inbox (check Spam too) and click the link to set a new password.","auth.localMode":"Test mode: Firebase is not connected yet, so accounts are only stored in this browser.","auth.errAgree":"Please accept the Terms of Use to create an account.","auth.errEmailInUse":"This email already has an account. Switch to Log in.","auth.errInvalidEmail":"That email address looks wrong.","auth.errWeakPassword":"Password needs at least 6 characters.","auth.errWrongLogin":"Wrong email or password.","auth.errTooMany":"Too many attempts. Please wait a few minutes.","auth.errNetwork":"No connection. Check your internet and try again.","auth.errPopupClosed":"The Google sign-in window was closed.","auth.errPopupBlocked":"Your browser blocked the sign-in pop-up. Allow pop-ups and try again.","auth.errDomain":"This domain is not authorised in Firebase (Authentication → Settings → Authorized domains).","auth.errNotEnabled":"This sign-in method is not enabled in Firebase.","auth.errGeneric":"Something went wrong, please try again.","nav.login":"Log in","nav.practiceShort":"Practice","sync.loading":"Loading progress…","sync.saving":"Saving…","sync.saved":"Synced to the cloud","sync.error":"Not saved yet — will retry when you're online","toast.loginToBuy":"Log in to buy courses and keep them in your account!","acc.loading":"Loading your account…","acc.activities":"activities","acc.weekTitle":"Activity, last 7 days","acc.weekTotal":"{n} activities / week","acc.heatEmpty":"No activity yet. Read a theory lesson or solve an exercise to light up the first square!","acc.joined":"Joined {date}","auth.submitLogin":"Continue learning","auth.or":"or","auth.demo":"Enter with a demo account","cart.title":"Cart ({n})","cart.empty":"Your cart is empty","cart.emptySub":"Pick a Pro course on the Courses page.","cart.remove":"Remove course","cart.couponPh":"Enter code CHICODE20","cart.apply":"Apply","cart.couponOk":"Code CHICODE20 applied (-20%)!","cart.couponBad":"Invalid code. Try: CHICODE20","cart.subtotal":"Subtotal","cart.discount":"Discount (CHICODE20)","cart.total":"Total","cart.taxIncluded":"Prices include applicable taxes.","cart.deliveryNote":"Online course, no shipping fee; activated as soon as payment is confirmed.","cart.agreePre":"I have read and agree to the","cart.checkout":"Pay & unlock now","legal.terms":"Terms of Use","legal.privacy":"Personal Data Protection Policy","legal.refund":"Refund Policy","legal.viOnly":"Legal pages are published in Vietnamese only, as required for websites registered in Vietnam. The Vietnamese text is the official version.","ds.eyebrow":"Internal UI kit docs","ds.sub":"Shared colour and typography tokens for the whole React + Tailwind project. Click a swatch to copy its HEX code.","ds.typo":"Typography","footer.followTitle":"Follow Ông Bạn Chí Code","footer.followSub":"Daily tips on computing, coding and AI — short and easy to follow.","footer.ytHandle":"@ongbanchicode","footer.ttHandle":"@ongbanchicode","footer.fbHandle":"Ông Bạn Chí Code page","footer.ghHandle":"@congnc-mindx","footer.slogan":"From absolute zero to clean code. Practical programming and interactive coding.","footer.explore":"Explore","footer.about":"About","footer.policies":"Policies","footer.contact":"Contact","footer.moit":"Registered with the Ministry of Industry and Trade","footer.rights":"All rights reserved.","footer.designSystem":"Design System (internal)","md.copy":"Copy","md.copied":"Copied","md.run":"Run","md.running":"Running…","md.pyLoading":"Loading the Python runner (first time only, a few seconds)…","md.pyLoadError":"Could not load the Python runner. Check your connection and try again.","md.edit":"Edit","md.reset":"Restore original code","md.preview":"Preview","md.result":"Result","md.noOutput":"The program finished without printing anything.","md.tip":"Tip","md.note":"Note","md.warn":"Careful","md.toc":"On this page","blog.badge":"Ông Bạn Chí Code Blog","blog.title":"Coding stories, study tips and real experience","blog.sub":"Short, easy reads for beginners and coders alike: learning paths, fixing errors, tools and AI.","blog.search":"Search articles...","blog.allTags":"All","blog.latest":"Featured","blog.read":"Read","blog.readMinutes":"{n} min read","blog.emptyTitle":"No matching articles yet","blog.emptySub":'Try another keyword or pick "All".',"blog.back":"All articles","blog.notFound":"Article not found.","blog.share":"Found it useful? Share it with a friend!","blog.copyLink":"Copy link","blog.related":"Read next","blog.authorRole":"Author","blog.ctaTheory":"Learn the theory","blog.ctaTheorySub":"Coding, Scratch, GameMaker, OOP, algorithms","blog.ctaPractice":"Practise with grading","blog.ctaPracticeSub":"Write code, earn XP, keep your streak","theory.badge":"Programming theory • Free","theory.titleLead":"Programming theory","theory.titleHighlight":"that just makes sense","theory.sub":"Short lessons, everyday examples and code you can run right on the page. Pick a language and follow the order, or quickly compare how each language writes the same idea.","theory.how1":"Read the key idea","theory.how1Desc":"Explained with familiar examples, no heavy jargon.","theory.how2":"Run the code","theory.how2Desc":'Press "Run" or edit the code inside the lesson.',"theory.how3":"Practise","theory.how3Desc":"Head to Practice for graded exercises.","theory.pickEyebrow":"Choose a topic","theory.pickTitle":"What do you want to learn today?","theory.completed":"Completed","theory.moreLessons":"+{n} more lessons","theory.minutes":"{n} min","theory.start":"Learn {name}","theory.continue":"Continue","theory.compareEyebrow":"Quick comparison","theory.compareTitle":"One idea, four ways to write it","theory.compareSub":"Pick a concept to see how Python, JavaScript, C++ and Java write it differently.","theory.notFound":"Lesson not found.","theory.backAll":"All languages","theory.progressOf":"{done}/{total} lessons understood","theory.topicsCount":"{n} topics","theory.switchLang":"View this lesson in:","theory.lessonN":"Lesson {n}/{total}","theory.allLessons":"All lessons","theory.understood":"Understood","theory.markRead":"Mark as understood","theory.checkTitle":"Got it?","theory.doneTitle":"Great, you’ve got this lesson!","theory.checkSub":"Mark it to track your progress (+10 XP), then do an exercise so it sticks.","theory.practice":"Practise {name}","theory.lessonNav":"Lesson navigation","theory.prev":"Previous","theory.next":"Next lesson","theory.trackDone":"That’s all for now!","theory.pickAnother":"Pick another language to keep going"},Jr={vi:q0,en:W0},ta=[{id:"vi",label:"Tiếng Việt",short:"VI",flag:"🇻🇳"},{id:"en",label:"English",short:"EN",flag:"🇬🇧"}],Sd="obcc_lang";function G0(){var n;try{const e=(n=navigator.languages)!=null&&n.length?navigator.languages:[navigator.language];for(const t of e){const i=String(t||"").toLowerCase();if(i.startsWith("vi"))return"vi";if(i.startsWith("en"))return"en"}}catch{}return"en"}function $0(){try{const n=localStorage.getItem(Sd);if(n==="vi"||n==="en")return n}catch{}return G0()}const Nd=b.createContext(null);function K0(n,e){return e?n.replace(/\{(\w+)\}/g,(t,i)=>e[i]!==void 0?e[i]:t):n}function U0({children:n,overrides:e,forceLang:t}){var f;const i=Bi(),a=e||((f=i.site)==null?void 0:f.texts)||{},[r,s]=b.useState($0),c=t||r,l=p=>{s(p);try{localStorage.setItem(Sd,p)}catch{}};b.useEffect(()=>{t||(document.documentElement.lang=c)},[c,t]);const u=b.useMemo(()=>{const p=Jr[c]||Jr.vi,m=a[c]||{};return{lang:c,setLang:l,t:(h,d)=>{const x=(m[h]||void 0)??p[h]??Jr.vi[h]??h;return typeof x=="string"?K0(x,d):x},pick:h=>h&&typeof h=="object"&&("vi"in h||"en"in h)?h[c]??h.vi:h,money:h=>c==="vi"?`${h.toLocaleString("vi-VN")}đ`:`${h.toLocaleString("en-US")} ₫`,num:h=>h.toLocaleString(c==="vi"?"vi-VN":"en-US"),date:h=>{const d=new Date(h);return Number.isNaN(d.getTime())?h:d.toLocaleDateString(c==="vi"?"vi-VN":"en-US",{day:"numeric",month:"long",year:"numeric"})}}},[c,a]);return o.jsx(Nd.Provider,{value:u,children:n})}function sn(){return b.useContext(Nd)}function Q0({compact:n=!1}){const{lang:e,setLang:t,t:i}=sn(),[a,r]=b.useState(!1),s=b.useRef(null),c=ta.find(l=>l.id===e)||ta[0];return b.useEffect(()=>{if(!a)return;const l=f=>{s.current&&!s.current.contains(f.target)&&r(!1)},u=f=>f.key==="Escape"&&r(!1);return document.addEventListener("mousedown",l),document.addEventListener("keydown",u),()=>{document.removeEventListener("mousedown",l),document.removeEventListener("keydown",u)}},[a]),n?o.jsx("div",{className:"flex rounded-xl border border-slate-800 bg-canvas p-1 text-xs font-bold",role:"group","aria-label":i("lang.label"),children:ta.map(l=>o.jsxs("button",{onClick:()=>t(l.id),"aria-pressed":e===l.id,className:`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 transition ${e===l.id?"bg-sky-500 text-slate-950":"text-slate-400 hover:text-white"}`,children:[o.jsx(Xr,{code:l.id,className:"h-4 w-4"}),l.label]},l.id))}):o.jsxs("div",{ref:s,className:"relative",children:[o.jsx("button",{onClick:()=>r(l=>!l),"aria-haspopup":"listbox","aria-expanded":a,"aria-label":i("lang.label"),title:`${i("lang.label")}: ${c.label}`,className:`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-2 sm:h-9 sm:w-9 transition hover:scale-105 ${a?"ring-sky-500/60":"ring-transparent hover:ring-slate-700"}`,children:o.jsx(Xr,{code:c.id,className:"h-7 w-7 sm:h-8 sm:w-8"})}),a&&o.jsx("ul",{role:"listbox",className:"absolute right-0 top-12 z-50 w-48 max-w-[calc(100vw-2rem)] origin-top-right animate-[pop_.15s_ease-out] overflow-hidden rounded-2xl border border-slate-800 bg-surface p-1.5 shadow-2xl shadow-sky-950/40",children:[...ta].sort((l,u)=>l.label.localeCompare(u.label)).map(l=>o.jsx("li",{children:o.jsxs("button",{role:"option","aria-selected":e===l.id,onClick:()=>{t(l.id),r(!1)},className:`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${e===l.id?"bg-sky-500/10 text-white":"text-slate-300 hover:bg-slate-800/70 hover:text-white"}`,children:[o.jsx(Xr,{code:l.id,className:"h-7 w-7"}),o.jsx("span",{className:"flex-1",children:l.label}),e===l.id&&o.jsx(Qs,{className:"h-4 w-4 text-sky-400"})]})},l.id))})]})}const X0="obcc_theme",Jo=new Set;function Ec(){return document.documentElement.classList.contains("light")?"light":"dark"}function Yo(n){const e=document.documentElement;e.classList.add("theme-anim"),e.classList.toggle("light",n==="light");try{localStorage.setItem(X0,n)}catch{}const t=document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",n==="light"?"#F4F7FB":"#111C3A"),window.clearTimeout(Yo._t),Yo._t=window.setTimeout(()=>e.classList.remove("theme-anim"),400),Jo.forEach(i=>i(n))}function J0(){const[n,e]=b.useState(Ec);b.useEffect(()=>(Jo.add(e),()=>Jo.delete(e)),[]);const t=b.useCallback(()=>Yo(Ec()==="light"?"dark":"light"),[]);return{theme:n,toggle:t}}function Y0({className:n=""}){const{theme:e,toggle:t}=J0(),{t:i}=sn(),a=e==="light";return o.jsxs("button",{type:"button",onClick:t,"aria-label":i(a?"nav.themeDark":"nav.themeLight"),title:i(a?"nav.themeDark":"nav.themeLight"),className:`relative flex h-8 w-8 shrink-0 sm:h-9 sm:w-9 items-center justify-center overflow-hidden rounded-full border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-sky-500/40 hover:text-white ${n}`,children:[o.jsx(Wp,{className:`absolute h-[18px] w-[18px] text-amber-500 transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] ${a?"rotate-0 scale-100 opacity-100":"-rotate-90 scale-0 opacity-0"}`}),o.jsx(Bp,{className:`absolute h-[18px] w-[18px] text-sky-300 transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] ${a?"rotate-90 scale-0 opacity-0":"rotate-0 scale-100 opacity-100"}`})]})}const V={brand:"Ông Bạn Chí Code",domain:"congnc-mindx.github.io/ong-ban-chi-code",type:"ca-nhan",name:"Nguyễn Chí Công",representative:"",taxCode:"",businessRegNo:"",businessRegDate:"",businessRegPlace:"",address:"Gia Lâm, Hà Nội",phone:"",email:"ngchicong.dev@gmail.com",zalo:"",youtube:"https://www.youtube.com/@ongbanchicode",tiktok:"https://www.tiktok.com/@ongbanchicode",facebook:"https://www.facebook.com/ongbanchicode",github:"https://github.com/congnc-mindx",supportHours:"8:00 – 21:00, Thứ Hai đến Chủ nhật",moitUrl:"",moitBadge:"legal/da-thong-bao.png"},Zo={updatedAt:"08/12/2026",refundDays:7,refundMaxProgress:20,refundProcessDays:7,complaintReplyHours:24,complaintResolveDays:7,activationHours:24},Vn=Zo,ia=()=>[`email ${V.email}`,V.phone].filter(Boolean).join(", ")||"các kênh liên hệ ở chân trang",Ua=[{id:"gioi-thieu",title:"Giới thiệu & thông tin chủ sở hữu",short:"Giới thiệu",sections:[{heading:"Về Ông Bạn Chí Code",body:[`${V.brand} là website học lập trình trực tuyến: luyện code tương tác miễn phí và bán các khóa học trực tuyến (khóa Pro) về lập trình web, JavaScript, React, Python, thuật toán và Firebase.`,"Khóa học được cung cấp dưới dạng nội dung số (video, bài đọc, bài tập) học trực tiếp trên website sau khi tài khoản được mở khóa; không có hàng hóa vật lý giao đi."]},{heading:"Thông tin chủ sở hữu website",body:["__OWNER_TABLE__"]}]},{id:"dieu-khoan",title:"Điều khoản sử dụng & điều kiện giao dịch chung",short:"Điều khoản sử dụng",sections:[{heading:"1. Phạm vi áp dụng",body:[`Điều khoản này áp dụng cho mọi người dùng truy cập, đăng ký tài khoản, luyện code và mua khóa học trên website ${V.brand}. Khi tạo tài khoản hoặc thanh toán, bạn xác nhận đã đọc, hiểu và đồng ý với Điều khoản này cùng các chính sách liên quan.`,"Người dùng chưa đủ 16 tuổi nên đăng ký và mua khóa học với sự đồng ý, giám sát của cha mẹ hoặc người giám hộ."]},{heading:"2. Tài khoản người dùng",body:[{list:["Bạn cung cấp thông tin đăng ký chính xác và tự bảo mật mật khẩu của mình.","Mỗi tài khoản dành cho một người học; không chia sẻ, cho thuê hoặc bán lại tài khoản.","Chúng tôi có quyền tạm khóa tài khoản vi phạm Điều khoản (chia sẻ trái phép, gian lận thanh toán, phát tán nội dung khóa học) sau khi đã thông báo cho bạn."]}]},{heading:"3. Quy trình mua khóa học",body:[{list:["Bước 1: Chọn khóa học, xem lộ trình, thời lượng, giá và thêm vào giỏ hàng.","Bước 2: Kiểm tra giỏ hàng, nhập mã giảm giá (nếu có) và xem tổng tiền thanh toán.","Bước 3: Đánh dấu đồng ý Điều khoản và Chính sách hoàn tiền, chọn phương thức và thanh toán.",'Bước 4: Hệ thống xác nhận đơn và mở khóa khóa học trong mục "Khóa học của tôi" của tài khoản. Hợp đồng mua bán được giao kết khi chúng tôi xác nhận đơn hàng thành công.']}]},{heading:"4. Giá và khuyến mại",body:["Giá khóa học niêm yết bằng Việt Nam đồng (VNĐ), đã bao gồm thuế theo quy định, không phát sinh phí giao hàng hay phí ẩn. Mã giảm giá chỉ áp dụng theo điều kiện công bố tại thời điểm sử dụng và không quy đổi thành tiền mặt."]},{heading:"5. Quyền và nghĩa vụ của người học",body:[{list:["Được cung cấp đầy đủ, trung thực thông tin về khóa học trước khi mua; được học đúng nội dung đã công bố.","Được hỗ trợ kỹ thuật, khiếu nại và yêu cầu hoàn tiền theo các chính sách trên website.","Không sao chép, ghi hình, tải về, chia sẻ hoặc bán lại nội dung khóa học dưới mọi hình thức.","Không dùng công cụ luyện code để chạy mã độc, tấn công hoặc làm gián đoạn hệ thống."]}]},{heading:"6. Quyền và nghĩa vụ của chủ sở hữu website",body:[{list:["Công khai đầy đủ thông tin chủ sở hữu, khóa học, giá và các chính sách giao dịch.","Cung cấp khóa học đúng nội dung, thời lượng đã công bố; báo trước khi thay đổi nội dung đáng kể.","Bảo vệ dữ liệu cá nhân của người học theo Chính sách bảo vệ dữ liệu cá nhân.","Tiếp nhận và giải quyết khiếu nại, hoàn tiền theo đúng cam kết."]}]},{heading:"7. Sở hữu trí tuệ",body:[`Toàn bộ video, bài giảng, bài tập, mã nguồn mẫu, logo và nhận diện thương hiệu ${V.brand} thuộc quyền sở hữu của chủ sở hữu website hoặc được cấp phép hợp pháp. Mua khóa học là mua quyền truy cập để học cá nhân, không phải mua quyền sở hữu nội dung.`]},{heading:"8. Giải quyết tranh chấp & luật áp dụng",body:["Điều khoản này được điều chỉnh theo pháp luật Việt Nam. Tranh chấp được ưu tiên giải quyết bằng thương lượng, hòa giải theo Chính sách giải quyết khiếu nại; nếu không thành, các bên có quyền yêu cầu cơ quan nhà nước có thẩm quyền hoặc Tòa án giải quyết.",`Chúng tôi có thể cập nhật Điều khoản; bản mới có hiệu lực kể từ khi đăng trên website và không áp dụng ngược cho đơn hàng đã thanh toán trước đó. Cập nhật lần cuối: ${Vn.updatedAt}.`]}]},{id:"bao-mat",title:"Chính sách bảo vệ dữ liệu cá nhân",short:"Bảo vệ dữ liệu cá nhân",sections:[{heading:"1. Căn cứ",body:["Chính sách được xây dựng theo Luật Bảo vệ dữ liệu cá nhân 2025, Nghị định 356/2025/NĐ-CP, Luật Thương mại điện tử 2025 và Luật Bảo vệ quyền lợi người tiêu dùng 2023. Chúng tôi chỉ xử lý dữ liệu cá nhân khi có sự đồng ý của bạn, trừ trường hợp pháp luật quy định khác."]},{heading:"2. Dữ liệu chúng tôi thu thập",body:[{list:["Thông tin tài khoản: tên hiển thị, email, mật khẩu (được mã hóa).","Thông tin giao dịch: khóa học đã mua, số tiền, thời gian, mã giao dịch thanh toán. Chúng tôi không lưu số thẻ hay mật khẩu ngân hàng.","Dữ liệu học tập: bài đã giải, điểm XP, chuỗi ngày học (streak), tiến độ khóa học.","Dữ liệu kỹ thuật: loại trình duyệt, thiết bị, dữ liệu lưu trên trình duyệt (localStorage) để ghi nhớ đăng nhập và tiến độ."]},"Chúng tôi không thu thập dữ liệu cá nhân nhạy cảm."]},{heading:"3. Mục đích xử lý",body:[{list:["Tạo và quản lý tài khoản, mở khóa khóa học đã mua.","Lưu tiến độ học, chấm bài và cấp huy hiệu.","Xác nhận thanh toán, xuất chứng từ, hoàn tiền và giải quyết khiếu nại.","Gửi thông báo cần thiết về tài khoản, khóa học. Thư giới thiệu/quảng cáo chỉ gửi khi bạn đồng ý và bạn có thể hủy nhận bất cứ lúc nào."]}]},{heading:"4. Thời gian lưu trữ",body:["Dữ liệu tài khoản và học tập được lưu trong thời gian tài khoản còn hoạt động. Khi bạn yêu cầu xóa tài khoản, dữ liệu được xóa hoặc ẩn danh, trừ chứng từ giao dịch phải lưu theo pháp luật về kế toán, thuế."]},{heading:"5. Chia sẻ dữ liệu",body:["Chúng tôi không mua bán dữ liệu cá nhân. Dữ liệu chỉ được chia sẻ khi cần thiết cho: đơn vị trung gian thanh toán để xử lý giao dịch; nhà cung cấp hạ tầng lưu trữ (máy chủ, cơ sở dữ liệu) có cam kết bảo mật; cơ quan nhà nước có thẩm quyền khi có yêu cầu theo quy định pháp luật."]},{heading:"6. Quyền của bạn",body:[{list:["Được biết về việc xử lý dữ liệu cá nhân của mình.","Đồng ý hoặc rút lại sự đồng ý.","Xem, chỉnh sửa hoặc yêu cầu chỉnh sửa dữ liệu.","Yêu cầu xóa dữ liệu, hạn chế hoặc phản đối việc xử lý dữ liệu.","Yêu cầu cung cấp dữ liệu; khiếu nại, tố cáo, khởi kiện và yêu cầu bồi thường theo quy định."]},`Gửi yêu cầu qua ${ia()}. Chúng tôi xác nhận đã nhận yêu cầu và xử lý trong thời hạn pháp luật quy định.`]},{heading:"7. Bảo mật dữ liệu",body:["Website dùng kết nối mã hóa HTTPS; mật khẩu được mã hóa một chiều; quyền truy cập dữ liệu được giới hạn cho người có trách nhiệm. Khi xảy ra sự cố lộ lọt dữ liệu, chúng tôi sẽ thông báo cho bạn và cơ quan chức năng theo quy định."]},{heading:"8. Đơn vị xử lý dữ liệu & liên hệ",body:["__OWNER_SHORT__",`Cập nhật lần cuối: ${Vn.updatedAt}.`]}]},{id:"thanh-toan",title:"Chính sách thanh toán",short:"Thanh toán",sections:[{heading:"1. Phương thức thanh toán",body:[{list:["Chuyển khoản ngân hàng / quét mã VietQR (nội dung chuyển khoản theo mã đơn hiển thị khi thanh toán).","Ví điện tử, thẻ nội địa hoặc thẻ quốc tế qua cổng thanh toán (khi được tích hợp)."]},"Chúng tôi không yêu cầu bạn cung cấp mật khẩu, mã OTP hay thông tin thẻ qua tin nhắn, điện thoại hoặc email."]},{heading:"2. Xác nhận thanh toán",body:[`Thanh toán qua cổng được xác nhận ngay. Chuyển khoản được đối soát và kích hoạt khóa học chậm nhất trong ${Vn.activationHours} giờ. Nếu quá thời hạn mà khóa học chưa mở, vui lòng liên hệ ${ia()} kèm ảnh chụp giao dịch.`]},{heading:"3. Chứng từ",body:["Bạn có thể yêu cầu chứng từ/hóa đơn cho giao dịch theo quy định pháp luật về hóa đơn bằng cách gửi email kèm mã đơn hàng."]},{heading:"4. Hoàn tiền",body:["Tiền hoàn được trả về đúng tài khoản/phương thức bạn đã thanh toán, theo Chính sách đổi trả & hoàn tiền."]}]},{id:"kich-hoat",title:"Chính sách giao nhận & kích hoạt khóa học",short:"Giao nhận & kích hoạt",sections:[{heading:"1. Hình thức cung cấp",body:["Khóa học là nội dung số, được cung cấp trực tuyến trên website, không giao hàng vật lý và không tính phí vận chuyển. Phạm vi cung cấp: toàn quốc và mọi nơi có kết nối Internet."]},{heading:"2. Thời gian kích hoạt",body:[`Khóa học được mở trong mục "Khóa học của tôi" của tài khoản ngay khi thanh toán được xác nhận, chậm nhất ${Vn.activationHours} giờ với hình thức chuyển khoản.`]},{heading:"3. Thời hạn truy cập",body:["Bạn được truy cập khóa học không giới hạn thời gian kể từ khi kích hoạt, trừ khi trang khóa học ghi rõ thời hạn khác. Trường hợp website ngừng hoạt động, chúng tôi sẽ thông báo trước và có phương án hỗ trợ người học."]}]},{id:"hoan-tien",title:"Chính sách đổi trả & hoàn tiền",short:"Đổi trả & hoàn tiền",sections:[{heading:"1. Trường hợp được hoàn tiền",body:[{list:[`Yêu cầu trong vòng ${Vn.refundDays} ngày kể từ khi mua và đã học không quá ${Vn.refundMaxProgress}% nội dung khóa học: hoàn 100% số tiền đã thanh toán.`,"Khóa học không đúng nội dung, thời lượng đã công bố, hoặc lỗi kỹ thuật từ phía chúng tôi khiến bạn không học được mà không khắc phục được: hoàn 100%.","Thanh toán trùng hoặc thanh toán nhầm khóa học (chưa học): hoàn 100% hoặc đổi sang khóa học khác có giá tương đương."]}]},{heading:"2. Trường hợp không áp dụng hoàn tiền",body:[{list:[`Đã quá ${Vn.refundDays} ngày kể từ khi mua, hoặc đã học quá ${Vn.refundMaxProgress}% nội dung (trừ trường hợp lỗi từ phía chúng tôi).`,"Tài khoản bị khóa do vi phạm Điều khoản sử dụng (chia sẻ tài khoản, phát tán nội dung)."]}]},{heading:"3. Đổi khóa học",body:["Trong thời hạn hoàn tiền, bạn có thể đổi sang khóa học khác: thanh toán thêm phần chênh lệch nếu khóa mới đắt hơn, hoặc được hoàn phần chênh lệch nếu rẻ hơn."]},{heading:"4. Quy trình",body:[{list:[`Gửi yêu cầu qua ${ia()}, ghi email tài khoản, mã đơn hàng và lý do.`,`Chúng tôi phản hồi trong ${Vn.complaintReplyHours} giờ làm việc và thông báo kết quả xét duyệt.`,`Tiền được hoàn trong ${Vn.refundProcessDays} ngày làm việc kể từ khi duyệt, về đúng phương thức đã thanh toán; khóa học được thu hồi khỏi tài khoản.`,"Chi phí giao dịch hoàn tiền (nếu có) do chúng tôi chịu."]}]}]},{id:"khieu-nai",title:"Chính sách giải quyết khiếu nại",short:"Giải quyết khiếu nại",sections:[{heading:"1. Kênh tiếp nhận",body:[`Bạn gửi phản ánh, khiếu nại qua ${ia()}${` (hỗ trợ ${V.supportHours})`}. Nội dung nên gồm: họ tên, email tài khoản, mã đơn hàng, mô tả sự việc và hình ảnh minh họa nếu có.`]},{heading:"2. Thời hạn",body:[{list:[`Xác nhận đã tiếp nhận: trong ${Vn.complaintReplyHours} giờ làm việc.`,`Giải quyết và trả lời kết quả: trong ${Vn.complaintResolveDays} ngày làm việc kể từ khi nhận đủ thông tin. Trường hợp phức tạp, chúng tôi thông báo cho bạn lý do và thời gian dự kiến.`]}]},{heading:"3. Nguyên tắc giải quyết",body:["Khiếu nại được giải quyết trên tinh thần thương lượng, hòa giải, tôn trọng quyền lợi hợp pháp của người tiêu dùng. Chúng tôi bảo mật thông tin của người khiếu nại.","Nếu không đồng ý với kết quả, bạn có quyền gửi yêu cầu đến tổ chức hòa giải, Sở Công Thương, Hội Bảo vệ người tiêu dùng nơi cư trú, hoặc khởi kiện tại Tòa án theo quy định của Luật Bảo vệ quyền lợi người tiêu dùng."]}]}],Z0=n=>Ua.find(e=>e.id===n)||Ua[0],nv={"ca-nhan":"Cá nhân","ho-kinh-doanh":"Hộ kinh doanh","doanh-nghiep":"Doanh nghiệp"};function jd(){const n=V.type==="ca-nhan",e=[["Chủ sở hữu website",V.name],["Loại hình",nv[V.type]],[n?"Mã số thuế cá nhân":"Mã số thuế",V.taxCode]];return e.push(["Địa chỉ cư trú",V.address]),e.push(["Điện thoại",V.phone]),e.push(["Email",V.email]),e}function Pd({className:n="h-[18px] w-[18px]"}){return o.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",className:n,"aria-hidden":!0,children:[o.jsx("path",{d:"M21 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7"}),o.jsx("path",{d:"m3 7 9 6 9-6"}),o.jsx("path",{d:"M20.4 15.6a1.7 1.7 0 0 0-2.4 0l-.3.3-.3-.3a1.7 1.7 0 1 0-2.4 2.4l2.7 2.6 2.7-2.6a1.7 1.7 0 0 0 0-2.4z",fill:"currentColor",stroke:"none"})]})}const ev=[{id:"idea",icon:Mp,color:"text-amber-400"},{id:"bug",icon:kp,color:"text-rose-400"},{id:"love",icon:td,color:"text-pink-400"}];function tv({open:n,onClose:e,user:t}){const{t:i}=sn(),[a,r]=b.useState("idea"),[s,c]=b.useState(""),[l,u]=b.useState(""),[f,p]=b.useState("idle");if(b.useEffect(()=>{if(!n)return;p("idle"),u(v=>v||(t!=null&&t.email&&!String(t.email).endsWith(".invalid")?t.email:""));const y=v=>v.key==="Escape"&&e();return document.addEventListener("keydown",y),()=>document.removeEventListener("keydown",y)},[n,t,e]),!n)return null;const m=async y=>{y.preventDefault();const v=s.trim();if(!(v.length<5)){if(!hn){window.location.href=`mailto:${V.email}?subject=${encodeURIComponent(`[Góp ý] ${i(`fb.kind.${a}`)}`)}&body=${encodeURIComponent(v)}`,p("done");return}p("sending");try{await gf({kind:a,message:v,email:l.trim(),page:window.location.hash,uid:t==null?void 0:t.uid,username:t==null?void 0:t.username}),p("done"),c("")}catch{p("error")}}};return o.jsx("div",{className:"fixed inset-0 z-[70] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4",onMouseDown:y=>y.target===y.currentTarget&&e(),children:o.jsxs("div",{role:"dialog","aria-modal":"true","aria-labelledby":"fb-title",className:"w-full max-w-md animate-[pop_.18s_ease-out] rounded-t-3xl border border-slate-800 bg-surface p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:pb-6",children:[o.jsxs("div",{className:"flex items-start justify-between gap-3",children:[o.jsxs("div",{className:"flex items-center gap-3",children:[o.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-500/15 text-pink-400",children:o.jsx(Pd,{className:"h-5 w-5"})}),o.jsxs("div",{children:[o.jsx("h2",{id:"fb-title",className:"text-base font-extrabold text-white",children:i("fb.title")}),o.jsx("p",{className:"text-xs text-slate-400",children:i("fb.sub")})]})]}),o.jsx("button",{onClick:e,"aria-label":i("common.close"),className:"rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white",children:o.jsx(xe,{className:"h-5 w-5"})})]}),f==="done"?o.jsxs("div",{className:"py-10 text-center",children:[o.jsx(st,{className:"mx-auto h-12 w-12 text-emerald-400"}),o.jsx("p",{className:"mt-4 text-base font-bold text-white",children:i("fb.thanks")}),o.jsx("p",{className:"mt-1 text-sm text-slate-400",children:i("fb.thanksSub")}),o.jsx("button",{onClick:e,className:"mt-6 rounded-xl border border-slate-700 px-5 py-2 text-sm font-bold text-slate-200 hover:border-sky-500/50",children:i("common.close")})]}):o.jsxs("form",{onSubmit:m,className:"mt-5 space-y-4",children:[o.jsx("div",{className:"grid grid-cols-3 gap-2",children:ev.map(({id:y,icon:v,color:k})=>o.jsxs("button",{type:"button",onClick:()=>r(y),"aria-pressed":a===y,className:`flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 text-xs font-bold transition ${a===y?"border-sky-500/60 bg-sky-500/10 text-white":"border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white"}`,children:[o.jsx(v,{className:`h-5 w-5 ${k}`}),i(`fb.kind.${y}`)]},y))}),o.jsx("textarea",{required:!0,minLength:5,maxLength:2e3,rows:5,value:s,onChange:y=>c(y.target.value),placeholder:i(`fb.ph.${a}`),className:"w-full resize-none rounded-2xl border border-slate-800 bg-canvas px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none"}),o.jsx("input",{type:"email",value:l,onChange:y=>u(y.target.value),placeholder:i("fb.email"),className:"w-full rounded-xl border border-slate-800 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none"}),f==="error"&&o.jsx("p",{className:"text-xs text-rose-400",children:i("fb.error")}),o.jsxs("button",{type:"submit",disabled:f==="sending"||s.trim().length<5,className:"flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:opacity-50",children:[f==="sending"?o.jsx(Ei,{className:"h-4 w-4 animate-spin"}):o.jsx(Fp,{className:"h-4 w-4"}),i("fb.send")]})]})]})})}const Ed={home:"",courses:"khoa-hoc",theory:"ly-thuyet",practice:"luyen-code",blog:"blog",account:"tai-khoan",legal:"chinh-sach",admin:"admin",learn:"hoc",roadmap:"lo-trinh",playground:"san-choi",leaderboard:"bang-xep-hang",about:"gioi-thieu"},iv={...Object.fromEntries(Object.entries(Ed).map(([n,e])=>[e,n])),"goc-hoc-tap":"account"};function Lc(n=window.location.hash){const t=n.replace(/^#\/?/,"").split("?")[0].split("/").filter(Boolean).map(decodeURIComponent);return{page:iv[t[0]||""]||"home",params:t.slice(1)}}function cn(n,...e){const t=Ed[n]??"",i=e.filter(Boolean).map(encodeURIComponent);return"#/"+[t,...i].filter(Boolean).join("/")}function se(n,...e){const t=cn(n,...e);if(window.location.hash===t){window.scrollTo({top:0,behavior:"smooth"});return}window.location.hash=t}function Ld(n,e){const t=b.useRef(null);return b.useEffect(()=>{if(!n)return;const i=r=>t.current&&!t.current.contains(r.target)&&e(!1),a=r=>r.key==="Escape"&&e(!1);return document.addEventListener("mousedown",i),document.addEventListener("keydown",a),()=>{document.removeEventListener("mousedown",i),document.removeEventListener("keydown",a)}},[n,e]),t}function av({href:n,active:e,children:t}){return o.jsx("a",{href:n,"aria-current":e?"page":void 0,className:`whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${e?"bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30":"text-slate-300 hover:bg-slate-800/70 hover:text-white"}`,children:t})}function rv({item:n,activePage:e}){const{pick:t}=sn(),[i,a]=b.useState(!1),r=Ld(i,a),s=dd(n,e),c=(n.children||[]).filter(l=>!l.hidden);return b.useEffect(()=>a(!1),[e]),o.jsxs("div",{ref:r,className:"relative",onMouseLeave:()=>a(!1),children:[o.jsxs("button",{onClick:()=>a(l=>!l),onMouseEnter:()=>a(!0),"aria-haspopup":"true","aria-expanded":i,className:`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${s?"bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30":"text-slate-300 hover:bg-slate-800/70 hover:text-white"}`,children:[t(n.label),o.jsx(Xs,{className:`h-3.5 w-3.5 transition-transform ${i?"rotate-180":""}`})]}),i&&o.jsx("div",{className:"absolute left-1/2 top-full z-50 w-[23rem] -translate-x-1/2 pt-2",children:o.jsx("div",{className:"animate-[pop_.15s_ease-out] overflow-hidden rounded-2xl border border-slate-800 bg-surface p-2 shadow-2xl shadow-sky-950/60",children:c.map(l=>{const u=ci[l.icon]||ci.link,f=l.page&&l.page===e,p=!!l.href&&/^https?:/.test(l.href);return o.jsxs("a",{href:nl(l,cn),target:p?"_blank":void 0,rel:p?"noreferrer":void 0,onClick:()=>a(!1),className:`flex items-start gap-3 rounded-xl p-3 transition ${f?"bg-sky-500/10":"hover:bg-slate-800/60"}`,children:[o.jsx("span",{className:`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${$a[l.tone]||$a.sky}`,children:o.jsx(u,{className:"h-5 w-5"})}),o.jsxs("span",{className:"min-w-0",children:[o.jsxs("span",{className:`flex items-center gap-1.5 text-sm font-bold ${f?"text-sky-300":"text-white"}`,children:[t(l.label),p&&o.jsx(Js,{className:"h-3 w-3 text-slate-500"})]}),l.desc&&o.jsx("span",{className:"mt-0.5 block text-xs leading-relaxed text-slate-400",children:t(l.desc)})]})]},l.id)})})})]})}function Mc({user:n,size:e="h-8 w-8 text-xs"}){return n.photoURL?o.jsx("img",{src:n.photoURL,alt:"",referrerPolicy:"no-referrer",className:`shrink-0 rounded-full object-cover ${e}`}):o.jsx("span",{className:`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 font-extrabold text-white ${e}`,children:n.name.charAt(0).toUpperCase()})}function ov({user:n,xp:e,streak:t,syncState:i,onLogout:a,isAdmin:r,canPreview:s,viewAs:c}){const{t:l}=sn(),[u,f]=b.useState(!1),p=Ld(u,f),m=Math.floor(e/250)+1,y="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800/70 hover:text-white";return o.jsxs("div",{ref:p,className:"relative",children:[o.jsxs("button",{onClick:()=>f(v=>!v),"aria-haspopup":"true","aria-expanded":u,"aria-label":l("nav.account"),className:"flex items-center gap-1 rounded-full p-0.5 ring-1 ring-slate-700 transition hover:ring-sky-500/60",children:[o.jsx(Mc,{user:n}),o.jsx(Xs,{className:"mr-1 hidden h-3 w-3 text-slate-400 sm:block"})]}),u&&o.jsxs("div",{className:"absolute right-0 top-12 z-50 w-[min(16rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-800 bg-surface shadow-2xl shadow-sky-950/60",children:[o.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 p-4",children:[o.jsx(Mc,{user:n,size:"h-10 w-10 text-sm"}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("p",{className:"truncate text-sm font-bold text-white",children:n.name}),o.jsx("p",{className:"truncate text-xs text-slate-500",children:n.email})]})]}),r?o.jsx("nav",{className:"p-2",onClick:()=>f(!1),children:o.jsxs("a",{href:cn("admin"),className:`${y} text-sky-300`,children:[o.jsx(sd,{className:"h-4 w-4"})," ",l("nav.admin")]})}):o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 px-4 py-2.5 text-xs font-bold",children:[o.jsxs("span",{className:"flex items-center gap-1 text-amber-400",children:[o.jsx(Pp,{className:"h-3.5 w-3.5 fill-amber-400"}),l("nav.streakDays",{n:t})]}),o.jsx("span",{className:"h-3 w-px bg-slate-700"}),o.jsxs("span",{className:"text-sky-400",children:[e," XP"]}),o.jsx("span",{className:"h-3 w-px bg-slate-700"}),o.jsxs("span",{className:"text-slate-300",children:["Lv.",m]})]}),i&&i!=="idle"&&n.uid!=="local"&&o.jsxs("p",{className:`flex items-center gap-1.5 border-b border-slate-800 px-4 py-2 text-[11px] ${i==="error"?"text-amber-300":"text-slate-500"}`,children:[i==="error"?o.jsx(Tp,{className:"h-3.5 w-3.5"}):o.jsx(Sp,{className:"h-3.5 w-3.5"}),l(`sync.${i}`)]}),o.jsxs("nav",{className:"p-2",onClick:()=>f(!1),children:[o.jsxs("a",{href:cn("account"),className:y,children:[o.jsx(Up,{className:"h-4 w-4"})," ",l("nav.profile")]}),o.jsxs("a",{href:cn("account","khoa-hoc"),className:y,children:[o.jsx(Ii,{className:"h-4 w-4"})," ",l("nav.myCourses")]}),o.jsxs("a",{href:cn("account","tien-do"),className:y,children:[o.jsx(wp,{className:"h-4 w-4"})," ",l("nav.myProgress")]}),o.jsxs("a",{href:cn("account","huy-hieu"),className:y,children:[o.jsx(bp,{className:"h-4 w-4"})," ",l("nav.myBadges")]})]})]}),s&&o.jsxs("div",{className:"border-t border-slate-800 p-2",children:[o.jsxs("p",{className:"flex items-center gap-1.5 px-3 pb-1 pt-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400",children:[o.jsx(Ys,{className:"h-3.5 w-3.5"})," Xem web như"]}),[["","Quản trị (bình thường)"],...Object.entries(Wa).map(([v,k])=>[v,k.vi])].map(([v,k])=>o.jsxs("button",{onClick:()=>{f(!1),Qo(v||null)},className:`flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-left text-sm transition hover:bg-slate-800/70 ${(c||"")===v?"font-bold text-amber-300":"text-slate-300"}`,children:[o.jsx("span",{className:`h-2 w-2 shrink-0 rounded-full ${(c||"")===v?"bg-amber-400":"bg-slate-700"}`}),k]},v||"admin"))]}),o.jsx("div",{className:"border-t border-slate-800 p-2",children:o.jsxs("button",{onClick:()=>{f(!1),a()},className:"flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-rose-500/10 hover:text-rose-300",children:[o.jsx(Dp,{className:"h-4 w-4"})," ",l("nav.logout")]})})]})]})}function sv({activePage:n,user:e,authReady:t=!0,syncState:i,onOpenAuth:a,onLogout:r,cartCount:s,onOpenCart:c,xp:l,streak:u,isAdmin:f=!1,canPreview:p=!1,viewAs:m=null,onOpenFeedback:y}){const{t:v,pick:k}=sn(),A=Td();return o.jsx("header",{className:"sticky top-0 z-40 border-b border-slate-800/80 bg-canvas/85 pt-[env(safe-area-inset-top)] backdrop-blur-xl",children:o.jsxs("div",{className:"mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8",children:[o.jsxs("a",{href:cn("home"),className:"group flex min-w-0 items-center gap-2 text-left focus:outline-none sm:gap-3",children:[o.jsx("div",{className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-glow transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10",children:o.jsx($p,{className:"h-5 w-5 text-white"})}),o.jsxs("div",{className:"min-w-0 leading-tight",children:[o.jsxs("span",{className:"block whitespace-nowrap text-sm font-extrabold leading-tight tracking-tight text-white max-[440px]:leading-[1.05] sm:text-base",children:["Ông Bạn ",o.jsx("span",{className:"text-sky-400 max-[440px]:block",children:"Chí Code"})]}),o.jsx("span",{className:"hidden text-[11px] font-medium text-slate-400 min-[441px]:block",children:v("brand.motto")})]})]}),o.jsx("nav",{className:"hidden items-center gap-1 lg:flex","aria-label":v("nav.aria"),children:A.map(g=>g.children?o.jsx(rv,{item:g,activePage:n},g.id):o.jsx(av,{href:nl(g,cn),active:dd(g,n),children:k(g.label)},g.id))}),o.jsxs("div",{className:"flex shrink-0 items-center gap-1 sm:gap-2",children:[o.jsx("button",{onClick:y,"aria-label":v("nav.feedback"),title:v("nav.feedback"),className:`h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-pink-400/50 hover:text-pink-400 sm:flex sm:h-9 sm:w-9 ${s>0?"hidden":"flex"}`,children:o.jsx(Pd,{})}),o.jsx(Y0,{}),o.jsx(Q0,{}),!f&&o.jsxs("button",{onClick:c,className:`relative h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 sm:flex sm:h-10 sm:w-10 ${s>0?"flex":"hidden"} text-slate-300 transition hover:border-sky-500/40 hover:text-white`,"aria-label":v("nav.openCart"),children:[o.jsx(cd,{className:"h-4 w-4"}),s>0&&o.jsx("span",{className:"absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-sky-500 px-1 text-[11px] font-bold text-slate-950",children:s})]}),t?e?o.jsx(ov,{user:e,xp:l,streak:u,syncState:i,onLogout:r,isAdmin:f,canPreview:p,viewAs:m}):o.jsxs("button",{onClick:a,className:"inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-2.5 text-[13px] sm:px-3 sm:text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.98] sm:px-4",children:[o.jsx(gr,{className:"h-4 w-4"}),o.jsx("span",{className:"hidden sm:inline",children:v("cta.startFree")}),o.jsx("span",{className:"sm:hidden",children:v("cta.startShort")})]}):o.jsx("span",{className:"h-9 w-9 animate-pulse rounded-full bg-slate-800 md:w-40 md:rounded-xl","aria-hidden":!0})]})]})})}function ge({v:n}){return n?o.jsx(o.Fragment,{children:n}):o.jsx("span",{className:"text-amber-400",children:"Đang cập nhật"})}function Md(){return o.jsxs("dl",{className:"grid grid-cols-1 gap-x-6 gap-y-3 rounded-2xl border border-slate-800 bg-canvas p-5 text-sm sm:grid-cols-[200px_1fr]",children:[jd().map(([n,e])=>o.jsxs(Xa.Fragment,{children:[o.jsx("dt",{className:"font-semibold text-slate-400",children:n}),o.jsx("dd",{className:"text-slate-100",children:o.jsx(ge,{v:e})})]},n)),o.jsx("dt",{className:"font-semibold text-slate-400",children:"Tên miền"}),o.jsx("dd",{className:"text-slate-100",children:V.domain})]})}function lv(){return o.jsxs("p",{children:["Chủ sở hữu và đơn vị xử lý dữ liệu: ",o.jsx(ge,{v:V.name}),". Địa chỉ: ",o.jsx(ge,{v:V.address}),". Email: ",o.jsx(ge,{v:V.email}),". Điện thoại: ",o.jsx(ge,{v:V.phone}),"."]})}function cv({item:n}){return n==="__OWNER_TABLE__"?o.jsx(Md,{}):n==="__OWNER_SHORT__"?o.jsx(lv,{}):typeof n=="string"?o.jsx("p",{children:n}):o.jsx("ul",{className:"list-disc space-y-1.5 pl-5 marker:text-sky-500",children:n.list.map(e=>o.jsx("li",{children:e},e))})}function hv({docId:n,onOpenDoc:e}){const{t,lang:i}=sn(),a=Z0(n);return b.useEffect(()=>{document.title=`${a.title} · ${V.brand}`},[a]),o.jsx("div",{className:"mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8",children:o.jsxs("div",{className:"grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]",children:[o.jsxs("nav",{"aria-label":"Chính sách",className:"lg:sticky lg:top-24 lg:self-start",children:[o.jsx("p",{className:"mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-500",children:"Chính sách & thông tin"}),o.jsx("ul",{className:"flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0",children:Ua.map(r=>o.jsx("li",{className:"shrink-0",children:o.jsxs("button",{onClick:()=>e(r.id),"aria-current":r.id===a.id?"page":void 0,className:`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${r.id===a.id?"bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40":"text-slate-400 hover:bg-slate-800/60 hover:text-white"}`,children:[r.short,o.jsx(_p,{className:"hidden h-3.5 w-3.5 lg:block"})]})},r.id))})]}),o.jsxs("article",{className:"rounded-3xl border border-slate-800 bg-surface p-6 sm:p-10",children:[i!=="vi"&&o.jsxs("p",{lang:"en",className:"mb-6 flex items-start gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-xs leading-relaxed text-sky-200",children:[o.jsx(qa,{className:"mt-0.5 h-4 w-4 shrink-0"}),t("legal.viOnly")]}),o.jsxs("div",{lang:"vi",className:"flex items-center gap-3",children:[o.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400",children:o.jsx(jp,{className:"h-5 w-5"})}),o.jsx("h1",{className:"text-xl font-extrabold text-white sm:text-2xl",children:a.title})]}),o.jsx("div",{lang:"vi",className:"mt-8 space-y-8 text-sm leading-relaxed text-slate-300",children:a.sections.map(r=>o.jsxs("section",{className:"space-y-3",children:[o.jsx("h2",{className:"text-base font-bold text-white",children:r.heading}),r.body.map((s,c)=>o.jsx(cv,{item:s},c))]},r.heading))})]})]})})}const uv=Object.freeze(Object.defineProperty({__proto__:null,OwnerTable:Md,Value:ge,default:hv},Symbol.toStringTag,{value:"Module"}));function dv({className:n="h-4 w-4"}){return o.jsx("svg",{viewBox:"0 0 24 24",className:n,fill:"currentColor","aria-hidden":"true",children:o.jsx("path",{d:"M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"})})}function gv({className:n="h-4 w-4"}){return o.jsx("svg",{viewBox:"0 0 24 24",className:n,fill:"currentColor","aria-hidden":"true",children:o.jsx("path",{d:"M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 1 0 5.4 6.3V8.6a8.2 8.2 0 0 0 4.8 1.5V6.7a4.8 4.8 0 0 1-4.8-4.7Z"})})}function mv({className:n="h-4 w-4"}){return o.jsx("svg",{viewBox:"0 0 24 24",className:n,fill:"currentColor","aria-hidden":"true",children:o.jsx("path",{d:"M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z"})})}function pv({className:n="h-4 w-4"}){return o.jsx("svg",{viewBox:"0 0 24 24",className:n,fill:"currentColor","aria-hidden":"true",children:o.jsx("path",{d:"M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"})})}const Dd=[{id:"facebook",name:"Facebook",handleKey:"footer.fbHandle",Icon:mv,tone:"hover:border-blue-500/50 hover:bg-blue-500/10 [&_.ic]:bg-blue-500/15 [&_.ic]:text-blue-400",icon:"hover:bg-blue-500/20 hover:text-blue-400"},{id:"youtube",name:"YouTube",handleKey:"footer.ytHandle",Icon:dv,tone:"hover:border-rose-500/50 hover:bg-rose-500/10 [&_.ic]:bg-rose-500/15 [&_.ic]:text-rose-400",icon:"hover:bg-rose-500/20 hover:text-rose-400"},{id:"tiktok",name:"TikTok",handleKey:"footer.ttHandle",Icon:gv,tone:"hover:border-cyan-400/50 hover:bg-cyan-400/10 [&_.ic]:bg-cyan-400/15 [&_.ic]:text-cyan-300",icon:"hover:bg-cyan-400/20 hover:text-cyan-300"},{id:"github",name:"GitHub",handleKey:"footer.ghHandle",Icon:pv,tone:"hover:border-slate-400/50 hover:bg-slate-400/10 [&_.ic]:bg-slate-400/15 [&_.ic]:text-slate-200",icon:"hover:bg-slate-400/20 hover:text-white"}],fv="/ong-ban-chi-code/";function yv({className:n="grid grid-cols-2 gap-3 lg:grid-cols-4"}){const{t:e}=sn(),t=Dd.filter(i=>V[i.id]);return o.jsx("div",{className:n,children:t.map(({id:i,name:a,handleKey:r,Icon:s,tone:c})=>o.jsxs("a",{href:V[i],target:"_blank",rel:"noopener noreferrer",className:`group flex items-center gap-3 rounded-2xl border border-slate-800 bg-surface px-4 py-3 transition ${c}`,children:[o.jsx("span",{className:"ic flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",children:o.jsx(s,{className:"h-[18px] w-[18px]"})}),o.jsxs("span",{className:"min-w-0 flex-1 leading-tight",children:[o.jsx("span",{className:"block text-xs font-bold text-white",children:a}),o.jsx("span",{className:"block truncate text-[11px] text-slate-500",children:e(r)})]}),o.jsx(vp,{className:"h-4 w-4 text-slate-600 transition group-hover:text-white"})]},i))})}function vv({onOpenLegal:n,onOpenDesignSystem:e,hideFollow:t=!1}){const{t:i}=sn(),a=new Date().getFullYear(),r=Dd.filter(c=>V[c.id]),s="text-left text-slate-400 transition hover:text-white";return o.jsxs("footer",{className:"border-t border-slate-800/80 bg-canvas text-xs text-slate-400",children:[!t&&r.length>0&&o.jsx("div",{className:"border-b border-slate-800/80",children:o.jsxs("div",{className:"mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8",children:[o.jsxs("div",{children:[o.jsx("p",{className:"text-sm font-extrabold text-white",children:i("footer.followTitle")}),o.jsx("p",{className:"mt-1 text-xs text-slate-400",children:i("footer.followSub")})]}),o.jsx(yv,{})]})}),o.jsxs("div",{className:"mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.5fr_1fr_1.1fr_1.2fr] lg:px-8",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx("img",{src:fv+"avatar.png",alt:"",className:"h-10 w-10 rounded-xl border border-slate-700"}),o.jsx("span",{className:"text-sm font-bold text-slate-100",children:V.brand})]}),o.jsx("p",{className:"mt-3 leading-relaxed",children:i("footer.slogan")}),o.jsx("dl",{className:"mt-4 space-y-1.5 leading-relaxed",children:jd().filter(([c])=>!["Điện thoại","Email","Loại hình"].includes(c)&&!c.startsWith("Địa chỉ")).map(([c,l])=>o.jsxs("div",{children:[o.jsxs("dt",{className:"inline font-semibold text-slate-300",children:[c,": "]}),o.jsx("dd",{className:"inline",children:o.jsx(ge,{v:l})})]},c))})]}),o.jsxs("div",{children:[o.jsx("h3",{className:"mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-200",children:i("footer.explore")}),o.jsx("ul",{className:"space-y-2.5",children:[["roadmap","nav.roadmap"],["courses","nav.courses"],["theory","nav.theory"],["practice","nav.practice"],["playground","nav.playground"],["leaderboard","nav.leaderboard"],["blog","nav.blog"],["about","nav.about"]].map(([c,l])=>o.jsx("li",{children:o.jsx("a",{href:cn(c),className:s,children:i(l)})},c))})]}),o.jsxs("div",{children:[o.jsx("h3",{className:"mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-200",children:i("footer.policies")}),o.jsx("ul",{className:"space-y-2.5",children:Ua.filter(c=>c.id!=="gioi-thieu").map(c=>o.jsx("li",{children:o.jsx("button",{onClick:()=>n(c.id),className:s,children:c.short})},c.id))})]}),o.jsxs("div",{children:[o.jsx("h3",{className:"mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-200",children:i("footer.contact")}),o.jsxs("ul",{className:"space-y-2.5 leading-relaxed",children:[o.jsxs("li",{className:"flex gap-2",children:[o.jsx(Op,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"}),o.jsx(ge,{v:V.address})]}),o.jsxs("li",{className:"flex gap-2",children:[o.jsx(Rp,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"}),o.jsx(ge,{})]}),o.jsxs("li",{className:"flex gap-2",children:[o.jsx(ad,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"}),o.jsx("a",{href:`mailto:${V.email}`,className:"break-all hover:text-white",children:V.email})]}),o.jsxs("li",{className:"flex gap-2",children:[o.jsx(dr,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"}),V.supportHours]})]}),o.jsxs("div",{className:"mt-4 flex gap-2",children:[r.map(({id:c,name:l,Icon:u,icon:f})=>o.jsx("a",{href:V[c],target:"_blank",rel:"noopener noreferrer","aria-label":l,title:l,className:`flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 transition ${f}`,children:o.jsx(u,{})},c)),V.zalo]}),V.moitUrl]})]}),o.jsx("div",{className:"border-t border-slate-800/80",children:o.jsxs("div",{className:"mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-[11px] text-slate-500 sm:flex-row sm:px-6 lg:px-8",children:[o.jsxs("p",{children:["© ",a," ",V.brand,` · ${V.name}`,". ",i("footer.rights")]}),o.jsxs("button",{onClick:e,className:"inline-flex items-center gap-1 hover:text-sky-400",children:[o.jsx(Hp,{className:"h-3.5 w-3.5"})," ",i("footer.designSystem")]})]})})]})}const rn=n=>({...n,difficulty:{basic:"Dễ",intermediate:"Trung bình",advanced:"Khó"}[n.level]}),xv=[rn({id:"py-1",level:"basic",title:"Tính tổng các số chẵn trong danh sách",xp:60,functionName:"tong_so_chan",description:"Viết hàm tong_so_chan(nums) nhận vào một list số nguyên và trả về tổng của tất cả các số chẵn có trong danh sách.",examples:[{input:"tong_so_chan([1, 2, 3, 4, 6])",output:"12"},{input:"tong_so_chan([1, 3, 5])",output:"0"}],hints:["Số chẵn là số chia hết cho 2: n % 2 == 0.","Dùng vòng lặp for n in nums hoặc sum(n for n in nums if n % 2 == 0).","Nhớ return kết quả cuối cùng."],starterCode:`def tong_so_chan(nums):
    # Viết code Python tại đây
    pass`,solutionCode:`def tong_so_chan(nums):
    return sum(n for n in nums if n % 2 == 0)`,testCases:[{label:"List [1, 2, 3, 4, 6]",args:[[1,2,3,4,6]],expected:12},{label:"List chỉ có số lẻ [1, 3, 5]",args:[[1,3,5]],expected:0},{label:"List có số âm [-4, -1, 2, 8]",args:[[-4,-1,2,8]],expected:6},{label:"List rỗng",args:[[]],expected:0}]}),rn({id:"py-2",level:"basic",title:"Đếm số từ trong câu",xp:70,functionName:"dem_so_tu",description:"Viết hàm dem_so_tu(cau) trả về số lượng từ trong chuỗi đầu vào (bỏ qua khoảng trắng thừa ở đầu, cuối hoặc giữa các từ).",examples:[{input:'dem_so_tu("Ông Bạn Chí Code")',output:"4"},{input:'dem_so_tu("  Hoc   Python  vui ")',output:"3"}],hints:["Phương thức .split() không truyền tham số tự động tách theo mọi khoảng trắng thừa.","Dùng hàm len(...) để đếm số phần tử trong danh sách sau khi tách."],starterCode:`def dem_so_tu(cau):
    # Trả về số từ trong câu
    pass`,solutionCode:`def dem_so_tu(cau):
    return len(cau.split())`,testCases:[{label:"Câu chuẩn 4 từ",args:["Ông Bạn Chí Code"],expected:4},{label:"Câu nhiều khoảng trắng thừa",args:["  Hoc   Python  vui "],expected:3},{label:"Chuỗi rỗng",args:["   "],expected:0}]}),rn({id:"py-3",level:"basic",title:"Đổi độ C sang độ F",xp:50,functionName:"doi_sang_f",description:"Viết hàm doi_sang_f(c) đổi nhiệt độ từ độ C sang độ F theo công thức F = C × 9 / 5 + 32.",examples:[{input:"doi_sang_f(100)",output:"212.0"},{input:"doi_sang_f(37)",output:"98.6"}],hints:["Phép nhân trong Python là *, phép chia là /.","return c * 9 / 5 + 32"],starterCode:`def doi_sang_f(c):
    # Đổi độ C sang độ F
    pass`,solutionCode:`def doi_sang_f(c):
    return c * 9 / 5 + 32`,testCases:[{label:"0°C",args:[0],expected:32},{label:"100°C",args:[100],expected:212},{label:"37°C (thân nhiệt)",args:[37],expected:98.6},{label:"-40°C",args:[-40],expected:-40}],en:{title:"Celsius to Fahrenheit",description:"Write doi_sang_f(c) that converts a Celsius temperature to Fahrenheit using F = C × 9 / 5 + 32.",hints:["Multiply with *, divide with /.","return c * 9 / 5 + 32"],tests:["0°C","100°C","37°C (body temperature)","-40°C"]}}),rn({id:"py-4",level:"basic",title:"Xếp loại học lực",xp:60,functionName:"xep_loai",description:'Viết hàm xep_loai(diem) trả về "Giỏi" nếu điểm từ 8 trở lên, "Khá" nếu từ 6.5, "Trung bình" nếu từ 5, còn lại là "Yếu".',examples:[{input:"xep_loai(8.5)",output:'"Giỏi"'},{input:"xep_loai(4)",output:'"Yếu"'}],hints:["Dùng if / elif / else, kiểm tra từ điểm cao xuống thấp.",'Nhớ dùng >= để điểm đúng bằng 8 vẫn được "Giỏi".'],starterCode:`def xep_loai(diem):
    # Trả về "Giỏi", "Khá", "Trung bình" hoặc "Yếu"
    pass`,solutionCode:`def xep_loai(diem):
    if diem >= 8:
        return "Giỏi"
    elif diem >= 6.5:
        return "Khá"
    elif diem >= 5:
        return "Trung bình"
    return "Yếu"`,testCases:[{label:"Điểm 9",args:[9],expected:"Giỏi"},{label:"Điểm đúng 8",args:[8],expected:"Giỏi"},{label:"Điểm 7",args:[7],expected:"Khá"},{label:"Điểm 5",args:[5],expected:"Trung bình"},{label:"Điểm 3.5",args:[3.5],expected:"Yếu"}],en:{title:"Grade the score",description:'Write xep_loai(diem) that returns "Giỏi" (excellent) for 8 and above, "Khá" (good) from 6.5, "Trung bình" (average) from 5, otherwise "Yếu" (weak).',hints:["Use if / elif / else, checking from the highest score down.",'Use >= so a score of exactly 8 is still "Giỏi".'],tests:["Score 9","Score exactly 8","Score 7","Score 5","Score 3.5"]}}),rn({id:"py-5",level:"basic",title:"Đảo ngược chuỗi",xp:50,functionName:"dao_nguoc",description:"Viết hàm dao_nguoc(s) trả về chuỗi s viết theo thứ tự ngược lại.",examples:[{input:'dao_nguoc("python")',output:'"nohtyp"'},{input:'dao_nguoc("abc")',output:'"cba"'}],hints:["Cắt chuỗi với bước -1: s[::-1].",'Hoặc dùng "".join(reversed(s)).'],starterCode:`def dao_nguoc(s):
    pass`,solutionCode:`def dao_nguoc(s):
    return s[::-1]`,testCases:[{label:'"python"',args:["python"],expected:"nohtyp"},{label:'"Chí Code"',args:["Chí Code"],expected:"edoC íhC"},{label:"Chuỗi rỗng",args:[""],expected:""}],en:{title:"Reverse a string",description:"Write dao_nguoc(s) that returns the string s in reverse order.",hints:["Slice with step -1: s[::-1].",'Or use "".join(reversed(s)).'],tests:['"python"','"Chí Code"',"Empty string"]}}),rn({id:"py-6",level:"basic",title:"Tính giai thừa",xp:60,functionName:"giai_thua",description:"Viết hàm giai_thua(n) trả về n! = 1 × 2 × … × n. Quy ước 0! = 1.",examples:[{input:"giai_thua(5)",output:"120"},{input:"giai_thua(0)",output:"1"}],hints:["Bắt đầu với ket_qua = 1.","Dùng for i in range(2, n + 1): ket_qua *= i"],starterCode:`def giai_thua(n):
    pass`,solutionCode:`def giai_thua(n):
    ket_qua = 1
    for i in range(2, n + 1):
        ket_qua *= i
    return ket_qua`,testCases:[{label:"5!",args:[5],expected:120},{label:"0!",args:[0],expected:1},{label:"1!",args:[1],expected:1},{label:"10!",args:[10],expected:3628800}],en:{title:"Factorial",description:"Write giai_thua(n) that returns n! = 1 × 2 × … × n. By definition 0! = 1.",hints:["Start with result = 1.","Use for i in range(2, n + 1): result *= i"],tests:["5!","0!","1!","10!"]}}),rn({id:"py-7",level:"basic",title:"Tìm số lớn nhất (không dùng max)",xp:70,functionName:"tim_lon_nhat",description:"Viết hàm tim_lon_nhat(ds) trả về số lớn nhất trong danh sách (danh sách luôn có ít nhất 1 phần tử). Hãy thử tự viết bằng vòng lặp thay vì dùng max().",examples:[{input:"tim_lon_nhat([3, 9, 2])",output:"9"},{input:"tim_lon_nhat([-5, -2, -8])",output:"-2"}],hints:["Giả sử phần tử đầu tiên là lớn nhất: lon_nhat = ds[0].","Duyệt từng số, gặp số lớn hơn thì cập nhật lon_nhat."],starterCode:`def tim_lon_nhat(ds):
    pass`,solutionCode:`def tim_lon_nhat(ds):
    lon_nhat = ds[0]
    for x in ds:
        if x > lon_nhat:
            lon_nhat = x
    return lon_nhat`,testCases:[{label:"[3, 9, 2]",args:[[3,9,2]],expected:9},{label:"Toàn số âm",args:[[-5,-2,-8]],expected:-2},{label:"Một phần tử",args:[[42]],expected:42},{label:"Số lớn nhất ở cuối",args:[[1,2,3,100]],expected:100}],en:{title:"Find the largest (without max)",description:"Write tim_lon_nhat(ds) that returns the largest number in the list (it always has at least 1 item). Try writing it with a loop instead of max().",hints:["Assume the first item is the largest: largest = ds[0].","Loop through; whenever a number is bigger, update largest."],tests:["[3, 9, 2]","All negative","Single item","Largest at the end"]}}),rn({id:"py-8",level:"intermediate",title:"Đếm nguyên âm",xp:80,functionName:"dem_nguyen_am",description:"Viết hàm dem_nguyen_am(s) đếm số nguyên âm a, e, i, o, u (không phân biệt hoa thường) trong chuỗi tiếng Anh s.",examples:[{input:'dem_nguyen_am("Hello World")',output:"3"},{input:'dem_nguyen_am("PYTHON")',output:"1"}],hints:["Đổi chuỗi về chữ thường bằng s.lower().",'Đếm: sum(1 for c in s.lower() if c in "aeiou").'],starterCode:`def dem_nguyen_am(s):
    pass`,solutionCode:`def dem_nguyen_am(s):
    return sum(1 for c in s.lower() if c in "aeiou")`,testCases:[{label:'"Hello World"',args:["Hello World"],expected:3},{label:'"PYTHON" (chữ hoa)',args:["PYTHON"],expected:1},{label:"Không có nguyên âm",args:["rhythm"],expected:0},{label:'"Education"',args:["Education"],expected:5}],en:{title:"Count the vowels",description:"Write dem_nguyen_am(s) that counts the vowels a, e, i, o, u (case-insensitive) in the English string s.",hints:["Lower-case the string with s.lower().",'Count: sum(1 for c in s.lower() if c in "aeiou").'],tests:['"Hello World"','"PYTHON" (upper case)',"No vowels",'"Education"']}}),rn({id:"py-9",level:"intermediate",title:"Kiểm tra chuỗi đối xứng (palindrome)",xp:90,functionName:"la_doi_xung",description:'Viết hàm la_doi_xung(s) trả về True nếu s đọc xuôi và ngược giống nhau, bỏ qua khoảng trắng và không phân biệt hoa thường. Ví dụ "Never odd or even".',examples:[{input:'la_doi_xung("racecar")',output:"True"},{input:'la_doi_xung("Never odd or even")',output:"True"}],hints:['Làm sạch chuỗi: s.replace(" ", "").lower().',"So sánh chuỗi đã làm sạch với chính nó đảo ngược [::-1]."],starterCode:`def la_doi_xung(s):
    pass`,solutionCode:`def la_doi_xung(s):
    sach = s.replace(" ", "").lower()
    return sach == sach[::-1]`,testCases:[{label:'"racecar"',args:["racecar"],expected:!0},{label:'"Never odd or even"',args:["Never odd or even"],expected:!0},{label:'"python"',args:["python"],expected:!1},{label:"Một ký tự",args:["a"],expected:!0}],en:{title:"Palindrome check",description:'Write la_doi_xung(s) that returns True if s reads the same backwards, ignoring spaces and case. Example: "Never odd or even".',hints:['Clean it: s.replace(" ", "").lower().',"Compare the cleaned string with its reverse [::-1]."],tests:['"racecar"','"Never odd or even"','"python"',"Single character"]}}),rn({id:"py-10",level:"intermediate",title:"FizzBuzz",xp:90,functionName:"fizzbuzz",description:'Viết hàm fizzbuzz(n) trả về list chuỗi cho các số từ 1 đến n: chia hết cho 3 và 5 → "FizzBuzz", chỉ chia hết cho 3 → "Fizz", chỉ chia hết cho 5 → "Buzz", còn lại là chính số đó dạng chuỗi.',examples:[{input:"fizzbuzz(5)",output:'["1", "2", "Fizz", "4", "Buzz"]'}],hints:["Kiểm tra trường hợp chia hết cho cả 3 và 5 (tức chia hết cho 15) TRƯỚC.","Đổi số thành chuỗi bằng str(i), thêm vào list bằng append."],starterCode:`def fizzbuzz(n):
    ket_qua = []
    # for i in range(1, n + 1): ...
    return ket_qua`,solutionCode:`def fizzbuzz(n):
    ket_qua = []
    for i in range(1, n + 1):
        if i % 15 == 0:
            ket_qua.append("FizzBuzz")
        elif i % 3 == 0:
            ket_qua.append("Fizz")
        elif i % 5 == 0:
            ket_qua.append("Buzz")
        else:
            ket_qua.append(str(i))
    return ket_qua`,testCases:[{label:"n = 5",args:[5],expected:["1","2","Fizz","4","Buzz"]},{label:"n = 15",args:[15],expected:["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]},{label:"n = 1",args:[1],expected:["1"]}],en:{title:"FizzBuzz",description:'Write fizzbuzz(n) that returns a list of strings for 1 to n: divisible by 3 and 5 → "FizzBuzz", only by 3 → "Fizz", only by 5 → "Buzz", otherwise the number itself as a string.',hints:["Check divisibility by both 3 and 5 (i.e. by 15) FIRST.","Turn a number into text with str(i) and append it."],tests:["n = 5","n = 15","n = 1"]}}),rn({id:"py-11",level:"intermediate",title:"Đếm tần suất xuất hiện",xp:100,functionName:"dem_tan_suat",description:"Viết hàm dem_tan_suat(ds) nhận một list chuỗi và trả về dict cho biết mỗi phần tử xuất hiện bao nhiêu lần.",examples:[{input:'dem_tan_suat(["a", "b", "a"])',output:'{"a": 2, "b": 1}'}],hints:["Tạo dict rỗng: dem = {}.","Với mỗi x: dem[x] = dem.get(x, 0) + 1."],starterCode:`def dem_tan_suat(ds):
    dem = {}
    return dem`,solutionCode:`def dem_tan_suat(ds):
    dem = {}
    for x in ds:
        dem[x] = dem.get(x, 0) + 1
    return dem`,testCases:[{label:'["a", "b", "a"]',args:[["a","b","a"]],expected:{a:2,b:1}},{label:"Danh sách môn học",args:[["Toán","Tin","Toán","Văn","Tin","Toán"]],expected:{Toán:3,Tin:2,Văn:1}},{label:"List rỗng",args:[[]],expected:{}}],en:{title:"Count occurrences",description:"Write dem_tan_suat(ds) that takes a list of strings and returns a dict saying how many times each item appears.",hints:["Start with an empty dict: counts = {}.","For each x: counts[x] = counts.get(x, 0) + 1."],tests:['["a", "b", "a"]',"Subject list","Empty list"]}}),rn({id:"py-12",level:"intermediate",title:"Bình phương các số chẵn (list comprehension)",xp:80,functionName:"binh_phuong_so_chan",description:"Viết hàm binh_phuong_so_chan(ds) trả về list bình phương của các số chẵn trong ds, giữ nguyên thứ tự. Thử viết trong 1 dòng!",examples:[{input:"binh_phuong_so_chan([1, 2, 3, 4])",output:"[4, 16]"}],hints:["Cấu trúc: [biểu_thức for x in ds if điều_kiện].","return [x * x for x in ds if x % 2 == 0]"],starterCode:`def binh_phuong_so_chan(ds):
    pass`,solutionCode:`def binh_phuong_so_chan(ds):
    return [x * x for x in ds if x % 2 == 0]`,testCases:[{label:"[1, 2, 3, 4]",args:[[1,2,3,4]],expected:[4,16]},{label:"Có số âm",args:[[-2,-1,0,5,6]],expected:[4,0,36]},{label:"Không có số chẵn",args:[[1,3,7]],expected:[]}],en:{title:"Square the even numbers (list comprehension)",description:"Write binh_phuong_so_chan(ds) that returns the squares of the even numbers in ds, in order. Try doing it in one line!",hints:["Shape: [expression for x in ds if condition].","return [x * x for x in ds if x % 2 == 0]"],tests:["[1, 2, 3, 4]","With negatives","No even numbers"]}}),rn({id:"py-13",level:"intermediate",title:"Tổng các chữ số",xp:80,functionName:"tong_chu_so",description:"Viết hàm tong_chu_so(n) trả về tổng các chữ số của số nguyên không âm n. Ví dụ 2026 → 2 + 0 + 2 + 6 = 10.",examples:[{input:"tong_chu_so(2026)",output:"10"}],hints:["Cách 1: đổi sang chuỗi rồi cộng từng ký tự: sum(int(c) for c in str(n)).","Cách 2: dùng vòng while với n % 10 (lấy chữ số cuối) và n //= 10 (bỏ chữ số cuối)."],starterCode:`def tong_chu_so(n):
    pass`,solutionCode:`def tong_chu_so(n):
    tong = 0
    while n > 0:
        tong += n % 10
        n //= 10
    return tong`,testCases:[{label:"2026",args:[2026],expected:10},{label:"9999",args:[9999],expected:36},{label:"0",args:[0],expected:0},{label:"7",args:[7],expected:7}],en:{title:"Sum of digits",description:"Write tong_chu_so(n) that returns the sum of the digits of the non-negative integer n. Example: 2026 → 2 + 0 + 2 + 6 = 10.",hints:["Option 1: turn it into a string and add each character: sum(int(c) for c in str(n)).","Option 2: a while loop with n % 10 (last digit) and n //= 10 (drop the last digit)."],tests:["2026","9999","0","7"]}}),rn({id:"py-14",level:"intermediate",title:"Điểm trung bình của lớp",xp:100,functionName:"diem_trung_binh",description:'Cho list các dict dạng {"ten": ..., "diem": ...}. Viết hàm diem_trung_binh(lop) trả về điểm trung bình, làm tròn 2 chữ số thập phân bằng round(). Lớp rỗng thì trả về 0.',examples:[{input:'diem_trung_binh([{"ten": "Minh", "diem": 8}, {"ten": "Hạnh", "diem": 9}])',output:"8.5"}],hints:['Lấy điểm của mỗi bạn: hs["diem"].',"Kiểm tra lớp rỗng trước để tránh chia cho 0.","round(tong / len(lop), 2)"],starterCode:`def diem_trung_binh(lop):
    pass`,solutionCode:`def diem_trung_binh(lop):
    if not lop:
        return 0
    tong = sum(hs["diem"] for hs in lop)
    return round(tong / len(lop), 2)`,testCases:[{label:"2 học sinh",args:[[{ten:"Minh",diem:8},{ten:"Hạnh",diem:9}]],expected:8.5},{label:"3 học sinh (làm tròn)",args:[[{ten:"A",diem:7},{ten:"B",diem:8},{ten:"C",diem:8}]],expected:7.67},{label:"Lớp rỗng",args:[[]],expected:0}],en:{title:"Class average",description:'Given a list of dicts like {"ten": ..., "diem": ...} (name, score), write diem_trung_binh(lop) that returns the average score rounded to 2 decimals with round(). Return 0 for an empty class.',hints:['Each student’s score is hs["diem"].',"Check for an empty class first to avoid dividing by 0.","round(total / len(lop), 2)"],tests:["2 students","3 students (rounded)","Empty class"]}}),rn({id:"py-15",level:"advanced",title:"Dãy Fibonacci",xp:110,functionName:"fibonacci",description:"Viết hàm fibonacci(n) trả về list n số Fibonacci đầu tiên: 0, 1, 1, 2, 3, 5, … (mỗi số bằng tổng hai số liền trước). n = 0 thì trả về list rỗng.",examples:[{input:"fibonacci(7)",output:"[0, 1, 1, 2, 3, 5, 8]"}],hints:["Dùng hai biến a, b = 0, 1 và lặp n lần.","Mỗi vòng: thêm a vào list, rồi a, b = b, a + b."],starterCode:`def fibonacci(n):
    pass`,solutionCode:`def fibonacci(n):
    ket_qua = []
    a, b = 0, 1
    for _ in range(n):
        ket_qua.append(a)
        a, b = b, a + b
    return ket_qua`,testCases:[{label:"n = 7",args:[7],expected:[0,1,1,2,3,5,8]},{label:"n = 1",args:[1],expected:[0]},{label:"n = 0",args:[0],expected:[]},{label:"n = 12",args:[12],expected:[0,1,1,2,3,5,8,13,21,34,55,89]}],en:{title:"Fibonacci sequence",description:"Write fibonacci(n) that returns the first n Fibonacci numbers: 0, 1, 1, 2, 3, 5, … (each is the sum of the two before). For n = 0 return an empty list.",hints:["Use two variables a, b = 0, 1 and loop n times.","Each round: append a, then a, b = b, a + b."],tests:["n = 7","n = 1","n = 0","n = 12"]}}),rn({id:"py-16",level:"advanced",title:"Kiểm tra số nguyên tố (nhanh)",xp:120,functionName:"la_nguyen_to",description:"Viết hàm la_nguyen_to(n) trả về True nếu n là số nguyên tố. Bộ test có số rất lớn, nên chỉ thử chia đến căn bậc hai của n để chạy kịp thời gian.",examples:[{input:"la_nguyen_to(13)",output:"True"},{input:"la_nguyen_to(1)",output:"False"}],hints:["Số nhỏ hơn 2 không phải số nguyên tố.","Chỉ cần thử i từ 2 trong khi i * i <= n.","Gặp n % i == 0 thì return False ngay."],starterCode:`def la_nguyen_to(n):
    pass`,solutionCode:`def la_nguyen_to(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True`,testCases:[{label:"13",args:[13],expected:!0},{label:"1 (không phải)",args:[1],expected:!1},{label:"91 = 7 × 13",args:[91],expected:!1},{label:"2 (nguyên tố chẵn duy nhất)",args:[2],expected:!0},{label:"Số lớn 1 000 000 007",args:[1000000007],expected:!0}],en:{title:"Fast prime check",description:"Write la_nguyen_to(n) that returns True if n is prime. The tests include a very large number, so only try divisors up to the square root of n to finish in time.",hints:["Numbers below 2 are not prime.","Only try i from 2 while i * i <= n.","As soon as n % i == 0, return False."],tests:["13","1 (not prime)","91 = 7 × 13","2 (the only even prime)","Big number 1,000,000,007"]}}),rn({id:"py-17",level:"advanced",title:"Nén chuỗi (run-length)",xp:120,functionName:"nen_chuoi",description:'Viết hàm nen_chuoi(s) nén các ký tự lặp liên tiếp thành "ký tự + số lần". Ví dụ "aaabccdddd" → "a3b1c2d4". Chuỗi rỗng trả về chuỗi rỗng.',examples:[{input:'nen_chuoi("aaabccdddd")',output:'"a3b1c2d4"'}],hints:["Duyệt chuỗi, giữ ký tự đang đếm và số lần lặp.","Khi gặp ký tự khác, ghi lại ký tự cũ + số đếm rồi bắt đầu đếm mới.","Đừng quên ghi nhóm cuối cùng sau vòng lặp."],starterCode:`def nen_chuoi(s):
    pass`,solutionCode:`def nen_chuoi(s):
    if not s:
        return ""
    ket_qua = []
    dang_dem, so_lan = s[0], 1
    for c in s[1:]:
        if c == dang_dem:
            so_lan += 1
        else:
            ket_qua.append(f"{dang_dem}{so_lan}")
            dang_dem, so_lan = c, 1
    ket_qua.append(f"{dang_dem}{so_lan}")
    return "".join(ket_qua)`,testCases:[{label:'"aaabccdddd"',args:["aaabccdddd"],expected:"a3b1c2d4"},{label:'"abc" (không lặp)',args:["abc"],expected:"a1b1c1"},{label:'"zzzzzz"',args:["zzzzzz"],expected:"z6"},{label:"Chuỗi rỗng",args:[""],expected:""}],en:{title:"Run-length encoding",description:'Write nen_chuoi(s) that compresses runs of repeated characters into "character + count". Example: "aaabccdddd" → "a3b1c2d4". An empty string returns an empty string.',hints:["Walk through the string, tracking the current character and its count.","When the character changes, write the old one + count and start a new count.","Don’t forget to write the last group after the loop."],tests:['"aaabccdddd"','"abc" (no repeats)','"zzzzzz"',"Empty string"]}}),rn({id:"py-18",level:"advanced",title:"Kiểm tra dấu ngoặc hợp lệ",xp:130,functionName:"ngoac_hop_le",description:'Viết hàm ngoac_hop_le(s) trả về True nếu mọi dấu ngoặc (), [], {} trong s được mở và đóng đúng thứ tự. Ví dụ "{[()]}" hợp lệ, "([)]" không hợp lệ.',examples:[{input:'ngoac_hop_le("{[()]}")',output:"True"},{input:'ngoac_hop_le("([)]")',output:"False"}],hints:['Dùng list làm "ngăn xếp" (stack): gặp ngoặc mở thì append.',"Gặp ngoặc đóng: stack phải khác rỗng và phần tử cuối phải là ngoặc mở tương ứng, rồi pop().","Cuối cùng stack phải rỗng."],starterCode:`def ngoac_hop_le(s):
    cap = {")": "(", "]": "[", "}": "{"}
    stack = []
    # Viết tiếp tại đây
    pass`,solutionCode:`def ngoac_hop_le(s):
    cap = {")": "(", "]": "[", "}": "{"}
    stack = []
    for c in s:
        if c in "([{":
            stack.append(c)
        elif c in cap:
            if not stack or stack.pop() != cap[c]:
                return False
    return not stack`,testCases:[{label:'"{[()]}"',args:["{[()]}"],expected:!0},{label:'"([)]" sai thứ tự',args:["([)]"],expected:!1},{label:'"((" thiếu ngoặc đóng',args:["(("],expected:!1},{label:"Có chữ xen kẽ",args:['print(ds[0] + {"a": 1}["a"])'],expected:!0},{label:'")(" đóng trước mở',args:[")("],expected:!1}],en:{title:"Valid brackets",description:'Write ngoac_hop_le(s) that returns True if every bracket (), [], {} in s is opened and closed in the right order. "{[()]}" is valid, "([)]" is not.',hints:["Use a list as a stack: push opening brackets with append.","On a closing bracket: the stack must not be empty and its last item must be the matching opener, then pop().","At the end the stack must be empty."],tests:['"{[()]}"','"([)]" wrong order','"((" never closed',"With text in between",'")(" closes before opening']}}),rn({id:"py-19",level:"advanced",title:"Tìm hai số có tổng bằng k",xp:130,functionName:"hai_so_tong",description:"Viết hàm hai_so_tong(ds, k) trả về list [i, j] (i < j) là vị trí của hai số trong ds có tổng bằng k. Luôn có đúng một đáp án. Thử làm trong một vòng lặp bằng dict!",examples:[{input:"hai_so_tong([2, 7, 11, 15], 9)",output:"[0, 1]"}],hints:["Dùng dict da_gap để nhớ {giá_trị: vị_trí} của các số đã đi qua.","Với mỗi số x ở vị trí j, kiểm tra k - x đã có trong da_gap chưa.","Nếu có: return [da_gap[k - x], j]."],starterCode:`def hai_so_tong(ds, k):
    pass`,solutionCode:`def hai_so_tong(ds, k):
    da_gap = {}
    for j, x in enumerate(ds):
        if k - x in da_gap:
            return [da_gap[k - x], j]
        da_gap[x] = j
    return []`,testCases:[{label:"[2, 7, 11, 15], k = 9",args:[[2,7,11,15],9],expected:[0,1]},{label:"[3, 2, 4], k = 6",args:[[3,2,4],6],expected:[1,2]},{label:"Có số âm",args:[[-3,4,3,90],0],expected:[0,2]},{label:"Hai số giống nhau",args:[[5,1,5],10],expected:[0,2]}],en:{title:"Two numbers that add up to k",description:"Write hai_so_tong(ds, k) that returns [i, j] (i < j), the positions of the two numbers in ds that add up to k. There is always exactly one answer. Try a single loop with a dict!",hints:["Keep a dict seen = {value: position} of numbers already visited.","For each number x at position j, check whether k - x is in seen.","If so: return [seen[k - x], j]."],tests:["[2, 7, 11, 15], k = 9","[3, 2, 4], k = 6","With negatives","Two equal numbers"]}}),rn({id:"py-20",level:"advanced",title:"Tìm kiếm nhị phân",xp:130,functionName:"tim_nhi_phan",description:"Cho list ds đã sắp xếp tăng dần. Viết hàm tim_nhi_phan(ds, x) trả về vị trí của x, không có thì trả về -1. Mỗi bước hãy chia đôi vùng tìm kiếm thay vì duyệt từng phần tử.",examples:[{input:"tim_nhi_phan([1, 3, 5, 7, 9], 7)",output:"3"},{input:"tim_nhi_phan([1, 3, 5], 4)",output:"-1"}],hints:["Giữ hai đầu trai = 0, phai = len(ds) - 1.","Trong khi trai <= phai: giua = (trai + phai) // 2.","ds[giua] < x thì trai = giua + 1, lớn hơn thì phai = giua - 1, bằng thì return giua."],starterCode:`def tim_nhi_phan(ds, x):
    pass`,solutionCode:`def tim_nhi_phan(ds, x):
    trai, phai = 0, len(ds) - 1
    while trai <= phai:
        giua = (trai + phai) // 2
        if ds[giua] == x:
            return giua
        if ds[giua] < x:
            trai = giua + 1
        else:
            phai = giua - 1
    return -1`,testCases:[{label:"Tìm thấy 7",args:[[1,3,5,7,9],7],expected:3},{label:"Không có 4",args:[[1,3,5],4],expected:-1},{label:"Phần tử đầu",args:[[2,4,6,8],2],expected:0},{label:"List rỗng",args:[[],1],expected:-1}],en:{title:"Binary search",description:"Given a list ds sorted in ascending order, write tim_nhi_phan(ds, x) that returns the position of x, or -1 if it is missing. Halve the search range each step instead of checking every item.",hints:["Keep two ends: left = 0, right = len(ds) - 1.","While left <= right: mid = (left + right) // 2.","If ds[mid] < x move left = mid + 1; if bigger, right = mid - 1; if equal return mid."],tests:["Find 7","4 is missing","First item","Empty list"]}}),rn({id:"py-21",level:"advanced",title:"Xếp hạng học sinh",xp:130,functionName:"xep_hang",description:'Cho list các dict {"ten": ..., "diem": ...}. Viết hàm xep_hang(lop) trả về list tên học sinh sắp theo điểm GIẢM dần; nếu bằng điểm thì xếp theo tên tăng dần (A → Z).',examples:[{input:'xep_hang([{"ten": "Minh", "diem": 8}, {"ten": "An", "diem": 9}, {"ten": "Bình", "diem": 8}])',output:'["An", "Bình", "Minh"]'}],hints:["sorted(lop, key=...) sắp xếp theo khóa bạn chọn.",'Khóa là một tuple: (-hs["diem"], hs["ten"]). Dấu trừ giúp điểm cao lên trước.','Cuối cùng lấy tên: [hs["ten"] for hs in da_sap_xep].'],starterCode:`def xep_hang(lop):
    pass`,solutionCode:`def xep_hang(lop):
    da_sap_xep = sorted(lop, key=lambda hs: (-hs["diem"], hs["ten"]))
    return [hs["ten"] for hs in da_sap_xep]`,testCases:[{label:"Có bạn bằng điểm",args:[[{ten:"Minh",diem:8},{ten:"An",diem:9},{ten:"Binh",diem:8}]],expected:["An","Binh","Minh"]},{label:"Điểm khác nhau",args:[[{ten:"C",diem:5},{ten:"B",diem:7},{ten:"A",diem:6}]],expected:["B","A","C"]},{label:"Lớp rỗng",args:[[]],expected:[]}],en:{title:"Rank the students",description:'Given a list of dicts {"ten": ..., "diem": ...} (name, score), write xep_hang(lop) that returns the student names sorted by score DESCENDING; ties are sorted by name A → Z.',hints:["sorted(lop, key=...) sorts by the key you choose.",'Use a tuple key: (-hs["diem"], hs["ten"]). The minus puts high scores first.','Finally take the names: [hs["ten"] for hs in ranked].'],tests:["With a tie","Different scores","Empty class"]}})],Ax=["basic","intermediate","advanced"],xr=[{id:"javascript",name:"JavaScript",shortTag:"JS",badgeColor:"bg-amber-400/15 text-amber-300 border-amber-400/30",glowColor:"hover:border-amber-400/50",level:"Phổ biến nhất",tagline:"Ngôn ngữ của Web hiện đại — chạy trực tiếp & chấm test thật ngay trên trình duyệt.",executionMode:"Chấm thực thi JS trực tiếp",totalExercises:3,estimatedTime:"45 phút",exercises:[{id:"js-1",title:"Tính tổng đơn hàng có giảm giá",difficulty:"Dễ",xp:50,functionName:"tinhTongDonHang",description:"Viết hàm tinhTongDonHang(giaGoc, phanTramGiam) trả về số tiền cuối cùng khách cần thanh toán sau khi áp dụng mã giảm giá. Làm tròn kết quả về số nguyên gần nhất bằng Math.round().",examples:[{input:"tinhTongDonHang(500000, 20)",output:"400000"},{input:"tinhTongDonHang(100000, 0)",output:"100000"}],hints:["Số tiền được giảm = giaGoc * (phanTramGiam / 100).","Tiền cần trả = giaGoc - soTienGiam (hoặc giaGoc * (1 - phanTramGiam / 100)).","Bọc kết quả cuối cùng trong Math.round(...) rồi return."],starterCode:`function tinhTongDonHang(giaGoc, phanTramGiam) {
  // Viết code của bạn tại đây
  
}`,solutionCode:`function tinhTongDonHang(giaGoc, phanTramGiam) {
  const thanhTien = giaGoc * (1 - phanTramGiam / 100);
  return Math.round(thanhTien);
}`,testCases:[{label:"Giảm 20% trên 500.000đ",args:[5e5,20],expected:4e5},{label:"Không giảm giá (0%)",args:[1e5,0],expected:1e5},{label:"Giảm 15% trên 199.000đ (làm tròn)",args:[199e3,15],expected:169150}]},{id:"js-2",title:"Đảo ngược mật mã chuỗi",difficulty:"Dễ",xp:75,functionName:"daoNguocMatMa",description:"Cho một chuỗi mật mã str. Hãy viết hàm daoNguocMatMa(str) trả về chuỗi đã được đảo ngược thứ tự các ký tự và chuyển toàn bộ thành chữ in hoa.",examples:[{input:'daoNguocMatMa("chicode")',output:'"EDOCIHC"'},{input:'daoNguocMatMa("hello")',output:'"OLLEH"'}],hints:['Tách chuỗi thành mảng ký tự bằng str.split("").','Đảo ngược mảng bằng .reverse() rồi nối lại bằng .join("").',"Gọi thêm .toUpperCase() trước khi return."],starterCode:`function daoNguocMatMa(str) {
  // Viết code của bạn tại đây
  
}`,solutionCode:`function daoNguocMatMa(str) {
  return str.split('').reverse().join('').toUpperCase();
}`,testCases:[{label:'Chuỗi "chicode"',args:["chicode"],expected:"EDOCIHC"},{label:'Chuỗi "hello"',args:["hello"],expected:"OLLEH"},{label:'Chuỗi có số "js2026"',args:["js2026"],expected:"6202SJ"}]},{id:"js-3",title:"Lọc học viên đạt chứng chỉ",difficulty:"Trung bình",xp:100,functionName:"locHocVienDat",description:"Cho mảng các điểm số diemList (ví dụ [65, 82, 90, 45, 80]). Viết hàm locHocVienDat(diemList) trả về số lượng học viên có điểm từ 80 trở lên.",examples:[{input:"locHocVienDat([65, 82, 90, 45, 80])",output:"3"},{input:"locHocVienDat([50, 70, 79])",output:"0"}],hints:["Bạn có thể dùng vòng lặp for hoặc phương thức mảng .filter().","Với filter: diemList.filter(d => d >= 80) sẽ trả về mảng các điểm đạt yêu cầu.","Trả về thuộc tính .length của mảng sau khi lọc."],starterCode:`function locHocVienDat(diemList) {
  // Trả về số lượng điểm >= 80
  
}`,solutionCode:`function locHocVienDat(diemList) {
  return diemList.filter((d) => d >= 80).length;
}`,testCases:[{label:"Danh sách hỗn hợp 5 học viên",args:[[65,82,90,45,80]],expected:3},{label:"Không có ai đạt >= 80",args:[[50,70,79]],expected:0},{label:"Tất cả đều xuất sắc",args:[[80,95,100]],expected:3}]}]},{id:"python",name:"Python",shortTag:"PY",badgeColor:"bg-emerald-400/15 text-emerald-300 border-emerald-400/30",glowColor:"hover:border-emerald-400/50",level:"Dễ tiếp cận & AI",tagline:"Cú pháp ngắn gọn, tối ưu cho người mới bắt đầu, tự động hóa và Trí tuệ nhân tạo.",executionMode:"Trình phân tích & chấm test Python",totalExercises:2,estimatedTime:"30 phút",exercises:[{id:"py-1",title:"Tính tổng các số chẵn trong danh sách",difficulty:"Dễ",xp:60,functionName:"tong_so_chan",description:"Viết hàm tong_so_chan(nums) nhận vào một list số nguyên và trả về tổng của tất cả các số chẵn có trong danh sách.",examples:[{input:"tong_so_chan([1, 2, 3, 4, 6])",output:"12"},{input:"tong_so_chan([1, 3, 5])",output:"0"}],hints:["Số chẵn là số chia hết cho 2: n % 2 == 0.","Dùng vòng lặp for n in nums hoặc sum(n for n in nums if n % 2 == 0).","Nhớ return kết quả cuối cùng."],starterCode:`def tong_so_chan(nums):
    # Viết code Python tại đây
    pass`,solutionCode:`def tong_so_chan(nums):
    return sum(n for n in nums if n % 2 == 0)`,testCases:[{label:"List [1, 2, 3, 4, 6]",args:[[1,2,3,4,6]],expected:12},{label:"List chỉ có số lẻ [1, 3, 5]",args:[[1,3,5]],expected:0},{label:"List có số âm [-4, -1, 2, 8]",args:[[-4,-1,2,8]],expected:6}]},{id:"py-2",title:"Đếm số từ trong câu",difficulty:"Dễ",xp:70,functionName:"dem_so_tu",description:"Viết hàm dem_so_tu(cau) trả về số lượng từ trong chuỗi đầu vào (bỏ qua khoảng trắng thừa ở đầu, cuối hoặc giữa các từ).",examples:[{input:'dem_so_tu("Ông Bạn Chí Code")',output:"4"},{input:'dem_so_tu("  Hoc   Python  vui ")',output:"3"}],hints:["Phương thức .split() không truyền tham số trong Python tự động tách theo mọi khoảng trắng thừa.","Dùng hàm len(...) để đếm số phần tử trong danh sách sau khi tách."],starterCode:`def dem_so_tu(cau):
    # Trả về số từ trong câu
    pass`,solutionCode:`def dem_so_tu(cau):
    return len(cau.split())`,testCases:[{label:"Câu chuẩn 4 từ",args:["Ông Bạn Chí Code"],expected:4},{label:"Câu nhiều khoảng trắng thừa",args:["  Hoc   Python  vui "],expected:3},{label:"Chuỗi rỗng",args:["   "],expected:0}]}]},{id:"htmlcss",name:"HTML & CSS",shortTag:"UI",badgeColor:"bg-sky-400/15 text-sky-300 border-sky-400/30",glowColor:"hover:border-sky-400/50",level:"Nền tảng Web",tagline:"Thiết kế giao diện trực quan — xem kết quả Live Preview ngay bên cạnh khi gõ code.",executionMode:"Live Preview & Kiểm thử DOM thật",totalExercises:2,estimatedTime:"30 phút",exercises:[{id:"html-1",title:"Tạo thẻ nút CTA chuẩn thương hiệu",difficulty:"Dễ",xp:55,functionName:"html_cta_button",description:'Tạo một nút bấm <button class="btn-cta"> với nội dung chứa chữ "Bắt đầu ngay" và đặt màu nền xanh dương (#0ea5e9 hoặc rgb(14, 165, 233)) cùng chữ màu trắng.',examples:[{input:'<button class="btn-cta">Bắt đầu ngay</button>',output:"Hiển thị nút bo tròn màu xanh đại dương"}],hints:['Tạo thẻ <button class="btn-cta">Bắt đầu ngay</button>.',"Trong thẻ <style>, thêm .btn-cta { background: #0ea5e9; color: white; border-radius: 10px; padding: 12px 24px; border: none; }."],starterCode:`<style>
  .btn-cta {
    /* Thêm màu nền #0ea5e9, màu chữ trắng và padding */
    padding: 12px 24px;
    border-radius: 10px;
    border: none;
    font-weight: 700;
    cursor: pointer;
  }
</style>

<!-- Tạo thẻ button có class="btn-cta" tại đây -->
<button class="btn-cta">Nhấn vào đây</button>`,solutionCode:`<style>
  .btn-cta {
    background: #0ea5e9;
    color: #ffffff;
    padding: 12px 24px;
    border-radius: 10px;
    border: none;
    font-weight: 700;
    cursor: pointer;
  }
</style>

<button class="btn-cta">Bắt đầu ngay</button>`,testCases:[{label:'Có thẻ <button class="btn-cta">',rule:"hasButtonCta"},{label:'Nội dung nút chứa "Bắt đầu ngay"',rule:"hasStartText"},{label:"Có thiết lập màu nền xanh (#0ea5e9)",rule:"hasBrandBg"}]},{id:"html-2",title:"Dựng thẻ Profile Card với Flexbox",difficulty:"Trung bình",xp:80,functionName:"html_profile_card",description:'Tạo một thẻ <div class="card"> sử dụng display: flex để căn ngang tiêu đề <h3> và nhãn trạng thái <span class="badge">Online</span>.',examples:[{input:".card { display: flex; align-items: center; }",output:"Thẻ căn hàng ngang gọn gàng"}],hints:["Trong CSS của .card, khai báo display: flex; và align-items: center; justify-content: space-between;.",'Đảm bảo bên trong .card có thẻ <h3> và <span class="badge">Online</span>.'],starterCode:`<style>
  .card {
    background: #1e293b;
    color: #f8fafc;
    padding: 16px 20px;
    border-radius: 14px;
    /* Bật Flexbox tại đây */
  }
  .badge {
    background: #10b981;
    color: #022c22;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
  }
</style>

<div class="card">
  <h3>Ông Bạn Chí Code</h3>
  <span class="badge">Online</span>
</div>`,solutionCode:`<style>
  .card {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #1e293b;
    color: #f8fafc;
    padding: 16px 20px;
    border-radius: 14px;
  }
  .badge {
    background: #10b981;
    color: #022c22;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 12px;
    font-weight: 700;
  }
</style>

<div class="card">
  <h3>Ông Bạn Chí Code</h3>
  <span class="badge">Online</span>
</div>`,testCases:[{label:'Có khung <div class="card">',rule:"hasCard"},{label:"Áp dụng display: flex cho .card",rule:"hasFlex"},{label:'Có thẻ <h3> và <span class="badge">Online</span>',rule:"hasHeadingAndBadge"}]}]},{id:"cpp",name:"C++",shortTag:"C++",badgeColor:"bg-violet-400/15 text-violet-300 border-violet-400/30",glowColor:"hover:border-violet-400/50",level:"Thuật toán & Hiệu năng",tagline:"Luyện tư duy cấu trúc dữ liệu, giải thuật và tốc độ xử lý cao cho thi đấu & phỏng vấn.",executionMode:"Kiểm thử logic C++",totalExercises:1,estimatedTime:"20 phút",exercises:[{id:"cpp-1",title:"Tìm số lớn nhất trong 3 số nguyên",difficulty:"Dễ",xp:65,functionName:"timMaxBaSo",description:"Hoàn thiện hàm int timMaxBaSo(int a, int b, int c) trả về giá trị lớn nhất trong ba số nguyên a, b, c.",examples:[{input:"timMaxBaSo(5, 12, 9)",output:"12"},{input:"timMaxBaSo(-3, -1, -7)",output:"-1"}],hints:["Bạn có thể dùng hàm std::max({a, b, c}) hoặc dùng biến tạm res = a rồi so sánh với b và c.","Ví dụ: int m = a; if (b > m) m = b; if (c > m) m = c; return m;"],starterCode:`#include <algorithm>
using namespace std;

int timMaxBaSo(int a, int b, int c) {
    // Viết code C++ tại đây
    return 0;
}`,solutionCode:`#include <algorithm>
using namespace std;

int timMaxBaSo(int a, int b, int c) {
    int m = a;
    if (b > m) m = b;
    if (c > m) m = c;
    return m;
}`,testCases:[{label:"Ba số dương (5, 12, 9)",args:[5,12,9],expected:12},{label:"Ba số âm (-3, -1, -7)",args:[-3,-1,-7],expected:-1},{label:"Có số bằng nhau (10, 10, 4)",args:[10,10,4],expected:10}]}]},{id:"java",name:"Java",shortTag:"JV",badgeColor:"bg-rose-400/15 text-rose-300 border-rose-400/30",glowColor:"hover:border-rose-400/50",level:"OOP & Backend",tagline:"Chắc nền tảng hướng đối tượng (OOP), phát triển hệ thống doanh nghiệp bền vững.",executionMode:"Kiểm thử logic Java",totalExercises:1,estimatedTime:"20 phút",exercises:[{id:"java-1",title:"Kiểm tra năm nhuận",difficulty:"Dễ",xp:65,functionName:"laNamNhuan",description:"Viết phương thức public static boolean laNamNhuan(int nam) trả về true nếu là năm nhuận (chia hết cho 400, hoặc chia hết cho 4 nhưng không chia hết cho 100), ngược lại trả về false.",examples:[{input:"laNamNhuan(2024)",output:"true"},{input:"laNamNhuan(1900)",output:"false"}],hints:["Điều kiện chuẩn: (nam % 400 == 0) || (nam % 4 == 0 && nam % 100 != 0).","Trả về trực tiếp biểu thức boolean đó."],starterCode:`public class Solution {
    public static boolean laNamNhuan(int nam) {
        // Viết code Java tại đây
        return false;
    }
}`,solutionCode:`public class Solution {
    public static boolean laNamNhuan(int nam) {
        return (nam % 400 == 0) || (nam % 4 == 0 && nam % 100 != 0);
    }
}`,testCases:[{label:"Năm 2024 (nhuận)",args:[2024],expected:!0},{label:"Năm 1900 (không nhuận)",args:[1900],expected:!1},{label:"Năm 2000 (nhuận thế kỷ)",args:[2e3],expected:!0}]}]}],ol=xr.find(n=>n.id==="python");ol.exercises=xv;ol.estimatedTime="3 giờ";ol.executionMode="Chạy Python thật & chấm test";for(const n of xr)n.totalExercises=n.exercises.length;const Be={categories:{"Tất cả":"All","Web Frontend":"Web Frontend","JavaScript & React":"JavaScript & React","Python & AI":"Python & AI","Thuật toán":"Algorithms","Backend & Firebase":"Backend & Firebase"},levels:{"Cơ bản":"Beginner","Cơ bản - Trung cấp":"Beginner – Intermediate","Trung cấp":"Intermediate","Trung cấp - Nâng cao":"Intermediate – Advanced","Nâng cao":"Advanced",Dễ:"Easy","Trung bình":"Medium",Khó:"Hard"},tags:{"Miễn phí":"Free","Bán chạy":"Bestseller",Pro:"Pro","Mới nhất":"New"},duration:n=>n.replace("giờ","hours").replace("phút","min"),courses:{"web-basic-01":{title:"Hands-on Web Basics: HTML5, CSS3 & Responsive",shortDesc:"Build 5 real layouts from scratch and master Flexbox, Grid and layout thinking.",highlights:["Write clean, SEO-friendly semantic HTML","Use CSS Flexbox, Grid and responsive design on any screen","Finish a personal portfolio and publish it on GitHub Pages"],syllabus:[{module:"Chapter 1: Getting started with HTML5",items:["Page structure & DevTools","Semantic tags & forms","Practice: a personal profile page"]},{module:"Chapter 2: CSS layout & Flexbox",items:["The box model, finally clear","Flexbox for navbars & cards","CSS Grid for complex layouts"]},{module:"Chapter 3: Responsive & going live",items:["Mobile-first media queries","Smooth effects with transitions","Free deploy to GitHub Pages"]}]},"js-core-02":{title:"JavaScript: From Fundamentals to Real Projects",shortDesc:"Really understand ES6+, the DOM, async/await and the Fetch API through 45 auto-graded exercises.",highlights:["Understand scope, closures and the event loop instead of memorising","Work with arrays and objects using map, filter and reduce","Build an expense tracker and call a real API"],syllabus:[{module:"Chapter 1: JS fundamentals & logic",items:["Variables, data types & conversion","Functions, arrow functions & scope","Arrays & data methods"]},{module:"Chapter 2: DOM & events",items:["Querying & updating the DOM","Event delegation & validation","Saving data with LocalStorage"]},{module:"Chapter 3: Async & final project",items:["Promises and async/await made simple","Calling REST APIs & handling errors","Project: a Pro task manager app"]}]},"react-tailwind-pro-03":{title:"ReactJS + Tailwind CSS + Vite Pro: Build a Real System",shortDesc:"A complete path to fast single-page apps with clean component architecture and Firebase.",highlights:["Think in components, custom hooks & state management","Design polished UIs with Tailwind CSS & dark mode","Add authentication, Firestore & ship to production"],syllabus:[{module:"Chapter 1: Modern React with Vite",items:["JSX, props & one-way data flow","useEffect without infinite loops","Custom hooks for reusable logic"]},{module:"Chapter 2: Professional UI with Tailwind CSS",items:["Design tokens & smooth dark mode","Modals, drawers & toasts without heavy libraries","Responsive layouts & render performance"]},{module:"Chapter 3: Fullstack with Firebase",items:["Google / email sign-in with Auth","Realtime CRUD with Firestore","SEO-friendly build & deploy"]}]},"python-ai-04":{title:"Practical Python: Automation & Intro to AI Agents",shortDesc:"Learn Python by doing: files, web data, automation scripts and calling LLM APIs.",highlights:["Master lists, dicts, sets & OOP in Python","Write tools for Excel, PDFs and bulk file renaming","Build a personal AI assistant that runs locally"],syllabus:[{module:"Chapter 1: Core Python, fast",items:["Clean PEP 8 syntax","List comprehensions & lambdas","Exceptions & modules"]},{module:"Chapter 2: Automating everyday work",items:["Reading & writing CSV, JSON, Excel","Calling APIs & collecting web data","Scheduling scripts"]},{module:"Chapter 3: Building a basic AI assistant",items:["Connecting to a language model API","Managing context & dynamic prompts","Packaging a desktop tool"]}]},"dsa-cpp-05":{title:"Data Structures & Algorithms in C++ (Interview Prep)",shortDesc:"Untangle algorithmic thinking with visuals and 80+ exercises from Easy to Hard.",highlights:["Analyse Big-O complexity with confidence","Master two pointers, sliding window, hash maps, BFS/DFS","Practise real interview questions from tech companies"],syllabus:[{module:"Chapter 1: Big-O & the C++ STL",items:["Vector, unordered_map, set, priority_queue","Two pointers & sliding window","Sorting & binary search"]},{module:"Chapter 2: Core data structures",items:["Linked lists, stacks & queues","Binary trees & recursion","Graphs: BFS, DFS & shortest paths"]},{module:"Chapter 3: Dynamic programming & practice",items:["Breaking problems down with DP","15 classic LeetCode problems","Live-coding interview strategy"]}]},"firebase-fullstack-06":{title:"Fullstack Web Apps with Java & Spring / REST APIs",shortDesc:"Design enterprise-grade backends with JWT security, roles and database management.",highlights:["Solid object-oriented programming in Java","Design clean, extensible RESTful APIs","Authentication, authorisation & Docker deployment"],syllabus:[{module:"Chapter 1: Java OOP & collections",items:["The 4 OOP principles through real problems","Stream API & Optional","Exceptions & generics"]},{module:"Chapter 2: Building a real REST API",items:["Controller – Service – Repository architecture","Database access & validation","JWT authentication & roles"]},{module:"Chapter 3: Testing & deployment",items:["Unit testing basics","Query optimisation & logging","Shipping to the cloud"]}]}},languages:{javascript:{level:"Most popular",tagline:"The language of the modern web — run and grade real code right in your browser.",executionMode:"Live JS execution",estimatedTime:"45 min"},python:{level:"Beginner-friendly & AI",tagline:"Short, readable syntax — great for beginners, automation and AI.",executionMode:"Real Python execution & tests",estimatedTime:"3 hours"},htmlcss:{level:"Web foundations",tagline:"Build visual interfaces and see a live preview as you type.",executionMode:"Live preview & real DOM checks",estimatedTime:"30 min"},cpp:{level:"Algorithms & speed",tagline:"Train data-structure and algorithm thinking for contests and interviews.",executionMode:"C++ logic checker",estimatedTime:"20 min"},java:{level:"OOP & backend",tagline:"Solid object-oriented foundations for durable enterprise systems.",executionMode:"Java logic checker",estimatedTime:"20 min"}},exercises:{"js-1":{title:"Order total with a discount",description:"Write tinhTongDonHang(giaGoc, phanTramGiam) that returns the final amount after applying the discount percentage. Round the result to the nearest integer with Math.round().",hints:["Discount amount = giaGoc * (phanTramGiam / 100).","Amount to pay = giaGoc - discount (or giaGoc * (1 - phanTramGiam / 100)).","Wrap the result in Math.round(...) and return it."],tests:["20% off 500,000","No discount (0%)","15% off 199,000 (rounded)"]},"js-2":{title:"Reverse the secret code",description:"Given a string str, write daoNguocMatMa(str) that returns the characters in reverse order, converted to upper case.",hints:['Split the string into characters with str.split("").','Reverse with .reverse() and join back with .join("").',"Call .toUpperCase() before returning."],tests:['String "chicode"','String "hello"','With digits "js2026"']},"js-3":{title:"Count students who passed",description:"Given an array of scores diemList (e.g. [65, 82, 90, 45, 80]), write locHocVienDat(diemList) that returns how many scores are 80 or above.",hints:["Use a for loop or the array method .filter().","With filter: diemList.filter(d => d >= 80) returns the passing scores.","Return the .length of the filtered array."],tests:["Mixed list of 5 students","Nobody scores >= 80","Everyone excels"]},"py-1":{title:"Sum of even numbers in a list",description:"Write tong_so_chan(nums) that takes a list of integers and returns the sum of all even numbers in it.",hints:["An even number is divisible by 2: n % 2 == 0.","Use for n in nums, or sum(n for n in nums if n % 2 == 0).","Remember to return the result."],tests:["List [1, 2, 3, 4, 6]","Only odd numbers [1, 3, 5]","With negatives [-4, -1, 2, 8]"]},"py-2":{title:"Count the words in a sentence",description:"Write dem_so_tu(cau) that returns the number of words in the input string, ignoring extra spaces at the start, end or between words.",hints:["Calling .split() with no argument splits on any run of whitespace.","Use len(...) to count the items after splitting."],tests:["A normal 4-word sentence","Lots of extra spaces","Blank string"]},"html-1":{title:"A branded call-to-action button",description:'Create a <button class="btn-cta"> whose text contains "Bắt đầu ngay" ("Start now"), with a blue background (#0ea5e9 or rgb(14, 165, 233)) and white text.',hints:['Create <button class="btn-cta">Bắt đầu ngay</button>.',"In <style>, add .btn-cta { background: #0ea5e9; color: white; border-radius: 10px; padding: 12px 24px; border: none; }."],tests:['Has <button class="btn-cta">','Button text contains "Bắt đầu ngay"',"Blue background (#0ea5e9) is set"],exampleOutput:["A rounded ocean-blue button"]},"html-2":{title:"A profile card with Flexbox",description:'Create a <div class="card"> that uses display: flex to line up an <h3> title and a status label <span class="badge">Online</span> horizontally.',hints:["In the .card CSS, add display: flex; align-items: center; justify-content: space-between;.",'Make sure .card contains an <h3> and <span class="badge">Online</span>.'],tests:['Has a <div class="card">',"display: flex is applied to .card",'Has <h3> and <span class="badge">Online</span>'],exampleOutput:["A neat horizontal card"]},"cpp-1":{title:"Largest of three integers",description:"Complete int timMaxBaSo(int a, int b, int c) so it returns the largest of the three integers a, b, c.",hints:["Use std::max({a, b, c}), or start with m = a and compare with b and c.","Example: int m = a; if (b > m) m = b; if (c > m) m = c; return m;"],tests:["Three positives (5, 12, 9)","Three negatives (-3, -1, -7)","With a tie (10, 10, 4)"]},"java-1":{title:"Leap year check",description:"Write public static boolean laNamNhuan(int nam) that returns true for a leap year (divisible by 400, or divisible by 4 but not by 100), otherwise false.",hints:["The rule: (nam % 400 == 0) || (nam % 4 == 0 && nam % 100 != 0).","Return that boolean expression directly."],tests:["Year 2024 (leap)","Year 1900 (not leap)","Year 2000 (century leap year)"]}},badges:{"first-blood":{name:"First Shot",desc:"Solve your first coding exercise"},"streak-7":{name:"7-Day Grit",desc:"Keep a 7-day learning streak"},scholar:{name:"Code Bookworm",desc:"Mark 5 theory lessons as understood"},polyglot:{name:"Polyglot",desc:"Solve at least 3 coding exercises"},"pro-learner":{name:"Pro Warrior",desc:"Own at least 1 Pro course"}},days:{T2:"Mon",T3:"Tue",T4:"Wed",T5:"Thu",T6:"Fri",T7:"Sat",CN:"Sun"}},zt=n=>n==="en",bv=(n,e)=>zt(e)&&Be.categories[n]||n,Ad=(n,e)=>zt(e)&&Be.levels[n]||n;function sl(n,e){if(!n||!zt(e))return n;const t=n.en||Be.courses[n.id]||{};return{...n,...t,category:bv(n.category,e),level:Ad(n.level,e),tag:Be.tags[n.tag]||n.tag,duration:Be.duration(n.duration)}}function Ox(n,e){return!n||!zt(e)?n:{...n,...Be.languages[n.id]||{}}}function Ix(n,e){if(!n||!zt(e))return n;const t=Be.exercises[n.id]||n.en;return t?{...n,title:t.title,description:t.description,hints:t.hints,difficulty:Ad(n.difficulty,e),examples:n.examples.map((i,a)=>{var r;return(r=t.exampleOutput)!=null&&r[a]?{...i,output:t.exampleOutput[a]}:i}),testCases:n.testCases.map((i,a)=>{var r;return{...i,label:((r=t.tests)==null?void 0:r[a])||i.label}})}:n}function Bx(n,e){return zt(e)?{...n,...Be.badges[n.id]||{}}:n}const Dc={sky:"bg-gradient-to-br from-sky-500 to-cyan-400",amber:"bg-gradient-to-br from-amber-400 to-orange-500",emerald:"bg-gradient-to-br from-emerald-400 to-teal-500",violet:"bg-gradient-to-br from-violet-500 to-fuchsia-500",rose:"bg-gradient-to-br from-rose-500 to-orange-500",indigo:"bg-gradient-to-br from-sky-500 to-indigo-500"},kv=n=>Dc[n]||Dc.sky,wv=[],_v="/ong-ban-chi-code/";function Cv(){var s,c;const{t:n,pick:e}=sn(),t=Bi(),i=((c=(s=t.site)==null?void 0:s.testimonials)!=null&&c.length?t.site.testimonials:wv).filter(l=>!l.hidden),a=i.length===0,r=a?[]:i;return r.length?o.jsxs("section",{className:"mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8",children:[o.jsxs("div",{className:"flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end",children:[o.jsxs("div",{children:[o.jsx("p",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:n("home.testiEyebrow")}),o.jsx("h2",{className:"mt-1 text-2xl font-extrabold text-white sm:text-3xl",children:n("home.testiTitle")})]}),a&&o.jsx("span",{className:"rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-bold text-amber-300",children:n("home.testiSample")})]}),o.jsx("div",{className:"mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3",children:r.map((l,u)=>o.jsxs("figure",{className:"relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-surface p-6",children:[o.jsx(zp,{className:"absolute right-5 top-5 h-8 w-8 text-sky-500/15"}),o.jsxs("div",{children:[l.rating>0&&o.jsx("div",{className:"mb-3 flex gap-0.5","aria-label":`${l.rating}/5`,children:Array.from({length:5},(f,p)=>o.jsx(Zs,{className:`h-4 w-4 ${p<l.rating?"fill-amber-400 text-amber-400":"text-slate-700"}`},p))}),o.jsxs("blockquote",{className:"text-sm leading-relaxed text-slate-200",children:["“",e(l.quote),"”"]})]}),o.jsxs("figcaption",{className:"mt-6 flex items-center gap-3 border-t border-slate-800 pt-4",children:[l.avatar?o.jsx("img",{src:/^https?:/.test(l.avatar)?l.avatar:_v+l.avatar,alt:"",className:"h-10 w-10 rounded-full object-cover"}):o.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-sm font-extrabold text-white",children:l.name.charAt(0).toUpperCase()}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("p",{className:"truncate text-sm font-bold text-white",children:l.name}),o.jsxs("p",{className:"truncate text-xs text-slate-500",children:[e(l.role),l.source?` · ${l.source}`:""]})]})]})]},u))})]}):null}function Tv(n,e){const t=vr.find(i=>i.id===n);return t?e(t.desc):""}function Sv({id:n,shortTag:e,name:t,badgeColor:i,desc:a,right:r,size:s="md",as:c="h3"}){const{pick:l}=sn(),u=a??Tv(n,l),f=s==="lg"?"h-12 w-12 text-base":"h-11 w-11 text-sm";return o.jsxs("div",{className:"flex items-center gap-3.5",children:[o.jsx("span",{className:`flex shrink-0 items-center justify-center rounded-2xl border font-mono font-extrabold ${f} ${i}`,children:e}),o.jsxs("div",{className:"min-w-0 flex-1",children:[o.jsx(c,{className:"truncate text-lg font-extrabold text-white transition group-hover:text-sky-300 sm:text-xl",children:t}),u&&o.jsx("p",{className:"truncate text-xs text-slate-400",title:u,children:u})]}),r&&o.jsx("div",{className:"shrink-0",children:r})]})}function Nv({layout:n,highlight:e,onSelectSection:t,user:i,onOpenAuth:a,onNavigate:r,onStartLanguage:s,onSelectCourse:c}){const{t:l,lang:u,money:f,num:p,date:m,pick:y}=sn(),v=hi().filter(h=>!h.hidden).slice(0,3).map(h=>sl(h,u)),k=Mf(u).slice(0,3),A=()=>{i?r("practice"):a()},g={hero:o.jsx(o.Fragment,{children:o.jsxs("section",{className:"relative border-b border-slate-800/80 bg-grid-pattern",children:[o.jsx("div",{className:"pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl"}),o.jsxs("div",{className:"mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24",children:[o.jsxs("div",{className:"lg:col-span-7",children:[o.jsxs("div",{className:"mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300",children:[o.jsx(gr,{className:"h-3.5 w-3.5"}),l("home.badge")]}),o.jsxs("h1",{className:"text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl",children:[l("home.titleLead"),o.jsx("span",{className:"block whitespace-nowrap bg-gradient-to-r pb-1 pt-[0.12em] from-sky-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent",children:"Ông Bạn Chí Code"})]}),o.jsx("p",{className:"mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg",children:l("home.subtitle")}),o.jsxs("div",{className:"mt-8 flex flex-wrap items-center gap-4",children:[o.jsxs("button",{onClick:A,className:"inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.98]",children:[o.jsx(Xp,{className:"h-4 w-4"}),l(i?"home.ctaPractice":"cta.startFree"),o.jsx(ea,{className:"h-4 w-4"})]}),o.jsxs("a",{href:cn("theory"),className:"inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-bold text-slate-200 transition hover:border-sky-500/50 hover:bg-slate-800 hover:text-white",children:[o.jsx(Fa,{className:"h-4 w-4 text-sky-400"}),l("home.ctaTheory",{n:vr.length})]})]}),o.jsxs("div",{className:"mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-slate-800/90 pt-7",children:[o.jsxs("div",{children:[o.jsx("p",{className:"text-2xl font-extrabold text-white",children:l("home.statLearnersValue")}),o.jsx("p",{className:"text-xs font-medium text-slate-400",children:l("home.statLearners")})]}),o.jsxs("div",{children:[o.jsx("p",{className:"text-2xl font-extrabold text-sky-400",children:l("home.statExercisesValue")}),o.jsx("p",{className:"text-xs font-medium text-slate-400",children:l("home.statExercises")})]}),o.jsxs("div",{children:[o.jsx("p",{className:"text-2xl font-extrabold text-emerald-400",children:l("home.statRatingValue")}),o.jsx("p",{className:"text-xs font-medium text-slate-400",children:l("home.statRating")})]})]})]}),o.jsx("div",{className:"lg:col-span-5",children:o.jsxs("div",{className:"keep-dark rounded-2xl border border-slate-800 bg-surface/95 p-1 shadow-2xl shadow-sky-950/50",children:[o.jsxs("div",{className:"flex items-center justify-between rounded-t-xl border-b border-slate-800 bg-slate-900/90 px-4 py-3",children:[o.jsxs("div",{className:"flex items-center gap-2",children:[o.jsx("span",{className:"h-3 w-3 rounded-full bg-rose-500/80"}),o.jsx("span",{className:"h-3 w-3 rounded-full bg-amber-400/80"}),o.jsx("span",{className:"h-3 w-3 rounded-full bg-emerald-400/80"}),o.jsx("span",{className:"ml-2 font-mono text-xs text-slate-400",children:"ong-ban-chi-code.js"})]}),o.jsx("span",{className:"rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300",children:"3/3 Passed • 2ms"})]}),o.jsxs("div",{className:"p-5 font-mono text-xs leading-6 sm:text-[13px]",children:[o.jsx("pre",{className:"overflow-x-auto text-slate-200",children:o.jsxs("code",{children:[o.jsx("span",{className:"text-sky-400",children:"const"})," ",o.jsx("span",{className:"text-amber-300",children:"ongBan"})," = ",`{
`,"  ","ten: ",o.jsx("span",{className:"text-emerald-300",children:'"Ông Bạn Chí Code"'}),",",`
`,"  ","day: [",o.jsx("span",{className:"text-emerald-300",children:'"Python"'}),", ",o.jsx("span",{className:"text-emerald-300",children:'"JS"'}),", ",o.jsx("span",{className:"text-emerald-300",children:'"Scratch"'}),", ",o.jsx("span",{className:"text-emerald-300",children:'"AI"'}),"],",`
`,"  ","slogan: ",o.jsxs("span",{className:"text-emerald-300",children:['"',l("brand.tagline"),'"']}),",",`
`,`};

`,o.jsx("span",{className:"text-sky-400",children:"function"})," ",o.jsx("span",{className:"text-amber-300",children:"hocCung"}),"(ban) ",`{
`,"  ",o.jsx("span",{className:"text-slate-500",children:l("home.codeComment")}),`
`,"  ",o.jsx("span",{className:"text-sky-400",children:"return"})," ",o.jsx("span",{className:"text-emerald-300",children:"`${ban} + ${ongBan.ten} = 🚀`"}),";",`
}

`,o.jsx("span",{className:"text-slate-500",children:l("home.codeResult")}),`
`,o.jsx("span",{className:"text-emerald-400",children:"✔"})," hocCung(",o.jsx("span",{className:"text-emerald-300",children:'"Bạn"'}),")"," ",o.jsx("span",{className:"text-slate-500",children:"→"})," ",o.jsx("span",{className:"text-sky-300",children:'"Bạn + Ông Bạn Chí Code = 🚀"'})]})}),o.jsxs("div",{className:"mt-5 flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3",children:[o.jsxs("div",{className:"flex items-center gap-2.5",children:[o.jsx(st,{className:"h-5 w-5 text-emerald-400"}),o.jsxs("div",{children:[o.jsx("p",{className:"font-sans text-xs font-bold text-emerald-300",children:l("home.passedAll")}),o.jsx("p",{className:"font-sans text-[11px] text-emerald-200/70",children:l("home.passedSub")})]})]}),o.jsxs("button",{onClick:()=>s("javascript"),className:"inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 font-sans text-xs font-bold text-slate-950 transition hover:bg-emerald-400",children:[o.jsx($o,{className:"h-3 w-3 fill-current"}),l("home.tryNow")]})]})]})]})})]})]})}),languages:o.jsx(o.Fragment,{children:o.jsxs("section",{className:"mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8",children:[o.jsxs("div",{children:[o.jsx("p",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:l("home.langEyebrow")}),o.jsx("h2",{className:"mt-1 text-2xl font-extrabold text-white sm:text-3xl",children:l("home.langTitle")}),o.jsx("p",{className:"mt-2 max-w-2xl text-sm text-slate-400",children:l("home.theorySub")})]}),D0.map(h=>o.jsxs("div",{className:"mt-8",children:[o.jsxs("h3",{className:"mb-3 flex items-center gap-3 text-sm font-extrabold uppercase tracking-wider text-slate-400",children:[y(h.label),o.jsx("span",{className:"h-px flex-1 bg-slate-800"})]}),o.jsx("div",{className:"grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4",children:R0(h.id).map(d=>{const x=rl(d.id,u),C=xr.find(S=>S.id===d.practiceId);return o.jsxs("div",{className:`group rounded-2xl border border-slate-800 bg-surface p-5 transition duration-200 hover:-translate-y-1 ${d.glowColor}`,children:[o.jsx(Sv,{id:d.id,shortTag:d.shortTag,name:z0(d,u),badgeColor:d.badgeColor}),o.jsxs("div",{className:"mt-5 grid grid-cols-2 gap-2",children:[o.jsxs("a",{href:cn("theory",d.id),className:`${C?"":"col-span-2 "}flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-canvas px-3 py-2.5 text-xs font-bold text-slate-200 transition hover:border-violet-400/50 hover:text-white`,children:[o.jsx(Fa,{className:"h-4 w-4 text-violet-300"}),l("nav.theory"),o.jsx("span",{className:"font-mono text-[10px] text-slate-500",children:x.length})]}),C&&o.jsxs("button",{onClick:()=>s(C.id),className:"flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-canvas px-3 py-2.5 text-xs font-bold text-slate-200 transition hover:border-emerald-400/50 hover:text-white",children:[o.jsx(Va,{className:"h-4 w-4 text-emerald-300"}),l("nav.practiceShort"),o.jsx("span",{className:"font-mono text-[10px] text-slate-500",children:C.exercises.length})]})]})]},d.id)})})]},h.id))]})}),why:o.jsx(o.Fragment,{children:o.jsx("section",{className:"border-y border-slate-800/80 bg-surface/60 py-16",children:o.jsxs("div",{className:"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",children:[o.jsxs("div",{className:"mx-auto max-w-2xl text-center",children:[o.jsx("h2",{className:"text-2xl font-extrabold text-white sm:text-3xl",children:l("home.whyTitle")}),o.jsx("p",{className:"mt-3 text-sm text-slate-400 sm:text-base",children:l("home.whySub")})]}),o.jsx("div",{className:"mt-10 grid grid-cols-1 gap-6 md:grid-cols-3",children:[{icon:Va,title:l("home.why1Title"),desc:l("home.why1Desc")},{icon:hd,title:l("home.why2Title"),desc:l("home.why2Desc")},{icon:ld,title:l("home.why3Title"),desc:l("home.why3Desc")}].map(({icon:h,title:d,desc:x})=>o.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-canvas p-6 transition hover:border-sky-500/30",children:[o.jsx("div",{className:"flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400",children:o.jsx(h,{className:"h-5 w-5"})}),o.jsx("h3",{className:"mt-4 text-lg font-bold text-white",children:d}),o.jsx("p",{className:"mt-2 text-sm leading-relaxed text-slate-400",children:x})]},d))})]})})}),featured:o.jsx(o.Fragment,{children:o.jsxs("section",{className:"mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8",children:[o.jsxs("div",{className:"flex flex-col justify-between gap-4 sm:flex-row sm:items-end",children:[o.jsxs("div",{children:[o.jsx("p",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:l("home.featuredEyebrow")}),o.jsx("h2",{className:"mt-1 text-2xl font-extrabold text-white sm:text-3xl",children:l("home.featuredTitle")})]}),o.jsxs("button",{onClick:()=>r("courses"),className:"inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 hover:text-sky-300",children:[l("home.featuredAll"),o.jsx(ea,{className:"h-4 w-4"})]})]}),o.jsx("div",{className:"mt-8 grid grid-cols-1 gap-6 md:grid-cols-3",children:v.map(h=>o.jsxs("div",{onClick:()=>c(h),className:"group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-800 bg-surface transition duration-200 hover:-translate-y-1 hover:border-sky-500/40",children:[o.jsxs("div",{className:`relative h-32 bg-gradient-to-br ${h.accent} p-5`,children:[o.jsx("span",{className:"inline-block rounded-lg bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-white backdrop-blur",children:h.tag}),o.jsxs("p",{className:"mt-4 font-mono text-xs font-semibold text-white/90",children:[h.category," • ",l("common.lessonsCount",{n:h.lessons})]})]}),o.jsxs("div",{className:"flex flex-1 flex-col justify-between p-5",children:[o.jsxs("div",{children:[o.jsx("h3",{className:"text-base font-bold text-white group-hover:text-sky-300",children:h.title}),o.jsx("p",{className:"mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400",children:h.shortDesc})]}),o.jsxs("div",{className:"mt-5 flex items-center justify-between border-t border-slate-800 pt-4",children:[o.jsxs("div",{className:"flex items-center gap-1 text-xs font-semibold text-amber-400",children:[o.jsx(Zs,{className:"h-3.5 w-3.5 fill-amber-400"}),h.rating,o.jsxs("span",{className:"ml-1 text-slate-500",children:["(",p(h.students),")"]})]}),o.jsx("span",{className:"text-sm font-extrabold text-sky-400",children:h.price===0?l("common.free"):f(h.price)})]})]})]},h.id))})]})}),blog:o.jsx(o.Fragment,{children:k.length>0&&o.jsxs("section",{className:"mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8",children:[o.jsxs("div",{className:"flex flex-col justify-between gap-4 sm:flex-row sm:items-end",children:[o.jsxs("div",{children:[o.jsx("p",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:l("home.blogEyebrow")}),o.jsx("h2",{className:"mt-1 text-2xl font-extrabold text-white sm:text-3xl",children:l("home.blogTitle")})]}),o.jsxs("a",{href:cn("blog"),className:"inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 hover:text-sky-300",children:[l("home.blogAll"),o.jsx(ea,{className:"h-4 w-4"})]})]}),o.jsx("div",{className:"mt-8 grid grid-cols-1 gap-6 md:grid-cols-3",children:k.map(h=>o.jsxs("a",{href:cn("blog",h.slug),className:"group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-surface transition duration-200 hover:-translate-y-1 hover:border-sky-500/40",children:[o.jsxs("div",{className:`relative h-28 p-5 ${kv(h.cover)}`,children:[o.jsx(rd,{className:"h-5 w-5 text-white/80"}),h.tags[0]&&o.jsx("span",{className:"absolute bottom-4 left-5 rounded-lg bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-white backdrop-blur",children:h.tags[0]})]}),o.jsxs("div",{className:"flex flex-1 flex-col justify-between p-5",children:[o.jsx("h3",{className:"text-base font-bold leading-snug text-white group-hover:text-sky-300",children:h.title}),o.jsxs("p",{className:"mt-4 flex items-center gap-3 text-xs text-slate-500",children:[o.jsx("span",{children:m(h.date)}),o.jsxs("span",{className:"flex items-center gap-1",children:[o.jsx(dr,{className:"h-3.5 w-3.5"}),l("blog.readMinutes",{n:h.readMinutes})]})]})]})]},h.slug))})]})}),testimonials:o.jsx(Cv,{}),cta:o.jsx(o.Fragment,{children:o.jsx("section",{className:"mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8",children:o.jsx("div",{className:"relative overflow-hidden rounded-3xl border border-sky-500/30 bg-gradient-to-r from-slate-900 via-surface to-sky-950/70 p-8 sm:p-12",children:o.jsxs("div",{className:"relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center",children:[o.jsxs("div",{className:"max-w-xl",children:[o.jsxs("div",{className:"inline-flex items-center gap-2 text-xs font-bold text-sky-400",children:[o.jsx(ud,{className:"h-4 w-4"}),l("home.bannerCoupon")]}),o.jsx("h2",{className:"mt-2 text-2xl font-extrabold text-white sm:text-3xl",children:l("home.bannerTitle")}),o.jsx("p",{className:"mt-2 text-sm text-slate-300",children:l("home.bannerSub")})]}),o.jsxs("div",{className:"flex flex-wrap gap-3",children:[o.jsxs("button",{onClick:A,className:"inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-sky-400",children:[l(i?"home.openDashboard":"home.startFreeNow"),o.jsx(ea,{className:"h-4 w-4"})]}),o.jsxs("button",{onClick:()=>r("courses"),className:"inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3.5 text-sm font-bold text-white hover:border-sky-500/40",children:[o.jsx(Ii,{className:"h-4 w-4 text-sky-400"}),l("home.viewCourses")]})]})]})})})})};return o.jsx("div",{className:"relative overflow-hidden",children:jv(n).map(h=>h.visible?t?o.jsx("div",{onClickCapture:d=>{d.preventDefault(),d.stopPropagation(),t(h.id)},className:`relative cursor-pointer outline-offset-[-3px] transition ${e===h.id?"outline outline-[3px] outline-sky-400":"hover:outline hover:outline-2 hover:outline-sky-400/40"}`,children:g[h.id]||o.jsxs("div",{className:"mx-auto max-w-7xl px-8 py-10 text-center text-sm text-slate-500",children:["(",h.id,")"]})},h.id):o.jsx(Xa.Fragment,{children:g[h.id]},h.id):null)})}const Ac=["hero","languages","why","featured","blog","testimonials","cta"];function jv(n){const e=Array.isArray(n)?n.filter(i=>Ac.includes(i.id)):[],t=Ac.filter(i=>!e.some(a=>a.id===i)).map(i=>({id:i,visible:!0}));return[...e,...t]}const Oc="/ong-ban-chi-code/";function Pv(){return o.jsxs("svg",{viewBox:"0 0 24 24",className:"h-4 w-4","aria-hidden":"true",children:[o.jsx("path",{fill:"#4285F4",d:"M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"}),o.jsx("path",{fill:"#34A853",d:"M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"}),o.jsx("path",{fill:"#FBBC05",d:"M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"}),o.jsx("path",{fill:"#EA4335",d:"M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"})]})}const Ic="w-full rounded-xl border border-slate-700 bg-canvas px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20";function Ev({mode:n,onModeChange:e,onClose:t,onSuccess:i,onOpenLegal:a,onLocalLogin:r,isCloud:s}){const{t:c}=sn(),[l,u]=b.useState(n||"login"),[f,p]=b.useState(!1),[m,y]=b.useState(""),[v,k]=b.useState(""),[A,g]=b.useState(!1),[h,d]=b.useState(!1),[x,C]=b.useState(null),[S,T]=b.useState(""),[P,D]=b.useState(!1),[N,L]=b.useState("");b.useEffect(()=>{n&&(u(n),T(""),D(!1))},[n]),b.useEffect(()=>{if(!n)return;const w=document.body.style.overflow;document.body.style.overflow="hidden";const j=O=>O.key==="Escape"&&t();return window.addEventListener("keydown",j),()=>{document.body.style.overflow=w,window.removeEventListener("keydown",j)}},[n,t]);const H=m.includes("@");if(b.useEffect(()=>{if(l!=="register"||m.includes("@"))return L("");const w=ze(m);if(!w)return L("");if(!el.test(w))return L("invalid");if(!s)return L("ok");L("checking");const j=setTimeout(()=>{pr(w).then(O=>L(O?"taken":"ok")).catch(()=>L(""))},400);return()=>clearTimeout(j)},[m,l,s]),!n)return null;const q=w=>{u(w),T(""),D(!1),w!=="reset"&&(e==null||e(w))},$=w=>T(c(df(w))),J=async w=>{if(w.preventDefault(),T(""),!m.trim())return T(c("auth.errNeedId"));if(l==="register"){if(N==="invalid")return T(c("auth.errUsernameInvalid"));if(N==="taken")return T(c("auth.errUsernameTaken"));if(!h)return T(c("auth.errAgree"))}if(l!=="reset"&&v.length<6)return T(c("auth.errWeakPassword"));if(!s){if(l==="reset")return D(!0);const j=ze(m.split("@")[0]).replace(/[^a-z0-9_.]/g,"")||"ban",O={name:j,username:j,email:H?m.trim():""};return r(O),i(O)}C("email");try{if(l==="reset")await hf(m),D(!0);else{const j=l==="register"?await nf(m,v):await rf(m,v);i(j)}}catch(j){$(j)}finally{C(null)}},tn=async()=>{if(T(""),!s){const w={name:"Công Dev",username:"congdev",email:"cong@ongbanchicode.vn"};return r(w),i(w)}C("google");try{i(await cf())}catch(w){$(w)}finally{C(null)}},Y={checking:o.jsx("span",{className:"text-slate-400",children:c("auth.usernameChecking")}),ok:o.jsxs("span",{className:"flex items-center gap-1 text-emerald-400",children:[o.jsx(st,{className:"h-3.5 w-3.5"}),c("auth.usernameOk")]}),taken:o.jsxs("span",{className:"flex items-center gap-1 text-rose-400",children:[o.jsx(Cp,{className:"h-3.5 w-3.5"}),c("auth.errUsernameTaken")]}),invalid:o.jsx("span",{className:"text-amber-300",children:c("auth.usernameRule")})}[N]||o.jsx("span",{className:"text-slate-500",children:c("auth.regHint")});return o.jsx("div",{className:"fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/80 backdrop-blur-sm sm:items-center sm:p-4",onMouseDown:w=>w.target===w.currentTarget&&t(),role:"dialog","aria-modal":"true","aria-label":c(l==="register"?"auth.register":"auth.login"),children:o.jsxs("div",{className:"animate-sheet-up relative grid h-[min(620px,92dvh)] w-full grid-cols-1 overflow-hidden rounded-t-3xl border border-slate-800 bg-surface shadow-2xl sm:h-[min(560px,92dvh)] sm:max-w-[46rem] sm:rounded-3xl md:grid-cols-[17rem_1fr]",children:[o.jsx("button",{onClick:t,className:"absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/80 text-slate-400 hover:text-white","aria-label":c("common.close"),children:o.jsx(xe,{className:"h-4 w-4"})}),o.jsxs("div",{className:"relative hidden flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-sky-600 via-blue-700 to-navy p-7 text-center md:flex",children:[o.jsx("div",{className:"pointer-events-none absolute -top-16 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-sky-300/30 blur-3xl"}),o.jsx("img",{src:`${Oc}avatar.png`,alt:"Ông Bạn Chí Code",className:"relative h-32 w-32 rounded-[2rem] shadow-2xl ring-4 ring-white/15"}),o.jsx("p",{className:"relative mt-5 text-lg font-extrabold leading-snug text-white",children:"Ông Bạn Chí Code"}),o.jsxs("p",{className:"relative mt-1 text-xs italic text-sky-100/90",children:["“",c("brand.motto"),"”"]}),o.jsx("ul",{className:"relative mt-6 space-y-2 text-left text-[11px] font-medium text-sky-50",children:[c("auth.perk1"),c("auth.perk2"),c("auth.perk3")].map(w=>o.jsxs("li",{className:"flex items-start gap-2",children:[o.jsx(st,{className:"h-3.5 w-3.5 shrink-0 text-emerald-300"}),w]},w))})]}),o.jsxs("div",{className:"flex flex-col overflow-y-auto overscroll-contain px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3 sm:px-8 sm:py-7",children:[o.jsx("div",{className:"mx-auto mb-3 h-1.5 w-10 shrink-0 rounded-full bg-slate-700 sm:hidden","aria-hidden":!0}),o.jsxs("div",{className:"my-auto w-full",children:[l==="reset"?o.jsxs("div",{children:[o.jsxs("button",{type:"button",onClick:()=>q("login"),className:"inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white",children:[o.jsx(nd,{className:"h-3.5 w-3.5"})," ",c("auth.backToLogin")]}),o.jsx("h2",{className:"mt-4 text-xl font-extrabold text-white",children:c("auth.resetTitle")}),o.jsx("p",{className:"mt-1 text-sm text-slate-400",children:c("auth.resetSub")})]}):o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"mb-4 flex items-center gap-3 pr-10 md:hidden",children:[o.jsx("img",{src:`${Oc}avatar.png`,alt:"",className:"h-11 w-11 rounded-xl"}),o.jsxs("div",{children:[o.jsx("p",{className:"text-base font-extrabold text-white",children:c(l==="login"?"auth.welcomeBack":"auth.mobileTitle")}),o.jsx("p",{className:"text-[11px] italic text-slate-400",children:c("auth.slogan")})]})]}),o.jsx("div",{className:"grid grid-cols-2 rounded-xl border border-slate-800 bg-canvas p-1 text-xs font-bold sm:text-[13px]",children:[["login",c("auth.login")],["register",c("auth.register")]].map(([w,j])=>o.jsx("button",{type:"button",onClick:()=>q(w),"aria-pressed":l===w,className:`rounded-lg px-4 py-2.5 transition ${l===w?"bg-sky-500 text-slate-950":"text-slate-400 hover:text-white"}`,children:j},w))})]}),!s&&o.jsxs("p",{className:"mt-3 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-[11px] leading-relaxed text-amber-200",children:[o.jsx(qa,{className:"mt-px h-3.5 w-3.5 shrink-0"}),c("auth.localMode")]}),l==="reset"&&P?o.jsxs("div",{className:"mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-sm text-emerald-100",children:[o.jsx(Ap,{className:"mb-2 h-6 w-6 text-emerald-300"}),c("auth.resetSent",{email:m})]}):o.jsxs("form",{onSubmit:J,className:"mt-4 space-y-3",noValidate:!0,children:[o.jsx("div",{children:o.jsxs("div",{className:"relative",children:[o.jsx(xp,{className:"pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"}),o.jsx("input",{"aria-label":c("auth.identifier"),type:"text",inputMode:"email",autoComplete:l==="register"?"email":"username",autoCapitalize:"none",spellCheck:!1,required:!0,value:m,onChange:w=>y(w.target.value.replace(/\s/g,"")),onFocus:()=>p(!0),onBlur:()=>p(!1),placeholder:c("auth.identifier"),className:`${Ic} pl-10`}),l==="register"&&f&&m&&(H||Y)&&o.jsxs("div",{role:"status",className:"absolute left-0 right-0 top-full z-20 mt-2 animate-[pop_.15s_ease-out] rounded-xl border border-sky-500/40 bg-elevated px-3 py-2 text-[11px] leading-snug shadow-xl shadow-black/40",children:[o.jsx("span",{className:"absolute -top-1.5 left-6 h-3 w-3 rotate-45 border-l border-t border-sky-500/40 bg-elevated"}),H?o.jsxs("span",{className:"relative flex items-center gap-1.5 text-sky-200",children:[o.jsx(qa,{className:"h-3.5 w-3.5 shrink-0"}),c("auth.regEmailHint")]}):o.jsx("span",{className:"relative",children:Y})]})]})}),l!=="reset"&&o.jsxs("div",{className:"relative",children:[o.jsx("input",{"aria-label":c("auth.password"),type:A?"text":"password",autoComplete:l==="register"?"new-password":"current-password",required:!0,minLength:6,value:v,onChange:w=>k(w.target.value),placeholder:l==="register"?`${c("auth.password")} (${c("auth.pwHint").toLowerCase()})`:c("auth.password"),className:`${Ic} pr-11`}),o.jsx("button",{type:"button",onClick:()=>g(w=>!w),"aria-label":c(A?"auth.hidePw":"auth.showPw"),className:"absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-white",children:A?o.jsx(Np,{className:"h-4 w-4"}):o.jsx(Ys,{className:"h-4 w-4"})})]}),l==="login"&&o.jsx("div",{className:"flex justify-end",children:o.jsx("button",{type:"button",onClick:()=>q("reset"),className:"text-xs font-semibold text-sky-400 hover:underline",children:c("auth.forgot")})}),l==="register"&&o.jsxs("label",{className:"flex cursor-pointer items-start gap-2.5 text-[11px] leading-relaxed text-slate-400",children:[o.jsx("input",{type:"checkbox",checked:h,onChange:w=>d(w.target.checked),className:"mt-0.5 h-4 w-4 shrink-0 accent-sky-500"}),o.jsxs("span",{children:[c("auth.agreePre")," ",o.jsx("button",{type:"button",onClick:()=>a("dieu-khoan"),className:"font-semibold text-sky-400 hover:underline",children:c("legal.terms")})," ",c("common.and")," ",o.jsx("button",{type:"button",onClick:()=>a("bao-mat"),className:"font-semibold text-sky-400 hover:underline",children:c("legal.privacyShort")}),"."]})]}),S&&o.jsx("p",{role:"alert",className:"rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200",children:S}),o.jsxs("button",{type:"submit",disabled:!!x,className:"flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60",children:[x==="email"&&o.jsx(Ei,{className:"h-4 w-4 animate-spin"}),l==="register"?o.jsxs(o.Fragment,{children:[o.jsx(gr,{className:"h-4 w-4"})," ",c("auth.submitRegister")]}):c(l==="login"?"auth.login":"auth.sendReset")]})]}),l!=="reset"&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"my-4 flex items-center gap-3",children:[o.jsx("span",{className:"h-px flex-1 bg-slate-800"}),o.jsx("span",{className:"text-[11px] text-slate-500",children:c("auth.or")}),o.jsx("span",{className:"h-px flex-1 bg-slate-800"})]}),o.jsxs("button",{type:"button",onClick:tn,disabled:!!x,className:"flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-700 bg-white py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100 disabled:opacity-60",children:[x==="google"?o.jsx(Ei,{className:"h-4 w-4 animate-spin"}):o.jsx(Pv,{}),c("auth.google")]})]})]})]})]})})}const Lv={qrImage:"payment/qr.png",bankName:"BIDV - PGD Thanh Xuân Bắc",accountNumber:"2152901867",accountName:"NGUYEN CHI CONG",note:""};function Mv(){const n="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="";for(let t=0;t<6;t++)e+=n[Math.floor(Math.random()*n.length)];return`OBCC${e}`}const ns="/ong-ban-chi-code/";function Od(){var t;const n=Bi(),e=Object.fromEntries(Object.entries(((t=n.site)==null?void 0:t.payment)||{}).filter(([,i])=>i));return{...Lv,...e}}function Ge({label:n,value:e,mono:t=!0}){const{t:i}=sn(),[a,r]=b.useState(!1);return e?o.jsxs("div",{className:"flex items-center justify-between gap-3 border-b border-slate-800/70 py-2.5 last:border-0",children:[o.jsx("span",{className:"text-xs text-slate-400",children:n}),o.jsxs("button",{type:"button",onClick:()=>{var s;(s=navigator.clipboard)==null||s.writeText(String(e)),r(!0),setTimeout(()=>r(!1),1200)},className:`flex min-w-0 items-center gap-1.5 text-right text-sm font-bold text-white hover:text-sky-300 ${t?"font-mono":""}`,title:i("md.copy"),children:[o.jsx("span",{className:"truncate",children:e}),a?o.jsx(Qs,{className:"h-3.5 w-3.5 shrink-0 text-emerald-400"}):o.jsx(ed,{className:"h-3.5 w-3.5 shrink-0 text-slate-500"})]})]}):null}function Dv(){const{t:n}=sn(),e=Od(),t=/^https?:/.test(e.qrImage)?e.qrImage:ns+e.qrImage,[i,a]=b.useState(!1);return i?o.jsxs("div",{className:"flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-600 bg-slate-900 p-6 text-center",children:[o.jsx(od,{className:"h-10 w-10 text-slate-600"}),o.jsx("p",{className:"text-xs text-slate-400",children:n("pay.qrMissing")}),o.jsxs("code",{className:"text-[11px] text-sky-300",children:["public/",e.qrImage]})]}):o.jsx("img",{src:t,alt:n("pay.qrAlt"),onError:()=>a(!0),className:"aspect-square w-full rounded-2xl bg-white object-contain p-3"})}function Bc({isOpen:n,onClose:e,cartCourses:t,onRemoveItem:i,user:a,onRequireLogin:r,onPlaceOrder:s,onOpenLegal:c}){const{t:l,lang:u,money:f}=sn(),p=Od(),[m,y]=b.useState(""),[v,k]=b.useState(!1),[A,g]=b.useState(""),[h,d]=b.useState(!1),[x,C]=b.useState("cart"),[S,T]=b.useState(""),[P,D]=b.useState(!1),[N,L]=b.useState(""),[H,q]=b.useState(null);if(b.useEffect(()=>{if(!n)return;const I=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=I}},[n]),b.useEffect(()=>{n&&x==="done"||n||(C("cart"),L(""))},[n,x]),!n)return null;const $=t.map(I=>sl(I,u)),J=$.reduce((I,xn)=>I+xn.price,0),tn=v?Math.round(J*.2):0,Y=J-tn,w=()=>{const I=m.trim().toUpperCase()==="CHICODE20";k(I),g(I?"ok":"bad")},j=()=>{if(h){if(!a){r();return}T(I=>I||Mv()),C("pay")}},O=async()=>{D(!0),L("");try{const I=await s({code:S,items:$.map(xn=>({id:xn.id,title:xn.title,price:xn.price})),amount:Y});q(I),C("done"),d(!1),y(""),k(!1),g(""),T("")}catch{L(l("pay.error"))}finally{D(!1)}},G=x==="pay"?l("pay.title"):x==="done"?l("pay.doneTitle"):l("cart.title",{n:$.length});return o.jsx("div",{className:"fixed inset-0 z-[70] flex justify-end bg-slate-950/75 backdrop-blur-sm",onMouseDown:I=>I.target===I.currentTarget&&e(),children:o.jsxs("div",{className:"flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-surface shadow-2xl",children:[o.jsxs("div",{className:"flex items-center justify-between gap-3 border-b border-slate-800 px-5 py-4 pt-[calc(1rem+env(safe-area-inset-top))] sm:px-6",children:[o.jsxs("div",{className:"flex min-w-0 items-center gap-2",children:[x==="pay"?o.jsx("button",{onClick:()=>C("cart"),"aria-label":l("pay.back"),className:"flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-300 hover:text-white",children:o.jsx(nd,{className:"h-4 w-4"})}):o.jsx(qp,{className:"h-5 w-5 text-sky-400"}),o.jsx("h2",{className:"truncate text-base font-extrabold text-white",children:G})]}),o.jsx("button",{onClick:e,"aria-label":l("common.close"),className:"flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:text-white",children:o.jsx(xe,{className:"h-4 w-4"})})]}),x!=="done"&&$.length>0&&o.jsx("div",{className:"flex items-center gap-2 border-b border-slate-800 px-5 py-3 text-[11px] font-bold sm:px-6",children:[["cart",l("pay.step1")],["pay",l("pay.step2")],["done",l("pay.step3")]].map(([I,xn],Cn)=>{const ke=["cart","pay","done"].indexOf(x),Pn=Cn<=ke;return o.jsxs(Xa.Fragment,{children:[Cn>0&&o.jsx("span",{className:`h-px flex-1 ${Pn?"bg-sky-500":"bg-slate-800"}`}),o.jsxs("span",{className:`flex items-center gap-1.5 ${Pn?"text-sky-300":"text-slate-500"}`,children:[o.jsx("span",{className:`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${Pn?"bg-sky-500 text-slate-950":"bg-slate-800"}`,children:Cn+1}),xn]})]},I)})}),x==="done"?o.jsxs("div",{className:"flex flex-1 flex-col items-center justify-center overflow-y-auto p-6 text-center",children:[o.jsx("img",{src:`${ns}avatar.png`,alt:"",className:"h-20 w-20 rounded-2xl border border-slate-700"}),o.jsxs("div",{className:"mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300",children:[o.jsx(dr,{className:"h-3.5 w-3.5"})," ",l("pay.pending")]}),o.jsx("h3",{className:"mt-3 text-lg font-extrabold text-white",children:l("pay.thanks")}),o.jsx("p",{className:"mt-2 text-sm leading-relaxed text-slate-400",children:l("pay.doneSub",{hours:Zo.activationHours})}),H&&o.jsxs("div",{className:"mt-5 w-full rounded-2xl border border-slate-800 bg-canvas px-4 py-1 text-left",children:[o.jsx(Ge,{label:l("pay.orderCode"),value:H.code}),o.jsx(Ge,{label:l("pay.amount"),value:f(H.amount),mono:!1})]}),o.jsx("a",{href:cn("account","khoa-hoc"),onClick:e,className:"mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-glow",children:l("pay.viewOrders")})]}):x==="pay"?o.jsxs("div",{className:"flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6",children:[o.jsx("div",{className:"mx-auto max-w-[18rem]",children:o.jsx(Dv,{})}),o.jsx("p",{className:"mt-4 text-center text-xs text-slate-400",children:l("pay.scan")}),o.jsxs("div",{className:"mt-5 rounded-2xl border border-sky-500/30 bg-sky-500/5 px-4 py-1",children:[o.jsx(Ge,{label:l("pay.amount"),value:f(Y),mono:!1}),o.jsx(Ge,{label:l("pay.content"),value:S}),o.jsx(Ge,{label:l("pay.bank"),value:p.bankName,mono:!1}),o.jsx(Ge,{label:l("pay.accountNumber"),value:p.accountNumber}),o.jsx(Ge,{label:l("pay.accountName"),value:p.accountName,mono:!1})]}),o.jsx("p",{className:"mt-4 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2.5 text-xs leading-relaxed text-amber-100",children:l("pay.contentNote",{code:S})}),p.note&&o.jsx("p",{className:"mt-3 text-xs text-slate-400",children:p.note})]}):o.jsx("div",{className:"flex-1 space-y-3 overflow-y-auto overscroll-contain p-5 sm:p-6",children:$.length===0?o.jsxs("div",{className:"py-16 text-center",children:[o.jsx("img",{src:`${ns}avatar.png`,alt:"",className:"mx-auto h-16 w-16 rounded-2xl border border-slate-700 opacity-80"}),o.jsx("p",{className:"mt-4 text-sm font-bold text-slate-300",children:l("cart.empty")}),o.jsx("p",{className:"mt-1 text-xs text-slate-500",children:l("cart.emptySub")}),o.jsxs("a",{href:cn("courses"),onClick:e,className:"mt-4 inline-block text-xs font-bold text-sky-400 hover:text-sky-300",children:[l("home.viewCourses")," →"]})]}):$.map(I=>o.jsxs("div",{className:"flex items-start justify-between gap-3 rounded-2xl border border-slate-800 bg-canvas p-4",children:[o.jsxs("div",{className:"flex min-w-0 gap-3",children:[o.jsx("span",{className:`h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br ${I.accent}`}),o.jsxs("div",{className:"min-w-0",children:[o.jsx("span",{className:"text-[11px] font-semibold text-sky-400",children:I.category}),o.jsx("h3",{className:"mt-0.5 text-sm font-bold leading-snug text-white",children:I.title}),o.jsx("p",{className:"mt-1.5 text-sm font-extrabold text-emerald-400",children:f(I.price)})]})]}),o.jsx("button",{onClick:()=>i(I.id),className:"rounded-lg p-1.5 text-slate-500 hover:bg-rose-500/15 hover:text-rose-400","aria-label":l("cart.remove"),children:o.jsx(Kp,{className:"h-4 w-4"})})]},I.id))}),x!=="done"&&$.length>0&&o.jsxs("div",{className:"border-t border-slate-800 bg-canvas p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-6",children:[x==="cart"&&o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"flex gap-2",children:[o.jsxs("div",{className:"relative flex-1",children:[o.jsx(Gp,{className:"pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"}),o.jsx("input",{type:"text",value:m,onChange:I=>y(I.target.value),placeholder:l("cart.couponPh"),className:"w-full rounded-xl border border-slate-700 bg-surface py-2 pl-9 pr-3 font-mono text-xs uppercase text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"})]}),o.jsx("button",{onClick:w,className:"rounded-xl border border-sky-500/40 bg-sky-500/15 px-4 text-xs font-bold text-sky-300 hover:bg-sky-500/25",children:l("cart.apply")})]}),A&&o.jsx("p",{className:`mt-2 text-xs ${v?"text-emerald-400":"text-amber-400"}`,children:l(A==="ok"?"cart.couponOk":"cart.couponBad")})]}),o.jsxs("div",{className:`space-y-2 text-xs ${x==="cart"?"mt-4 border-t border-slate-800 pt-4":""}`,children:[x==="cart"&&o.jsxs("div",{className:"flex justify-between text-slate-400",children:[o.jsx("span",{children:l("cart.subtotal")}),o.jsx("span",{children:f(J)})]}),tn>0&&x==="cart"&&o.jsxs("div",{className:"flex justify-between text-emerald-400",children:[o.jsx("span",{children:l("cart.discount")}),o.jsxs("span",{children:["-",f(tn)]})]}),o.jsxs("div",{className:"flex justify-between pt-1 text-base font-extrabold text-white",children:[o.jsx("span",{children:l("cart.total")}),o.jsx("span",{className:"text-sky-400",children:f(Y)})]}),x==="cart"&&o.jsxs("p",{className:"text-[11px] text-slate-500",children:[l("cart.taxIncluded")+" ",l("pay.activationNote",{hours:Zo.activationHours})]})]}),x==="cart"?o.jsxs(o.Fragment,{children:[o.jsxs("label",{className:"mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-300",children:[o.jsx("input",{type:"checkbox",checked:h,onChange:I=>d(I.target.checked),className:"mt-0.5 h-4 w-4 shrink-0 accent-sky-500"}),o.jsxs("span",{children:[l("cart.agreePre")," ",o.jsx("button",{type:"button",onClick:()=>c("dieu-khoan"),className:"font-semibold text-sky-400 hover:underline",children:l("legal.terms")}),","," ",o.jsx("button",{type:"button",onClick:()=>c("hoan-tien"),className:"font-semibold text-sky-400 hover:underline",children:l("legal.refund")})," ",l("common.and")," ",o.jsx("button",{type:"button",onClick:()=>c("bao-mat"),className:"font-semibold text-sky-400 hover:underline",children:l("legal.privacy")}),"."]})]}),o.jsxs("button",{disabled:!h,onClick:j,className:"mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40",children:[o.jsx(od,{className:"h-4 w-4"}),l(a?"pay.toPayment":"pay.loginToPay")]})]}):o.jsxs(o.Fragment,{children:[N&&o.jsx("p",{role:"alert",className:"mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200",children:N}),o.jsxs("button",{disabled:P,onClick:O,className:"mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60",children:[P?o.jsx(Ei,{className:"h-4 w-4 animate-spin"}):o.jsx(ld,{className:"h-4 w-4"}),l("pay.iPaid")]}),o.jsxs("p",{className:"mt-2 flex items-center justify-center gap-1 text-center text-[11px] text-slate-500",children:[o.jsx(st,{className:"h-3 w-3"})," ",l("pay.iPaidNote")]})]})]})]})})}function Av({course:n,isOwned:e,inCart:t,onClose:i,onAddToCart:a,onLearn:r}){const{t:s,lang:c,money:l,num:u}=sn(),[f,p]=b.useState(0);if(!n)return null;const m=hi().find(k=>k.id===n.id)||n,y=sl(m,c),v=(m.syllabus||[]).some(k=>(k.items||[]).some(A=>A&&typeof A=="object"&&A.preview));return o.jsx("div",{className:"fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/80 backdrop-blur-sm sm:items-center sm:p-4",onMouseDown:k=>k.target===k.currentTarget&&i(),children:o.jsxs("div",{className:"animate-sheet-up relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-slate-800 bg-surface shadow-2xl sm:max-h-[90vh] sm:rounded-3xl",children:[o.jsxs("div",{className:`relative bg-gradient-to-br ${y.accent} p-6`,children:[o.jsx("button",{onClick:i,"aria-label":s("common.close"),className:"absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950/50 text-white hover:bg-slate-950/80",children:o.jsx(xe,{className:"h-4 w-4"})}),o.jsxs("span",{className:"rounded-lg bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-white",children:[y.category," • ",y.level]}),o.jsx("h2",{className:"mt-3 pr-10 text-xl font-extrabold text-white sm:text-2xl",children:y.title}),o.jsxs("div",{className:"mt-3 flex flex-wrap gap-4 text-xs font-semibold text-white/90",children:[o.jsxs("span",{className:"flex items-center gap-1",children:[o.jsx(dr,{className:"h-3.5 w-3.5"})," ",y.duration]}),o.jsxs("span",{className:"flex items-center gap-1",children:[o.jsx(Ii,{className:"h-3.5 w-3.5"})," ",s("common.lessonsCount",{n:y.lessons})]}),o.jsxs("span",{className:"flex items-center gap-1",children:[o.jsx(Zs,{className:"h-3.5 w-3.5 fill-amber-300 text-amber-300"})," ",y.rating," (",s("detail.students",{n:u(y.students)}),")"]})]})]}),o.jsxs("div",{className:"flex-1 space-y-6 overflow-y-auto overscroll-contain p-5 sm:p-6",children:[o.jsxs("div",{children:[o.jsx("h3",{className:"text-sm font-bold uppercase tracking-wider text-sky-400",children:s("detail.outcomes")}),o.jsx("ul",{className:"mt-3 space-y-2",children:y.highlights.map(k=>o.jsxs("li",{className:"flex items-start gap-2.5 text-sm text-slate-200",children:[o.jsx(st,{className:"mt-0.5 h-4 w-4 shrink-0 text-emerald-400"}),k]},k))})]}),o.jsxs("div",{children:[o.jsx("h3",{className:"text-sm font-bold uppercase tracking-wider text-sky-400",children:s("detail.syllabus")}),o.jsx("div",{className:"mt-3 space-y-2.5",children:y.syllabus.map((k,A)=>{const g=f===A;return o.jsxs("div",{className:"overflow-hidden rounded-xl border border-slate-800 bg-canvas",children:[o.jsxs("button",{onClick:()=>p(g?-1:A),className:"flex w-full items-center justify-between px-4 py-3 text-left text-sm font-bold text-white",children:[o.jsx("span",{children:k.module}),o.jsx(Xs,{className:`h-4 w-4 text-slate-400 transition-transform ${g?"rotate-180":""}`})]}),g&&o.jsx("ul",{className:"space-y-2 border-t border-slate-800/80 px-4 py-3 text-xs text-slate-300",children:k.items.map((h,d)=>o.jsxs("li",{className:"flex items-center gap-2",children:[o.jsxs("span",{className:"font-mono text-sky-400",children:[String(d+1).padStart(2,"0"),"."]}),o.jsx("span",{className:"flex-1",children:typeof h=="string"?h:h.title}),typeof h=="object"&&h.duration&&o.jsx("span",{className:"text-slate-500",children:h.duration})]},d))})]},k.module)})})]})]}),o.jsxs("div",{className:"flex items-center justify-between gap-3 border-t border-slate-800 bg-canvas px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 sm:px-6 sm:pb-4",children:[o.jsx("div",{children:y.price===0?o.jsx("span",{className:"text-xl font-extrabold text-emerald-400",children:s("common.free")}):o.jsxs("div",{className:"flex items-baseline gap-2",children:[o.jsx("span",{className:"text-xl font-extrabold text-white",children:l(y.price)}),o.jsx("span",{className:"text-xs text-slate-500 line-through",children:l(y.originalPrice)})]})}),e||y.price===0?o.jsxs("button",{onClick:()=>r(y.id),className:"inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400",children:[o.jsx($o,{className:"h-4 w-4 fill-current"}),s("detail.start")]}):o.jsxs("div",{className:"flex flex-wrap items-center justify-end gap-2",children:[v&&o.jsxs("button",{onClick:()=>r(y.id),className:"inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-bold text-slate-200 hover:border-sky-500/50 hover:text-white",children:[o.jsx($o,{className:"h-4 w-4"}),s("detail.preview")]}),t?o.jsxs("span",{className:"inline-flex items-center gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-5 py-2.5 text-sm font-bold text-sky-300",children:[o.jsx(st,{className:"h-4 w-4"}),s("detail.inCart")]}):o.jsxs("button",{onClick:()=>{a(y),i()},className:"inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-glow",children:[o.jsx(cd,{className:"h-4 w-4"}),s("common.addToCart")]})]})]})]})})}const Ov=[{name:"Canvas Dark",hex:"#0B1120",usage:"Nền chính toàn trang"},{name:"Surface Slate",hex:"#0F172A",usage:"Card, Panel IDE, Modal"},{name:"Ocean Brand 500",hex:"#0EA5E9",usage:"CTA chính, Active state"},{name:"Ocean Brand 400",hex:"#38BDF8",usage:"Link, Icon nhấn mạnh"},{name:"Emerald Success",hex:"#10B981",usage:"Passed Test, Miễn phí"},{name:"Amber Gamify",hex:"#F59E0B",usage:"Streak, XP, Đánh giá sao"}];function Iv({isOpen:n,onClose:e}){const{t}=sn(),[i,a]=b.useState("");if(!n)return null;const r=s=>{var c;(c=navigator.clipboard)==null||c.writeText(s),a(s),setTimeout(()=>a(""),1500)};return o.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm",children:o.jsxs("div",{className:"relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-800 bg-surface p-6 shadow-2xl",children:[o.jsx("button",{onClick:e,"aria-label":t("common.close"),className:"absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-400 hover:text-white",children:o.jsx(xe,{className:"h-4 w-4"})}),o.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:t("ds.eyebrow")}),o.jsx("h2",{className:"mt-1 text-xl font-extrabold text-white",children:"Design System — Ông Bạn Chí Code"}),o.jsx("p",{className:"mt-1 text-xs text-slate-400",children:t("ds.sub")}),o.jsx("div",{className:"mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3",children:Ov.map(s=>o.jsxs("button",{onClick:()=>r(s.hex),className:"rounded-2xl border border-slate-800 bg-canvas p-3 text-left transition hover:border-sky-500/40",children:[o.jsx("div",{className:"h-12 w-full rounded-xl border border-white/10",style:{backgroundColor:s.hex}}),o.jsxs("div",{className:"mt-2.5 flex items-center justify-between",children:[o.jsx("span",{className:"text-xs font-bold text-white",children:s.name}),i===s.hex?o.jsx(Qs,{className:"h-3.5 w-3.5 text-emerald-400"}):o.jsx(ed,{className:"h-3.5 w-3.5 text-slate-500"})]}),o.jsx("p",{className:"font-mono text-[11px] text-sky-400",children:s.hex}),o.jsx("p",{className:"mt-0.5 text-[10px] text-slate-500",children:s.usage})]},s.hex))}),o.jsxs("div",{className:"mt-6 rounded-2xl border border-slate-800 bg-canvas p-4",children:[o.jsx("p",{className:"text-xs font-bold text-slate-300",children:t("ds.typo")}),o.jsx("p",{className:"mt-2 text-lg font-extrabold text-white",children:"Be Vietnam Pro — Tiêu đề & Văn bản tiếng Việt rõ dấu"}),o.jsx("p",{className:"mt-1 font-mono text-xs text-sky-300",children:"JetBrains Mono — Trình soạn thảo IDE & Output Console"})]})]})})}function Hc({role:n}){return n?o.jsxs("div",{className:"fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-1/2 z-[65] flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-amber-400/50 bg-amber-500 py-1.5 pl-4 pr-1.5 text-xs font-bold text-slate-950 shadow-2xl lg:bottom-5",children:[o.jsx(Ys,{className:"h-4 w-4 shrink-0"}),o.jsxs("span",{className:"truncate",children:["Đang xem như: ",Wa[n].vi]}),o.jsx("select",{value:n,onChange:e=>Qo(e.target.value),"aria-label":"Đổi vai trò",className:"rounded-full border-0 bg-slate-950/15 px-2 py-1 text-xs font-bold text-slate-950 focus:outline-none",children:Object.entries(Wa).map(([e,t])=>o.jsx("option",{value:e,children:t.short},e))}),o.jsx("a",{href:cn("admin"),title:"Về trang quản trị",className:"rounded-full p-1.5 hover:bg-slate-950/15",children:o.jsx(sd,{className:"h-4 w-4"})}),o.jsx("button",{onClick:()=>Qo(null),title:"Thoát chế độ xem","aria-label":"Thoát chế độ xem",className:"rounded-full p-1.5 hover:bg-slate-950/15",children:o.jsx(xe,{className:"h-4 w-4"})})]}):null}const ll="obcc_state_v2",Bv="obcc_state_v1";function br(n=new Date){const e=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())}`}function fa(n,e){const[t,i,a]=n.split("-").map(Number);return br(new Date(t,i-1,a+e))}function Hv(n=new Date){const e=new Date(n.getFullYear(),n.getMonth(),n.getDate());return e.setDate(e.getDate()-(e.getDay()+6)%7),br(e)}function Rv(n){const e=Hv();return{weekXp:Object.entries(n.xpDays||{}).reduce((i,[a,r])=>a>=e?i+r:i,0),weekStart:e}}function Rc(n){const e=br();return n.lastActive===e||n.lastActive===fa(e,-1)?n.streak:0}function le(n={}){return{xp:Number.isFinite(n.xp)?Math.max(0,Math.round(n.xp)):0,streak:Number.isFinite(n.streak)?n.streak:0,lastActive:typeof n.lastActive=="string"?n.lastActive:"",activity:n.activity&&typeof n.activity=="object"?n.activity:{},xpDays:n.xpDays&&typeof n.xpDays=="object"?n.xpDays:{},hideRank:!!n.hideRank,solvedIds:Array.isArray(n.solvedIds)?n.solvedIds:[],readLessonIds:Array.isArray(n.readLessonIds)?n.readLessonIds:[],ownedCourseIds:Array.isArray(n.ownedCourseIds)?n.ownedCourseIds:[]}}function zv(n,e){const t=(s,c)=>Array.from(new Set([...s||[],...c||[]])),i={...n.activity};for(const[s,c]of Object.entries(e.activity||{}))i[s]=(i[s]||0)+c;const a={...n.xpDays||{}};for(const[s,c]of Object.entries(e.xpDays||{}))a[s]=(a[s]||0)+c;const r=(e.lastActive||"")>(n.lastActive||"")?e:n;return{xp:n.xp+e.xp,streak:Math.max(r.streak,0),lastActive:r.lastActive,activity:i,xpDays:a,hideRank:!!n.hideRank,solvedIds:t(n.solvedIds,e.solvedIds),readLessonIds:t(n.readLessonIds,e.readLessonIds),ownedCourseIds:t(n.ownedCourseIds,e.ownedCourseIds)}}function Vv(){try{const n=localStorage.getItem(ll);if(n)return JSON.parse(n);const e=localStorage.getItem(Bv);if(e){const t=JSON.parse(e);return{user:hn?null:t.user||null,guest:le({...t,xp:0,streak:0})}}}catch{}return{}}function Fv(n){try{localStorage.setItem(ll,JSON.stringify(n))}catch{}}function qv(){const n=b.useRef(Vv()).current,[e,t]=b.useState(hn?null:n.user||null),[i,a]=b.useState(!hn),[r,s]=b.useState("idle"),[c,l]=b.useState(0),[u,f]=b.useState(()=>le(hn?n.guest:n.user?n.account:n.guest)),[p,m]=b.useState(()=>hn?[]:n.orders||[]),y=b.useRef(le(n.guest)),v=b.useRef(null),k=b.useRef(null);b.useEffect(()=>{if(!hn)return;let D=()=>{},N=!0;return Zp(async L=>{if(N){if(!L){v.current=null,t(null),m([]),f(y.current),a(!0);return}t(L),s("loading");try{const H=await uf(L.uid)||{};if(H.locked){await Tc(),l(Date.now());return}let q=H.username||"";q?af(q,L.uid,L.authEmail).catch(()=>{}):q=await pd(L),t({...L,username:q,name:H.displayName||L.name,bio:H.bio||""});const $=le({...H,ownedCourseIds:H.ownedCourseIds||[]});lf(L.uid).then(m).catch(()=>{});const J=y.current,tn=J.xp>0||J.solvedIds.length||J.readLessonIds.length,Y=tn?zv($,J):$;tn&&(y.current=le({})),v.current=L.uid,f(Y),tn&&await Sc(L.uid,{...Y,email:L.email}),s("saved")}catch{v.current=L.uid,s("error")}a(!0)}}).then(L=>{D=L}),()=>{N=!1,D()}},[]),b.useEffect(()=>{i&&(e||(y.current=u),Fv({user:hn?null:e,guest:y.current,account:!hn&&e?u:void 0,orders:hn?void 0:p}),!(!hn||!e||v.current!==e.uid)&&(clearTimeout(k.current),s("saving"),k.current=setTimeout(()=>{Sc(e.uid,{...u,email:e.email}).then(()=>{s("saved");const D={name:e.name||e.username||"Học viên",username:e.username||"",xp:u.xp,streak:Rc(u),...Rv(u)};return u.hideRank?pf(e.uid):mf(e.uid,D)}).catch(()=>s("error"))},800)))},[u,e,i,p]);const A=b.useCallback((D,N=L=>L)=>{f(L=>{const H=br();let{streak:q,lastActive:$}=L;$!==H&&(q=$===fa(H,-1)?q+1:1,$=H);const J={...L.activity,[H]:(L.activity[H]||0)+1},tn={...L.xpDays,[H]:(L.xpDays[H]||0)+D},Y=fa(H,-60);for(const j of Object.keys(tn))j<Y&&delete tn[j];const w=fa(H,-370);for(const j of Object.keys(J))j<w&&delete J[j];return N({...L,xp:L.xp+D,streak:q,lastActive:$,activity:J,xpDays:tn})})},[]),g=b.useCallback((D,N)=>u.solvedIds.includes(D)?!1:(A(N,L=>({...L,solvedIds:[...L.solvedIds,D]})),!0),[u.solvedIds,A]),h=b.useCallback(D=>u.readLessonIds.includes(D)?(f(N=>({...N,readLessonIds:N.readLessonIds.filter(L=>L!==D)})),!1):(A(10,N=>({...N,readLessonIds:[...N.readLessonIds,D]})),!0),[u.readLessonIds,A]),d=b.useCallback(async D=>{const N={...D,uid:e.uid,email:e.email||"",username:e.username||""};return hn&&await sf(N),m(L=>[{...N,status:"pending",createdAt:new Date().toISOString()},...L]),N},[e]),x=b.useCallback(async({displayName:D,bio:N,username:L=e.username,email:H=e.email})=>{let q=e.username;const $={};if(hn){L&&L!==e.username&&(q=await ef(e.uid,e.username,L,e.authEmail));const J=D.trim()||q||e.name;await of(e.uid,{displayName:J,bio:N.trim()}),H.trim()&&H.trim()!==e.email&&(await tf(H.trim()),$.emailSent=H.trim()),t(tn=>({...tn,name:J,bio:N.trim(),username:q}))}else q=L||e.username,t(J=>({...J,name:D.trim()||q,bio:N.trim(),username:q,email:H.trim()}));return $},[e]),C=b.useCallback(D=>{t({uid:"local",createdAt:new Date().toISOString(),photoURL:"",bio:"",...D}),f(N=>N)},[]),S=b.useCallback(async()=>{hn&&await ff(e==null?void 0:e.username);try{localStorage.removeItem(ll)}catch{}y.current=le({}),f(le({})),t(null)},[e]),T=b.useCallback(D=>f(N=>({...N,hideRank:!!D})),[]),P=b.useCallback(async()=>{hn?await Tc():(t(null),f(le({})),y.current=le({}))},[]);return{user:e,authReady:i,syncState:r,progress:u,streak:Rc(u),markSolved:g,toggleLessonRead:h,orders:p,placeOrder:d,saveProfile:x,localLogin:C,logout:P,setHideRank:T,deleteAccount:S,lockedNotice:c,isCloud:hn}}const Id=[{id:"home",key:"nav.home",icon:id},{id:"courses",key:"nav.courses",icon:Ii},{id:"theory",key:"nav.theory",icon:Fa},{id:"practice",key:"nav.practiceShort",icon:Va}],zc=Id.map(n=>n.id);function Wv({activePage:n}){const{t:e,pick:t}=sn(),i=Td(),[a,r]=b.useState(!1);b.useEffect(()=>r(!1),[n]);const s=i.map(u=>({title:u.children?t(u.label):null,items:(u.children||[u]).filter(f=>!f.hidden&&!zc.includes(f.page))})).filter(u=>u.items.length),c=!zc.includes(n)&&s.some(u=>u.items.some(f=>f.page===n)),l=u=>`relative flex h-full w-full flex-col items-center justify-center gap-1 text-[10.5px] font-semibold transition active:scale-95 ${u?"text-sky-300":"text-slate-400"}`;return o.jsxs(o.Fragment,{children:[a&&o.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 lg:hidden",onClick:()=>r(!1),children:o.jsxs("div",{onClick:u=>u.stopPropagation(),className:"animate-sheet-up absolute inset-x-0 bottom-0 max-h-[80dvh] overflow-y-auto rounded-t-3xl border-t border-slate-800 bg-surface px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-3",children:[o.jsx("div",{className:"mx-auto mb-3 h-1 w-10 rounded-full bg-slate-700"}),o.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[o.jsx("p",{className:"text-sm font-extrabold text-white",children:e("nav.more")}),o.jsx("button",{onClick:()=>r(!1),"aria-label":e("common.close"),className:"rounded-lg p-1.5 text-slate-400",children:o.jsx(xe,{className:"h-5 w-5"})})]}),s.map((u,f)=>o.jsxs("div",{className:"mt-3",children:[u.title&&o.jsx("p",{className:"mb-1.5 px-1 text-[11px] font-bold uppercase tracking-wider text-slate-500",children:u.title}),o.jsx("div",{className:"grid grid-cols-1 gap-1.5 sm:grid-cols-2",children:u.items.map(p=>{const m=ci[p.icon]||(p.page==="home"?ci.home:ci.info),y=!!p.href&&/^https?:/.test(p.href);return o.jsxs("a",{href:nl(p,cn),target:y?"_blank":void 0,rel:y?"noreferrer":void 0,className:`flex items-center gap-3 rounded-2xl p-3 transition ${p.page===n?"bg-sky-500/10":"bg-canvas active:bg-slate-800"}`,children:[o.jsx("span",{className:`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${$a[p.tone]||$a.sky}`,children:o.jsx(m,{className:"h-5 w-5"})}),o.jsxs("span",{className:"min-w-0 flex-1",children:[o.jsxs("span",{className:"flex items-center gap-1.5 text-sm font-bold text-white",children:[t(p.label)," ",y&&o.jsx(Js,{className:"h-3 w-3 text-slate-500"})]}),p.desc&&o.jsx("span",{className:"block truncate text-xs text-slate-400",children:t(p.desc)})]})]},p.id)})})]},f))]})}),o.jsx("nav",{"aria-label":e("nav.aria"),className:"fixed inset-x-0 bottom-0 z-50 border-t border-slate-800/90 bg-canvas/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden",children:o.jsxs("ul",{className:"grid h-16 grid-cols-5",children:[Id.map(({id:u,key:f,icon:p})=>{const m=n===u&&!a;return o.jsx("li",{children:o.jsxs("a",{href:cn(u),"aria-current":m?"page":void 0,className:l(m),children:[m&&o.jsx("span",{className:"absolute top-0 h-0.5 w-8 rounded-full bg-sky-400"}),o.jsx("span",{className:`flex h-7 w-12 items-center justify-center rounded-full transition ${m?"bg-sky-500/15":""}`,children:o.jsx(p,{className:"h-[18px] w-[18px]"})}),e(f)]})},u)}),o.jsx("li",{children:o.jsxs("button",{onClick:()=>r(u=>!u),"aria-expanded":a,className:l(a||c),children:[(a||c)&&o.jsx("span",{className:"absolute top-0 h-0.5 w-8 rounded-full bg-sky-400"}),o.jsx("span",{className:`flex h-7 w-12 items-center justify-center rounded-full transition ${a||c?"bg-sky-500/15":""}`,children:o.jsx(Lp,{className:"h-[18px] w-[18px]"})}),e("nav.more")]})})]})})]})}const Gv=b.lazy(()=>pn(()=>import("./PlaygroundPage-D2E5jYpE.js"),__vite__mapDeps([4,5,6,7])));function $v({activePage:n}){const{t:e}=sn(),[t,i]=b.useState(!1),[a,r]=b.useState(!1);return b.useEffect(()=>{t&&r(!0);const s=c=>c.key==="Escape"&&i(!1);return document.addEventListener("keydown",s),()=>document.removeEventListener("keydown",s)},[t]),b.useEffect(()=>i(!1),[n]),n==="playground"||n==="practice"?null:o.jsxs(o.Fragment,{children:[a&&o.jsxs("div",{role:"dialog","aria-label":e("nav.playground"),className:`fixed z-[55] flex flex-col overflow-hidden border border-slate-800 bg-surface shadow-2xl shadow-black/50 transition-all duration-300 ${t?"pointer-events-auto translate-y-0 opacity-100":"pointer-events-none translate-y-6 opacity-0"} inset-x-0 bottom-0 top-[12dvh] rounded-t-3xl lg:inset-auto lg:bottom-24 lg:right-6 lg:top-auto lg:h-[min(640px,calc(100dvh-8rem))] lg:w-[min(560px,calc(100vw-3rem))] lg:rounded-3xl`,children:[o.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 px-4 py-2.5",children:[o.jsxs("span",{className:"flex items-center gap-2 text-sm font-extrabold text-white",children:[o.jsx(Ko,{className:"h-4 w-4 text-cyan-400"})," ",e("nav.playground")]}),o.jsxs("div",{className:"flex items-center gap-1",children:[o.jsx("a",{href:cn("playground"),title:e("fab.full"),"aria-label":e("fab.full"),className:"rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white",children:o.jsx(Ip,{className:"h-4 w-4"})}),o.jsx("button",{onClick:()=>i(!1),"aria-label":e("common.close"),className:"rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white",children:o.jsx(xe,{className:"h-4 w-4"})})]})]}),o.jsx("div",{className:"min-h-0 flex-1 pb-[env(safe-area-inset-bottom)]",children:o.jsx(b.Suspense,{fallback:o.jsx("div",{className:"flex h-full items-center justify-center text-slate-500",children:o.jsx(Ei,{className:"h-5 w-5 animate-spin"})}),children:o.jsx(Gv,{embedded:!0})})})]}),o.jsxs("button",{onClick:()=>i(s=>!s),"aria-expanded":t,"aria-label":e("nav.playground"),title:e("nav.playground"),className:`group fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-[56] flex h-12 items-center gap-2 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 px-3.5 text-white shadow-lg shadow-cyan-500/30 ring-1 ring-white/10 transition hover:scale-105 lg:bottom-6 lg:right-6 lg:h-14 lg:px-4 ${t?"opacity-0 max-lg:pointer-events-none lg:opacity-100":""}`,children:[t?o.jsx(xe,{className:"h-5 w-5"}):o.jsx(Ko,{className:"h-5 w-5 lg:h-6 lg:w-6"}),o.jsx("span",{className:"hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-300 group-hover:max-w-[10rem] lg:inline",children:e("fab.label")})]})]})}const Kv=b.lazy(()=>pn(()=>import("./CoursesPage-7WGhSFUP.js"),__vite__mapDeps([8,9]))),Uv=b.lazy(()=>pn(()=>import("./PracticePage-Q2qjlfH_.js"),__vite__mapDeps([10,6]))),Qv=b.lazy(()=>pn(()=>import("./AccountPage-BcB6X68-.js"),__vite__mapDeps([11,7,12,13,14]))),Xv=b.lazy(()=>pn(()=>Promise.resolve().then(()=>uv),void 0)),Jv=b.lazy(()=>pn(()=>import("./BlogPage-Dfpe41vm.js").then(n=>n.B),__vite__mapDeps([15,16,9]))),Yv=b.lazy(()=>pn(()=>import("./BlogPostPage-D94fiEBD.js"),__vite__mapDeps([17,5,6,7,18,16,15,9,12,19]))),Zv=b.lazy(()=>pn(()=>import("./TheoryPage-UOCnwkHr.js"),__vite__mapDeps([20,5,6,7]))),nx=b.lazy(()=>pn(()=>import("./TheoryLessonPage-Da2vZOsC.js"),__vite__mapDeps([21,5,6,7,18,22]))),ex=b.lazy(()=>pn(()=>import("./AdminPage-CaYuu-C8.js"),__vite__mapDeps([23,6,24,9,16,5,7,19,14,22,13]))),tx=b.lazy(()=>pn(()=>import("./CourseLearnPage-DMI9Tjn7.js"),__vite__mapDeps([25,24,5,6,7,14]))),ix=b.lazy(()=>pn(()=>import("./RoadmapPage-BN8S3K_4.js"),[])),ax=b.lazy(()=>pn(()=>import("./PlaygroundPage-D2E5jYpE.js"),__vite__mapDeps([4,5,6,7]))),rx=b.lazy(()=>pn(()=>import("./LeaderboardPage-CiZob_HU.js"),[])),ox=b.lazy(()=>pn(()=>import("./AboutPage-D-7F-TpV.js"),[]));function sx(){var dl,gl;const{t:n}=sn(),[e,t]=b.useState(()=>Lc()),i=e.page,a=i==="legal"&&e.params[0]||"gioi-thieu",r=i==="practice"&&xr.some(B=>B.id===e.params[0])?e.params[0]:null,s=Bi(),c=qv(),{user:l,progress:u,streak:f}=c,p=((l==null?void 0:l.authEmail)||"").toLowerCase()===yf,m=Jp(),y=p&&!!m&&i!=="admin",v=y&&m==="guest"?null:l,{xp:k,solvedIds:A,readLessonIds:g}=u,h=y?m==="buyer"?hi().map(B=>B.id):[]:u.ownedCourseIds,[d,x]=b.useState([]),[C,S]=b.useState(null),[T,P]=b.useState(!1),[D,N]=b.useState(null),[L,H]=b.useState(!1),[q,$]=b.useState(null),[J,tn]=b.useState(!1),Y=()=>S("login");b.useEffect(()=>{const B=()=>{t(Lc()),P(!1),S(null),N(null),window.scrollTo({top:0})};return window.addEventListener("hashchange",B),()=>window.removeEventListener("hashchange",B)},[]),b.useEffect(()=>{if(["blog","theory","legal"].includes(i)&&e.params.length)return;const B={home:"meta.home",courses:"nav.courses",theory:"nav.theory",practice:"nav.practice",blog:"nav.blog",account:"nav.account",admin:"nav.admin",roadmap:"nav.roadmap",playground:"nav.playground",leaderboard:"nav.leaderboard",about:"nav.about"}[i];document.title=i==="home"?n("meta.home"):`${n(B)} · Ông Bạn Chí Code`},[i,e.params.length,n]);const w=B=>{$(B),setTimeout(()=>$(null),3200)},j=B=>se("legal",B),O=B=>se(B),G=B=>se("practice",B),I=B=>{S(null),w(n("toast.welcome",{name:B.name}))},xn=async()=>{await c.logout(),(i==="account"||i==="admin")&&se("home"),w(n("toast.logout"))},Cn=B=>{d.includes(B.id)||(x(Un=>[...Un,B.id]),w(n("toast.addedToCart")))},ke=B=>{x(Un=>Un.filter(Rd=>Rd!==B))},Pn=()=>{P(!1),Y(),w(n("toast.loginToBuy"))},We=async B=>{const Un=await c.placeOrder(B);return x([]),Un},Bd=(B,Un)=>{c.markSolved(B,Un)&&w(n("toast.solved",{xp:Un}))},Hd=B=>{c.toggleLessonRead(B)&&w(n("toast.lessonRead"))},cl=hi().filter(B=>d.includes(B.id)),hl=p&&!y,ul=b.useRef(void 0);b.useEffect(()=>{if(!c.authReady)return;const B=ul.current;if(ul.current=(l==null?void 0:l.uid)||null,!p||y)return;(B===null&&l||i==="account")&&se("admin")},[c.authReady,l,p,y,i]),b.useEffect(()=>{c.lockedNotice&&w(n("toast.locked"))},[c.lockedNotice]);const kr=o.jsx("div",{className:"min-h-[60vh]","aria-busy":"true"}),wr=o.jsx(Ev,{mode:C,onModeChange:S,onLocalLogin:c.localLogin,isCloud:c.isCloud,onClose:()=>S(null),onSuccess:I,onOpenLegal:j});return i==="learn"?o.jsxs("div",{className:"min-h-[100dvh] bg-canvas text-slate-100",children:[o.jsx(b.Suspense,{fallback:kr,children:o.jsx(tx,{courseId:e.params[0],lectureId:e.params[1],user:v,profileName:(v==null?void 0:v.name)||(v==null?void 0:v.username)||"Học viên",ownedCourseIds:h,isAdmin:hl,inCart:d.includes(e.params[0]),onBuy:()=>{const B=hi().find(Un=>Un.id===e.params[0]);B&&Cn(B),P(!0)},onOpenCart:()=>P(!0),onOpenAuth:Y})}),y&&o.jsx(Hc,{role:m}),wr,o.jsx(Bc,{isOpen:T,onClose:()=>P(!1),cartCourses:cl,onRemoveItem:ke,user:v,onRequireLogin:Pn,onPlaceOrder:We,onOpenLegal:j}),q&&o.jsx("div",{className:"fixed bottom-5 left-4 right-4 z-[60] rounded-2xl border border-sky-500/40 bg-surface px-5 py-3 text-center text-xs font-bold text-sky-200 shadow-2xl md:left-auto md:right-5 md:text-left",children:q})]}):i==="admin"?o.jsxs("div",{className:"min-h-[100dvh] bg-canvas text-slate-100",children:[o.jsx(b.Suspense,{fallback:kr,children:o.jsx(ex,{tab:e.params[0]||"",user:l,authReady:c.authReady,onOpenAuth:Y,onLogout:xn})}),wr]}):o.jsxs("div",{className:"flex min-h-screen flex-col bg-canvas pb-[calc(4rem+env(safe-area-inset-bottom))] text-slate-100 lg:pb-0",children:[o.jsx(sv,{activePage:i,user:v,authReady:c.authReady,syncState:c.syncState,onOpenAuth:Y,onLogout:xn,isAdmin:hl,canPreview:p,viewAs:y?m:null,onOpenFeedback:()=>tn(!0),cartCount:d.length,onOpenCart:()=>P(!0),xp:k,streak:f}),o.jsx("main",{className:"flex-1",children:o.jsxs(b.Suspense,{fallback:kr,children:[i==="home"&&o.jsx(Nv,{layout:(gl=(dl=s.site)==null?void 0:dl.home)==null?void 0:gl.sections,user:v,onOpenAuth:Y,onNavigate:O,onStartLanguage:G,onSelectCourse:B=>N(B)}),i==="courses"&&o.jsx(Kv,{ownedCourseIds:h,cartIds:d,onAddToCart:Cn,onSelectCourse:B=>N(B),onStartLanguage:G}),i==="theory"&&(e.params[0]?o.jsx(nx,{trackId:e.params[0],lessonSlug:e.params[1],readLessonIds:g,onToggleRead:Hd,onStartLanguage:G}):o.jsx(Zv,{readLessonIds:g})),i==="practice"&&o.jsx(Uv,{selectedLanguageId:r,onSelectLanguage:B=>B?se("practice",B):se("practice"),solvedIds:A,onMarkSolved:Bd}),i==="blog"&&(e.params[0]?o.jsx(Yv,{slug:e.params[0]}):o.jsx(Jv,{})),i==="legal"&&o.jsx(Xv,{docId:a,onOpenDoc:j}),i==="roadmap"&&o.jsx(ix,{params:e.params,progress:c.progress,ownedCourseIds:h}),i==="playground"&&o.jsx(ax,{params:e.params}),i==="leaderboard"&&o.jsx(rx,{user:v,progress:c.progress,streak:c.streak,onOpenAuth:Y,onSetHideRank:c.setHideRank}),i==="about"&&o.jsx(ox,{user:v,params:e.params}),i==="account"&&o.jsx(Qv,{tab:e.params[0]||"",user:v,authReady:c.authReady,progress:u,syncState:c.syncState,orders:c.orders,onSaveProfile:c.saveProfile,onDeleteAccount:async()=>{await c.deleteAccount(),se("home"),w(n("acc.deleted"))},xp:k,streak:f,solvedIds:A,ownedCourseIds:h,readLessonIds:g,onOpenAuth:Y,onStartLanguage:G,onLogout:xn})]})}),o.jsx(vv,{hideFollow:i==="about",onNavigate:O,onOpenLegal:j,onOpenDesignSystem:()=>H(!0)}),o.jsx(Wv,{activePage:i}),wr,o.jsx(Av,{course:D,isOwned:D?h.includes(D.id):!1,inCart:D?d.includes(D.id):!1,onClose:()=>N(null),onAddToCart:Cn,onLearn:B=>{N(null),se("learn",B)}}),o.jsx(Bc,{isOpen:T,onClose:()=>P(!1),cartCourses:cl,onRemoveItem:ke,user:v,onRequireLogin:Pn,onPlaceOrder:We,onOpenLegal:j}),o.jsx($v,{activePage:i}),y&&o.jsx(Hc,{role:m}),o.jsx(tv,{open:J,onClose:()=>tn(!1),user:v}),o.jsx(Iv,{isOpen:L,onClose:()=>H(!1)}),q&&o.jsx("div",{className:"fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-4 right-4 z-[60] rounded-2xl text-center lg:bottom-24 lg:left-auto lg:right-6 lg:text-left border border-sky-500/40 bg-surface px-5 py-3 text-xs font-bold text-sky-200 shadow-2xl shadow-sky-950/80",children:q})]})}Yr.createRoot(document.getElementById("root")).render(o.jsx(Xa.StrictMode,{children:o.jsx(F0,{children:o.jsx(U0,{children:o.jsx(sx,{})})})}));export{rd as $,nd as A,Ii as B,jx as C,bp as D,Ys as E,Pp as F,Bx as G,ea as H,rl as I,z0 as J,df as K,xr as L,Fa as M,ad as N,Sp as O,$o as P,Dp as Q,Kp as R,gr as S,Sv as T,Ex as U,Mf as V,kv as W,qa as X,Qs as Y,Xp as Z,mv as _,bv as a,Xa as a$,D0 as a0,R0 as a1,Lx as a2,Mx as a3,xe as a4,Dx as a5,se as a6,Xs as a7,Bi as a8,jv as a9,xx as aA,yf as aB,kx as aC,wx as aD,_x as aE,Nx as aF,Fp as aG,td as aH,kp as aI,Cx as aJ,Tx as aK,Sx as aL,Yp as aM,lx as aN,ci as aO,$a as aP,hn as aQ,Ap as aR,cx as aS,id as aT,od as aU,ud as aV,R as aW,Y0 as aX,jp as aY,Vp as aZ,Ko as a_,Np as aa,Jr as ab,U0 as ac,Nv as ad,ux as ae,Nc as af,bf as ag,dx as ah,gx as ai,Ka as aj,Ef as ak,Pf as al,et as am,Js as an,mx as ao,px as ap,I0 as aq,O0 as ar,di as as,fx as at,yx as au,wv as av,Lv as aw,ed as ax,vx as ay,bx as az,dr as b,Px as b0,hx as b1,Hv as b2,Rv as b3,V as b4,Op as b5,yv as b6,gf as b7,Zs as c,st as d,cd as e,Ox as f,hi as g,cn as h,Ix as i,o as j,Ax as k,sl as l,Va as m,_p as n,Ei as o,hd as p,vr as q,b as r,Mp as s,$p as t,sn as u,Cp as v,M as w,br as x,Lp as y,wp as z};
