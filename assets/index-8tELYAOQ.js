const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index.esm-B9yK9rWr.js","assets/index.esm2017-DM8SyFG4.js","assets/index.esm-0wC29Slf.js","assets/index.esm-B5shWoOG.js","assets/PlaygroundPage-B-S20htX.js","assets/Markdown-DD4FQ1U0.js","assets/pyodide-CBpergDt.js","assets/pencil-EbOEes_G.js","assets/CoursesPage-Dw9O7lzZ.js","assets/search-DqQo2rjD.js","assets/PracticePage-Y66brRcE.js","assets/AccountPage-BX2ByUbF.js","assets/calendar-days-pPA19AiS.js","assets/receipt-BQPmLVpO.js","assets/lock-Xunl-BZB.js","assets/BlogPage-DbRyjngI.js","assets/BlogThumb-R9Po8Wh0.js","assets/BlogPostPage-BmKtdd_8.js","assets/Toc-6-T1WZZO.js","assets/link-2-BI7MhQiS.js","assets/TheoryPage-CtpqEW_n.js","assets/TheoryLessonPage-RB7Wmioz.js","assets/menu-46LOQJ6T.js","assets/AdminPage-D3z6X3Dl.js","assets/VideoPlayer-0RxrWNHA.js","assets/CourseLearnPage-CENEcKqb.js","assets/store-CpHpQqTN.js","assets/RoadmapPage-lQirahfm.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const o of a)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(a){const o={};return a.integrity&&(o.integrity=a.integrity),a.referrerPolicy&&(o.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?o.credentials="include":a.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(a){if(a.ep)return;a.ep=!0;const o=t(a);fetch(a.href,o)}})();function Gd(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Wc={exports:{}},Ya={},Kc={exports:{}},V={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bi=Symbol.for("react.element"),Wd=Symbol.for("react.portal"),Kd=Symbol.for("react.fragment"),$d=Symbol.for("react.strict_mode"),Ud=Symbol.for("react.profiler"),Qd=Symbol.for("react.provider"),Xd=Symbol.for("react.context"),Jd=Symbol.for("react.forward_ref"),Yd=Symbol.for("react.suspense"),Zd=Symbol.for("react.memo"),ng=Symbol.for("react.lazy"),vl=Symbol.iterator;function eg(n){return n===null||typeof n!="object"?null:(n=vl&&n[vl]||n["@@iterator"],typeof n=="function"?n:null)}var $c={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Uc=Object.assign,Qc={};function Ot(n,e,t){this.props=n,this.context=e,this.refs=Qc,this.updater=t||$c}Ot.prototype.isReactComponent={};Ot.prototype.setState=function(n,e){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,e,"setState")};Ot.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function Xc(){}Xc.prototype=Ot.prototype;function as(n,e,t){this.props=n,this.context=e,this.refs=Qc,this.updater=t||$c}var os=as.prototype=new Xc;os.constructor=as;Uc(os,Ot.prototype);os.isPureReactComponent=!0;var bl=Array.isArray,Jc=Object.prototype.hasOwnProperty,rs={current:null},Yc={key:!0,ref:!0,__self:!0,__source:!0};function Zc(n,e,t){var i,a={},o=null,s=null;if(e!=null)for(i in e.ref!==void 0&&(s=e.ref),e.key!==void 0&&(o=""+e.key),e)Jc.call(e,i)&&!Yc.hasOwnProperty(i)&&(a[i]=e[i]);var c=arguments.length-2;if(c===1)a.children=t;else if(1<c){for(var l=Array(c),h=0;h<c;h++)l[h]=arguments[h+2];a.children=l}if(n&&n.defaultProps)for(i in c=n.defaultProps,c)a[i]===void 0&&(a[i]=c[i]);return{$$typeof:Bi,type:n,key:o,ref:s,props:a,_owner:rs.current}}function tg(n,e){return{$$typeof:Bi,type:n.type,key:e,ref:n.ref,props:n.props,_owner:n._owner}}function ss(n){return typeof n=="object"&&n!==null&&n.$$typeof===Bi}function ig(n){var e={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(t){return e[t]})}var xl=/\/+/g;function No(n,e){return typeof n=="object"&&n!==null&&n.key!=null?ig(""+n.key):e.toString(36)}function ra(n,e,t,i,a){var o=typeof n;(o==="undefined"||o==="boolean")&&(n=null);var s=!1;if(n===null)s=!0;else switch(o){case"string":case"number":s=!0;break;case"object":switch(n.$$typeof){case Bi:case Wd:s=!0}}if(s)return s=n,a=a(s),n=i===""?"."+No(s,0):i,bl(a)?(t="",n!=null&&(t=n.replace(xl,"$&/")+"/"),ra(a,e,t,"",function(h){return h})):a!=null&&(ss(a)&&(a=tg(a,t+(!a.key||s&&s.key===a.key?"":(""+a.key).replace(xl,"$&/")+"/")+n)),e.push(a)),1;if(s=0,i=i===""?".":i+":",bl(n))for(var c=0;c<n.length;c++){o=n[c];var l=i+No(o,c);s+=ra(o,e,t,l,a)}else if(l=eg(n),typeof l=="function")for(n=l.call(n),c=0;!(o=n.next()).done;)o=o.value,l=i+No(o,c++),s+=ra(o,e,t,l,a);else if(o==="object")throw e=String(n),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return s}function zi(n,e,t){if(n==null)return n;var i=[],a=0;return ra(n,i,"","",function(o){return e.call(t,o,a++)}),i}function ag(n){if(n._status===-1){var e=n._result;e=e(),e.then(function(t){(n._status===0||n._status===-1)&&(n._status=1,n._result=t)},function(t){(n._status===0||n._status===-1)&&(n._status=2,n._result=t)}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var Sn={current:null},sa={transition:null},og={ReactCurrentDispatcher:Sn,ReactCurrentBatchConfig:sa,ReactCurrentOwner:rs};function nh(){throw Error("act(...) is not supported in production builds of React.")}V.Children={map:zi,forEach:function(n,e,t){zi(n,function(){e.apply(this,arguments)},t)},count:function(n){var e=0;return zi(n,function(){e++}),e},toArray:function(n){return zi(n,function(e){return e})||[]},only:function(n){if(!ss(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};V.Component=Ot;V.Fragment=Kd;V.Profiler=Ud;V.PureComponent=as;V.StrictMode=$d;V.Suspense=Yd;V.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=og;V.act=nh;V.cloneElement=function(n,e,t){if(n==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+n+".");var i=Uc({},n.props),a=n.key,o=n.ref,s=n._owner;if(e!=null){if(e.ref!==void 0&&(o=e.ref,s=rs.current),e.key!==void 0&&(a=""+e.key),n.type&&n.type.defaultProps)var c=n.type.defaultProps;for(l in e)Jc.call(e,l)&&!Yc.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&c!==void 0?c[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=t;else if(1<l){c=Array(l);for(var h=0;h<l;h++)c[h]=arguments[h+2];i.children=c}return{$$typeof:Bi,type:n.type,key:a,ref:o,props:i,_owner:s}};V.createContext=function(n){return n={$$typeof:Xd,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},n.Provider={$$typeof:Qd,_context:n},n.Consumer=n};V.createElement=Zc;V.createFactory=function(n){var e=Zc.bind(null,n);return e.type=n,e};V.createRef=function(){return{current:null}};V.forwardRef=function(n){return{$$typeof:Jd,render:n}};V.isValidElement=ss;V.lazy=function(n){return{$$typeof:ng,_payload:{_status:-1,_result:n},_init:ag}};V.memo=function(n,e){return{$$typeof:Zd,type:n,compare:e===void 0?null:e}};V.startTransition=function(n){var e=sa.transition;sa.transition={};try{n()}finally{sa.transition=e}};V.unstable_act=nh;V.useCallback=function(n,e){return Sn.current.useCallback(n,e)};V.useContext=function(n){return Sn.current.useContext(n)};V.useDebugValue=function(){};V.useDeferredValue=function(n){return Sn.current.useDeferredValue(n)};V.useEffect=function(n,e){return Sn.current.useEffect(n,e)};V.useId=function(){return Sn.current.useId()};V.useImperativeHandle=function(n,e,t){return Sn.current.useImperativeHandle(n,e,t)};V.useInsertionEffect=function(n,e){return Sn.current.useInsertionEffect(n,e)};V.useLayoutEffect=function(n,e){return Sn.current.useLayoutEffect(n,e)};V.useMemo=function(n,e){return Sn.current.useMemo(n,e)};V.useReducer=function(n,e,t){return Sn.current.useReducer(n,e,t)};V.useRef=function(n){return Sn.current.useRef(n)};V.useState=function(n){return Sn.current.useState(n)};V.useSyncExternalStore=function(n,e,t){return Sn.current.useSyncExternalStore(n,e,t)};V.useTransition=function(){return Sn.current.useTransition()};V.version="18.3.1";Kc.exports=V;var k=Kc.exports;const Za=Gd(k);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rg=k,sg=Symbol.for("react.element"),lg=Symbol.for("react.fragment"),cg=Object.prototype.hasOwnProperty,hg=rg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ug={key:!0,ref:!0,__self:!0,__source:!0};function eh(n,e,t){var i,a={},o=null,s=null;t!==void 0&&(o=""+t),e.key!==void 0&&(o=""+e.key),e.ref!==void 0&&(s=e.ref);for(i in e)cg.call(e,i)&&!ug.hasOwnProperty(i)&&(a[i]=e[i]);if(n&&n.defaultProps)for(i in e=n.defaultProps,e)a[i]===void 0&&(a[i]=e[i]);return{$$typeof:sg,type:n,key:o,ref:s,props:a,_owner:hg.current}}Ya.Fragment=lg;Ya.jsx=eh;Ya.jsxs=eh;Wc.exports=Ya;var r=Wc.exports,tr={},th={exports:{}},Hn={},ih={exports:{}},ah={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(n){function e(w,j){var B=w.length;w.push(j);n:for(;0<B;){var K=B-1>>>1,I=w[K];if(0<a(I,j))w[K]=j,w[B]=I,B=K;else break n}}function t(w){return w.length===0?null:w[0]}function i(w){if(w.length===0)return null;var j=w[0],B=w.pop();if(B!==j){w[0]=B;n:for(var K=0,I=w.length,jn=I>>>1;K<jn;){var _n=2*(K+1)-1,se=w[_n],Pn=_n+1,Ge=w[Pn];if(0>a(se,B))Pn<I&&0>a(Ge,se)?(w[K]=Ge,w[Pn]=B,K=Pn):(w[K]=se,w[_n]=B,K=_n);else if(Pn<I&&0>a(Ge,B))w[K]=Ge,w[Pn]=B,K=Pn;else break n}}return j}function a(w,j){var B=w.sortIndex-j.sortIndex;return B!==0?B:w.id-j.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;n.unstable_now=function(){return o.now()}}else{var s=Date,c=s.now();n.unstable_now=function(){return s.now()-c}}var l=[],h=[],y=1,p=null,d=3,v=!1,x=!1,b=!1,P=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,u=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(w){for(var j=t(h);j!==null;){if(j.callback===null)i(h);else if(j.startTime<=w)i(h),j.sortIndex=j.expirationTime,e(l,j);else break;j=t(h)}}function f(w){if(b=!1,g(w),!x)if(t(l)!==null)x=!0,an(_);else{var j=t(h);j!==null&&dn(f,j.startTime-w)}}function _(w,j){x=!1,b&&(b=!1,m(L),L=-1),v=!0;var B=d;try{for(g(j),p=t(l);p!==null&&(!(p.expirationTime>j)||w&&!E());){var K=p.callback;if(typeof K=="function"){p.callback=null,d=p.priorityLevel;var I=K(p.expirationTime<=j);j=n.unstable_now(),typeof I=="function"?p.callback=I:p===t(l)&&i(l),g(j)}else i(l);p=t(l)}if(p!==null)var jn=!0;else{var _n=t(h);_n!==null&&dn(f,_n.startTime-j),jn=!1}return jn}finally{p=null,d=B,v=!1}}var S=!1,T=null,L=-1,D=5,N=-1;function E(){return!(n.unstable_now()-N<D)}function R(){if(T!==null){var w=n.unstable_now();N=w;var j=!0;try{j=T(!0,w)}finally{j?q():(S=!1,T=null)}}else S=!1}var q;if(typeof u=="function")q=function(){u(R)};else if(typeof MessageChannel<"u"){var G=new MessageChannel,X=G.port2;G.port1.onmessage=R,q=function(){X.postMessage(null)}}else q=function(){P(R,0)};function an(w){T=w,S||(S=!0,q())}function dn(w,j){L=P(function(){w(n.unstable_now())},j)}n.unstable_IdlePriority=5,n.unstable_ImmediatePriority=1,n.unstable_LowPriority=4,n.unstable_NormalPriority=3,n.unstable_Profiling=null,n.unstable_UserBlockingPriority=2,n.unstable_cancelCallback=function(w){w.callback=null},n.unstable_continueExecution=function(){x||v||(x=!0,an(_))},n.unstable_forceFrameRate=function(w){0>w||125<w?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<w?Math.floor(1e3/w):5},n.unstable_getCurrentPriorityLevel=function(){return d},n.unstable_getFirstCallbackNode=function(){return t(l)},n.unstable_next=function(w){switch(d){case 1:case 2:case 3:var j=3;break;default:j=d}var B=d;d=j;try{return w()}finally{d=B}},n.unstable_pauseExecution=function(){},n.unstable_requestPaint=function(){},n.unstable_runWithPriority=function(w,j){switch(w){case 1:case 2:case 3:case 4:case 5:break;default:w=3}var B=d;d=w;try{return j()}finally{d=B}},n.unstable_scheduleCallback=function(w,j,B){var K=n.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?K+B:K):B=K,w){case 1:var I=-1;break;case 2:I=250;break;case 5:I=1073741823;break;case 4:I=1e4;break;default:I=5e3}return I=B+I,w={id:y++,callback:j,priorityLevel:w,startTime:B,expirationTime:I,sortIndex:-1},B>K?(w.sortIndex=B,e(h,w),t(l)===null&&w===t(h)&&(b?(m(L),L=-1):b=!0,dn(f,B-K))):(w.sortIndex=I,e(l,w),x||v||(x=!0,an(_))),w},n.unstable_shouldYield=E,n.unstable_wrapCallback=function(w){var j=d;return function(){var B=d;d=j;try{return w.apply(this,arguments)}finally{d=B}}}})(ah);ih.exports=ah;var dg=ih.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var gg=k,Rn=dg;function C(n){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+n,t=1;t<arguments.length;t++)e+="&args[]="+encodeURIComponent(arguments[t]);return"Minified React error #"+n+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var oh=new Set,fi={};function lt(n,e){Et(n,e),Et(n+"Capture",e)}function Et(n,e){for(fi[n]=e,n=0;n<e.length;n++)oh.add(e[n])}var fe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ir=Object.prototype.hasOwnProperty,mg=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,kl={},wl={};function pg(n){return ir.call(wl,n)?!0:ir.call(kl,n)?!1:mg.test(n)?wl[n]=!0:(kl[n]=!0,!1)}function fg(n,e,t,i){if(t!==null&&t.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:t!==null?!t.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function yg(n,e,t,i){if(e===null||typeof e>"u"||fg(n,e,t,i))return!0;if(i)return!1;if(t!==null)switch(t.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Nn(n,e,t,i,a,o,s){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=a,this.mustUseProperty=t,this.propertyName=n,this.type=e,this.sanitizeURL=o,this.removeEmptyString=s}var vn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){vn[n]=new Nn(n,0,!1,n,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var e=n[0];vn[e]=new Nn(e,1,!1,n[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(n){vn[n]=new Nn(n,2,!1,n.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){vn[n]=new Nn(n,2,!1,n,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){vn[n]=new Nn(n,3,!1,n.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(n){vn[n]=new Nn(n,3,!0,n,null,!1,!1)});["capture","download"].forEach(function(n){vn[n]=new Nn(n,4,!1,n,null,!1,!1)});["cols","rows","size","span"].forEach(function(n){vn[n]=new Nn(n,6,!1,n,null,!1,!1)});["rowSpan","start"].forEach(function(n){vn[n]=new Nn(n,5,!1,n.toLowerCase(),null,!1,!1)});var ls=/[\-:]([a-z])/g;function cs(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var e=n.replace(ls,cs);vn[e]=new Nn(e,1,!1,n,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var e=n.replace(ls,cs);vn[e]=new Nn(e,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(n){var e=n.replace(ls,cs);vn[e]=new Nn(e,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(n){vn[n]=new Nn(n,1,!1,n.toLowerCase(),null,!1,!1)});vn.xlinkHref=new Nn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(n){vn[n]=new Nn(n,1,!1,n.toLowerCase(),null,!0,!0)});function hs(n,e,t,i){var a=vn.hasOwnProperty(e)?vn[e]:null;(a!==null?a.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(yg(e,t,a,i)&&(t=null),i||a===null?pg(e)&&(t===null?n.removeAttribute(e):n.setAttribute(e,""+t)):a.mustUseProperty?n[a.propertyName]=t===null?a.type===3?!1:"":t:(e=a.attributeName,i=a.attributeNamespace,t===null?n.removeAttribute(e):(a=a.type,t=a===3||a===4&&t===!0?"":""+t,i?n.setAttributeNS(i,e,t):n.setAttribute(e,t))))}var ke=gg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Fi=Symbol.for("react.element"),dt=Symbol.for("react.portal"),gt=Symbol.for("react.fragment"),us=Symbol.for("react.strict_mode"),ar=Symbol.for("react.profiler"),rh=Symbol.for("react.provider"),sh=Symbol.for("react.context"),ds=Symbol.for("react.forward_ref"),or=Symbol.for("react.suspense"),rr=Symbol.for("react.suspense_list"),gs=Symbol.for("react.memo"),_e=Symbol.for("react.lazy"),lh=Symbol.for("react.offscreen"),_l=Symbol.iterator;function qt(n){return n===null||typeof n!="object"?null:(n=_l&&n[_l]||n["@@iterator"],typeof n=="function"?n:null)}var nn=Object.assign,jo;function Jt(n){if(jo===void 0)try{throw Error()}catch(t){var e=t.stack.trim().match(/\n( *(at )?)/);jo=e&&e[1]||""}return`
`+jo+n}var Po=!1;function Eo(n,e){if(!n||Po)return"";Po=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(h){var i=h}Reflect.construct(n,[],e)}else{try{e.call()}catch(h){i=h}n.call(e.prototype)}else{try{throw Error()}catch(h){i=h}n()}}catch(h){if(h&&i&&typeof h.stack=="string"){for(var a=h.stack.split(`
`),o=i.stack.split(`
`),s=a.length-1,c=o.length-1;1<=s&&0<=c&&a[s]!==o[c];)c--;for(;1<=s&&0<=c;s--,c--)if(a[s]!==o[c]){if(s!==1||c!==1)do if(s--,c--,0>c||a[s]!==o[c]){var l=`
`+a[s].replace(" at new "," at ");return n.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",n.displayName)),l}while(1<=s&&0<=c);break}}}finally{Po=!1,Error.prepareStackTrace=t}return(n=n?n.displayName||n.name:"")?Jt(n):""}function vg(n){switch(n.tag){case 5:return Jt(n.type);case 16:return Jt("Lazy");case 13:return Jt("Suspense");case 19:return Jt("SuspenseList");case 0:case 2:case 15:return n=Eo(n.type,!1),n;case 11:return n=Eo(n.type.render,!1),n;case 1:return n=Eo(n.type,!0),n;default:return""}}function sr(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case gt:return"Fragment";case dt:return"Portal";case ar:return"Profiler";case us:return"StrictMode";case or:return"Suspense";case rr:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case sh:return(n.displayName||"Context")+".Consumer";case rh:return(n._context.displayName||"Context")+".Provider";case ds:var e=n.render;return n=n.displayName,n||(n=e.displayName||e.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case gs:return e=n.displayName||null,e!==null?e:sr(n.type)||"Memo";case _e:e=n._payload,n=n._init;try{return sr(n(e))}catch{}}return null}function bg(n){var e=n.type;switch(n.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=e.render,n=n.displayName||n.name||"",e.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return sr(e);case 8:return e===us?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Re(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ch(n){var e=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function xg(n){var e=ch(n)?"checked":"value",t=Object.getOwnPropertyDescriptor(n.constructor.prototype,e),i=""+n[e];if(!n.hasOwnProperty(e)&&typeof t<"u"&&typeof t.get=="function"&&typeof t.set=="function"){var a=t.get,o=t.set;return Object.defineProperty(n,e,{configurable:!0,get:function(){return a.call(this)},set:function(s){i=""+s,o.call(this,s)}}),Object.defineProperty(n,e,{enumerable:t.enumerable}),{getValue:function(){return i},setValue:function(s){i=""+s},stopTracking:function(){n._valueTracker=null,delete n[e]}}}}function qi(n){n._valueTracker||(n._valueTracker=xg(n))}function hh(n){if(!n)return!1;var e=n._valueTracker;if(!e)return!0;var t=e.getValue(),i="";return n&&(i=ch(n)?n.checked?"true":"false":n.value),n=i,n!==t?(e.setValue(n),!0):!1}function ba(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function lr(n,e){var t=e.checked;return nn({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:t??n._wrapperState.initialChecked})}function Cl(n,e){var t=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;t=Re(e.value!=null?e.value:t),n._wrapperState={initialChecked:i,initialValue:t,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function uh(n,e){e=e.checked,e!=null&&hs(n,"checked",e,!1)}function cr(n,e){uh(n,e);var t=Re(e.value),i=e.type;if(t!=null)i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+t):n.value!==""+t&&(n.value=""+t);else if(i==="submit"||i==="reset"){n.removeAttribute("value");return}e.hasOwnProperty("value")?hr(n,e.type,t):e.hasOwnProperty("defaultValue")&&hr(n,e.type,Re(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(n.defaultChecked=!!e.defaultChecked)}function Tl(n,e,t){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+n._wrapperState.initialValue,t||e===n.value||(n.value=e),n.defaultValue=e}t=n.name,t!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,t!==""&&(n.name=t)}function hr(n,e,t){(e!=="number"||ba(n.ownerDocument)!==n)&&(t==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+t&&(n.defaultValue=""+t))}var Yt=Array.isArray;function Ct(n,e,t,i){if(n=n.options,e){e={};for(var a=0;a<t.length;a++)e["$"+t[a]]=!0;for(t=0;t<n.length;t++)a=e.hasOwnProperty("$"+n[t].value),n[t].selected!==a&&(n[t].selected=a),a&&i&&(n[t].defaultSelected=!0)}else{for(t=""+Re(t),e=null,a=0;a<n.length;a++){if(n[a].value===t){n[a].selected=!0,i&&(n[a].defaultSelected=!0);return}e!==null||n[a].disabled||(e=n[a])}e!==null&&(e.selected=!0)}}function ur(n,e){if(e.dangerouslySetInnerHTML!=null)throw Error(C(91));return nn({},e,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Sl(n,e){var t=e.value;if(t==null){if(t=e.children,e=e.defaultValue,t!=null){if(e!=null)throw Error(C(92));if(Yt(t)){if(1<t.length)throw Error(C(93));t=t[0]}e=t}e==null&&(e=""),t=e}n._wrapperState={initialValue:Re(t)}}function dh(n,e){var t=Re(e.value),i=Re(e.defaultValue);t!=null&&(t=""+t,t!==n.value&&(n.value=t),e.defaultValue==null&&n.defaultValue!==t&&(n.defaultValue=t)),i!=null&&(n.defaultValue=""+i)}function Nl(n){var e=n.textContent;e===n._wrapperState.initialValue&&e!==""&&e!==null&&(n.value=e)}function gh(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function dr(n,e){return n==null||n==="http://www.w3.org/1999/xhtml"?gh(e):n==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Gi,mh=function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,t,i,a){MSApp.execUnsafeLocalFunction(function(){return n(e,t,i,a)})}:n}(function(n,e){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=e;else{for(Gi=Gi||document.createElement("div"),Gi.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Gi.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;e.firstChild;)n.appendChild(e.firstChild)}});function yi(n,e){if(e){var t=n.firstChild;if(t&&t===n.lastChild&&t.nodeType===3){t.nodeValue=e;return}}n.textContent=e}var ii={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},kg=["Webkit","ms","Moz","O"];Object.keys(ii).forEach(function(n){kg.forEach(function(e){e=e+n.charAt(0).toUpperCase()+n.substring(1),ii[e]=ii[n]})});function ph(n,e,t){return e==null||typeof e=="boolean"||e===""?"":t||typeof e!="number"||e===0||ii.hasOwnProperty(n)&&ii[n]?(""+e).trim():e+"px"}function fh(n,e){n=n.style;for(var t in e)if(e.hasOwnProperty(t)){var i=t.indexOf("--")===0,a=ph(t,e[t],i);t==="float"&&(t="cssFloat"),i?n.setProperty(t,a):n[t]=a}}var wg=nn({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gr(n,e){if(e){if(wg[n]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(C(137,n));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(C(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(C(61))}if(e.style!=null&&typeof e.style!="object")throw Error(C(62))}}function mr(n,e){if(n.indexOf("-")===-1)return typeof e.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var pr=null;function ms(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var fr=null,Tt=null,St=null;function jl(n){if(n=Ri(n)){if(typeof fr!="function")throw Error(C(280));var e=n.stateNode;e&&(e=ao(e),fr(n.stateNode,n.type,e))}}function yh(n){Tt?St?St.push(n):St=[n]:Tt=n}function vh(){if(Tt){var n=Tt,e=St;if(St=Tt=null,jl(n),e)for(n=0;n<e.length;n++)jl(e[n])}}function bh(n,e){return n(e)}function xh(){}var Mo=!1;function kh(n,e,t){if(Mo)return n(e,t);Mo=!0;try{return bh(n,e,t)}finally{Mo=!1,(Tt!==null||St!==null)&&(xh(),vh())}}function vi(n,e){var t=n.stateNode;if(t===null)return null;var i=ao(t);if(i===null)return null;t=i[e];n:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(n=n.type,i=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!i;break n;default:n=!1}if(n)return null;if(t&&typeof t!="function")throw Error(C(231,e,typeof t));return t}var yr=!1;if(fe)try{var Gt={};Object.defineProperty(Gt,"passive",{get:function(){yr=!0}}),window.addEventListener("test",Gt,Gt),window.removeEventListener("test",Gt,Gt)}catch{yr=!1}function _g(n,e,t,i,a,o,s,c,l){var h=Array.prototype.slice.call(arguments,3);try{e.apply(t,h)}catch(y){this.onError(y)}}var ai=!1,xa=null,ka=!1,vr=null,Cg={onError:function(n){ai=!0,xa=n}};function Tg(n,e,t,i,a,o,s,c,l){ai=!1,xa=null,_g.apply(Cg,arguments)}function Sg(n,e,t,i,a,o,s,c,l){if(Tg.apply(this,arguments),ai){if(ai){var h=xa;ai=!1,xa=null}else throw Error(C(198));ka||(ka=!0,vr=h)}}function ct(n){var e=n,t=n;if(n.alternate)for(;e.return;)e=e.return;else{n=e;do e=n,e.flags&4098&&(t=e.return),n=e.return;while(n)}return e.tag===3?t:null}function wh(n){if(n.tag===13){var e=n.memoizedState;if(e===null&&(n=n.alternate,n!==null&&(e=n.memoizedState)),e!==null)return e.dehydrated}return null}function Pl(n){if(ct(n)!==n)throw Error(C(188))}function Ng(n){var e=n.alternate;if(!e){if(e=ct(n),e===null)throw Error(C(188));return e!==n?null:n}for(var t=n,i=e;;){var a=t.return;if(a===null)break;var o=a.alternate;if(o===null){if(i=a.return,i!==null){t=i;continue}break}if(a.child===o.child){for(o=a.child;o;){if(o===t)return Pl(a),n;if(o===i)return Pl(a),e;o=o.sibling}throw Error(C(188))}if(t.return!==i.return)t=a,i=o;else{for(var s=!1,c=a.child;c;){if(c===t){s=!0,t=a,i=o;break}if(c===i){s=!0,i=a,t=o;break}c=c.sibling}if(!s){for(c=o.child;c;){if(c===t){s=!0,t=o,i=a;break}if(c===i){s=!0,i=o,t=a;break}c=c.sibling}if(!s)throw Error(C(189))}}if(t.alternate!==i)throw Error(C(190))}if(t.tag!==3)throw Error(C(188));return t.stateNode.current===t?n:e}function _h(n){return n=Ng(n),n!==null?Ch(n):null}function Ch(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var e=Ch(n);if(e!==null)return e;n=n.sibling}return null}var Th=Rn.unstable_scheduleCallback,El=Rn.unstable_cancelCallback,jg=Rn.unstable_shouldYield,Pg=Rn.unstable_requestPaint,rn=Rn.unstable_now,Eg=Rn.unstable_getCurrentPriorityLevel,ps=Rn.unstable_ImmediatePriority,Sh=Rn.unstable_UserBlockingPriority,wa=Rn.unstable_NormalPriority,Mg=Rn.unstable_LowPriority,Nh=Rn.unstable_IdlePriority,no=null,oe=null;function Lg(n){if(oe&&typeof oe.onCommitFiberRoot=="function")try{oe.onCommitFiberRoot(no,n,void 0,(n.current.flags&128)===128)}catch{}}var Zn=Math.clz32?Math.clz32:Bg,Ag=Math.log,Dg=Math.LN2;function Bg(n){return n>>>=0,n===0?32:31-(Ag(n)/Dg|0)|0}var Wi=64,Ki=4194304;function Zt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function _a(n,e){var t=n.pendingLanes;if(t===0)return 0;var i=0,a=n.suspendedLanes,o=n.pingedLanes,s=t&268435455;if(s!==0){var c=s&~a;c!==0?i=Zt(c):(o&=s,o!==0&&(i=Zt(o)))}else s=t&~a,s!==0?i=Zt(s):o!==0&&(i=Zt(o));if(i===0)return 0;if(e!==0&&e!==i&&!(e&a)&&(a=i&-i,o=e&-e,a>=o||a===16&&(o&4194240)!==0))return e;if(i&4&&(i|=t&16),e=n.entangledLanes,e!==0)for(n=n.entanglements,e&=i;0<e;)t=31-Zn(e),a=1<<t,i|=n[t],e&=~a;return i}function Ig(n,e){switch(n){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Og(n,e){for(var t=n.suspendedLanes,i=n.pingedLanes,a=n.expirationTimes,o=n.pendingLanes;0<o;){var s=31-Zn(o),c=1<<s,l=a[s];l===-1?(!(c&t)||c&i)&&(a[s]=Ig(c,e)):l<=e&&(n.expiredLanes|=c),o&=~c}}function br(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function jh(){var n=Wi;return Wi<<=1,!(Wi&4194240)&&(Wi=64),n}function Lo(n){for(var e=[],t=0;31>t;t++)e.push(n);return e}function Ii(n,e,t){n.pendingLanes|=e,e!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,e=31-Zn(e),n[e]=t}function Rg(n,e){var t=n.pendingLanes&~e;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=e,n.mutableReadLanes&=e,n.entangledLanes&=e,e=n.entanglements;var i=n.eventTimes;for(n=n.expirationTimes;0<t;){var a=31-Zn(t),o=1<<a;e[a]=0,i[a]=-1,n[a]=-1,t&=~o}}function fs(n,e){var t=n.entangledLanes|=e;for(n=n.entanglements;t;){var i=31-Zn(t),a=1<<i;a&e|n[i]&e&&(n[i]|=e),t&=~a}}var W=0;function Ph(n){return n&=-n,1<n?4<n?n&268435455?16:536870912:4:1}var Eh,ys,Mh,Lh,Ah,xr=!1,$i=[],Pe=null,Ee=null,Me=null,bi=new Map,xi=new Map,Te=[],Hg="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Ml(n,e){switch(n){case"focusin":case"focusout":Pe=null;break;case"dragenter":case"dragleave":Ee=null;break;case"mouseover":case"mouseout":Me=null;break;case"pointerover":case"pointerout":bi.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":xi.delete(e.pointerId)}}function Wt(n,e,t,i,a,o){return n===null||n.nativeEvent!==o?(n={blockedOn:e,domEventName:t,eventSystemFlags:i,nativeEvent:o,targetContainers:[a]},e!==null&&(e=Ri(e),e!==null&&ys(e)),n):(n.eventSystemFlags|=i,e=n.targetContainers,a!==null&&e.indexOf(a)===-1&&e.push(a),n)}function Vg(n,e,t,i,a){switch(e){case"focusin":return Pe=Wt(Pe,n,e,t,i,a),!0;case"dragenter":return Ee=Wt(Ee,n,e,t,i,a),!0;case"mouseover":return Me=Wt(Me,n,e,t,i,a),!0;case"pointerover":var o=a.pointerId;return bi.set(o,Wt(bi.get(o)||null,n,e,t,i,a)),!0;case"gotpointercapture":return o=a.pointerId,xi.set(o,Wt(xi.get(o)||null,n,e,t,i,a)),!0}return!1}function Dh(n){var e=Ue(n.target);if(e!==null){var t=ct(e);if(t!==null){if(e=t.tag,e===13){if(e=wh(t),e!==null){n.blockedOn=e,Ah(n.priority,function(){Mh(t)});return}}else if(e===3&&t.stateNode.current.memoizedState.isDehydrated){n.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}n.blockedOn=null}function la(n){if(n.blockedOn!==null)return!1;for(var e=n.targetContainers;0<e.length;){var t=kr(n.domEventName,n.eventSystemFlags,e[0],n.nativeEvent);if(t===null){t=n.nativeEvent;var i=new t.constructor(t.type,t);pr=i,t.target.dispatchEvent(i),pr=null}else return e=Ri(t),e!==null&&ys(e),n.blockedOn=t,!1;e.shift()}return!0}function Ll(n,e,t){la(n)&&t.delete(e)}function zg(){xr=!1,Pe!==null&&la(Pe)&&(Pe=null),Ee!==null&&la(Ee)&&(Ee=null),Me!==null&&la(Me)&&(Me=null),bi.forEach(Ll),xi.forEach(Ll)}function Kt(n,e){n.blockedOn===e&&(n.blockedOn=null,xr||(xr=!0,Rn.unstable_scheduleCallback(Rn.unstable_NormalPriority,zg)))}function ki(n){function e(a){return Kt(a,n)}if(0<$i.length){Kt($i[0],n);for(var t=1;t<$i.length;t++){var i=$i[t];i.blockedOn===n&&(i.blockedOn=null)}}for(Pe!==null&&Kt(Pe,n),Ee!==null&&Kt(Ee,n),Me!==null&&Kt(Me,n),bi.forEach(e),xi.forEach(e),t=0;t<Te.length;t++)i=Te[t],i.blockedOn===n&&(i.blockedOn=null);for(;0<Te.length&&(t=Te[0],t.blockedOn===null);)Dh(t),t.blockedOn===null&&Te.shift()}var Nt=ke.ReactCurrentBatchConfig,Ca=!0;function Fg(n,e,t,i){var a=W,o=Nt.transition;Nt.transition=null;try{W=1,vs(n,e,t,i)}finally{W=a,Nt.transition=o}}function qg(n,e,t,i){var a=W,o=Nt.transition;Nt.transition=null;try{W=4,vs(n,e,t,i)}finally{W=a,Nt.transition=o}}function vs(n,e,t,i){if(Ca){var a=kr(n,e,t,i);if(a===null)Fo(n,e,i,Ta,t),Ml(n,i);else if(Vg(a,n,e,t,i))i.stopPropagation();else if(Ml(n,i),e&4&&-1<Hg.indexOf(n)){for(;a!==null;){var o=Ri(a);if(o!==null&&Eh(o),o=kr(n,e,t,i),o===null&&Fo(n,e,i,Ta,t),o===a)break;a=o}a!==null&&i.stopPropagation()}else Fo(n,e,i,null,t)}}var Ta=null;function kr(n,e,t,i){if(Ta=null,n=ms(i),n=Ue(n),n!==null)if(e=ct(n),e===null)n=null;else if(t=e.tag,t===13){if(n=wh(e),n!==null)return n;n=null}else if(t===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;n=null}else e!==n&&(n=null);return Ta=n,null}function Bh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Eg()){case ps:return 1;case Sh:return 4;case wa:case Mg:return 16;case Nh:return 536870912;default:return 16}default:return 16}}var Ne=null,bs=null,ca=null;function Ih(){if(ca)return ca;var n,e=bs,t=e.length,i,a="value"in Ne?Ne.value:Ne.textContent,o=a.length;for(n=0;n<t&&e[n]===a[n];n++);var s=t-n;for(i=1;i<=s&&e[t-i]===a[o-i];i++);return ca=a.slice(n,1<i?1-i:void 0)}function ha(n){var e=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&e===13&&(n=13)):n=e,n===10&&(n=13),32<=n||n===13?n:0}function Ui(){return!0}function Al(){return!1}function Vn(n){function e(t,i,a,o,s){this._reactName=t,this._targetInst=a,this.type=i,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var c in n)n.hasOwnProperty(c)&&(t=n[c],this[c]=t?t(o):o[c]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Ui:Al,this.isPropagationStopped=Al,this}return nn(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Ui)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Ui)},persist:function(){},isPersistent:Ui}),e}var Rt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xs=Vn(Rt),Oi=nn({},Rt,{view:0,detail:0}),Gg=Vn(Oi),Ao,Do,$t,eo=nn({},Oi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ks,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==$t&&($t&&n.type==="mousemove"?(Ao=n.screenX-$t.screenX,Do=n.screenY-$t.screenY):Do=Ao=0,$t=n),Ao)},movementY:function(n){return"movementY"in n?n.movementY:Do}}),Dl=Vn(eo),Wg=nn({},eo,{dataTransfer:0}),Kg=Vn(Wg),$g=nn({},Oi,{relatedTarget:0}),Bo=Vn($g),Ug=nn({},Rt,{animationName:0,elapsedTime:0,pseudoElement:0}),Qg=Vn(Ug),Xg=nn({},Rt,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Jg=Vn(Xg),Yg=nn({},Rt,{data:0}),Bl=Vn(Yg),Zg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},em={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function tm(n){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(n):(n=em[n])?!!e[n]:!1}function ks(){return tm}var im=nn({},Oi,{key:function(n){if(n.key){var e=Zg[n.key]||n.key;if(e!=="Unidentified")return e}return n.type==="keypress"?(n=ha(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?nm[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ks,charCode:function(n){return n.type==="keypress"?ha(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ha(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),am=Vn(im),om=nn({},eo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Il=Vn(om),rm=nn({},Oi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ks}),sm=Vn(rm),lm=nn({},Rt,{propertyName:0,elapsedTime:0,pseudoElement:0}),cm=Vn(lm),hm=nn({},eo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),um=Vn(hm),dm=[9,13,27,32],ws=fe&&"CompositionEvent"in window,oi=null;fe&&"documentMode"in document&&(oi=document.documentMode);var gm=fe&&"TextEvent"in window&&!oi,Oh=fe&&(!ws||oi&&8<oi&&11>=oi),Ol=" ",Rl=!1;function Rh(n,e){switch(n){case"keyup":return dm.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Hh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var mt=!1;function mm(n,e){switch(n){case"compositionend":return Hh(e);case"keypress":return e.which!==32?null:(Rl=!0,Ol);case"textInput":return n=e.data,n===Ol&&Rl?null:n;default:return null}}function pm(n,e){if(mt)return n==="compositionend"||!ws&&Rh(n,e)?(n=Ih(),ca=bs=Ne=null,mt=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Oh&&e.locale!=="ko"?null:e.data;default:return null}}var fm={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Hl(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e==="input"?!!fm[n.type]:e==="textarea"}function Vh(n,e,t,i){yh(i),e=Sa(e,"onChange"),0<e.length&&(t=new xs("onChange","change",null,t,i),n.push({event:t,listeners:e}))}var ri=null,wi=null;function ym(n){Jh(n,0)}function to(n){var e=yt(n);if(hh(e))return n}function vm(n,e){if(n==="change")return e}var zh=!1;if(fe){var Io;if(fe){var Oo="oninput"in document;if(!Oo){var Vl=document.createElement("div");Vl.setAttribute("oninput","return;"),Oo=typeof Vl.oninput=="function"}Io=Oo}else Io=!1;zh=Io&&(!document.documentMode||9<document.documentMode)}function zl(){ri&&(ri.detachEvent("onpropertychange",Fh),wi=ri=null)}function Fh(n){if(n.propertyName==="value"&&to(wi)){var e=[];Vh(e,wi,n,ms(n)),kh(ym,e)}}function bm(n,e,t){n==="focusin"?(zl(),ri=e,wi=t,ri.attachEvent("onpropertychange",Fh)):n==="focusout"&&zl()}function xm(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return to(wi)}function km(n,e){if(n==="click")return to(e)}function wm(n,e){if(n==="input"||n==="change")return to(e)}function _m(n,e){return n===e&&(n!==0||1/n===1/e)||n!==n&&e!==e}var ee=typeof Object.is=="function"?Object.is:_m;function _i(n,e){if(ee(n,e))return!0;if(typeof n!="object"||n===null||typeof e!="object"||e===null)return!1;var t=Object.keys(n),i=Object.keys(e);if(t.length!==i.length)return!1;for(i=0;i<t.length;i++){var a=t[i];if(!ir.call(e,a)||!ee(n[a],e[a]))return!1}return!0}function Fl(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function ql(n,e){var t=Fl(n);n=0;for(var i;t;){if(t.nodeType===3){if(i=n+t.textContent.length,n<=e&&i>=e)return{node:t,offset:e-n};n=i}n:{for(;t;){if(t.nextSibling){t=t.nextSibling;break n}t=t.parentNode}t=void 0}t=Fl(t)}}function qh(n,e){return n&&e?n===e?!0:n&&n.nodeType===3?!1:e&&e.nodeType===3?qh(n,e.parentNode):"contains"in n?n.contains(e):n.compareDocumentPosition?!!(n.compareDocumentPosition(e)&16):!1:!1}function Gh(){for(var n=window,e=ba();e instanceof n.HTMLIFrameElement;){try{var t=typeof e.contentWindow.location.href=="string"}catch{t=!1}if(t)n=e.contentWindow;else break;e=ba(n.document)}return e}function _s(n){var e=n&&n.nodeName&&n.nodeName.toLowerCase();return e&&(e==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||e==="textarea"||n.contentEditable==="true")}function Cm(n){var e=Gh(),t=n.focusedElem,i=n.selectionRange;if(e!==t&&t&&t.ownerDocument&&qh(t.ownerDocument.documentElement,t)){if(i!==null&&_s(t)){if(e=i.start,n=i.end,n===void 0&&(n=e),"selectionStart"in t)t.selectionStart=e,t.selectionEnd=Math.min(n,t.value.length);else if(n=(e=t.ownerDocument||document)&&e.defaultView||window,n.getSelection){n=n.getSelection();var a=t.textContent.length,o=Math.min(i.start,a);i=i.end===void 0?o:Math.min(i.end,a),!n.extend&&o>i&&(a=i,i=o,o=a),a=ql(t,o);var s=ql(t,i);a&&s&&(n.rangeCount!==1||n.anchorNode!==a.node||n.anchorOffset!==a.offset||n.focusNode!==s.node||n.focusOffset!==s.offset)&&(e=e.createRange(),e.setStart(a.node,a.offset),n.removeAllRanges(),o>i?(n.addRange(e),n.extend(s.node,s.offset)):(e.setEnd(s.node,s.offset),n.addRange(e)))}}for(e=[],n=t;n=n.parentNode;)n.nodeType===1&&e.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof t.focus=="function"&&t.focus(),t=0;t<e.length;t++)n=e[t],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Tm=fe&&"documentMode"in document&&11>=document.documentMode,pt=null,wr=null,si=null,_r=!1;function Gl(n,e,t){var i=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;_r||pt==null||pt!==ba(i)||(i=pt,"selectionStart"in i&&_s(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),si&&_i(si,i)||(si=i,i=Sa(wr,"onSelect"),0<i.length&&(e=new xs("onSelect","select",null,e,t),n.push({event:e,listeners:i}),e.target=pt)))}function Qi(n,e){var t={};return t[n.toLowerCase()]=e.toLowerCase(),t["Webkit"+n]="webkit"+e,t["Moz"+n]="moz"+e,t}var ft={animationend:Qi("Animation","AnimationEnd"),animationiteration:Qi("Animation","AnimationIteration"),animationstart:Qi("Animation","AnimationStart"),transitionend:Qi("Transition","TransitionEnd")},Ro={},Wh={};fe&&(Wh=document.createElement("div").style,"AnimationEvent"in window||(delete ft.animationend.animation,delete ft.animationiteration.animation,delete ft.animationstart.animation),"TransitionEvent"in window||delete ft.transitionend.transition);function io(n){if(Ro[n])return Ro[n];if(!ft[n])return n;var e=ft[n],t;for(t in e)if(e.hasOwnProperty(t)&&t in Wh)return Ro[n]=e[t];return n}var Kh=io("animationend"),$h=io("animationiteration"),Uh=io("animationstart"),Qh=io("transitionend"),Xh=new Map,Wl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ze(n,e){Xh.set(n,e),lt(e,[n])}for(var Ho=0;Ho<Wl.length;Ho++){var Vo=Wl[Ho],Sm=Vo.toLowerCase(),Nm=Vo[0].toUpperCase()+Vo.slice(1);ze(Sm,"on"+Nm)}ze(Kh,"onAnimationEnd");ze($h,"onAnimationIteration");ze(Uh,"onAnimationStart");ze("dblclick","onDoubleClick");ze("focusin","onFocus");ze("focusout","onBlur");ze(Qh,"onTransitionEnd");Et("onMouseEnter",["mouseout","mouseover"]);Et("onMouseLeave",["mouseout","mouseover"]);Et("onPointerEnter",["pointerout","pointerover"]);Et("onPointerLeave",["pointerout","pointerover"]);lt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));lt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));lt("onBeforeInput",["compositionend","keypress","textInput","paste"]);lt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));lt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));lt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ni="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jm=new Set("cancel close invalid load scroll toggle".split(" ").concat(ni));function Kl(n,e,t){var i=n.type||"unknown-event";n.currentTarget=t,Sg(i,e,void 0,n),n.currentTarget=null}function Jh(n,e){e=(e&4)!==0;for(var t=0;t<n.length;t++){var i=n[t],a=i.event;i=i.listeners;n:{var o=void 0;if(e)for(var s=i.length-1;0<=s;s--){var c=i[s],l=c.instance,h=c.currentTarget;if(c=c.listener,l!==o&&a.isPropagationStopped())break n;Kl(a,c,h),o=l}else for(s=0;s<i.length;s++){if(c=i[s],l=c.instance,h=c.currentTarget,c=c.listener,l!==o&&a.isPropagationStopped())break n;Kl(a,c,h),o=l}}}if(ka)throw n=vr,ka=!1,vr=null,n}function U(n,e){var t=e[jr];t===void 0&&(t=e[jr]=new Set);var i=n+"__bubble";t.has(i)||(Yh(e,n,2,!1),t.add(i))}function zo(n,e,t){var i=0;e&&(i|=4),Yh(t,n,i,e)}var Xi="_reactListening"+Math.random().toString(36).slice(2);function Ci(n){if(!n[Xi]){n[Xi]=!0,oh.forEach(function(t){t!=="selectionchange"&&(jm.has(t)||zo(t,!1,n),zo(t,!0,n))});var e=n.nodeType===9?n:n.ownerDocument;e===null||e[Xi]||(e[Xi]=!0,zo("selectionchange",!1,e))}}function Yh(n,e,t,i){switch(Bh(e)){case 1:var a=Fg;break;case 4:a=qg;break;default:a=vs}t=a.bind(null,e,t,n),a=void 0,!yr||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(a=!0),i?a!==void 0?n.addEventListener(e,t,{capture:!0,passive:a}):n.addEventListener(e,t,!0):a!==void 0?n.addEventListener(e,t,{passive:a}):n.addEventListener(e,t,!1)}function Fo(n,e,t,i,a){var o=i;if(!(e&1)&&!(e&2)&&i!==null)n:for(;;){if(i===null)return;var s=i.tag;if(s===3||s===4){var c=i.stateNode.containerInfo;if(c===a||c.nodeType===8&&c.parentNode===a)break;if(s===4)for(s=i.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===a||l.nodeType===8&&l.parentNode===a))return;s=s.return}for(;c!==null;){if(s=Ue(c),s===null)return;if(l=s.tag,l===5||l===6){i=o=s;continue n}c=c.parentNode}}i=i.return}kh(function(){var h=o,y=ms(t),p=[];n:{var d=Xh.get(n);if(d!==void 0){var v=xs,x=n;switch(n){case"keypress":if(ha(t)===0)break n;case"keydown":case"keyup":v=am;break;case"focusin":x="focus",v=Bo;break;case"focusout":x="blur",v=Bo;break;case"beforeblur":case"afterblur":v=Bo;break;case"click":if(t.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=Dl;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=Kg;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=sm;break;case Kh:case $h:case Uh:v=Qg;break;case Qh:v=cm;break;case"scroll":v=Gg;break;case"wheel":v=um;break;case"copy":case"cut":case"paste":v=Jg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=Il}var b=(e&4)!==0,P=!b&&n==="scroll",m=b?d!==null?d+"Capture":null:d;b=[];for(var u=h,g;u!==null;){g=u;var f=g.stateNode;if(g.tag===5&&f!==null&&(g=f,m!==null&&(f=vi(u,m),f!=null&&b.push(Ti(u,f,g)))),P)break;u=u.return}0<b.length&&(d=new v(d,x,null,t,y),p.push({event:d,listeners:b}))}}if(!(e&7)){n:{if(d=n==="mouseover"||n==="pointerover",v=n==="mouseout"||n==="pointerout",d&&t!==pr&&(x=t.relatedTarget||t.fromElement)&&(Ue(x)||x[ye]))break n;if((v||d)&&(d=y.window===y?y:(d=y.ownerDocument)?d.defaultView||d.parentWindow:window,v?(x=t.relatedTarget||t.toElement,v=h,x=x?Ue(x):null,x!==null&&(P=ct(x),x!==P||x.tag!==5&&x.tag!==6)&&(x=null)):(v=null,x=h),v!==x)){if(b=Dl,f="onMouseLeave",m="onMouseEnter",u="mouse",(n==="pointerout"||n==="pointerover")&&(b=Il,f="onPointerLeave",m="onPointerEnter",u="pointer"),P=v==null?d:yt(v),g=x==null?d:yt(x),d=new b(f,u+"leave",v,t,y),d.target=P,d.relatedTarget=g,f=null,Ue(y)===h&&(b=new b(m,u+"enter",x,t,y),b.target=g,b.relatedTarget=P,f=b),P=f,v&&x)e:{for(b=v,m=x,u=0,g=b;g;g=ht(g))u++;for(g=0,f=m;f;f=ht(f))g++;for(;0<u-g;)b=ht(b),u--;for(;0<g-u;)m=ht(m),g--;for(;u--;){if(b===m||m!==null&&b===m.alternate)break e;b=ht(b),m=ht(m)}b=null}else b=null;v!==null&&$l(p,d,v,b,!1),x!==null&&P!==null&&$l(p,P,x,b,!0)}}n:{if(d=h?yt(h):window,v=d.nodeName&&d.nodeName.toLowerCase(),v==="select"||v==="input"&&d.type==="file")var _=vm;else if(Hl(d))if(zh)_=wm;else{_=xm;var S=bm}else(v=d.nodeName)&&v.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(_=km);if(_&&(_=_(n,h))){Vh(p,_,t,y);break n}S&&S(n,d,h),n==="focusout"&&(S=d._wrapperState)&&S.controlled&&d.type==="number"&&hr(d,"number",d.value)}switch(S=h?yt(h):window,n){case"focusin":(Hl(S)||S.contentEditable==="true")&&(pt=S,wr=h,si=null);break;case"focusout":si=wr=pt=null;break;case"mousedown":_r=!0;break;case"contextmenu":case"mouseup":case"dragend":_r=!1,Gl(p,t,y);break;case"selectionchange":if(Tm)break;case"keydown":case"keyup":Gl(p,t,y)}var T;if(ws)n:{switch(n){case"compositionstart":var L="onCompositionStart";break n;case"compositionend":L="onCompositionEnd";break n;case"compositionupdate":L="onCompositionUpdate";break n}L=void 0}else mt?Rh(n,t)&&(L="onCompositionEnd"):n==="keydown"&&t.keyCode===229&&(L="onCompositionStart");L&&(Oh&&t.locale!=="ko"&&(mt||L!=="onCompositionStart"?L==="onCompositionEnd"&&mt&&(T=Ih()):(Ne=y,bs="value"in Ne?Ne.value:Ne.textContent,mt=!0)),S=Sa(h,L),0<S.length&&(L=new Bl(L,n,null,t,y),p.push({event:L,listeners:S}),T?L.data=T:(T=Hh(t),T!==null&&(L.data=T)))),(T=gm?mm(n,t):pm(n,t))&&(h=Sa(h,"onBeforeInput"),0<h.length&&(y=new Bl("onBeforeInput","beforeinput",null,t,y),p.push({event:y,listeners:h}),y.data=T))}Jh(p,e)})}function Ti(n,e,t){return{instance:n,listener:e,currentTarget:t}}function Sa(n,e){for(var t=e+"Capture",i=[];n!==null;){var a=n,o=a.stateNode;a.tag===5&&o!==null&&(a=o,o=vi(n,t),o!=null&&i.unshift(Ti(n,o,a)),o=vi(n,e),o!=null&&i.push(Ti(n,o,a))),n=n.return}return i}function ht(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function $l(n,e,t,i,a){for(var o=e._reactName,s=[];t!==null&&t!==i;){var c=t,l=c.alternate,h=c.stateNode;if(l!==null&&l===i)break;c.tag===5&&h!==null&&(c=h,a?(l=vi(t,o),l!=null&&s.unshift(Ti(t,l,c))):a||(l=vi(t,o),l!=null&&s.push(Ti(t,l,c)))),t=t.return}s.length!==0&&n.push({event:e,listeners:s})}var Pm=/\r\n?/g,Em=/\u0000|\uFFFD/g;function Ul(n){return(typeof n=="string"?n:""+n).replace(Pm,`
`).replace(Em,"")}function Ji(n,e,t){if(e=Ul(e),Ul(n)!==e&&t)throw Error(C(425))}function Na(){}var Cr=null,Tr=null;function Sr(n,e){return n==="textarea"||n==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Nr=typeof setTimeout=="function"?setTimeout:void 0,Mm=typeof clearTimeout=="function"?clearTimeout:void 0,Ql=typeof Promise=="function"?Promise:void 0,Lm=typeof queueMicrotask=="function"?queueMicrotask:typeof Ql<"u"?function(n){return Ql.resolve(null).then(n).catch(Am)}:Nr;function Am(n){setTimeout(function(){throw n})}function qo(n,e){var t=e,i=0;do{var a=t.nextSibling;if(n.removeChild(t),a&&a.nodeType===8)if(t=a.data,t==="/$"){if(i===0){n.removeChild(a),ki(e);return}i--}else t!=="$"&&t!=="$?"&&t!=="$!"||i++;t=a}while(t);ki(e)}function Le(n){for(;n!=null;n=n.nextSibling){var e=n.nodeType;if(e===1||e===3)break;if(e===8){if(e=n.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return n}function Xl(n){n=n.previousSibling;for(var e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="$"||t==="$!"||t==="$?"){if(e===0)return n;e--}else t==="/$"&&e++}n=n.previousSibling}return null}var Ht=Math.random().toString(36).slice(2),ae="__reactFiber$"+Ht,Si="__reactProps$"+Ht,ye="__reactContainer$"+Ht,jr="__reactEvents$"+Ht,Dm="__reactListeners$"+Ht,Bm="__reactHandles$"+Ht;function Ue(n){var e=n[ae];if(e)return e;for(var t=n.parentNode;t;){if(e=t[ye]||t[ae]){if(t=e.alternate,e.child!==null||t!==null&&t.child!==null)for(n=Xl(n);n!==null;){if(t=n[ae])return t;n=Xl(n)}return e}n=t,t=n.parentNode}return null}function Ri(n){return n=n[ae]||n[ye],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function yt(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(C(33))}function ao(n){return n[Si]||null}var Pr=[],vt=-1;function Fe(n){return{current:n}}function Q(n){0>vt||(n.current=Pr[vt],Pr[vt]=null,vt--)}function $(n,e){vt++,Pr[vt]=n.current,n.current=e}var He={},wn=Fe(He),Ln=Fe(!1),tt=He;function Mt(n,e){var t=n.type.contextTypes;if(!t)return He;var i=n.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var a={},o;for(o in t)a[o]=e[o];return i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=e,n.__reactInternalMemoizedMaskedChildContext=a),a}function An(n){return n=n.childContextTypes,n!=null}function ja(){Q(Ln),Q(wn)}function Jl(n,e,t){if(wn.current!==He)throw Error(C(168));$(wn,e),$(Ln,t)}function Zh(n,e,t){var i=n.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return t;i=i.getChildContext();for(var a in i)if(!(a in e))throw Error(C(108,bg(n)||"Unknown",a));return nn({},t,i)}function Pa(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||He,tt=wn.current,$(wn,n),$(Ln,Ln.current),!0}function Yl(n,e,t){var i=n.stateNode;if(!i)throw Error(C(169));t?(n=Zh(n,e,tt),i.__reactInternalMemoizedMergedChildContext=n,Q(Ln),Q(wn),$(wn,n)):Q(Ln),$(Ln,t)}var ue=null,oo=!1,Go=!1;function nu(n){ue===null?ue=[n]:ue.push(n)}function Im(n){oo=!0,nu(n)}function qe(){if(!Go&&ue!==null){Go=!0;var n=0,e=W;try{var t=ue;for(W=1;n<t.length;n++){var i=t[n];do i=i(!0);while(i!==null)}ue=null,oo=!1}catch(a){throw ue!==null&&(ue=ue.slice(n+1)),Th(ps,qe),a}finally{W=e,Go=!1}}return null}var bt=[],xt=0,Ea=null,Ma=0,Fn=[],qn=0,it=null,de=1,ge="";function Ke(n,e){bt[xt++]=Ma,bt[xt++]=Ea,Ea=n,Ma=e}function eu(n,e,t){Fn[qn++]=de,Fn[qn++]=ge,Fn[qn++]=it,it=n;var i=de;n=ge;var a=32-Zn(i)-1;i&=~(1<<a),t+=1;var o=32-Zn(e)+a;if(30<o){var s=a-a%5;o=(i&(1<<s)-1).toString(32),i>>=s,a-=s,de=1<<32-Zn(e)+a|t<<a|i,ge=o+n}else de=1<<o|t<<a|i,ge=n}function Cs(n){n.return!==null&&(Ke(n,1),eu(n,1,0))}function Ts(n){for(;n===Ea;)Ea=bt[--xt],bt[xt]=null,Ma=bt[--xt],bt[xt]=null;for(;n===it;)it=Fn[--qn],Fn[qn]=null,ge=Fn[--qn],Fn[qn]=null,de=Fn[--qn],Fn[qn]=null}var On=null,In=null,J=!1,Yn=null;function tu(n,e){var t=Gn(5,null,null,0);t.elementType="DELETED",t.stateNode=e,t.return=n,e=n.deletions,e===null?(n.deletions=[t],n.flags|=16):e.push(t)}function Zl(n,e){switch(n.tag){case 5:var t=n.type;return e=e.nodeType!==1||t.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(n.stateNode=e,On=n,In=Le(e.firstChild),!0):!1;case 6:return e=n.pendingProps===""||e.nodeType!==3?null:e,e!==null?(n.stateNode=e,On=n,In=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(t=it!==null?{id:de,overflow:ge}:null,n.memoizedState={dehydrated:e,treeContext:t,retryLane:1073741824},t=Gn(18,null,null,0),t.stateNode=e,t.return=n,n.child=t,On=n,In=null,!0):!1;default:return!1}}function Er(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Mr(n){if(J){var e=In;if(e){var t=e;if(!Zl(n,e)){if(Er(n))throw Error(C(418));e=Le(t.nextSibling);var i=On;e&&Zl(n,e)?tu(i,t):(n.flags=n.flags&-4097|2,J=!1,On=n)}}else{if(Er(n))throw Error(C(418));n.flags=n.flags&-4097|2,J=!1,On=n}}}function nc(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;On=n}function Yi(n){if(n!==On)return!1;if(!J)return nc(n),J=!0,!1;var e;if((e=n.tag!==3)&&!(e=n.tag!==5)&&(e=n.type,e=e!=="head"&&e!=="body"&&!Sr(n.type,n.memoizedProps)),e&&(e=In)){if(Er(n))throw iu(),Error(C(418));for(;e;)tu(n,e),e=Le(e.nextSibling)}if(nc(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(C(317));n:{for(n=n.nextSibling,e=0;n;){if(n.nodeType===8){var t=n.data;if(t==="/$"){if(e===0){In=Le(n.nextSibling);break n}e--}else t!=="$"&&t!=="$!"&&t!=="$?"||e++}n=n.nextSibling}In=null}}else In=On?Le(n.stateNode.nextSibling):null;return!0}function iu(){for(var n=In;n;)n=Le(n.nextSibling)}function Lt(){In=On=null,J=!1}function Ss(n){Yn===null?Yn=[n]:Yn.push(n)}var Om=ke.ReactCurrentBatchConfig;function Ut(n,e,t){if(n=t.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(t._owner){if(t=t._owner,t){if(t.tag!==1)throw Error(C(309));var i=t.stateNode}if(!i)throw Error(C(147,n));var a=i,o=""+n;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===o?e.ref:(e=function(s){var c=a.refs;s===null?delete c[o]:c[o]=s},e._stringRef=o,e)}if(typeof n!="string")throw Error(C(284));if(!t._owner)throw Error(C(290,n))}return n}function Zi(n,e){throw n=Object.prototype.toString.call(e),Error(C(31,n==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":n))}function ec(n){var e=n._init;return e(n._payload)}function au(n){function e(m,u){if(n){var g=m.deletions;g===null?(m.deletions=[u],m.flags|=16):g.push(u)}}function t(m,u){if(!n)return null;for(;u!==null;)e(m,u),u=u.sibling;return null}function i(m,u){for(m=new Map;u!==null;)u.key!==null?m.set(u.key,u):m.set(u.index,u),u=u.sibling;return m}function a(m,u){return m=Ie(m,u),m.index=0,m.sibling=null,m}function o(m,u,g){return m.index=g,n?(g=m.alternate,g!==null?(g=g.index,g<u?(m.flags|=2,u):g):(m.flags|=2,u)):(m.flags|=1048576,u)}function s(m){return n&&m.alternate===null&&(m.flags|=2),m}function c(m,u,g,f){return u===null||u.tag!==6?(u=Jo(g,m.mode,f),u.return=m,u):(u=a(u,g),u.return=m,u)}function l(m,u,g,f){var _=g.type;return _===gt?y(m,u,g.props.children,f,g.key):u!==null&&(u.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===_e&&ec(_)===u.type)?(f=a(u,g.props),f.ref=Ut(m,u,g),f.return=m,f):(f=ya(g.type,g.key,g.props,null,m.mode,f),f.ref=Ut(m,u,g),f.return=m,f)}function h(m,u,g,f){return u===null||u.tag!==4||u.stateNode.containerInfo!==g.containerInfo||u.stateNode.implementation!==g.implementation?(u=Yo(g,m.mode,f),u.return=m,u):(u=a(u,g.children||[]),u.return=m,u)}function y(m,u,g,f,_){return u===null||u.tag!==7?(u=Ze(g,m.mode,f,_),u.return=m,u):(u=a(u,g),u.return=m,u)}function p(m,u,g){if(typeof u=="string"&&u!==""||typeof u=="number")return u=Jo(""+u,m.mode,g),u.return=m,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case Fi:return g=ya(u.type,u.key,u.props,null,m.mode,g),g.ref=Ut(m,null,u),g.return=m,g;case dt:return u=Yo(u,m.mode,g),u.return=m,u;case _e:var f=u._init;return p(m,f(u._payload),g)}if(Yt(u)||qt(u))return u=Ze(u,m.mode,g,null),u.return=m,u;Zi(m,u)}return null}function d(m,u,g,f){var _=u!==null?u.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return _!==null?null:c(m,u,""+g,f);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Fi:return g.key===_?l(m,u,g,f):null;case dt:return g.key===_?h(m,u,g,f):null;case _e:return _=g._init,d(m,u,_(g._payload),f)}if(Yt(g)||qt(g))return _!==null?null:y(m,u,g,f,null);Zi(m,g)}return null}function v(m,u,g,f,_){if(typeof f=="string"&&f!==""||typeof f=="number")return m=m.get(g)||null,c(u,m,""+f,_);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Fi:return m=m.get(f.key===null?g:f.key)||null,l(u,m,f,_);case dt:return m=m.get(f.key===null?g:f.key)||null,h(u,m,f,_);case _e:var S=f._init;return v(m,u,g,S(f._payload),_)}if(Yt(f)||qt(f))return m=m.get(g)||null,y(u,m,f,_,null);Zi(u,f)}return null}function x(m,u,g,f){for(var _=null,S=null,T=u,L=u=0,D=null;T!==null&&L<g.length;L++){T.index>L?(D=T,T=null):D=T.sibling;var N=d(m,T,g[L],f);if(N===null){T===null&&(T=D);break}n&&T&&N.alternate===null&&e(m,T),u=o(N,u,L),S===null?_=N:S.sibling=N,S=N,T=D}if(L===g.length)return t(m,T),J&&Ke(m,L),_;if(T===null){for(;L<g.length;L++)T=p(m,g[L],f),T!==null&&(u=o(T,u,L),S===null?_=T:S.sibling=T,S=T);return J&&Ke(m,L),_}for(T=i(m,T);L<g.length;L++)D=v(T,m,L,g[L],f),D!==null&&(n&&D.alternate!==null&&T.delete(D.key===null?L:D.key),u=o(D,u,L),S===null?_=D:S.sibling=D,S=D);return n&&T.forEach(function(E){return e(m,E)}),J&&Ke(m,L),_}function b(m,u,g,f){var _=qt(g);if(typeof _!="function")throw Error(C(150));if(g=_.call(g),g==null)throw Error(C(151));for(var S=_=null,T=u,L=u=0,D=null,N=g.next();T!==null&&!N.done;L++,N=g.next()){T.index>L?(D=T,T=null):D=T.sibling;var E=d(m,T,N.value,f);if(E===null){T===null&&(T=D);break}n&&T&&E.alternate===null&&e(m,T),u=o(E,u,L),S===null?_=E:S.sibling=E,S=E,T=D}if(N.done)return t(m,T),J&&Ke(m,L),_;if(T===null){for(;!N.done;L++,N=g.next())N=p(m,N.value,f),N!==null&&(u=o(N,u,L),S===null?_=N:S.sibling=N,S=N);return J&&Ke(m,L),_}for(T=i(m,T);!N.done;L++,N=g.next())N=v(T,m,L,N.value,f),N!==null&&(n&&N.alternate!==null&&T.delete(N.key===null?L:N.key),u=o(N,u,L),S===null?_=N:S.sibling=N,S=N);return n&&T.forEach(function(R){return e(m,R)}),J&&Ke(m,L),_}function P(m,u,g,f){if(typeof g=="object"&&g!==null&&g.type===gt&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Fi:n:{for(var _=g.key,S=u;S!==null;){if(S.key===_){if(_=g.type,_===gt){if(S.tag===7){t(m,S.sibling),u=a(S,g.props.children),u.return=m,m=u;break n}}else if(S.elementType===_||typeof _=="object"&&_!==null&&_.$$typeof===_e&&ec(_)===S.type){t(m,S.sibling),u=a(S,g.props),u.ref=Ut(m,S,g),u.return=m,m=u;break n}t(m,S);break}else e(m,S);S=S.sibling}g.type===gt?(u=Ze(g.props.children,m.mode,f,g.key),u.return=m,m=u):(f=ya(g.type,g.key,g.props,null,m.mode,f),f.ref=Ut(m,u,g),f.return=m,m=f)}return s(m);case dt:n:{for(S=g.key;u!==null;){if(u.key===S)if(u.tag===4&&u.stateNode.containerInfo===g.containerInfo&&u.stateNode.implementation===g.implementation){t(m,u.sibling),u=a(u,g.children||[]),u.return=m,m=u;break n}else{t(m,u);break}else e(m,u);u=u.sibling}u=Yo(g,m.mode,f),u.return=m,m=u}return s(m);case _e:return S=g._init,P(m,u,S(g._payload),f)}if(Yt(g))return x(m,u,g,f);if(qt(g))return b(m,u,g,f);Zi(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,u!==null&&u.tag===6?(t(m,u.sibling),u=a(u,g),u.return=m,m=u):(t(m,u),u=Jo(g,m.mode,f),u.return=m,m=u),s(m)):t(m,u)}return P}var At=au(!0),ou=au(!1),La=Fe(null),Aa=null,kt=null,Ns=null;function js(){Ns=kt=Aa=null}function Ps(n){var e=La.current;Q(La),n._currentValue=e}function Lr(n,e,t){for(;n!==null;){var i=n.alternate;if((n.childLanes&e)!==e?(n.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),n===t)break;n=n.return}}function jt(n,e){Aa=n,Ns=kt=null,n=n.dependencies,n!==null&&n.firstContext!==null&&(n.lanes&e&&(Mn=!0),n.firstContext=null)}function Kn(n){var e=n._currentValue;if(Ns!==n)if(n={context:n,memoizedValue:e,next:null},kt===null){if(Aa===null)throw Error(C(308));kt=n,Aa.dependencies={lanes:0,firstContext:n}}else kt=kt.next=n;return e}var Qe=null;function Es(n){Qe===null?Qe=[n]:Qe.push(n)}function ru(n,e,t,i){var a=e.interleaved;return a===null?(t.next=t,Es(e)):(t.next=a.next,a.next=t),e.interleaved=t,ve(n,i)}function ve(n,e){n.lanes|=e;var t=n.alternate;for(t!==null&&(t.lanes|=e),t=n,n=n.return;n!==null;)n.childLanes|=e,t=n.alternate,t!==null&&(t.childLanes|=e),t=n,n=n.return;return t.tag===3?t.stateNode:null}var Ce=!1;function Ms(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function su(n,e){n=n.updateQueue,e.updateQueue===n&&(e.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function pe(n,e){return{eventTime:n,lane:e,tag:0,payload:null,callback:null,next:null}}function Ae(n,e,t){var i=n.updateQueue;if(i===null)return null;if(i=i.shared,F&2){var a=i.pending;return a===null?e.next=e:(e.next=a.next,a.next=e),i.pending=e,ve(n,t)}return a=i.interleaved,a===null?(e.next=e,Es(i)):(e.next=a.next,a.next=e),i.interleaved=e,ve(n,t)}function ua(n,e,t){if(e=e.updateQueue,e!==null&&(e=e.shared,(t&4194240)!==0)){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,fs(n,t)}}function tc(n,e){var t=n.updateQueue,i=n.alternate;if(i!==null&&(i=i.updateQueue,t===i)){var a=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var s={eventTime:t.eventTime,lane:t.lane,tag:t.tag,payload:t.payload,callback:t.callback,next:null};o===null?a=o=s:o=o.next=s,t=t.next}while(t!==null);o===null?a=o=e:o=o.next=e}else a=o=e;t={baseState:i.baseState,firstBaseUpdate:a,lastBaseUpdate:o,shared:i.shared,effects:i.effects},n.updateQueue=t;return}n=t.lastBaseUpdate,n===null?t.firstBaseUpdate=e:n.next=e,t.lastBaseUpdate=e}function Da(n,e,t,i){var a=n.updateQueue;Ce=!1;var o=a.firstBaseUpdate,s=a.lastBaseUpdate,c=a.shared.pending;if(c!==null){a.shared.pending=null;var l=c,h=l.next;l.next=null,s===null?o=h:s.next=h,s=l;var y=n.alternate;y!==null&&(y=y.updateQueue,c=y.lastBaseUpdate,c!==s&&(c===null?y.firstBaseUpdate=h:c.next=h,y.lastBaseUpdate=l))}if(o!==null){var p=a.baseState;s=0,y=h=l=null,c=o;do{var d=c.lane,v=c.eventTime;if((i&d)===d){y!==null&&(y=y.next={eventTime:v,lane:0,tag:c.tag,payload:c.payload,callback:c.callback,next:null});n:{var x=n,b=c;switch(d=e,v=t,b.tag){case 1:if(x=b.payload,typeof x=="function"){p=x.call(v,p,d);break n}p=x;break n;case 3:x.flags=x.flags&-65537|128;case 0:if(x=b.payload,d=typeof x=="function"?x.call(v,p,d):x,d==null)break n;p=nn({},p,d);break n;case 2:Ce=!0}}c.callback!==null&&c.lane!==0&&(n.flags|=64,d=a.effects,d===null?a.effects=[c]:d.push(c))}else v={eventTime:v,lane:d,tag:c.tag,payload:c.payload,callback:c.callback,next:null},y===null?(h=y=v,l=p):y=y.next=v,s|=d;if(c=c.next,c===null){if(c=a.shared.pending,c===null)break;d=c,c=d.next,d.next=null,a.lastBaseUpdate=d,a.shared.pending=null}}while(!0);if(y===null&&(l=p),a.baseState=l,a.firstBaseUpdate=h,a.lastBaseUpdate=y,e=a.shared.interleaved,e!==null){a=e;do s|=a.lane,a=a.next;while(a!==e)}else o===null&&(a.shared.lanes=0);ot|=s,n.lanes=s,n.memoizedState=p}}function ic(n,e,t){if(n=e.effects,e.effects=null,n!==null)for(e=0;e<n.length;e++){var i=n[e],a=i.callback;if(a!==null){if(i.callback=null,i=t,typeof a!="function")throw Error(C(191,a));a.call(i)}}}var Hi={},re=Fe(Hi),Ni=Fe(Hi),ji=Fe(Hi);function Xe(n){if(n===Hi)throw Error(C(174));return n}function Ls(n,e){switch($(ji,e),$(Ni,n),$(re,Hi),n=e.nodeType,n){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:dr(null,"");break;default:n=n===8?e.parentNode:e,e=n.namespaceURI||null,n=n.tagName,e=dr(e,n)}Q(re),$(re,e)}function Dt(){Q(re),Q(Ni),Q(ji)}function lu(n){Xe(ji.current);var e=Xe(re.current),t=dr(e,n.type);e!==t&&($(Ni,n),$(re,t))}function As(n){Ni.current===n&&(Q(re),Q(Ni))}var Y=Fe(0);function Ba(n){for(var e=n;e!==null;){if(e.tag===13){var t=e.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||t.data==="$?"||t.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Wo=[];function Ds(){for(var n=0;n<Wo.length;n++)Wo[n]._workInProgressVersionPrimary=null;Wo.length=0}var da=ke.ReactCurrentDispatcher,Ko=ke.ReactCurrentBatchConfig,at=0,Z=null,hn=null,gn=null,Ia=!1,li=!1,Pi=0,Rm=0;function bn(){throw Error(C(321))}function Bs(n,e){if(e===null)return!1;for(var t=0;t<e.length&&t<n.length;t++)if(!ee(n[t],e[t]))return!1;return!0}function Is(n,e,t,i,a,o){if(at=o,Z=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,da.current=n===null||n.memoizedState===null?Fm:qm,n=t(i,a),li){o=0;do{if(li=!1,Pi=0,25<=o)throw Error(C(301));o+=1,gn=hn=null,e.updateQueue=null,da.current=Gm,n=t(i,a)}while(li)}if(da.current=Oa,e=hn!==null&&hn.next!==null,at=0,gn=hn=Z=null,Ia=!1,e)throw Error(C(300));return n}function Os(){var n=Pi!==0;return Pi=0,n}function ie(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return gn===null?Z.memoizedState=gn=n:gn=gn.next=n,gn}function $n(){if(hn===null){var n=Z.alternate;n=n!==null?n.memoizedState:null}else n=hn.next;var e=gn===null?Z.memoizedState:gn.next;if(e!==null)gn=e,hn=n;else{if(n===null)throw Error(C(310));hn=n,n={memoizedState:hn.memoizedState,baseState:hn.baseState,baseQueue:hn.baseQueue,queue:hn.queue,next:null},gn===null?Z.memoizedState=gn=n:gn=gn.next=n}return gn}function Ei(n,e){return typeof e=="function"?e(n):e}function $o(n){var e=$n(),t=e.queue;if(t===null)throw Error(C(311));t.lastRenderedReducer=n;var i=hn,a=i.baseQueue,o=t.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}i.baseQueue=a=o,t.pending=null}if(a!==null){o=a.next,i=i.baseState;var c=s=null,l=null,h=o;do{var y=h.lane;if((at&y)===y)l!==null&&(l=l.next={lane:0,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null}),i=h.hasEagerState?h.eagerState:n(i,h.action);else{var p={lane:y,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null};l===null?(c=l=p,s=i):l=l.next=p,Z.lanes|=y,ot|=y}h=h.next}while(h!==null&&h!==o);l===null?s=i:l.next=c,ee(i,e.memoizedState)||(Mn=!0),e.memoizedState=i,e.baseState=s,e.baseQueue=l,t.lastRenderedState=i}if(n=t.interleaved,n!==null){a=n;do o=a.lane,Z.lanes|=o,ot|=o,a=a.next;while(a!==n)}else a===null&&(t.lanes=0);return[e.memoizedState,t.dispatch]}function Uo(n){var e=$n(),t=e.queue;if(t===null)throw Error(C(311));t.lastRenderedReducer=n;var i=t.dispatch,a=t.pending,o=e.memoizedState;if(a!==null){t.pending=null;var s=a=a.next;do o=n(o,s.action),s=s.next;while(s!==a);ee(o,e.memoizedState)||(Mn=!0),e.memoizedState=o,e.baseQueue===null&&(e.baseState=o),t.lastRenderedState=o}return[o,i]}function cu(){}function hu(n,e){var t=Z,i=$n(),a=e(),o=!ee(i.memoizedState,a);if(o&&(i.memoizedState=a,Mn=!0),i=i.queue,Rs(gu.bind(null,t,i,n),[n]),i.getSnapshot!==e||o||gn!==null&&gn.memoizedState.tag&1){if(t.flags|=2048,Mi(9,du.bind(null,t,i,a,e),void 0,null),mn===null)throw Error(C(349));at&30||uu(t,e,a)}return a}function uu(n,e,t){n.flags|=16384,n={getSnapshot:e,value:t},e=Z.updateQueue,e===null?(e={lastEffect:null,stores:null},Z.updateQueue=e,e.stores=[n]):(t=e.stores,t===null?e.stores=[n]:t.push(n))}function du(n,e,t,i){e.value=t,e.getSnapshot=i,mu(e)&&pu(n)}function gu(n,e,t){return t(function(){mu(e)&&pu(n)})}function mu(n){var e=n.getSnapshot;n=n.value;try{var t=e();return!ee(n,t)}catch{return!0}}function pu(n){var e=ve(n,1);e!==null&&ne(e,n,1,-1)}function ac(n){var e=ie();return typeof n=="function"&&(n=n()),e.memoizedState=e.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ei,lastRenderedState:n},e.queue=n,n=n.dispatch=zm.bind(null,Z,n),[e.memoizedState,n]}function Mi(n,e,t,i){return n={tag:n,create:e,destroy:t,deps:i,next:null},e=Z.updateQueue,e===null?(e={lastEffect:null,stores:null},Z.updateQueue=e,e.lastEffect=n.next=n):(t=e.lastEffect,t===null?e.lastEffect=n.next=n:(i=t.next,t.next=n,n.next=i,e.lastEffect=n)),n}function fu(){return $n().memoizedState}function ga(n,e,t,i){var a=ie();Z.flags|=n,a.memoizedState=Mi(1|e,t,void 0,i===void 0?null:i)}function ro(n,e,t,i){var a=$n();i=i===void 0?null:i;var o=void 0;if(hn!==null){var s=hn.memoizedState;if(o=s.destroy,i!==null&&Bs(i,s.deps)){a.memoizedState=Mi(e,t,o,i);return}}Z.flags|=n,a.memoizedState=Mi(1|e,t,o,i)}function oc(n,e){return ga(8390656,8,n,e)}function Rs(n,e){return ro(2048,8,n,e)}function yu(n,e){return ro(4,2,n,e)}function vu(n,e){return ro(4,4,n,e)}function bu(n,e){if(typeof e=="function")return n=n(),e(n),function(){e(null)};if(e!=null)return n=n(),e.current=n,function(){e.current=null}}function xu(n,e,t){return t=t!=null?t.concat([n]):null,ro(4,4,bu.bind(null,e,n),t)}function Hs(){}function ku(n,e){var t=$n();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Bs(e,i[1])?i[0]:(t.memoizedState=[n,e],n)}function wu(n,e){var t=$n();e=e===void 0?null:e;var i=t.memoizedState;return i!==null&&e!==null&&Bs(e,i[1])?i[0]:(n=n(),t.memoizedState=[n,e],n)}function _u(n,e,t){return at&21?(ee(t,e)||(t=jh(),Z.lanes|=t,ot|=t,n.baseState=!0),e):(n.baseState&&(n.baseState=!1,Mn=!0),n.memoizedState=t)}function Hm(n,e){var t=W;W=t!==0&&4>t?t:4,n(!0);var i=Ko.transition;Ko.transition={};try{n(!1),e()}finally{W=t,Ko.transition=i}}function Cu(){return $n().memoizedState}function Vm(n,e,t){var i=Be(n);if(t={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null},Tu(n))Su(e,t);else if(t=ru(n,e,t,i),t!==null){var a=Tn();ne(t,n,i,a),Nu(t,e,i)}}function zm(n,e,t){var i=Be(n),a={lane:i,action:t,hasEagerState:!1,eagerState:null,next:null};if(Tu(n))Su(e,a);else{var o=n.alternate;if(n.lanes===0&&(o===null||o.lanes===0)&&(o=e.lastRenderedReducer,o!==null))try{var s=e.lastRenderedState,c=o(s,t);if(a.hasEagerState=!0,a.eagerState=c,ee(c,s)){var l=e.interleaved;l===null?(a.next=a,Es(e)):(a.next=l.next,l.next=a),e.interleaved=a;return}}catch{}finally{}t=ru(n,e,a,i),t!==null&&(a=Tn(),ne(t,n,i,a),Nu(t,e,i))}}function Tu(n){var e=n.alternate;return n===Z||e!==null&&e===Z}function Su(n,e){li=Ia=!0;var t=n.pending;t===null?e.next=e:(e.next=t.next,t.next=e),n.pending=e}function Nu(n,e,t){if(t&4194240){var i=e.lanes;i&=n.pendingLanes,t|=i,e.lanes=t,fs(n,t)}}var Oa={readContext:Kn,useCallback:bn,useContext:bn,useEffect:bn,useImperativeHandle:bn,useInsertionEffect:bn,useLayoutEffect:bn,useMemo:bn,useReducer:bn,useRef:bn,useState:bn,useDebugValue:bn,useDeferredValue:bn,useTransition:bn,useMutableSource:bn,useSyncExternalStore:bn,useId:bn,unstable_isNewReconciler:!1},Fm={readContext:Kn,useCallback:function(n,e){return ie().memoizedState=[n,e===void 0?null:e],n},useContext:Kn,useEffect:oc,useImperativeHandle:function(n,e,t){return t=t!=null?t.concat([n]):null,ga(4194308,4,bu.bind(null,e,n),t)},useLayoutEffect:function(n,e){return ga(4194308,4,n,e)},useInsertionEffect:function(n,e){return ga(4,2,n,e)},useMemo:function(n,e){var t=ie();return e=e===void 0?null:e,n=n(),t.memoizedState=[n,e],n},useReducer:function(n,e,t){var i=ie();return e=t!==void 0?t(e):e,i.memoizedState=i.baseState=e,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:e},i.queue=n,n=n.dispatch=Vm.bind(null,Z,n),[i.memoizedState,n]},useRef:function(n){var e=ie();return n={current:n},e.memoizedState=n},useState:ac,useDebugValue:Hs,useDeferredValue:function(n){return ie().memoizedState=n},useTransition:function(){var n=ac(!1),e=n[0];return n=Hm.bind(null,n[1]),ie().memoizedState=n,[e,n]},useMutableSource:function(){},useSyncExternalStore:function(n,e,t){var i=Z,a=ie();if(J){if(t===void 0)throw Error(C(407));t=t()}else{if(t=e(),mn===null)throw Error(C(349));at&30||uu(i,e,t)}a.memoizedState=t;var o={value:t,getSnapshot:e};return a.queue=o,oc(gu.bind(null,i,o,n),[n]),i.flags|=2048,Mi(9,du.bind(null,i,o,t,e),void 0,null),t},useId:function(){var n=ie(),e=mn.identifierPrefix;if(J){var t=ge,i=de;t=(i&~(1<<32-Zn(i)-1)).toString(32)+t,e=":"+e+"R"+t,t=Pi++,0<t&&(e+="H"+t.toString(32)),e+=":"}else t=Rm++,e=":"+e+"r"+t.toString(32)+":";return n.memoizedState=e},unstable_isNewReconciler:!1},qm={readContext:Kn,useCallback:ku,useContext:Kn,useEffect:Rs,useImperativeHandle:xu,useInsertionEffect:yu,useLayoutEffect:vu,useMemo:wu,useReducer:$o,useRef:fu,useState:function(){return $o(Ei)},useDebugValue:Hs,useDeferredValue:function(n){var e=$n();return _u(e,hn.memoizedState,n)},useTransition:function(){var n=$o(Ei)[0],e=$n().memoizedState;return[n,e]},useMutableSource:cu,useSyncExternalStore:hu,useId:Cu,unstable_isNewReconciler:!1},Gm={readContext:Kn,useCallback:ku,useContext:Kn,useEffect:Rs,useImperativeHandle:xu,useInsertionEffect:yu,useLayoutEffect:vu,useMemo:wu,useReducer:Uo,useRef:fu,useState:function(){return Uo(Ei)},useDebugValue:Hs,useDeferredValue:function(n){var e=$n();return hn===null?e.memoizedState=n:_u(e,hn.memoizedState,n)},useTransition:function(){var n=Uo(Ei)[0],e=$n().memoizedState;return[n,e]},useMutableSource:cu,useSyncExternalStore:hu,useId:Cu,unstable_isNewReconciler:!1};function Xn(n,e){if(n&&n.defaultProps){e=nn({},e),n=n.defaultProps;for(var t in n)e[t]===void 0&&(e[t]=n[t]);return e}return e}function Ar(n,e,t,i){e=n.memoizedState,t=t(i,e),t=t==null?e:nn({},e,t),n.memoizedState=t,n.lanes===0&&(n.updateQueue.baseState=t)}var so={isMounted:function(n){return(n=n._reactInternals)?ct(n)===n:!1},enqueueSetState:function(n,e,t){n=n._reactInternals;var i=Tn(),a=Be(n),o=pe(i,a);o.payload=e,t!=null&&(o.callback=t),e=Ae(n,o,a),e!==null&&(ne(e,n,a,i),ua(e,n,a))},enqueueReplaceState:function(n,e,t){n=n._reactInternals;var i=Tn(),a=Be(n),o=pe(i,a);o.tag=1,o.payload=e,t!=null&&(o.callback=t),e=Ae(n,o,a),e!==null&&(ne(e,n,a,i),ua(e,n,a))},enqueueForceUpdate:function(n,e){n=n._reactInternals;var t=Tn(),i=Be(n),a=pe(t,i);a.tag=2,e!=null&&(a.callback=e),e=Ae(n,a,i),e!==null&&(ne(e,n,i,t),ua(e,n,i))}};function rc(n,e,t,i,a,o,s){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(i,o,s):e.prototype&&e.prototype.isPureReactComponent?!_i(t,i)||!_i(a,o):!0}function ju(n,e,t){var i=!1,a=He,o=e.contextType;return typeof o=="object"&&o!==null?o=Kn(o):(a=An(e)?tt:wn.current,i=e.contextTypes,o=(i=i!=null)?Mt(n,a):He),e=new e(t,o),n.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=so,n.stateNode=e,e._reactInternals=n,i&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=a,n.__reactInternalMemoizedMaskedChildContext=o),e}function sc(n,e,t,i){n=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(t,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(t,i),e.state!==n&&so.enqueueReplaceState(e,e.state,null)}function Dr(n,e,t,i){var a=n.stateNode;a.props=t,a.state=n.memoizedState,a.refs={},Ms(n);var o=e.contextType;typeof o=="object"&&o!==null?a.context=Kn(o):(o=An(e)?tt:wn.current,a.context=Mt(n,o)),a.state=n.memoizedState,o=e.getDerivedStateFromProps,typeof o=="function"&&(Ar(n,e,o,t),a.state=n.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof a.getSnapshotBeforeUpdate=="function"||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(e=a.state,typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount(),e!==a.state&&so.enqueueReplaceState(a,a.state,null),Da(n,t,a,i),a.state=n.memoizedState),typeof a.componentDidMount=="function"&&(n.flags|=4194308)}function Bt(n,e){try{var t="",i=e;do t+=vg(i),i=i.return;while(i);var a=t}catch(o){a=`
Error generating stack: `+o.message+`
`+o.stack}return{value:n,source:e,stack:a,digest:null}}function Qo(n,e,t){return{value:n,source:null,stack:t??null,digest:e??null}}function Br(n,e){try{console.error(e.value)}catch(t){setTimeout(function(){throw t})}}var Wm=typeof WeakMap=="function"?WeakMap:Map;function Pu(n,e,t){t=pe(-1,t),t.tag=3,t.payload={element:null};var i=e.value;return t.callback=function(){Ha||(Ha=!0,Wr=i),Br(n,e)},t}function Eu(n,e,t){t=pe(-1,t),t.tag=3;var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var a=e.value;t.payload=function(){return i(a)},t.callback=function(){Br(n,e)}}var o=n.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(t.callback=function(){Br(n,e),typeof i!="function"&&(De===null?De=new Set([this]):De.add(this));var s=e.stack;this.componentDidCatch(e.value,{componentStack:s!==null?s:""})}),t}function lc(n,e,t){var i=n.pingCache;if(i===null){i=n.pingCache=new Wm;var a=new Set;i.set(e,a)}else a=i.get(e),a===void 0&&(a=new Set,i.set(e,a));a.has(t)||(a.add(t),n=op.bind(null,n,e,t),e.then(n,n))}function cc(n){do{var e;if((e=n.tag===13)&&(e=n.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return n;n=n.return}while(n!==null);return null}function hc(n,e,t,i,a){return n.mode&1?(n.flags|=65536,n.lanes=a,n):(n===e?n.flags|=65536:(n.flags|=128,t.flags|=131072,t.flags&=-52805,t.tag===1&&(t.alternate===null?t.tag=17:(e=pe(-1,1),e.tag=2,Ae(t,e,1))),t.lanes|=1),n)}var Km=ke.ReactCurrentOwner,Mn=!1;function Cn(n,e,t,i){e.child=n===null?ou(e,null,t,i):At(e,n.child,t,i)}function uc(n,e,t,i,a){t=t.render;var o=e.ref;return jt(e,a),i=Is(n,e,t,i,o,a),t=Os(),n!==null&&!Mn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~a,be(n,e,a)):(J&&t&&Cs(e),e.flags|=1,Cn(n,e,i,a),e.child)}function dc(n,e,t,i,a){if(n===null){var o=t.type;return typeof o=="function"&&!$s(o)&&o.defaultProps===void 0&&t.compare===null&&t.defaultProps===void 0?(e.tag=15,e.type=o,Mu(n,e,o,i,a)):(n=ya(t.type,null,i,e,e.mode,a),n.ref=e.ref,n.return=e,e.child=n)}if(o=n.child,!(n.lanes&a)){var s=o.memoizedProps;if(t=t.compare,t=t!==null?t:_i,t(s,i)&&n.ref===e.ref)return be(n,e,a)}return e.flags|=1,n=Ie(o,i),n.ref=e.ref,n.return=e,e.child=n}function Mu(n,e,t,i,a){if(n!==null){var o=n.memoizedProps;if(_i(o,i)&&n.ref===e.ref)if(Mn=!1,e.pendingProps=i=o,(n.lanes&a)!==0)n.flags&131072&&(Mn=!0);else return e.lanes=n.lanes,be(n,e,a)}return Ir(n,e,t,i,a)}function Lu(n,e,t){var i=e.pendingProps,a=i.children,o=n!==null?n.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},$(_t,Bn),Bn|=t;else{if(!(t&1073741824))return n=o!==null?o.baseLanes|t:t,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:n,cachePool:null,transitions:null},e.updateQueue=null,$(_t,Bn),Bn|=n,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=o!==null?o.baseLanes:t,$(_t,Bn),Bn|=i}else o!==null?(i=o.baseLanes|t,e.memoizedState=null):i=t,$(_t,Bn),Bn|=i;return Cn(n,e,a,t),e.child}function Au(n,e){var t=e.ref;(n===null&&t!==null||n!==null&&n.ref!==t)&&(e.flags|=512,e.flags|=2097152)}function Ir(n,e,t,i,a){var o=An(t)?tt:wn.current;return o=Mt(e,o),jt(e,a),t=Is(n,e,t,i,o,a),i=Os(),n!==null&&!Mn?(e.updateQueue=n.updateQueue,e.flags&=-2053,n.lanes&=~a,be(n,e,a)):(J&&i&&Cs(e),e.flags|=1,Cn(n,e,t,a),e.child)}function gc(n,e,t,i,a){if(An(t)){var o=!0;Pa(e)}else o=!1;if(jt(e,a),e.stateNode===null)ma(n,e),ju(e,t,i),Dr(e,t,i,a),i=!0;else if(n===null){var s=e.stateNode,c=e.memoizedProps;s.props=c;var l=s.context,h=t.contextType;typeof h=="object"&&h!==null?h=Kn(h):(h=An(t)?tt:wn.current,h=Mt(e,h));var y=t.getDerivedStateFromProps,p=typeof y=="function"||typeof s.getSnapshotBeforeUpdate=="function";p||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==i||l!==h)&&sc(e,s,i,h),Ce=!1;var d=e.memoizedState;s.state=d,Da(e,i,s,a),l=e.memoizedState,c!==i||d!==l||Ln.current||Ce?(typeof y=="function"&&(Ar(e,t,y,i),l=e.memoizedState),(c=Ce||rc(e,t,c,i,d,l,h))?(p||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(e.flags|=4194308)):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),s.props=i,s.state=l,s.context=h,i=c):(typeof s.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{s=e.stateNode,su(n,e),c=e.memoizedProps,h=e.type===e.elementType?c:Xn(e.type,c),s.props=h,p=e.pendingProps,d=s.context,l=t.contextType,typeof l=="object"&&l!==null?l=Kn(l):(l=An(t)?tt:wn.current,l=Mt(e,l));var v=t.getDerivedStateFromProps;(y=typeof v=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(c!==p||d!==l)&&sc(e,s,i,l),Ce=!1,d=e.memoizedState,s.state=d,Da(e,i,s,a);var x=e.memoizedState;c!==p||d!==x||Ln.current||Ce?(typeof v=="function"&&(Ar(e,t,v,i),x=e.memoizedState),(h=Ce||rc(e,t,h,i,d,x,l)||!1)?(y||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(i,x,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(i,x,l)),typeof s.componentDidUpdate=="function"&&(e.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof s.componentDidUpdate!="function"||c===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=x),s.props=i,s.state=x,s.context=l,i=h):(typeof s.componentDidUpdate!="function"||c===n.memoizedProps&&d===n.memoizedState||(e.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||c===n.memoizedProps&&d===n.memoizedState||(e.flags|=1024),i=!1)}return Or(n,e,t,i,o,a)}function Or(n,e,t,i,a,o){Au(n,e);var s=(e.flags&128)!==0;if(!i&&!s)return a&&Yl(e,t,!1),be(n,e,o);i=e.stateNode,Km.current=e;var c=s&&typeof t.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,n!==null&&s?(e.child=At(e,n.child,null,o),e.child=At(e,null,c,o)):Cn(n,e,c,o),e.memoizedState=i.state,a&&Yl(e,t,!0),e.child}function Du(n){var e=n.stateNode;e.pendingContext?Jl(n,e.pendingContext,e.pendingContext!==e.context):e.context&&Jl(n,e.context,!1),Ls(n,e.containerInfo)}function mc(n,e,t,i,a){return Lt(),Ss(a),e.flags|=256,Cn(n,e,t,i),e.child}var Rr={dehydrated:null,treeContext:null,retryLane:0};function Hr(n){return{baseLanes:n,cachePool:null,transitions:null}}function Bu(n,e,t){var i=e.pendingProps,a=Y.current,o=!1,s=(e.flags&128)!==0,c;if((c=s)||(c=n!==null&&n.memoizedState===null?!1:(a&2)!==0),c?(o=!0,e.flags&=-129):(n===null||n.memoizedState!==null)&&(a|=1),$(Y,a&1),n===null)return Mr(e),n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?(e.mode&1?n.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(s=i.children,n=i.fallback,o?(i=e.mode,o=e.child,s={mode:"hidden",children:s},!(i&1)&&o!==null?(o.childLanes=0,o.pendingProps=s):o=ho(s,i,0,null),n=Ze(n,i,t,null),o.return=e,n.return=e,o.sibling=n,e.child=o,e.child.memoizedState=Hr(t),e.memoizedState=Rr,n):Vs(e,s));if(a=n.memoizedState,a!==null&&(c=a.dehydrated,c!==null))return $m(n,e,s,i,c,a,t);if(o){o=i.fallback,s=e.mode,a=n.child,c=a.sibling;var l={mode:"hidden",children:i.children};return!(s&1)&&e.child!==a?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Ie(a,l),i.subtreeFlags=a.subtreeFlags&14680064),c!==null?o=Ie(c,o):(o=Ze(o,s,t,null),o.flags|=2),o.return=e,i.return=e,i.sibling=o,e.child=i,i=o,o=e.child,s=n.child.memoizedState,s=s===null?Hr(t):{baseLanes:s.baseLanes|t,cachePool:null,transitions:s.transitions},o.memoizedState=s,o.childLanes=n.childLanes&~t,e.memoizedState=Rr,i}return o=n.child,n=o.sibling,i=Ie(o,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=t),i.return=e,i.sibling=null,n!==null&&(t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)),e.child=i,e.memoizedState=null,i}function Vs(n,e){return e=ho({mode:"visible",children:e},n.mode,0,null),e.return=n,n.child=e}function na(n,e,t,i){return i!==null&&Ss(i),At(e,n.child,null,t),n=Vs(e,e.pendingProps.children),n.flags|=2,e.memoizedState=null,n}function $m(n,e,t,i,a,o,s){if(t)return e.flags&256?(e.flags&=-257,i=Qo(Error(C(422))),na(n,e,s,i)):e.memoizedState!==null?(e.child=n.child,e.flags|=128,null):(o=i.fallback,a=e.mode,i=ho({mode:"visible",children:i.children},a,0,null),o=Ze(o,a,s,null),o.flags|=2,i.return=e,o.return=e,i.sibling=o,e.child=i,e.mode&1&&At(e,n.child,null,s),e.child.memoizedState=Hr(s),e.memoizedState=Rr,o);if(!(e.mode&1))return na(n,e,s,null);if(a.data==="$!"){if(i=a.nextSibling&&a.nextSibling.dataset,i)var c=i.dgst;return i=c,o=Error(C(419)),i=Qo(o,i,void 0),na(n,e,s,i)}if(c=(s&n.childLanes)!==0,Mn||c){if(i=mn,i!==null){switch(s&-s){case 4:a=2;break;case 16:a=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:a=32;break;case 536870912:a=268435456;break;default:a=0}a=a&(i.suspendedLanes|s)?0:a,a!==0&&a!==o.retryLane&&(o.retryLane=a,ve(n,a),ne(i,n,a,-1))}return Ks(),i=Qo(Error(C(421))),na(n,e,s,i)}return a.data==="$?"?(e.flags|=128,e.child=n.child,e=rp.bind(null,n),a._reactRetry=e,null):(n=o.treeContext,In=Le(a.nextSibling),On=e,J=!0,Yn=null,n!==null&&(Fn[qn++]=de,Fn[qn++]=ge,Fn[qn++]=it,de=n.id,ge=n.overflow,it=e),e=Vs(e,i.children),e.flags|=4096,e)}function pc(n,e,t){n.lanes|=e;var i=n.alternate;i!==null&&(i.lanes|=e),Lr(n.return,e,t)}function Xo(n,e,t,i,a){var o=n.memoizedState;o===null?n.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:t,tailMode:a}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=i,o.tail=t,o.tailMode=a)}function Iu(n,e,t){var i=e.pendingProps,a=i.revealOrder,o=i.tail;if(Cn(n,e,i.children,t),i=Y.current,i&2)i=i&1|2,e.flags|=128;else{if(n!==null&&n.flags&128)n:for(n=e.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&pc(n,t,e);else if(n.tag===19)pc(n,t,e);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break n;for(;n.sibling===null;){if(n.return===null||n.return===e)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}i&=1}if($(Y,i),!(e.mode&1))e.memoizedState=null;else switch(a){case"forwards":for(t=e.child,a=null;t!==null;)n=t.alternate,n!==null&&Ba(n)===null&&(a=t),t=t.sibling;t=a,t===null?(a=e.child,e.child=null):(a=t.sibling,t.sibling=null),Xo(e,!1,a,t,o);break;case"backwards":for(t=null,a=e.child,e.child=null;a!==null;){if(n=a.alternate,n!==null&&Ba(n)===null){e.child=a;break}n=a.sibling,a.sibling=t,t=a,a=n}Xo(e,!0,t,null,o);break;case"together":Xo(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ma(n,e){!(e.mode&1)&&n!==null&&(n.alternate=null,e.alternate=null,e.flags|=2)}function be(n,e,t){if(n!==null&&(e.dependencies=n.dependencies),ot|=e.lanes,!(t&e.childLanes))return null;if(n!==null&&e.child!==n.child)throw Error(C(153));if(e.child!==null){for(n=e.child,t=Ie(n,n.pendingProps),e.child=t,t.return=e;n.sibling!==null;)n=n.sibling,t=t.sibling=Ie(n,n.pendingProps),t.return=e;t.sibling=null}return e.child}function Um(n,e,t){switch(e.tag){case 3:Du(e),Lt();break;case 5:lu(e);break;case 1:An(e.type)&&Pa(e);break;case 4:Ls(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,a=e.memoizedProps.value;$(La,i._currentValue),i._currentValue=a;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?($(Y,Y.current&1),e.flags|=128,null):t&e.child.childLanes?Bu(n,e,t):($(Y,Y.current&1),n=be(n,e,t),n!==null?n.sibling:null);$(Y,Y.current&1);break;case 19:if(i=(t&e.childLanes)!==0,n.flags&128){if(i)return Iu(n,e,t);e.flags|=128}if(a=e.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),$(Y,Y.current),i)break;return null;case 22:case 23:return e.lanes=0,Lu(n,e,t)}return be(n,e,t)}var Ou,Vr,Ru,Hu;Ou=function(n,e){for(var t=e.child;t!==null;){if(t.tag===5||t.tag===6)n.appendChild(t.stateNode);else if(t.tag!==4&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return;t=t.return}t.sibling.return=t.return,t=t.sibling}};Vr=function(){};Ru=function(n,e,t,i){var a=n.memoizedProps;if(a!==i){n=e.stateNode,Xe(re.current);var o=null;switch(t){case"input":a=lr(n,a),i=lr(n,i),o=[];break;case"select":a=nn({},a,{value:void 0}),i=nn({},i,{value:void 0}),o=[];break;case"textarea":a=ur(n,a),i=ur(n,i),o=[];break;default:typeof a.onClick!="function"&&typeof i.onClick=="function"&&(n.onclick=Na)}gr(t,i);var s;t=null;for(h in a)if(!i.hasOwnProperty(h)&&a.hasOwnProperty(h)&&a[h]!=null)if(h==="style"){var c=a[h];for(s in c)c.hasOwnProperty(s)&&(t||(t={}),t[s]="")}else h!=="dangerouslySetInnerHTML"&&h!=="children"&&h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(fi.hasOwnProperty(h)?o||(o=[]):(o=o||[]).push(h,null));for(h in i){var l=i[h];if(c=a!=null?a[h]:void 0,i.hasOwnProperty(h)&&l!==c&&(l!=null||c!=null))if(h==="style")if(c){for(s in c)!c.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(t||(t={}),t[s]="");for(s in l)l.hasOwnProperty(s)&&c[s]!==l[s]&&(t||(t={}),t[s]=l[s])}else t||(o||(o=[]),o.push(h,t)),t=l;else h==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,c=c?c.__html:void 0,l!=null&&c!==l&&(o=o||[]).push(h,l)):h==="children"?typeof l!="string"&&typeof l!="number"||(o=o||[]).push(h,""+l):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&(fi.hasOwnProperty(h)?(l!=null&&h==="onScroll"&&U("scroll",n),o||c===l||(o=[])):(o=o||[]).push(h,l))}t&&(o=o||[]).push("style",t);var h=o;(e.updateQueue=h)&&(e.flags|=4)}};Hu=function(n,e,t,i){t!==i&&(e.flags|=4)};function Qt(n,e){if(!J)switch(n.tailMode){case"hidden":e=n.tail;for(var t=null;e!==null;)e.alternate!==null&&(t=e),e=e.sibling;t===null?n.tail=null:t.sibling=null;break;case"collapsed":t=n.tail;for(var i=null;t!==null;)t.alternate!==null&&(i=t),t=t.sibling;i===null?e||n.tail===null?n.tail=null:n.tail.sibling=null:i.sibling=null}}function xn(n){var e=n.alternate!==null&&n.alternate.child===n.child,t=0,i=0;if(e)for(var a=n.child;a!==null;)t|=a.lanes|a.childLanes,i|=a.subtreeFlags&14680064,i|=a.flags&14680064,a.return=n,a=a.sibling;else for(a=n.child;a!==null;)t|=a.lanes|a.childLanes,i|=a.subtreeFlags,i|=a.flags,a.return=n,a=a.sibling;return n.subtreeFlags|=i,n.childLanes=t,e}function Qm(n,e,t){var i=e.pendingProps;switch(Ts(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return xn(e),null;case 1:return An(e.type)&&ja(),xn(e),null;case 3:return i=e.stateNode,Dt(),Q(Ln),Q(wn),Ds(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(n===null||n.child===null)&&(Yi(e)?e.flags|=4:n===null||n.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Yn!==null&&(Ur(Yn),Yn=null))),Vr(n,e),xn(e),null;case 5:As(e);var a=Xe(ji.current);if(t=e.type,n!==null&&e.stateNode!=null)Ru(n,e,t,i,a),n.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(C(166));return xn(e),null}if(n=Xe(re.current),Yi(e)){i=e.stateNode,t=e.type;var o=e.memoizedProps;switch(i[ae]=e,i[Si]=o,n=(e.mode&1)!==0,t){case"dialog":U("cancel",i),U("close",i);break;case"iframe":case"object":case"embed":U("load",i);break;case"video":case"audio":for(a=0;a<ni.length;a++)U(ni[a],i);break;case"source":U("error",i);break;case"img":case"image":case"link":U("error",i),U("load",i);break;case"details":U("toggle",i);break;case"input":Cl(i,o),U("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!o.multiple},U("invalid",i);break;case"textarea":Sl(i,o),U("invalid",i)}gr(t,o),a=null;for(var s in o)if(o.hasOwnProperty(s)){var c=o[s];s==="children"?typeof c=="string"?i.textContent!==c&&(o.suppressHydrationWarning!==!0&&Ji(i.textContent,c,n),a=["children",c]):typeof c=="number"&&i.textContent!==""+c&&(o.suppressHydrationWarning!==!0&&Ji(i.textContent,c,n),a=["children",""+c]):fi.hasOwnProperty(s)&&c!=null&&s==="onScroll"&&U("scroll",i)}switch(t){case"input":qi(i),Tl(i,o,!0);break;case"textarea":qi(i),Nl(i);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(i.onclick=Na)}i=a,e.updateQueue=i,i!==null&&(e.flags|=4)}else{s=a.nodeType===9?a:a.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=gh(t)),n==="http://www.w3.org/1999/xhtml"?t==="script"?(n=s.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof i.is=="string"?n=s.createElement(t,{is:i.is}):(n=s.createElement(t),t==="select"&&(s=n,i.multiple?s.multiple=!0:i.size&&(s.size=i.size))):n=s.createElementNS(n,t),n[ae]=e,n[Si]=i,Ou(n,e,!1,!1),e.stateNode=n;n:{switch(s=mr(t,i),t){case"dialog":U("cancel",n),U("close",n),a=i;break;case"iframe":case"object":case"embed":U("load",n),a=i;break;case"video":case"audio":for(a=0;a<ni.length;a++)U(ni[a],n);a=i;break;case"source":U("error",n),a=i;break;case"img":case"image":case"link":U("error",n),U("load",n),a=i;break;case"details":U("toggle",n),a=i;break;case"input":Cl(n,i),a=lr(n,i),U("invalid",n);break;case"option":a=i;break;case"select":n._wrapperState={wasMultiple:!!i.multiple},a=nn({},i,{value:void 0}),U("invalid",n);break;case"textarea":Sl(n,i),a=ur(n,i),U("invalid",n);break;default:a=i}gr(t,a),c=a;for(o in c)if(c.hasOwnProperty(o)){var l=c[o];o==="style"?fh(n,l):o==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&mh(n,l)):o==="children"?typeof l=="string"?(t!=="textarea"||l!=="")&&yi(n,l):typeof l=="number"&&yi(n,""+l):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(fi.hasOwnProperty(o)?l!=null&&o==="onScroll"&&U("scroll",n):l!=null&&hs(n,o,l,s))}switch(t){case"input":qi(n),Tl(n,i,!1);break;case"textarea":qi(n),Nl(n);break;case"option":i.value!=null&&n.setAttribute("value",""+Re(i.value));break;case"select":n.multiple=!!i.multiple,o=i.value,o!=null?Ct(n,!!i.multiple,o,!1):i.defaultValue!=null&&Ct(n,!!i.multiple,i.defaultValue,!0);break;default:typeof a.onClick=="function"&&(n.onclick=Na)}switch(t){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break n;case"img":i=!0;break n;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return xn(e),null;case 6:if(n&&e.stateNode!=null)Hu(n,e,n.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(C(166));if(t=Xe(ji.current),Xe(re.current),Yi(e)){if(i=e.stateNode,t=e.memoizedProps,i[ae]=e,(o=i.nodeValue!==t)&&(n=On,n!==null))switch(n.tag){case 3:Ji(i.nodeValue,t,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Ji(i.nodeValue,t,(n.mode&1)!==0)}o&&(e.flags|=4)}else i=(t.nodeType===9?t:t.ownerDocument).createTextNode(i),i[ae]=e,e.stateNode=i}return xn(e),null;case 13:if(Q(Y),i=e.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(J&&In!==null&&e.mode&1&&!(e.flags&128))iu(),Lt(),e.flags|=98560,o=!1;else if(o=Yi(e),i!==null&&i.dehydrated!==null){if(n===null){if(!o)throw Error(C(318));if(o=e.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(C(317));o[ae]=e}else Lt(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;xn(e),o=!1}else Yn!==null&&(Ur(Yn),Yn=null),o=!0;if(!o)return e.flags&65536?e:null}return e.flags&128?(e.lanes=t,e):(i=i!==null,i!==(n!==null&&n.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(n===null||Y.current&1?un===0&&(un=3):Ks())),e.updateQueue!==null&&(e.flags|=4),xn(e),null);case 4:return Dt(),Vr(n,e),n===null&&Ci(e.stateNode.containerInfo),xn(e),null;case 10:return Ps(e.type._context),xn(e),null;case 17:return An(e.type)&&ja(),xn(e),null;case 19:if(Q(Y),o=e.memoizedState,o===null)return xn(e),null;if(i=(e.flags&128)!==0,s=o.rendering,s===null)if(i)Qt(o,!1);else{if(un!==0||n!==null&&n.flags&128)for(n=e.child;n!==null;){if(s=Ba(n),s!==null){for(e.flags|=128,Qt(o,!1),i=s.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=t,t=e.child;t!==null;)o=t,n=i,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=n,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,n=s.dependencies,o.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t=t.sibling;return $(Y,Y.current&1|2),e.child}n=n.sibling}o.tail!==null&&rn()>It&&(e.flags|=128,i=!0,Qt(o,!1),e.lanes=4194304)}else{if(!i)if(n=Ba(s),n!==null){if(e.flags|=128,i=!0,t=n.updateQueue,t!==null&&(e.updateQueue=t,e.flags|=4),Qt(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!J)return xn(e),null}else 2*rn()-o.renderingStartTime>It&&t!==1073741824&&(e.flags|=128,i=!0,Qt(o,!1),e.lanes=4194304);o.isBackwards?(s.sibling=e.child,e.child=s):(t=o.last,t!==null?t.sibling=s:e.child=s,o.last=s)}return o.tail!==null?(e=o.tail,o.rendering=e,o.tail=e.sibling,o.renderingStartTime=rn(),e.sibling=null,t=Y.current,$(Y,i?t&1|2:t&1),e):(xn(e),null);case 22:case 23:return Ws(),i=e.memoizedState!==null,n!==null&&n.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Bn&1073741824&&(xn(e),e.subtreeFlags&6&&(e.flags|=8192)):xn(e),null;case 24:return null;case 25:return null}throw Error(C(156,e.tag))}function Xm(n,e){switch(Ts(e),e.tag){case 1:return An(e.type)&&ja(),n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 3:return Dt(),Q(Ln),Q(wn),Ds(),n=e.flags,n&65536&&!(n&128)?(e.flags=n&-65537|128,e):null;case 5:return As(e),null;case 13:if(Q(Y),n=e.memoizedState,n!==null&&n.dehydrated!==null){if(e.alternate===null)throw Error(C(340));Lt()}return n=e.flags,n&65536?(e.flags=n&-65537|128,e):null;case 19:return Q(Y),null;case 4:return Dt(),null;case 10:return Ps(e.type._context),null;case 22:case 23:return Ws(),null;case 24:return null;default:return null}}var ea=!1,kn=!1,Jm=typeof WeakSet=="function"?WeakSet:Set,M=null;function wt(n,e){var t=n.ref;if(t!==null)if(typeof t=="function")try{t(null)}catch(i){en(n,e,i)}else t.current=null}function zr(n,e,t){try{t()}catch(i){en(n,e,i)}}var fc=!1;function Ym(n,e){if(Cr=Ca,n=Gh(),_s(n)){if("selectionStart"in n)var t={start:n.selectionStart,end:n.selectionEnd};else n:{t=(t=n.ownerDocument)&&t.defaultView||window;var i=t.getSelection&&t.getSelection();if(i&&i.rangeCount!==0){t=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{t.nodeType,o.nodeType}catch{t=null;break n}var s=0,c=-1,l=-1,h=0,y=0,p=n,d=null;e:for(;;){for(var v;p!==t||a!==0&&p.nodeType!==3||(c=s+a),p!==o||i!==0&&p.nodeType!==3||(l=s+i),p.nodeType===3&&(s+=p.nodeValue.length),(v=p.firstChild)!==null;)d=p,p=v;for(;;){if(p===n)break e;if(d===t&&++h===a&&(c=s),d===o&&++y===i&&(l=s),(v=p.nextSibling)!==null)break;p=d,d=p.parentNode}p=v}t=c===-1||l===-1?null:{start:c,end:l}}else t=null}t=t||{start:0,end:0}}else t=null;for(Tr={focusedElem:n,selectionRange:t},Ca=!1,M=e;M!==null;)if(e=M,n=e.child,(e.subtreeFlags&1028)!==0&&n!==null)n.return=e,M=n;else for(;M!==null;){e=M;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var b=x.memoizedProps,P=x.memoizedState,m=e.stateNode,u=m.getSnapshotBeforeUpdate(e.elementType===e.type?b:Xn(e.type,b),P);m.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var g=e.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(C(163))}}catch(f){en(e,e.return,f)}if(n=e.sibling,n!==null){n.return=e.return,M=n;break}M=e.return}return x=fc,fc=!1,x}function ci(n,e,t){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var o=a.destroy;a.destroy=void 0,o!==void 0&&zr(e,t,o)}a=a.next}while(a!==i)}}function lo(n,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var t=e=e.next;do{if((t.tag&n)===n){var i=t.create;t.destroy=i()}t=t.next}while(t!==e)}}function Fr(n){var e=n.ref;if(e!==null){var t=n.stateNode;switch(n.tag){case 5:n=t;break;default:n=t}typeof e=="function"?e(n):e.current=n}}function Vu(n){var e=n.alternate;e!==null&&(n.alternate=null,Vu(e)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(e=n.stateNode,e!==null&&(delete e[ae],delete e[Si],delete e[jr],delete e[Dm],delete e[Bm])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function zu(n){return n.tag===5||n.tag===3||n.tag===4}function yc(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||zu(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function qr(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.nodeType===8?t.parentNode.insertBefore(n,e):t.insertBefore(n,e):(t.nodeType===8?(e=t.parentNode,e.insertBefore(n,t)):(e=t,e.appendChild(n)),t=t._reactRootContainer,t!=null||e.onclick!==null||(e.onclick=Na));else if(i!==4&&(n=n.child,n!==null))for(qr(n,e,t),n=n.sibling;n!==null;)qr(n,e,t),n=n.sibling}function Gr(n,e,t){var i=n.tag;if(i===5||i===6)n=n.stateNode,e?t.insertBefore(n,e):t.appendChild(n);else if(i!==4&&(n=n.child,n!==null))for(Gr(n,e,t),n=n.sibling;n!==null;)Gr(n,e,t),n=n.sibling}var fn=null,Jn=!1;function we(n,e,t){for(t=t.child;t!==null;)Fu(n,e,t),t=t.sibling}function Fu(n,e,t){if(oe&&typeof oe.onCommitFiberUnmount=="function")try{oe.onCommitFiberUnmount(no,t)}catch{}switch(t.tag){case 5:kn||wt(t,e);case 6:var i=fn,a=Jn;fn=null,we(n,e,t),fn=i,Jn=a,fn!==null&&(Jn?(n=fn,t=t.stateNode,n.nodeType===8?n.parentNode.removeChild(t):n.removeChild(t)):fn.removeChild(t.stateNode));break;case 18:fn!==null&&(Jn?(n=fn,t=t.stateNode,n.nodeType===8?qo(n.parentNode,t):n.nodeType===1&&qo(n,t),ki(n)):qo(fn,t.stateNode));break;case 4:i=fn,a=Jn,fn=t.stateNode.containerInfo,Jn=!0,we(n,e,t),fn=i,Jn=a;break;case 0:case 11:case 14:case 15:if(!kn&&(i=t.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){a=i=i.next;do{var o=a,s=o.destroy;o=o.tag,s!==void 0&&(o&2||o&4)&&zr(t,e,s),a=a.next}while(a!==i)}we(n,e,t);break;case 1:if(!kn&&(wt(t,e),i=t.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=t.memoizedProps,i.state=t.memoizedState,i.componentWillUnmount()}catch(c){en(t,e,c)}we(n,e,t);break;case 21:we(n,e,t);break;case 22:t.mode&1?(kn=(i=kn)||t.memoizedState!==null,we(n,e,t),kn=i):we(n,e,t);break;default:we(n,e,t)}}function vc(n){var e=n.updateQueue;if(e!==null){n.updateQueue=null;var t=n.stateNode;t===null&&(t=n.stateNode=new Jm),e.forEach(function(i){var a=sp.bind(null,n,i);t.has(i)||(t.add(i),i.then(a,a))})}}function Qn(n,e){var t=e.deletions;if(t!==null)for(var i=0;i<t.length;i++){var a=t[i];try{var o=n,s=e,c=s;n:for(;c!==null;){switch(c.tag){case 5:fn=c.stateNode,Jn=!1;break n;case 3:fn=c.stateNode.containerInfo,Jn=!0;break n;case 4:fn=c.stateNode.containerInfo,Jn=!0;break n}c=c.return}if(fn===null)throw Error(C(160));Fu(o,s,a),fn=null,Jn=!1;var l=a.alternate;l!==null&&(l.return=null),a.return=null}catch(h){en(a,e,h)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)qu(e,n),e=e.sibling}function qu(n,e){var t=n.alternate,i=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Qn(e,n),te(n),i&4){try{ci(3,n,n.return),lo(3,n)}catch(b){en(n,n.return,b)}try{ci(5,n,n.return)}catch(b){en(n,n.return,b)}}break;case 1:Qn(e,n),te(n),i&512&&t!==null&&wt(t,t.return);break;case 5:if(Qn(e,n),te(n),i&512&&t!==null&&wt(t,t.return),n.flags&32){var a=n.stateNode;try{yi(a,"")}catch(b){en(n,n.return,b)}}if(i&4&&(a=n.stateNode,a!=null)){var o=n.memoizedProps,s=t!==null?t.memoizedProps:o,c=n.type,l=n.updateQueue;if(n.updateQueue=null,l!==null)try{c==="input"&&o.type==="radio"&&o.name!=null&&uh(a,o),mr(c,s);var h=mr(c,o);for(s=0;s<l.length;s+=2){var y=l[s],p=l[s+1];y==="style"?fh(a,p):y==="dangerouslySetInnerHTML"?mh(a,p):y==="children"?yi(a,p):hs(a,y,p,h)}switch(c){case"input":cr(a,o);break;case"textarea":dh(a,o);break;case"select":var d=a._wrapperState.wasMultiple;a._wrapperState.wasMultiple=!!o.multiple;var v=o.value;v!=null?Ct(a,!!o.multiple,v,!1):d!==!!o.multiple&&(o.defaultValue!=null?Ct(a,!!o.multiple,o.defaultValue,!0):Ct(a,!!o.multiple,o.multiple?[]:"",!1))}a[Si]=o}catch(b){en(n,n.return,b)}}break;case 6:if(Qn(e,n),te(n),i&4){if(n.stateNode===null)throw Error(C(162));a=n.stateNode,o=n.memoizedProps;try{a.nodeValue=o}catch(b){en(n,n.return,b)}}break;case 3:if(Qn(e,n),te(n),i&4&&t!==null&&t.memoizedState.isDehydrated)try{ki(e.containerInfo)}catch(b){en(n,n.return,b)}break;case 4:Qn(e,n),te(n);break;case 13:Qn(e,n),te(n),a=n.child,a.flags&8192&&(o=a.memoizedState!==null,a.stateNode.isHidden=o,!o||a.alternate!==null&&a.alternate.memoizedState!==null||(qs=rn())),i&4&&vc(n);break;case 22:if(y=t!==null&&t.memoizedState!==null,n.mode&1?(kn=(h=kn)||y,Qn(e,n),kn=h):Qn(e,n),te(n),i&8192){if(h=n.memoizedState!==null,(n.stateNode.isHidden=h)&&!y&&n.mode&1)for(M=n,y=n.child;y!==null;){for(p=M=y;M!==null;){switch(d=M,v=d.child,d.tag){case 0:case 11:case 14:case 15:ci(4,d,d.return);break;case 1:wt(d,d.return);var x=d.stateNode;if(typeof x.componentWillUnmount=="function"){i=d,t=d.return;try{e=i,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(b){en(i,t,b)}}break;case 5:wt(d,d.return);break;case 22:if(d.memoizedState!==null){xc(p);continue}}v!==null?(v.return=d,M=v):xc(p)}y=y.sibling}n:for(y=null,p=n;;){if(p.tag===5){if(y===null){y=p;try{a=p.stateNode,h?(o=a.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(c=p.stateNode,l=p.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,c.style.display=ph("display",s))}catch(b){en(n,n.return,b)}}}else if(p.tag===6){if(y===null)try{p.stateNode.nodeValue=h?"":p.memoizedProps}catch(b){en(n,n.return,b)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===n)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===n)break n;for(;p.sibling===null;){if(p.return===null||p.return===n)break n;y===p&&(y=null),p=p.return}y===p&&(y=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Qn(e,n),te(n),i&4&&vc(n);break;case 21:break;default:Qn(e,n),te(n)}}function te(n){var e=n.flags;if(e&2){try{n:{for(var t=n.return;t!==null;){if(zu(t)){var i=t;break n}t=t.return}throw Error(C(160))}switch(i.tag){case 5:var a=i.stateNode;i.flags&32&&(yi(a,""),i.flags&=-33);var o=yc(n);Gr(n,o,a);break;case 3:case 4:var s=i.stateNode.containerInfo,c=yc(n);qr(n,c,s);break;default:throw Error(C(161))}}catch(l){en(n,n.return,l)}n.flags&=-3}e&4096&&(n.flags&=-4097)}function Zm(n,e,t){M=n,Gu(n)}function Gu(n,e,t){for(var i=(n.mode&1)!==0;M!==null;){var a=M,o=a.child;if(a.tag===22&&i){var s=a.memoizedState!==null||ea;if(!s){var c=a.alternate,l=c!==null&&c.memoizedState!==null||kn;c=ea;var h=kn;if(ea=s,(kn=l)&&!h)for(M=a;M!==null;)s=M,l=s.child,s.tag===22&&s.memoizedState!==null?kc(a):l!==null?(l.return=s,M=l):kc(a);for(;o!==null;)M=o,Gu(o),o=o.sibling;M=a,ea=c,kn=h}bc(n)}else a.subtreeFlags&8772&&o!==null?(o.return=a,M=o):bc(n)}}function bc(n){for(;M!==null;){var e=M;if(e.flags&8772){var t=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:kn||lo(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!kn)if(t===null)i.componentDidMount();else{var a=e.elementType===e.type?t.memoizedProps:Xn(e.type,t.memoizedProps);i.componentDidUpdate(a,t.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var o=e.updateQueue;o!==null&&ic(e,o,i);break;case 3:var s=e.updateQueue;if(s!==null){if(t=null,e.child!==null)switch(e.child.tag){case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}ic(e,s,t)}break;case 5:var c=e.stateNode;if(t===null&&e.flags&4){t=c;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&t.focus();break;case"img":l.src&&(t.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var h=e.alternate;if(h!==null){var y=h.memoizedState;if(y!==null){var p=y.dehydrated;p!==null&&ki(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(C(163))}kn||e.flags&512&&Fr(e)}catch(d){en(e,e.return,d)}}if(e===n){M=null;break}if(t=e.sibling,t!==null){t.return=e.return,M=t;break}M=e.return}}function xc(n){for(;M!==null;){var e=M;if(e===n){M=null;break}var t=e.sibling;if(t!==null){t.return=e.return,M=t;break}M=e.return}}function kc(n){for(;M!==null;){var e=M;try{switch(e.tag){case 0:case 11:case 15:var t=e.return;try{lo(4,e)}catch(l){en(e,t,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var a=e.return;try{i.componentDidMount()}catch(l){en(e,a,l)}}var o=e.return;try{Fr(e)}catch(l){en(e,o,l)}break;case 5:var s=e.return;try{Fr(e)}catch(l){en(e,s,l)}}}catch(l){en(e,e.return,l)}if(e===n){M=null;break}var c=e.sibling;if(c!==null){c.return=e.return,M=c;break}M=e.return}}var np=Math.ceil,Ra=ke.ReactCurrentDispatcher,zs=ke.ReactCurrentOwner,Wn=ke.ReactCurrentBatchConfig,F=0,mn=null,ln=null,yn=0,Bn=0,_t=Fe(0),un=0,Li=null,ot=0,co=0,Fs=0,hi=null,En=null,qs=0,It=1/0,he=null,Ha=!1,Wr=null,De=null,ta=!1,je=null,Va=0,ui=0,Kr=null,pa=-1,fa=0;function Tn(){return F&6?rn():pa!==-1?pa:pa=rn()}function Be(n){return n.mode&1?F&2&&yn!==0?yn&-yn:Om.transition!==null?(fa===0&&(fa=jh()),fa):(n=W,n!==0||(n=window.event,n=n===void 0?16:Bh(n.type)),n):1}function ne(n,e,t,i){if(50<ui)throw ui=0,Kr=null,Error(C(185));Ii(n,t,i),(!(F&2)||n!==mn)&&(n===mn&&(!(F&2)&&(co|=t),un===4&&Se(n,yn)),Dn(n,i),t===1&&F===0&&!(e.mode&1)&&(It=rn()+500,oo&&qe()))}function Dn(n,e){var t=n.callbackNode;Og(n,e);var i=_a(n,n===mn?yn:0);if(i===0)t!==null&&El(t),n.callbackNode=null,n.callbackPriority=0;else if(e=i&-i,n.callbackPriority!==e){if(t!=null&&El(t),e===1)n.tag===0?Im(wc.bind(null,n)):nu(wc.bind(null,n)),Lm(function(){!(F&6)&&qe()}),t=null;else{switch(Ph(i)){case 1:t=ps;break;case 4:t=Sh;break;case 16:t=wa;break;case 536870912:t=Nh;break;default:t=wa}t=Yu(t,Wu.bind(null,n))}n.callbackPriority=e,n.callbackNode=t}}function Wu(n,e){if(pa=-1,fa=0,F&6)throw Error(C(327));var t=n.callbackNode;if(Pt()&&n.callbackNode!==t)return null;var i=_a(n,n===mn?yn:0);if(i===0)return null;if(i&30||i&n.expiredLanes||e)e=za(n,i);else{e=i;var a=F;F|=2;var o=$u();(mn!==n||yn!==e)&&(he=null,It=rn()+500,Ye(n,e));do try{ip();break}catch(c){Ku(n,c)}while(!0);js(),Ra.current=o,F=a,ln!==null?e=0:(mn=null,yn=0,e=un)}if(e!==0){if(e===2&&(a=br(n),a!==0&&(i=a,e=$r(n,a))),e===1)throw t=Li,Ye(n,0),Se(n,i),Dn(n,rn()),t;if(e===6)Se(n,i);else{if(a=n.current.alternate,!(i&30)&&!ep(a)&&(e=za(n,i),e===2&&(o=br(n),o!==0&&(i=o,e=$r(n,o))),e===1))throw t=Li,Ye(n,0),Se(n,i),Dn(n,rn()),t;switch(n.finishedWork=a,n.finishedLanes=i,e){case 0:case 1:throw Error(C(345));case 2:$e(n,En,he);break;case 3:if(Se(n,i),(i&130023424)===i&&(e=qs+500-rn(),10<e)){if(_a(n,0)!==0)break;if(a=n.suspendedLanes,(a&i)!==i){Tn(),n.pingedLanes|=n.suspendedLanes&a;break}n.timeoutHandle=Nr($e.bind(null,n,En,he),e);break}$e(n,En,he);break;case 4:if(Se(n,i),(i&4194240)===i)break;for(e=n.eventTimes,a=-1;0<i;){var s=31-Zn(i);o=1<<s,s=e[s],s>a&&(a=s),i&=~o}if(i=a,i=rn()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*np(i/1960))-i,10<i){n.timeoutHandle=Nr($e.bind(null,n,En,he),i);break}$e(n,En,he);break;case 5:$e(n,En,he);break;default:throw Error(C(329))}}}return Dn(n,rn()),n.callbackNode===t?Wu.bind(null,n):null}function $r(n,e){var t=hi;return n.current.memoizedState.isDehydrated&&(Ye(n,e).flags|=256),n=za(n,e),n!==2&&(e=En,En=t,e!==null&&Ur(e)),n}function Ur(n){En===null?En=n:En.push.apply(En,n)}function ep(n){for(var e=n;;){if(e.flags&16384){var t=e.updateQueue;if(t!==null&&(t=t.stores,t!==null))for(var i=0;i<t.length;i++){var a=t[i],o=a.getSnapshot;a=a.value;try{if(!ee(o(),a))return!1}catch{return!1}}}if(t=e.child,e.subtreeFlags&16384&&t!==null)t.return=e,e=t;else{if(e===n)break;for(;e.sibling===null;){if(e.return===null||e.return===n)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Se(n,e){for(e&=~Fs,e&=~co,n.suspendedLanes|=e,n.pingedLanes&=~e,n=n.expirationTimes;0<e;){var t=31-Zn(e),i=1<<t;n[t]=-1,e&=~i}}function wc(n){if(F&6)throw Error(C(327));Pt();var e=_a(n,0);if(!(e&1))return Dn(n,rn()),null;var t=za(n,e);if(n.tag!==0&&t===2){var i=br(n);i!==0&&(e=i,t=$r(n,i))}if(t===1)throw t=Li,Ye(n,0),Se(n,e),Dn(n,rn()),t;if(t===6)throw Error(C(345));return n.finishedWork=n.current.alternate,n.finishedLanes=e,$e(n,En,he),Dn(n,rn()),null}function Gs(n,e){var t=F;F|=1;try{return n(e)}finally{F=t,F===0&&(It=rn()+500,oo&&qe())}}function rt(n){je!==null&&je.tag===0&&!(F&6)&&Pt();var e=F;F|=1;var t=Wn.transition,i=W;try{if(Wn.transition=null,W=1,n)return n()}finally{W=i,Wn.transition=t,F=e,!(F&6)&&qe()}}function Ws(){Bn=_t.current,Q(_t)}function Ye(n,e){n.finishedWork=null,n.finishedLanes=0;var t=n.timeoutHandle;if(t!==-1&&(n.timeoutHandle=-1,Mm(t)),ln!==null)for(t=ln.return;t!==null;){var i=t;switch(Ts(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&ja();break;case 3:Dt(),Q(Ln),Q(wn),Ds();break;case 5:As(i);break;case 4:Dt();break;case 13:Q(Y);break;case 19:Q(Y);break;case 10:Ps(i.type._context);break;case 22:case 23:Ws()}t=t.return}if(mn=n,ln=n=Ie(n.current,null),yn=Bn=e,un=0,Li=null,Fs=co=ot=0,En=hi=null,Qe!==null){for(e=0;e<Qe.length;e++)if(t=Qe[e],i=t.interleaved,i!==null){t.interleaved=null;var a=i.next,o=t.pending;if(o!==null){var s=o.next;o.next=a,i.next=s}t.pending=i}Qe=null}return n}function Ku(n,e){do{var t=ln;try{if(js(),da.current=Oa,Ia){for(var i=Z.memoizedState;i!==null;){var a=i.queue;a!==null&&(a.pending=null),i=i.next}Ia=!1}if(at=0,gn=hn=Z=null,li=!1,Pi=0,zs.current=null,t===null||t.return===null){un=1,Li=e,ln=null;break}n:{var o=n,s=t.return,c=t,l=e;if(e=yn,c.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var h=l,y=c,p=y.tag;if(!(y.mode&1)&&(p===0||p===11||p===15)){var d=y.alternate;d?(y.updateQueue=d.updateQueue,y.memoizedState=d.memoizedState,y.lanes=d.lanes):(y.updateQueue=null,y.memoizedState=null)}var v=cc(s);if(v!==null){v.flags&=-257,hc(v,s,c,o,e),v.mode&1&&lc(o,h,e),e=v,l=h;var x=e.updateQueue;if(x===null){var b=new Set;b.add(l),e.updateQueue=b}else x.add(l);break n}else{if(!(e&1)){lc(o,h,e),Ks();break n}l=Error(C(426))}}else if(J&&c.mode&1){var P=cc(s);if(P!==null){!(P.flags&65536)&&(P.flags|=256),hc(P,s,c,o,e),Ss(Bt(l,c));break n}}o=l=Bt(l,c),un!==4&&(un=2),hi===null?hi=[o]:hi.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,e&=-e,o.lanes|=e;var m=Pu(o,l,e);tc(o,m);break n;case 1:c=l;var u=o.type,g=o.stateNode;if(!(o.flags&128)&&(typeof u.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(De===null||!De.has(g)))){o.flags|=65536,e&=-e,o.lanes|=e;var f=Eu(o,c,e);tc(o,f);break n}}o=o.return}while(o!==null)}Qu(t)}catch(_){e=_,ln===t&&t!==null&&(ln=t=t.return);continue}break}while(!0)}function $u(){var n=Ra.current;return Ra.current=Oa,n===null?Oa:n}function Ks(){(un===0||un===3||un===2)&&(un=4),mn===null||!(ot&268435455)&&!(co&268435455)||Se(mn,yn)}function za(n,e){var t=F;F|=2;var i=$u();(mn!==n||yn!==e)&&(he=null,Ye(n,e));do try{tp();break}catch(a){Ku(n,a)}while(!0);if(js(),F=t,Ra.current=i,ln!==null)throw Error(C(261));return mn=null,yn=0,un}function tp(){for(;ln!==null;)Uu(ln)}function ip(){for(;ln!==null&&!jg();)Uu(ln)}function Uu(n){var e=Ju(n.alternate,n,Bn);n.memoizedProps=n.pendingProps,e===null?Qu(n):ln=e,zs.current=null}function Qu(n){var e=n;do{var t=e.alternate;if(n=e.return,e.flags&32768){if(t=Xm(t,e),t!==null){t.flags&=32767,ln=t;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{un=6,ln=null;return}}else if(t=Qm(t,e,Bn),t!==null){ln=t;return}if(e=e.sibling,e!==null){ln=e;return}ln=e=n}while(e!==null);un===0&&(un=5)}function $e(n,e,t){var i=W,a=Wn.transition;try{Wn.transition=null,W=1,ap(n,e,t,i)}finally{Wn.transition=a,W=i}return null}function ap(n,e,t,i){do Pt();while(je!==null);if(F&6)throw Error(C(327));t=n.finishedWork;var a=n.finishedLanes;if(t===null)return null;if(n.finishedWork=null,n.finishedLanes=0,t===n.current)throw Error(C(177));n.callbackNode=null,n.callbackPriority=0;var o=t.lanes|t.childLanes;if(Rg(n,o),n===mn&&(ln=mn=null,yn=0),!(t.subtreeFlags&2064)&&!(t.flags&2064)||ta||(ta=!0,Yu(wa,function(){return Pt(),null})),o=(t.flags&15990)!==0,t.subtreeFlags&15990||o){o=Wn.transition,Wn.transition=null;var s=W;W=1;var c=F;F|=4,zs.current=null,Ym(n,t),qu(t,n),Cm(Tr),Ca=!!Cr,Tr=Cr=null,n.current=t,Zm(t),Pg(),F=c,W=s,Wn.transition=o}else n.current=t;if(ta&&(ta=!1,je=n,Va=a),o=n.pendingLanes,o===0&&(De=null),Lg(t.stateNode),Dn(n,rn()),e!==null)for(i=n.onRecoverableError,t=0;t<e.length;t++)a=e[t],i(a.value,{componentStack:a.stack,digest:a.digest});if(Ha)throw Ha=!1,n=Wr,Wr=null,n;return Va&1&&n.tag!==0&&Pt(),o=n.pendingLanes,o&1?n===Kr?ui++:(ui=0,Kr=n):ui=0,qe(),null}function Pt(){if(je!==null){var n=Ph(Va),e=Wn.transition,t=W;try{if(Wn.transition=null,W=16>n?16:n,je===null)var i=!1;else{if(n=je,je=null,Va=0,F&6)throw Error(C(331));var a=F;for(F|=4,M=n.current;M!==null;){var o=M,s=o.child;if(M.flags&16){var c=o.deletions;if(c!==null){for(var l=0;l<c.length;l++){var h=c[l];for(M=h;M!==null;){var y=M;switch(y.tag){case 0:case 11:case 15:ci(8,y,o)}var p=y.child;if(p!==null)p.return=y,M=p;else for(;M!==null;){y=M;var d=y.sibling,v=y.return;if(Vu(y),y===h){M=null;break}if(d!==null){d.return=v,M=d;break}M=v}}}var x=o.alternate;if(x!==null){var b=x.child;if(b!==null){x.child=null;do{var P=b.sibling;b.sibling=null,b=P}while(b!==null)}}M=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,M=s;else n:for(;M!==null;){if(o=M,o.flags&2048)switch(o.tag){case 0:case 11:case 15:ci(9,o,o.return)}var m=o.sibling;if(m!==null){m.return=o.return,M=m;break n}M=o.return}}var u=n.current;for(M=u;M!==null;){s=M;var g=s.child;if(s.subtreeFlags&2064&&g!==null)g.return=s,M=g;else n:for(s=u;M!==null;){if(c=M,c.flags&2048)try{switch(c.tag){case 0:case 11:case 15:lo(9,c)}}catch(_){en(c,c.return,_)}if(c===s){M=null;break n}var f=c.sibling;if(f!==null){f.return=c.return,M=f;break n}M=c.return}}if(F=a,qe(),oe&&typeof oe.onPostCommitFiberRoot=="function")try{oe.onPostCommitFiberRoot(no,n)}catch{}i=!0}return i}finally{W=t,Wn.transition=e}}return!1}function _c(n,e,t){e=Bt(t,e),e=Pu(n,e,1),n=Ae(n,e,1),e=Tn(),n!==null&&(Ii(n,1,e),Dn(n,e))}function en(n,e,t){if(n.tag===3)_c(n,n,t);else for(;e!==null;){if(e.tag===3){_c(e,n,t);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(De===null||!De.has(i))){n=Bt(t,n),n=Eu(e,n,1),e=Ae(e,n,1),n=Tn(),e!==null&&(Ii(e,1,n),Dn(e,n));break}}e=e.return}}function op(n,e,t){var i=n.pingCache;i!==null&&i.delete(e),e=Tn(),n.pingedLanes|=n.suspendedLanes&t,mn===n&&(yn&t)===t&&(un===4||un===3&&(yn&130023424)===yn&&500>rn()-qs?Ye(n,0):Fs|=t),Dn(n,e)}function Xu(n,e){e===0&&(n.mode&1?(e=Ki,Ki<<=1,!(Ki&130023424)&&(Ki=4194304)):e=1);var t=Tn();n=ve(n,e),n!==null&&(Ii(n,e,t),Dn(n,t))}function rp(n){var e=n.memoizedState,t=0;e!==null&&(t=e.retryLane),Xu(n,t)}function sp(n,e){var t=0;switch(n.tag){case 13:var i=n.stateNode,a=n.memoizedState;a!==null&&(t=a.retryLane);break;case 19:i=n.stateNode;break;default:throw Error(C(314))}i!==null&&i.delete(e),Xu(n,t)}var Ju;Ju=function(n,e,t){if(n!==null)if(n.memoizedProps!==e.pendingProps||Ln.current)Mn=!0;else{if(!(n.lanes&t)&&!(e.flags&128))return Mn=!1,Um(n,e,t);Mn=!!(n.flags&131072)}else Mn=!1,J&&e.flags&1048576&&eu(e,Ma,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;ma(n,e),n=e.pendingProps;var a=Mt(e,wn.current);jt(e,t),a=Is(null,e,i,n,a,t);var o=Os();return e.flags|=1,typeof a=="object"&&a!==null&&typeof a.render=="function"&&a.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,An(i)?(o=!0,Pa(e)):o=!1,e.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,Ms(e),a.updater=so,e.stateNode=a,a._reactInternals=e,Dr(e,i,n,t),e=Or(null,e,i,!0,o,t)):(e.tag=0,J&&o&&Cs(e),Cn(null,e,a,t),e=e.child),e;case 16:i=e.elementType;n:{switch(ma(n,e),n=e.pendingProps,a=i._init,i=a(i._payload),e.type=i,a=e.tag=cp(i),n=Xn(i,n),a){case 0:e=Ir(null,e,i,n,t);break n;case 1:e=gc(null,e,i,n,t);break n;case 11:e=uc(null,e,i,n,t);break n;case 14:e=dc(null,e,i,Xn(i.type,n),t);break n}throw Error(C(306,i,""))}return e;case 0:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:Xn(i,a),Ir(n,e,i,a,t);case 1:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:Xn(i,a),gc(n,e,i,a,t);case 3:n:{if(Du(e),n===null)throw Error(C(387));i=e.pendingProps,o=e.memoizedState,a=o.element,su(n,e),Da(e,i,null,t);var s=e.memoizedState;if(i=s.element,o.isDehydrated)if(o={element:i,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},e.updateQueue.baseState=o,e.memoizedState=o,e.flags&256){a=Bt(Error(C(423)),e),e=mc(n,e,i,t,a);break n}else if(i!==a){a=Bt(Error(C(424)),e),e=mc(n,e,i,t,a);break n}else for(In=Le(e.stateNode.containerInfo.firstChild),On=e,J=!0,Yn=null,t=ou(e,null,i,t),e.child=t;t;)t.flags=t.flags&-3|4096,t=t.sibling;else{if(Lt(),i===a){e=be(n,e,t);break n}Cn(n,e,i,t)}e=e.child}return e;case 5:return lu(e),n===null&&Mr(e),i=e.type,a=e.pendingProps,o=n!==null?n.memoizedProps:null,s=a.children,Sr(i,a)?s=null:o!==null&&Sr(i,o)&&(e.flags|=32),Au(n,e),Cn(n,e,s,t),e.child;case 6:return n===null&&Mr(e),null;case 13:return Bu(n,e,t);case 4:return Ls(e,e.stateNode.containerInfo),i=e.pendingProps,n===null?e.child=At(e,null,i,t):Cn(n,e,i,t),e.child;case 11:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:Xn(i,a),uc(n,e,i,a,t);case 7:return Cn(n,e,e.pendingProps,t),e.child;case 8:return Cn(n,e,e.pendingProps.children,t),e.child;case 12:return Cn(n,e,e.pendingProps.children,t),e.child;case 10:n:{if(i=e.type._context,a=e.pendingProps,o=e.memoizedProps,s=a.value,$(La,i._currentValue),i._currentValue=s,o!==null)if(ee(o.value,s)){if(o.children===a.children&&!Ln.current){e=be(n,e,t);break n}}else for(o=e.child,o!==null&&(o.return=e);o!==null;){var c=o.dependencies;if(c!==null){s=o.child;for(var l=c.firstContext;l!==null;){if(l.context===i){if(o.tag===1){l=pe(-1,t&-t),l.tag=2;var h=o.updateQueue;if(h!==null){h=h.shared;var y=h.pending;y===null?l.next=l:(l.next=y.next,y.next=l),h.pending=l}}o.lanes|=t,l=o.alternate,l!==null&&(l.lanes|=t),Lr(o.return,t,e),c.lanes|=t;break}l=l.next}}else if(o.tag===10)s=o.type===e.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(C(341));s.lanes|=t,c=s.alternate,c!==null&&(c.lanes|=t),Lr(s,t,e),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===e){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}Cn(n,e,a.children,t),e=e.child}return e;case 9:return a=e.type,i=e.pendingProps.children,jt(e,t),a=Kn(a),i=i(a),e.flags|=1,Cn(n,e,i,t),e.child;case 14:return i=e.type,a=Xn(i,e.pendingProps),a=Xn(i.type,a),dc(n,e,i,a,t);case 15:return Mu(n,e,e.type,e.pendingProps,t);case 17:return i=e.type,a=e.pendingProps,a=e.elementType===i?a:Xn(i,a),ma(n,e),e.tag=1,An(i)?(n=!0,Pa(e)):n=!1,jt(e,t),ju(e,i,a),Dr(e,i,a,t),Or(null,e,i,!0,n,t);case 19:return Iu(n,e,t);case 22:return Lu(n,e,t)}throw Error(C(156,e.tag))};function Yu(n,e){return Th(n,e)}function lp(n,e,t,i){this.tag=n,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(n,e,t,i){return new lp(n,e,t,i)}function $s(n){return n=n.prototype,!(!n||!n.isReactComponent)}function cp(n){if(typeof n=="function")return $s(n)?1:0;if(n!=null){if(n=n.$$typeof,n===ds)return 11;if(n===gs)return 14}return 2}function Ie(n,e){var t=n.alternate;return t===null?(t=Gn(n.tag,e,n.key,n.mode),t.elementType=n.elementType,t.type=n.type,t.stateNode=n.stateNode,t.alternate=n,n.alternate=t):(t.pendingProps=e,t.type=n.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=n.flags&14680064,t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},t.sibling=n.sibling,t.index=n.index,t.ref=n.ref,t}function ya(n,e,t,i,a,o){var s=2;if(i=n,typeof n=="function")$s(n)&&(s=1);else if(typeof n=="string")s=5;else n:switch(n){case gt:return Ze(t.children,a,o,e);case us:s=8,a|=8;break;case ar:return n=Gn(12,t,e,a|2),n.elementType=ar,n.lanes=o,n;case or:return n=Gn(13,t,e,a),n.elementType=or,n.lanes=o,n;case rr:return n=Gn(19,t,e,a),n.elementType=rr,n.lanes=o,n;case lh:return ho(t,a,o,e);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case rh:s=10;break n;case sh:s=9;break n;case ds:s=11;break n;case gs:s=14;break n;case _e:s=16,i=null;break n}throw Error(C(130,n==null?n:typeof n,""))}return e=Gn(s,t,e,a),e.elementType=n,e.type=i,e.lanes=o,e}function Ze(n,e,t,i){return n=Gn(7,n,i,e),n.lanes=t,n}function ho(n,e,t,i){return n=Gn(22,n,i,e),n.elementType=lh,n.lanes=t,n.stateNode={isHidden:!1},n}function Jo(n,e,t){return n=Gn(6,n,null,e),n.lanes=t,n}function Yo(n,e,t){return e=Gn(4,n.children!==null?n.children:[],n.key,e),e.lanes=t,e.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},e}function hp(n,e,t,i,a){this.tag=e,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Lo(0),this.expirationTimes=Lo(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Lo(0),this.identifierPrefix=i,this.onRecoverableError=a,this.mutableSourceEagerHydrationData=null}function Us(n,e,t,i,a,o,s,c,l){return n=new hp(n,e,t,c,l),e===1?(e=1,o===!0&&(e|=8)):e=0,o=Gn(3,null,null,e),n.current=o,o.stateNode=n,o.memoizedState={element:i,isDehydrated:t,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ms(o),n}function up(n,e,t){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:dt,key:i==null?null:""+i,children:n,containerInfo:e,implementation:t}}function Zu(n){if(!n)return He;n=n._reactInternals;n:{if(ct(n)!==n||n.tag!==1)throw Error(C(170));var e=n;do{switch(e.tag){case 3:e=e.stateNode.context;break n;case 1:if(An(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break n}}e=e.return}while(e!==null);throw Error(C(171))}if(n.tag===1){var t=n.type;if(An(t))return Zh(n,t,e)}return e}function nd(n,e,t,i,a,o,s,c,l){return n=Us(t,i,!0,n,a,o,s,c,l),n.context=Zu(null),t=n.current,i=Tn(),a=Be(t),o=pe(i,a),o.callback=e??null,Ae(t,o,a),n.current.lanes=a,Ii(n,a,i),Dn(n,i),n}function uo(n,e,t,i){var a=e.current,o=Tn(),s=Be(a);return t=Zu(t),e.context===null?e.context=t:e.pendingContext=t,e=pe(o,s),e.payload={element:n},i=i===void 0?null:i,i!==null&&(e.callback=i),n=Ae(a,e,s),n!==null&&(ne(n,a,s,o),ua(n,a,s)),s}function Fa(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Cc(n,e){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var t=n.retryLane;n.retryLane=t!==0&&t<e?t:e}}function Qs(n,e){Cc(n,e),(n=n.alternate)&&Cc(n,e)}function dp(){return null}var ed=typeof reportError=="function"?reportError:function(n){console.error(n)};function Xs(n){this._internalRoot=n}go.prototype.render=Xs.prototype.render=function(n){var e=this._internalRoot;if(e===null)throw Error(C(409));uo(n,e,null,null)};go.prototype.unmount=Xs.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var e=n.containerInfo;rt(function(){uo(null,n,null,null)}),e[ye]=null}};function go(n){this._internalRoot=n}go.prototype.unstable_scheduleHydration=function(n){if(n){var e=Lh();n={blockedOn:null,target:n,priority:e};for(var t=0;t<Te.length&&e!==0&&e<Te[t].priority;t++);Te.splice(t,0,n),t===0&&Dh(n)}};function Js(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function mo(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Tc(){}function gp(n,e,t,i,a){if(a){if(typeof i=="function"){var o=i;i=function(){var h=Fa(s);o.call(h)}}var s=nd(e,i,n,0,null,!1,!1,"",Tc);return n._reactRootContainer=s,n[ye]=s.current,Ci(n.nodeType===8?n.parentNode:n),rt(),s}for(;a=n.lastChild;)n.removeChild(a);if(typeof i=="function"){var c=i;i=function(){var h=Fa(l);c.call(h)}}var l=Us(n,0,!1,null,null,!1,!1,"",Tc);return n._reactRootContainer=l,n[ye]=l.current,Ci(n.nodeType===8?n.parentNode:n),rt(function(){uo(e,l,t,i)}),l}function po(n,e,t,i,a){var o=t._reactRootContainer;if(o){var s=o;if(typeof a=="function"){var c=a;a=function(){var l=Fa(s);c.call(l)}}uo(e,s,n,a)}else s=gp(t,e,n,a,i);return Fa(s)}Eh=function(n){switch(n.tag){case 3:var e=n.stateNode;if(e.current.memoizedState.isDehydrated){var t=Zt(e.pendingLanes);t!==0&&(fs(e,t|1),Dn(e,rn()),!(F&6)&&(It=rn()+500,qe()))}break;case 13:rt(function(){var i=ve(n,1);if(i!==null){var a=Tn();ne(i,n,1,a)}}),Qs(n,1)}};ys=function(n){if(n.tag===13){var e=ve(n,134217728);if(e!==null){var t=Tn();ne(e,n,134217728,t)}Qs(n,134217728)}};Mh=function(n){if(n.tag===13){var e=Be(n),t=ve(n,e);if(t!==null){var i=Tn();ne(t,n,e,i)}Qs(n,e)}};Lh=function(){return W};Ah=function(n,e){var t=W;try{return W=n,e()}finally{W=t}};fr=function(n,e,t){switch(e){case"input":if(cr(n,t),e=t.name,t.type==="radio"&&e!=null){for(t=n;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<t.length;e++){var i=t[e];if(i!==n&&i.form===n.form){var a=ao(i);if(!a)throw Error(C(90));hh(i),cr(i,a)}}}break;case"textarea":dh(n,t);break;case"select":e=t.value,e!=null&&Ct(n,!!t.multiple,e,!1)}};bh=Gs;xh=rt;var mp={usingClientEntryPoint:!1,Events:[Ri,yt,ao,yh,vh,Gs]},Xt={findFiberByHostInstance:Ue,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},pp={bundleType:Xt.bundleType,version:Xt.version,rendererPackageName:Xt.rendererPackageName,rendererConfig:Xt.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ke.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=_h(n),n===null?null:n.stateNode},findFiberByHostInstance:Xt.findFiberByHostInstance||dp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ia=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ia.isDisabled&&ia.supportsFiber)try{no=ia.inject(pp),oe=ia}catch{}}Hn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=mp;Hn.createPortal=function(n,e){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Js(e))throw Error(C(200));return up(n,e,null,t)};Hn.createRoot=function(n,e){if(!Js(n))throw Error(C(299));var t=!1,i="",a=ed;return e!=null&&(e.unstable_strictMode===!0&&(t=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(a=e.onRecoverableError)),e=Us(n,1,!1,null,null,t,!1,i,a),n[ye]=e.current,Ci(n.nodeType===8?n.parentNode:n),new Xs(e)};Hn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var e=n._reactInternals;if(e===void 0)throw typeof n.render=="function"?Error(C(188)):(n=Object.keys(n).join(","),Error(C(268,n)));return n=_h(e),n=n===null?null:n.stateNode,n};Hn.flushSync=function(n){return rt(n)};Hn.hydrate=function(n,e,t){if(!mo(e))throw Error(C(200));return po(null,n,e,!0,t)};Hn.hydrateRoot=function(n,e,t){if(!Js(n))throw Error(C(405));var i=t!=null&&t.hydratedSources||null,a=!1,o="",s=ed;if(t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onRecoverableError!==void 0&&(s=t.onRecoverableError)),e=nd(e,null,n,1,t??null,a,!1,o,s),n[ye]=e.current,Ci(n),i)for(n=0;n<i.length;n++)t=i[n],a=t._getVersion,a=a(t._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[t,a]:e.mutableSourceEagerHydrationData.push(t,a);return new go(e)};Hn.render=function(n,e,t){if(!mo(e))throw Error(C(200));return po(null,n,e,!1,t)};Hn.unmountComponentAtNode=function(n){if(!mo(n))throw Error(C(40));return n._reactRootContainer?(rt(function(){po(null,null,n,!1,function(){n._reactRootContainer=null,n[ye]=null})}),!0):!1};Hn.unstable_batchedUpdates=Gs;Hn.unstable_renderSubtreeIntoContainer=function(n,e,t,i){if(!mo(t))throw Error(C(200));if(n==null||n._reactInternals===void 0)throw Error(C(38));return po(n,e,t,!1,i)};Hn.version="18.3.1-next-f1338f8080-20240426";function td(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(td)}catch(n){console.error(n)}}td(),th.exports=Hn;var fp=th.exports,Sc=fp;tr.createRoot=Sc.createRoot,tr.hydrateRoot=Sc.hydrateRoot;const yp="modulepreload",vp=function(n){return"/ong-ban-chi-code/"+n},Nc={},pn=function(e,t,i){let a=Promise.resolve();if(t&&t.length>0){document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),c=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));a=Promise.allSettled(t.map(l=>{if(l=vp(l),l in Nc)return;Nc[l]=!0;const h=l.endsWith(".css"),y=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${y}`))return;const p=document.createElement("link");if(p.rel=h?"stylesheet":yp,h||(p.as="script"),p.crossOrigin="",p.href=l,c&&p.setAttribute("nonce",c),document.head.appendChild(p),h)return new Promise((d,v)=>{p.addEventListener("load",d),p.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${l}`)))})}))}function o(s){const c=new Event("vite:preloadError",{cancelable:!0});if(c.payload=s,window.dispatchEvent(c),!c.defaultPrevented)throw s}return a.then(s=>{for(const c of s||[])c.status==="rejected"&&o(c.reason);return e().catch(o)})};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bp=n=>n.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),id=(...n)=>n.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xp={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kp=k.forwardRef(({color:n="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:a="",children:o,iconNode:s,...c},l)=>k.createElement("svg",{ref:l,...xp,width:e,height:e,stroke:n,strokeWidth:i?Number(t)*24/Number(e):t,className:id("lucide",a),...c},[...s.map(([h,y])=>k.createElement(h,y)),...Array.isArray(o)?o:[o]]));/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const A=(n,e)=>{const t=k.forwardRef(({className:i,...a},o)=>k.createElement(kp,{ref:o,iconNode:e,className:id(`lucide-${bp(n)}`,i),...a}));return t.displayName=`${n}`,t};/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ad=A("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ei=A("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=A("ArrowUpRight",[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=A("AtSign",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8",key:"7n84p3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cp=A("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vt=A("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tp=A("Bug",[["path",{d:"m8 2 1.88 1.88",key:"fmnt4t"}],["path",{d:"M14.12 3.88 16 2",key:"qol33r"}],["path",{d:"M9 7.13v-1a3.003 3.003 0 1 1 6 0v1",key:"d7y7pr"}],["path",{d:"M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6",key:"xs1cw7"}],["path",{d:"M12 20v-9",key:"1qisl0"}],["path",{d:"M6.53 9C4.6 8.8 3 7.1 3 5",key:"32zzws"}],["path",{d:"M6 13H2",key:"82j7cp"}],["path",{d:"M3 21c0-2.1 1.7-3.9 3.8-4",key:"4p0ekp"}],["path",{d:"M20.97 5c0 2.1-1.6 3.8-3.5 4",key:"18gb23"}],["path",{d:"M22 13h-4",key:"1jl80f"}],["path",{d:"M17.2 17c2.1.1 3.8 1.9 3.8 4",key:"k3fwyw"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sp=A("ChartColumn",[["path",{d:"M3 3v16a2 2 0 0 0 2 2h16",key:"c24i48"}],["path",{d:"M18 17V9",key:"2bz60n"}],["path",{d:"M13 17V5",key:"1frdt8"}],["path",{d:"M8 17v-3",key:"17ska0"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ys=A("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zs=A("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Np=A("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st=A("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jp=A("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fo=A("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pp=A("CloudOff",[["path",{d:"m2 2 20 20",key:"1ooewy"}],["path",{d:"M5.782 5.782A7 7 0 0 0 9 19h8.5a4.5 4.5 0 0 0 1.307-.193",key:"yfwify"}],["path",{d:"M21.532 16.5A4.5 4.5 0 0 0 17.5 10h-1.79A7.008 7.008 0 0 0 10 5.07",key:"jlfiyv"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ep=A("Cloud",[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z",key:"p7xjir"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qa=A("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const od=A("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nl=A("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mp=A("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const el=A("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lp=A("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ap=A("Flame",[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dp=A("Gamepad2",[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ga=A("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rd=A("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sd=A("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wa=A("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bp=A("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ip=A("Lightbulb",[["path",{d:"M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",key:"1gvzjb"}],["path",{d:"M9 18h6",key:"x1upvd"}],["path",{d:"M10 22h4",key:"ceow96"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ai=A("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Op=A("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rp=A("MailCheck",[["path",{d:"M22 13V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h8",key:"12jkf8"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}],["path",{d:"m16 19 2 2 4-4",key:"1b14m6"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ld=A("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hp=A("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vp=A("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zp=A("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cd=A("Newspaper",[["path",{d:"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2",key:"7pis2x"}],["path",{d:"M18 14h-8",key:"sponae"}],["path",{d:"M15 18h-5",key:"95g1m2"}],["path",{d:"M10 6h8v4h-8V6Z",key:"smlsk5"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=A("Palette",[["circle",{cx:"13.5",cy:"6.5",r:".5",fill:"currentColor",key:"1okk4w"}],["circle",{cx:"17.5",cy:"10.5",r:".5",fill:"currentColor",key:"f64h9f"}],["circle",{cx:"8.5",cy:"7.5",r:".5",fill:"currentColor",key:"fotxhn"}],["circle",{cx:"6.5",cy:"12.5",r:".5",fill:"currentColor",key:"qy21gx"}],["path",{d:"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",key:"12rzf8"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=A("Phone",[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qr=A("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hd=A("QrCode",[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gp=A("Quote",[["path",{d:"M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"rib7q0"}],["path",{d:"M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",key:"1ymkrd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ud=A("Route",[["circle",{cx:"6",cy:"19",r:"3",key:"1kj8tv"}],["path",{d:"M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",key:"1d8sl"}],["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wp=A("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dd=A("Settings2",[["path",{d:"M20 7h-9",key:"3s1dr2"}],["path",{d:"M14 17H5",key:"gfn3mx"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gd=A("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kp=A("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const md=A("ShoppingCart",[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yo=A("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xr=A("SquareTerminal",[["path",{d:"m7 11 2-2-2-2",key:"1lz0vl"}],["path",{d:"M11 13h4",key:"1p7l4v"}],["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tl=A("Star",[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $p=A("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Up=A("Tag",[["path",{d:"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",key:"vktsd0"}],["circle",{cx:"7.5",cy:"7.5",r:".5",fill:"currentColor",key:"kqv944"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qp=A("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xp=A("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pd=A("Trophy",[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jp=A("UserRound",[["circle",{cx:"12",cy:"8",r:"5",key:"1hypcn"}],["path",{d:"M20 21a8 8 0 0 0-16 0",key:"rfgkzh"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fd=A("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xe=A("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yp=A("Youtube",[["path",{d:"M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",key:"1q2vi4"}],["path",{d:"m10 15 5-3-5-3z",key:"1jp15x"}]]);/**
 * @license lucide-react v0.460.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zp=A("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),Ka={guest:{vi:"Khách (chưa đăng nhập)",short:"Khách"},learner:{vi:"Học viên chưa mua khóa",short:"Học viên"},buyer:{vi:"Học viên đã mua mọi khóa",short:"Học viên Pro"}},$a="obcc_view_as",Jr=new Set;function jc(){try{const n=localStorage.getItem($a);return Ka[n]?n:null}catch{return null}}function Yr(n){try{n?localStorage.setItem($a,n):localStorage.removeItem($a)}catch{}Jr.forEach(e=>e(n||null))}function nf(){const[n,e]=k.useState(jc);return k.useEffect(()=>{Jr.add(e);const t=i=>i.key===$a&&e(jc());return window.addEventListener("storage",t),()=>{Jr.delete(e),window.removeEventListener("storage",t)}},[]),n}const di={home:sd,book:Vt,cap:Ga,code:qa,terminal:Xr,route:ud,trophy:pd,news:cd,info:Wa,youtube:Yp,users:fd,sparkles:yo,link:nl,heart:rd,game:Dp,mail:ld},Ua={sky:"bg-sky-500/15 text-sky-400",violet:"bg-violet-500/15 text-violet-300",emerald:"bg-emerald-500/15 text-emerald-300",amber:"bg-amber-500/15 text-amber-400",rose:"bg-rose-500/15 text-rose-400",cyan:"bg-cyan-500/15 text-cyan-300",indigo:"bg-indigo-500/15 text-indigo-300"},Nb={home:"Trang chủ",roadmap:"Lộ trình học",courses:"Khóa học",theory:"Lý thuyết",practice:"Luyện code",playground:"Sân chơi code",leaderboard:"Bảng xếp hạng",blog:"Blog",about:"Giới thiệu & Liên hệ",account:"Tài khoản"},ef=[{id:"home",page:"home",label:{vi:"Trang chủ",en:"Home"}},{id:"about",page:"about",label:{vi:"Giới thiệu",en:"About"}},{id:"learn",label:{vi:"Góc học tập",en:"Learn"},children:[{id:"roadmap",page:"roadmap",icon:"route",tone:"amber",label:{vi:"Lộ trình học",en:"Learning paths"},desc:{vi:"Chọn mục tiêu, học đúng thứ tự từng bước",en:"Pick a goal, learn step by step"}},{id:"courses",page:"courses",icon:"book",tone:"sky",label:{vi:"Khóa học",en:"Courses"},desc:{vi:"Khóa video bài bản, từ miễn phí đến Pro",en:"Structured video courses, free to Pro"}},{id:"theory",page:"theory",icon:"cap",tone:"violet",label:{vi:"Lý thuyết",en:"Theory"},desc:{vi:"Ngôn ngữ, công cụ, kiến thức nền tảng — đọc là hiểu",en:"Languages, tools and fundamentals made simple"}},{id:"practice",page:"practice",icon:"code",tone:"emerald",label:{vi:"Luyện code",en:"Practice"},desc:{vi:"Bài tập 3 cấp độ, chấm điểm tự động",en:"Auto-graded exercises in 3 levels"}}]},{id:"community",label:{vi:"Cộng đồng",en:"Community"},children:[{id:"leaderboard",page:"leaderboard",icon:"trophy",tone:"amber",label:{vi:"Bảng xếp hạng",en:"Leaderboard"},desc:{vi:"Đua top XP tuần này cùng các bạn",en:"Race for the weekly XP top spot"}},{id:"contact",page:"about",params:["lien-he"],icon:"mail",tone:"rose",label:{vi:"Liên hệ & góp ý",en:"Contact & feedback"},desc:{vi:"Hỏi đáp, hợp tác, gợi ý bài học mới",en:"Questions, partnerships, lesson ideas"}}]},{id:"blog",page:"blog",label:{vi:"Blog",en:"Blog"}}];function il(n,e){return n.href?n.href:e(n.page||"home",...n.params||[])}function yd(n,e){return n.page&&n.page===e&&!n.params?!0:(n.children||[]).some(t=>t.page===e&&!t.params)}const Zr={apiKey:"AIzaSyB3dKv7zpOk8QAolBx0-UB3Cfcb8JpOo6M",authDomain:"ong-ban-chi-code.firebaseapp.com",projectId:"ong-ban-chi-code",storageBucket:"ong-ban-chi-code.firebasestorage.app",messagingSenderId:"378512873866",appId:"1:378512873866:web:ee5ebfdab0b795dc471073"},cn=!!(Zr.apiKey&&Zr.projectId);let Zo=null;function H(){return cn?(Zo||(Zo=(async()=>{const[{initializeApp:n},e,t]=await Promise.all([pn(()=>import("./index.esm-B9yK9rWr.js"),__vite__mapDeps([0,1])),pn(()=>import("./index.esm-0wC29Slf.js"),__vite__mapDeps([2,1])),pn(()=>import("./index.esm-B5shWoOG.js"),__vite__mapDeps([3,1]))]),i=n(Zr),a=e.getAuth(i);a.useDeviceLanguage();const o=t.getFirestore(i);return{app:i,auth:a,db:o,authMod:e,fsMod:t}})()),Zo):Promise.resolve(null)}const vd="users.ongbanchicode.invalid",vo=n=>String(n||"").endsWith(`@${vd}`);function Je(n){var t;if(!n)return null;const e=vo(n.email)?"":n.email||"";return{uid:n.uid,name:n.displayName||e.split("@")[0]||"Bạn Chí Code",email:e,authEmail:n.email||"",emailVerified:!!n.emailVerified,photoURL:n.photoURL||"",createdAt:((t=n.metadata)==null?void 0:t.creationTime)||""}}async function tf(n){const e=await H();return e?e.authMod.onAuthStateChanged(e.auth,t=>n(Je(t))):()=>{}}const al=/^[a-z0-9](?:[a-z0-9_.]{1,18})[a-z0-9]$/,Ve=n=>String(n||"").trim().toLowerCase().replace(/^@/,"");function nt(n){const e=new Error(n);return e.code=n,e}async function bo(n){const{db:e,fsMod:t}=await H();return(await t.getDoc(t.doc(e,"usernames",Ve(n)))).exists()}async function bd(n,e,t){const{db:i,fsMod:a}=await H();await a.setDoc(a.doc(i,"usernames",n),{uid:e,email:t}),await a.setDoc(a.doc(i,"users",e),{username:n,displayName:n,email:vo(t)?"":t},{merge:!0})}async function af(n,e){const t=String(n||"").trim(),{auth:i,authMod:a}=await H();if(t.includes("@")){const c=await a.createUserWithEmailAndPassword(i,t,e),l=await xd(Je(c.user));return l&&await a.updateProfile(c.user,{displayName:l}),{...Je(c.user),name:l||Je(c.user).name,username:l}}const o=Ve(t);if(!al.test(o))throw nt("app/username-invalid");if(await bo(o))throw nt("app/username-taken");const s=await a.createUserWithEmailAndPassword(i,`${o}@${vd}`,e);try{await bd(o,s.user.uid,s.user.email),await a.updateProfile(s.user,{displayName:o})}catch(c){throw await s.user.delete().catch(()=>{}),(c==null?void 0:c.code)==="permission-denied"?nt("app/username-taken"):c}return{...Je(s.user),name:o,username:o}}async function of(n,e,t,i){const a=Ve(t);if(a===e)return a;if(!al.test(a))throw nt("app/username-invalid");if(await bo(a))throw nt("app/username-taken");const{db:o,fsMod:s}=await H();return await s.setDoc(s.doc(o,"usernames",a),{uid:n,email:i}),await s.setDoc(s.doc(o,"users",n),{username:a},{merge:!0}),e&&await s.deleteDoc(s.doc(o,"usernames",e)).catch(()=>{}),a}async function rf(n){const{auth:e,authMod:t}=await H();await t.verifyBeforeUpdateEmail(e.currentUser,n.trim())}async function sf(n,e,t){if(!n)return;const{db:i,fsMod:a}=await H(),o=a.doc(i,"usernames",n),s=await a.getDoc(o);s.exists()&&s.data().uid===e&&s.data().email!==t&&(await a.setDoc(o,{uid:e,email:t}),await a.setDoc(a.doc(i,"users",e),{email:vo(t)?"":t},{merge:!0}))}async function lf(n,e){const t=String(n||"").trim();let i=t;if(!t.includes("@")){const{db:c,fsMod:l}=await H(),h=await l.getDoc(l.doc(c,"usernames",Ve(t)));if(!h.exists())throw nt("auth/invalid-credential");i=h.data().email}const{auth:a,authMod:o}=await H(),s=await o.signInWithEmailAndPassword(a,i,e);return Je(s.user)}async function xd(n){const e=Ve((n.email||"ban").split("@")[0]).replace(/[^a-z0-9_.]/g,"").slice(0,14).replace(/^[._]+|[._]+$/g,"")||"ban",t=e.length<3?`${e}code`:e;for(let i=0;i<6;i++){const a=i===0?t:`${t}${Math.floor(100+Math.random()*900)}`;try{if(await bo(a))continue;return await bd(a,n.uid,n.authEmail||n.email),a}catch{}}return""}async function cf(n,{displayName:e,bio:t}){const{auth:i,authMod:a,db:o,fsMod:s}=await H();i.currentUser&&e&&await a.updateProfile(i.currentUser,{displayName:e}),await s.setDoc(s.doc(o,"users",n),{displayName:e,bio:t},{merge:!0})}async function hf(n){const{db:e,fsMod:t}=await H();await t.setDoc(t.doc(e,"orders",n.code),{...n,status:"pending",createdAt:t.serverTimestamp()})}async function uf(n){const{db:e,fsMod:t}=await H(),i=t.query(t.collection(e,"orders"),t.where("uid","==",n));return(await t.getDocs(i)).docs.map(o=>{var s,c;return{...o.data(),createdAt:((c=(s=o.data().createdAt)==null?void 0:s.toDate)==null?void 0:c.call(s).toISOString())||""}}).sort((o,s)=>s.createdAt.localeCompare(o.createdAt))}async function df(){const{auth:n,authMod:e}=await H(),t=new e.GoogleAuthProvider;t.setCustomParameters({prompt:"select_account"});const i=await e.signInWithPopup(n,t);return Je(i.user)}async function gf(n){const e=String(n||"").trim();let t=e;if(!e.includes("@")){const{db:o,fsMod:s}=await H(),c=await s.getDoc(s.doc(o,"usernames",Ve(e)));t=c.exists()?c.data().email:""}if(!t||vo(t))throw nt("auth/missing-email");const{auth:i,authMod:a}=await H();await a.sendPasswordResetEmail(i,t)}async function Pc(){const n=await H();n&&await n.authMod.signOut(n.auth)}async function mf(n){const{db:e,fsMod:t}=await H(),i=await t.getDoc(t.doc(e,"users",n));return i.exists()?i.data():null}async function Ec(n,e){const{db:t,fsMod:i}=await H(),{ownedCourseIds:a,...o}=e;e=o,await i.setDoc(i.doc(t,"users",n),{...e,updatedAt:i.serverTimestamp()},{merge:!0})}function pf(n){const e=(n==null?void 0:n.code)||"";return{"auth/email-already-in-use":"auth.errEmailInUse","auth/invalid-email":"auth.errInvalidEmail","auth/weak-password":"auth.errWeakPassword","auth/invalid-credential":"auth.errWrongLogin","auth/wrong-password":"auth.errWrongLogin","auth/user-not-found":"auth.errWrongLogin","auth/too-many-requests":"auth.errTooMany","auth/network-request-failed":"auth.errNetwork","auth/popup-closed-by-user":"auth.errPopupClosed","auth/cancelled-popup-request":"auth.errPopupClosed","auth/popup-blocked":"auth.errPopupBlocked","auth/unauthorized-domain":"auth.errDomain","auth/operation-not-allowed":"auth.errNotEnabled","app/username-taken":"auth.errUsernameTaken","app/username-invalid":"auth.errUsernameInvalid","permission-denied":"auth.errGeneric","auth/requires-recent-login":"auth.errRecentLogin","auth/missing-email":"auth.errNoEmail"}[e]||"auth.errGeneric"}async function jb(){const{auth:n,authMod:e}=await H();n.currentUser&&await e.sendEmailVerification(n.currentUser)}async function ff({kind:n,message:e,email:t,page:i,uid:a,username:o,name:s=""}){const{db:c,fsMod:l}=await H();await l.addDoc(l.collection(c,"feedback"),{kind:n,name:String(s||"").slice(0,60),message:String(e).slice(0,2e3),email:String(t||"").slice(0,120),page:String(i||"").slice(0,200),uid:a||"",username:o||"",status:"new",createdAt:l.serverTimestamp()})}async function yf(n,e){const{db:t,fsMod:i}=await H();await i.setDoc(i.doc(t,"leaderboard",n),{name:String(e.name||"").slice(0,60),username:String(e.username||"").slice(0,30),xp:Math.max(0,Math.round(e.xp||0)),weekXp:Math.max(0,Math.round(e.weekXp||0)),weekStart:e.weekStart||"",streak:Math.max(0,Math.round(e.streak||0)),updatedAt:i.serverTimestamp()})}async function vf(n){const{db:e,fsMod:t}=await H();await t.deleteDoc(t.doc(e,"leaderboard",n))}async function Pb(n="xp",e=100){const{db:t,fsMod:i}=await H(),a=await i.getDocs(i.query(i.collection(t,"leaderboard"),i.orderBy(n,"desc"),i.limit(e))),o=[];return a.forEach(s=>o.push({uid:s.id,...s.data()})),o}async function bf(n){var h;const{auth:e,authMod:t,db:i,fsMod:a}=await H(),o=e.currentUser;if(!o)throw Object.assign(new Error("not-signed-in"),{code:"auth/no-current-user"});const s=Date.parse(((h=o.metadata)==null?void 0:h.lastSignInTime)||"")||0;if(Date.now()-s>4.5*60*1e3)throw Object.assign(new Error("recent-login"),{code:"auth/requires-recent-login"});const c=o.uid,l=async y=>{const p=await a.getDocs(a.query(a.collection(i,y),a.where("uid","==",c)));await Promise.all(p.docs.map(d=>a.deleteDoc(d.ref).catch(()=>{})))};await Promise.all([l("course_notes"),l("course_comments"),l("course_progress")]).catch(()=>{}),await a.deleteDoc(a.doc(i,"leaderboard",c)).catch(()=>{}),n&&await a.deleteDoc(a.doc(i,"usernames",n)).catch(()=>{}),await a.deleteDoc(a.doc(i,"users",c)).catch(()=>{}),await t.deleteUser(o)}const xf="chicongnguyen.dev@gmail.com";async function kf(){const n=await H();if(!n)return null;const{db:e,fsMod:t}=n,i=async y=>{const p=await t.getDocs(t.collection(e,y)),d={};return p.forEach(v=>{const{updatedAt:x,...b}=v.data();d[v.id]=b}),d},[a,o,s,c]=await Promise.all([t.getDoc(t.doc(e,"cms","site")),i("cms_courses"),i("cms_posts"),i("cms_lessons")]),l={};for(const[y,p]of Object.entries(c))l[y.replace("__","/")]=p;const h=a.exists()?a.data():{};return delete h.updatedAt,{site:h,courses:o,posts:s,lessons:l}}async function Vi(n,e,t=!1){const{db:i,fsMod:a}=await H();await a.setDoc(a.doc(i,...n),{...e,updatedAt:a.serverTimestamp()},{merge:t})}async function ol(n){const{db:e,fsMod:t}=await H();await t.deleteDoc(t.doc(e,...n))}const xo=n=>JSON.parse(JSON.stringify(n)),Eb=(n,e)=>Vi(["cms","site"],{[n]:e},!0),Mb=n=>Vi(["cms","site"],xo(n)),Lb=(n,e)=>Vi(["cms_courses",n],xo(e)),Ab=n=>ol(["cms_courses",n]),Db=(n,e)=>Vi(["cms_posts",n],xo(e)),Bb=n=>ol(["cms_posts",n]),Ib=(n,e)=>Vi(["cms_lessons",n.replace("/","__")],xo(e)),Ob=n=>ol(["cms_lessons",n.replace("/","__")]);async function Rb(){const{db:n,fsMod:e}=await H();return(await e.getDocs(e.collection(n,"orders"))).docs.map(i=>{var a,o;return{...i.data(),createdAt:((o=(a=i.data().createdAt)==null?void 0:a.toDate)==null?void 0:o.call(a).toISOString())||""}}).sort((i,a)=>a.createdAt.localeCompare(i.createdAt))}async function Hb(n){const{db:e,fsMod:t}=await H(),i=t.writeBatch(e);i.update(t.doc(e,"orders",n.code),{status:"paid",paidAt:t.serverTimestamp()}),i.set(t.doc(e,"users",n.uid),{ownedCourseIds:t.arrayUnion(...(n.items||[]).map(a=>a.id))},{merge:!0}),await i.commit()}async function Vb(n){const{db:e,fsMod:t}=await H();await t.updateDoc(t.doc(e,"orders",n.code),{status:"cancelled"})}async function zb(){const{db:n,fsMod:e}=await H(),t=await e.getDocs(e.collection(n,"users")),i=[];return t.forEach(a=>{var s,c;const o=a.data();i.push({uid:a.id,username:o.username||"",displayName:o.displayName||"",email:o.email||"",bio:o.bio||"",xp:o.xp||0,streak:o.streak||0,lastActive:o.lastActive||"",solved:(o.solvedIds||[]).length,read:(o.readLessonIds||[]).length,ownedCourseIds:o.ownedCourseIds||[],locked:!!o.locked,lockReason:o.lockReason||"",updatedAt:((c=(s=o.updatedAt)==null?void 0:s.toMillis)==null?void 0:c.call(s))||0})}),i}async function Fb(n,e){const{db:t,fsMod:i}=await H();await i.setDoc(i.doc(t,"users",n),{ownedCourseIds:e},{merge:!0})}async function qb(n,e,t=""){const{db:i,fsMod:a}=await H();await a.setDoc(a.doc(i,"users",n),{locked:e,lockReason:e?t:""},{merge:!0})}async function Gb(){const{db:n,fsMod:e}=await H(),t=await e.getDocs(e.query(e.collection(n,"feedback"),e.orderBy("createdAt","desc"),e.limit(300))),i=[];return t.forEach(a=>{var s,c;const o=a.data();i.push({id:a.id,...o,createdAt:((c=(s=o.createdAt)==null?void 0:s.toMillis)==null?void 0:c.call(s))||0})}),i}async function Wb(n,e){const{db:t,fsMod:i}=await H();await i.updateDoc(i.doc(t,"feedback",n),{status:e})}async function Kb(n){const{db:e,fsMod:t}=await H();await t.deleteDoc(t.doc(e,"feedback",n))}async function $b(n){const{db:e,fsMod:t}=await H();await(async a=>{const o=await t.getDocs(t.query(t.collection(e,a),t.where("uid","==",n.uid)));await Promise.all(o.docs.map(s=>t.deleteDoc(s.ref)))})("course_comments").catch(()=>{}),await t.deleteDoc(t.doc(e,"leaderboard",n.uid)).catch(()=>{}),n.username&&await t.deleteDoc(t.doc(e,"usernames",n.username)).catch(()=>{}),await t.deleteDoc(t.doc(e,"users",n.uid))}const Ub=["Tất cả","Web Frontend","JavaScript & React","Python & AI","Thuật toán","Backend & Firebase"],Mc=[{id:"web-basic-01",title:"Web Basic Thực Chiến: HTML5, CSS3 & Responsive",shortDesc:"Tự tay dựng 5 giao diện thực tế từ con số 0, làm chủ Flexbox, Grid và tư duy chia layout.",category:"Web Frontend",level:"Cơ bản",duration:"14 giờ",lessons:36,students:4820,rating:4.9,price:0,originalPrice:0,tag:"Miễn phí",accent:"from-sky-500 to-cyan-400",instructor:"Ông Bạn Chí Code",languageId:"htmlcss",highlights:["Nắm chắc cấu trúc Semantic HTML chuẩn SEO","Thành thạo CSS Flexbox, Grid và Responsive mọi màn hình","Hoàn thiện Portfolio cá nhân & đưa lên GitHub Pages"],syllabus:[{module:"Chương 1: Khởi động cùng HTML5 chuẩn chỉnh",items:["Cấu trúc trang web & DevTools","Thẻ ngữ nghĩa & Biểu mẫu Form","Thực hành: Trang hồ sơ cá nhân"]},{module:"Chương 2: Làm chủ CSS Layout & Flexbox",items:["Box Model không còn nhầm lẫn","Flexbox cho thanh điều hướng & Card","CSS Grid cho bố cục phức tạp"]},{module:"Chương 3: Responsive & Triển khai thực tế",items:["Media Queries chuẩn Mobile-first","Hiệu ứng mượt với Transition","Deploy miễn phí lên GitHub Pages"]}]},{id:"js-core-02",title:"JavaScript Từ Bản Chất Đến Làm Dự Án",shortDesc:"Hiểu sâu ES6+, DOM, Async/Await, Fetch API và tư duy giải quyết vấn đề thông qua 45 bài code chấm tự động.",category:"JavaScript & React",level:"Cơ bản - Trung cấp",duration:"22 giờ",lessons:54,students:3910,rating:4.9,price:0,originalPrice:0,tag:"Miễn phí",accent:"from-amber-400 to-orange-500",instructor:"Ông Bạn Chí Code",languageId:"javascript",highlights:["Hiểu bản chất Scope, Closure, Event Loop không học vẹt","Xử lý mảng/object mượt mà với map, filter, reduce","Thực chiến xây ứng dụng quản lý chi tiêu & gọi API thật"],syllabus:[{module:"Chương 1: Nền tảng & Tư duy logic JS",items:["Biến, Kiểu dữ liệu & Ép kiểu","Hàm, Arrow Function & Scope","Mảng & Phương thức xử lý dữ liệu"]},{module:"Chương 2: Tương tác DOM & Sự kiện",items:["Truy vấn & Thao tác DOM hiệu quả","Event Delegation & Validation","Lưu trữ dữ liệu với LocalStorage"]},{module:"Chương 3: Bất đồng bộ & Dự án cuối khóa",items:["Promise, Async/Await dễ hiểu","Gọi REST API & xử lý lỗi","Dự án: App Quản lý Công việc Pro"]}]},{id:"react-tailwind-pro-03",title:"ReactJS + Tailwind CSS + Vite Pro: Dựng Hệ Thống Thật",shortDesc:"Lộ trình toàn diện xây dựng ứng dụng SPA tốc độ cao, kiến trúc Component chuẩn sạch, kết nối Firebase.",category:"JavaScript & React",level:"Trung cấp",duration:"34 giờ",lessons:78,students:2450,rating:5,price:79e4,originalPrice:129e4,tag:"Bán chạy",accent:"from-sky-500 to-indigo-500",instructor:"Ông Bạn Chí Code",languageId:"javascript",highlights:["Tư duy chia Component, Custom Hooks & State Management","Thiết kế UI chuẩn Dribbble bằng Tailwind CSS & Dark Mode","Tích hợp Authentication, Firestore & triển khai Production"],syllabus:[{module:"Chương 1: Kiến trúc React hiện đại với Vite",items:["JSX, Props & State tư duy một chiều","useEffect đúng cách không bị vòng lặp","Custom Hooks tái sử dụng logic"]},{module:"Chương 2: UI/UX chuyên nghiệp với Tailwind CSS",items:["Design Token & Dark Mode mượt mà","Modal, Drawer, Toast không cần thư viện nặng","Tối ưu Responsive & Hiệu năng render"]},{module:"Chương 3: Fullstack cùng Firebase",items:["Đăng nhập Google / Email với Auth","CRUD dữ liệu thời gian thực Firestore","Build & Deploy tối ưu SEO"]}]},{id:"python-ai-04",title:"Python Thực Chiến: Tự Động Hóa & Nhập Môn AI Agent",shortDesc:"Học Python từ đầu theo hướng ứng dụng: xử lý file, crawl dữ liệu, viết script tự động và gọi LLM API.",category:"Python & AI",level:"Cơ bản - Trung cấp",duration:"26 giờ",lessons:62,students:1980,rating:4.9,price:69e4,originalPrice:109e4,tag:"Pro",accent:"from-emerald-400 to-teal-500",instructor:"Ông Bạn Chí Code",languageId:"python",highlights:["Nắm vững cấu trúc dữ liệu List, Dict, Set & OOP trong Python","Tự viết tool xử lý Excel, PDF, đổi tên file hàng loạt","Xây dựng trợ lý AI cá nhân chạy cục bộ với Python Engine"],syllabus:[{module:"Chương 1: Python cốt lõi nhanh & gọn",items:["Cú pháp sạch chuẩn PEP8","List Comprehension & Lambda","Xử lý ngoại lệ & Module hóa"]},{module:"Chương 2: Tự động hóa công việc hàng ngày",items:["Đọc ghi CSV, JSON, Excel tự động","Gọi API & thu thập dữ liệu web","Lập lịch chạy script thông minh"]},{module:"Chương 3: Xây dựng AI Assistant cơ bản",items:["Kết nối API mô hình ngôn ngữ","Quản lý ngữ cảnh & Prompt động","Đóng gói công cụ desktop"]}]},{id:"dsa-cpp-05",title:"Cấu Trúc Dữ Liệu & Giải Thuật Với C++ (Luyện Phỏng Vấn)",shortDesc:"Gỡ rối tư duy thuật toán qua hình ảnh trực quan, 80+ bài tập chia cấp độ từ Easy đến Hard.",category:"Thuật toán",level:"Trung cấp - Nâng cao",duration:"30 giờ",lessons:70,students:1640,rating:4.8,price:59e4,originalPrice:95e4,tag:"Pro",accent:"from-violet-500 to-fuchsia-500",instructor:"Ông Bạn Chí Code",languageId:"cpp",highlights:["Đánh giá độ phức tạp Big-O không còn mơ hồ","Làm chủ Two Pointers, Sliding Window, Hash Map, BFS/DFS","Bộ đề phỏng vấn thực tế tại các công ty công nghệ"],syllabus:[{module:"Chương 1: Phân tích Big-O & STL C++",items:["Vector, Unordered Map, Set, Priority Queue","Kỹ thuật Hai con trỏ & Cửa sổ trượt","Sắp xếp & Tìm kiếm nhị phân"]},{module:"Chương 2: Cấu trúc dữ liệu cốt lõi",items:["Linked List, Stack & Queue","Cây nhị phân & Đệ quy","Đồ thị: BFS, DFS & Đường đi ngắn nhất"]},{module:"Chương 3: Quy hoạch động & Thực chiến",items:["Tư duy chia nhỏ bài toán DP","Giải 15 bài LeetCode kinh điển","Chiến thuật trả lời phỏng vấn live coding"]}]},{id:"firebase-fullstack-06",title:"Xây Dựng Web App Fullstack Với Java & Spring / REST API",shortDesc:"Thiết kế hệ thống Backend chuẩn doanh nghiệp, bảo mật JWT, phân quyền và quản lý cơ sở dữ liệu.",category:"Backend & Firebase",level:"Nâng cao",duration:"28 giờ",lessons:64,students:1290,rating:4.9,price:89e4,originalPrice:145e4,tag:"Mới nhất",accent:"from-rose-500 to-orange-500",instructor:"Ông Bạn Chí Code",languageId:"java",highlights:["Thành thạo lập trình hướng đối tượng (OOP) chuẩn Java","Thiết kế RESTful API chuẩn sạch, dễ mở rộng","Xác thực người dùng, phân quyền & triển khai Docker"],syllabus:[{module:"Chương 1: Java OOP & Collection Framework",items:["4 tính chất OOP qua bài toán thật","Stream API & Optional","Xử lý ngoại lệ & Generic"]},{module:"Chương 2: Xây dựng REST API thực tế",items:["Kiến trúc Controller - Service - Repository","Kết nối Database & Validation","Xác thực JWT & Phân quyền Role"]},{module:"Chương 3: Kiểm thử & Triển khai",items:["Unit Test cơ bản","Tối ưu truy vấn & Logging","Đóng gói hệ thống lên Cloud"]}]}];let ti=null;function wf(n){ti=n}const _f={title:"",shortDesc:"",category:"Web Frontend",level:"Cơ bản",duration:"10 giờ",lessons:10,students:0,rating:5,price:0,originalPrice:0,tag:"Mới nhất",accent:"from-sky-500 to-cyan-400",instructor:"Ông Bạn Chí Code",languageId:"javascript",highlights:[],syllabus:[]};function gi({includeDeleted:n=!1}={}){const e=Mc.map((i,a)=>({order:a,...i,...(ti==null?void 0:ti[i.id])||{},id:i.id,builtin:!0})),t=Object.entries(ti||{}).filter(([i])=>!Mc.some(a=>a.id===i)).map(([i,a])=>({..._f,order:100,...a,id:i}));return[...e,...t].filter(i=>n||!i.deleted).sort((i,a)=>(i.order??0)-(a.order??0))}const Cf=`---
title: Viết README sao cho người ta muốn mở dự án của bạn
description: Code hay mà README trống thì ít ai bấm vào xem. Công thức 7 phần, ví dụ trước và sau, kèm công cụ tạo README ngay trong bài.
date: 2026-12-31
tags: [Git & GitHub, Mẹo học]
cover: amber
---

Bạn làm xong một con game, đẩy lên GitHub rồi gửi link cho bạn bè. Họ bấm vào và thấy một danh sách file: \`main.py\`, \`utils.py\`, \`test2.py\`. Không ai biết đây là gì, chạy ra sao. Họ đóng tab.

Code của bạn không dở. Nó chỉ thiếu một lời chào. Lời chào đó tên là **README**.

## README là gì?

README là file \`README.md\` đặt ở thư mục gốc của dự án. Khi ai đó mở repo, GitHub tự hiện nội dung file này ngay bên dưới danh sách file. Đuôi \`.md\` là **Markdown**, cách viết chữ có định dạng rất đơn giản: \`#\` là tiêu đề, \`-\` là gạch đầu dòng, \`**đậm**\` là in đậm.

Hãy coi README như **tờ giấy dán trên hộp đồ chơi**. Trước khi mở hộp, người ta muốn biết bên trong là gì, chơi thế nào, cần thêm pin không.

README phục vụ ba người:

- **Người lạ** ghé qua, chỉ cho bạn vài giây để hiểu dự án.
- **Bạn cùng nhóm**, cần chạy được code mà không phải nhắn hỏi.
- **Chính bạn** sáu tháng nữa, khi đã quên sạch mình từng làm gì.

## Trước và sau

Đây là README hay gặp nhất:

\`\`\`text title="README.md (trước)"
# game
game python cua minh
\`\`\`

Còn đây là cùng dự án đó, thêm khoảng mười phút viết:

\`\`\`text title="README.md (sau)"
# Rắn Săn Mồi

Game rắn săn mồi viết bằng Python, có bảng kỷ lục
và ba mức độ khó.

![Màn hình chơi game](anh/choi-game.png)

## Chạy thử

Cần có Python 3.10 trở lên.

~~~bash
git clone https://github.com/ten-ban/ran-san-moi.git
cd ran-san-moi
pip install pygame
python main.py
~~~

## Cách chơi

- Phím mũi tên: đổi hướng
- Phím P: tạm dừng
\`\`\`

Code không đổi dòng nào, nhưng dự án thứ hai trông đáng để thử hơn hẳn.

## Công thức 7 phần

Không có mẫu nào đúng cho mọi dự án. Bảy phần dưới đây xếp theo thứ tự người đọc cần, ba phần đầu là bắt buộc.

### 1. Tên và một câu giới thiệu

Một câu nói được **nó là gì** và **dành cho ai**. Thử đọc to cho một người không biết code. Nếu họ hỏi lại "là sao?" thì viết lại.

| Chưa rõ | Rõ hơn |
| --- | --- |
| "Dự án cuối khóa của mình" | "Web tính điểm trung bình môn cho học sinh cấp 2" |
| "App dùng React, Tailwind, Vite" | "Sổ ghi việc cần làm, dùng được cả khi mất mạng" |

### 2. Ảnh hoặc link xem thử

Một tấm ảnh thuyết phục nhanh hơn ba đoạn văn. Có bản chạy trên mạng thì đặt link ngay trên cùng. Chưa có thì làm theo bài [đưa website lên GitHub Pages](#/blog/dua-website-len-github-pages).

### 3. Cách cài và chạy

Viết từng lệnh theo đúng thứ tự, kể cả bước bạn thấy "ai chẳng biết". Ghi rõ cần cài sẵn gì, phiên bản bao nhiêu.

> [!TIP]
> Cách kiểm tra tốt nhất: clone dự án vào một thư mục mới và chỉ làm đúng những gì README viết. Vướng ở đâu thì README thiếu ở đó. Nhờ một người bạn thử trên máy họ thì càng tốt.

### 4. Cách dùng

Phím bấm, các bước chính, một ví dụ nhập vào và kết quả ra. Phần mềm cần đăng nhập thì tạo tài khoản dùng thử riêng.

> [!WARN]
> Đừng bao giờ ghi mật khẩu thật hay khóa API vào README. Repo công khai thì cả thế giới đọc được. Lỡ ghi rồi thì đổi khóa ngay, xem [cẩm nang cứu hộ Git](#/ly-thuyet/git/cuu-ho).

### 5. Bạn học được gì

Phần này ít người viết mà lại rất đáng viết, nhất là khi dự án nằm trong hồ sơ xin học hay xin việc. Vài dòng là đủ: vì sao bạn làm, chỗ khó nhất là gì, bạn giải quyết ra sao, định làm gì tiếp.

### 6. Lời cảm ơn

Làm nhóm thì ghi tên và link của từng người. Có dùng hình ảnh, nhạc, hay làm theo video hướng dẫn thì ghi nguồn. Ghi nguồn không làm bạn kém giỏi đi, nó cho thấy bạn tử tế.

### 7. Giấy phép

Giấy phép cho người khác biết họ được làm gì với code của bạn. Không có giấy phép thì mặc định bạn giữ bản quyền, người khác xem được nhưng không có quyền tự ý dùng lại. Muốn cho mọi người dùng thoải mái, nhiều dự án chọn **MIT**. Trang [choosealicense.com](https://choosealicense.com) giải thích từng loại bằng lời dễ hiểu. Chọn xong thì thêm file \`LICENSE\` vào thư mục gốc và ghi tên giấy phép trong README.

## Tạo README của bạn ngay tại đây

Bấm **Sửa code**, điền thông tin dự án rồi bấm **Chạy thử**. Copy phần kết quả vào file \`README.md\`.

\`\`\`js title="tao-readme.js" run
const duAn = {
  ten: "Rắn Săn Mồi",
  gioiThieu: "Game rắn săn mồi viết bằng Python, có bảng kỷ lục.",
  linkXemThu: "",                    // có thì dán link vào
  anh: "anh/choi-game.png",
  canCo: "Python 3.10 trở lên",
  lenhChay: ["pip install pygame", "python main.py"],
  cachDung: ["Phím mũi tên: đổi hướng", "Phím P: tạm dừng"],
  hocDuoc: "Mình học được cách dùng vòng lặp game và lưu điểm ra file.",
  camOn: ["Âm thanh lấy từ freesound.org"],
  giayPhep: "MIT",
};

function taoReadme(d) {
  const phan = [\`# \${d.ten}\`, d.gioiThieu];
  const muc = (tieuDe, noiDung) => noiDung && phan.push(\`## \${tieuDe}\`, noiDung);
  const gach = (ds) => ds.map((x) => \`- \${x}\`).join("\\n");

  if (d.linkXemThu) phan.push(\`[Xem thử tại đây](\${d.linkXemThu})\`);
  if (d.anh) phan.push(\`![Ảnh \${d.ten}](\${d.anh})\`);
  muc("Chạy thử", \`Cần có: \${d.canCo}\\n\\n~~~bash\\n\${d.lenhChay.join("\\n")}\\n~~~\`);
  muc("Cách dùng", gach(d.cachDung));
  muc("Mình học được gì", d.hocDuoc);
  muc("Cảm ơn", gach(d.camOn));
  muc("Giấy phép", d.giayPhep);
  return phan.join("\\n\\n");
}

console.log(taoReadme(duAn));
\`\`\`

Công cụ chỉ dựng khung. Phần khiến người ta nhớ dự án của bạn vẫn là những câu bạn tự viết.

## Thêm khi dự án lớn hơn

- **Mục lục**: khi README dài quá hai màn hình. GitHub cũng tự tạo sẵn một mục lục từ các tiêu đề.
- **Huy hiệu (badge)**: những nhãn nhỏ cho biết phiên bản, bài kiểm thử có qua không. Tạo ở [shields.io](https://shields.io). Ba cái là đẹp, mười cái là rối.
- **Cách đóng góp**: khi muốn người khác cùng làm. Ghi cách báo lỗi, cách mở Pull Request, hoặc tách ra file \`CONTRIBUTING.md\`.
- **Cách chạy kiểm thử**: một lệnh là đủ, giúp người khác tin rằng sửa xong không làm hỏng chỗ khác.

## Năm lỗi hay gặp

| Lỗi | Sửa |
| --- | --- |
| Ảnh không hiện | dùng đường dẫn tương đối như \`anh/demo.png\`, không dùng \`C:\\Users\\...\` |
| Lệnh cài đã cũ | sửa cách chạy thì sửa README trong cùng commit |
| Kể lể công nghệ ngay đầu bài | nói nó giúp được gì trước, công nghệ để sau |
| Một khối chữ dày đặc | chia tiêu đề, gạch đầu dòng, câu ngắn |
| Để nguyên README mẫu của công cụ tạo dự án | xóa đi, viết lại từ câu giới thiệu |

## Viết tiếng Việt hay tiếng Anh?

Tùy người đọc. Bài tập lớp, công cụ cho người Việt thì tiếng Việt là hợp lý nhất. Muốn lập trình viên nước ngoài dùng hoặc góp code thì viết tiếng Anh. Muốn cả hai, làm thêm file \`README.en.md\` rồi đặt link ở đầu README chính.

## Bắt tay làm luôn

Mở dự án gần nhất của bạn và tự hỏi ba câu:

1. Người lạ đọc 10 giây có biết nó làm gì không?
2. Bạn cùng lớp có tự chạy được không?
3. Có tấm ảnh nào không?

Câu nào trả lời "không" thì sửa câu đó trước. Hai mươi phút hôm nay đáng giá hơn một README hoàn hảo mà bạn cứ hẹn mãi.

Viết xong thì commit cho đúng kiểu nhé: \`docs: viết lại README\`. Chưa rõ vì sao lại là \`docs\`, xem bài [viết commit message cho người đọc](#/ly-thuyet/git/commit-message).

---

*Bài viết lấy cảm hứng từ* [How to Write a Good README File for Your GitHub Project](https://www.freecodecamp.org/news/how-to-write-a-good-readme-file/) *của Hillary Nyakundi trên freeCodeCamp.*
`,Tf=`---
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
`,Sf=`---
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
`,Nf=`---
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
`,jf=`---
title: "Git trong nhóm: phần khó nhất không nằm ở câu lệnh"
description: Thuộc hết lệnh Git mà nhóm vẫn rối? Bảy nguyên tắc của người dẫn nhóm, và bộ luật tối thiểu dùng được ngay từ ngày mai.
date: 2026-12-30
tags: [Git & GitHub, Làm việc nhóm]
cover: violet
---

Gần như ai học Git cũng bắt đầu bằng danh sách lệnh: \`add\`, \`commit\`, \`push\`, \`pull\`. Học một buổi là xong. Thế mà vào làm nhóm vẫn loạn: người này đè bài người kia, đêm trước hạn nộp ngồi gỡ conflict, web hỏng mà không biết do ai.

Lý do là Git chỉ là công cụ. Cái nhóm thiếu là **thỏa thuận với nhau về cách dùng nó**. Dưới đây là bảy nguyên tắc mình cho là đáng giữ nhất, dù nhóm bạn là ba học sinh làm bài tập hay một đội lập trình đi làm.

## 1. Nhánh main là lời hứa

\`main\` là lời hứa: *"Lấy bản này về, chắc chắn chạy được."* Khi lời hứa còn giữ, ai cũng yên tâm bắt đầu việc mới từ đó. Khi \`main\` hỏng, cả nhóm dừng lại cùng lúc.

Vì vậy đừng để ai push thẳng vào \`main\`, **kể cả trưởng nhóm**. Trưởng nhóm mà phá luật "vì gấp quá" thì tuần sau luật không còn nữa. Tốt nhất là bật khóa nhánh trên GitHub để máy giữ luật thay người.

## 2. Nhánh sống càng lâu, gộp càng đau

Một nhánh làm hai ngày thì \`main\` mới thay đổi chút ít. Một nhánh làm ba tuần thì \`main\` đã là một dự án khác. Conflict lớn thường bắt nguồn từ **chia việc quá to**, chứ ít khi do Git.

Khi nhận một việc nghe chừng cả tuần, hãy cắt nhỏ:

- giao diện trước, chưa cần nút chạy thật,
- rồi phần xử lý,
- rồi phần báo lỗi.

Mỗi mẩu một PR, gộp được ngay khi xong.

## 3. Người viết PR phải phục vụ người đọc PR

Bạn viết code ba tiếng, người duyệt chỉ có mười phút. Mô tả càng mơ hồ thì họ càng dễ bấm duyệt cho qua, và lúc đó review chỉ còn là thủ tục.

Ba câu là đủ: *làm gì, vì sao, kiểm tra bằng cách nào*. Sửa giao diện thì thêm ảnh. Trước khi mời người khác, tự đọc lại PR của mình một lượt.

## 4. Review là để dạy nhau

Nhóm yếu dùng review để bắt bẻ. Nhóm mạnh dùng review để người mới học nhanh hơn và để không phần nào chỉ một người hiểu.

> "Chỗ này sai." khác rất xa với "Danh sách rỗng thì dòng này bị lỗi, bạn thử xem?"

Câu thứ hai chỉ ra vấn đề, cho cách kiểm tra lại, và người nhận vẫn muốn mở PR tiếp theo. Cũng đừng ngâm PR của bạn mình: để hai ngày không ai xem thì người ta sẽ dồn việc, PR lại to ra, và quay về nguyên tắc số 2.

## 5. Lịch sử commit là lá thư gửi người gác đêm

Hãy tưởng tượng 11 giờ đêm, trang web hỏng, một người mở \`git log\` tìm nguyên nhân. Họ thấy mười dòng "update", "fix", "fix tiếp". Họ phải đọc từng dòng code.

Nếu họ thấy \`perf(anh): chỉ tải ảnh khi cuộn tới\` ngay trước giờ ảnh biến mất, họ biết phải nhìn vào đâu. Quy ước \`feat\`, \`fix\`, \`docs\` trông có vẻ hình thức, nhưng nó mua lại rất nhiều thời gian lúc bạn mệt nhất.

## 6. Có quyền xóa lịch sử không có nghĩa là nên xóa

\`git push -f\` và \`rebase\` là đồ nghề tốt **trên nhánh của riêng bạn**. Trên nhánh chung, chúng làm bài của người khác biến mất.

Đã lên nhánh chung rồi thì dùng \`git revert\`: thêm một commit đảo ngược, ai cũng thấy chuyện gì đã xảy ra. Thừa nhận sai lầm công khai trong lịch sử tốt hơn giấu nó đi.

## 7. Quy trình phải nhỏ hơn nhóm

Rất nhiều nhóm ba người chép nguyên Git Flow: \`main\`, \`develop\`, \`feature\`, \`release\`, \`hotfix\`. Rồi mỗi lần sửa một chữ phải gộp qua ba nhánh, sau hai tuần ai cũng chán và bỏ hết.

Git Flow hợp với phần mềm **phát hành theo phiên bản**, như app hay game có bản 1.0, 1.1. Với website cập nhật liên tục, một nhánh \`main\` cộng các nhánh ngắn là đủ. Chính tác giả Git Flow cũng [khuyên như vậy](https://nvie.com/posts/a-successful-git-branching-model/) từ năm 2020.

> [!TIP]
> Chỉ thêm luật khi nhóm đã vấp đúng vấn đề mà luật đó giải quyết. Luật thêm "cho chuyên nghiệp" là luật bị quên đầu tiên.

## Bộ luật tối thiểu cho ngày mai

1. Không push thẳng vào \`main\`.
2. Một việc, một nhánh, một PR.
3. Trước khi tạo nhánh: về \`main\` và \`git pull\`.
4. PR có một người khác duyệt, trả lời trong ngày.
5. Commit viết theo mẫu \`loại: mô tả\`.
6. Có conflict thì hỏi người viết đoạn kia.
7. Mật khẩu, khóa API không bao giờ vào Git. Lỡ rồi thì đổi khóa trước, dọn sau.

Bảy dòng, dán lên đầu nhóm chat là chạy được.

## Khi có chuyện, hỏi "vì sao" trước "ai"

Sẽ có ngày ai đó làm hỏng \`main\`. Câu hỏi đầu tiên của người dẫn nhóm nên là *"Vì sao quy trình để chuyện này lọt qua?"*. Hỏi "ai làm" trước thì lần sau người ta sẽ giấu. Hỏi "vì sao" thì lần sau nhóm có thêm một chốt chặn.

Git giữ lịch sử của code. Còn cách nhóm đối xử với nhau lúc code hỏng mới quyết định nhóm có đi xa được không.

---

Muốn học từng lệnh với ví dụ cụ thể? Mình đã soạn 11 bài [Git & làm việc nhóm](#/ly-thuyet/git), từ commit đầu tiên đến bài thực chiến ba người, có cả [cẩm nang cứu hộ khi lỡ tay](#/ly-thuyet/git/cuu-ho). Rủ cả nhóm học chung nhé!
`,Pf=`---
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
`,Ef=`---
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
`;function kd(n){const e=n.replace(/\r\n/g,`
`),t=e.match(/^---\n([\s\S]*?)\n---\n?/);if(!t)return{data:{},body:e};const i={};for(const a of t[1].split(`
`)){const o=a.match(/^([\w-]+)\s*:\s*(.*)$/);if(!o)continue;let s=o[2].trim();s.startsWith("[")&&s.endsWith("]")?s=s.slice(1,-1).split(",").map(c=>c.trim().replace(/^["']|["']$/g,"")).filter(Boolean):(s=s.replace(/^["']|["']$/g,""),/^\d+$/.test(s)&&(s=Number(s))),i[o[1]]=s}return{data:i,body:e.slice(t[0].length)}}function Mf(n){return String(n).normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/đ/g,"d").replace(/Đ/g,"D").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")}const Lc={TIP:"tip",NOTE:"note",WARN:"warn",WARNING:"warn",INFO:"note"};function Qa(n){const e=n.replace(/\r\n/g,`
`).split(`
`),t=[];let i=0;const a=o=>!o||!o.trim();for(;i<e.length;){const o=e[i];if(a(o)){i++;continue}const s=o.match(/^```\s*([\w+#-]*)\s*(.*)$/);if(s){const d=(s[1]||"text").toLowerCase(),v=s[2]||"",x=(v.match(/title="([^"]*)"/)||[])[1]||"",b=/\brun\b/.test(v),P=/\bpreview\b/.test(v),m=[];for(i++;i<e.length&&!/^```\s*$/.test(e[i]);)m.push(e[i++]);i++,t.push({type:"code",lang:d,title:x,run:b,preview:P,code:m.join(`
`)});continue}const c=o.match(/^(#{1,4})\s+(.*)$/);if(c){const d=c[2].trim();t.push({type:"heading",level:c[1].length,text:d,id:Mf(d)}),i++;continue}if(/^(-{3,}|\*{3,})\s*$/.test(o)){t.push({type:"hr"}),i++;continue}const l=o.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)\s*$/);if(l){t.push({type:"image",alt:l[1],src:l[2],caption:l[3]||l[1]}),i++;continue}if(/^>\s?/.test(o)){const d=[];for(;i<e.length&&/^>\s?/.test(e[i]);)d.push(e[i++].replace(/^>\s?/,""));const v=d[0].match(/^\[!(\w+)\]\s*(.*)$/);if(v&&Lc[v[1].toUpperCase()]){const x=[v[2],...d.slice(1)].filter(b=>b!==void 0);t.push({type:"callout",variant:Lc[v[1].toUpperCase()],blocks:Qa(x.join(`
`))})}else t.push({type:"quote",blocks:Qa(d.join(`
`))});continue}if(/^\|.*\|\s*$/.test(o)&&i+1<e.length&&/^\|[\s:|-]+\|\s*$/.test(e[i+1])){const d=b=>b.trim().replace(/^\||\|$/g,"").split(new RegExp("(?<!\\\\)\\|")).map(P=>P.trim().replace(/\\\|/g,"|")),v=d(o);i+=2;const x=[];for(;i<e.length&&/^\|.*\|\s*$/.test(e[i]);)x.push(d(e[i++]));t.push({type:"table",head:v,rows:x});continue}const h=o.match(/^\s*[-*]\s+(.*)$/),y=o.match(/^\s*\d+[.)]\s+(.*)$/);if(h||y){const d=!!y,v=[],x=d?/^\s*\d+[.)]\s+(.*)$/:/^\s*[-*]\s+(.*)$/;for(;i<e.length;){const b=e[i].match(x);if(b)v.push(b[1]),i++;else if(!a(e[i])&&/^\s{2,}\S/.test(e[i])&&v.length)v[v.length-1]+=" "+e[i].trim(),i++;else break}t.push({type:d?"ol":"ul",items:v});continue}const p=[];for(;i<e.length&&!a(e[i])&&!/^(```|#{1,4}\s|>\s?|\s*[-*]\s+|\s*\d+[.)]\s+|\|.*\|\s*$|(-{3,})\s*$)/.test(e[i]);)p.push(e[i++].trim());p.length?t.push({type:"p",text:p.join(" ")}):i++}return t}function Qb(n){const e=[],t=/(`[^`]+`)|(\*\*[^*]+\*\*)|(\*[^*\s][^*]*\*)|(\[[^\]]+\]\([^)\s]+\))/g;let i=0,a;for(;a=t.exec(n);){a.index>i&&e.push({t:"text",v:n.slice(i,a.index)});const o=a[0];if(a[1])e.push({t:"code",v:o.slice(1,-1)});else if(a[2])e.push({t:"strong",v:o.slice(2,-2)});else if(a[3])e.push({t:"em",v:o.slice(1,-1)});else if(a[4]){const s=o.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);e.push({t:"link",v:s[1],href:s[2]})}i=a.index+o.length}return i<n.length&&e.push({t:"text",v:n.slice(i)}),e}function wd(n){const e=n.replace(/```[\s\S]*?```/g," ").split(/\s+/).filter(Boolean).length;return Math.max(1,Math.round(e/200))}function _d(n){return n.filter(e=>e.type==="heading"&&e.level>=2&&e.level<=3)}const Lf=Object.assign({"./blog/cach-viet-readme-hay.vi.md":Cf,"./blog/doc-thong-bao-loi-khong-con-so.en.md":Tf,"./blog/doc-thong-bao-loi-khong-con-so.vi.md":Sf,"./blog/dua-website-len-github-pages.vi.md":Nf,"./blog/git-lam-viec-nhom.vi.md":jf,"./blog/nen-hoc-ngon-ngu-lap-trinh-nao-truoc.en.md":Pf,"./blog/nen-hoc-ngon-ngu-lap-trinh-nao-truoc.vi.md":Ef}),et={};for(const[n,e]of Object.entries(Lf)){const t=n.match(/\/([^/]+)\.(vi|en)\.md$/);if(!t)continue;const{data:i,body:a}=kd(e);et[t[1]]=et[t[1]]||{},et[t[1]][t[2]]={data:i,body:a}}let rl={},mi={};function Af(n,e,t,i,a={}){const o=Qa(i||"");return{slug:n,locale:e,title:t.title||n,description:t.description||"",date:String(t.date||""),tags:Array.isArray(t.tags)?t.tags:t.tags?String(t.tags).split(",").map(s=>s.trim()).filter(Boolean):[],cover:a.cover||t.cover||"sky",image:a.image||t.image||"",featured:a.featured??(t.featured==="true"||t.featured===!0),readMinutes:wd(i||""),blocks:o,headings:_d(o)}}function Df(n){var a,o,s,c;const e=rl[n];if(e)return{slug:n,source:"cms",...e};const t=et[n];if(!t)return null;const i=l=>l?{title:l.data.title||"",description:l.data.description||"",date:String(l.data.date||""),tags:l.data.tags||[],body:l.body}:null;return{slug:n,source:"file",hidden:!1,draft:!1,featured:((a=t.vi)==null?void 0:a.data.featured)==="true"||((o=t.vi)==null?void 0:o.data.featured)===!0,cover:((s=t.vi)==null?void 0:s.data.cover)||"sky",image:((c=t.vi)==null?void 0:c.data.image)||"",vi:i(t.vi),en:i(t.en)}}function Bf(){return Array.from(new Set([...Object.keys(et),...Object.keys(rl)]))}function Cd(){var n,e,t,i;mi={};for(const a of Bf()){const o=Df(a);if(!(!o||o.hidden||o.draft||o.deleted)&&!(o.source==="file"&&(((n=et[a].vi)==null?void 0:n.data.draft)==="true"||((e=et[a].vi)==null?void 0:e.data.draft)===!0))){mi[a]={};for(const s of["vi","en"])((t=o[s])!=null&&t.title||(i=o[s])!=null&&i.body)&&(mi[a][s]=Af(a,s,o[s],o[s].body,{cover:o.cover,image:o.image,featured:o.featured}))}}}Cd();function If(n){rl=n||{},Cd()}function Td(n,e){const t=n[e]||n.vi||n.en;return t?{...t,fallback:t.locale!==e}:null}function Of(n){return Object.values(mi).map(e=>Td(e,n)).filter(Boolean).sort((e,t)=>t.featured-e.featured||t.date.localeCompare(e.date))}function Xb(n,e){const t=mi[n];return t?Td(t,e):null}const Rf=`---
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
`,Hf=`---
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
`,Vf='---\ntitle: Variables, data types & input with cin\nsummary: Declare typed variables, read keyboard input and do calculations.\nconcept: variables\nminutes: 7\n---\n\n## Declaring variables: type + name\n\nUnlike Python, C++ makes you write the **data type** before the name. Each box holds one kind of thing:\n\n```cpp\nint age = 13;             // whole number\ndouble score = 9.5;       // decimal number\nchar grade = \'A\';         // one character (single quotes)\nbool isStudying = true;   // true / false\nstring name = "Minh";     // text (needs #include <string>)\n```\n\n| Type | Stores | Example |\n| --- | --- | --- |\n| `int` | whole number | `42` |\n| `long long` | very large whole number | `9000000000` |\n| `double` | decimal number | `3.14` |\n| `char` | 1 character | `\'A\'` |\n| `bool` | true/false | `true` |\n| `string` | text | `"Chí Code"` |\n\n> [!TIP]\n> Contest problems often use huge numbers. Above about 2 billion, use `long long` instead of `int` to avoid **overflow**.\n\n## Reading input with cin\n\n`cin >>` reads from the keyboard into a variable (the arrows show data flowing **into** it):\n\n```cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cout << "Enter two numbers: ";\n    cin >> a >> b;\n    cout << "Sum = " << a + b << endl;\n    return 0;\n}\n```\n\n## Operators\n\n| Operation | Example | Result |\n| --- | --- | --- |\n| `+ - *` | `3 + 2 * 4` | `11` |\n| `/` with two ints | `7 / 2` | `3` (decimal dropped!) |\n| `/` with a decimal | `7.0 / 2` | `3.5` |\n| `%` | `7 % 2` | `1` |\n\n> [!WARN]\n> `7 / 2` gives `3` because both are `int`. To get `3.5`, make at least one a decimal: `7.0 / 2` or `(double)a / b`.\n\n## Constants\n\n```cpp\nconst double PI = 3.14159;\n// PI = 3; // ❌ error: constants can\'t change\n```\n',zf='---\ntitle: Biến, kiểu dữ liệu & nhập với cin\nsummary: Khai báo biến có kiểu rõ ràng, nhập dữ liệu từ bàn phím và tính toán.\nconcept: variables\nminutes: 7\n---\n\n## Khai báo biến: kiểu + tên\n\nKhác Python, C++ bắt bạn ghi **kiểu dữ liệu** trước tên biến. Hộp nào đựng đồ nấy:\n\n```cpp\nint tuoi = 13;            // số nguyên\ndouble diem = 9.5;        // số thực\nchar xepLoai = \'A\';       // một ký tự (nháy đơn)\nbool dangHoc = true;      // đúng / sai\nstring ten = "Minh";      // chuỗi (cần #include <string>)\n```\n\n| Kiểu | Lưu gì | Ví dụ |\n| --- | --- | --- |\n| `int` | số nguyên | `42` |\n| `long long` | số nguyên rất lớn | `9000000000` |\n| `double` | số thực | `3.14` |\n| `char` | 1 ký tự | `\'A\'` |\n| `bool` | đúng/sai | `true` |\n| `string` | chuỗi chữ | `"Chí Code"` |\n\n> [!TIP]\n> Bài thi Tin học hay có số rất lớn. Gặp số vượt 2 tỷ thì dùng `long long` thay cho `int` để không bị **tràn số**.\n\n## Nhập dữ liệu với cin\n\n`cin >>` đọc từ bàn phím vào biến (mũi tên chỉ dữ liệu chảy **vào** biến):\n\n```cpp\n#include <iostream>\nusing namespace std;\n\nint main() {\n    int a, b;\n    cout << "Nhập hai số: ";\n    cin >> a >> b;\n    cout << "Tổng = " << a + b << endl;\n    return 0;\n}\n```\n\n## Phép toán\n\n| Phép | Ví dụ | Kết quả |\n| --- | --- | --- |\n| `+ - *` | `3 + 2 * 4` | `11` |\n| `/` với 2 số nguyên | `7 / 2` | `3` (bỏ phần lẻ!) |\n| `/` có số thực | `7.0 / 2` | `3.5` |\n| `%` | `7 % 2` | `1` |\n\n> [!WARN]\n> `7 / 2` ra `3` vì cả hai là `int`. Muốn ra `3.5`, ít nhất một số phải là số thực: `7.0 / 2` hoặc `(double)a / b`.\n\n## Hằng số\n\n```cpp\nconst double PI = 3.14159;\n// PI = 3; // ❌ lỗi: không được đổi hằng số\n```\n',Ff=`---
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
`,qf=`---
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
`,Gf=`---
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
`,Wf=`---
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
`,Kf=`---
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
`,$f=`---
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
`,Uf=`---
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
`,Qf=`---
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
`,Xf=`---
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
`,Jf=`---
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
`,Yf=`---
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
`,Zf=`---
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
`,ny=`---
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
`,ey=`---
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
`,ty=`---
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
`,iy=`---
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
`,ay=`---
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
`,oy=`---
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
`,ry=`---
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
`,sy=`---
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
`,ly=`---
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
`,cy=`---
title: Git là gì và vì sao ai code cũng dùng?
summary: Hết cảnh "bai-cuoi-cung-that-su.zip". Hiểu Git, GitHub, repo, commit và cài đặt trong 5 phút.
chapter: Chương 1 · Git một mình
concept: intro
minutes: 7
---

## Bạn có thư mục như thế này không?

\`\`\`text
web-lop.zip
web-lop-moi.zip
web-lop-moi-sua-2.zip
web-lop-cuoi-cung.zip
web-lop-cuoi-cung-THAT-SU.zip
\`\`\`

Ba tuần sau, trang web hỏng. Bản nào còn chạy được? Ai đã sửa gì, và sửa để làm gì? Không ai nhớ.

**Git** sinh ra để trả lời đúng những câu hỏi đó. Nó là **hệ thống quản lý phiên bản**: mỗi lần bạn bấm "lưu mốc", Git ghi lại toàn bộ dự án lúc ấy, kèm người sửa, thời gian và lý do. Giống như **điểm lưu trong game**: đánh trùm thua thì quay lại điểm lưu gần nhất.

## Git và GitHub là hai thứ khác nhau

Người mới hay nhầm chỗ này nhất.

| | Git | GitHub |
| --- | --- | --- |
| Là gì | phần mềm chạy trên máy bạn | trang web chứa các dự án Git |
| Cần mạng không | không | có |
| Ví như | máy ảnh chụp từng mốc của dự án | album chung để cả nhóm cùng xem |
| Tương tự | | GitLab, Bitbucket, Azure DevOps |

Bạn dùng Git một mình trên máy vẫn được. Khi làm nhóm mới cần một nơi chung như GitHub.

## 5 từ phải thuộc

- **Repository (repo)**: thư mục dự án được Git theo dõi.
- **Commit**: một mốc lưu, có mã riêng và lời nhắn.
- **Branch (nhánh)**: một đường phát triển riêng, sửa ở đây không ảnh hưởng chỗ khác.
- **Remote**: bản repo đặt trên mạng, thường có tên là \`origin\`.
- **Merge**: gộp thay đổi của nhánh này vào nhánh kia.

## Cài đặt

1. **Windows**: tải ở [git-scm.com](https://git-scm.com), bấm Next đến hết, sau đó mở **Git Bash**.
2. **macOS**: mở Terminal, gõ \`git --version\`. Nếu chưa có, máy sẽ tự hỏi cài.
3. **Linux (Ubuntu)**: \`sudo apt install git\`.

Cài xong, giới thiệu bản thân với Git. Chỉ cần làm một lần cho mỗi máy:

\`\`\`bash
git config --global user.name "Tên của bạn"
git config --global user.email "email-cua-ban@example.com"
git config --global init.defaultBranch main
\`\`\`

> [!NOTE]
> Dòng cuối đặt tên nhánh chính là \`main\`. Tài liệu cũ hay gọi là \`master\`. Hai tên này cùng một vai trò, chỉ khác chữ.

> [!WARN]
> Tên và email này nằm trong mọi commit, ai xem repo công khai cũng thấy. Nếu không muốn lộ email, bật **Keep my email addresses private** trong Settings → Emails của GitHub rồi dùng địa chỉ dạng \`...@users.noreply.github.com\` mà GitHub cấp.

## Tự kiểm tra

- Mất mạng thì có commit được không? *Được, vì commit nằm trên máy bạn.*
- Xóa repo trên GitHub thì bản trên máy có mất không? *Không, máy bạn vẫn giữ đủ lịch sử.*
`,hy=`---
title: Commit đầu tiên và ba khu vực của Git
summary: Hiểu vì sao phải git add rồi mới git commit, và đọc được git status, git diff, git log.
chapter: Chương 1 · Git một mình
concept: commit
minutes: 9
---

## Ba khu vực

![Ba khu vực của Git: thư mục làm việc, khu chuẩn bị, lịch sử commit](git/ba-khu-vuc.svg "git add đưa vào khu chuẩn bị, git commit lưu thành mốc")

Hãy tưởng tượng bạn đóng thùng hàng gửi đi:

1. **Thư mục làm việc**: đồ bày trên bàn, bạn đang sửa thoải mái.
2. **Khu chuẩn bị (staging)**: những món bạn đã chọn bỏ vào thùng.
3. **Lịch sử**: thùng đã dán băng keo, ghi nhãn, cất vào kho.

Có bước 2 vì trên bàn thường lẫn nhiều thứ. Bạn vừa sửa lỗi vừa thử màu mới, nhưng chỉ muốn gửi phần sửa lỗi.

## Làm thử

\`\`\`bash
mkdir web-lop
cd web-lop
git init
echo "<h1>Lớp 8A</h1>" > index.html
git status
\`\`\`

Git báo có file mới chưa được theo dõi:

\`\`\`text
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	index.html
\`\`\`

Cho vào thùng rồi dán nhãn:

\`\`\`bash
git add index.html
git commit -m "Tạo trang chủ"
\`\`\`

\`\`\`text
[main (root-commit) 11ff99e] Tạo trang chủ
 1 file changed, 1 insertion(+)
 create mode 100644 index.html
\`\`\`

\`11ff99e\` là mã của commit. Mã trên máy bạn sẽ khác, không sao cả.

## Nhìn lại trước khi lưu

Thêm một dòng \`<p>Xin chào!</p>\` vào cuối \`index.html\`, lưu lại rồi gõ:

\`\`\`bash
git diff
\`\`\`

\`\`\`text
 <h1>Lớp 8A</h1>
+<p>Xin chào!</p>
\`\`\`

Dấu \`+\` là dòng thêm, dấu \`-\` là dòng bớt. Bạn vừa tự kiểm tra bài của mình.

\`\`\`bash
git add index.html
git commit -m "Thêm lời chào"
git log --oneline
\`\`\`

\`\`\`text
b170126 Thêm lời chào
11ff99e Tạo trang chủ
\`\`\`

> [!TIP]
> Tập thói quen \`git status\` → \`git diff\` → \`git add\` → \`git commit\`. Người làm lâu năm vẫn gõ \`git status\` cả chục lần mỗi ngày, vì xem mất một giây còn sửa nhầm mất cả buổi.

## Commit bao nhiêu là vừa?

Mỗi commit nên là **một ý trọn vẹn**, kể được bằng một câu không có chữ "và".

| Nên | Không nên |
| --- | --- |
| "Sửa nút Gửi không bấm được" | "Sửa nút và đổi màu và thêm trang mới" |
| commit khi một phần nhỏ đã chạy | dồn cả tuần vào một commit |

Commit nhỏ thì khi có lỗi, bạn gỡ đúng phần hỏng mà không mất phần tốt.

## File không nên đưa vào Git

Tạo file tên \`.gitignore\` ở thư mục gốc:

\`\`\`text
node_modules/
dist/
__pycache__/
.env
.DS_Store
\`\`\`

> [!WARN]
> File \`.env\` chứa mật khẩu hay khóa API **không được** đưa lên Git. \`.gitignore\` chỉ có tác dụng với file **chưa từng** được commit. Lỡ commit rồi thì gõ \`git rm --cached .env\` để Git thôi theo dõi, và **đổi ngay mật khẩu đó** vì nó vẫn nằm trong lịch sử.
`,uy=`---
title: Nhánh, vũ trụ song song của dự án
summary: Tạo nhánh, chuyển nhánh, gộp nhánh. Thử ý tưởng mới mà không sợ làm hỏng bản đang chạy.
chapter: Chương 1 · Git một mình
concept: branch
minutes: 7
---

## Vì sao cần nhánh?

Trang web đang chạy tốt. Bạn muốn thử một ý tưởng mất ba ngày. Ngày thứ hai có người báo lỗi gấp, trong khi code của bạn đang dở dang, chưa chạy được.

Với **nhánh**, việc dở nằm riêng một chỗ. Nhánh \`main\` vẫn sạch, sẵn sàng để sửa lỗi gấp.

![Hai nhánh tách ra từ main rồi gộp về](git/nhanh.svg "Mỗi chấm tròn là một commit. Việc của bạn và của bạn cùng nhóm nằm trên hai nhánh khác nhau")

## Bốn lệnh là đủ dùng

\`\`\`bash
git switch -c feature/trang-lien-he    # tạo nhánh mới và chuyển sang
git switch main                        # quay về nhánh main
git merge feature/trang-lien-he        # gộp nhánh kia vào nhánh đang đứng
git branch -d feature/trang-lien-he    # xóa nhánh đã gộp xong
\`\`\`

> [!NOTE]
> Nhiều tài liệu viết \`git checkout -b ten-nhanh\` và \`git checkout ten-nhanh\`. Kết quả giống hệt \`git switch -c\` và \`git switch\`. Lệnh \`checkout\` làm quá nhiều việc nên Git tách ra \`switch\` (chuyển nhánh) và \`restore\` (khôi phục file) cho đỡ nhầm. Cả hai cách đều dùng được.

## Làm thử từ đầu đến cuối

\`\`\`bash
git switch -c feature/trang-lien-he
echo "<h1>Liên hệ</h1>" > lien-he.html
git add lien-he.html
git commit -m "Thêm trang liên hệ"
git switch main
\`\`\`

Mở thư mục ra xem: file \`lien-he.html\` **biến mất**! Đừng hoảng, nó đang nằm bên nhánh kia. Gộp về là có lại:

\`\`\`bash
git merge feature/trang-lien-he
\`\`\`

\`\`\`text
Updating b170126..11b309d
Fast-forward
 lien-he.html | 1 +
 1 file changed, 1 insertion(+)
\`\`\`

**Fast-forward** nghĩa là \`main\` chưa có gì mới từ lúc bạn tách nhánh, nên Git chỉ cần kéo \`main\` tiến lên.

## Đặt tên nhánh

Tên tốt là tên người khác đọc vào biết bạn đang làm gì:

| Loại việc | Ví dụ |
| --- | --- |
| Tính năng mới | \`feature/trang-lien-he\` |
| Sửa lỗi | \`fix/nut-gui-khong-bam-duoc\` |
| Có mã công việc | \`feature/WEB-12-trang-lien-he\` |

Viết thường, không dấu, nối bằng gạch ngang. Tránh những tên như \`test\`, \`abc\`, \`nhanh-cua-an\`.

> [!TIP]
> Trước khi tạo nhánh, tự hỏi: "Mình đang đứng ở đâu?". Gõ \`git status\`, dòng đầu tiên sẽ trả lời. Tách nhánh từ sai chỗ là lỗi rất hay gặp khi làm nhóm.
`,dy=`---
title: Đưa code lên GitHub với push, pull, clone
summary: Kết nối máy bạn với kho chung, phân biệt fetch với pull, và xử lý khi push bị từ chối.
chapter: Chương 1 · Git một mình
concept: remote
minutes: 8
---

## Máy bạn và kho chung

![Hai máy cùng đẩy lên và kéo về từ một kho chung trên GitHub](git/kho-chung.svg "Mỗi máy đều có bản đầy đủ. Mọi người gặp nhau ở kho chung")

Mỗi thành viên có một bản repo **đầy đủ** trên máy. GitHub giữ bản chung. Sửa trên máy xong mà chưa đẩy lên thì cả nhóm chưa thấy gì.

## Lần đầu kết nối

**Bạn đã có dự án trên máy.** Tạo repo trống trên GitHub (không tích thêm README), rồi gõ:

\`\`\`bash
git remote add origin https://github.com/ten-ban/web-lop.git
git push -u origin main
\`\`\`

\`-u\` để Git nhớ cặp nhánh này, lần sau chỉ cần gõ \`git push\`.

**Dự án đã có trên GitHub.** Tải về bằng một lệnh:

\`\`\`bash
git clone https://github.com/ten-ban/web-lop.git
\`\`\`

> [!NOTE]
> GitHub không nhận mật khẩu tài khoản khi push bằng dòng lệnh. Cách dễ nhất cho người mới là đăng nhập bằng **GitHub Desktop**, bằng VS Code, hoặc cài GitHub CLI rồi gõ \`gh auth login\`.

## Fetch khác pull chỗ nào?

| Lệnh | Việc nó làm | Có đổi file của bạn không |
| --- | --- | --- |
| \`git fetch\` | tải tin mới về để xem | không |
| \`git pull\` | \`fetch\` rồi gộp luôn vào nhánh đang đứng | có |

Ví dụ \`git pull origin main\` làm hai việc gộp lại:

\`\`\`bash
git fetch origin main
git merge FETCH_HEAD
\`\`\`

Muốn xem trước người khác đã làm gì rồi mới gộp, dùng \`fetch\`:

\`\`\`bash
git fetch origin
git log --oneline main..origin/main
\`\`\`

## Khi push bị từ chối

Sớm muộn bạn cũng gặp thông báo này:

\`\`\`text
 ! [rejected]        main -> main (fetch first)
error: failed to push some refs to '../remote.git'
hint: Updates were rejected because the remote contains work that you do not
hint: have locally.
\`\`\`

Git đang nói: *"Trên kho chung có commit bạn chưa có. Lấy về trước đã."* Đây là Git **bảo vệ** bài của bạn cùng nhóm.

\`\`\`bash
git pull --no-rebase
git push
\`\`\`

> [!NOTE]
> Nếu chỉ gõ \`git pull\` mà Git báo \`Need to specify how to reconcile divergent branches\`, nó đang hỏi bạn muốn gộp kiểu nào. \`--no-rebase\` là kiểu merge thông thường, hợp với người mới. Muốn khỏi bị hỏi lại: \`git config --global pull.rebase false\`.

> [!WARN]
> Đừng chữa bằng \`git push -f\`. Chữ \`-f\` nghĩa là "đè luôn, mặc kệ bên kia có gì", và commit của bạn cùng nhóm có thể biến mất khỏi kho chung.
`,gy=`---
title: Quy trình làm nhóm hằng ngày
summary: Bảy bước từ lúc nhận việc đến lúc code được gộp. Làm đúng bảy bước này là nhóm hết giẫm chân nhau.
chapter: Chương 2 · Git theo nhóm
concept: workflow
minutes: 8
---

## Luật số một

> Không ai sửa thẳng trên \`main\`.

\`main\` là bản **lúc nào cũng chạy được**. Mọi thay đổi đi qua nhánh riêng, được người khác xem rồi mới gộp vào. Chỉ một luật này thôi đã tránh được phần lớn tai nạn khi làm nhóm.

## Vòng lặp mỗi công việc

![Bảy bước của quy trình làm nhóm hằng ngày](git/vong-lap.svg "Mỗi công việc đi hết một vòng, rồi bắt đầu vòng mới từ main mới nhất")

### 1. Lấy main mới nhất

\`\`\`bash
git switch main
git pull
\`\`\`

Bước bị quên nhiều nhất. Tách nhánh từ \`main\` cũ của tuần trước thì khi gộp dễ đụng nhau.

### 2. Tạo nhánh cho đúng một việc

\`\`\`bash
git switch -c feature/WEB-12-trang-lien-he
\`\`\`

### 3. Code và commit từng bước nhỏ

\`\`\`bash
git status
git diff
git add lien-he.html
git commit -m "feat: thêm form liên hệ"
\`\`\`

### 4. Cập nhật main vào nhánh của mình

\`\`\`bash
git fetch origin
git merge origin/main
\`\`\`

Nếu có đụng độ, bạn xử lý **ngay trên nhánh của mình**, \`main\` không bị ảnh hưởng. Việc kéo dài nhiều ngày thì làm bước này mỗi ngày một lần.

### 5. Chạy thử rồi đẩy lên

\`\`\`bash
git push -u origin feature/WEB-12-trang-lien-he
\`\`\`

### 6. Mở Pull Request

Vào GitHub, bấm **Compare & pull request**, viết mô tả và mời một bạn xem giúp. Bài sau nói kỹ phần này.

### 7. Gộp xong thì dọn

\`\`\`bash
git switch main
git pull
git branch -d feature/WEB-12-trang-lien-he
\`\`\`

> [!NOTE]
> Nếu nhóm gộp bằng **Squash and merge**, \`git branch -d\` có thể báo nhánh *not fully merged*. Lý do là GitHub đã nén các commit thành một commit mới. Kiểm tra PR đã gộp thật rồi thì xóa bằng \`git branch -D ten-nhanh\`.

## Chia việc để ít đụng nhau

Git không cứu được một cách chia việc tệ. Kinh nghiệm là:

- Chia theo **tính năng** (An làm trang liên hệ, Bình làm thư viện ảnh), không chia kiểu "cả hai cùng sửa \`index.html\`".
- Việc nào cũng nên xong trong **một đến hai ngày**. Nhánh sống càng lâu, gộp càng đau.
- Định sửa file nhiều người dùng chung thì nhắn nhóm một câu trước.

> [!TIP]
> Cuối buổi, dù việc chưa xong, hãy commit và push lên nhánh của mình. Máy hỏng cũng không mất bài, và bạn cùng nhóm biết bạn đang làm tới đâu.
`,my=`---
title: Pull Request và cách review code tử tế
summary: Viết PR để người khác duyệt nhanh, góp ý mà không làm nhau buồn, và khóa nhánh main cho an toàn.
chapter: Chương 2 · Git theo nhóm
concept: pull-request
minutes: 9
---

## Pull Request là gì?

**Pull Request (PR)** là lời đề nghị: *"Nhánh của mình xong rồi, mọi người xem giúp, ổn thì gộp vào nhé."* GitLab gọi là *Merge Request*, cùng một ý.

PR không chỉ để bắt lỗi. Nó còn giúp cả nhóm biết phần của nhau, để một bạn nghỉ ốm thì việc vẫn chạy.

## Một PR dễ duyệt

1. **Nhỏ.** Một PR làm một việc. PR 50 dòng được đọc kỹ, PR 2.000 dòng thường chỉ nhận được câu "ok".
2. **Tự xem trước.** Mở tab **Files changed**, đọc như thể code của người khác. Bạn sẽ tự tìm ra dòng \`console.log\` bỏ quên.
3. **Mô tả rõ.** Làm gì, vì sao, kiểm tra bằng cách nào.
4. **Có ảnh** nếu sửa giao diện. Một ảnh trước và sau bằng mười dòng giải thích.

## Mẫu PR dùng luôn

Tạo file \`.github/pull_request_template.md\`, từ đó mỗi PR mới tự có sẵn khung này:

\`\`\`text
## Việc đã làm
- Thêm trang liên hệ có form gửi tin nhắn

## Vì sao
Closes #12

## Cách kiểm tra
1. Mở trang Liên hệ
2. Bỏ trống ô email rồi bấm Gửi, phải thấy báo lỗi

## Ảnh màn hình
(kéo thả ảnh vào đây nếu có sửa giao diện)

## Tự kiểm tra
- [ ] Đã chạy thử trên máy
- [ ] Đã xem lại tab Files changed
- [ ] Không có mật khẩu, khóa API trong code
\`\`\`

> [!TIP]
> Viết \`Closes #12\` trong mô tả thì khi PR được gộp vào nhánh mặc định, GitHub tự đóng issue số 12.

## Khi bạn là người review

Đọc theo thứ tự từ quan trọng đến ít quan trọng:

1. Code có làm **đúng việc** không? Trường hợp ô trống, số âm, mất mạng thì sao?
2. Có chỗ nào **nguy hiểm** không? Lộ mật khẩu, xóa nhầm dữ liệu?
3. Người khác đọc có **hiểu** không? Tên biến, hàm có rõ không?
4. Chuyện dấu cách, dấu chấm phẩy: để công cụ tự định dạng lo.

Góp ý vào **code**, không vào **người**:

| Đừng viết | Nên viết |
| --- | --- |
| "Sao lại viết ngu thế này?" | "Chỗ này nếu danh sách rỗng thì bị lỗi, mình thêm kiểm tra nhé?" |
| "Sai rồi." | "Mình bấm Gửi khi mất mạng thì trang đứng im, bạn thử xem có bị không?" |
| "Sửa lại đi." | "Góp ý nhỏ, không bắt buộc: tên \`tinhTong\` sẽ rõ hơn \`xuLy\`." |

Ghi rõ điều nào **bắt buộc**, điều nào chỉ là gợi ý. Và khi thấy đoạn hay, hãy khen.

## Khi bạn là người được góp ý

- Người ta nhận xét đoạn code, không nhận xét bạn.
- Không đồng ý thì nói lý do. Trao đổi quá ba lượt vẫn chưa xong thì gọi nhau nói chuyện năm phút.
- Sửa xong thì push tiếp lên **đúng nhánh đó**, PR tự cập nhật. Rồi nhắn lại một câu "Đã sửa, bạn xem lại giúp mình".

## Khóa nhánh main

Luật chỉ nằm trên giấy thì sẽ có ngày bị quên. Hãy để GitHub giữ luật giúp: **Settings → Branches** (hoặc **Rules → Rulesets**), thêm luật cho \`main\`:

- bắt buộc có Pull Request trước khi gộp,
- cần ít nhất một người duyệt,
- không cho force push.

> [!NOTE]
> Với tài khoản GitHub miễn phí, tính năng này chỉ có ở repo **công khai**. Repo riêng tư cần gói trả phí, còn không thì cả nhóm tự giữ lời với nhau.
`,py=`---
title: Viết commit message cho người đọc
summary: Quy ước Conventional Commits với feat, fix, docs..., kèm công cụ chấm commit message chạy ngay trên web.
chapter: Chương 2 · Git theo nhóm
concept: commit-message
minutes: 8
---

## Lịch sử này giúp được gì cho bạn?

\`\`\`text
a81c2f0 update
77be013 fix
0c9d1aa fix tiep
5e2b7c4 sua lai lan cuoi
\`\`\`

Còn lịch sử này thì sao?

\`\`\`text
a81c2f0 feat(lien-he): thêm form gửi tin nhắn
77be013 fix(lien-he): báo lỗi khi email để trống
0c9d1aa docs: hướng dẫn chạy dự án trên máy
5e2b7c4 perf(anh): nén ảnh bìa để trang tải nhanh hơn
\`\`\`

Commit message viết cho **người mở nó ra lúc đang rối**: ba tháng nữa, khi web hỏng và cần tìm thủ phạm. Rất có thể người đó chính là bạn.

## Công thức Conventional Commits

\`\`\`text
<loại>(phạm vi): <mô tả ngắn>

[phần thân: vì sao phải sửa]

[phần chân: mã công việc, thay đổi phá vỡ]
\`\`\`

\`loại\` và \`mô tả\` là bắt buộc. \`phạm vi\`, thân và chân có thể bỏ.

| Loại | Dùng khi | Ví dụ |
| --- | --- | --- |
| \`feat\` | thêm tính năng | \`feat: thêm nút đổi giao diện tối\` |
| \`fix\` | sửa lỗi | \`fix: nút Gửi không bấm được trên iPhone\` |
| \`docs\` | sửa tài liệu | \`docs: thêm cách cài đặt\` |
| \`style\` | dấu cách, định dạng code | \`style: thụt dòng lại file app.js\` |
| \`refactor\` | viết lại cho gọn, chạy như cũ | \`refactor: tách hàm kiểm tra email\` |
| \`perf\` | chạy nhanh hơn | \`perf: chỉ tải ảnh khi cuộn tới\` |
| \`test\` | thêm, sửa bài kiểm thử | \`test: thêm ca ô email trống\` |
| \`chore\` | việc lặt vặt, cấu hình | \`chore: cập nhật thư viện\` |

> [!WARN]
> \`style\` rất hay bị hiểu nhầm. Nó nói về **cách trình bày code** (dấu cách, dấu chấm phẩy), không phải CSS. Đổi màu nút cho người dùng thấy thì là \`feat\` hoặc \`fix\`.

## Loại commit quyết định số phiên bản

Phiên bản thường có dạng \`2.4.1\`, lần lượt là **MAJOR.MINOR.PATCH**:

- \`fix\` làm tăng số cuối: 2.4.1 → 2.4.2
- \`feat\` làm tăng số giữa: 2.4.1 → 2.5.0
- thay đổi khiến người đang dùng phải sửa theo, đánh dấu bằng \`!\`, làm tăng số đầu: \`feat!: đổi địa chỉ API\` → 3.0.0

Viết đúng quy ước thì công cụ có thể tự tính phiên bản mới và tự soạn danh sách thay đổi.

## Thử chấm commit message của bạn

Bấm **Sửa code**, thay các câu trong danh sách rồi bấm **Chạy thử**:

\`\`\`js title="cham-commit.js" run
const danhSach = [
  "update",
  "feat(lien-he): thêm form gửi tin nhắn",
  "Fix: nút gửi",
  "fix: báo lỗi khi email để trống",
  "feat!: đổi địa chỉ API",
];

const LOAI = ["feat", "fix", "docs", "style", "refactor", "perf", "test", "chore", "build", "ci"];

function cham(cau) {
  const khop = cau.match(/^(\\w+)(\\([^)]+\\))?(!)?: (.+)$/);
  if (!khop) return "❌ chưa đúng dạng  loại: mô tả";
  const [, loai, , phaVo, moTa] = khop;
  if (!LOAI.includes(loai)) return \`❌ loại "\${loai}" không có trong danh sách (nhớ viết thường)\`;
  if (moTa.length < 10) return "⚠️ mô tả ngắn quá, người khác đọc có hiểu không?";
  if (cau.length > 72) return "⚠️ hơi dài, chuyển bớt xuống phần thân";
  const tang = phaVo ? "MAJOR" : loai === "feat" ? "MINOR" : loai === "fix" ? "PATCH" : "không tăng";
  return \`✅ tốt, phiên bản: \${tang}\`;
}

for (const cau of danhSach) {
  console.log(cau);
  console.log("   " + cham(cau));
}
\`\`\`

## Mẹo viết nhanh

- Thử ghép: *"Nếu gộp commit này thì nó sẽ..."* và viết tiếp phần sau.
- Phần thân trả lời **vì sao**. Còn **sửa gì** thì \`git diff\` đã cho thấy rồi.
- Tiếng Việt hay tiếng Anh đều được, miễn cả nhóm thống nhất một kiểu.
`,fy=`---
title: Conflict không đáng sợ như bạn nghĩ
summary: Hai người sửa cùng một dòng thì chuyện gì xảy ra? Đọc các dấu mũi tên và xử lý từng bước.
chapter: Chương 2 · Git theo nhóm
concept: conflict
minutes: 8
---

## Conflict không phải là lỗi

An đổi tiêu đề thành "Lớp 8A - Năm học 2026". Cùng lúc, Bình đổi thành "Lớp 8A - Siêu quậy". Git không đoán được nhóm muốn câu nào, nên nó **dừng lại hỏi**. Thế thôi.

Sửa hai file khác nhau, hoặc hai chỗ cách xa nhau trong một file, thì Git tự gộp được.

## Nó trông như thế nào

Bình đang ở nhánh của mình và lấy \`main\` mới về:

\`\`\`bash
git fetch origin
git merge origin/main
\`\`\`

\`\`\`text
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
\`\`\`

Mở \`index.html\` ra sẽ thấy:

\`\`\`text
<<<<<<< HEAD
<h1>Lớp 8A - Siêu quậy</h1>
=======
<h1>Lớp 8A - Năm học 2026</h1>
>>>>>>> origin/main
<p>Xin chào!</p>
\`\`\`

- Từ \`<<<<<<< HEAD\` đến \`=======\` là bản **đang có ở nhánh bạn đứng**.
- Từ \`=======\` đến \`>>>>>>> origin/main\` là bản **đang gộp vào**.

## Bốn bước xử lý

1. \`git status\` để xem những file nào đang bị *both modified*.
2. Mở từng file, quyết định giữ bản nào hoặc ghép cả hai. **Xóa hết** các dòng có dấu \`<<<<<<<\`, \`=======\`, \`>>>>>>>\`.
3. Chạy thử trang web. Đừng bỏ bước này.
4. Báo cho Git là đã xong.

Bình hỏi An, hai bạn chọn ghép cả hai ý:

\`\`\`html
<h1>Lớp 8A - Siêu quậy 2026</h1>
<p>Xin chào!</p>
\`\`\`

\`\`\`bash
git add index.html
git commit --no-edit
git push
\`\`\`

> [!TIP]
> VS Code tô màu hai bản và có sẵn nút **Accept Current**, **Accept Incoming**, **Accept Both**. Nhớ đọc lại kết quả, vì "giữ cả hai" nhiều khi cho ra hai tiêu đề liền nhau.

## Rối quá thì rút lui

\`\`\`bash
git merge --abort
\`\`\`

Mọi thứ trở về như trước khi merge. Hít thở, gọi bạn cùng nhóm, rồi làm lại.

## Ba điều người có kinh nghiệm luôn làm

- **Hỏi người viết đoạn kia.** Tự ý xóa phần của người khác cho hết báo đỏ là cách nhanh nhất để mất một tính năng mà không ai hay.
- **Gộp \`main\` về nhánh mình thường xuyên.** Mười conflict nhỏ trong tuần dễ hơn một conflict khổng lồ ngày nộp bài.
- **Không định dạng lại cả file** khi chỉ sửa một dòng. Git sẽ coi như bạn sửa tất cả các dòng, và ai cũng bị conflict với bạn.
`,yy=`---
title: Git Flow, GitHub Flow và chọn cái nào
summary: Hiểu main, develop, feature, release, hotfix. Và biết khi nào nhóm bạn không cần đến chúng.
chapter: Chương 2 · Git theo nhóm
concept: gitflow
minutes: 10
---

## Khi một nhánh chính là chưa đủ

Bạn làm một ứng dụng có người dùng thật. Bản 1.0 đang chạy, bản 1.1 đang làm dở, và khách vừa báo lỗi nặng ở bản 1.0. Cần chỗ riêng cho từng việc.

**Git Flow** là cách chia nhánh do Vincent Driessen đề xuất năm 2010 cho đúng tình huống này.

![Sơ đồ Git Flow với năm loại nhánh](git/git-flow.svg "Hai nhánh sống mãi là main và develop, ba loại còn lại xong việc thì xóa")

## Năm loại nhánh

| Nhánh | Chứa gì | Tách từ | Gộp vào |
| --- | --- | --- | --- |
| \`main\` | bản người dùng đang chạy | | |
| \`develop\` | code mới nhất cho bản kế tiếp | \`main\` | |
| \`feature/...\` | một tính năng | \`develop\` | \`develop\` |
| \`release/...\` | bản sắp phát hành, chỉ sửa lỗi | \`develop\` | \`main\` và \`develop\` |
| \`hotfix/...\` | vá lỗi gấp cho bản đang chạy | \`main\` | \`main\` và \`develop\` |

Cách nhớ: **main là quầy bán hàng, develop là bếp**. Món mới nấu trong bếp, nếm xong mới bưng ra quầy. Khách kêu món bị mặn thì sửa ngay tại quầy, rồi nhớ **dặn lại bếp**.

## Một lần vá gấp

\`\`\`bash
git switch main
git pull
git switch -c hotfix/1.0.1
# sửa lỗi, chạy thử...
git commit -am "fix: không đăng nhập được khi tên có dấu"

git switch main
git merge --no-ff hotfix/1.0.1
git tag -a v1.0.1 -m "Vá lỗi đăng nhập"

git switch develop
git merge --no-ff hotfix/1.0.1
git branch -d hotfix/1.0.1
git push origin main develop v1.0.1
\`\`\`

Ở nhóm có khóa nhánh, hai lần merge ở trên được thay bằng hai Pull Request.

> [!WARN]
> Lỗi kinh điển là vá ở \`main\` rồi quên gộp về \`develop\`. Tháng sau phát hành bản mới, lỗi cũ sống lại. Nếu lúc đó đang có nhánh \`release/...\`, hãy gộp bản vá vào nhánh release, nó sẽ theo về \`develop\` sau.

## GitHub Flow, bản gọn cho đa số nhóm

Chỉ có \`main\` và các nhánh ngắn. Đó chính là quy trình bảy bước bạn đã học:

\`main\` → tạo nhánh → commit → Pull Request → review → gộp vào \`main\` → đưa lên mạng.

## Chọn cái nào?

| Tình huống | Nên dùng |
| --- | --- |
| Bài tập nhóm, web cá nhân, web lớp | GitHub Flow |
| Website cập nhật liên tục | GitHub Flow |
| App, game phát hành theo phiên bản 1.0, 1.1 | Git Flow |
| Phải nuôi nhiều phiên bản cùng lúc | Git Flow |

Năm 2020, chính tác giả Git Flow [viết thêm lời nhắn](https://nvie.com/posts/a-successful-git-branching-model/): nhóm nào đưa phần mềm lên liên tục thì nên chọn cách đơn giản hơn như GitHub Flow.

> [!TIP]
> Nhóm 3 đến 5 người mới học, hãy bắt đầu bằng GitHub Flow. Khi nào thấy đau thật sự vì thiếu \`develop\` hay \`release\` thì thêm vào. Quy trình sinh ra để phục vụ nhóm, không phải ngược lại.
`,vy=`---
title: Cẩm nang cứu hộ khi lỡ tay
summary: Commit nhầm nhánh, muốn bỏ commit, mất code, lộ mật khẩu. Tìm đúng tình huống và làm theo.
chapter: Chương 3 · Cứu hộ & thực chiến
concept: undo
minutes: 10
---

## Trước hết: bình tĩnh

Đã commit thì gần như luôn cứu được. Câu hỏi quan trọng nhất trước khi gõ lệnh sửa chữa là:

> Commit này đã push lên nhánh có người khác dùng chưa?

- **Chưa push**: thoải mái sửa lại lịch sử (\`amend\`, \`reset\`, \`rebase\`).
- **Đã push lên nhánh chung**: không sửa lịch sử, hãy thêm commit mới để đảo ngược (\`revert\`).

## Tra nhanh

| Tình huống | Lệnh |
| --- | --- |
| Bỏ thay đổi chưa commit của một file | \`git restore ten-file\` |
| Lỡ \`git add\` nhầm file | \`git restore --staged ten-file\` |
| Sai lời nhắn commit cuối, chưa push | \`git commit --amend -m "lời nhắn mới"\` |
| Bỏ commit cuối, giữ lại code, chưa push | \`git reset --soft HEAD~1\` |
| Đảo ngược một commit đã push | \`git revert ma-commit\` |
| Đang dở việc mà phải sang nhánh khác | \`git stash\`, xong thì \`git stash pop\` |

> [!WARN]
> \`git restore ten-file\` và \`git reset --hard\` xóa thay đổi **chưa commit**, và Git không cứu lại được. Không chắc thì commit tạm hoặc \`git stash\` trước đã.

## Code nhầm nhánh

**Chưa commit**: chỉ cần tạo nhánh mới, thay đổi đi theo bạn.

\`\`\`bash
git switch -c feature/dung-nhanh
\`\`\`

**Đã commit nhầm vào \`main\`, chưa push**: đánh dấu chỗ này bằng nhánh mới, rồi đưa \`main\` về như trên kho chung.

\`\`\`bash
git status                      # phải sạch, không còn gì chưa commit
git branch feature/dung-nhanh   # nhánh mới giữ lại commit
git reset --hard origin/main    # main trở về như kho chung
git switch feature/dung-nhanh   # làm tiếp ở đây
\`\`\`

## Lỡ gộp thứ hỏng vào main

\`\`\`bash
git switch main
git pull
git log --oneline
git revert ma-commit
git push
\`\`\`

\`revert\` tạo một commit mới làm ngược lại commit kia. Lịch sử còn nguyên, không ai bị ảnh hưởng. Nếu commit đó là **merge commit** thì thêm \`-m 1\`: \`git revert -m 1 ma-commit\`. Với PR trên GitHub, bấm nút **Revert** ngay trong PR là nhanh nhất.

## Lỡ reset mất commit

Git ghi nhật ký mọi bước di chuyển của bạn trong \`reflog\`:

\`\`\`bash
git reflog
\`\`\`

\`\`\`text
30f1b33 HEAD@{0}: reset: moving to origin/main
44b7d90 HEAD@{1}: commit: feat: thêm thư viện ảnh
\`\`\`

Thấy commit bị mất rồi thì cho nó một cái nhánh:

\`\`\`bash
git branch cuu-ho 44b7d90
\`\`\`

> [!NOTE]
> \`reflog\` chỉ nằm trên máy bạn và commit "mồ côi" sẽ bị dọn sau một thời gian (mặc định khoảng 30 ngày). Phát hiện mất thì cứu ngay.

## Force push và rebase

Hai lệnh này **viết lại lịch sử**. Trên nhánh riêng của mình thì được. Trên nhánh chung như \`main\` hay \`develop\` thì không, vì lịch sử trên máy mọi người sẽ lệch nhau.

Khi buộc phải đè lên nhánh **của riêng bạn**, hãy dùng bản an toàn hơn:

\`\`\`bash
git push --force-with-lease
\`\`\`

Lệnh này từ chối đè nếu trên kho có commit mà máy bạn chưa biết, còn \`-f\` thì đè luôn.

## Lỡ đẩy mật khẩu, khóa API lên

1. **Đổi hoặc hủy khóa đó ngay.** Làm trước mọi việc khác, coi như nó đã lộ.
2. Bỏ file khỏi Git: \`git rm --cached .env\`, thêm vào \`.gitignore\`, commit và push.
3. Báo người quản lý dự án.
4. Cần xóa hẳn khỏi lịch sử thì làm theo [hướng dẫn của GitHub](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository).

Xóa file rồi commit tiếp là chưa đủ, vì bản cũ vẫn nằm trong lịch sử cho ai cũng xem được.
`,by=`---
title: Thực chiến, ba người làm chung một website
summary: Bài tập nhóm trong một buổi, có cố tình tạo conflict, kèm nội quy nhóm và bảng lệnh để in ra.
chapter: Chương 3 · Cứu hộ & thực chiến
concept: project
minutes: 10
---

## Nhiệm vụ

Nhóm ba bạn làm trang giới thiệu lớp trong khoảng 90 phút. Không cần code giỏi, mục tiêu là đi trọn quy trình.

| Vai | Việc | Nhánh |
| --- | --- | --- |
| An (trưởng nhóm) | tạo repo, viết README, khóa \`main\` | \`docs/readme\` |
| Bình | trang thành viên | \`feature/thanh-vien\` |
| Chi | trang thư viện ảnh | \`feature/thu-vien-anh\` |

Chỉ có một mình? Clone repo vào hai thư mục khác nhau và đóng hai vai.

## Vòng 1: khởi động

1. An tạo repo công khai \`web-lop\` trên GitHub, tích **Add a README file**.
2. An vào **Settings → Collaborators** mời Bình và Chi.
3. An bật khóa nhánh \`main\`: phải có PR, cần một người duyệt.
4. Cả ba \`git clone\` về máy.

**Thử luật:** Bình cố tình sửa rồi push thẳng lên \`main\`. Nếu bị GitHub từ chối là khóa đã hoạt động. An là chủ repo nên có thể vẫn push được, trừ khi áp dụng luật cho cả quản trị viên.

Bình vừa commit nhầm vào \`main\`, vậy hãy dùng cách "Code nhầm nhánh" ở bài trước để sửa.

## Vòng 2: mỗi người một nhánh

\`\`\`bash
git switch main
git pull
git switch -c feature/thanh-vien
# tạo file thanh-vien.html
git add thanh-vien.html
git commit -m "feat: thêm trang thành viên"
git push -u origin feature/thanh-vien
\`\`\`

Mở PR, mời một bạn khác duyệt. Người duyệt phải để lại **ít nhất một góp ý và một lời khen**. Sửa theo góp ý, push lại, rồi gộp.

## Vòng 3: tạo conflict cho biết

1. Bình và Chi cùng tạo nhánh mới từ \`main\`, cùng sửa **dòng đầu tiên** của \`README.md\` theo hai kiểu khác nhau.
2. Gộp PR của Bình trước.
3. PR của Chi sẽ báo có conflict. Chi gõ \`git fetch origin\`, \`git merge origin/main\`, bàn với Bình rồi xử lý.

## Vòng 4: phát hành

An đánh dấu bản đầu tiên:

\`\`\`bash
git switch main
git pull
git tag -a v1.0.0 -m "Bản đầu tiên"
git push origin v1.0.0
\`\`\`

Muốn cả lớp cùng xem, làm theo bài [Đưa website lên mạng miễn phí với GitHub Pages](#/blog/dua-website-len-github-pages).

## Đạt khi

- \`main\` không có commit nào đi thẳng, tất cả qua PR.
- Mỗi bạn có ít nhất một PR được gộp và đã duyệt ít nhất một PR của người khác.
- Đọc \`git log --oneline\` hiểu được ai làm gì.
- Đã xử lý một conflict mà không ai mất bài.

## Nội quy nhóm một trang

Dán vào \`CONTRIBUTING.md\` của repo rồi sửa theo ý nhóm:

\`\`\`text
1. main luôn chạy được. Không push thẳng vào main.
2. Một việc = một nhánh = một PR. Tên nhánh: feature/..., fix/...
3. Bắt đầu việc mới: git switch main, git pull, rồi mới tạo nhánh.
4. Commit theo mẫu  loại: mô tả  (feat, fix, docs, ...).
5. PR cần 1 người duyệt. Sửa giao diện phải có ảnh.
6. Trả lời PR của bạn trong ngày.
7. Có conflict thì hỏi người viết đoạn kia, không tự xóa.
8. Không force push nhánh chung. Không commit mật khẩu.
\`\`\`

## Bảng lệnh bỏ túi

| Muốn | Gõ |
| --- | --- |
| Xem mình đang ở đâu | \`git status\` |
| Lấy bản mới nhất | \`git pull\` |
| Tạo nhánh | \`git switch -c ten-nhanh\` |
| Lưu mốc | \`git add ten-file\` rồi \`git commit -m "..."\` |
| Đẩy nhánh mới lên | \`git push -u origin ten-nhanh\` |
| Đưa main mới vào nhánh mình | \`git fetch origin\` rồi \`git merge origin/main\` |
| Rút khỏi conflict | \`git merge --abort\` |
| Đảo commit đã push | \`git revert ma-commit\` |
| Tìm lại commit bị mất | \`git reflog\` |

> [!TIP]
> Đọc thêm góc nhìn của người dẫn nhóm trong bài blog [Git trong nhóm: phần khó nhất không nằm ở câu lệnh](#/blog/git-lam-viec-nhom).
`,xy=`---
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
`,ky=`---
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
`,wy=`---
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
`,_y=`---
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
`,Cy=`---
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
`,Ty=`---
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
`,Sy=`---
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
`,Ny=`---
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
`,jy=`---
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
`,Py=`---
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
`,Ey=`---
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
`,My=`---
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
`,Ly=`---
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
`,Ay=`---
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
`,Dy=`---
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
`,By=`---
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
`,Iy=`---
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
`,Oy='---\ntitle: Variables & data types\nsummary: Store data in a "labelled box" with let and const, and meet the basic data types.\nconcept: variables\nminutes: 7\n---\n\n## A variable is a labelled box\n\nImagine a set of boxes. Each box has a label (the variable name) and holds one item (the value). Call the label and you get the item.\n\n```js run\nlet name = "Minh";\nlet age = 13;\nconsole.log(name, "is", age, "years old");\n\nage = 14; // after the birthday, swap what\'s in the box\nconsole.log("Next year:", age);\n```\n\n## let or const?\n\n- `let`: a box whose contents **can change**.\n- `const`: a box **taped shut** — once filled, it stays the same.\n\n```js run\nconst daysInWeek = 7;\n// daysInWeek = 8; // ❌ Error: you can\'t reassign a const\nconsole.log(daysInWeek);\n```\n\n> [!TIP]\n> Use `const` by default. Switch to `let` only when you know the value will change. `var` is the old way and you can skip it.\n\n## Common data types\n\n| Type | Example | Used for |\n| --- | --- | --- |\n| `string` | `"Hello"` | text, names, messages |\n| `number` | `42`, `9.5` | age, scores, prices |\n| `boolean` | `true`, `false` | yes/no, on/off |\n| `array` | `[1, 2, 3]` | a list of things |\n| `object` | `{ name: "Chí" }` | a "profile" with several details |\n\nWant to know a value\'s type? Use `typeof`:\n\n```js run\nconsole.log(typeof "Chí");  // string\nconsole.log(typeof 9.5);    // number\nconsole.log(typeof true);   // boolean\n```\n\n## Template strings\n\nUse backticks (the key under Esc) and `${...}` to drop variables into a sentence — tidier than adding strings together:\n\n```js run\nconst name = "Hạnh";\nconst score = 9;\nconsole.log(`${name} scored ${score} points, amazing!`);\n```\n\n> [!WARN]\n> `"5" + 2` gives `"52"`, not `7`, because JS sees a string and joins text. To add numbers, convert first: `Number("5") + 2`.\n',Ry='---\ntitle: Biến & kiểu dữ liệu\nsummary: Cất dữ liệu vào "chiếc hộp có dán nhãn" với let và const, và làm quen với các kiểu dữ liệu cơ bản.\nconcept: variables\nminutes: 7\n---\n\n## Biến là chiếc hộp có dán nhãn\n\nHãy tưởng tượng bạn có những chiếc hộp. Mỗi hộp dán một cái nhãn (tên biến) và bên trong đựng một món đồ (giá trị). Khi cần, bạn gọi tên nhãn là lấy được món đồ.\n\n```js run\nlet ten = "Minh";\nlet tuoi = 13;\nconsole.log(ten, "năm nay", tuoi, "tuổi");\n\ntuoi = 14; // sinh nhật xong, đổi đồ trong hộp\nconsole.log("Sang năm:", tuoi);\n```\n\n## let hay const?\n\n- `let`: hộp **đổi được** đồ bên trong.\n- `const`: hộp **dán băng keo**, đặt vào rồi không đổi nữa.\n\n```js run\nconst soNgayTrongTuan = 7;\n// soNgayTrongTuan = 8; // ❌ Lỗi: không gán lại được const\nconsole.log(soNgayTrongTuan);\n```\n\n> [!TIP]\n> Mặc định hãy dùng `const`. Chỉ khi chắc chắn giá trị sẽ thay đổi mới dùng `let`. Còn `var` là cách viết cũ, bạn có thể bỏ qua.\n\n## Các kiểu dữ liệu hay gặp\n\n| Kiểu | Ví dụ | Dùng cho |\n| --- | --- | --- |\n| `string` (chuỗi) | `"Xin chào"` | chữ, tên, tin nhắn |\n| `number` (số) | `42`, `9.5` | tuổi, điểm, giá tiền |\n| `boolean` | `true`, `false` | đúng/sai, bật/tắt |\n| `array` (mảng) | `[1, 2, 3]` | danh sách nhiều thứ |\n| `object` | `{ ten: "Chí" }` | một "hồ sơ" có nhiều thông tin |\n\nMuốn biết một giá trị thuộc kiểu gì? Dùng `typeof`:\n\n```js run\nconsole.log(typeof "Chí");  // string\nconsole.log(typeof 9.5);    // number\nconsole.log(typeof true);   // boolean\n```\n\n## Ghép chuỗi bằng template string\n\nDùng dấu backtick (phím ngay dưới Esc) và `${...}` để chèn biến vào câu, gọn hơn cộng chuỗi:\n\n```js run\nconst ten = "Hạnh";\nconst diem = 9;\nconsole.log(`Bạn ${ten} được ${diem} điểm, giỏi quá!`);\n```\n\n> [!WARN]\n> `"5" + 2` ra `"52"` chứ không phải `7`, vì JS thấy chuỗi nên nối chữ. Muốn cộng số, đổi chuỗi sang số trước: `Number("5") + 2`.\n',Hy=`---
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
`,Vy=`---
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
`,zy=`---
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
`,Fy=`---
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
`,qy=`---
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
`,Gy=`---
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
`,Wy=`---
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
`,Ky=`---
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
`,$y=`---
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
`,Uy=`---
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
`,Qy=`---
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
`,Xy=`---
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
`,Jy=`---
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
`,Yy=`---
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
`,Zy=`---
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
`,n0=`---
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
`,e0=`---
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
`,t0=`---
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
`,i0=`---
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
`,a0=`---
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
`,o0=`---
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
`,r0='---\ntitle: Variables, data types & input\nsummary: Store data in variables, tell strings from numbers and ask the user for input.\nchapter: Chapter 1 · Getting started\nconcept: variables\nminutes: 7\n---\n\n## Creating variables\n\nIn Python you just pick a name and use `=`. No extra keyword needed:\n\n```python run\nname = "Minh"\nage = 13\nheight = 1.55\nis_studying = True\n\nprint(name, age, height, is_studying)\n```\n\n> [!TIP]\n> Python variable names are lowercase joined with underscores: `average_score`, `item_count`. This style is called **snake_case**.\n\n## Basic data types\n\n| Type | Example | Meaning |\n| --- | --- | --- |\n| `str` | `"Hello"` | text |\n| `int` | `42` | whole number |\n| `float` | `9.5` | decimal number |\n| `bool` | `True`, `False` | true / false |\n| `list` | `[1, 2, 3]` | a list |\n\nCheck a type with `type()`:\n\n```python run\nprint(type("Chí"))   # <class \'str\'>\nprint(type(9.5))     # <class \'float\'>\n```\n\n## f-strings: put variables in a sentence\n\nAdd `f` before the quote and put variables inside `{}`:\n\n```python run\nname = "Hạnh"\nscore = 9\nprint(f"{name} scored {score} points!")\n```\n\n## Asking the user with input()\n\n```python run\nname = input("What\'s your name? ")\nprint(f"Hi {name}!")\n```\n\n> [!WARN]\n> `input()` **always returns a string**. Convert it before doing maths:\n> `age = int(input("How old are you? "))`\n\n```python run\nbirth_year = int(input("What year were you born? "))\nprint(f"In 2026 you are {2026 - birth_year}")\n```\n\n## Handy operators\n\n| Operation | Example | Result |\n| --- | --- | --- |\n| Add, subtract, multiply | `3 + 2 * 4` | `11` |\n| Divide | `7 / 2` | `3.5` |\n| Floor divide | `7 // 2` | `3` |\n| Remainder | `7 % 2` | `1` |\n| Power | `2 ** 3` | `8` |\n',s0='---\ntitle: Biến, kiểu dữ liệu & input\nsummary: Lưu dữ liệu vào biến, phân biệt chuỗi/số và hỏi người dùng nhập vào.\nchapter: Chương 1 · Khởi động\nconcept: variables\nminutes: 7\n---\n\n## Tạo biến\n\nTrong Python, chỉ cần đặt tên và dùng dấu `=`. Không cần từ khóa gì thêm:\n\n```python run\nten = "Minh"\ntuoi = 13\nchieu_cao = 1.55\ndang_hoc = True\n\nprint(ten, tuoi, chieu_cao, dang_hoc)\n```\n\n> [!TIP]\n> Tên biến Python viết thường, nối bằng dấu gạch dưới: `diem_trung_binh`, `so_luong`. Cách này gọi là **snake_case**.\n\n## Các kiểu dữ liệu cơ bản\n\n| Kiểu | Ví dụ | Ý nghĩa |\n| --- | --- | --- |\n| `str` | `"Xin chào"` | chuỗi chữ |\n| `int` | `42` | số nguyên |\n| `float` | `9.5` | số thực (có phần thập phân) |\n| `bool` | `True`, `False` | đúng / sai |\n| `list` | `[1, 2, 3]` | danh sách |\n\nKiểm tra kiểu bằng `type()`:\n\n```python run\nprint(type("Chí"))   # <class \'str\'>\nprint(type(9.5))     # <class \'float\'>\n```\n\n## f-string: chèn biến vào câu\n\nThêm chữ `f` trước dấu nháy và đặt biến trong `{}`:\n\n```python run\nten = "Hạnh"\ndiem = 9\nprint(f"Bạn {ten} được {diem} điểm!")\n```\n\n## Hỏi người dùng với input()\n\n```python run\nten = input("Bạn tên gì? ")\nprint(f"Chào {ten}!")\n```\n\n> [!WARN]\n> `input()` **luôn trả về chuỗi**. Muốn tính toán phải đổi sang số:\n> `tuoi = int(input("Bạn bao nhiêu tuổi? "))`\n\n```python run\nnam_sinh = int(input("Bạn sinh năm nào? "))\nprint(f"Năm 2026 bạn {2026 - nam_sinh} tuổi")\n```\n\n## Phép toán hay dùng\n\n| Phép | Ví dụ | Kết quả |\n| --- | --- | --- |\n| Cộng, trừ, nhân | `3 + 2 * 4` | `11` |\n| Chia | `7 / 2` | `3.5` |\n| Chia lấy nguyên | `7 // 2` | `3` |\n| Chia lấy dư | `7 % 2` | `1` |\n| Lũy thừa | `2 ** 3` | `8` |\n',l0='---\ntitle: Strings — working with text\nsummary: Slice, join, search, replace and format strings — things you\'ll do every day.\nchapter: Chapter 1 · Getting started\nconcept: strings\nminutes: 8\n---\n\n## A string is a sequence of characters\n\nStrings go inside single `\'...\'` or double `"..."` quotes. Each character has an **index** (position), starting at **0**:\n\n```text\n C   h   í   C   o   d   e\n 0   1   2   3   4   5   6\n-7  -6  -5  -4  -3  -2  -1\n```\n\n```python run\nname = "ChíCode"\nprint(name[0])    # C  — first character\nprint(name[-1])   # e  — last character (counting back)\nprint(len(name))  # 7  — length\n```\n\n## Slicing\n\n`text[start:end]` takes characters from `start` up to **but not including** `end`:\n\n```python run\ns = "Learning Python"\nprint(s[0:8])    # Learning\nprint(s[9:])     # Python  (blank = to the end)\nprint(s[:5])     # Learn\nprint(s[::-1])   # reversed\n```\n\n## Handy methods\n\n| Method | Does | Example → result |\n| --- | --- | --- |\n| `upper()` / `lower()` | upper / lower case | `"abc".upper()` → `"ABC"` |\n| `title()` | capitalise each word | `"chí code".title()` → `"Chí Code"` |\n| `strip()` | trim spaces at both ends | `"  hi ".strip()` → `"hi"` |\n| `replace(a, b)` | swap a for b | `"cat".replace("c", "b")` → `"bat"` |\n| `split()` | split into a list | `"a b c".split()` → `[\'a\',\'b\',\'c\']` |\n| `join(list)` | join a list into a string | `"-".join([\'a\',\'b\'])` → `"a-b"` |\n| `find(x)` | first position of x | `"hello".find("l")` → `2` |\n| `count(x)` | how many times x appears | `"banana".count("a")` → `3` |\n| `startswith(x)` | starts with x? | `"python".startswith("py")` → `True` |\n\n```python run\nline = "  i just code, the rest is up to you  "\nline = line.strip()\nprint(line.title())\nprint(line.count("o"), "letter o\'s")\nprint(line.replace("code", "CODE"))\nwords = line.split()\nprint(len(words), "words")\n```\n\n> [!NOTE]\n> Strings **can\'t be changed in place**: `s[0] = "X"` is an error. Methods like `upper()` return a **new string**, so reassign it: `s = s.upper()`.\n\n## Advanced f-strings\n\n```python run\nprice = 1250000\nscore = 8.6666\nprint(f"Price: {price:,}")        # thousands separator\nprint(f"Score: {score:.1f}")      # 1 decimal place\nprint(f"[{\'Chí\':^10}]")           # centred in 10 spaces\n```\n\n## Looping over characters\n\n```python run\npassword = "ChiCode2026"\nhas_digit = any(c.isdigit() for c in password)\nhas_upper = any(c.isupper() for c in password)\nprint("Strong!" if len(password) >= 8 and has_digit and has_upper else "Weak password")\n```\n\n> [!TIP]\n> `"code" in "Ông Bạn Chí Code".lower()` returns `True` — the quickest way to check whether a string contains some text.\n',c0='---\ntitle: Chuỗi (string) — làm việc với chữ\nsummary: Cắt, ghép, tìm, thay thế và định dạng chuỗi — những việc bạn sẽ làm mỗi ngày.\nchapter: Chương 1 · Khởi động\nconcept: strings\nminutes: 8\n---\n\n## Chuỗi là một dãy ký tự\n\nChuỗi đặt trong nháy đơn `\'...\'` hoặc nháy kép `"..."`. Mỗi ký tự có một **chỉ số** (vị trí), bắt đầu từ **0**:\n\n```text\n C   h   í   C   o   d   e\n 0   1   2   3   4   5   6\n-7  -6  -5  -4  -3  -2  -1\n```\n\n```python run\nten = "ChíCode"\nprint(ten[0])    # C  — ký tự đầu\nprint(ten[-1])   # e  — ký tự cuối (đếm ngược)\nprint(len(ten))  # 7  — độ dài\n```\n\n## Cắt chuỗi (slicing)\n\nCú pháp `chuoi[bat_dau:ket_thuc]` lấy từ vị trí `bat_dau` đến **trước** `ket_thuc`:\n\n```python run\ns = "Lập trình Python"\nprint(s[0:9])    # Lập trình\nprint(s[10:])    # Python  (bỏ trống = đến hết)\nprint(s[:3])     # Lập\nprint(s[::-1])   # đảo ngược chuỗi\n```\n\n## Các phương thức hay dùng\n\n| Phương thức | Tác dụng | Ví dụ → kết quả |\n| --- | --- | --- |\n| `upper()` / `lower()` | viết hoa / thường | `"abc".upper()` → `"ABC"` |\n| `title()` | viết hoa chữ đầu mỗi từ | `"chí code".title()` → `"Chí Code"` |\n| `strip()` | bỏ khoảng trắng 2 đầu | `"  hi ".strip()` → `"hi"` |\n| `replace(a, b)` | thay a bằng b | `"mèo".replace("m", "k")` → `"kèo"` |\n| `split()` | tách thành danh sách | `"a b c".split()` → `[\'a\',\'b\',\'c\']` |\n| `join(ds)` | nối danh sách thành chuỗi | `"-".join([\'a\',\'b\'])` → `"a-b"` |\n| `find(x)` | vị trí xuất hiện đầu tiên | `"hello".find("l")` → `2` |\n| `count(x)` | đếm số lần xuất hiện | `"banana".count("a")` → `3` |\n| `startswith(x)` | có bắt đầu bằng x không | `"python".startswith("py")` → `True` |\n\n```python run\ncau = "  ông bạn chỉ code, còn lại bạn tự làm nhé  "\ncau = cau.strip()\nprint(cau.title())\nprint(cau.count("bạn"), "lần chữ \'bạn\'")\nprint(cau.replace("code", "CODE"))\ntu = cau.split()\nprint(len(tu), "từ")\n```\n\n> [!NOTE]\n> Chuỗi **không thể sửa trực tiếp**: `s[0] = "X"` sẽ báo lỗi. Các phương thức như `upper()` đều tạo ra **chuỗi mới**, nên phải gán lại: `s = s.upper()`.\n\n## f-string nâng cao\n\n```python run\ngia = 1250000\ndiem = 8.6666\nprint(f"Giá: {gia:,}đ")          # thêm dấu phân cách nghìn\nprint(f"Điểm: {diem:.1f}")       # làm tròn 1 chữ số\nprint(f"[{\'Chí\':^10}]")          # căn giữa trong 10 ô\n```\n\n## Duyệt từng ký tự và kiểm tra\n\n```python run\nmat_khau = "ChiCode2026"\nco_so = any(c.isdigit() for c in mat_khau)\nco_hoa = any(c.isupper() for c in mat_khau)\nprint("Đủ mạnh!" if len(mat_khau) >= 8 and co_so and co_hoa else "Mật khẩu yếu")\n```\n\n> [!TIP]\n> `"code" in "Ông bạn Chí Code".lower()` trả về `True` — cách nhanh nhất để kiểm tra một chuỗi có chứa chữ nào đó không.\n',h0=`---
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
`,u0=`---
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
`,d0=`---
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
`,g0=`---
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
`,m0=`---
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
`,p0=`---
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
`,f0=`---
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
`,y0=`---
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
`,v0=`---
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
`,b0=`---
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
`,x0=`---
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
`,k0=`---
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
`,w0=`---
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
`,_0=`---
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
`,C0=`---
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
`,T0=`---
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
`,S0=`---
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
`,N0=`---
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
`,j0=`---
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
`,P0=`---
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
`,E0=`---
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
`,M0=`---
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
`,L0=`---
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
`,A0=`---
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
`,D0=`---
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
`,B0=`---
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
`,I0=`---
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
`,O0=`---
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
`,R0='---\ntitle: Signal và Slot — khi bấm nút thì làm gì?\nsummary: Nối tín hiệu clicked, textChanged với hàm xử lý; đọc chữ từ ô nhập và hiện kết quả.\nconcept: events\nminutes: 8\n---\n\n## Signal & Slot là gì?\n\n- **Signal** (tín hiệu): widget "hô lên" khi có chuyện xảy ra — nút được bấm (`clicked`), chữ trong ô thay đổi (`textChanged`).\n- **Slot** (khe cắm): **hàm** của bạn, chạy khi nhận tín hiệu.\n\nNối hai thứ bằng `.connect()`:\n\n```python\nself.ui.btnTinh.clicked.connect(self.tinh_tong)\n```\n\nĐọc là: *khi nút `btnTinh` được bấm, hãy gọi hàm `tinh_tong`*. Giống `addEventListener("click", ...)` trong JavaScript!\n\n> [!WARN]\n> Viết `connect(self.tinh_tong)` — **không có dấu ngoặc** `()`. Có ngoặc nghĩa là gọi hàm ngay lập tức, chứ không phải "đưa hàm để gọi sau".\n\n## Ví dụ: máy tính cộng\n\nGiao diện có `txtA`, `txtB` (Line Edit), `btnCong` (Push Button), `lblKetQua` (Label).\n\n```python\nclass CuaSoChinh(QMainWindow):\n    def __init__(self):\n        super().__init__()\n        self.ui = Ui_MainWindow()\n        self.ui.setupUi(self)\n        self.ui.btnCong.clicked.connect(self.cong)\n\n    def cong(self):\n        a = float(self.ui.txtA.text())      # đọc chữ trong ô → đổi thành số\n        b = float(self.ui.txtB.text())\n        self.ui.lblKetQua.setText(f"Kết quả: {a + b}")\n```\n\n| Muốn | Viết |\n| --- | --- |\n| Đọc chữ trong ô nhập | `self.ui.txtA.text()` |\n| Ghi chữ vào nhãn | `self.ui.lblKetQua.setText("...")` |\n| Xóa ô nhập | `self.ui.txtA.clear()` |\n| Lấy mục đang chọn của Combo Box | `self.ui.cboLop.currentText()` |\n| Kiểm tra Check Box | `self.ui.chkDongY.isChecked()` |\n\n## Bắt lỗi khi người dùng gõ chữ thay vì số\n\n```python\n    def cong(self):\n        try:\n            a = float(self.ui.txtA.text())\n            b = float(self.ui.txtB.text())\n        except ValueError:\n            self.ui.lblKetQua.setText("⚠️ Hãy nhập số!")\n            return\n        self.ui.lblKetQua.setText(f"Kết quả: {a + b}")\n```\n\n## Một vài tín hiệu hay dùng\n\n| Widget | Signal | Xảy ra khi |\n| --- | --- | --- |\n| `QPushButton` | `clicked` | bấm nút |\n| `QLineEdit` | `textChanged` | gõ từng chữ |\n| `QLineEdit` | `returnPressed` | nhấn Enter |\n| `QComboBox` | `currentIndexChanged` | đổi lựa chọn |\n| `QListWidget` | `itemDoubleClicked` | nháy đúp vào một dòng |\n\n> [!TIP]\n> Nối `returnPressed` của ô nhập với cùng hàm của nút để người dùng nhấn **Enter** cũng tính được — trải nghiệm tốt hơn hẳn!\n',H0=`---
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
`,V0=`---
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
`,z0=`---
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
`,F0=`---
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
`,q0=`---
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
`,G0=`---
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
`,W0=`---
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
`,K0=`---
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
`,$0=`---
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
`,U0=`---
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
`,Q0=[{id:"languages",label:{vi:"Ngôn ngữ lập trình",en:"Programming languages"},desc:{vi:"Cú pháp, ví dụ chạy được ngay — đổi qua lại giữa các ngôn ngữ cùng một khái niệm.",en:"Syntax with runnable examples — switch languages on the same concept."}},{id:"tools",label:{vi:"Kéo thả, làm game & phần mềm",en:"Visual tools, games & apps"},desc:{vi:"Scratch, GameMaker, Qt Designer — làm ra sản phẩm có hình ảnh, cửa sổ thật.",en:"Scratch, GameMaker, Qt Designer — build visual games and desktop apps."}},{id:"foundations",label:{vi:"Kiến thức nền tảng",en:"Computer science fundamentals"},desc:{vi:"Tư duy dùng được với mọi ngôn ngữ: hướng đối tượng, thuật toán, cấu trúc dữ liệu, Git và làm việc nhóm.",en:"Ideas that work in any language: OOP, algorithms, data structures, Git and teamwork."}}],Di=[{id:"javascript",group:"languages",name:"JavaScript",shortTag:"JS",badgeColor:"bg-amber-400/15 text-amber-300 border-amber-400/30",glowColor:"hover:border-amber-400/50",accent:"from-amber-400 to-orange-500",practiceId:"javascript",desc:{vi:"Làm web động, game nhỏ và cả server Node.js.",en:"Interactive websites, small games and Node.js servers."}},{id:"python",group:"languages",name:"Python",shortTag:"PY",badgeColor:"bg-emerald-400/15 text-emerald-300 border-emerald-400/30",glowColor:"hover:border-emerald-400/50",accent:"from-emerald-400 to-teal-500",practiceId:"python",desc:{vi:"Dễ đọc như tiếng Anh, hợp người mới, AI.",en:"Reads like English — great for beginners and AI."}},{id:"htmlcss",group:"languages",name:"HTML & CSS",shortTag:"UI",badgeColor:"bg-sky-400/15 text-sky-300 border-sky-400/30",glowColor:"hover:border-sky-400/50",accent:"from-sky-500 to-cyan-400",practiceId:"htmlcss",desc:{vi:"Khung và giao diện của mọi trang web.",en:"The structure and style of every web page."}},{id:"cpp",group:"languages",name:"C++",shortTag:"C++",badgeColor:"bg-violet-400/15 text-violet-300 border-violet-400/30",glowColor:"hover:border-violet-400/50",accent:"from-violet-500 to-fuchsia-500",practiceId:"cpp",desc:{vi:"Nhanh, mạnh: thi Tin học, thuật toán, game.",en:"Fast and powerful: contests, algorithms, games."}},{id:"scratch",group:"tools",name:"Scratch",shortTag:"SC",badgeColor:"bg-orange-400/15 text-orange-300 border-orange-400/30",glowColor:"hover:border-orange-400/50",accent:"from-orange-400 to-amber-500",practiceId:null,desc:{vi:"Kéo thả khối lệnh, làm game và hoạt hình.",en:"Drag-and-drop blocks to make games and animations."}},{id:"gamemaker",group:"tools",name:"GameMaker",shortTag:"GM",badgeColor:"bg-rose-400/15 text-rose-300 border-rose-400/30",glowColor:"hover:border-rose-400/50",accent:"from-rose-500 to-orange-500",practiceId:null,desc:{vi:"Làm game 2D thật với ngôn ngữ GML.",en:"Build real 2D games with the GML language."}},{id:"qtdesigner",group:"tools",name:"Qt Designer",shortTag:"QT",badgeColor:"bg-lime-400/15 text-lime-300 border-lime-400/30",glowColor:"hover:border-lime-400/50",accent:"from-lime-400 to-emerald-500",practiceId:null,desc:{vi:"Kéo thả giao diện, làm phần mềm Python có cửa sổ.",en:"Drag-and-drop UIs for desktop Python apps."}},{id:"oop",group:"foundations",name:"Hướng đối tượng",nameEn:"Object-Oriented",shortTag:"OOP",badgeColor:"bg-indigo-400/15 text-indigo-300 border-indigo-400/30",glowColor:"hover:border-indigo-400/50",accent:"from-indigo-500 to-violet-500",practiceId:"python",desc:{vi:"4 tính chất OOP qua ví dụ game nhập vai.",en:"The 4 pillars of OOP through an RPG game."}},{id:"dsa",group:"foundations",name:"Thuật toán & CTDL",nameEn:"Algorithms & DS",shortTag:"DSA",badgeColor:"bg-teal-400/15 text-teal-300 border-teal-400/30",glowColor:"hover:border-teal-400/50",accent:"from-teal-400 to-cyan-500",practiceId:"python",desc:{vi:"Tìm kiếm, sắp xếp, đệ quy — nền tảng thi Tin.",en:"Searching, sorting, recursion — contest basics."}},{id:"git",group:"foundations",name:"Git & làm việc nhóm",nameEn:"Git & Teamwork",shortTag:"GIT",badgeColor:"bg-rose-400/15 text-rose-300 border-rose-400/30",glowColor:"hover:border-rose-400/50",accent:"from-rose-500 to-orange-500",practiceId:null,desc:{vi:"Commit, nhánh, Pull Request, gỡ conflict.",en:"Commits, branches, pull requests, conflicts."}}],X0=Object.assign({"./theory/cpp/01-lam-quen.en.md":Rf,"./theory/cpp/01-lam-quen.vi.md":Hf,"./theory/cpp/02-bien.en.md":Vf,"./theory/cpp/02-bien.vi.md":zf,"./theory/cpp/03-dieu-kien.en.md":Ff,"./theory/cpp/03-dieu-kien.vi.md":qf,"./theory/cpp/04-vong-lap.en.md":Gf,"./theory/cpp/04-vong-lap.vi.md":Wf,"./theory/cpp/05-ham.en.md":Kf,"./theory/cpp/05-ham.vi.md":$f,"./theory/dsa/01-thuat-toan.vi.md":Uf,"./theory/dsa/02-do-phuc-tap.vi.md":Qf,"./theory/dsa/03-mang.vi.md":Xf,"./theory/dsa/04-stack-queue.vi.md":Jf,"./theory/dsa/05-tim-kiem.vi.md":Yf,"./theory/dsa/06-sap-xep.vi.md":Zf,"./theory/dsa/07-de-quy.vi.md":ny,"./theory/dsa/08-bang-bam.vi.md":ey,"./theory/gamemaker/01-lam-quen.vi.md":ty,"./theory/gamemaker/02-su-kien.vi.md":iy,"./theory/gamemaker/03-di-chuyen.vi.md":ay,"./theory/gamemaker/04-va-cham.vi.md":oy,"./theory/gamemaker/05-bien-diem.vi.md":ry,"./theory/gamemaker/06-tao-xoa.vi.md":sy,"./theory/gamemaker/07-du-an.vi.md":ly,"./theory/git/01-git-la-gi.vi.md":cy,"./theory/git/02-commit.vi.md":hy,"./theory/git/03-nhanh.vi.md":uy,"./theory/git/04-github.vi.md":dy,"./theory/git/05-quy-trinh.vi.md":gy,"./theory/git/06-pull-request.vi.md":my,"./theory/git/07-commit-message.vi.md":py,"./theory/git/08-conflict.vi.md":fy,"./theory/git/09-gitflow.vi.md":yy,"./theory/git/10-cuu-ho.vi.md":vy,"./theory/git/11-du-an.vi.md":by,"./theory/htmlcss/01-cau-truc-trang.en.md":xy,"./theory/htmlcss/01-cau-truc-trang.vi.md":ky,"./theory/htmlcss/02-the-thuong-dung.en.md":wy,"./theory/htmlcss/02-the-thuong-dung.vi.md":_y,"./theory/htmlcss/03-css-co-ban.en.md":Cy,"./theory/htmlcss/03-css-co-ban.vi.md":Ty,"./theory/htmlcss/04-box-model.en.md":Sy,"./theory/htmlcss/04-box-model.vi.md":Ny,"./theory/htmlcss/05-flexbox.en.md":jy,"./theory/htmlcss/05-flexbox.vi.md":Py,"./theory/htmlcss/06-mau-chu.vi.md":Ey,"./theory/htmlcss/07-form.vi.md":My,"./theory/htmlcss/08-grid.vi.md":Ly,"./theory/htmlcss/09-responsive.vi.md":Ay,"./theory/htmlcss/10-du-an.vi.md":Dy,"./theory/javascript/01-lam-quen.en.md":By,"./theory/javascript/01-lam-quen.vi.md":Iy,"./theory/javascript/02-bien.en.md":Oy,"./theory/javascript/02-bien.vi.md":Ry,"./theory/javascript/03-dieu-kien.en.md":Hy,"./theory/javascript/03-dieu-kien.vi.md":Vy,"./theory/javascript/04-vong-lap.en.md":zy,"./theory/javascript/04-vong-lap.vi.md":Fy,"./theory/javascript/05-ham.en.md":qy,"./theory/javascript/05-ham.vi.md":Gy,"./theory/javascript/06-mang.vi.md":Wy,"./theory/javascript/07-object.vi.md":Ky,"./theory/javascript/08-chuoi.vi.md":$y,"./theory/javascript/09-dom.vi.md":Uy,"./theory/javascript/10-su-kien.vi.md":Qy,"./theory/javascript/11-ham-mang.vi.md":Xy,"./theory/javascript/12-du-an.vi.md":Jy,"./theory/oop/01-oop-la-gi.vi.md":Yy,"./theory/oop/02-dong-goi.vi.md":Zy,"./theory/oop/03-ke-thua.vi.md":n0,"./theory/oop/04-da-hinh.vi.md":e0,"./theory/oop/05-truu-tuong.vi.md":t0,"./theory/oop/06-tong-ket.vi.md":i0,"./theory/python/01-lam-quen.en.md":a0,"./theory/python/01-lam-quen.vi.md":o0,"./theory/python/02-bien.en.md":r0,"./theory/python/02-bien.vi.md":s0,"./theory/python/03-chuoi.en.md":l0,"./theory/python/03-chuoi.vi.md":c0,"./theory/python/04-dieu-kien.en.md":h0,"./theory/python/04-dieu-kien.vi.md":u0,"./theory/python/05-vong-lap.en.md":d0,"./theory/python/05-vong-lap.vi.md":g0,"./theory/python/06-ham.en.md":m0,"./theory/python/06-ham.vi.md":p0,"./theory/python/07-list.en.md":f0,"./theory/python/07-list.vi.md":y0,"./theory/python/08-tuple-set.en.md":v0,"./theory/python/08-tuple-set.vi.md":b0,"./theory/python/09-dict.en.md":x0,"./theory/python/09-dict.vi.md":k0,"./theory/python/10-comprehension.en.md":w0,"./theory/python/10-comprehension.vi.md":_0,"./theory/python/11-xu-ly-loi.en.md":C0,"./theory/python/11-xu-ly-loi.vi.md":T0,"./theory/python/12-file.en.md":S0,"./theory/python/12-file.vi.md":N0,"./theory/python/13-module.en.md":j0,"./theory/python/13-module.vi.md":P0,"./theory/python/14-class.en.md":E0,"./theory/python/14-class.vi.md":M0,"./theory/python/15-du-an.en.md":L0,"./theory/python/15-du-an.vi.md":A0,"./theory/qtdesigner/01-lam-quen.vi.md":D0,"./theory/qtdesigner/02-widget.vi.md":B0,"./theory/qtdesigner/03-layout.vi.md":I0,"./theory/qtdesigner/04-nap-ui.vi.md":O0,"./theory/qtdesigner/05-signal-slot.vi.md":R0,"./theory/qtdesigner/06-hop-thoai.vi.md":H0,"./theory/qtdesigner/07-du-an.vi.md":V0,"./theory/scratch/01-lam-quen.vi.md":z0,"./theory/scratch/02-chuyen-dong.vi.md":F0,"./theory/scratch/03-hien-thi-am-thanh.vi.md":q0,"./theory/scratch/04-vong-lap.vi.md":G0,"./theory/scratch/05-dieu-kien.vi.md":W0,"./theory/scratch/06-bien.vi.md":K0,"./theory/scratch/07-phat-tin.vi.md":$0,"./theory/scratch/08-du-an.vi.md":U0}),pi={};for(const[n,e]of Object.entries(X0)){const t=n.match(/\/theory\/([^/]+)\/(\d+)-([^/]+)\.(vi|en)\.md$/);if(!t)continue;const[,i,a,o,s]=t,c=`${i}/${o}`,{data:l,body:h}=kd(e);pi[c]=pi[c]||{track:i,slug:o,order:Number(a)},pi[c][s]={data:l,body:h}}let sl={},ut={};function J0(n){const e=sl[n];if(e)return{key:n,source:"cms",...e};const t=pi[n];if(!t)return null;const i=a=>a?{title:a.data.title||"",summary:a.data.summary||"",chapter:a.data.chapter||"",concept:a.data.concept||"",minutes:Number(a.data.minutes)||0,body:a.body}:null;return{key:n,source:"file",track:t.track,slug:t.slug,order:t.order,hidden:!1,vi:i(t.vi),en:i(t.en)}}function Y0(){return Array.from(new Set([...Object.keys(pi),...Object.keys(sl)]))}function Sd(){ut={};for(const n of Y0()){const e=J0(n);if(!(!e||e.hidden||e.deleted)){ut[e.track]=ut[e.track]||{},ut[e.track][e.slug]={};for(const t of["vi","en"]){const i=e[t];if(!i||!(i.title||i.body))continue;const a=Qa(i.body||"");ut[e.track][e.slug][t]={id:`${e.track}/${e.slug}`,track:e.track,slug:e.slug,locale:t,order:Number(e.order)||0,title:i.title||e.slug,summary:i.summary||"",concept:i.concept||e.slug,chapter:i.chapter||"",minutes:Number(i.minutes)||wd(i.body||""),blocks:a,headings:_d(a)}}}}}Sd();function Z0(n){sl=n||{},Sd()}function nv(n,e){const t=n[e]||n.vi||n.en;return t?{...t,fallback:t.locale!==e}:null}function ev(n){return Di.filter(e=>e.group===n)}function tv(n,e){return e==="en"&&(n==null?void 0:n.nameEn)||(n==null?void 0:n.name)||""}function Jb(n){return Di.find(e=>e.id===n)||null}function Xa(n,e){return Object.values(ut[n]||{}).map(t=>nv(t,e)).filter(Boolean).sort((t,i)=>t.order-i.order)}function Yb(n,e,t){const i=Xa(n,t);return i.length?{lesson:i.find(o=>o.slug===e)||(e?null:i[0]),lessons:i}:{lesson:null,lessons:i}}function Zb(n,e,t,i){const a=Xa(n,i);return a.find(o=>o.concept===e)||a.find(o=>o.order===t)||a[0]||null}const Nd="obcc_cms_v1",jd={site:{},courses:{},posts:{},lessons:{}};function Ac(n){wf(n.courses||{}),If(n.posts||{}),Z0(n.lessons||{})}function iv(){try{const n=localStorage.getItem(Nd);return n?JSON.parse(n):null}catch{return null}}const Pd=k.createContext({...jd,version:0,reload:()=>{}});function av({children:n}){const[e,t]=k.useState(()=>{const a=cn&&iv()||jd;return Ac(a),{...a,version:0}}),i=k.useCallback(async()=>{if(cn)try{const a=await kf();if(!a)return;Ac(a);try{localStorage.setItem(Nd,JSON.stringify(a))}catch{}t(o=>({...a,version:o.version+1}))}catch{}},[]);return k.useEffect(()=>{i()},[i]),r.jsx(Pd.Provider,{value:{...e,reload:i},children:n})}function zt(){return k.useContext(Pd)}const ko=n=>(n==null?void 0:n.showCourses)===!0;function ll(){return ko(zt().site)}const ov={vi:{"home.subtitle":"Đọc lý thuyết ngắn gọn, dễ hiểu cho nhiều ngôn ngữ, gõ code trực tiếp trên trình duyệt với hệ thống chấm test tự động và tích lũy XP mỗi ngày.","home.why3Title":"Lộ trình rõ từng bước","home.why3Desc":"Chọn mục tiêu làm web, làm game hay thi Tin học, các bước học đã được xếp sẵn theo đúng thứ tự.","home.bannerCoupon":"Lý thuyết và luyện code miễn phí","acc.signInSub":"Tạo tài khoản miễn phí để lưu điểm XP, chuỗi Streak và tiến độ học của bạn.","dash.userSub":"Tiến độ luyện code và lý thuyết của bạn được đồng bộ trực tiếp tại đây.","auth.sub":"Một tài khoản duy nhất để luyện code nhiều ngôn ngữ, lưu điểm XP và tiến độ học.","auth.perk3":"Đọc toàn bộ lý thuyết miễn phí"},en:{"home.subtitle":"Read short, clear theory for many languages, write code right in your browser with automatic test grading and earn XP every day.","home.why3Title":"Clear step-by-step paths","home.why3Desc":"Pick a goal: websites, games or coding contests. The steps are already laid out in the right order.","home.bannerCoupon":"Free theory and practice","acc.signInSub":"Create a free account to keep your XP, streak and learning progress.","dash.userSub":"Your practice and theory progress are synced here.","auth.sub":"One account to practise many languages and save your XP and progress.","auth.perk3":"Read every theory lesson for free"}};function Ed(){var a;const n=zt(),e=Array.isArray((a=n.site)==null?void 0:a.nav)&&n.site.nav.length?n.site.nav:ef,t=ko(n.site),i=o=>o.page==="courses"||/#\/khoa-hoc(\/|$)/.test(o.href||"");return e.filter(o=>!o.hidden&&(t||!i(o))).map(o=>t||!o.children?o:{...o,children:o.children.filter(s=>!i(s))}).filter(o=>!o.children||o.children.length>0)}function nr({code:n,className:e="h-6 w-6"}){return n==="vi"?r.jsxs("svg",{viewBox:"0 0 32 32",className:`${e} shrink-0 rounded-full`,"aria-hidden":!0,children:[r.jsx("circle",{cx:"16",cy:"16",r:"16",fill:"#DA251D"}),r.jsx("path",{fill:"#FFCD00",d:"M16 7.2l2.06 6.34h6.66l-5.39 3.92 2.06 6.34L16 19.88l-5.39 3.92 2.06-6.34-5.39-3.92h6.66z"})]}):r.jsxs("svg",{viewBox:"0 0 32 32",className:`${e} shrink-0 rounded-full`,"aria-hidden":!0,children:[r.jsx("defs",{children:r.jsx("clipPath",{id:"flag-uk-c",children:r.jsx("circle",{cx:"16",cy:"16",r:"16"})})}),r.jsxs("g",{clipPath:"url(#flag-uk-c)",children:[r.jsx("rect",{width:"32",height:"32",fill:"#012169"}),r.jsx("path",{d:"M-4 -4 36 36M36 -4 -4 36",stroke:"#fff",strokeWidth:"6.4"}),r.jsx("path",{d:"M-4 -4 36 36M36 -4 -4 36",stroke:"#C8102E",strokeWidth:"2.6"}),r.jsx("path",{d:"M16 -4v40M-4 16h40",stroke:"#fff",strokeWidth:"10"}),r.jsx("path",{d:"M16 -4v40M-4 16h40",stroke:"#C8102E",strokeWidth:"6"})]})]})}const rv={"brand.tagline":"Ông bạn Chí Code, giúp mấy ní dốt, chỉ dạy ý tốt!","brand.motto":"Từ số không tròn, tới khi code chuẩn.","meta.home":"Ông Bạn Chí Code — Học Lập Trình Thực Chiến & Luyện Code Tương Tác","cta.startFree":"Bắt đầu miễn phí","cta.startShort":"Bắt đầu","auth.slogan":"Gỡ rối công nghệ, kết nối đam mê.","auth.identifier":"Email hoặc username","auth.regHint":"Nhập email hoặc tự đặt username — bổ sung cái còn lại sau trong hồ sơ","auth.regEmailHint":"Username sẽ được tạo tự động, đổi lại được trong hồ sơ","auth.errNeedId":"Nhập email hoặc username nhé.","auth.errRecentLogin":"Vì bảo mật, hãy đăng xuất rồi đăng nhập lại trước khi đổi email.","auth.errNoEmail":"Tài khoản này chưa có email nên chưa đặt lại mật khẩu được. Liên hệ hỗ trợ ở chân trang nhé.","acc.username":"Username","acc.email":"Email","acc.emailPh":"Thêm email để khôi phục mật khẩu","acc.emailSent":"Đã gửi thư xác nhận tới {email}. Bấm link trong thư để đổi email, sau đó đăng nhập lại.","acc.noEmailWarn":"Chưa có email — thêm email để có thể lấy lại mật khẩu khi quên.","auth.usernameRule":"3–20 ký tự: chữ thường, số, dấu . hoặc _","auth.usernameChecking":"Đang kiểm tra…","auth.usernameOk":"Username này dùng được","auth.errUsernameTaken":"Username đã có người dùng","auth.errUsernameInvalid":"Username chỉ gồm 3–20 ký tự: chữ thường, số, dấu . hoặc _","legal.privacyShort":"Chính sách bảo mật","acc.editProfile":"Chỉnh sửa hồ sơ","acc.displayName":"Tên hiển thị","acc.bio":"Giới thiệu ngắn","acc.bioPh":"Ví dụ: Học sinh lớp 9, mê làm game","acc.deleteTitle":"Xóa tài khoản vĩnh viễn","acc.deleteWarn":"Xóa toàn bộ hồ sơ, XP, tiến độ học, ghi chú, bình luận và tên trên bảng xếp hạng. Khóa học đã mua sẽ mất và không thể khôi phục.","acc.deleteType":"Gõ {word} để xác nhận","acc.deleteConfirm":"Xóa vĩnh viễn","acc.deleteRelogin":"Vì an toàn, hãy đăng xuất rồi đăng nhập lại, sau đó xóa trong vòng 5 phút.","acc.deleteError":"Chưa xóa được tài khoản, bạn thử lại sau nhé.","acc.deleted":"Đã xóa tài khoản. Hẹn gặp lại bạn!","acc.deleteTitle":"Delete account permanently","acc.deleteWarn":"Removes your profile, XP, progress, notes, comments and leaderboard entry. Purchased courses are lost and cannot be restored.","acc.deleteType":"Type {word} to confirm","acc.deleteConfirm":"Delete forever","acc.deleteRelogin":"For safety, log out and log back in, then delete within 5 minutes.","acc.deleteError":"Could not delete the account, please try again later.","acc.deleted":"Account deleted. Hope to see you again!","acc.save":"Lưu","acc.cancel":"Hủy","acc.saved":"Đã lưu hồ sơ!","acc.yearTotal":"{n} hoạt động trong 12 tháng qua","acc.currentStreak":"Chuỗi hiện tại","acc.longestStreak":"Chuỗi dài nhất","acc.activeDays":"Ngày có học","acc.bestDay":"Ngày học nhiều nhất","acc.ordersTitle":"Đơn hàng","acc.orderPending":"Chờ xác nhận","acc.orderPaid":"Đã thanh toán","acc.noOrders":"Chưa có đơn hàng nào.","pay.title":"Quét mã QR để thanh toán","pay.doneTitle":"Đã ghi nhận đơn hàng","pay.back":"Quay lại giỏ hàng","pay.step1":"Giỏ hàng","pay.step2":"Chuyển khoản","pay.step3":"Xác nhận","pay.toPayment":"Tiếp tục thanh toán","pay.loginToPay":"Đăng nhập để thanh toán","pay.scan":"Mở app ngân hàng hoặc ví điện tử, quét mã QR rồi chuyển khoản.","pay.qrAlt":"Mã QR chuyển khoản","pay.qrMissing":"Chưa có ảnh mã QR. Chủ web đặt ảnh vào:","pay.amount":"Số tiền","pay.content":"Nội dung CK","pay.bank":"Ngân hàng","pay.accountNumber":"Số tài khoản","pay.accountName":"Chủ tài khoản","pay.contentNote":"Ghi đúng nội dung chuyển khoản {code} và đúng số tiền để khóa học được mở nhanh nhất.","pay.iPaid":"Tôi đã chuyển khoản","pay.iPaidNote":"Bấm sau khi chuyển khoản thành công","pay.error":"Chưa ghi nhận được đơn hàng. Kiểm tra mạng rồi thử lại nhé.","pay.pending":"Chờ xác nhận thanh toán","pay.thanks":"Cảm ơn bạn đã ủng hộ!","pay.doneSub":"Khóa học sẽ được mở trong tài khoản ngay khi tiền về, chậm nhất {hours} giờ. Bạn có thể theo dõi trạng thái đơn trong trang tài khoản.","pay.orderCode":"Mã đơn","pay.viewOrders":"Xem đơn hàng của tôi","pay.activationNote":"Thanh toán bằng chuyển khoản QR; khóa học được mở sau khi xác nhận, chậm nhất {hours} giờ.","common.free":"Miễn phí","nav.themeDark":"Chuyển giao diện tối","nav.themeLight":"Chuyển giao diện sáng","nav.feedback":"Gửi góp ý","nav.more":"Thêm","fab.label":"Thử code nhanh","fab.full":"Mở toàn màn hình","nav.roadmap":"Lộ trình học","nav.playground":"Sân chơi code","nav.leaderboard":"Bảng xếp hạng","nav.about":"Giới thiệu","fb.title":"Gửi góp ý cho Ông Bạn","fb.sub":"Mọi ý kiến đều được đọc kỹ nhé!","fb.kind.idea":"Ý tưởng","fb.kind.bug":"Báo lỗi","fb.kind.love":"Lời khen","fb.ph.idea":"Bạn muốn website có thêm bài học, tính năng gì?","fb.ph.bug":"Lỗi xảy ra ở trang nào, bạn đã bấm gì?","fb.ph.love":"Điều bạn thích nhất ở website là gì?","fb.email":"Email để Ông Bạn trả lời (không bắt buộc)","fb.send":"Gửi góp ý","fb.thanks":"Cảm ơn bạn rất nhiều!","fb.thanksSub":"Góp ý đã đến tay Ông Bạn Chí Code.","fb.error":"Chưa gửi được, bạn thử lại sau ít phút nhé.","toast.locked":"Tài khoản này đã bị khóa. Liên hệ chicongnguyen.dev@gmail.com nếu có nhầm lẫn.","common.close":"Đóng","common.and":"và","common.addToCart":"Thêm vào giỏ hàng","common.lessonsCount":"{n} bài học","common.lessonsShort":"{n} bài","common.exercisesCount":"{n} bài tập","content.fallback":"Bài này hiện chỉ có bản tiếng Việt.","lang.label":"Ngôn ngữ","lang.autoNote":"Lần đầu vào web, ngôn ngữ được chọn theo cài đặt trình duyệt của bạn.","nav.aria":"Điều hướng chính","nav.home":"Trang chủ","nav.courses":"Khóa học","nav.theory":"Lý thuyết","nav.practice":"Luyện code","nav.blog":"Blog","nav.learn":"Góc học tập","nav.coursesDesc":"Lộ trình bài bản từ miễn phí đến Pro","nav.theoryDesc":"Ngôn ngữ, công cụ, kiến thức nền tảng — đọc là hiểu","nav.practiceDesc":"Gõ code ngay trên trình duyệt, chấm điểm tự động","nav.account":"Tài khoản","nav.profile":"Hồ sơ của bạn","nav.myCourses":"Khóa học của tôi","nav.myProgress":"Tiến độ học tập","nav.myBadges":"Huy hiệu","nav.admin":"Quản trị website","nav.streakDays":"{n} ngày","acc.tabOverview":"Tổng quan","acc.tabProgress":"Tiến độ","acc.tabCourses":"Khóa học","acc.tabBadges":"Huy hiệu","acc.signInTitle":"Đăng nhập để xem tài khoản","acc.signInSub":"Tạo tài khoản miễn phí để lưu điểm XP, chuỗi Streak, tiến độ lý thuyết và khóa học của bạn.","acc.streakLabel":"ngày học liên tiếp","acc.lessonsLabel":"bài lý thuyết đã hiểu","acc.memberSince":"Thành viên Ông Bạn Chí Code","acc.seeAll":"Xem tất cả","acc.badgesTitle":"Huy hiệu đã mở ({n}/{total})","nav.openCart":"Mở giỏ hàng","nav.openMenu":"Mở menu","nav.logout":"Đăng xuất","nav.xpStreak":"{xp} XP • Streak {streak} ngày","toast.welcome":"Chào mừng {name} gia nhập Ông Bạn Chí Code!","toast.logout":"Đã đăng xuất tài khoản.","toast.addedToCart":"Đã thêm khóa học vào giỏ hàng.","toast.checkout":"Thanh toán thành công! Khóa học đã được mở khóa trong tài khoản của bạn.","toast.solved":"Xuất sắc! Bạn nhận được +{xp} XP.","toast.lessonRead":"Đã hiểu bài! +10 XP","home.badge":"Lý thuyết dễ hiểu + Luyện code tương tác + Lộ trình thực chiến","home.titleLead":"Học lập trình cùng","home.subtitle":"Đọc lý thuyết ngắn gọn, dễ hiểu cho nhiều ngôn ngữ, gõ code trực tiếp trên trình duyệt với hệ thống chấm test tự động, tích lũy XP mỗi ngày và bứt tốc qua các khóa học Pro thực chiến.","home.ctaPractice":"Vào luyện code ngay","home.ctaTheory":"Học lý thuyết ({n} chủ đề)","home.statLearnersValue":"15.000+","home.statExercisesValue":"200+","home.statRatingValue":"4.9/5","home.statLearners":"Học viên đang luyện","home.statExercises":"Bài tập chấm tự động","home.statRating":"Đánh giá khóa học","home.codeComment":"// Mỗi ngày một chút, code là hiểu","home.codeResult":"// Kết quả chạy thử","home.passedAll":"Vượt qua toàn bộ Test Cases!","home.passedSub":"+50 XP • Giữ vững chuỗi học tập","home.tryNow":"Thử ngay","home.langEyebrow":"Chọn ngôn ngữ bạn muốn chinh phục","home.langTitle":"Học lý thuyết và luyện code cùng một chỗ","home.langAll":"Xem tất cả ngôn ngữ","home.practiceNow":"Luyện ngay","home.theoryEyebrow":"Lý thuyết lập trình","home.theoryTitle":"Hiểu bản chất trước, gõ code sau","home.theorySub":"Mỗi bài ngắn gọn, có ví dụ chạy thử ngay trong trang và mẹo nhớ nhanh.","home.theoryAll":"Vào mục Lý thuyết","home.whyTitle":"Vì sao học viên chọn Ông Bạn Chí Code?","home.whySub":"Thiết kế tối ưu theo hành trình người học lập trình thực tế: học xong hiểu bản chất, có sản phẩm mang đi xin việc.","home.why1Title":"Học đến đâu, thực hành đến đó","home.why1Desc":"IDE 3 khung trực quan với gợi ý mở dần từng bước giúp bạn tự giải được bài thay vì chép đáp án.","home.why2Title":"Gamification giữ lửa mỗi ngày","home.why2Desc":"Tích điểm XP, duy trì chuỗi Streak và theo dõi bản đồ nhiệt 12 tuần ngay trong trang tài khoản.","home.why3Title":"Lộ trình Pro gắn dự án thật","home.why3Desc":"Các khóa học trả phí đi sâu vào kiến trúc dự án React, Tailwind, Python AI và phỏng vấn thực chiến.","home.featuredEyebrow":"Khóa học nổi bật","home.featuredTitle":"Từ nền tảng miễn phí đến dự án Pro","home.featuredAll":"Khám phá toàn bộ khóa học","home.blogEyebrow":"Blog","home.testiEyebrow":"Testimonials","home.testiTitle":"What learners say about Ông Bạn Chí Code","home.testiSample":"SAMPLE — shown only in local dev, replace with real quotes","home.testiEyebrow":"Cảm nhận học viên","home.testiTitle":"Học viên nói gì về Ông Bạn Chí Code","home.testiSample":"MẪU — chỉ hiện khi chạy thử, thay bằng cảm nhận thật","home.blogTitle":"Bài viết mới từ Ông Bạn Chí Code","home.blogAll":"Xem tất cả bài viết","home.bannerCoupon":"Mã ưu đãi cho thành viên mới: CHICODE20 (-20%)","home.bannerTitle":"Sẵn sàng viết dòng code đầu tiên hôm nay chưa?","home.bannerSub":"Tạo tài khoản trong 10 giây để lưu toàn bộ tiến độ luyện tập, điểm XP và mở khóa kho bài tập miễn phí.","home.openDashboard":"Mở tài khoản","home.startFreeNow":"Bắt đầu miễn phí ngay","home.viewCourses":"Xem khóa học","courses.badge":"Hệ thống khóa học Ông Bạn Chí Code","courses.title":"Lộ trình bài bản từ con số 0 đến làm dự án thật","courses.couponPre":"Nhập mã","courses.couponPost":"trong giỏ hàng để được giảm ngay 20% mọi khóa học Pro.","courses.search":"Tìm khóa học React, Python, C++...","courses.all":"Tất cả","courses.pro":"Khóa Pro","courses.emptyTitle":"Không tìm thấy khóa học phù hợp","courses.emptySub":'Thử đổi từ khóa hoặc chọn lại bộ lọc "Tất cả".',"courses.viewSyllabus":"Xem lộ trình","courses.startLearning":"Vào học & Luyện code ngay","courses.inCart":"Đã thêm vào giỏ hàng","detail.students":"{n} học viên","detail.outcomes":"Bạn sẽ làm được gì sau khóa học?","detail.syllabus":"Nội dung chương trình học","detail.preview":"Học thử","detail.start":"Vào học ngay","detail.inCart":"Đã ở trong giỏ","practice.step1":"Bước 1/2 • Chọn ngôn ngữ lập trình","practice.pickTitle":"Hôm nay bạn muốn luyện ngôn ngữ nào?","practice.pickSub":"Chọn ngôn ngữ phù hợp với mục tiêu của bạn để mở không gian luyện tập 3 khung kèm bộ chấm Test Case tự động và tích điểm XP.","practice.exerciseCount":"{n} bài thực hành","practice.progress":"Tiến độ","practice.start":"Bắt đầu luyện {name}","practice.changeLang":"Đổi ngôn ngữ","practice.exerciseN":"Bài {n}","practice.reset":"Đặt lại","practice.paneTask":"Đề bài","practice.level.basic":"Cơ bản","practice.level.intermediate":"Trung bình","practice.level.advanced":"Nâng cao","practice.grading":"Đang chấm…","practice.pyFirstLoad":"Lần đầu cần vài giây để tải Python, các lần sau sẽ nhanh.","practice.nextExercise":"Bài tiếp","practice.paneCode":"Code","practice.paneResult":"Kết quả","practice.run":"Chạy & Chấm bài","practice.solved":"Đã giải","practice.readTheory":"Ôn lý thuyết {name}","practice.examples":"Ví dụ mẫu","practice.hints":"Gợi ý từng bước","practice.nextHint":"Mở gợi ý tiếp","practice.fillSolution":"Điền code mẫu","practice.hintN":"Gợi ý {n}","practice.lines":"{n} dòng","practice.previewNote":"Kết quả hiển thị trực tiếp từ code HTML/CSS của bạn:","practice.notRun":"Chưa chạy kiểm thử","practice.notRunSub":'Nhấn "Chạy & Chấm bài" để kiểm tra các Test Cases và nhận XP.',"practice.compileError":"Lỗi biên dịch / thực thi","practice.allPassed":"Chính xác 100%! +{xp} XP","practice.notAllPassed":"Chưa vượt qua toàn bộ Test Cases","practice.expected":"Kỳ vọng","practice.actual":"Thực tế","dash.hello":"Chào {name}!","dash.userSub":"Tiến độ luyện code và khóa học của bạn được đồng bộ trực tiếp tại đây.","dash.toNextLevel":"{cur}/250 XP lên Level {next}","dash.keepPracticing":"Luyện code tiếp","dash.kpiStreak":"Chuỗi Streak","dash.days":"{n} ngày","dash.kpiStreakSub":"Học mỗi ngày để giữ chuỗi","dash.kpiXp":"Tổng điểm XP","dash.kpiXpSub":"Cấp độ hiện tại: Lv.{level}","dash.kpiSolved":"Bài đã giải","dash.exercises":"{n} bài","dash.kpiSolvedSub":"Đã hiểu {n} bài lý thuyết","dash.kpiCourses":"Khóa học sở hữu","dash.courses":"{n} khóa","dash.kpiCoursesSub":"{n} khóa Pro đã mở khóa","dash.weekTitle":"Thời gian học 7 ngày qua","dash.weekTotal":"375 phút / tuần","dash.minShort":"p","dash.heatTitle":"Bản đồ hoạt động (12 tuần)","dash.heatSub":"Mỗi ô là một ngày, càng sáng là bạn học càng nhiều.","dash.less":"Ít","dash.more":"Nhiều","dash.heatCell":"{day}: {val} hoạt động","dash.langProgress":"Tiến độ theo ngôn ngữ","dash.theoryTitle":"Tiến độ đọc lý thuyết","dash.theoryOpen":"Mở Lý thuyết","dash.yourCourses":"Khóa học của bạn","dash.exploreMore":"Khám phá thêm","dash.continue":"Học tiếp","dash.badges":"Huy hiệu thành tích","auth.title":"Bắt đầu hành trình lập trình cùng Ông Bạn Chí Code","auth.sub":"Một tài khoản duy nhất để luyện code 5 ngôn ngữ, lưu điểm XP và học toàn bộ khóa học Pro.","auth.perk1":"Chấm code trực tiếp trên trình duyệt","auth.perk2":"Lưu Streak & tiến độ trong tài khoản","auth.perk3":"Tặng mã CHICODE20 giảm 20% khóa Pro","auth.register":"Đăng ký","auth.login":"Đăng nhập","auth.name":"Tên hiển thị của bạn","auth.namePh":"Ví dụ: Nguyễn Chí Công","auth.password":"Mật khẩu","auth.agreePre":"Tôi đồng ý với","auth.agreeMid":"và cho phép xử lý dữ liệu cá nhân theo","auth.submitRegister":"Bắt đầu học miễn phí","auth.mobileTitle":"Tạo tài khoản miễn phí","auth.welcomeBack":"Chào mừng quay lại!","auth.google":"Tiếp tục với Google","auth.orEmail":"hoặc dùng email","auth.forgot":"Quên mật khẩu?","auth.pwHint":"Ít nhất 6 ký tự","auth.showPw":"Hiện mật khẩu","auth.hidePw":"Ẩn mật khẩu","auth.noAccount":"Chưa có tài khoản?","auth.haveAccount":"Đã có tài khoản?","auth.backToLogin":"Quay lại đăng nhập","auth.resetTitle":"Đặt lại mật khẩu","auth.resetSub":"Nhập email hoặc username, mình sẽ gửi đường link tạo mật khẩu mới tới email của tài khoản.","auth.sendReset":"Gửi link đặt lại mật khẩu","auth.resetSent":"Đã gửi email tới {email}. Mở hộp thư (kể cả mục Spam) và bấm vào link để đặt mật khẩu mới.","auth.localMode":"Chế độ thử: web chưa kết nối Firebase nên tài khoản chỉ lưu trên trình duyệt này.","auth.errAgree":"Bạn cần đồng ý Điều khoản sử dụng để tạo tài khoản.","auth.errEmailInUse":"Email này đã có tài khoản. Hãy chuyển sang Đăng nhập.","auth.errInvalidEmail":"Email chưa đúng định dạng.","auth.errWeakPassword":"Mật khẩu cần ít nhất 6 ký tự.","auth.errWrongLogin":"Email hoặc mật khẩu chưa đúng.","auth.errTooMany":"Bạn thử quá nhiều lần. Đợi vài phút rồi thử lại nhé.","auth.errNetwork":"Mất kết nối mạng. Kiểm tra Internet rồi thử lại.","auth.errPopupClosed":"Bạn đã đóng cửa sổ đăng nhập Google.","auth.errPopupBlocked":"Trình duyệt chặn cửa sổ đăng nhập. Hãy cho phép pop-up rồi thử lại.","auth.errDomain":"Tên miền này chưa được thêm vào Firebase (Authentication → Settings → Authorized domains).","auth.errNotEnabled":"Phương thức đăng nhập này chưa được bật trong Firebase.","auth.errGeneric":"Có lỗi xảy ra, bạn thử lại nhé.","nav.login":"Đăng nhập","nav.practiceShort":"Luyện code","sync.loading":"Đang tải tiến độ…","sync.saving":"Đang lưu…","sync.saved":"Đã đồng bộ lên đám mây","sync.error":"Chưa lưu được — sẽ thử lại khi có mạng","toast.loginToBuy":"Đăng nhập để mua khóa học và lưu vào tài khoản nhé!","acc.loading":"Đang tải tài khoản…","acc.activities":"hoạt động","acc.weekTitle":"Hoạt động 7 ngày qua","acc.weekTotal":"{n} hoạt động / tuần","acc.heatEmpty":"Chưa có hoạt động nào. Đọc một bài lý thuyết hoặc giải một bài tập để ô đầu tiên sáng lên!","acc.joined":"Tham gia {date}","auth.submitLogin":"Tiếp tục vào học","auth.or":"hoặc","auth.demo":"Vào nhanh bằng tài khoản Demo","cart.title":"Giỏ hàng ({n})","cart.empty":"Giỏ hàng đang trống","cart.emptySub":"Chọn khóa học Pro bạn muốn nâng cấp ở trang Khóa học nhé.","cart.remove":"Xóa khóa học","cart.couponPh":"Nhập mã CHICODE20","cart.apply":"Áp dụng","cart.couponOk":"Áp dụng thành công mã CHICODE20 (-20%)!","cart.couponBad":"Mã không hợp lệ. Thử nhập: CHICODE20","cart.subtotal":"Tạm tính","cart.discount":"Giảm giá (CHICODE20)","cart.total":"Tổng thanh toán","cart.taxIncluded":"Giá đã bao gồm thuế theo quy định.","cart.deliveryNote":"Khóa học trực tuyến, không phí giao hàng; kích hoạt ngay khi thanh toán được xác nhận.","cart.agreePre":"Tôi đã đọc và đồng ý với","cart.checkout":"Thanh toán & Mở khóa ngay","legal.terms":"Điều khoản sử dụng","legal.privacy":"Chính sách bảo vệ dữ liệu cá nhân","legal.refund":"Chính sách hoàn tiền","legal.viOnly":"","ds.eyebrow":"Tài liệu nội bộ UI Kit","ds.sub":"Quy chuẩn màu sắc & typography dùng chung cho toàn bộ dự án React + Tailwind. Nhấn vào ô màu để sao chép mã HEX.","ds.typo":"Typography chuẩn","footer.followTitle":"Theo dõi Ông Bạn Chí Code","footer.followSub":"Video mẹo tin học, lập trình và AI mỗi ngày — ngắn gọn, làm theo được ngay.","footer.ytHandle":"@ongbanchicode","footer.ttHandle":"@ongbanchicode","footer.fbHandle":"Fanpage Ông Bạn Chí Code","footer.ghHandle":"@congnc-mindx","footer.slogan":"Từ số không tròn, tới khi code chuẩn. Học lập trình thực chiến và luyện code tương tác.","footer.explore":"Khám phá","footer.about":"Giới thiệu","footer.policies":"Chính sách","footer.contact":"Liên hệ","footer.moit":"Đã thông báo Bộ Công Thương","footer.rights":"Bảo lưu mọi quyền.","footer.designSystem":"Design System (Nội bộ)","md.copy":"Sao chép","md.copied":"Đã chép","md.run":"Chạy thử","md.running":"Đang chạy…","md.pyLoading":"Đang tải trình chạy Python (chỉ lần đầu, vài giây)…","md.pyLoadError":"Không tải được trình chạy Python. Kiểm tra kết nối mạng rồi thử lại.","md.edit":"Sửa code","md.reset":"Khôi phục code gốc","md.preview":"Xem kết quả","md.result":"Kết quả","md.noOutput":"Chương trình chạy xong, không in gì ra.","md.tip":"Mẹo nhỏ","md.note":"Ghi chú","md.warn":"Cẩn thận","md.toc":"Trên trang này","blog.badge":"Blog Ông Bạn Chí Code","blog.title":"Chuyện code, mẹo học và kinh nghiệm thật","blog.sub":"Bài viết ngắn gọn, dễ đọc cho người mới lẫn người đã biết code: lộ trình học, sửa lỗi, công cụ và AI.","blog.search":"Tìm bài viết...","blog.allTags":"Tất cả","blog.latest":"Bài nổi bật","blog.read":"Đọc bài","blog.readMinutes":"{n} phút đọc","blog.emptyTitle":"Chưa có bài viết phù hợp","blog.emptySub":'Thử từ khóa khác hoặc chọn lại "Tất cả".',"blog.back":"Tất cả bài viết","blog.notFound":"Không tìm thấy bài viết này.","blog.share":"Thấy hay thì chia sẻ cho bạn bè nhé!","blog.copyLink":"Sao chép link","blog.related":"Đọc tiếp","blog.authorRole":"Tác giả","blog.ctaTheory":"Học lý thuyết dễ hiểu","blog.ctaTheorySub":"Lập trình, Scratch, GameMaker, OOP, thuật toán","blog.ctaPractice":"Luyện code có chấm điểm","blog.ctaPracticeSub":"Gõ code, nhận XP, giữ Streak","theory.badge":"Lý thuyết lập trình • Miễn phí","theory.titleLead":"Lý thuyết lập trình","theory.titleHighlight":"đọc là hiểu","theory.sub":"Mỗi bài ngắn gọn, ví dụ đời thường, code chạy thử ngay trong trang. Chọn một ngôn ngữ và học theo thứ tự, hoặc so sánh nhanh cách viết giữa các ngôn ngữ.","theory.how1":"Đọc ý chính","theory.how1Desc":"Giải thích bằng ví dụ quen thuộc, không thuật ngữ khó.","theory.how2":"Chạy thử code","theory.how2Desc":'Nhấn "Chạy thử" hoặc sửa code ngay trong bài.',"theory.how3":"Luyện tập","theory.how3Desc":"Sang mục Luyện code làm bài có chấm điểm.","theory.pickEyebrow":"Chọn chủ đề","theory.pickTitle":"Hôm nay bạn muốn học gì?","theory.completed":"Hoàn thành","theory.moreLessons":"+{n} bài nữa","theory.minutes":"{n} phút","theory.start":"Học {name}","theory.continue":"Học tiếp","theory.compareEyebrow":"So sánh nhanh","theory.compareTitle":"Cùng một ý tưởng, bốn cách viết","theory.compareSub":"Chọn một khái niệm để xem Python, JavaScript, C++ và Java viết khác nhau thế nào.","theory.notFound":"Không tìm thấy bài lý thuyết này.","theory.backAll":"Tất cả ngôn ngữ","theory.progressOf":"Đã hiểu {done}/{total} bài","theory.topicsCount":"{n} chủ đề","theory.switchLang":"Xem bài này bằng:","theory.lessonN":"Bài {n}/{total}","theory.allLessons":"Danh sách bài","theory.understood":"Đã hiểu","theory.markRead":"Đánh dấu đã hiểu","theory.checkTitle":"Hiểu bài rồi chứ?","theory.doneTitle":"Tuyệt vời, bạn đã hiểu bài này!","theory.checkSub":"Đánh dấu để theo dõi tiến độ (+10 XP), rồi làm bài tập để nhớ lâu hơn.","theory.practice":"Luyện {name}","theory.lessonNav":"Chuyển bài","theory.prev":"Bài trước","theory.next":"Bài tiếp theo","theory.trackDone":"Hết bài rồi!","theory.pickAnother":"Chọn ngôn ngữ khác để học tiếp"},sv={"brand.tagline":"Your coding buddy — plain lessons, good ideas!","brand.motto":"From absolute zero to clean code.","meta.home":"Ông Bạn Chí Code — Practical Programming & Interactive Coding","cta.startFree":"Start for free","cta.startShort":"Start","auth.slogan":"Untangling tech, connecting passions.","auth.identifier":"Email or username","auth.regHint":"Enter an email or pick a username — add the other later in your profile","auth.regEmailHint":"A username is created for you; change it in your profile","auth.errNeedId":"Enter an email or a username.","auth.errRecentLogin":"For security, log out and log back in before changing your email.","auth.errNoEmail":"This account has no email yet, so the password can’t be reset. Contact support in the footer.","acc.username":"Username","acc.email":"Email","acc.emailPh":"Add an email to recover your password","acc.emailSent":"Confirmation sent to {email}. Click the link in it to change your email, then log in again.","acc.noEmailWarn":"No email yet — add one so you can recover your password.","auth.usernameRule":"3–20 characters: lowercase letters, numbers, . or _","auth.usernameChecking":"Checking…","auth.usernameOk":"This username is available","auth.errUsernameTaken":"That username is taken","auth.errUsernameInvalid":"Usernames are 3–20 characters: lowercase letters, numbers, . or _","legal.privacyShort":"Privacy Policy","acc.editProfile":"Edit profile","acc.displayName":"Display name","acc.bio":"Short bio","acc.bioPh":"e.g. 9th grader who loves making games","acc.save":"Save","acc.cancel":"Cancel","acc.saved":"Profile saved!","acc.yearTotal":"{n} activities in the last 12 months","acc.currentStreak":"Current streak","acc.longestStreak":"Longest streak","acc.activeDays":"Active days","acc.bestDay":"Busiest day","acc.ordersTitle":"Orders","acc.orderPending":"Awaiting confirmation","acc.orderPaid":"Paid","acc.noOrders":"No orders yet.","pay.title":"Scan the QR code to pay","pay.doneTitle":"Order received","pay.back":"Back to cart","pay.step1":"Cart","pay.step2":"Transfer","pay.step3":"Confirm","pay.toPayment":"Continue to payment","pay.loginToPay":"Log in to pay","pay.scan":"Open your banking or e-wallet app, scan the QR code and transfer.","pay.qrAlt":"Payment QR code","pay.qrMissing":"No QR image yet. The site owner should place it at:","pay.amount":"Amount","pay.content":"Transfer note","pay.bank":"Bank","pay.accountNumber":"Account number","pay.accountName":"Account holder","pay.contentNote":"Use the exact transfer note {code} and amount so your course is unlocked as fast as possible.","pay.iPaid":"I've made the transfer","pay.iPaidNote":"Press after your transfer succeeds","pay.error":"Couldn't record your order. Check your connection and try again.","pay.pending":"Awaiting payment confirmation","pay.thanks":"Thank you for your support!","pay.doneSub":"Your course will be unlocked in your account as soon as the payment arrives, within {hours} hours at most. Track the order status on your account page.","pay.orderCode":"Order code","pay.viewOrders":"View my orders","pay.activationNote":"Pay by QR bank transfer; the course is unlocked after confirmation, within {hours} hours.","common.free":"Free","nav.themeDark":"Switch to dark mode","nav.themeLight":"Switch to light mode","nav.feedback":"Send feedback","nav.more":"More","fab.label":"Quick code","fab.full":"Open full page","nav.roadmap":"Learning paths","nav.playground":"Playground","nav.leaderboard":"Leaderboard","nav.about":"About","fb.title":"Send feedback","fb.sub":"Every message gets read!","fb.kind.idea":"Idea","fb.kind.bug":"Bug","fb.kind.love":"Praise","fb.ph.idea":"Which lessons or features would you like to see?","fb.ph.bug":"Which page broke, and what did you click?","fb.ph.love":"What do you like most about the site?","fb.email":"Your email for a reply (optional)","fb.send":"Send feedback","fb.thanks":"Thank you so much!","fb.thanksSub":"Your feedback has reached Ông Bạn Chí Code.","fb.error":"Could not send — please try again in a moment.","toast.locked":"This account has been locked. Contact chicongnguyen.dev@gmail.com if this is a mistake.","common.close":"Close","common.and":"and","common.addToCart":"Add to cart","common.lessonsCount":"{n} lessons","common.lessonsShort":"{n} lessons","common.exercisesCount":"{n} exercises","content.fallback":"This article is currently only available in Vietnamese.","lang.label":"Language","lang.autoNote":"On your first visit, the language follows your browser settings.","nav.aria":"Main navigation","nav.home":"Home","nav.courses":"Courses","nav.theory":"Theory","nav.practice":"Practice","nav.blog":"Blog","nav.learn":"Learn","nav.coursesDesc":"Structured paths, from free to Pro","nav.theoryDesc":"Fundamentals of 5 languages, made easy","nav.practiceDesc":"Code in your browser with automatic grading","nav.account":"Account","nav.profile":"Your profile","nav.myCourses":"My courses","nav.myProgress":"Learning progress","nav.myBadges":"Badges","nav.admin":"Site admin","nav.streakDays":"{n} days","acc.tabOverview":"Overview","acc.tabProgress":"Progress","acc.tabCourses":"Courses","acc.tabBadges":"Badges","acc.signInTitle":"Sign in to view your account","acc.signInSub":"Create a free account to keep your XP, streak, theory progress and courses.","acc.streakLabel":"day learning streak","acc.lessonsLabel":"theory lessons understood","acc.memberSince":"Ông Bạn Chí Code member","acc.seeAll":"See all","acc.badgesTitle":"Badges unlocked ({n}/{total})","nav.openCart":"Open cart","nav.openMenu":"Open menu","nav.logout":"Log out","nav.xpStreak":"{xp} XP • {streak}-day streak","toast.welcome":"Welcome to Ông Bạn Chí Code, {name}!","toast.logout":"You have been logged out.","toast.addedToCart":"Course added to your cart.","toast.checkout":"Payment successful! Your courses are unlocked in your account.","toast.solved":"Excellent! You earned +{xp} XP.","toast.lessonRead":"Lesson understood! +10 XP","home.badge":"Easy theory + Interactive coding + Practical learning paths","home.titleLead":"Learn to code with","home.subtitle":"Read short, clear theory for many languages, write code right in your browser with automatic test grading, earn XP every day and level up with hands-on Pro courses.","home.ctaPractice":"Start practising","home.ctaTheory":"Learn the theory ({n} topics)","home.statLearnersValue":"15,000+","home.statExercisesValue":"200+","home.statRatingValue":"4.9/5","home.statLearners":"Active learners","home.statExercises":"Auto-graded exercises","home.statRating":"Course rating","home.codeComment":"// A little every day — code until it clicks","home.codeResult":"// Test run","home.passedAll":"All test cases passed!","home.passedSub":"+50 XP • Keep your streak going","home.tryNow":"Try it","home.langEyebrow":"Pick the language you want to master","home.langTitle":"Theory and practice in one place","home.langAll":"See all languages","home.practiceNow":"Practise now","home.theoryEyebrow":"Programming theory","home.theoryTitle":"Understand first, then type","home.theorySub":"Short lessons with runnable examples right on the page and quick tips to remember.","home.theoryAll":"Open Theory","home.whyTitle":"Why learners choose Ông Bạn Chí Code","home.whySub":"Designed around how people really learn to code: understand the fundamentals and finish with projects you can show.","home.why1Title":"Learn a bit, practise a bit","home.why1Desc":"A clear 3-pane IDE with step-by-step hints helps you solve problems yourself instead of copying answers.","home.why2Title":"Gamification keeps you going","home.why2Desc":"Earn XP, keep your streak and follow a 12-week heatmap on your account page.","home.why3Title":"Pro paths with real projects","home.why3Desc":"Paid courses go deep into React, Tailwind and Python AI project architecture plus real interview practice.","home.featuredEyebrow":"Featured courses","home.featuredTitle":"From free foundations to Pro projects","home.featuredAll":"Browse all courses","home.blogEyebrow":"Blog","home.blogTitle":"Latest from Ông Bạn Chí Code","home.blogAll":"See all articles","home.bannerCoupon":"New member code: CHICODE20 (-20%)","home.bannerTitle":"Ready to write your first line of code today?","home.bannerSub":"Create an account in 10 seconds to save your progress and XP and unlock the free exercise library.","home.openDashboard":"Open my account","home.startFreeNow":"Start for free now","home.viewCourses":"View courses","courses.badge":"Ông Bạn Chí Code courses","courses.title":"Structured paths from zero to real projects","courses.couponPre":"Enter","courses.couponPost":"in your cart to get 20% off any Pro course.","courses.search":"Search React, Python, C++ courses...","courses.all":"All","courses.pro":"Pro","courses.emptyTitle":"No matching courses","courses.emptySub":'Try another keyword or reset the filter to "All".',"courses.viewSyllabus":"View syllabus","courses.startLearning":"Start learning & practising","courses.inCart":"Added to cart","detail.students":"{n} learners","detail.outcomes":"What you will be able to do","detail.syllabus":"Syllabus","detail.preview":"Preview","detail.start":"Start learning","detail.inCart":"In your cart","practice.step1":"Step 1/2 • Choose a programming language","practice.pickTitle":"Which language do you want to practise today?","practice.pickSub":"Pick a language that fits your goal to open the 3-pane workspace with automatic test grading and XP.","practice.exerciseCount":"{n} exercises","practice.progress":"Progress","practice.start":"Practise {name}","practice.changeLang":"Change language","practice.exerciseN":"Task {n}","practice.reset":"Reset","practice.paneTask":"Task","practice.level.basic":"Basic","practice.level.intermediate":"Intermediate","practice.level.advanced":"Advanced","practice.grading":"Grading…","practice.pyFirstLoad":"The first run takes a few seconds to load Python; later runs are fast.","practice.nextExercise":"Next","practice.paneCode":"Code","practice.paneResult":"Result","practice.run":"Run & grade","practice.solved":"Solved","practice.readTheory":"Review {name} theory","practice.examples":"Examples","practice.hints":"Step-by-step hints","practice.nextHint":"Show next hint","practice.fillSolution":"Fill in solution","practice.hintN":"Hint {n}","practice.lines":"{n} lines","practice.previewNote":"Live result of your HTML/CSS code:","practice.notRun":"Tests not run yet","practice.notRunSub":'Press "Run & grade" to check the test cases and earn XP.',"practice.compileError":"Compile / runtime error","practice.allPassed":"100% correct! +{xp} XP","practice.notAllPassed":"Not all test cases passed yet","practice.expected":"Expected","practice.actual":"Actual","dash.hello":"Hi {name}!","dash.userSub":"Your coding progress and courses are synced here.","dash.toNextLevel":"{cur}/250 XP to Level {next}","dash.keepPracticing":"Keep practising","dash.kpiStreak":"Streak","dash.days":"{n} days","dash.kpiStreakSub":"Learn daily to keep it going","dash.kpiXp":"Total XP","dash.kpiXpSub":"Current level: Lv.{level}","dash.kpiSolved":"Solved","dash.exercises":"{n} tasks","dash.kpiSolvedSub":"{n} theory lessons understood","dash.kpiCourses":"Courses owned","dash.courses":"{n} courses","dash.kpiCoursesSub":"{n} Pro courses unlocked","dash.weekTitle":"Study time, last 7 days","dash.weekTotal":"375 min / week","dash.minShort":"m","dash.heatTitle":"Activity map (12 weeks)","dash.heatSub":"Each square is a day — the brighter, the more you learned.","dash.less":"Less","dash.more":"More","dash.heatCell":"{day}: {val} activities","dash.langProgress":"Progress by language","dash.theoryTitle":"Theory reading progress","dash.theoryOpen":"Open Theory","dash.yourCourses":"Your courses","dash.exploreMore":"Explore more","dash.continue":"Continue","dash.badges":"Achievements","auth.title":"Start your coding journey with Ông Bạn Chí Code","auth.sub":"One account to practise 5 languages, save your XP and take every Pro course.","auth.perk1":"Code graded right in your browser","auth.perk2":"Streak & progress saved to your account","auth.perk3":"CHICODE20: 20% off Pro courses","auth.register":"Sign up","auth.login":"Log in","auth.name":"Display name","auth.namePh":"e.g. Alex Nguyen","auth.password":"Password","auth.agreePre":"I agree to the","auth.agreeMid":"and allow my personal data to be processed under the","auth.submitRegister":"Start learning for free","auth.mobileTitle":"Create a free account","auth.welcomeBack":"Welcome back!","auth.google":"Continue with Google","auth.orEmail":"or use email","auth.forgot":"Forgot password?","auth.pwHint":"At least 6 characters","auth.showPw":"Show password","auth.hidePw":"Hide password","auth.noAccount":"Don't have an account?","auth.haveAccount":"Already have an account?","auth.backToLogin":"Back to log in","auth.resetTitle":"Reset your password","auth.resetSub":"Enter your email or username and we'll send a reset link to the account's email.","auth.sendReset":"Send reset link","auth.resetSent":"Email sent to {email}. Open your inbox (check Spam too) and click the link to set a new password.","auth.localMode":"Test mode: Firebase is not connected yet, so accounts are only stored in this browser.","auth.errAgree":"Please accept the Terms of Use to create an account.","auth.errEmailInUse":"This email already has an account. Switch to Log in.","auth.errInvalidEmail":"That email address looks wrong.","auth.errWeakPassword":"Password needs at least 6 characters.","auth.errWrongLogin":"Wrong email or password.","auth.errTooMany":"Too many attempts. Please wait a few minutes.","auth.errNetwork":"No connection. Check your internet and try again.","auth.errPopupClosed":"The Google sign-in window was closed.","auth.errPopupBlocked":"Your browser blocked the sign-in pop-up. Allow pop-ups and try again.","auth.errDomain":"This domain is not authorised in Firebase (Authentication → Settings → Authorized domains).","auth.errNotEnabled":"This sign-in method is not enabled in Firebase.","auth.errGeneric":"Something went wrong, please try again.","nav.login":"Log in","nav.practiceShort":"Practice","sync.loading":"Loading progress…","sync.saving":"Saving…","sync.saved":"Synced to the cloud","sync.error":"Not saved yet — will retry when you're online","toast.loginToBuy":"Log in to buy courses and keep them in your account!","acc.loading":"Loading your account…","acc.activities":"activities","acc.weekTitle":"Activity, last 7 days","acc.weekTotal":"{n} activities / week","acc.heatEmpty":"No activity yet. Read a theory lesson or solve an exercise to light up the first square!","acc.joined":"Joined {date}","auth.submitLogin":"Continue learning","auth.or":"or","auth.demo":"Enter with a demo account","cart.title":"Cart ({n})","cart.empty":"Your cart is empty","cart.emptySub":"Pick a Pro course on the Courses page.","cart.remove":"Remove course","cart.couponPh":"Enter code CHICODE20","cart.apply":"Apply","cart.couponOk":"Code CHICODE20 applied (-20%)!","cart.couponBad":"Invalid code. Try: CHICODE20","cart.subtotal":"Subtotal","cart.discount":"Discount (CHICODE20)","cart.total":"Total","cart.taxIncluded":"Prices include applicable taxes.","cart.deliveryNote":"Online course, no shipping fee; activated as soon as payment is confirmed.","cart.agreePre":"I have read and agree to the","cart.checkout":"Pay & unlock now","legal.terms":"Terms of Use","legal.privacy":"Personal Data Protection Policy","legal.refund":"Refund Policy","legal.viOnly":"Legal pages are published in Vietnamese only, as required for websites registered in Vietnam. The Vietnamese text is the official version.","ds.eyebrow":"Internal UI kit docs","ds.sub":"Shared colour and typography tokens for the whole React + Tailwind project. Click a swatch to copy its HEX code.","ds.typo":"Typography","footer.followTitle":"Follow Ông Bạn Chí Code","footer.followSub":"Daily tips on computing, coding and AI — short and easy to follow.","footer.ytHandle":"@ongbanchicode","footer.ttHandle":"@ongbanchicode","footer.fbHandle":"Ông Bạn Chí Code page","footer.ghHandle":"@congnc-mindx","footer.slogan":"From absolute zero to clean code. Practical programming and interactive coding.","footer.explore":"Explore","footer.about":"About","footer.policies":"Policies","footer.contact":"Contact","footer.moit":"Registered with the Ministry of Industry and Trade","footer.rights":"All rights reserved.","footer.designSystem":"Design System (internal)","md.copy":"Copy","md.copied":"Copied","md.run":"Run","md.running":"Running…","md.pyLoading":"Loading the Python runner (first time only, a few seconds)…","md.pyLoadError":"Could not load the Python runner. Check your connection and try again.","md.edit":"Edit","md.reset":"Restore original code","md.preview":"Preview","md.result":"Result","md.noOutput":"The program finished without printing anything.","md.tip":"Tip","md.note":"Note","md.warn":"Careful","md.toc":"On this page","blog.badge":"Ông Bạn Chí Code Blog","blog.title":"Coding stories, study tips and real experience","blog.sub":"Short, easy reads for beginners and coders alike: learning paths, fixing errors, tools and AI.","blog.search":"Search articles...","blog.allTags":"All","blog.latest":"Featured","blog.read":"Read","blog.readMinutes":"{n} min read","blog.emptyTitle":"No matching articles yet","blog.emptySub":'Try another keyword or pick "All".',"blog.back":"All articles","blog.notFound":"Article not found.","blog.share":"Found it useful? Share it with a friend!","blog.copyLink":"Copy link","blog.related":"Read next","blog.authorRole":"Author","blog.ctaTheory":"Learn the theory","blog.ctaTheorySub":"Coding, Scratch, GameMaker, OOP, algorithms","blog.ctaPractice":"Practise with grading","blog.ctaPracticeSub":"Write code, earn XP, keep your streak","theory.badge":"Programming theory • Free","theory.titleLead":"Programming theory","theory.titleHighlight":"that just makes sense","theory.sub":"Short lessons, everyday examples and code you can run right on the page. Pick a language and follow the order, or quickly compare how each language writes the same idea.","theory.how1":"Read the key idea","theory.how1Desc":"Explained with familiar examples, no heavy jargon.","theory.how2":"Run the code","theory.how2Desc":'Press "Run" or edit the code inside the lesson.',"theory.how3":"Practise","theory.how3Desc":"Head to Practice for graded exercises.","theory.pickEyebrow":"Choose a topic","theory.pickTitle":"What do you want to learn today?","theory.completed":"Completed","theory.moreLessons":"+{n} more lessons","theory.minutes":"{n} min","theory.start":"Learn {name}","theory.continue":"Continue","theory.compareEyebrow":"Quick comparison","theory.compareTitle":"One idea, four ways to write it","theory.compareSub":"Pick a concept to see how Python, JavaScript, C++ and Java write it differently.","theory.notFound":"Lesson not found.","theory.backAll":"All languages","theory.progressOf":"{done}/{total} lessons understood","theory.topicsCount":"{n} topics","theory.switchLang":"View this lesson in:","theory.lessonN":"Lesson {n}/{total}","theory.allLessons":"All lessons","theory.understood":"Understood","theory.markRead":"Mark as understood","theory.checkTitle":"Got it?","theory.doneTitle":"Great, you’ve got this lesson!","theory.checkSub":"Mark it to track your progress (+10 XP), then do an exercise so it sticks.","theory.practice":"Practise {name}","theory.lessonNav":"Lesson navigation","theory.prev":"Previous","theory.next":"Next lesson","theory.trackDone":"That’s all for now!","theory.pickAnother":"Pick another language to keep going"},er={vi:rv,en:sv},aa=[{id:"vi",label:"Tiếng Việt",short:"VI",flag:"🇻🇳"},{id:"en",label:"English",short:"EN",flag:"🇬🇧"}],Md="obcc_lang";function lv(){var n;try{const e=(n=navigator.languages)!=null&&n.length?navigator.languages:[navigator.language];for(const t of e){const i=String(t||"").toLowerCase();if(i.startsWith("vi"))return"vi";if(i.startsWith("en"))return"en"}}catch{}return"en"}function cv(){try{const n=localStorage.getItem(Md);if(n==="vi"||n==="en")return n}catch{}return lv()}const Ld=k.createContext(null);function hv(n,e){return e?n.replace(/\{(\w+)\}/g,(t,i)=>e[i]!==void 0?e[i]:t):n}function uv({children:n,overrides:e,forceLang:t}){var p;const i=zt(),a=e||((p=i.site)==null?void 0:p.texts)||{},o=ko(i.site),[s,c]=k.useState(cv),l=t||s,h=d=>{c(d);try{localStorage.setItem(Md,d)}catch{}};k.useEffect(()=>{t||(document.documentElement.lang=l)},[l,t]);const y=k.useMemo(()=>{const d=er[l]||er.vi,v=a[l]||{};return{lang:l,setLang:h,t:(g,f)=>{var S;const _=(v[g]||void 0)??(o||(S=ov[l])==null?void 0:S[g])??d[g]??er.vi[g]??g;return typeof _=="string"?hv(_,f):_},pick:g=>g&&typeof g=="object"&&("vi"in g||"en"in g)?g[l]??g.vi:g,money:g=>l==="vi"?`${g.toLocaleString("vi-VN")}đ`:`${g.toLocaleString("en-US")} ₫`,num:g=>g.toLocaleString(l==="vi"?"vi-VN":"en-US"),date:g=>{const f=new Date(g);return Number.isNaN(f.getTime())?g:f.toLocaleDateString(l==="vi"?"vi-VN":"en-US",{day:"numeric",month:"long",year:"numeric"})}}},[l,a,o]);return r.jsx(Ld.Provider,{value:y,children:n})}function tn(){return k.useContext(Ld)}function dv({compact:n=!1}){const{lang:e,setLang:t,t:i}=tn(),[a,o]=k.useState(!1),s=k.useRef(null),c=aa.find(l=>l.id===e)||aa[0];return k.useEffect(()=>{if(!a)return;const l=y=>{s.current&&!s.current.contains(y.target)&&o(!1)},h=y=>y.key==="Escape"&&o(!1);return document.addEventListener("mousedown",l),document.addEventListener("keydown",h),()=>{document.removeEventListener("mousedown",l),document.removeEventListener("keydown",h)}},[a]),n?r.jsx("div",{className:"flex rounded-xl border border-slate-800 bg-canvas p-1 text-xs font-bold",role:"group","aria-label":i("lang.label"),children:aa.map(l=>r.jsxs("button",{onClick:()=>t(l.id),"aria-pressed":e===l.id,className:`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-2 transition ${e===l.id?"bg-sky-500 text-slate-950":"text-slate-400 hover:text-white"}`,children:[r.jsx(nr,{code:l.id,className:"h-4 w-4"}),l.label]},l.id))}):r.jsxs("div",{ref:s,className:"relative",children:[r.jsx("button",{onClick:()=>o(l=>!l),"aria-haspopup":"listbox","aria-expanded":a,"aria-label":i("lang.label"),title:`${i("lang.label")}: ${c.label}`,className:`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-2 sm:h-9 sm:w-9 transition hover:scale-105 ${a?"ring-sky-500/60":"ring-transparent hover:ring-slate-700"}`,children:r.jsx(nr,{code:c.id,className:"h-7 w-7 sm:h-8 sm:w-8"})}),a&&r.jsx("ul",{role:"listbox",className:"absolute right-0 top-12 z-50 w-48 max-w-[calc(100vw-2rem)] origin-top-right animate-[pop_.15s_ease-out] overflow-hidden rounded-2xl border border-slate-800 bg-surface p-1.5 shadow-2xl shadow-sky-950/40",children:[...aa].sort((l,h)=>l.label.localeCompare(h.label)).map(l=>r.jsx("li",{children:r.jsxs("button",{role:"option","aria-selected":e===l.id,onClick:()=>{t(l.id),o(!1)},className:`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition ${e===l.id?"bg-sky-500/10 text-white":"text-slate-300 hover:bg-slate-800/70 hover:text-white"}`,children:[r.jsx(nr,{code:l.id,className:"h-7 w-7"}),r.jsx("span",{className:"flex-1",children:l.label}),e===l.id&&r.jsx(Ys,{className:"h-4 w-4 text-sky-400"})]})},l.id))})]})}const gv="obcc_theme",ns=new Set;function Dc(){return document.documentElement.classList.contains("light")?"light":"dark"}function es(n){const e=document.documentElement;e.classList.add("theme-anim"),e.classList.toggle("light",n==="light");try{localStorage.setItem(gv,n)}catch{}const t=document.querySelector('meta[name="theme-color"]');t&&t.setAttribute("content",n==="light"?"#F4F7FB":"#111C3A"),window.clearTimeout(es._t),es._t=window.setTimeout(()=>e.classList.remove("theme-anim"),400),ns.forEach(i=>i(n))}function mv(){const[n,e]=k.useState(Dc);k.useEffect(()=>(ns.add(e),()=>ns.delete(e)),[]);const t=k.useCallback(()=>es(Dc()==="light"?"dark":"light"),[]);return{theme:n,toggle:t}}function pv({className:n=""}){const{theme:e,toggle:t}=mv(),{t:i}=tn(),a=e==="light";return r.jsxs("button",{type:"button",onClick:t,"aria-label":i(a?"nav.themeDark":"nav.themeLight"),title:i(a?"nav.themeDark":"nav.themeLight"),className:`relative flex h-8 w-8 shrink-0 sm:h-9 sm:w-9 items-center justify-center overflow-hidden rounded-full border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-sky-500/40 hover:text-white ${n}`,children:[r.jsx($p,{className:`absolute h-[18px] w-[18px] text-amber-500 transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] ${a?"rotate-0 scale-100 opacity-100":"-rotate-90 scale-0 opacity-0"}`}),r.jsx(zp,{className:`absolute h-[18px] w-[18px] text-sky-300 transition-all duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] ${a?"rotate-90 scale-0 opacity-0":"rotate-0 scale-100 opacity-100"}`})]})}const z={brand:"Ông Bạn Chí Code",domain:"congnc-mindx.github.io/ong-ban-chi-code",type:"ca-nhan",name:"Nguyễn Chí Công",representative:"",taxCode:"",businessRegNo:"",businessRegDate:"",businessRegPlace:"",address:"Gia Lâm, Hà Nội",phone:"",email:"ngchicong.dev@gmail.com",zalo:"",youtube:"https://www.youtube.com/@ongbanchicode",tiktok:"https://www.tiktok.com/@ongbanchicode",facebook:"https://www.facebook.com/ongbanchicode",github:"https://github.com/congnc-mindx",supportHours:"8:00 – 21:00, Thứ Hai đến Chủ nhật",moitUrl:"",moitBadge:"legal/da-thong-bao.png"},ts={updatedAt:"08/12/2026",refundDays:7,refundMaxProgress:20,refundProcessDays:7,complaintReplyHours:24,complaintResolveDays:7,activationHours:24},zn=ts,oa=()=>[`email ${z.email}`,z.phone].filter(Boolean).join(", ")||"các kênh liên hệ ở chân trang",Ja=[{id:"gioi-thieu",title:"Giới thiệu & thông tin chủ sở hữu",short:"Giới thiệu",sections:[{heading:"Về Ông Bạn Chí Code",body:[`${z.brand} là website học lập trình trực tuyến: luyện code tương tác miễn phí và bán các khóa học trực tuyến (khóa Pro) về lập trình web, JavaScript, React, Python, thuật toán và Firebase.`,"Khóa học được cung cấp dưới dạng nội dung số (video, bài đọc, bài tập) học trực tiếp trên website sau khi tài khoản được mở khóa; không có hàng hóa vật lý giao đi."]},{heading:"Thông tin chủ sở hữu website",body:["__OWNER_TABLE__"]}]},{id:"dieu-khoan",title:"Điều khoản sử dụng & điều kiện giao dịch chung",short:"Điều khoản sử dụng",sections:[{heading:"1. Phạm vi áp dụng",body:[`Điều khoản này áp dụng cho mọi người dùng truy cập, đăng ký tài khoản, luyện code và mua khóa học trên website ${z.brand}. Khi tạo tài khoản hoặc thanh toán, bạn xác nhận đã đọc, hiểu và đồng ý với Điều khoản này cùng các chính sách liên quan.`,"Người dùng chưa đủ 16 tuổi nên đăng ký và mua khóa học với sự đồng ý, giám sát của cha mẹ hoặc người giám hộ."]},{heading:"2. Tài khoản người dùng",body:[{list:["Bạn cung cấp thông tin đăng ký chính xác và tự bảo mật mật khẩu của mình.","Mỗi tài khoản dành cho một người học; không chia sẻ, cho thuê hoặc bán lại tài khoản.","Chúng tôi có quyền tạm khóa tài khoản vi phạm Điều khoản (chia sẻ trái phép, gian lận thanh toán, phát tán nội dung khóa học) sau khi đã thông báo cho bạn."]}]},{heading:"3. Quy trình mua khóa học",body:[{list:["Bước 1: Chọn khóa học, xem lộ trình, thời lượng, giá và thêm vào giỏ hàng.","Bước 2: Kiểm tra giỏ hàng, nhập mã giảm giá (nếu có) và xem tổng tiền thanh toán.","Bước 3: Đánh dấu đồng ý Điều khoản và Chính sách hoàn tiền, chọn phương thức và thanh toán.",'Bước 4: Hệ thống xác nhận đơn và mở khóa khóa học trong mục "Khóa học của tôi" của tài khoản. Hợp đồng mua bán được giao kết khi chúng tôi xác nhận đơn hàng thành công.']}]},{heading:"4. Giá và khuyến mại",body:["Giá khóa học niêm yết bằng Việt Nam đồng (VNĐ), đã bao gồm thuế theo quy định, không phát sinh phí giao hàng hay phí ẩn. Mã giảm giá chỉ áp dụng theo điều kiện công bố tại thời điểm sử dụng và không quy đổi thành tiền mặt."]},{heading:"5. Quyền và nghĩa vụ của người học",body:[{list:["Được cung cấp đầy đủ, trung thực thông tin về khóa học trước khi mua; được học đúng nội dung đã công bố.","Được hỗ trợ kỹ thuật, khiếu nại và yêu cầu hoàn tiền theo các chính sách trên website.","Không sao chép, ghi hình, tải về, chia sẻ hoặc bán lại nội dung khóa học dưới mọi hình thức.","Không dùng công cụ luyện code để chạy mã độc, tấn công hoặc làm gián đoạn hệ thống."]}]},{heading:"6. Quyền và nghĩa vụ của chủ sở hữu website",body:[{list:["Công khai đầy đủ thông tin chủ sở hữu, khóa học, giá và các chính sách giao dịch.","Cung cấp khóa học đúng nội dung, thời lượng đã công bố; báo trước khi thay đổi nội dung đáng kể.","Bảo vệ dữ liệu cá nhân của người học theo Chính sách bảo vệ dữ liệu cá nhân.","Tiếp nhận và giải quyết khiếu nại, hoàn tiền theo đúng cam kết."]}]},{heading:"7. Sở hữu trí tuệ",body:[`Toàn bộ video, bài giảng, bài tập, mã nguồn mẫu, logo và nhận diện thương hiệu ${z.brand} thuộc quyền sở hữu của chủ sở hữu website hoặc được cấp phép hợp pháp. Mua khóa học là mua quyền truy cập để học cá nhân, không phải mua quyền sở hữu nội dung.`]},{heading:"8. Giải quyết tranh chấp & luật áp dụng",body:["Điều khoản này được điều chỉnh theo pháp luật Việt Nam. Tranh chấp được ưu tiên giải quyết bằng thương lượng, hòa giải theo Chính sách giải quyết khiếu nại; nếu không thành, các bên có quyền yêu cầu cơ quan nhà nước có thẩm quyền hoặc Tòa án giải quyết.",`Chúng tôi có thể cập nhật Điều khoản; bản mới có hiệu lực kể từ khi đăng trên website và không áp dụng ngược cho đơn hàng đã thanh toán trước đó. Cập nhật lần cuối: ${zn.updatedAt}.`]}]},{id:"bao-mat",title:"Chính sách bảo vệ dữ liệu cá nhân",short:"Bảo vệ dữ liệu cá nhân",sections:[{heading:"1. Căn cứ",body:["Chính sách được xây dựng theo Luật Bảo vệ dữ liệu cá nhân 2025, Nghị định 356/2025/NĐ-CP, Luật Thương mại điện tử 2025 và Luật Bảo vệ quyền lợi người tiêu dùng 2023. Chúng tôi chỉ xử lý dữ liệu cá nhân khi có sự đồng ý của bạn, trừ trường hợp pháp luật quy định khác."]},{heading:"2. Dữ liệu chúng tôi thu thập",body:[{list:["Thông tin tài khoản: tên hiển thị, email, mật khẩu (được mã hóa).","Thông tin giao dịch: khóa học đã mua, số tiền, thời gian, mã giao dịch thanh toán. Chúng tôi không lưu số thẻ hay mật khẩu ngân hàng.","Dữ liệu học tập: bài đã giải, điểm XP, chuỗi ngày học (streak), tiến độ khóa học.","Dữ liệu kỹ thuật: loại trình duyệt, thiết bị, dữ liệu lưu trên trình duyệt (localStorage) để ghi nhớ đăng nhập và tiến độ."]},"Chúng tôi không thu thập dữ liệu cá nhân nhạy cảm."]},{heading:"3. Mục đích xử lý",body:[{list:["Tạo và quản lý tài khoản, mở khóa khóa học đã mua.","Lưu tiến độ học, chấm bài và cấp huy hiệu.","Xác nhận thanh toán, xuất chứng từ, hoàn tiền và giải quyết khiếu nại.","Gửi thông báo cần thiết về tài khoản, khóa học. Thư giới thiệu/quảng cáo chỉ gửi khi bạn đồng ý và bạn có thể hủy nhận bất cứ lúc nào."]}]},{heading:"4. Thời gian lưu trữ",body:["Dữ liệu tài khoản và học tập được lưu trong thời gian tài khoản còn hoạt động. Khi bạn yêu cầu xóa tài khoản, dữ liệu được xóa hoặc ẩn danh, trừ chứng từ giao dịch phải lưu theo pháp luật về kế toán, thuế."]},{heading:"5. Chia sẻ dữ liệu",body:["Chúng tôi không mua bán dữ liệu cá nhân. Dữ liệu chỉ được chia sẻ khi cần thiết cho: đơn vị trung gian thanh toán để xử lý giao dịch; nhà cung cấp hạ tầng lưu trữ (máy chủ, cơ sở dữ liệu) có cam kết bảo mật; cơ quan nhà nước có thẩm quyền khi có yêu cầu theo quy định pháp luật."]},{heading:"6. Quyền của bạn",body:[{list:["Được biết về việc xử lý dữ liệu cá nhân của mình.","Đồng ý hoặc rút lại sự đồng ý.","Xem, chỉnh sửa hoặc yêu cầu chỉnh sửa dữ liệu.","Yêu cầu xóa dữ liệu, hạn chế hoặc phản đối việc xử lý dữ liệu.","Yêu cầu cung cấp dữ liệu; khiếu nại, tố cáo, khởi kiện và yêu cầu bồi thường theo quy định."]},`Gửi yêu cầu qua ${oa()}. Chúng tôi xác nhận đã nhận yêu cầu và xử lý trong thời hạn pháp luật quy định.`]},{heading:"7. Bảo mật dữ liệu",body:["Website dùng kết nối mã hóa HTTPS; mật khẩu được mã hóa một chiều; quyền truy cập dữ liệu được giới hạn cho người có trách nhiệm. Khi xảy ra sự cố lộ lọt dữ liệu, chúng tôi sẽ thông báo cho bạn và cơ quan chức năng theo quy định."]},{heading:"8. Đơn vị xử lý dữ liệu & liên hệ",body:["__OWNER_SHORT__",`Cập nhật lần cuối: ${zn.updatedAt}.`]}]},{id:"thanh-toan",title:"Chính sách thanh toán",short:"Thanh toán",sections:[{heading:"1. Phương thức thanh toán",body:[{list:["Chuyển khoản ngân hàng / quét mã VietQR (nội dung chuyển khoản theo mã đơn hiển thị khi thanh toán).","Ví điện tử, thẻ nội địa hoặc thẻ quốc tế qua cổng thanh toán (khi được tích hợp)."]},"Chúng tôi không yêu cầu bạn cung cấp mật khẩu, mã OTP hay thông tin thẻ qua tin nhắn, điện thoại hoặc email."]},{heading:"2. Xác nhận thanh toán",body:[`Thanh toán qua cổng được xác nhận ngay. Chuyển khoản được đối soát và kích hoạt khóa học chậm nhất trong ${zn.activationHours} giờ. Nếu quá thời hạn mà khóa học chưa mở, vui lòng liên hệ ${oa()} kèm ảnh chụp giao dịch.`]},{heading:"3. Chứng từ",body:["Bạn có thể yêu cầu chứng từ/hóa đơn cho giao dịch theo quy định pháp luật về hóa đơn bằng cách gửi email kèm mã đơn hàng."]},{heading:"4. Hoàn tiền",body:["Tiền hoàn được trả về đúng tài khoản/phương thức bạn đã thanh toán, theo Chính sách đổi trả & hoàn tiền."]}]},{id:"kich-hoat",title:"Chính sách giao nhận & kích hoạt khóa học",short:"Giao nhận & kích hoạt",sections:[{heading:"1. Hình thức cung cấp",body:["Khóa học là nội dung số, được cung cấp trực tuyến trên website, không giao hàng vật lý và không tính phí vận chuyển. Phạm vi cung cấp: toàn quốc và mọi nơi có kết nối Internet."]},{heading:"2. Thời gian kích hoạt",body:[`Khóa học được mở trong mục "Khóa học của tôi" của tài khoản ngay khi thanh toán được xác nhận, chậm nhất ${zn.activationHours} giờ với hình thức chuyển khoản.`]},{heading:"3. Thời hạn truy cập",body:["Bạn được truy cập khóa học không giới hạn thời gian kể từ khi kích hoạt, trừ khi trang khóa học ghi rõ thời hạn khác. Trường hợp website ngừng hoạt động, chúng tôi sẽ thông báo trước và có phương án hỗ trợ người học."]}]},{id:"hoan-tien",title:"Chính sách đổi trả & hoàn tiền",short:"Đổi trả & hoàn tiền",sections:[{heading:"1. Trường hợp được hoàn tiền",body:[{list:[`Yêu cầu trong vòng ${zn.refundDays} ngày kể từ khi mua và đã học không quá ${zn.refundMaxProgress}% nội dung khóa học: hoàn 100% số tiền đã thanh toán.`,"Khóa học không đúng nội dung, thời lượng đã công bố, hoặc lỗi kỹ thuật từ phía chúng tôi khiến bạn không học được mà không khắc phục được: hoàn 100%.","Thanh toán trùng hoặc thanh toán nhầm khóa học (chưa học): hoàn 100% hoặc đổi sang khóa học khác có giá tương đương."]}]},{heading:"2. Trường hợp không áp dụng hoàn tiền",body:[{list:[`Đã quá ${zn.refundDays} ngày kể từ khi mua, hoặc đã học quá ${zn.refundMaxProgress}% nội dung (trừ trường hợp lỗi từ phía chúng tôi).`,"Tài khoản bị khóa do vi phạm Điều khoản sử dụng (chia sẻ tài khoản, phát tán nội dung)."]}]},{heading:"3. Đổi khóa học",body:["Trong thời hạn hoàn tiền, bạn có thể đổi sang khóa học khác: thanh toán thêm phần chênh lệch nếu khóa mới đắt hơn, hoặc được hoàn phần chênh lệch nếu rẻ hơn."]},{heading:"4. Quy trình",body:[{list:[`Gửi yêu cầu qua ${oa()}, ghi email tài khoản, mã đơn hàng và lý do.`,`Chúng tôi phản hồi trong ${zn.complaintReplyHours} giờ làm việc và thông báo kết quả xét duyệt.`,`Tiền được hoàn trong ${zn.refundProcessDays} ngày làm việc kể từ khi duyệt, về đúng phương thức đã thanh toán; khóa học được thu hồi khỏi tài khoản.`,"Chi phí giao dịch hoàn tiền (nếu có) do chúng tôi chịu."]}]}]},{id:"khieu-nai",title:"Chính sách giải quyết khiếu nại",short:"Giải quyết khiếu nại",sections:[{heading:"1. Kênh tiếp nhận",body:[`Bạn gửi phản ánh, khiếu nại qua ${oa()}${` (hỗ trợ ${z.supportHours})`}. Nội dung nên gồm: họ tên, email tài khoản, mã đơn hàng, mô tả sự việc và hình ảnh minh họa nếu có.`]},{heading:"2. Thời hạn",body:[{list:[`Xác nhận đã tiếp nhận: trong ${zn.complaintReplyHours} giờ làm việc.`,`Giải quyết và trả lời kết quả: trong ${zn.complaintResolveDays} ngày làm việc kể từ khi nhận đủ thông tin. Trường hợp phức tạp, chúng tôi thông báo cho bạn lý do và thời gian dự kiến.`]}]},{heading:"3. Nguyên tắc giải quyết",body:["Khiếu nại được giải quyết trên tinh thần thương lượng, hòa giải, tôn trọng quyền lợi hợp pháp của người tiêu dùng. Chúng tôi bảo mật thông tin của người khiếu nại.","Nếu không đồng ý với kết quả, bạn có quyền gửi yêu cầu đến tổ chức hòa giải, Sở Công Thương, Hội Bảo vệ người tiêu dùng nơi cư trú, hoặc khởi kiện tại Tòa án theo quy định của Luật Bảo vệ quyền lợi người tiêu dùng."]}]}],fv=n=>Ja.find(e=>e.id===n)||Ja[0],yv={"ca-nhan":"Cá nhân","ho-kinh-doanh":"Hộ kinh doanh","doanh-nghiep":"Doanh nghiệp"};function Ad(){const n=z.type==="ca-nhan",e=[["Chủ sở hữu website",z.name],["Loại hình",yv[z.type]],[n?"Mã số thuế cá nhân":"Mã số thuế",z.taxCode]];return e.push(["Địa chỉ cư trú",z.address]),e.push(["Điện thoại",z.phone]),e.push(["Email",z.email]),e}function Dd({className:n="h-[18px] w-[18px]"}){return r.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.9",strokeLinecap:"round",strokeLinejoin:"round",className:n,"aria-hidden":!0,children:[r.jsx("path",{d:"M21 11V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h7"}),r.jsx("path",{d:"m3 7 9 6 9-6"}),r.jsx("path",{d:"M20.4 15.6a1.7 1.7 0 0 0-2.4 0l-.3.3-.3-.3a1.7 1.7 0 1 0-2.4 2.4l2.7 2.6 2.7-2.6a1.7 1.7 0 0 0 0-2.4z",fill:"currentColor",stroke:"none"})]})}const vv=[{id:"idea",icon:Ip,color:"text-amber-400"},{id:"bug",icon:Tp,color:"text-rose-400"},{id:"love",icon:rd,color:"text-pink-400"}];function bv({open:n,onClose:e,user:t}){const{t:i}=tn(),[a,o]=k.useState("idea"),[s,c]=k.useState(""),[l,h]=k.useState(""),[y,p]=k.useState("idle");if(k.useEffect(()=>{if(!n)return;p("idle"),h(x=>x||(t!=null&&t.email&&!String(t.email).endsWith(".invalid")?t.email:""));const v=x=>x.key==="Escape"&&e();return document.addEventListener("keydown",v),()=>document.removeEventListener("keydown",v)},[n,t,e]),!n)return null;const d=async v=>{v.preventDefault();const x=s.trim();if(!(x.length<5)){if(!cn){window.location.href=`mailto:${z.email}?subject=${encodeURIComponent(`[Góp ý] ${i(`fb.kind.${a}`)}`)}&body=${encodeURIComponent(x)}`,p("done");return}p("sending");try{await ff({kind:a,message:x,email:l.trim(),page:window.location.hash,uid:t==null?void 0:t.uid,username:t==null?void 0:t.username}),p("done"),c("")}catch{p("error")}}};return r.jsx("div",{className:"fixed inset-0 z-[70] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-4",onMouseDown:v=>v.target===v.currentTarget&&e(),children:r.jsxs("div",{role:"dialog","aria-modal":"true","aria-labelledby":"fb-title",className:"w-full max-w-md animate-[pop_.18s_ease-out] rounded-t-3xl border border-slate-800 bg-surface p-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:pb-6",children:[r.jsxs("div",{className:"flex items-start justify-between gap-3",children:[r.jsxs("div",{className:"flex items-center gap-3",children:[r.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-2xl bg-pink-500/15 text-pink-400",children:r.jsx(Dd,{className:"h-5 w-5"})}),r.jsxs("div",{children:[r.jsx("h2",{id:"fb-title",className:"text-base font-extrabold text-white",children:i("fb.title")}),r.jsx("p",{className:"text-xs text-slate-400",children:i("fb.sub")})]})]}),r.jsx("button",{onClick:e,"aria-label":i("common.close"),className:"rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white",children:r.jsx(xe,{className:"h-5 w-5"})})]}),y==="done"?r.jsxs("div",{className:"py-10 text-center",children:[r.jsx(st,{className:"mx-auto h-12 w-12 text-emerald-400"}),r.jsx("p",{className:"mt-4 text-base font-bold text-white",children:i("fb.thanks")}),r.jsx("p",{className:"mt-1 text-sm text-slate-400",children:i("fb.thanksSub")}),r.jsx("button",{onClick:e,className:"mt-6 rounded-xl border border-slate-700 px-5 py-2 text-sm font-bold text-slate-200 hover:border-sky-500/50",children:i("common.close")})]}):r.jsxs("form",{onSubmit:d,className:"mt-5 space-y-4",children:[r.jsx("div",{className:"grid grid-cols-3 gap-2",children:vv.map(({id:v,icon:x,color:b})=>r.jsxs("button",{type:"button",onClick:()=>o(v),"aria-pressed":a===v,className:`flex flex-col items-center gap-1.5 rounded-2xl border px-2 py-3 text-xs font-bold transition ${a===v?"border-sky-500/60 bg-sky-500/10 text-white":"border-slate-800 text-slate-400 hover:border-slate-700 hover:text-white"}`,children:[r.jsx(x,{className:`h-5 w-5 ${b}`}),i(`fb.kind.${v}`)]},v))}),r.jsx("textarea",{required:!0,minLength:5,maxLength:2e3,rows:5,value:s,onChange:v=>c(v.target.value),placeholder:i(`fb.ph.${a}`),className:"w-full resize-none rounded-2xl border border-slate-800 bg-canvas px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none"}),r.jsx("input",{type:"email",value:l,onChange:v=>h(v.target.value),placeholder:i("fb.email"),className:"w-full rounded-xl border border-slate-800 bg-canvas px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-sky-500/60 focus:outline-none"}),y==="error"&&r.jsx("p",{className:"text-xs text-rose-400",children:i("fb.error")}),r.jsxs("button",{type:"submit",disabled:y==="sending"||s.trim().length<5,className:"flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:opacity-50",children:[y==="sending"?r.jsx(Ai,{className:"h-4 w-4 animate-spin"}):r.jsx(Wp,{className:"h-4 w-4"}),i("fb.send")]})]})]})})}const Bd={home:"",courses:"khoa-hoc",theory:"ly-thuyet",practice:"luyen-code",blog:"blog",account:"tai-khoan",legal:"chinh-sach",admin:"admin",learn:"hoc",roadmap:"lo-trinh",playground:"san-choi",leaderboard:"bang-xep-hang",about:"gioi-thieu"},xv={...Object.fromEntries(Object.entries(Bd).map(([n,e])=>[e,n])),"goc-hoc-tap":"account"};function Bc(n=window.location.hash){const t=n.replace(/^#\/?/,"").split("?")[0].split("/").filter(Boolean).map(decodeURIComponent);return{page:xv[t[0]||""]||"home",params:t.slice(1)}}function sn(n,...e){const t=Bd[n]??"",i=e.filter(Boolean).map(encodeURIComponent);return"#/"+[t,...i].filter(Boolean).join("/")}function le(n,...e){const t=sn(n,...e);if(window.location.hash===t){window.scrollTo({top:0,behavior:"smooth"});return}window.location.hash=t}function Id(n,e){const t=k.useRef(null);return k.useEffect(()=>{if(!n)return;const i=o=>t.current&&!t.current.contains(o.target)&&e(!1),a=o=>o.key==="Escape"&&e(!1);return document.addEventListener("mousedown",i),document.addEventListener("keydown",a),()=>{document.removeEventListener("mousedown",i),document.removeEventListener("keydown",a)}},[n,e]),t}function kv({href:n,active:e,children:t}){return r.jsx("a",{href:n,"aria-current":e?"page":void 0,className:`whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${e?"bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30":"text-slate-300 hover:bg-slate-800/70 hover:text-white"}`,children:t})}function wv({item:n,activePage:e}){const{pick:t}=tn(),[i,a]=k.useState(!1),o=Id(i,a),s=yd(n,e),c=(n.children||[]).filter(l=>!l.hidden);return k.useEffect(()=>a(!1),[e]),r.jsxs("div",{ref:o,className:"relative",onMouseLeave:()=>a(!1),children:[r.jsxs("button",{onClick:()=>a(l=>!l),onMouseEnter:()=>a(!0),"aria-haspopup":"true","aria-expanded":i,className:`flex items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-sm font-semibold transition-all ${s?"bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/30":"text-slate-300 hover:bg-slate-800/70 hover:text-white"}`,children:[t(n.label),r.jsx(Zs,{className:`h-3.5 w-3.5 transition-transform ${i?"rotate-180":""}`})]}),i&&r.jsx("div",{className:"absolute left-1/2 top-full z-50 w-[23rem] -translate-x-1/2 pt-2",children:r.jsx("div",{className:"animate-[pop_.15s_ease-out] overflow-hidden rounded-2xl border border-slate-800 bg-surface p-2 shadow-2xl shadow-sky-950/60",children:c.map(l=>{const h=di[l.icon]||di.link,y=l.page&&l.page===e,p=!!l.href&&/^https?:/.test(l.href);return r.jsxs("a",{href:il(l,sn),target:p?"_blank":void 0,rel:p?"noreferrer":void 0,onClick:()=>a(!1),className:`flex items-start gap-3 rounded-xl p-3 transition ${y?"bg-sky-500/10":"hover:bg-slate-800/60"}`,children:[r.jsx("span",{className:`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${Ua[l.tone]||Ua.sky}`,children:r.jsx(h,{className:"h-5 w-5"})}),r.jsxs("span",{className:"min-w-0",children:[r.jsxs("span",{className:`flex items-center gap-1.5 text-sm font-bold ${y?"text-sky-300":"text-white"}`,children:[t(l.label),p&&r.jsx(nl,{className:"h-3 w-3 text-slate-500"})]}),l.desc&&r.jsx("span",{className:"mt-0.5 block text-xs leading-relaxed text-slate-400",children:t(l.desc)})]})]},l.id)})})})]})}function Ic({user:n,size:e="h-8 w-8 text-xs"}){return n.photoURL?r.jsx("img",{src:n.photoURL,alt:"",referrerPolicy:"no-referrer",className:`shrink-0 rounded-full object-cover ${e}`}):r.jsx("span",{className:`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 font-extrabold text-white ${e}`,children:n.name.charAt(0).toUpperCase()})}function _v({user:n,xp:e,streak:t,syncState:i,onLogout:a,isAdmin:o,canPreview:s,viewAs:c,showMyCourses:l=!0}){const{t:h}=tn(),[y,p]=k.useState(!1),d=Id(y,p),v=Math.floor(e/250)+1,x="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-slate-800/70 hover:text-white";return r.jsxs("div",{ref:d,className:"relative",children:[r.jsxs("button",{onClick:()=>p(b=>!b),"aria-haspopup":"true","aria-expanded":y,"aria-label":h("nav.account"),className:"flex items-center gap-1 rounded-full p-0.5 ring-1 ring-slate-700 transition hover:ring-sky-500/60",children:[r.jsx(Ic,{user:n}),r.jsx(Zs,{className:"mr-1 hidden h-3 w-3 text-slate-400 sm:block"})]}),y&&r.jsxs("div",{className:"absolute right-0 top-12 z-50 w-[min(16rem,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-800 bg-surface shadow-2xl shadow-sky-950/60",children:[r.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 p-4",children:[r.jsx(Ic,{user:n,size:"h-10 w-10 text-sm"}),r.jsxs("div",{className:"min-w-0",children:[r.jsx("p",{className:"truncate text-sm font-bold text-white",children:n.name}),r.jsx("p",{className:"truncate text-xs text-slate-500",children:n.email})]})]}),o?r.jsx("nav",{className:"p-2",onClick:()=>p(!1),children:r.jsxs("a",{href:sn("admin"),className:`${x} text-sky-300`,children:[r.jsx(dd,{className:"h-4 w-4"})," ",h("nav.admin")]})}):r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"flex items-center gap-3 border-b border-slate-800 px-4 py-2.5 text-xs font-bold",children:[r.jsxs("span",{className:"flex items-center gap-1 text-amber-400",children:[r.jsx(Ap,{className:"h-3.5 w-3.5 fill-amber-400"}),h("nav.streakDays",{n:t})]}),r.jsx("span",{className:"h-3 w-px bg-slate-700"}),r.jsxs("span",{className:"text-sky-400",children:[e," XP"]}),r.jsx("span",{className:"h-3 w-px bg-slate-700"}),r.jsxs("span",{className:"text-slate-300",children:["Lv.",v]})]}),i&&i!=="idle"&&n.uid!=="local"&&r.jsxs("p",{className:`flex items-center gap-1.5 border-b border-slate-800 px-4 py-2 text-[11px] ${i==="error"?"text-amber-300":"text-slate-500"}`,children:[i==="error"?r.jsx(Pp,{className:"h-3.5 w-3.5"}):r.jsx(Ep,{className:"h-3.5 w-3.5"}),h(`sync.${i}`)]}),r.jsxs("nav",{className:"p-2",onClick:()=>p(!1),children:[r.jsxs("a",{href:sn("account"),className:x,children:[r.jsx(Jp,{className:"h-4 w-4"})," ",h("nav.profile")]}),l&&r.jsxs("a",{href:sn("account","khoa-hoc"),className:x,children:[r.jsx(Vt,{className:"h-4 w-4"})," ",h("nav.myCourses")]}),r.jsxs("a",{href:sn("account","tien-do"),className:x,children:[r.jsx(Sp,{className:"h-4 w-4"})," ",h("nav.myProgress")]}),r.jsxs("a",{href:sn("account","huy-hieu"),className:x,children:[r.jsx(Cp,{className:"h-4 w-4"})," ",h("nav.myBadges")]})]})]}),s&&r.jsxs("div",{className:"border-t border-slate-800 p-2",children:[r.jsxs("p",{className:"flex items-center gap-1.5 px-3 pb-1 pt-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-400",children:[r.jsx(el,{className:"h-3.5 w-3.5"})," Xem web như"]}),[["","Quản trị (bình thường)"],...Object.entries(Ka).map(([b,P])=>[b,P.vi])].map(([b,P])=>r.jsxs("button",{onClick:()=>{p(!1),Yr(b||null)},className:`flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-left text-sm transition hover:bg-slate-800/70 ${(c||"")===b?"font-bold text-amber-300":"text-slate-300"}`,children:[r.jsx("span",{className:`h-2 w-2 shrink-0 rounded-full ${(c||"")===b?"bg-amber-400":"bg-slate-700"}`}),P]},b||"admin"))]}),r.jsx("div",{className:"border-t border-slate-800 p-2",children:r.jsxs("button",{onClick:()=>{p(!1),a()},className:"flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-slate-300 transition hover:bg-rose-500/10 hover:text-rose-300",children:[r.jsx(Op,{className:"h-4 w-4"})," ",h("nav.logout")]})})]})]})}function Cv({activePage:n,user:e,authReady:t=!0,syncState:i,onOpenAuth:a,onLogout:o,cartCount:s,onOpenCart:c,xp:l,streak:h,isAdmin:y=!1,canPreview:p=!1,viewAs:d=null,onOpenFeedback:v,showCart:x=!0,showMyCourses:b=!0}){const{t:P,pick:m}=tn(),u=Ed();return r.jsx("header",{className:"sticky top-0 z-40 border-b border-slate-800/80 bg-canvas/85 pt-[env(safe-area-inset-top)] backdrop-blur-xl",children:r.jsxs("div",{className:"mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8",children:[r.jsxs("a",{href:sn("home"),className:"group flex min-w-0 items-center gap-2 text-left focus:outline-none sm:gap-3",children:[r.jsx("div",{className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 shadow-glow transition-transform duration-200 group-hover:scale-105 sm:h-10 sm:w-10",children:r.jsx(Qp,{className:"h-5 w-5 text-white"})}),r.jsxs("div",{className:"min-w-0 leading-tight",children:[r.jsxs("span",{className:"block whitespace-nowrap text-sm font-extrabold leading-tight tracking-tight text-white max-[440px]:leading-[1.05] sm:text-base",children:["Ông Bạn ",r.jsx("span",{className:"text-sky-400 max-[440px]:block",children:"Chí Code"})]}),r.jsx("span",{className:"hidden text-[11px] font-medium text-slate-400 min-[441px]:block",children:P("brand.motto")})]})]}),r.jsx("nav",{className:"hidden items-center gap-1 lg:flex","aria-label":P("nav.aria"),children:u.map(g=>g.children?r.jsx(wv,{item:g,activePage:n},g.id):r.jsx(kv,{href:il(g,sn),active:yd(g,n),children:m(g.label)},g.id))}),r.jsxs("div",{className:"flex shrink-0 items-center gap-1 sm:gap-2",children:[r.jsx("button",{onClick:v,"aria-label":P("nav.feedback"),title:P("nav.feedback"),className:`h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-800 bg-slate-900/80 text-slate-300 transition hover:border-pink-400/50 hover:text-pink-400 sm:flex sm:h-9 sm:w-9 ${s>0?"hidden":"flex"}`,children:r.jsx(Dd,{})}),r.jsx(pv,{}),r.jsx(dv,{}),!y&&x&&r.jsxs("button",{onClick:c,className:`relative h-9 w-9 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 sm:flex sm:h-10 sm:w-10 ${s>0?"flex":"hidden"} text-slate-300 transition hover:border-sky-500/40 hover:text-white`,"aria-label":P("nav.openCart"),children:[r.jsx(md,{className:"h-4 w-4"}),s>0&&r.jsx("span",{className:"absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-sky-500 px-1 text-[11px] font-bold text-slate-950",children:s})]}),t?e?r.jsx(_v,{user:e,xp:l,streak:h,syncState:i,onLogout:o,isAdmin:y,canPreview:p,viewAs:d,showMyCourses:b}):r.jsxs("button",{onClick:a,className:"inline-flex h-10 items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-2.5 text-[13px] sm:px-3 sm:text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.98] sm:px-4",children:[r.jsx(yo,{className:"h-4 w-4"}),r.jsx("span",{className:"hidden sm:inline",children:P("cta.startFree")}),r.jsx("span",{className:"sm:hidden",children:P("cta.startShort")})]}):r.jsx("span",{className:"h-9 w-9 animate-pulse rounded-full bg-slate-800 md:w-40 md:rounded-xl","aria-hidden":!0})]})]})})}function me({v:n}){return n?r.jsx(r.Fragment,{children:n}):r.jsx("span",{className:"text-amber-400",children:"Đang cập nhật"})}function Od(){return r.jsxs("dl",{className:"grid grid-cols-1 gap-x-6 gap-y-3 rounded-2xl border border-slate-800 bg-canvas p-5 text-sm sm:grid-cols-[200px_1fr]",children:[Ad().map(([n,e])=>r.jsxs(Za.Fragment,{children:[r.jsx("dt",{className:"font-semibold text-slate-400",children:n}),r.jsx("dd",{className:"text-slate-100",children:r.jsx(me,{v:e})})]},n)),r.jsx("dt",{className:"font-semibold text-slate-400",children:"Tên miền"}),r.jsx("dd",{className:"text-slate-100",children:z.domain})]})}function Tv(){return r.jsxs("p",{children:["Chủ sở hữu và đơn vị xử lý dữ liệu: ",r.jsx(me,{v:z.name}),". Địa chỉ: ",r.jsx(me,{v:z.address}),". Email: ",r.jsx(me,{v:z.email}),". Điện thoại: ",r.jsx(me,{v:z.phone}),"."]})}function Sv({item:n}){return n==="__OWNER_TABLE__"?r.jsx(Od,{}):n==="__OWNER_SHORT__"?r.jsx(Tv,{}):typeof n=="string"?r.jsx("p",{children:n}):r.jsx("ul",{className:"list-disc space-y-1.5 pl-5 marker:text-sky-500",children:n.list.map(e=>r.jsx("li",{children:e},e))})}function Nv({docId:n,onOpenDoc:e}){const{t,lang:i}=tn(),a=fv(n);return k.useEffect(()=>{document.title=`${a.title} · ${z.brand}`},[a]),r.jsx("div",{className:"mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8",children:r.jsxs("div",{className:"grid grid-cols-1 gap-8 lg:grid-cols-[260px_1fr]",children:[r.jsxs("nav",{"aria-label":"Chính sách",className:"lg:sticky lg:top-24 lg:self-start",children:[r.jsx("p",{className:"mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-500",children:"Chính sách & thông tin"}),r.jsx("ul",{className:"flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0",children:Ja.map(o=>r.jsx("li",{className:"shrink-0",children:r.jsxs("button",{onClick:()=>e(o.id),"aria-current":o.id===a.id?"page":void 0,className:`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-xs font-semibold transition ${o.id===a.id?"bg-sky-500/15 text-sky-300 ring-1 ring-sky-500/40":"text-slate-400 hover:bg-slate-800/60 hover:text-white"}`,children:[o.short,r.jsx(Np,{className:"hidden h-3.5 w-3.5 lg:block"})]})},o.id))})]}),r.jsxs("article",{className:"rounded-3xl border border-slate-800 bg-surface p-6 sm:p-10",children:[i!=="vi"&&r.jsxs("p",{lang:"en",className:"mb-6 flex items-start gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-xs leading-relaxed text-sky-200",children:[r.jsx(Wa,{className:"mt-0.5 h-4 w-4 shrink-0"}),t("legal.viOnly")]}),r.jsxs("div",{lang:"vi",className:"flex items-center gap-3",children:[r.jsx("div",{className:"flex h-10 w-10 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400",children:r.jsx(Lp,{className:"h-5 w-5"})}),r.jsx("h1",{className:"text-xl font-extrabold text-white sm:text-2xl",children:a.title})]}),r.jsx("div",{lang:"vi",className:"mt-8 space-y-8 text-sm leading-relaxed text-slate-300",children:a.sections.map(o=>r.jsxs("section",{className:"space-y-3",children:[r.jsx("h2",{className:"text-base font-bold text-white",children:o.heading}),o.body.map((s,c)=>r.jsx(Sv,{item:s},c))]},o.heading))})]})]})})}const jv=Object.freeze(Object.defineProperty({__proto__:null,OwnerTable:Od,Value:me,default:Nv},Symbol.toStringTag,{value:"Module"}));function Pv({className:n="h-4 w-4"}){return r.jsx("svg",{viewBox:"0 0 24 24",className:n,fill:"currentColor","aria-hidden":"true",children:r.jsx("path",{d:"M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.2 3.6-6.2 3.6Z"})})}function Ev({className:n="h-4 w-4"}){return r.jsx("svg",{viewBox:"0 0 24 24",className:n,fill:"currentColor","aria-hidden":"true",children:r.jsx("path",{d:"M16.6 2h-3.4v13.4a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.4 6.4 0 1 0 5.4 6.3V8.6a8.2 8.2 0 0 0 4.8 1.5V6.7a4.8 4.8 0 0 1-4.8-4.7Z"})})}function Mv({className:n="h-4 w-4"}){return r.jsx("svg",{viewBox:"0 0 24 24",className:n,fill:"currentColor","aria-hidden":"true",children:r.jsx("path",{d:"M24 12a12 12 0 1 0-13.9 11.9v-8.4h-3V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z"})})}function Lv({className:n="h-4 w-4"}){return r.jsx("svg",{viewBox:"0 0 24 24",className:n,fill:"currentColor","aria-hidden":"true",children:r.jsx("path",{d:"M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"})})}const Rd=[{id:"facebook",name:"Facebook",handleKey:"footer.fbHandle",Icon:Mv,tone:"hover:border-blue-500/50 hover:bg-blue-500/10 [&_.ic]:bg-blue-500/15 [&_.ic]:text-blue-400",icon:"hover:bg-blue-500/20 hover:text-blue-400"},{id:"youtube",name:"YouTube",handleKey:"footer.ytHandle",Icon:Pv,tone:"hover:border-rose-500/50 hover:bg-rose-500/10 [&_.ic]:bg-rose-500/15 [&_.ic]:text-rose-400",icon:"hover:bg-rose-500/20 hover:text-rose-400"},{id:"tiktok",name:"TikTok",handleKey:"footer.ttHandle",Icon:Ev,tone:"hover:border-cyan-400/50 hover:bg-cyan-400/10 [&_.ic]:bg-cyan-400/15 [&_.ic]:text-cyan-300",icon:"hover:bg-cyan-400/20 hover:text-cyan-300"},{id:"github",name:"GitHub",handleKey:"footer.ghHandle",Icon:Lv,tone:"hover:border-slate-400/50 hover:bg-slate-400/10 [&_.ic]:bg-slate-400/15 [&_.ic]:text-slate-200",icon:"hover:bg-slate-400/20 hover:text-white"}],Av="/ong-ban-chi-code/";function Dv({className:n="grid grid-cols-2 gap-3 lg:grid-cols-4"}){const{t:e}=tn(),t=Rd.filter(i=>z[i.id]);return r.jsx("div",{className:n,children:t.map(({id:i,name:a,handleKey:o,Icon:s,tone:c})=>r.jsxs("a",{href:z[i],target:"_blank",rel:"noopener noreferrer",className:`group flex items-center gap-3 rounded-2xl border border-slate-800 bg-surface px-4 py-3 transition ${c}`,children:[r.jsx("span",{className:"ic flex h-9 w-9 shrink-0 items-center justify-center rounded-xl",children:r.jsx(s,{className:"h-[18px] w-[18px]"})}),r.jsxs("span",{className:"min-w-0 flex-1 leading-tight",children:[r.jsx("span",{className:"block text-xs font-bold text-white",children:a}),r.jsx("span",{className:"block truncate text-[11px] text-slate-500",children:e(o)})]}),r.jsx(wp,{className:"h-4 w-4 text-slate-600 transition group-hover:text-white"})]},i))})}function Bv({onOpenLegal:n,onOpenDesignSystem:e,hideFollow:t=!1}){const{t:i}=tn(),a=ll(),o=new Date().getFullYear(),s=Rd.filter(l=>z[l.id]),c="text-left text-slate-400 transition hover:text-white";return r.jsxs("footer",{className:"border-t border-slate-800/80 bg-canvas text-xs text-slate-400",children:[!t&&s.length>0&&r.jsx("div",{className:"border-b border-slate-800/80",children:r.jsxs("div",{className:"mx-auto flex max-w-7xl flex-col gap-5 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8",children:[r.jsxs("div",{children:[r.jsx("p",{className:"text-sm font-extrabold text-white",children:i("footer.followTitle")}),r.jsx("p",{className:"mt-1 text-xs text-slate-400",children:i("footer.followSub")})]}),r.jsx(Dv,{})]})}),r.jsxs("div",{className:"mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.5fr_1fr_1.1fr_1.2fr] lg:px-8",children:[r.jsxs("div",{children:[r.jsxs("div",{className:"flex items-center gap-2.5",children:[r.jsx("img",{src:Av+"avatar.png",alt:"",className:"h-10 w-10 rounded-xl border border-slate-700"}),r.jsx("span",{className:"text-sm font-bold text-slate-100",children:z.brand})]}),r.jsx("p",{className:"mt-3 leading-relaxed",children:i("footer.slogan")}),r.jsx("dl",{className:"mt-4 space-y-1.5 leading-relaxed",children:Ad().filter(([l])=>!["Điện thoại","Email","Loại hình"].includes(l)&&!l.startsWith("Địa chỉ")).map(([l,h])=>r.jsxs("div",{children:[r.jsxs("dt",{className:"inline font-semibold text-slate-300",children:[l,": "]}),r.jsx("dd",{className:"inline",children:r.jsx(me,{v:h})})]},l))})]}),r.jsxs("div",{children:[r.jsx("h3",{className:"mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-200",children:i("footer.explore")}),r.jsx("ul",{className:"space-y-2.5",children:[["roadmap","nav.roadmap"],["courses","nav.courses"],["theory","nav.theory"],["practice","nav.practice"],["playground","nav.playground"],["leaderboard","nav.leaderboard"],["blog","nav.blog"],["about","nav.about"]].filter(([l])=>a||l!=="courses").map(([l,h])=>r.jsx("li",{children:r.jsx("a",{href:sn(l),className:c,children:i(h)})},l))})]}),r.jsxs("div",{children:[r.jsx("h3",{className:"mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-200",children:i("footer.policies")}),r.jsx("ul",{className:"space-y-2.5",children:Ja.filter(l=>l.id!=="gioi-thieu").map(l=>r.jsx("li",{children:r.jsx("button",{onClick:()=>n(l.id),className:c,children:l.short})},l.id))})]}),r.jsxs("div",{children:[r.jsx("h3",{className:"mb-4 text-[11px] font-bold uppercase tracking-wider text-slate-200",children:i("footer.contact")}),r.jsxs("ul",{className:"space-y-2.5 leading-relaxed",children:[r.jsxs("li",{className:"flex gap-2",children:[r.jsx(Hp,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"}),r.jsx(me,{v:z.address})]}),r.jsxs("li",{className:"flex gap-2",children:[r.jsx(qp,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"}),r.jsx(me,{})]}),r.jsxs("li",{className:"flex gap-2",children:[r.jsx(ld,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"}),r.jsx("a",{href:`mailto:${z.email}`,className:"break-all hover:text-white",children:z.email})]}),r.jsxs("li",{className:"flex gap-2",children:[r.jsx(fo,{className:"mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-400"}),z.supportHours]})]}),r.jsxs("div",{className:"mt-4 flex gap-2",children:[s.map(({id:l,name:h,Icon:y,icon:p})=>r.jsx("a",{href:z[l],target:"_blank",rel:"noopener noreferrer","aria-label":h,title:h,className:`flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 transition ${p}`,children:r.jsx(y,{})},l)),z.zalo]}),z.moitUrl]})]}),r.jsx("div",{className:"border-t border-slate-800/80",children:r.jsxs("div",{className:"mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 text-[11px] text-slate-500 sm:flex-row sm:px-6 lg:px-8",children:[r.jsxs("p",{children:["© ",o," ",z.brand,` · ${z.name}`,". ",i("footer.rights")]}),r.jsxs("button",{onClick:e,className:"inline-flex items-center gap-1 hover:text-sky-400",children:[r.jsx(Fp,{className:"h-3.5 w-3.5"})," ",i("footer.designSystem")]})]})})]})}const on=n=>({...n,difficulty:{basic:"Dễ",intermediate:"Trung bình",advanced:"Khó"}[n.level]}),Iv=[on({id:"py-1",level:"basic",title:"Tính tổng các số chẵn trong danh sách",xp:60,functionName:"tong_so_chan",description:"Viết hàm tong_so_chan(nums) nhận vào một list số nguyên và trả về tổng của tất cả các số chẵn có trong danh sách.",examples:[{input:"tong_so_chan([1, 2, 3, 4, 6])",output:"12"},{input:"tong_so_chan([1, 3, 5])",output:"0"}],hints:["Số chẵn là số chia hết cho 2: n % 2 == 0.","Dùng vòng lặp for n in nums hoặc sum(n for n in nums if n % 2 == 0).","Nhớ return kết quả cuối cùng."],starterCode:`def tong_so_chan(nums):
    # Viết code Python tại đây
    pass`,solutionCode:`def tong_so_chan(nums):
    return sum(n for n in nums if n % 2 == 0)`,testCases:[{label:"List [1, 2, 3, 4, 6]",args:[[1,2,3,4,6]],expected:12},{label:"List chỉ có số lẻ [1, 3, 5]",args:[[1,3,5]],expected:0},{label:"List có số âm [-4, -1, 2, 8]",args:[[-4,-1,2,8]],expected:6},{label:"List rỗng",args:[[]],expected:0}]}),on({id:"py-2",level:"basic",title:"Đếm số từ trong câu",xp:70,functionName:"dem_so_tu",description:"Viết hàm dem_so_tu(cau) trả về số lượng từ trong chuỗi đầu vào (bỏ qua khoảng trắng thừa ở đầu, cuối hoặc giữa các từ).",examples:[{input:'dem_so_tu("Ông Bạn Chí Code")',output:"4"},{input:'dem_so_tu("  Hoc   Python  vui ")',output:"3"}],hints:["Phương thức .split() không truyền tham số tự động tách theo mọi khoảng trắng thừa.","Dùng hàm len(...) để đếm số phần tử trong danh sách sau khi tách."],starterCode:`def dem_so_tu(cau):
    # Trả về số từ trong câu
    pass`,solutionCode:`def dem_so_tu(cau):
    return len(cau.split())`,testCases:[{label:"Câu chuẩn 4 từ",args:["Ông Bạn Chí Code"],expected:4},{label:"Câu nhiều khoảng trắng thừa",args:["  Hoc   Python  vui "],expected:3},{label:"Chuỗi rỗng",args:["   "],expected:0}]}),on({id:"py-3",level:"basic",title:"Đổi độ C sang độ F",xp:50,functionName:"doi_sang_f",description:"Viết hàm doi_sang_f(c) đổi nhiệt độ từ độ C sang độ F theo công thức F = C × 9 / 5 + 32.",examples:[{input:"doi_sang_f(100)",output:"212.0"},{input:"doi_sang_f(37)",output:"98.6"}],hints:["Phép nhân trong Python là *, phép chia là /.","return c * 9 / 5 + 32"],starterCode:`def doi_sang_f(c):
    # Đổi độ C sang độ F
    pass`,solutionCode:`def doi_sang_f(c):
    return c * 9 / 5 + 32`,testCases:[{label:"0°C",args:[0],expected:32},{label:"100°C",args:[100],expected:212},{label:"37°C (thân nhiệt)",args:[37],expected:98.6},{label:"-40°C",args:[-40],expected:-40}],en:{title:"Celsius to Fahrenheit",description:"Write doi_sang_f(c) that converts a Celsius temperature to Fahrenheit using F = C × 9 / 5 + 32.",hints:["Multiply with *, divide with /.","return c * 9 / 5 + 32"],tests:["0°C","100°C","37°C (body temperature)","-40°C"]}}),on({id:"py-4",level:"basic",title:"Xếp loại học lực",xp:60,functionName:"xep_loai",description:'Viết hàm xep_loai(diem) trả về "Giỏi" nếu điểm từ 8 trở lên, "Khá" nếu từ 6.5, "Trung bình" nếu từ 5, còn lại là "Yếu".',examples:[{input:"xep_loai(8.5)",output:'"Giỏi"'},{input:"xep_loai(4)",output:'"Yếu"'}],hints:["Dùng if / elif / else, kiểm tra từ điểm cao xuống thấp.",'Nhớ dùng >= để điểm đúng bằng 8 vẫn được "Giỏi".'],starterCode:`def xep_loai(diem):
    # Trả về "Giỏi", "Khá", "Trung bình" hoặc "Yếu"
    pass`,solutionCode:`def xep_loai(diem):
    if diem >= 8:
        return "Giỏi"
    elif diem >= 6.5:
        return "Khá"
    elif diem >= 5:
        return "Trung bình"
    return "Yếu"`,testCases:[{label:"Điểm 9",args:[9],expected:"Giỏi"},{label:"Điểm đúng 8",args:[8],expected:"Giỏi"},{label:"Điểm 7",args:[7],expected:"Khá"},{label:"Điểm 5",args:[5],expected:"Trung bình"},{label:"Điểm 3.5",args:[3.5],expected:"Yếu"}],en:{title:"Grade the score",description:'Write xep_loai(diem) that returns "Giỏi" (excellent) for 8 and above, "Khá" (good) from 6.5, "Trung bình" (average) from 5, otherwise "Yếu" (weak).',hints:["Use if / elif / else, checking from the highest score down.",'Use >= so a score of exactly 8 is still "Giỏi".'],tests:["Score 9","Score exactly 8","Score 7","Score 5","Score 3.5"]}}),on({id:"py-5",level:"basic",title:"Đảo ngược chuỗi",xp:50,functionName:"dao_nguoc",description:"Viết hàm dao_nguoc(s) trả về chuỗi s viết theo thứ tự ngược lại.",examples:[{input:'dao_nguoc("python")',output:'"nohtyp"'},{input:'dao_nguoc("abc")',output:'"cba"'}],hints:["Cắt chuỗi với bước -1: s[::-1].",'Hoặc dùng "".join(reversed(s)).'],starterCode:`def dao_nguoc(s):
    pass`,solutionCode:`def dao_nguoc(s):
    return s[::-1]`,testCases:[{label:'"python"',args:["python"],expected:"nohtyp"},{label:'"Chí Code"',args:["Chí Code"],expected:"edoC íhC"},{label:"Chuỗi rỗng",args:[""],expected:""}],en:{title:"Reverse a string",description:"Write dao_nguoc(s) that returns the string s in reverse order.",hints:["Slice with step -1: s[::-1].",'Or use "".join(reversed(s)).'],tests:['"python"','"Chí Code"',"Empty string"]}}),on({id:"py-6",level:"basic",title:"Tính giai thừa",xp:60,functionName:"giai_thua",description:"Viết hàm giai_thua(n) trả về n! = 1 × 2 × … × n. Quy ước 0! = 1.",examples:[{input:"giai_thua(5)",output:"120"},{input:"giai_thua(0)",output:"1"}],hints:["Bắt đầu với ket_qua = 1.","Dùng for i in range(2, n + 1): ket_qua *= i"],starterCode:`def giai_thua(n):
    pass`,solutionCode:`def giai_thua(n):
    ket_qua = 1
    for i in range(2, n + 1):
        ket_qua *= i
    return ket_qua`,testCases:[{label:"5!",args:[5],expected:120},{label:"0!",args:[0],expected:1},{label:"1!",args:[1],expected:1},{label:"10!",args:[10],expected:3628800}],en:{title:"Factorial",description:"Write giai_thua(n) that returns n! = 1 × 2 × … × n. By definition 0! = 1.",hints:["Start with result = 1.","Use for i in range(2, n + 1): result *= i"],tests:["5!","0!","1!","10!"]}}),on({id:"py-7",level:"basic",title:"Tìm số lớn nhất (không dùng max)",xp:70,functionName:"tim_lon_nhat",description:"Viết hàm tim_lon_nhat(ds) trả về số lớn nhất trong danh sách (danh sách luôn có ít nhất 1 phần tử). Hãy thử tự viết bằng vòng lặp thay vì dùng max().",examples:[{input:"tim_lon_nhat([3, 9, 2])",output:"9"},{input:"tim_lon_nhat([-5, -2, -8])",output:"-2"}],hints:["Giả sử phần tử đầu tiên là lớn nhất: lon_nhat = ds[0].","Duyệt từng số, gặp số lớn hơn thì cập nhật lon_nhat."],starterCode:`def tim_lon_nhat(ds):
    pass`,solutionCode:`def tim_lon_nhat(ds):
    lon_nhat = ds[0]
    for x in ds:
        if x > lon_nhat:
            lon_nhat = x
    return lon_nhat`,testCases:[{label:"[3, 9, 2]",args:[[3,9,2]],expected:9},{label:"Toàn số âm",args:[[-5,-2,-8]],expected:-2},{label:"Một phần tử",args:[[42]],expected:42},{label:"Số lớn nhất ở cuối",args:[[1,2,3,100]],expected:100}],en:{title:"Find the largest (without max)",description:"Write tim_lon_nhat(ds) that returns the largest number in the list (it always has at least 1 item). Try writing it with a loop instead of max().",hints:["Assume the first item is the largest: largest = ds[0].","Loop through; whenever a number is bigger, update largest."],tests:["[3, 9, 2]","All negative","Single item","Largest at the end"]}}),on({id:"py-8",level:"intermediate",title:"Đếm nguyên âm",xp:80,functionName:"dem_nguyen_am",description:"Viết hàm dem_nguyen_am(s) đếm số nguyên âm a, e, i, o, u (không phân biệt hoa thường) trong chuỗi tiếng Anh s.",examples:[{input:'dem_nguyen_am("Hello World")',output:"3"},{input:'dem_nguyen_am("PYTHON")',output:"1"}],hints:["Đổi chuỗi về chữ thường bằng s.lower().",'Đếm: sum(1 for c in s.lower() if c in "aeiou").'],starterCode:`def dem_nguyen_am(s):
    pass`,solutionCode:`def dem_nguyen_am(s):
    return sum(1 for c in s.lower() if c in "aeiou")`,testCases:[{label:'"Hello World"',args:["Hello World"],expected:3},{label:'"PYTHON" (chữ hoa)',args:["PYTHON"],expected:1},{label:"Không có nguyên âm",args:["rhythm"],expected:0},{label:'"Education"',args:["Education"],expected:5}],en:{title:"Count the vowels",description:"Write dem_nguyen_am(s) that counts the vowels a, e, i, o, u (case-insensitive) in the English string s.",hints:["Lower-case the string with s.lower().",'Count: sum(1 for c in s.lower() if c in "aeiou").'],tests:['"Hello World"','"PYTHON" (upper case)',"No vowels",'"Education"']}}),on({id:"py-9",level:"intermediate",title:"Kiểm tra chuỗi đối xứng (palindrome)",xp:90,functionName:"la_doi_xung",description:'Viết hàm la_doi_xung(s) trả về True nếu s đọc xuôi và ngược giống nhau, bỏ qua khoảng trắng và không phân biệt hoa thường. Ví dụ "Never odd or even".',examples:[{input:'la_doi_xung("racecar")',output:"True"},{input:'la_doi_xung("Never odd or even")',output:"True"}],hints:['Làm sạch chuỗi: s.replace(" ", "").lower().',"So sánh chuỗi đã làm sạch với chính nó đảo ngược [::-1]."],starterCode:`def la_doi_xung(s):
    pass`,solutionCode:`def la_doi_xung(s):
    sach = s.replace(" ", "").lower()
    return sach == sach[::-1]`,testCases:[{label:'"racecar"',args:["racecar"],expected:!0},{label:'"Never odd or even"',args:["Never odd or even"],expected:!0},{label:'"python"',args:["python"],expected:!1},{label:"Một ký tự",args:["a"],expected:!0}],en:{title:"Palindrome check",description:'Write la_doi_xung(s) that returns True if s reads the same backwards, ignoring spaces and case. Example: "Never odd or even".',hints:['Clean it: s.replace(" ", "").lower().',"Compare the cleaned string with its reverse [::-1]."],tests:['"racecar"','"Never odd or even"','"python"',"Single character"]}}),on({id:"py-10",level:"intermediate",title:"FizzBuzz",xp:90,functionName:"fizzbuzz",description:'Viết hàm fizzbuzz(n) trả về list chuỗi cho các số từ 1 đến n: chia hết cho 3 và 5 → "FizzBuzz", chỉ chia hết cho 3 → "Fizz", chỉ chia hết cho 5 → "Buzz", còn lại là chính số đó dạng chuỗi.',examples:[{input:"fizzbuzz(5)",output:'["1", "2", "Fizz", "4", "Buzz"]'}],hints:["Kiểm tra trường hợp chia hết cho cả 3 và 5 (tức chia hết cho 15) TRƯỚC.","Đổi số thành chuỗi bằng str(i), thêm vào list bằng append."],starterCode:`def fizzbuzz(n):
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
    return ket_qua`,testCases:[{label:"n = 5",args:[5],expected:["1","2","Fizz","4","Buzz"]},{label:"n = 15",args:[15],expected:["1","2","Fizz","4","Buzz","Fizz","7","8","Fizz","Buzz","11","Fizz","13","14","FizzBuzz"]},{label:"n = 1",args:[1],expected:["1"]}],en:{title:"FizzBuzz",description:'Write fizzbuzz(n) that returns a list of strings for 1 to n: divisible by 3 and 5 → "FizzBuzz", only by 3 → "Fizz", only by 5 → "Buzz", otherwise the number itself as a string.',hints:["Check divisibility by both 3 and 5 (i.e. by 15) FIRST.","Turn a number into text with str(i) and append it."],tests:["n = 5","n = 15","n = 1"]}}),on({id:"py-11",level:"intermediate",title:"Đếm tần suất xuất hiện",xp:100,functionName:"dem_tan_suat",description:"Viết hàm dem_tan_suat(ds) nhận một list chuỗi và trả về dict cho biết mỗi phần tử xuất hiện bao nhiêu lần.",examples:[{input:'dem_tan_suat(["a", "b", "a"])',output:'{"a": 2, "b": 1}'}],hints:["Tạo dict rỗng: dem = {}.","Với mỗi x: dem[x] = dem.get(x, 0) + 1."],starterCode:`def dem_tan_suat(ds):
    dem = {}
    return dem`,solutionCode:`def dem_tan_suat(ds):
    dem = {}
    for x in ds:
        dem[x] = dem.get(x, 0) + 1
    return dem`,testCases:[{label:'["a", "b", "a"]',args:[["a","b","a"]],expected:{a:2,b:1}},{label:"Danh sách môn học",args:[["Toán","Tin","Toán","Văn","Tin","Toán"]],expected:{Toán:3,Tin:2,Văn:1}},{label:"List rỗng",args:[[]],expected:{}}],en:{title:"Count occurrences",description:"Write dem_tan_suat(ds) that takes a list of strings and returns a dict saying how many times each item appears.",hints:["Start with an empty dict: counts = {}.","For each x: counts[x] = counts.get(x, 0) + 1."],tests:['["a", "b", "a"]',"Subject list","Empty list"]}}),on({id:"py-12",level:"intermediate",title:"Bình phương các số chẵn (list comprehension)",xp:80,functionName:"binh_phuong_so_chan",description:"Viết hàm binh_phuong_so_chan(ds) trả về list bình phương của các số chẵn trong ds, giữ nguyên thứ tự. Thử viết trong 1 dòng!",examples:[{input:"binh_phuong_so_chan([1, 2, 3, 4])",output:"[4, 16]"}],hints:["Cấu trúc: [biểu_thức for x in ds if điều_kiện].","return [x * x for x in ds if x % 2 == 0]"],starterCode:`def binh_phuong_so_chan(ds):
    pass`,solutionCode:`def binh_phuong_so_chan(ds):
    return [x * x for x in ds if x % 2 == 0]`,testCases:[{label:"[1, 2, 3, 4]",args:[[1,2,3,4]],expected:[4,16]},{label:"Có số âm",args:[[-2,-1,0,5,6]],expected:[4,0,36]},{label:"Không có số chẵn",args:[[1,3,7]],expected:[]}],en:{title:"Square the even numbers (list comprehension)",description:"Write binh_phuong_so_chan(ds) that returns the squares of the even numbers in ds, in order. Try doing it in one line!",hints:["Shape: [expression for x in ds if condition].","return [x * x for x in ds if x % 2 == 0]"],tests:["[1, 2, 3, 4]","With negatives","No even numbers"]}}),on({id:"py-13",level:"intermediate",title:"Tổng các chữ số",xp:80,functionName:"tong_chu_so",description:"Viết hàm tong_chu_so(n) trả về tổng các chữ số của số nguyên không âm n. Ví dụ 2026 → 2 + 0 + 2 + 6 = 10.",examples:[{input:"tong_chu_so(2026)",output:"10"}],hints:["Cách 1: đổi sang chuỗi rồi cộng từng ký tự: sum(int(c) for c in str(n)).","Cách 2: dùng vòng while với n % 10 (lấy chữ số cuối) và n //= 10 (bỏ chữ số cuối)."],starterCode:`def tong_chu_so(n):
    pass`,solutionCode:`def tong_chu_so(n):
    tong = 0
    while n > 0:
        tong += n % 10
        n //= 10
    return tong`,testCases:[{label:"2026",args:[2026],expected:10},{label:"9999",args:[9999],expected:36},{label:"0",args:[0],expected:0},{label:"7",args:[7],expected:7}],en:{title:"Sum of digits",description:"Write tong_chu_so(n) that returns the sum of the digits of the non-negative integer n. Example: 2026 → 2 + 0 + 2 + 6 = 10.",hints:["Option 1: turn it into a string and add each character: sum(int(c) for c in str(n)).","Option 2: a while loop with n % 10 (last digit) and n //= 10 (drop the last digit)."],tests:["2026","9999","0","7"]}}),on({id:"py-14",level:"intermediate",title:"Điểm trung bình của lớp",xp:100,functionName:"diem_trung_binh",description:'Cho list các dict dạng {"ten": ..., "diem": ...}. Viết hàm diem_trung_binh(lop) trả về điểm trung bình, làm tròn 2 chữ số thập phân bằng round(). Lớp rỗng thì trả về 0.',examples:[{input:'diem_trung_binh([{"ten": "Minh", "diem": 8}, {"ten": "Hạnh", "diem": 9}])',output:"8.5"}],hints:['Lấy điểm của mỗi bạn: hs["diem"].',"Kiểm tra lớp rỗng trước để tránh chia cho 0.","round(tong / len(lop), 2)"],starterCode:`def diem_trung_binh(lop):
    pass`,solutionCode:`def diem_trung_binh(lop):
    if not lop:
        return 0
    tong = sum(hs["diem"] for hs in lop)
    return round(tong / len(lop), 2)`,testCases:[{label:"2 học sinh",args:[[{ten:"Minh",diem:8},{ten:"Hạnh",diem:9}]],expected:8.5},{label:"3 học sinh (làm tròn)",args:[[{ten:"A",diem:7},{ten:"B",diem:8},{ten:"C",diem:8}]],expected:7.67},{label:"Lớp rỗng",args:[[]],expected:0}],en:{title:"Class average",description:'Given a list of dicts like {"ten": ..., "diem": ...} (name, score), write diem_trung_binh(lop) that returns the average score rounded to 2 decimals with round(). Return 0 for an empty class.',hints:['Each student’s score is hs["diem"].',"Check for an empty class first to avoid dividing by 0.","round(total / len(lop), 2)"],tests:["2 students","3 students (rounded)","Empty class"]}}),on({id:"py-15",level:"advanced",title:"Dãy Fibonacci",xp:110,functionName:"fibonacci",description:"Viết hàm fibonacci(n) trả về list n số Fibonacci đầu tiên: 0, 1, 1, 2, 3, 5, … (mỗi số bằng tổng hai số liền trước). n = 0 thì trả về list rỗng.",examples:[{input:"fibonacci(7)",output:"[0, 1, 1, 2, 3, 5, 8]"}],hints:["Dùng hai biến a, b = 0, 1 và lặp n lần.","Mỗi vòng: thêm a vào list, rồi a, b = b, a + b."],starterCode:`def fibonacci(n):
    pass`,solutionCode:`def fibonacci(n):
    ket_qua = []
    a, b = 0, 1
    for _ in range(n):
        ket_qua.append(a)
        a, b = b, a + b
    return ket_qua`,testCases:[{label:"n = 7",args:[7],expected:[0,1,1,2,3,5,8]},{label:"n = 1",args:[1],expected:[0]},{label:"n = 0",args:[0],expected:[]},{label:"n = 12",args:[12],expected:[0,1,1,2,3,5,8,13,21,34,55,89]}],en:{title:"Fibonacci sequence",description:"Write fibonacci(n) that returns the first n Fibonacci numbers: 0, 1, 1, 2, 3, 5, … (each is the sum of the two before). For n = 0 return an empty list.",hints:["Use two variables a, b = 0, 1 and loop n times.","Each round: append a, then a, b = b, a + b."],tests:["n = 7","n = 1","n = 0","n = 12"]}}),on({id:"py-16",level:"advanced",title:"Kiểm tra số nguyên tố (nhanh)",xp:120,functionName:"la_nguyen_to",description:"Viết hàm la_nguyen_to(n) trả về True nếu n là số nguyên tố. Bộ test có số rất lớn, nên chỉ thử chia đến căn bậc hai của n để chạy kịp thời gian.",examples:[{input:"la_nguyen_to(13)",output:"True"},{input:"la_nguyen_to(1)",output:"False"}],hints:["Số nhỏ hơn 2 không phải số nguyên tố.","Chỉ cần thử i từ 2 trong khi i * i <= n.","Gặp n % i == 0 thì return False ngay."],starterCode:`def la_nguyen_to(n):
    pass`,solutionCode:`def la_nguyen_to(n):
    if n < 2:
        return False
    i = 2
    while i * i <= n:
        if n % i == 0:
            return False
        i += 1
    return True`,testCases:[{label:"13",args:[13],expected:!0},{label:"1 (không phải)",args:[1],expected:!1},{label:"91 = 7 × 13",args:[91],expected:!1},{label:"2 (nguyên tố chẵn duy nhất)",args:[2],expected:!0},{label:"Số lớn 1 000 000 007",args:[1000000007],expected:!0}],en:{title:"Fast prime check",description:"Write la_nguyen_to(n) that returns True if n is prime. The tests include a very large number, so only try divisors up to the square root of n to finish in time.",hints:["Numbers below 2 are not prime.","Only try i from 2 while i * i <= n.","As soon as n % i == 0, return False."],tests:["13","1 (not prime)","91 = 7 × 13","2 (the only even prime)","Big number 1,000,000,007"]}}),on({id:"py-17",level:"advanced",title:"Nén chuỗi (run-length)",xp:120,functionName:"nen_chuoi",description:'Viết hàm nen_chuoi(s) nén các ký tự lặp liên tiếp thành "ký tự + số lần". Ví dụ "aaabccdddd" → "a3b1c2d4". Chuỗi rỗng trả về chuỗi rỗng.',examples:[{input:'nen_chuoi("aaabccdddd")',output:'"a3b1c2d4"'}],hints:["Duyệt chuỗi, giữ ký tự đang đếm và số lần lặp.","Khi gặp ký tự khác, ghi lại ký tự cũ + số đếm rồi bắt đầu đếm mới.","Đừng quên ghi nhóm cuối cùng sau vòng lặp."],starterCode:`def nen_chuoi(s):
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
    return "".join(ket_qua)`,testCases:[{label:'"aaabccdddd"',args:["aaabccdddd"],expected:"a3b1c2d4"},{label:'"abc" (không lặp)',args:["abc"],expected:"a1b1c1"},{label:'"zzzzzz"',args:["zzzzzz"],expected:"z6"},{label:"Chuỗi rỗng",args:[""],expected:""}],en:{title:"Run-length encoding",description:'Write nen_chuoi(s) that compresses runs of repeated characters into "character + count". Example: "aaabccdddd" → "a3b1c2d4". An empty string returns an empty string.',hints:["Walk through the string, tracking the current character and its count.","When the character changes, write the old one + count and start a new count.","Don’t forget to write the last group after the loop."],tests:['"aaabccdddd"','"abc" (no repeats)','"zzzzzz"',"Empty string"]}}),on({id:"py-18",level:"advanced",title:"Kiểm tra dấu ngoặc hợp lệ",xp:130,functionName:"ngoac_hop_le",description:'Viết hàm ngoac_hop_le(s) trả về True nếu mọi dấu ngoặc (), [], {} trong s được mở và đóng đúng thứ tự. Ví dụ "{[()]}" hợp lệ, "([)]" không hợp lệ.',examples:[{input:'ngoac_hop_le("{[()]}")',output:"True"},{input:'ngoac_hop_le("([)]")',output:"False"}],hints:['Dùng list làm "ngăn xếp" (stack): gặp ngoặc mở thì append.',"Gặp ngoặc đóng: stack phải khác rỗng và phần tử cuối phải là ngoặc mở tương ứng, rồi pop().","Cuối cùng stack phải rỗng."],starterCode:`def ngoac_hop_le(s):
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
    return not stack`,testCases:[{label:'"{[()]}"',args:["{[()]}"],expected:!0},{label:'"([)]" sai thứ tự',args:["([)]"],expected:!1},{label:'"((" thiếu ngoặc đóng',args:["(("],expected:!1},{label:"Có chữ xen kẽ",args:['print(ds[0] + {"a": 1}["a"])'],expected:!0},{label:'")(" đóng trước mở',args:[")("],expected:!1}],en:{title:"Valid brackets",description:'Write ngoac_hop_le(s) that returns True if every bracket (), [], {} in s is opened and closed in the right order. "{[()]}" is valid, "([)]" is not.',hints:["Use a list as a stack: push opening brackets with append.","On a closing bracket: the stack must not be empty and its last item must be the matching opener, then pop().","At the end the stack must be empty."],tests:['"{[()]}"','"([)]" wrong order','"((" never closed',"With text in between",'")(" closes before opening']}}),on({id:"py-19",level:"advanced",title:"Tìm hai số có tổng bằng k",xp:130,functionName:"hai_so_tong",description:"Viết hàm hai_so_tong(ds, k) trả về list [i, j] (i < j) là vị trí của hai số trong ds có tổng bằng k. Luôn có đúng một đáp án. Thử làm trong một vòng lặp bằng dict!",examples:[{input:"hai_so_tong([2, 7, 11, 15], 9)",output:"[0, 1]"}],hints:["Dùng dict da_gap để nhớ {giá_trị: vị_trí} của các số đã đi qua.","Với mỗi số x ở vị trí j, kiểm tra k - x đã có trong da_gap chưa.","Nếu có: return [da_gap[k - x], j]."],starterCode:`def hai_so_tong(ds, k):
    pass`,solutionCode:`def hai_so_tong(ds, k):
    da_gap = {}
    for j, x in enumerate(ds):
        if k - x in da_gap:
            return [da_gap[k - x], j]
        da_gap[x] = j
    return []`,testCases:[{label:"[2, 7, 11, 15], k = 9",args:[[2,7,11,15],9],expected:[0,1]},{label:"[3, 2, 4], k = 6",args:[[3,2,4],6],expected:[1,2]},{label:"Có số âm",args:[[-3,4,3,90],0],expected:[0,2]},{label:"Hai số giống nhau",args:[[5,1,5],10],expected:[0,2]}],en:{title:"Two numbers that add up to k",description:"Write hai_so_tong(ds, k) that returns [i, j] (i < j), the positions of the two numbers in ds that add up to k. There is always exactly one answer. Try a single loop with a dict!",hints:["Keep a dict seen = {value: position} of numbers already visited.","For each number x at position j, check whether k - x is in seen.","If so: return [seen[k - x], j]."],tests:["[2, 7, 11, 15], k = 9","[3, 2, 4], k = 6","With negatives","Two equal numbers"]}}),on({id:"py-20",level:"advanced",title:"Tìm kiếm nhị phân",xp:130,functionName:"tim_nhi_phan",description:"Cho list ds đã sắp xếp tăng dần. Viết hàm tim_nhi_phan(ds, x) trả về vị trí của x, không có thì trả về -1. Mỗi bước hãy chia đôi vùng tìm kiếm thay vì duyệt từng phần tử.",examples:[{input:"tim_nhi_phan([1, 3, 5, 7, 9], 7)",output:"3"},{input:"tim_nhi_phan([1, 3, 5], 4)",output:"-1"}],hints:["Giữ hai đầu trai = 0, phai = len(ds) - 1.","Trong khi trai <= phai: giua = (trai + phai) // 2.","ds[giua] < x thì trai = giua + 1, lớn hơn thì phai = giua - 1, bằng thì return giua."],starterCode:`def tim_nhi_phan(ds, x):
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
    return -1`,testCases:[{label:"Tìm thấy 7",args:[[1,3,5,7,9],7],expected:3},{label:"Không có 4",args:[[1,3,5],4],expected:-1},{label:"Phần tử đầu",args:[[2,4,6,8],2],expected:0},{label:"List rỗng",args:[[],1],expected:-1}],en:{title:"Binary search",description:"Given a list ds sorted in ascending order, write tim_nhi_phan(ds, x) that returns the position of x, or -1 if it is missing. Halve the search range each step instead of checking every item.",hints:["Keep two ends: left = 0, right = len(ds) - 1.","While left <= right: mid = (left + right) // 2.","If ds[mid] < x move left = mid + 1; if bigger, right = mid - 1; if equal return mid."],tests:["Find 7","4 is missing","First item","Empty list"]}}),on({id:"py-21",level:"advanced",title:"Xếp hạng học sinh",xp:130,functionName:"xep_hang",description:'Cho list các dict {"ten": ..., "diem": ...}. Viết hàm xep_hang(lop) trả về list tên học sinh sắp theo điểm GIẢM dần; nếu bằng điểm thì xếp theo tên tăng dần (A → Z).',examples:[{input:'xep_hang([{"ten": "Minh", "diem": 8}, {"ten": "An", "diem": 9}, {"ten": "Bình", "diem": 8}])',output:'["An", "Bình", "Minh"]'}],hints:["sorted(lop, key=...) sắp xếp theo khóa bạn chọn.",'Khóa là một tuple: (-hs["diem"], hs["ten"]). Dấu trừ giúp điểm cao lên trước.','Cuối cùng lấy tên: [hs["ten"] for hs in da_sap_xep].'],starterCode:`def xep_hang(lop):
    pass`,solutionCode:`def xep_hang(lop):
    da_sap_xep = sorted(lop, key=lambda hs: (-hs["diem"], hs["ten"]))
    return [hs["ten"] for hs in da_sap_xep]`,testCases:[{label:"Có bạn bằng điểm",args:[[{ten:"Minh",diem:8},{ten:"An",diem:9},{ten:"Binh",diem:8}]],expected:["An","Binh","Minh"]},{label:"Điểm khác nhau",args:[[{ten:"C",diem:5},{ten:"B",diem:7},{ten:"A",diem:6}]],expected:["B","A","C"]},{label:"Lớp rỗng",args:[[]],expected:[]}],en:{title:"Rank the students",description:'Given a list of dicts {"ten": ..., "diem": ...} (name, score), write xep_hang(lop) that returns the student names sorted by score DESCENDING; ties are sorted by name A → Z.',hints:["sorted(lop, key=...) sorts by the key you choose.",'Use a tuple key: (-hs["diem"], hs["ten"]). The minus puts high scores first.','Finally take the names: [hs["ten"] for hs in ranked].'],tests:["With a tie","Different scores","Empty class"]}})],nx=["basic","intermediate","advanced"],wo=[{id:"javascript",name:"JavaScript",shortTag:"JS",badgeColor:"bg-amber-400/15 text-amber-300 border-amber-400/30",glowColor:"hover:border-amber-400/50",level:"Phổ biến nhất",tagline:"Ngôn ngữ của Web hiện đại — chạy trực tiếp & chấm test thật ngay trên trình duyệt.",executionMode:"Chấm thực thi JS trực tiếp",totalExercises:3,estimatedTime:"45 phút",exercises:[{id:"js-1",title:"Tính tổng đơn hàng có giảm giá",difficulty:"Dễ",xp:50,functionName:"tinhTongDonHang",description:"Viết hàm tinhTongDonHang(giaGoc, phanTramGiam) trả về số tiền cuối cùng khách cần thanh toán sau khi áp dụng mã giảm giá. Làm tròn kết quả về số nguyên gần nhất bằng Math.round().",examples:[{input:"tinhTongDonHang(500000, 20)",output:"400000"},{input:"tinhTongDonHang(100000, 0)",output:"100000"}],hints:["Số tiền được giảm = giaGoc * (phanTramGiam / 100).","Tiền cần trả = giaGoc - soTienGiam (hoặc giaGoc * (1 - phanTramGiam / 100)).","Bọc kết quả cuối cùng trong Math.round(...) rồi return."],starterCode:`function tinhTongDonHang(giaGoc, phanTramGiam) {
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
}`,testCases:[{label:"Năm 2024 (nhuận)",args:[2024],expected:!0},{label:"Năm 1900 (không nhuận)",args:[1900],expected:!1},{label:"Năm 2000 (nhuận thế kỷ)",args:[2e3],expected:!0}]}]}],cl=wo.find(n=>n.id==="python");cl.exercises=Iv;cl.estimatedTime="3 giờ";cl.executionMode="Chạy Python thật & chấm test";for(const n of wo)n.totalExercises=n.exercises.length;const Oe={categories:{"Tất cả":"All","Web Frontend":"Web Frontend","JavaScript & React":"JavaScript & React","Python & AI":"Python & AI","Thuật toán":"Algorithms","Backend & Firebase":"Backend & Firebase"},levels:{"Cơ bản":"Beginner","Cơ bản - Trung cấp":"Beginner – Intermediate","Trung cấp":"Intermediate","Trung cấp - Nâng cao":"Intermediate – Advanced","Nâng cao":"Advanced",Dễ:"Easy","Trung bình":"Medium",Khó:"Hard"},tags:{"Miễn phí":"Free","Bán chạy":"Bestseller",Pro:"Pro","Mới nhất":"New"},duration:n=>n.replace("giờ","hours").replace("phút","min"),courses:{"web-basic-01":{title:"Hands-on Web Basics: HTML5, CSS3 & Responsive",shortDesc:"Build 5 real layouts from scratch and master Flexbox, Grid and layout thinking.",highlights:["Write clean, SEO-friendly semantic HTML","Use CSS Flexbox, Grid and responsive design on any screen","Finish a personal portfolio and publish it on GitHub Pages"],syllabus:[{module:"Chapter 1: Getting started with HTML5",items:["Page structure & DevTools","Semantic tags & forms","Practice: a personal profile page"]},{module:"Chapter 2: CSS layout & Flexbox",items:["The box model, finally clear","Flexbox for navbars & cards","CSS Grid for complex layouts"]},{module:"Chapter 3: Responsive & going live",items:["Mobile-first media queries","Smooth effects with transitions","Free deploy to GitHub Pages"]}]},"js-core-02":{title:"JavaScript: From Fundamentals to Real Projects",shortDesc:"Really understand ES6+, the DOM, async/await and the Fetch API through 45 auto-graded exercises.",highlights:["Understand scope, closures and the event loop instead of memorising","Work with arrays and objects using map, filter and reduce","Build an expense tracker and call a real API"],syllabus:[{module:"Chapter 1: JS fundamentals & logic",items:["Variables, data types & conversion","Functions, arrow functions & scope","Arrays & data methods"]},{module:"Chapter 2: DOM & events",items:["Querying & updating the DOM","Event delegation & validation","Saving data with LocalStorage"]},{module:"Chapter 3: Async & final project",items:["Promises and async/await made simple","Calling REST APIs & handling errors","Project: a Pro task manager app"]}]},"react-tailwind-pro-03":{title:"ReactJS + Tailwind CSS + Vite Pro: Build a Real System",shortDesc:"A complete path to fast single-page apps with clean component architecture and Firebase.",highlights:["Think in components, custom hooks & state management","Design polished UIs with Tailwind CSS & dark mode","Add authentication, Firestore & ship to production"],syllabus:[{module:"Chapter 1: Modern React with Vite",items:["JSX, props & one-way data flow","useEffect without infinite loops","Custom hooks for reusable logic"]},{module:"Chapter 2: Professional UI with Tailwind CSS",items:["Design tokens & smooth dark mode","Modals, drawers & toasts without heavy libraries","Responsive layouts & render performance"]},{module:"Chapter 3: Fullstack with Firebase",items:["Google / email sign-in with Auth","Realtime CRUD with Firestore","SEO-friendly build & deploy"]}]},"python-ai-04":{title:"Practical Python: Automation & Intro to AI Agents",shortDesc:"Learn Python by doing: files, web data, automation scripts and calling LLM APIs.",highlights:["Master lists, dicts, sets & OOP in Python","Write tools for Excel, PDFs and bulk file renaming","Build a personal AI assistant that runs locally"],syllabus:[{module:"Chapter 1: Core Python, fast",items:["Clean PEP 8 syntax","List comprehensions & lambdas","Exceptions & modules"]},{module:"Chapter 2: Automating everyday work",items:["Reading & writing CSV, JSON, Excel","Calling APIs & collecting web data","Scheduling scripts"]},{module:"Chapter 3: Building a basic AI assistant",items:["Connecting to a language model API","Managing context & dynamic prompts","Packaging a desktop tool"]}]},"dsa-cpp-05":{title:"Data Structures & Algorithms in C++ (Interview Prep)",shortDesc:"Untangle algorithmic thinking with visuals and 80+ exercises from Easy to Hard.",highlights:["Analyse Big-O complexity with confidence","Master two pointers, sliding window, hash maps, BFS/DFS","Practise real interview questions from tech companies"],syllabus:[{module:"Chapter 1: Big-O & the C++ STL",items:["Vector, unordered_map, set, priority_queue","Two pointers & sliding window","Sorting & binary search"]},{module:"Chapter 2: Core data structures",items:["Linked lists, stacks & queues","Binary trees & recursion","Graphs: BFS, DFS & shortest paths"]},{module:"Chapter 3: Dynamic programming & practice",items:["Breaking problems down with DP","15 classic LeetCode problems","Live-coding interview strategy"]}]},"firebase-fullstack-06":{title:"Fullstack Web Apps with Java & Spring / REST APIs",shortDesc:"Design enterprise-grade backends with JWT security, roles and database management.",highlights:["Solid object-oriented programming in Java","Design clean, extensible RESTful APIs","Authentication, authorisation & Docker deployment"],syllabus:[{module:"Chapter 1: Java OOP & collections",items:["The 4 OOP principles through real problems","Stream API & Optional","Exceptions & generics"]},{module:"Chapter 2: Building a real REST API",items:["Controller – Service – Repository architecture","Database access & validation","JWT authentication & roles"]},{module:"Chapter 3: Testing & deployment",items:["Unit testing basics","Query optimisation & logging","Shipping to the cloud"]}]}},languages:{javascript:{level:"Most popular",tagline:"The language of the modern web — run and grade real code right in your browser.",executionMode:"Live JS execution",estimatedTime:"45 min"},python:{level:"Beginner-friendly & AI",tagline:"Short, readable syntax — great for beginners, automation and AI.",executionMode:"Real Python execution & tests",estimatedTime:"3 hours"},htmlcss:{level:"Web foundations",tagline:"Build visual interfaces and see a live preview as you type.",executionMode:"Live preview & real DOM checks",estimatedTime:"30 min"},cpp:{level:"Algorithms & speed",tagline:"Train data-structure and algorithm thinking for contests and interviews.",executionMode:"C++ logic checker",estimatedTime:"20 min"},java:{level:"OOP & backend",tagline:"Solid object-oriented foundations for durable enterprise systems.",executionMode:"Java logic checker",estimatedTime:"20 min"}},exercises:{"js-1":{title:"Order total with a discount",description:"Write tinhTongDonHang(giaGoc, phanTramGiam) that returns the final amount after applying the discount percentage. Round the result to the nearest integer with Math.round().",hints:["Discount amount = giaGoc * (phanTramGiam / 100).","Amount to pay = giaGoc - discount (or giaGoc * (1 - phanTramGiam / 100)).","Wrap the result in Math.round(...) and return it."],tests:["20% off 500,000","No discount (0%)","15% off 199,000 (rounded)"]},"js-2":{title:"Reverse the secret code",description:"Given a string str, write daoNguocMatMa(str) that returns the characters in reverse order, converted to upper case.",hints:['Split the string into characters with str.split("").','Reverse with .reverse() and join back with .join("").',"Call .toUpperCase() before returning."],tests:['String "chicode"','String "hello"','With digits "js2026"']},"js-3":{title:"Count students who passed",description:"Given an array of scores diemList (e.g. [65, 82, 90, 45, 80]), write locHocVienDat(diemList) that returns how many scores are 80 or above.",hints:["Use a for loop or the array method .filter().","With filter: diemList.filter(d => d >= 80) returns the passing scores.","Return the .length of the filtered array."],tests:["Mixed list of 5 students","Nobody scores >= 80","Everyone excels"]},"py-1":{title:"Sum of even numbers in a list",description:"Write tong_so_chan(nums) that takes a list of integers and returns the sum of all even numbers in it.",hints:["An even number is divisible by 2: n % 2 == 0.","Use for n in nums, or sum(n for n in nums if n % 2 == 0).","Remember to return the result."],tests:["List [1, 2, 3, 4, 6]","Only odd numbers [1, 3, 5]","With negatives [-4, -1, 2, 8]"]},"py-2":{title:"Count the words in a sentence",description:"Write dem_so_tu(cau) that returns the number of words in the input string, ignoring extra spaces at the start, end or between words.",hints:["Calling .split() with no argument splits on any run of whitespace.","Use len(...) to count the items after splitting."],tests:["A normal 4-word sentence","Lots of extra spaces","Blank string"]},"html-1":{title:"A branded call-to-action button",description:'Create a <button class="btn-cta"> whose text contains "Bắt đầu ngay" ("Start now"), with a blue background (#0ea5e9 or rgb(14, 165, 233)) and white text.',hints:['Create <button class="btn-cta">Bắt đầu ngay</button>.',"In <style>, add .btn-cta { background: #0ea5e9; color: white; border-radius: 10px; padding: 12px 24px; border: none; }."],tests:['Has <button class="btn-cta">','Button text contains "Bắt đầu ngay"',"Blue background (#0ea5e9) is set"],exampleOutput:["A rounded ocean-blue button"]},"html-2":{title:"A profile card with Flexbox",description:'Create a <div class="card"> that uses display: flex to line up an <h3> title and a status label <span class="badge">Online</span> horizontally.',hints:["In the .card CSS, add display: flex; align-items: center; justify-content: space-between;.",'Make sure .card contains an <h3> and <span class="badge">Online</span>.'],tests:['Has a <div class="card">',"display: flex is applied to .card",'Has <h3> and <span class="badge">Online</span>'],exampleOutput:["A neat horizontal card"]},"cpp-1":{title:"Largest of three integers",description:"Complete int timMaxBaSo(int a, int b, int c) so it returns the largest of the three integers a, b, c.",hints:["Use std::max({a, b, c}), or start with m = a and compare with b and c.","Example: int m = a; if (b > m) m = b; if (c > m) m = c; return m;"],tests:["Three positives (5, 12, 9)","Three negatives (-3, -1, -7)","With a tie (10, 10, 4)"]},"java-1":{title:"Leap year check",description:"Write public static boolean laNamNhuan(int nam) that returns true for a leap year (divisible by 400, or divisible by 4 but not by 100), otherwise false.",hints:["The rule: (nam % 400 == 0) || (nam % 4 == 0 && nam % 100 != 0).","Return that boolean expression directly."],tests:["Year 2024 (leap)","Year 1900 (not leap)","Year 2000 (century leap year)"]}},badges:{"first-blood":{name:"First Shot",desc:"Solve your first coding exercise"},"streak-7":{name:"7-Day Grit",desc:"Keep a 7-day learning streak"},scholar:{name:"Code Bookworm",desc:"Mark 5 theory lessons as understood"},polyglot:{name:"Polyglot",desc:"Solve at least 3 coding exercises"},"pro-learner":{name:"Pro Warrior",desc:"Own at least 1 Pro course"}},days:{T2:"Mon",T3:"Tue",T4:"Wed",T5:"Thu",T6:"Fri",T7:"Sat",CN:"Sun"}},Ft=n=>n==="en",Ov=(n,e)=>Ft(e)&&Oe.categories[n]||n,Hd=(n,e)=>Ft(e)&&Oe.levels[n]||n;function hl(n,e){if(!n||!Ft(e))return n;const t=n.en||Oe.courses[n.id]||{};return{...n,...t,category:Ov(n.category,e),level:Hd(n.level,e),tag:Oe.tags[n.tag]||n.tag,duration:Oe.duration(n.duration)}}function ex(n,e){return!n||!Ft(e)?n:{...n,...Oe.languages[n.id]||{}}}function tx(n,e){if(!n||!Ft(e))return n;const t=Oe.exercises[n.id]||n.en;return t?{...n,title:t.title,description:t.description,hints:t.hints,difficulty:Hd(n.difficulty,e),examples:n.examples.map((i,a)=>{var o;return(o=t.exampleOutput)!=null&&o[a]?{...i,output:t.exampleOutput[a]}:i}),testCases:n.testCases.map((i,a)=>{var o;return{...i,label:((o=t.tests)==null?void 0:o[a])||i.label}})}:n}function ix(n,e){return Ft(e)?{...n,...Oe.badges[n.id]||{}}:n}const Oc={sky:"bg-gradient-to-br from-sky-500 to-cyan-400",amber:"bg-gradient-to-br from-amber-400 to-orange-500",emerald:"bg-gradient-to-br from-emerald-400 to-teal-500",violet:"bg-gradient-to-br from-violet-500 to-fuchsia-500",rose:"bg-gradient-to-br from-rose-500 to-orange-500",indigo:"bg-gradient-to-br from-sky-500 to-indigo-500"},Rv=n=>Oc[n]||Oc.sky,Hv=[],Vv="/ong-ban-chi-code/";function zv(){var s,c;const{t:n,pick:e}=tn(),t=zt(),i=((c=(s=t.site)==null?void 0:s.testimonials)!=null&&c.length?t.site.testimonials:Hv).filter(l=>!l.hidden),a=i.length===0,o=a?[]:i;return o.length?r.jsxs("section",{className:"mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8",children:[r.jsxs("div",{className:"flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end",children:[r.jsxs("div",{children:[r.jsx("p",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:n("home.testiEyebrow")}),r.jsx("h2",{className:"mt-1 text-2xl font-extrabold text-white sm:text-3xl",children:n("home.testiTitle")})]}),a&&r.jsx("span",{className:"rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] font-bold text-amber-300",children:n("home.testiSample")})]}),r.jsx("div",{className:"mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3",children:o.map((l,h)=>r.jsxs("figure",{className:"relative flex flex-col justify-between rounded-2xl border border-slate-800 bg-surface p-6",children:[r.jsx(Gp,{className:"absolute right-5 top-5 h-8 w-8 text-sky-500/15"}),r.jsxs("div",{children:[l.rating>0&&r.jsx("div",{className:"mb-3 flex gap-0.5","aria-label":`${l.rating}/5`,children:Array.from({length:5},(y,p)=>r.jsx(tl,{className:`h-4 w-4 ${p<l.rating?"fill-amber-400 text-amber-400":"text-slate-700"}`},p))}),r.jsxs("blockquote",{className:"text-sm leading-relaxed text-slate-200",children:["“",e(l.quote),"”"]})]}),r.jsxs("figcaption",{className:"mt-6 flex items-center gap-3 border-t border-slate-800 pt-4",children:[l.avatar?r.jsx("img",{src:/^https?:/.test(l.avatar)?l.avatar:Vv+l.avatar,alt:"",className:"h-10 w-10 rounded-full object-cover"}):r.jsx("span",{className:"flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-sm font-extrabold text-white",children:l.name.charAt(0).toUpperCase()}),r.jsxs("div",{className:"min-w-0",children:[r.jsx("p",{className:"truncate text-sm font-bold text-white",children:l.name}),r.jsxs("p",{className:"truncate text-xs text-slate-500",children:[e(l.role),l.source?` · ${l.source}`:""]})]})]})]},h))})]}):null}function Fv(n,e){const t=Di.find(i=>i.id===n);return t?e(t.desc):""}function qv({id:n,shortTag:e,name:t,badgeColor:i,desc:a,right:o,size:s="md",as:c="h3"}){const{pick:l}=tn(),h=a??Fv(n,l),y=s==="lg"?"h-12 w-12 text-base":"h-11 w-11 text-sm";return r.jsxs("div",{className:"flex items-center gap-3.5",children:[r.jsx("span",{className:`flex shrink-0 items-center justify-center rounded-2xl border font-mono font-extrabold ${y} ${i}`,children:e}),r.jsxs("div",{className:"min-w-0 flex-1",children:[r.jsx(c,{className:"truncate text-lg font-extrabold text-white transition group-hover:text-sky-300 sm:text-xl",children:t}),h&&r.jsx("p",{className:"truncate text-xs text-slate-400",title:h,children:h})]}),o&&r.jsx("div",{className:"shrink-0",children:o})]})}function Gv({layout:n,highlight:e,onSelectSection:t,user:i,onOpenAuth:a,onNavigate:o,onStartLanguage:s,onSelectCourse:c}){const{t:l,lang:h,money:y,num:p,date:d,pick:v}=tn(),x=gi().filter(f=>!f.hidden).slice(0,3).map(f=>hl(f,h)),b=ll(),P=Di.reduce((f,_)=>f+Xa(_.id,h).length,0),m=Of(h).slice(0,3),u=()=>{i?o("practice"):a()},g={hero:r.jsx(r.Fragment,{children:r.jsxs("section",{className:"relative border-b border-slate-800/80 bg-grid-pattern",children:[r.jsx("div",{className:"pointer-events-none absolute -top-24 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-sky-500/15 blur-3xl"}),r.jsxs("div",{className:"mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-24",children:[r.jsxs("div",{className:"lg:col-span-7",children:[r.jsxs("div",{className:"mb-6 inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold text-sky-300",children:[r.jsx(yo,{className:"h-3.5 w-3.5"}),l("home.badge")]}),r.jsxs("h1",{className:"text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl",children:[l("home.titleLead"),r.jsx("span",{className:"block whitespace-nowrap bg-gradient-to-r pb-1 pt-[0.12em] from-sky-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent",children:"Ông Bạn Chí Code"})]}),r.jsx("p",{className:"mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg",children:l("home.subtitle")}),r.jsxs("div",{className:"mt-8 flex flex-wrap items-center gap-4",children:[r.jsxs("button",{onClick:u,className:"inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110 active:scale-[0.98]",children:[r.jsx(Zp,{className:"h-4 w-4"}),l(i?"home.ctaPractice":"cta.startFree"),r.jsx(ei,{className:"h-4 w-4"})]}),r.jsxs("a",{href:sn("theory"),className:"inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-6 py-3.5 text-sm font-bold text-slate-200 transition hover:border-sky-500/50 hover:bg-slate-800 hover:text-white",children:[r.jsx(Ga,{className:"h-4 w-4 text-sky-400"}),l("home.ctaTheory",{n:Di.length})]})]}),r.jsxs("div",{className:"mt-10 grid max-w-lg grid-cols-3 gap-6 border-t border-slate-800/90 pt-7",children:[r.jsxs("div",{children:[r.jsx("p",{className:"text-2xl font-extrabold text-white",children:l("home.statLearnersValue")}),r.jsx("p",{className:"text-xs font-medium text-slate-400",children:l("home.statLearners")})]}),r.jsxs("div",{children:[r.jsx("p",{className:"text-2xl font-extrabold text-sky-400",children:l("home.statExercisesValue")}),r.jsx("p",{className:"text-xs font-medium text-slate-400",children:l("home.statExercises")})]}),r.jsxs("div",{children:[r.jsx("p",{className:"text-2xl font-extrabold text-emerald-400",children:b?l("home.statRatingValue"):p(P)}),r.jsx("p",{className:"text-xs font-medium text-slate-400",children:b?l("home.statRating"):v({vi:"Bài lý thuyết",en:"Theory lessons"})})]})]})]}),r.jsx("div",{className:"lg:col-span-5",children:r.jsxs("div",{className:"keep-dark rounded-2xl border border-slate-800 bg-surface/95 p-1 shadow-2xl shadow-sky-950/50",children:[r.jsxs("div",{className:"flex items-center justify-between rounded-t-xl border-b border-slate-800 bg-slate-900/90 px-4 py-3",children:[r.jsxs("div",{className:"flex items-center gap-2",children:[r.jsx("span",{className:"h-3 w-3 rounded-full bg-rose-500/80"}),r.jsx("span",{className:"h-3 w-3 rounded-full bg-amber-400/80"}),r.jsx("span",{className:"h-3 w-3 rounded-full bg-emerald-400/80"}),r.jsx("span",{className:"ml-2 font-mono text-xs text-slate-400",children:"ong-ban-chi-code.js"})]}),r.jsx("span",{className:"rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] font-semibold text-emerald-300",children:"3/3 Passed • 2ms"})]}),r.jsxs("div",{className:"p-5 font-mono text-xs leading-6 sm:text-[13px]",children:[r.jsx("pre",{className:"overflow-x-auto text-slate-200",children:r.jsxs("code",{children:[r.jsx("span",{className:"text-sky-400",children:"const"})," ",r.jsx("span",{className:"text-amber-300",children:"ongBan"})," = ",`{
`,"  ","ten: ",r.jsx("span",{className:"text-emerald-300",children:'"Ông Bạn Chí Code"'}),",",`
`,"  ","day: [",r.jsx("span",{className:"text-emerald-300",children:'"Python"'}),", ",r.jsx("span",{className:"text-emerald-300",children:'"JS"'}),", ",r.jsx("span",{className:"text-emerald-300",children:'"Scratch"'}),", ",r.jsx("span",{className:"text-emerald-300",children:'"AI"'}),"],",`
`,"  ","slogan: ",r.jsxs("span",{className:"text-emerald-300",children:['"',l("brand.tagline"),'"']}),",",`
`,`};

`,r.jsx("span",{className:"text-sky-400",children:"function"})," ",r.jsx("span",{className:"text-amber-300",children:"hocCung"}),"(ban) ",`{
`,"  ",r.jsx("span",{className:"text-slate-500",children:l("home.codeComment")}),`
`,"  ",r.jsx("span",{className:"text-sky-400",children:"return"})," ",r.jsx("span",{className:"text-emerald-300",children:"`${ban} + ${ongBan.ten} = 🚀`"}),";",`
}

`,r.jsx("span",{className:"text-slate-500",children:l("home.codeResult")}),`
`,r.jsx("span",{className:"text-emerald-400",children:"✔"})," hocCung(",r.jsx("span",{className:"text-emerald-300",children:'"Bạn"'}),")"," ",r.jsx("span",{className:"text-slate-500",children:"→"})," ",r.jsx("span",{className:"text-sky-300",children:'"Bạn + Ông Bạn Chí Code = 🚀"'})]})}),r.jsxs("div",{className:"mt-5 flex items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3",children:[r.jsxs("div",{className:"flex items-center gap-2.5",children:[r.jsx(st,{className:"h-5 w-5 text-emerald-400"}),r.jsxs("div",{children:[r.jsx("p",{className:"font-sans text-xs font-bold text-emerald-300",children:l("home.passedAll")}),r.jsx("p",{className:"font-sans text-[11px] text-emerald-200/70",children:l("home.passedSub")})]})]}),r.jsxs("button",{onClick:()=>s("javascript"),className:"inline-flex items-center gap-1 rounded-lg bg-emerald-500 px-3 py-1.5 font-sans text-xs font-bold text-slate-950 transition hover:bg-emerald-400",children:[r.jsx(Qr,{className:"h-3 w-3 fill-current"}),l("home.tryNow")]})]})]})]})})]})]})}),languages:r.jsx(r.Fragment,{children:r.jsxs("section",{className:"mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8",children:[r.jsxs("div",{children:[r.jsx("p",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:l("home.langEyebrow")}),r.jsx("h2",{className:"mt-1 text-2xl font-extrabold text-white sm:text-3xl",children:l("home.langTitle")}),r.jsx("p",{className:"mt-2 max-w-2xl text-sm text-slate-400",children:l("home.theorySub")})]}),Q0.map(f=>r.jsxs("div",{className:"mt-8",children:[r.jsxs("h3",{className:"mb-3 flex items-center gap-3 text-sm font-extrabold uppercase tracking-wider text-slate-400",children:[v(f.label),r.jsx("span",{className:"h-px flex-1 bg-slate-800"})]}),r.jsx("div",{className:"grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4",children:ev(f.id).map(_=>{const S=Xa(_.id,h),T=wo.find(L=>L.id===_.practiceId);return r.jsxs("div",{className:`group rounded-2xl border border-slate-800 bg-surface p-5 transition duration-200 hover:-translate-y-1 ${_.glowColor}`,children:[r.jsx(qv,{id:_.id,shortTag:_.shortTag,name:tv(_,h),badgeColor:_.badgeColor}),r.jsxs("div",{className:"mt-5 grid grid-cols-2 gap-2",children:[r.jsxs("a",{href:sn("theory",_.id),className:`${T?"":"col-span-2 "}flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-canvas px-3 py-2.5 text-xs font-bold text-slate-200 transition hover:border-violet-400/50 hover:text-white`,children:[r.jsx(Ga,{className:"h-4 w-4 text-violet-300"}),l("nav.theory"),r.jsx("span",{className:"font-mono text-[10px] text-slate-500",children:S.length})]}),T&&r.jsxs("button",{onClick:()=>s(T.id),className:"flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-canvas px-3 py-2.5 text-xs font-bold text-slate-200 transition hover:border-emerald-400/50 hover:text-white",children:[r.jsx(qa,{className:"h-4 w-4 text-emerald-300"}),l("nav.practiceShort"),r.jsx("span",{className:"font-mono text-[10px] text-slate-500",children:T.exercises.length})]})]})]},_.id)})})]},f.id))]})}),why:r.jsx(r.Fragment,{children:r.jsx("section",{className:"border-y border-slate-800/80 bg-surface/60 py-16",children:r.jsxs("div",{className:"mx-auto max-w-7xl px-4 sm:px-6 lg:px-8",children:[r.jsxs("div",{className:"mx-auto max-w-2xl text-center",children:[r.jsx("h2",{className:"text-2xl font-extrabold text-white sm:text-3xl",children:l("home.whyTitle")}),r.jsx("p",{className:"mt-3 text-sm text-slate-400 sm:text-base",children:l("home.whySub")})]}),r.jsx("div",{className:"mt-10 grid grid-cols-1 gap-6 md:grid-cols-3",children:[{icon:qa,title:l("home.why1Title"),desc:l("home.why1Desc")},{icon:pd,title:l("home.why2Title"),desc:l("home.why2Desc")},{icon:gd,title:l("home.why3Title"),desc:l("home.why3Desc")}].map(({icon:f,title:_,desc:S})=>r.jsxs("div",{className:"rounded-2xl border border-slate-800 bg-canvas p-6 transition hover:border-sky-500/30",children:[r.jsx("div",{className:"flex h-11 w-11 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400",children:r.jsx(f,{className:"h-5 w-5"})}),r.jsx("h3",{className:"mt-4 text-lg font-bold text-white",children:_}),r.jsx("p",{className:"mt-2 text-sm leading-relaxed text-slate-400",children:S})]},_))})]})})}),featured:b?r.jsx(r.Fragment,{children:r.jsxs("section",{className:"mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8",children:[r.jsxs("div",{className:"flex flex-col justify-between gap-4 sm:flex-row sm:items-end",children:[r.jsxs("div",{children:[r.jsx("p",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:l("home.featuredEyebrow")}),r.jsx("h2",{className:"mt-1 text-2xl font-extrabold text-white sm:text-3xl",children:l("home.featuredTitle")})]}),r.jsxs("button",{onClick:()=>o("courses"),className:"inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 hover:text-sky-300",children:[l("home.featuredAll"),r.jsx(ei,{className:"h-4 w-4"})]})]}),r.jsx("div",{className:"mt-8 grid grid-cols-1 gap-6 md:grid-cols-3",children:x.map(f=>r.jsxs("div",{onClick:()=>c(f),className:"group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-800 bg-surface transition duration-200 hover:-translate-y-1 hover:border-sky-500/40",children:[r.jsxs("div",{className:`relative h-32 bg-gradient-to-br ${f.accent} p-5`,children:[r.jsx("span",{className:"inline-block rounded-lg bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-white backdrop-blur",children:f.tag}),r.jsxs("p",{className:"mt-4 font-mono text-xs font-semibold text-white/90",children:[f.category," • ",l("common.lessonsCount",{n:f.lessons})]})]}),r.jsxs("div",{className:"flex flex-1 flex-col justify-between p-5",children:[r.jsxs("div",{children:[r.jsx("h3",{className:"text-base font-bold text-white group-hover:text-sky-300",children:f.title}),r.jsx("p",{className:"mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400",children:f.shortDesc})]}),r.jsxs("div",{className:"mt-5 flex items-center justify-between border-t border-slate-800 pt-4",children:[r.jsxs("div",{className:"flex items-center gap-1 text-xs font-semibold text-amber-400",children:[r.jsx(tl,{className:"h-3.5 w-3.5 fill-amber-400"}),f.rating,r.jsxs("span",{className:"ml-1 text-slate-500",children:["(",p(f.students),")"]})]}),r.jsx("span",{className:"text-sm font-extrabold text-sky-400",children:f.price===0?l("common.free"):y(f.price)})]})]})]},f.id))})]})}):null,blog:r.jsx(r.Fragment,{children:m.length>0&&r.jsxs("section",{className:"mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8",children:[r.jsxs("div",{className:"flex flex-col justify-between gap-4 sm:flex-row sm:items-end",children:[r.jsxs("div",{children:[r.jsx("p",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:l("home.blogEyebrow")}),r.jsx("h2",{className:"mt-1 text-2xl font-extrabold text-white sm:text-3xl",children:l("home.blogTitle")})]}),r.jsxs("a",{href:sn("blog"),className:"inline-flex items-center gap-1.5 text-sm font-bold text-sky-400 hover:text-sky-300",children:[l("home.blogAll"),r.jsx(ei,{className:"h-4 w-4"})]})]}),r.jsx("div",{className:"mt-8 grid grid-cols-1 gap-6 md:grid-cols-3",children:m.map(f=>r.jsxs("a",{href:sn("blog",f.slug),className:"group flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-surface transition duration-200 hover:-translate-y-1 hover:border-sky-500/40",children:[r.jsxs("div",{className:`relative h-28 p-5 ${Rv(f.cover)}`,children:[r.jsx(cd,{className:"h-5 w-5 text-white/80"}),f.tags[0]&&r.jsx("span",{className:"absolute bottom-4 left-5 rounded-lg bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-white backdrop-blur",children:f.tags[0]})]}),r.jsxs("div",{className:"flex flex-1 flex-col justify-between p-5",children:[r.jsx("h3",{className:"text-base font-bold leading-snug text-white group-hover:text-sky-300",children:f.title}),r.jsxs("p",{className:"mt-4 flex items-center gap-3 text-xs text-slate-500",children:[r.jsx("span",{children:d(f.date)}),r.jsxs("span",{className:"flex items-center gap-1",children:[r.jsx(fo,{className:"h-3.5 w-3.5"}),l("blog.readMinutes",{n:f.readMinutes})]})]})]})]},f.slug))})]})}),testimonials:r.jsx(zv,{}),cta:r.jsx(r.Fragment,{children:r.jsx("section",{className:"mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8",children:r.jsx("div",{className:"relative overflow-hidden rounded-3xl border border-sky-500/30 bg-gradient-to-r from-slate-900 via-surface to-sky-950/70 p-8 sm:p-12",children:r.jsxs("div",{className:"relative z-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center",children:[r.jsxs("div",{className:"max-w-xl",children:[r.jsxs("div",{className:"inline-flex items-center gap-2 text-xs font-bold text-sky-400",children:[r.jsx(fd,{className:"h-4 w-4"}),l("home.bannerCoupon")]}),r.jsx("h2",{className:"mt-2 text-2xl font-extrabold text-white sm:text-3xl",children:l("home.bannerTitle")}),r.jsx("p",{className:"mt-2 text-sm text-slate-300",children:l("home.bannerSub")})]}),r.jsxs("div",{className:"flex flex-wrap gap-3",children:[r.jsxs("button",{onClick:u,className:"inline-flex items-center gap-2 rounded-xl bg-sky-500 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-sky-400",children:[l(i?"home.openDashboard":"home.startFreeNow"),r.jsx(ei,{className:"h-4 w-4"})]}),r.jsxs("button",{onClick:()=>o(b?"courses":"roadmap"),className:"inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3.5 text-sm font-bold text-white hover:border-sky-500/40",children:[r.jsx(Vt,{className:"h-4 w-4 text-sky-400"}),l(b?"home.viewCourses":"nav.roadmap")]})]})]})})})})};return r.jsx("div",{className:"relative overflow-hidden",children:Wv(n).map(f=>f.visible?t?r.jsx("div",{onClickCapture:_=>{_.preventDefault(),_.stopPropagation(),t(f.id)},className:`relative cursor-pointer outline-offset-[-3px] transition ${e===f.id?"outline outline-[3px] outline-sky-400":"hover:outline hover:outline-2 hover:outline-sky-400/40"}`,children:g[f.id]||r.jsx("div",{className:"mx-auto max-w-7xl px-8 py-10 text-center text-sm text-slate-500",children:f.id==="featured"?"Khóa học nổi bật: đang ẩn cùng phần Khóa học":`(${f.id})`})},f.id):r.jsx(Za.Fragment,{children:g[f.id]},f.id):null)})}const Rc=["hero","languages","why","featured","blog","testimonials","cta"];function Wv(n){const e=Array.isArray(n)?n.filter(i=>Rc.includes(i.id)):[],t=Rc.filter(i=>!e.some(a=>a.id===i)).map(i=>({id:i,visible:!0}));return[...e,...t]}const Hc="/ong-ban-chi-code/";function Kv(){return r.jsxs("svg",{viewBox:"0 0 24 24",className:"h-4 w-4","aria-hidden":"true",children:[r.jsx("path",{fill:"#4285F4",d:"M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"}),r.jsx("path",{fill:"#34A853",d:"M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"}),r.jsx("path",{fill:"#FBBC05",d:"M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"}),r.jsx("path",{fill:"#EA4335",d:"M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z"})]})}const Vc="w-full rounded-xl border border-slate-700 bg-canvas px-4 py-3 text-sm text-white placeholder-slate-500 transition focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20";function $v({mode:n,onModeChange:e,onClose:t,onSuccess:i,onOpenLegal:a,onLocalLogin:o,isCloud:s}){const{t:c}=tn(),[l,h]=k.useState(n||"login"),[y,p]=k.useState(!1),[d,v]=k.useState(""),[x,b]=k.useState(""),[P,m]=k.useState(!1),[u,g]=k.useState(!1),[f,_]=k.useState(null),[S,T]=k.useState(""),[L,D]=k.useState(!1),[N,E]=k.useState("");k.useEffect(()=>{n&&(h(n),T(""),D(!1))},[n]),k.useEffect(()=>{if(!n)return;const w=document.body.style.overflow;document.body.style.overflow="hidden";const j=B=>B.key==="Escape"&&t();return window.addEventListener("keydown",j),()=>{document.body.style.overflow=w,window.removeEventListener("keydown",j)}},[n,t]);const R=d.includes("@");if(k.useEffect(()=>{if(l!=="register"||d.includes("@"))return E("");const w=Ve(d);if(!w)return E("");if(!al.test(w))return E("invalid");if(!s)return E("ok");E("checking");const j=setTimeout(()=>{bo(w).then(B=>E(B?"taken":"ok")).catch(()=>E(""))},400);return()=>clearTimeout(j)},[d,l,s]),!n)return null;const q=w=>{h(w),T(""),D(!1),w!=="reset"&&(e==null||e(w))},G=w=>T(c(pf(w))),X=async w=>{if(w.preventDefault(),T(""),!d.trim())return T(c("auth.errNeedId"));if(l==="register"){if(N==="invalid")return T(c("auth.errUsernameInvalid"));if(N==="taken")return T(c("auth.errUsernameTaken"));if(!u)return T(c("auth.errAgree"))}if(l!=="reset"&&x.length<6)return T(c("auth.errWeakPassword"));if(!s){if(l==="reset")return D(!0);const j=Ve(d.split("@")[0]).replace(/[^a-z0-9_.]/g,"")||"ban",B={name:j,username:j,email:R?d.trim():""};return o(B),i(B)}_("email");try{if(l==="reset")await gf(d),D(!0);else{const j=l==="register"?await af(d,x):await lf(d,x);i(j)}}catch(j){G(j)}finally{_(null)}},an=async()=>{if(T(""),!s){const w={name:"Công Dev",username:"congdev",email:"cong@ongbanchicode.vn"};return o(w),i(w)}_("google");try{i(await df())}catch(w){G(w)}finally{_(null)}},dn={checking:r.jsx("span",{className:"text-slate-400",children:c("auth.usernameChecking")}),ok:r.jsxs("span",{className:"flex items-center gap-1 text-emerald-400",children:[r.jsx(st,{className:"h-3.5 w-3.5"}),c("auth.usernameOk")]}),taken:r.jsxs("span",{className:"flex items-center gap-1 text-rose-400",children:[r.jsx(jp,{className:"h-3.5 w-3.5"}),c("auth.errUsernameTaken")]}),invalid:r.jsx("span",{className:"text-amber-300",children:c("auth.usernameRule")})}[N]||r.jsx("span",{className:"text-slate-500",children:c("auth.regHint")});return r.jsx("div",{className:"fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/80 backdrop-blur-sm sm:items-center sm:p-4",onMouseDown:w=>w.target===w.currentTarget&&t(),role:"dialog","aria-modal":"true","aria-label":c(l==="register"?"auth.register":"auth.login"),children:r.jsxs("div",{className:"animate-sheet-up relative grid h-[min(620px,92dvh)] w-full grid-cols-1 overflow-hidden rounded-t-3xl border border-slate-800 bg-surface shadow-2xl sm:h-[min(560px,92dvh)] sm:max-w-[46rem] sm:rounded-3xl md:grid-cols-[17rem_1fr]",children:[r.jsx("button",{onClick:t,className:"absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900/80 text-slate-400 hover:text-white","aria-label":c("common.close"),children:r.jsx(xe,{className:"h-4 w-4"})}),r.jsxs("div",{className:"relative hidden flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-sky-600 via-blue-700 to-navy p-7 text-center md:flex",children:[r.jsx("div",{className:"pointer-events-none absolute -top-16 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-sky-300/30 blur-3xl"}),r.jsx("img",{src:`${Hc}avatar.png`,alt:"Ông Bạn Chí Code",className:"relative h-32 w-32 rounded-[2rem] shadow-2xl ring-4 ring-white/15"}),r.jsx("p",{className:"relative mt-5 text-lg font-extrabold leading-snug text-white",children:"Ông Bạn Chí Code"}),r.jsxs("p",{className:"relative mt-1 text-xs italic text-sky-100/90",children:["“",c("brand.motto"),"”"]}),r.jsx("ul",{className:"relative mt-6 space-y-2 text-left text-[11px] font-medium text-sky-50",children:[c("auth.perk1"),c("auth.perk2"),c("auth.perk3")].map(w=>r.jsxs("li",{className:"flex items-start gap-2",children:[r.jsx(st,{className:"h-3.5 w-3.5 shrink-0 text-emerald-300"}),w]},w))})]}),r.jsxs("div",{className:"flex flex-col overflow-y-auto overscroll-contain px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3 sm:px-8 sm:py-7",children:[r.jsx("div",{className:"mx-auto mb-3 h-1.5 w-10 shrink-0 rounded-full bg-slate-700 sm:hidden","aria-hidden":!0}),r.jsxs("div",{className:"my-auto w-full",children:[l==="reset"?r.jsxs("div",{children:[r.jsxs("button",{type:"button",onClick:()=>q("login"),className:"inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white",children:[r.jsx(ad,{className:"h-3.5 w-3.5"})," ",c("auth.backToLogin")]}),r.jsx("h2",{className:"mt-4 text-xl font-extrabold text-white",children:c("auth.resetTitle")}),r.jsx("p",{className:"mt-1 text-sm text-slate-400",children:c("auth.resetSub")})]}):r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"mb-4 flex items-center gap-3 pr-10 md:hidden",children:[r.jsx("img",{src:`${Hc}avatar.png`,alt:"",className:"h-11 w-11 rounded-xl"}),r.jsxs("div",{children:[r.jsx("p",{className:"text-base font-extrabold text-white",children:c(l==="login"?"auth.welcomeBack":"auth.mobileTitle")}),r.jsx("p",{className:"text-[11px] italic text-slate-400",children:c("auth.slogan")})]})]}),r.jsx("div",{className:"grid grid-cols-2 rounded-xl border border-slate-800 bg-canvas p-1 text-xs font-bold sm:text-[13px]",children:[["login",c("auth.login")],["register",c("auth.register")]].map(([w,j])=>r.jsx("button",{type:"button",onClick:()=>q(w),"aria-pressed":l===w,className:`rounded-lg px-4 py-2.5 transition ${l===w?"bg-sky-500 text-slate-950":"text-slate-400 hover:text-white"}`,children:j},w))})]}),!s&&r.jsxs("p",{className:"mt-3 flex items-start gap-2 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2 text-[11px] leading-relaxed text-amber-200",children:[r.jsx(Wa,{className:"mt-px h-3.5 w-3.5 shrink-0"}),c("auth.localMode")]}),l==="reset"&&L?r.jsxs("div",{className:"mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-sm text-emerald-100",children:[r.jsx(Rp,{className:"mb-2 h-6 w-6 text-emerald-300"}),c("auth.resetSent",{email:d})]}):r.jsxs("form",{onSubmit:X,className:"mt-4 space-y-3",noValidate:!0,children:[r.jsx("div",{children:r.jsxs("div",{className:"relative",children:[r.jsx(_p,{className:"pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"}),r.jsx("input",{"aria-label":c("auth.identifier"),type:"text",inputMode:"email",autoComplete:l==="register"?"email":"username",autoCapitalize:"none",spellCheck:!1,required:!0,value:d,onChange:w=>v(w.target.value.replace(/\s/g,"")),onFocus:()=>p(!0),onBlur:()=>p(!1),placeholder:c("auth.identifier"),className:`${Vc} pl-10`}),l==="register"&&y&&d&&(R||dn)&&r.jsxs("div",{role:"status",className:"absolute left-0 right-0 top-full z-20 mt-2 animate-[pop_.15s_ease-out] rounded-xl border border-sky-500/40 bg-elevated px-3 py-2 text-[11px] leading-snug shadow-xl shadow-black/40",children:[r.jsx("span",{className:"absolute -top-1.5 left-6 h-3 w-3 rotate-45 border-l border-t border-sky-500/40 bg-elevated"}),R?r.jsxs("span",{className:"relative flex items-center gap-1.5 text-sky-200",children:[r.jsx(Wa,{className:"h-3.5 w-3.5 shrink-0"}),c("auth.regEmailHint")]}):r.jsx("span",{className:"relative",children:dn})]})]})}),l!=="reset"&&r.jsxs("div",{className:"relative",children:[r.jsx("input",{"aria-label":c("auth.password"),type:P?"text":"password",autoComplete:l==="register"?"new-password":"current-password",required:!0,minLength:6,value:x,onChange:w=>b(w.target.value),placeholder:l==="register"?`${c("auth.password")} (${c("auth.pwHint").toLowerCase()})`:c("auth.password"),className:`${Vc} pr-11`}),r.jsx("button",{type:"button",onClick:()=>m(w=>!w),"aria-label":c(P?"auth.hidePw":"auth.showPw"),className:"absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-slate-400 hover:text-white",children:P?r.jsx(Mp,{className:"h-4 w-4"}):r.jsx(el,{className:"h-4 w-4"})})]}),l==="login"&&r.jsx("div",{className:"flex justify-end",children:r.jsx("button",{type:"button",onClick:()=>q("reset"),className:"text-xs font-semibold text-sky-400 hover:underline",children:c("auth.forgot")})}),l==="register"&&r.jsxs("label",{className:"flex cursor-pointer items-start gap-2.5 text-[11px] leading-relaxed text-slate-400",children:[r.jsx("input",{type:"checkbox",checked:u,onChange:w=>g(w.target.checked),className:"mt-0.5 h-4 w-4 shrink-0 accent-sky-500"}),r.jsxs("span",{children:[c("auth.agreePre")," ",r.jsx("button",{type:"button",onClick:()=>a("dieu-khoan"),className:"font-semibold text-sky-400 hover:underline",children:c("legal.terms")})," ",c("common.and")," ",r.jsx("button",{type:"button",onClick:()=>a("bao-mat"),className:"font-semibold text-sky-400 hover:underline",children:c("legal.privacyShort")}),"."]})]}),S&&r.jsx("p",{role:"alert",className:"rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200",children:S}),r.jsxs("button",{type:"submit",disabled:!!f,className:"flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:opacity-60",children:[f==="email"&&r.jsx(Ai,{className:"h-4 w-4 animate-spin"}),l==="register"?r.jsxs(r.Fragment,{children:[r.jsx(yo,{className:"h-4 w-4"})," ",c("auth.submitRegister")]}):c(l==="login"?"auth.login":"auth.sendReset")]})]}),l!=="reset"&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"my-4 flex items-center gap-3",children:[r.jsx("span",{className:"h-px flex-1 bg-slate-800"}),r.jsx("span",{className:"text-[11px] text-slate-500",children:c("auth.or")}),r.jsx("span",{className:"h-px flex-1 bg-slate-800"})]}),r.jsxs("button",{type:"button",onClick:an,disabled:!!f,className:"flex w-full items-center justify-center gap-2.5 rounded-xl border border-slate-700 bg-white py-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100 disabled:opacity-60",children:[f==="google"?r.jsx(Ai,{className:"h-4 w-4 animate-spin"}):r.jsx(Kv,{}),c("auth.google")]})]})]})]})]})})}const Uv={qrImage:"payment/qr.png",bankName:"BIDV - PGD Thanh Xuân Bắc",accountNumber:"2152901867",accountName:"NGUYEN CHI CONG",note:""};function Qv(){const n="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="";for(let t=0;t<6;t++)e+=n[Math.floor(Math.random()*n.length)];return`OBCC${e}`}const is="/ong-ban-chi-code/";function Vd(){var t;const n=zt(),e=Object.fromEntries(Object.entries(((t=n.site)==null?void 0:t.payment)||{}).filter(([,i])=>i));return{...Uv,...e}}function We({label:n,value:e,mono:t=!0}){const{t:i}=tn(),[a,o]=k.useState(!1);return e?r.jsxs("div",{className:"flex items-center justify-between gap-3 border-b border-slate-800/70 py-2.5 last:border-0",children:[r.jsx("span",{className:"text-xs text-slate-400",children:n}),r.jsxs("button",{type:"button",onClick:()=>{var s;(s=navigator.clipboard)==null||s.writeText(String(e)),o(!0),setTimeout(()=>o(!1),1200)},className:`flex min-w-0 items-center gap-1.5 text-right text-sm font-bold text-white hover:text-sky-300 ${t?"font-mono":""}`,title:i("md.copy"),children:[r.jsx("span",{className:"truncate",children:e}),a?r.jsx(Ys,{className:"h-3.5 w-3.5 shrink-0 text-emerald-400"}):r.jsx(od,{className:"h-3.5 w-3.5 shrink-0 text-slate-500"})]})]}):null}function Xv(){const{t:n}=tn(),e=Vd(),t=/^https?:/.test(e.qrImage)?e.qrImage:is+e.qrImage,[i,a]=k.useState(!1);return i?r.jsxs("div",{className:"flex aspect-square w-full flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-600 bg-slate-900 p-6 text-center",children:[r.jsx(hd,{className:"h-10 w-10 text-slate-600"}),r.jsx("p",{className:"text-xs text-slate-400",children:n("pay.qrMissing")}),r.jsxs("code",{className:"text-[11px] text-sky-300",children:["public/",e.qrImage]})]}):r.jsx("img",{src:t,alt:n("pay.qrAlt"),onError:()=>a(!0),className:"aspect-square w-full rounded-2xl bg-white object-contain p-3"})}function zc({isOpen:n,onClose:e,cartCourses:t,onRemoveItem:i,user:a,onRequireLogin:o,onPlaceOrder:s,onOpenLegal:c}){const{t:l,lang:h,money:y}=tn(),p=Vd(),[d,v]=k.useState(""),[x,b]=k.useState(!1),[P,m]=k.useState(""),[u,g]=k.useState(!1),[f,_]=k.useState("cart"),[S,T]=k.useState(""),[L,D]=k.useState(!1),[N,E]=k.useState(""),[R,q]=k.useState(null);if(k.useEffect(()=>{if(!n)return;const I=document.body.style.overflow;return document.body.style.overflow="hidden",()=>{document.body.style.overflow=I}},[n]),k.useEffect(()=>{n&&f==="done"||n||(_("cart"),E(""))},[n,f]),!n)return null;const G=t.map(I=>hl(I,h)),X=G.reduce((I,jn)=>I+jn.price,0),an=x?Math.round(X*.2):0,dn=X-an,w=()=>{const I=d.trim().toUpperCase()==="CHICODE20";b(I),m(I?"ok":"bad")},j=()=>{if(u){if(!a){o();return}T(I=>I||Qv()),_("pay")}},B=async()=>{D(!0),E("");try{const I=await s({code:S,items:G.map(jn=>({id:jn.id,title:jn.title,price:jn.price})),amount:dn});q(I),_("done"),g(!1),v(""),b(!1),m(""),T("")}catch{E(l("pay.error"))}finally{D(!1)}},K=f==="pay"?l("pay.title"):f==="done"?l("pay.doneTitle"):l("cart.title",{n:G.length});return r.jsx("div",{className:"fixed inset-0 z-[70] flex justify-end bg-slate-950/75 backdrop-blur-sm",onMouseDown:I=>I.target===I.currentTarget&&e(),children:r.jsxs("div",{className:"flex h-full w-full max-w-md flex-col border-l border-slate-800 bg-surface shadow-2xl",children:[r.jsxs("div",{className:"flex items-center justify-between gap-3 border-b border-slate-800 px-5 py-4 pt-[calc(1rem+env(safe-area-inset-top))] sm:px-6",children:[r.jsxs("div",{className:"flex min-w-0 items-center gap-2",children:[f==="pay"?r.jsx("button",{onClick:()=>_("cart"),"aria-label":l("pay.back"),className:"flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-300 hover:text-white",children:r.jsx(ad,{className:"h-4 w-4"})}):r.jsx(Kp,{className:"h-5 w-5 text-sky-400"}),r.jsx("h2",{className:"truncate text-base font-extrabold text-white",children:K})]}),r.jsx("button",{onClick:e,"aria-label":l("common.close"),className:"flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:text-white",children:r.jsx(xe,{className:"h-4 w-4"})})]}),f!=="done"&&G.length>0&&r.jsx("div",{className:"flex items-center gap-2 border-b border-slate-800 px-5 py-3 text-[11px] font-bold sm:px-6",children:[["cart",l("pay.step1")],["pay",l("pay.step2")],["done",l("pay.step3")]].map(([I,jn],_n)=>{const se=["cart","pay","done"].indexOf(f),Pn=_n<=se;return r.jsxs(Za.Fragment,{children:[_n>0&&r.jsx("span",{className:`h-px flex-1 ${Pn?"bg-sky-500":"bg-slate-800"}`}),r.jsxs("span",{className:`flex items-center gap-1.5 ${Pn?"text-sky-300":"text-slate-500"}`,children:[r.jsx("span",{className:`flex h-5 w-5 items-center justify-center rounded-full text-[10px] ${Pn?"bg-sky-500 text-slate-950":"bg-slate-800"}`,children:_n+1}),jn]})]},I)})}),f==="done"?r.jsxs("div",{className:"flex flex-1 flex-col items-center justify-center overflow-y-auto p-6 text-center",children:[r.jsx("img",{src:`${is}avatar.png`,alt:"",className:"h-20 w-20 rounded-2xl border border-slate-700"}),r.jsxs("div",{className:"mt-4 inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-bold text-amber-300",children:[r.jsx(fo,{className:"h-3.5 w-3.5"})," ",l("pay.pending")]}),r.jsx("h3",{className:"mt-3 text-lg font-extrabold text-white",children:l("pay.thanks")}),r.jsx("p",{className:"mt-2 text-sm leading-relaxed text-slate-400",children:l("pay.doneSub",{hours:ts.activationHours})}),R&&r.jsxs("div",{className:"mt-5 w-full rounded-2xl border border-slate-800 bg-canvas px-4 py-1 text-left",children:[r.jsx(We,{label:l("pay.orderCode"),value:R.code}),r.jsx(We,{label:l("pay.amount"),value:y(R.amount),mono:!1})]}),r.jsx("a",{href:sn("account","khoa-hoc"),onClick:e,className:"mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-3 text-sm font-bold text-white shadow-glow",children:l("pay.viewOrders")})]}):f==="pay"?r.jsxs("div",{className:"flex-1 overflow-y-auto overscroll-contain p-5 sm:p-6",children:[r.jsx("div",{className:"mx-auto max-w-[18rem]",children:r.jsx(Xv,{})}),r.jsx("p",{className:"mt-4 text-center text-xs text-slate-400",children:l("pay.scan")}),r.jsxs("div",{className:"mt-5 rounded-2xl border border-sky-500/30 bg-sky-500/5 px-4 py-1",children:[r.jsx(We,{label:l("pay.amount"),value:y(dn),mono:!1}),r.jsx(We,{label:l("pay.content"),value:S}),r.jsx(We,{label:l("pay.bank"),value:p.bankName,mono:!1}),r.jsx(We,{label:l("pay.accountNumber"),value:p.accountNumber}),r.jsx(We,{label:l("pay.accountName"),value:p.accountName,mono:!1})]}),r.jsx("p",{className:"mt-4 rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-2.5 text-xs leading-relaxed text-amber-100",children:l("pay.contentNote",{code:S})}),p.note&&r.jsx("p",{className:"mt-3 text-xs text-slate-400",children:p.note})]}):r.jsx("div",{className:"flex-1 space-y-3 overflow-y-auto overscroll-contain p-5 sm:p-6",children:G.length===0?r.jsxs("div",{className:"py-16 text-center",children:[r.jsx("img",{src:`${is}avatar.png`,alt:"",className:"mx-auto h-16 w-16 rounded-2xl border border-slate-700 opacity-80"}),r.jsx("p",{className:"mt-4 text-sm font-bold text-slate-300",children:l("cart.empty")}),r.jsx("p",{className:"mt-1 text-xs text-slate-500",children:l("cart.emptySub")}),r.jsxs("a",{href:sn("courses"),onClick:e,className:"mt-4 inline-block text-xs font-bold text-sky-400 hover:text-sky-300",children:[l("home.viewCourses")," →"]})]}):G.map(I=>r.jsxs("div",{className:"flex items-start justify-between gap-3 rounded-2xl border border-slate-800 bg-canvas p-4",children:[r.jsxs("div",{className:"flex min-w-0 gap-3",children:[r.jsx("span",{className:`h-12 w-12 shrink-0 rounded-xl bg-gradient-to-br ${I.accent}`}),r.jsxs("div",{className:"min-w-0",children:[r.jsx("span",{className:"text-[11px] font-semibold text-sky-400",children:I.category}),r.jsx("h3",{className:"mt-0.5 text-sm font-bold leading-snug text-white",children:I.title}),r.jsx("p",{className:"mt-1.5 text-sm font-extrabold text-emerald-400",children:y(I.price)})]})]}),r.jsx("button",{onClick:()=>i(I.id),className:"rounded-lg p-1.5 text-slate-500 hover:bg-rose-500/15 hover:text-rose-400","aria-label":l("cart.remove"),children:r.jsx(Xp,{className:"h-4 w-4"})})]},I.id))}),f!=="done"&&G.length>0&&r.jsxs("div",{className:"border-t border-slate-800 bg-canvas p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] sm:p-6",children:[f==="cart"&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"flex gap-2",children:[r.jsxs("div",{className:"relative flex-1",children:[r.jsx(Up,{className:"pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-500"}),r.jsx("input",{type:"text",value:d,onChange:I=>v(I.target.value),placeholder:l("cart.couponPh"),className:"w-full rounded-xl border border-slate-700 bg-surface py-2 pl-9 pr-3 font-mono text-xs uppercase text-white placeholder-slate-500 focus:border-sky-500 focus:outline-none"})]}),r.jsx("button",{onClick:w,className:"rounded-xl border border-sky-500/40 bg-sky-500/15 px-4 text-xs font-bold text-sky-300 hover:bg-sky-500/25",children:l("cart.apply")})]}),P&&r.jsx("p",{className:`mt-2 text-xs ${x?"text-emerald-400":"text-amber-400"}`,children:l(P==="ok"?"cart.couponOk":"cart.couponBad")})]}),r.jsxs("div",{className:`space-y-2 text-xs ${f==="cart"?"mt-4 border-t border-slate-800 pt-4":""}`,children:[f==="cart"&&r.jsxs("div",{className:"flex justify-between text-slate-400",children:[r.jsx("span",{children:l("cart.subtotal")}),r.jsx("span",{children:y(X)})]}),an>0&&f==="cart"&&r.jsxs("div",{className:"flex justify-between text-emerald-400",children:[r.jsx("span",{children:l("cart.discount")}),r.jsxs("span",{children:["-",y(an)]})]}),r.jsxs("div",{className:"flex justify-between pt-1 text-base font-extrabold text-white",children:[r.jsx("span",{children:l("cart.total")}),r.jsx("span",{className:"text-sky-400",children:y(dn)})]}),f==="cart"&&r.jsxs("p",{className:"text-[11px] text-slate-500",children:[l("cart.taxIncluded")+" ",l("pay.activationNote",{hours:ts.activationHours})]})]}),f==="cart"?r.jsxs(r.Fragment,{children:[r.jsxs("label",{className:"mt-4 flex cursor-pointer items-start gap-2.5 text-xs leading-relaxed text-slate-300",children:[r.jsx("input",{type:"checkbox",checked:u,onChange:I=>g(I.target.checked),className:"mt-0.5 h-4 w-4 shrink-0 accent-sky-500"}),r.jsxs("span",{children:[l("cart.agreePre")," ",r.jsx("button",{type:"button",onClick:()=>c("dieu-khoan"),className:"font-semibold text-sky-400 hover:underline",children:l("legal.terms")}),","," ",r.jsx("button",{type:"button",onClick:()=>c("hoan-tien"),className:"font-semibold text-sky-400 hover:underline",children:l("legal.refund")})," ",l("common.and")," ",r.jsx("button",{type:"button",onClick:()=>c("bao-mat"),className:"font-semibold text-sky-400 hover:underline",children:l("legal.privacy")}),"."]})]}),r.jsxs("button",{disabled:!u,onClick:j,className:"mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 py-3 text-sm font-bold text-white shadow-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40",children:[r.jsx(hd,{className:"h-4 w-4"}),l(a?"pay.toPayment":"pay.loginToPay")]})]}):r.jsxs(r.Fragment,{children:[N&&r.jsx("p",{role:"alert",className:"mt-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-200",children:N}),r.jsxs("button",{disabled:L,onClick:B,className:"mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-sm font-bold text-slate-950 transition hover:bg-emerald-400 disabled:opacity-60",children:[L?r.jsx(Ai,{className:"h-4 w-4 animate-spin"}):r.jsx(gd,{className:"h-4 w-4"}),l("pay.iPaid")]}),r.jsxs("p",{className:"mt-2 flex items-center justify-center gap-1 text-center text-[11px] text-slate-500",children:[r.jsx(st,{className:"h-3 w-3"})," ",l("pay.iPaidNote")]})]})]})]})})}function Jv({course:n,isOwned:e,inCart:t,onClose:i,onAddToCart:a,onLearn:o}){const{t:s,lang:c,money:l,num:h}=tn(),[y,p]=k.useState(0);if(!n)return null;const d=gi().find(b=>b.id===n.id)||n,v=hl(d,c),x=(d.syllabus||[]).some(b=>(b.items||[]).some(P=>P&&typeof P=="object"&&P.preview));return r.jsx("div",{className:"fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/80 backdrop-blur-sm sm:items-center sm:p-4",onMouseDown:b=>b.target===b.currentTarget&&i(),children:r.jsxs("div",{className:"animate-sheet-up relative flex max-h-[92dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-slate-800 bg-surface shadow-2xl sm:max-h-[90vh] sm:rounded-3xl",children:[r.jsxs("div",{className:`relative bg-gradient-to-br ${v.accent} p-6`,children:[r.jsx("button",{onClick:i,"aria-label":s("common.close"),className:"absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-950/50 text-white hover:bg-slate-950/80",children:r.jsx(xe,{className:"h-4 w-4"})}),r.jsxs("span",{className:"rounded-lg bg-slate-950/60 px-2.5 py-1 text-xs font-bold text-white",children:[v.category," • ",v.level]}),r.jsx("h2",{className:"mt-3 pr-10 text-xl font-extrabold text-white sm:text-2xl",children:v.title}),r.jsxs("div",{className:"mt-3 flex flex-wrap gap-4 text-xs font-semibold text-white/90",children:[r.jsxs("span",{className:"flex items-center gap-1",children:[r.jsx(fo,{className:"h-3.5 w-3.5"})," ",v.duration]}),r.jsxs("span",{className:"flex items-center gap-1",children:[r.jsx(Vt,{className:"h-3.5 w-3.5"})," ",s("common.lessonsCount",{n:v.lessons})]}),r.jsxs("span",{className:"flex items-center gap-1",children:[r.jsx(tl,{className:"h-3.5 w-3.5 fill-amber-300 text-amber-300"})," ",v.rating," (",s("detail.students",{n:h(v.students)}),")"]})]})]}),r.jsxs("div",{className:"flex-1 space-y-6 overflow-y-auto overscroll-contain p-5 sm:p-6",children:[r.jsxs("div",{children:[r.jsx("h3",{className:"text-sm font-bold uppercase tracking-wider text-sky-400",children:s("detail.outcomes")}),r.jsx("ul",{className:"mt-3 space-y-2",children:v.highlights.map(b=>r.jsxs("li",{className:"flex items-start gap-2.5 text-sm text-slate-200",children:[r.jsx(st,{className:"mt-0.5 h-4 w-4 shrink-0 text-emerald-400"}),b]},b))})]}),r.jsxs("div",{children:[r.jsx("h3",{className:"text-sm font-bold uppercase tracking-wider text-sky-400",children:s("detail.syllabus")}),r.jsx("div",{className:"mt-3 space-y-2.5",children:v.syllabus.map((b,P)=>{const m=y===P;return r.jsxs("div",{className:"overflow-hidden rounded-xl border border-slate-800 bg-canvas",children:[r.jsxs("button",{onClick:()=>p(m?-1:P),className:"flex w-full items-center justify-between px-4 py-3 text-left text-sm font-bold text-white",children:[r.jsx("span",{children:b.module}),r.jsx(Zs,{className:`h-4 w-4 text-slate-400 transition-transform ${m?"rotate-180":""}`})]}),m&&r.jsx("ul",{className:"space-y-2 border-t border-slate-800/80 px-4 py-3 text-xs text-slate-300",children:b.items.map((u,g)=>r.jsxs("li",{className:"flex items-center gap-2",children:[r.jsxs("span",{className:"font-mono text-sky-400",children:[String(g+1).padStart(2,"0"),"."]}),r.jsx("span",{className:"flex-1",children:typeof u=="string"?u:u.title}),typeof u=="object"&&u.duration&&r.jsx("span",{className:"text-slate-500",children:u.duration})]},g))})]},b.module)})})]})]}),r.jsxs("div",{className:"flex items-center justify-between gap-3 border-t border-slate-800 bg-canvas px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 sm:px-6 sm:pb-4",children:[r.jsx("div",{children:v.price===0?r.jsx("span",{className:"text-xl font-extrabold text-emerald-400",children:s("common.free")}):r.jsxs("div",{className:"flex items-baseline gap-2",children:[r.jsx("span",{className:"text-xl font-extrabold text-white",children:l(v.price)}),r.jsx("span",{className:"text-xs text-slate-500 line-through",children:l(v.originalPrice)})]})}),e||v.price===0?r.jsxs("button",{onClick:()=>o(v.id),className:"inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-5 py-2.5 text-sm font-bold text-slate-950 hover:bg-emerald-400",children:[r.jsx(Qr,{className:"h-4 w-4 fill-current"}),s("detail.start")]}):r.jsxs("div",{className:"flex flex-wrap items-center justify-end gap-2",children:[x&&r.jsxs("button",{onClick:()=>o(v.id),className:"inline-flex items-center gap-2 rounded-xl border border-slate-700 px-4 py-2.5 text-sm font-bold text-slate-200 hover:border-sky-500/50 hover:text-white",children:[r.jsx(Qr,{className:"h-4 w-4"}),s("detail.preview")]}),t?r.jsxs("span",{className:"inline-flex items-center gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-5 py-2.5 text-sm font-bold text-sky-300",children:[r.jsx(st,{className:"h-4 w-4"}),s("detail.inCart")]}):r.jsxs("button",{onClick:()=>{a(v),i()},className:"inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-5 py-2.5 text-sm font-bold text-white shadow-glow",children:[r.jsx(md,{className:"h-4 w-4"}),s("common.addToCart")]})]})]})]})})}const Yv=[{name:"Canvas Dark",hex:"#0B1120",usage:"Nền chính toàn trang"},{name:"Surface Slate",hex:"#0F172A",usage:"Card, Panel IDE, Modal"},{name:"Ocean Brand 500",hex:"#0EA5E9",usage:"CTA chính, Active state"},{name:"Ocean Brand 400",hex:"#38BDF8",usage:"Link, Icon nhấn mạnh"},{name:"Emerald Success",hex:"#10B981",usage:"Passed Test, Miễn phí"},{name:"Amber Gamify",hex:"#F59E0B",usage:"Streak, XP, Đánh giá sao"}];function Zv({isOpen:n,onClose:e}){const{t}=tn(),[i,a]=k.useState("");if(!n)return null;const o=s=>{var c;(c=navigator.clipboard)==null||c.writeText(s),a(s),setTimeout(()=>a(""),1500)};return r.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm",children:r.jsxs("div",{className:"relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-800 bg-surface p-6 shadow-2xl",children:[r.jsx("button",{onClick:e,"aria-label":t("common.close"),className:"absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl bg-slate-800 text-slate-400 hover:text-white",children:r.jsx(xe,{className:"h-4 w-4"})}),r.jsx("span",{className:"text-xs font-bold uppercase tracking-wider text-sky-400",children:t("ds.eyebrow")}),r.jsx("h2",{className:"mt-1 text-xl font-extrabold text-white",children:"Design System — Ông Bạn Chí Code"}),r.jsx("p",{className:"mt-1 text-xs text-slate-400",children:t("ds.sub")}),r.jsx("div",{className:"mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3",children:Yv.map(s=>r.jsxs("button",{onClick:()=>o(s.hex),className:"rounded-2xl border border-slate-800 bg-canvas p-3 text-left transition hover:border-sky-500/40",children:[r.jsx("div",{className:"h-12 w-full rounded-xl border border-white/10",style:{backgroundColor:s.hex}}),r.jsxs("div",{className:"mt-2.5 flex items-center justify-between",children:[r.jsx("span",{className:"text-xs font-bold text-white",children:s.name}),i===s.hex?r.jsx(Ys,{className:"h-3.5 w-3.5 text-emerald-400"}):r.jsx(od,{className:"h-3.5 w-3.5 text-slate-500"})]}),r.jsx("p",{className:"font-mono text-[11px] text-sky-400",children:s.hex}),r.jsx("p",{className:"mt-0.5 text-[10px] text-slate-500",children:s.usage})]},s.hex))}),r.jsxs("div",{className:"mt-6 rounded-2xl border border-slate-800 bg-canvas p-4",children:[r.jsx("p",{className:"text-xs font-bold text-slate-300",children:t("ds.typo")}),r.jsx("p",{className:"mt-2 text-lg font-extrabold text-white",children:"Be Vietnam Pro — Tiêu đề & Văn bản tiếng Việt rõ dấu"}),r.jsx("p",{className:"mt-1 font-mono text-xs text-sky-300",children:"JetBrains Mono — Trình soạn thảo IDE & Output Console"})]})]})})}function nb(){const{t:n,pick:e}=tn();return r.jsxs("div",{className:"mx-auto max-w-md px-4 py-24 text-center",children:[r.jsx("span",{className:"mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-500/15 text-sky-400",children:r.jsx(Vt,{className:"h-6 w-6"})}),r.jsx("h1",{className:"mt-5 text-2xl font-extrabold text-white",children:e({vi:"Khóa học đang tạm ẩn",en:"Courses are not available right now"})}),r.jsx("p",{className:"mt-2 text-sm leading-relaxed text-slate-400",children:e({vi:"Trong lúc chờ, bạn xem lý thuyết và luyện code miễn phí nhé.",en:"Meanwhile, the theory lessons and coding practice are free to use."})}),r.jsxs("a",{href:sn("theory"),className:"mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 px-6 py-3 text-sm font-bold text-white shadow-glow",children:[n("nav.theory")," ",r.jsx(ei,{className:"h-4 w-4"})]})]})}function Fc({role:n}){return n?r.jsxs("div",{className:"fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-1/2 z-[65] flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-amber-400/50 bg-amber-500 py-1.5 pl-4 pr-1.5 text-xs font-bold text-slate-950 shadow-2xl lg:bottom-5",children:[r.jsx(el,{className:"h-4 w-4 shrink-0"}),r.jsxs("span",{className:"truncate",children:["Đang xem như: ",Ka[n].vi]}),r.jsx("select",{value:n,onChange:e=>Yr(e.target.value),"aria-label":"Đổi vai trò",className:"rounded-full border-0 bg-slate-950/15 px-2 py-1 text-xs font-bold text-slate-950 focus:outline-none",children:Object.entries(Ka).map(([e,t])=>r.jsx("option",{value:e,children:t.short},e))}),r.jsx("a",{href:sn("admin"),title:"Về trang quản trị",className:"rounded-full p-1.5 hover:bg-slate-950/15",children:r.jsx(dd,{className:"h-4 w-4"})}),r.jsx("button",{onClick:()=>Yr(null),title:"Thoát chế độ xem","aria-label":"Thoát chế độ xem",className:"rounded-full p-1.5 hover:bg-slate-950/15",children:r.jsx(xe,{className:"h-4 w-4"})})]}):null}const ul="obcc_state_v2",eb="obcc_state_v1";function _o(n=new Date){const e=t=>String(t).padStart(2,"0");return`${n.getFullYear()}-${e(n.getMonth()+1)}-${e(n.getDate())}`}function va(n,e){const[t,i,a]=n.split("-").map(Number);return _o(new Date(t,i-1,a+e))}function tb(n=new Date){const e=new Date(n.getFullYear(),n.getMonth(),n.getDate());return e.setDate(e.getDate()-(e.getDay()+6)%7),_o(e)}function ib(n){const e=tb();return{weekXp:Object.entries(n.xpDays||{}).reduce((i,[a,o])=>a>=e?i+o:i,0),weekStart:e}}function qc(n){const e=_o();return n.lastActive===e||n.lastActive===va(e,-1)?n.streak:0}function ce(n={}){return{xp:Number.isFinite(n.xp)?Math.max(0,Math.round(n.xp)):0,streak:Number.isFinite(n.streak)?n.streak:0,lastActive:typeof n.lastActive=="string"?n.lastActive:"",activity:n.activity&&typeof n.activity=="object"?n.activity:{},xpDays:n.xpDays&&typeof n.xpDays=="object"?n.xpDays:{},hideRank:!!n.hideRank,solvedIds:Array.isArray(n.solvedIds)?n.solvedIds:[],readLessonIds:Array.isArray(n.readLessonIds)?n.readLessonIds:[],ownedCourseIds:Array.isArray(n.ownedCourseIds)?n.ownedCourseIds:[]}}function ab(n,e){const t=(s,c)=>Array.from(new Set([...s||[],...c||[]])),i={...n.activity};for(const[s,c]of Object.entries(e.activity||{}))i[s]=(i[s]||0)+c;const a={...n.xpDays||{}};for(const[s,c]of Object.entries(e.xpDays||{}))a[s]=(a[s]||0)+c;const o=(e.lastActive||"")>(n.lastActive||"")?e:n;return{xp:n.xp+e.xp,streak:Math.max(o.streak,0),lastActive:o.lastActive,activity:i,xpDays:a,hideRank:!!n.hideRank,solvedIds:t(n.solvedIds,e.solvedIds),readLessonIds:t(n.readLessonIds,e.readLessonIds),ownedCourseIds:t(n.ownedCourseIds,e.ownedCourseIds)}}function ob(){try{const n=localStorage.getItem(ul);if(n)return JSON.parse(n);const e=localStorage.getItem(eb);if(e){const t=JSON.parse(e);return{user:cn?null:t.user||null,guest:ce({...t,xp:0,streak:0})}}}catch{}return{}}function rb(n){try{localStorage.setItem(ul,JSON.stringify(n))}catch{}}function sb(){const n=k.useRef(ob()).current,[e,t]=k.useState(cn?null:n.user||null),[i,a]=k.useState(!cn),[o,s]=k.useState("idle"),[c,l]=k.useState(0),[h,y]=k.useState(()=>ce(cn?n.guest:n.user?n.account:n.guest)),[p,d]=k.useState(()=>cn?[]:n.orders||[]),v=k.useRef(ce(n.guest)),x=k.useRef(null),b=k.useRef(null);k.useEffect(()=>{if(!cn)return;let D=()=>{},N=!0;return tf(async E=>{if(N){if(!E){x.current=null,t(null),d([]),y(v.current),a(!0);return}t(E),s("loading");try{const R=await mf(E.uid)||{};if(R.locked){await Pc(),l(Date.now());return}let q=R.username||"";q?sf(q,E.uid,E.authEmail).catch(()=>{}):q=await xd(E),t({...E,username:q,name:R.displayName||E.name,bio:R.bio||""});const G=ce({...R,ownedCourseIds:R.ownedCourseIds||[]});uf(E.uid).then(d).catch(()=>{});const X=v.current,an=X.xp>0||X.solvedIds.length||X.readLessonIds.length,dn=an?ab(G,X):G;an&&(v.current=ce({})),x.current=E.uid,y(dn),an&&await Ec(E.uid,{...dn,email:E.email}),s("saved")}catch{x.current=E.uid,s("error")}a(!0)}}).then(E=>{D=E}),()=>{N=!1,D()}},[]),k.useEffect(()=>{i&&(e||(v.current=h),rb({user:cn?null:e,guest:v.current,account:!cn&&e?h:void 0,orders:cn?void 0:p}),!(!cn||!e||x.current!==e.uid)&&(clearTimeout(b.current),s("saving"),b.current=setTimeout(()=>{Ec(e.uid,{...h,email:e.email}).then(()=>{s("saved");const D={name:e.name||e.username||"Học viên",username:e.username||"",xp:h.xp,streak:qc(h),...ib(h)};return h.hideRank?vf(e.uid):yf(e.uid,D)}).catch(()=>s("error"))},800)))},[h,e,i,p]);const P=k.useCallback((D,N=E=>E)=>{y(E=>{const R=_o();let{streak:q,lastActive:G}=E;G!==R&&(q=G===va(R,-1)?q+1:1,G=R);const X={...E.activity,[R]:(E.activity[R]||0)+1},an={...E.xpDays,[R]:(E.xpDays[R]||0)+D},dn=va(R,-60);for(const j of Object.keys(an))j<dn&&delete an[j];const w=va(R,-370);for(const j of Object.keys(X))j<w&&delete X[j];return N({...E,xp:E.xp+D,streak:q,lastActive:G,activity:X,xpDays:an})})},[]),m=k.useCallback((D,N)=>h.solvedIds.includes(D)?!1:(P(N,E=>({...E,solvedIds:[...E.solvedIds,D]})),!0),[h.solvedIds,P]),u=k.useCallback(D=>h.readLessonIds.includes(D)?(y(N=>({...N,readLessonIds:N.readLessonIds.filter(E=>E!==D)})),!1):(P(10,N=>({...N,readLessonIds:[...N.readLessonIds,D]})),!0),[h.readLessonIds,P]),g=k.useCallback(async D=>{const N={...D,uid:e.uid,email:e.email||"",username:e.username||""};return cn&&await hf(N),d(E=>[{...N,status:"pending",createdAt:new Date().toISOString()},...E]),N},[e]),f=k.useCallback(async({displayName:D,bio:N,username:E=e.username,email:R=e.email})=>{let q=e.username;const G={};if(cn){E&&E!==e.username&&(q=await of(e.uid,e.username,E,e.authEmail));const X=D.trim()||q||e.name;await cf(e.uid,{displayName:X,bio:N.trim()}),R.trim()&&R.trim()!==e.email&&(await rf(R.trim()),G.emailSent=R.trim()),t(an=>({...an,name:X,bio:N.trim(),username:q}))}else q=E||e.username,t(X=>({...X,name:D.trim()||q,bio:N.trim(),username:q,email:R.trim()}));return G},[e]),_=k.useCallback(D=>{t({uid:"local",createdAt:new Date().toISOString(),photoURL:"",bio:"",...D}),y(N=>N)},[]),S=k.useCallback(async()=>{cn&&await bf(e==null?void 0:e.username);try{localStorage.removeItem(ul)}catch{}v.current=ce({}),y(ce({})),t(null)},[e]),T=k.useCallback(D=>y(N=>({...N,hideRank:!!D})),[]),L=k.useCallback(async()=>{cn?await Pc():(t(null),y(ce({})),v.current=ce({}))},[]);return{user:e,authReady:i,syncState:o,progress:h,streak:qc(h),markSolved:m,toggleLessonRead:u,orders:p,placeOrder:g,saveProfile:f,localLogin:_,logout:L,setHideRank:T,deleteAccount:S,lockedNotice:c,isCloud:cn}}const Gc=[{id:"home",key:"nav.home",icon:sd},{id:"courses",key:"nav.courses",icon:Vt},{id:"theory",key:"nav.theory",icon:Ga},{id:"practice",key:"nav.practiceShort",icon:qa}],lb={id:"roadmap",key:"nav.roadmap",icon:ud};function cb({activePage:n}){const{t:e,pick:t}=tn(),i=Ed(),o=ll()?Gc:Gc.map(d=>d.id==="courses"?lb:d),s=o.map(d=>d.id),[c,l]=k.useState(!1);k.useEffect(()=>l(!1),[n]);const h=i.map(d=>({title:d.children?t(d.label):null,items:(d.children||[d]).filter(v=>!v.hidden&&!s.includes(v.page))})).filter(d=>d.items.length),y=!s.includes(n)&&h.some(d=>d.items.some(v=>v.page===n)),p=d=>`relative flex h-full w-full flex-col items-center justify-center gap-1 text-[10.5px] font-semibold transition active:scale-95 ${d?"text-sky-300":"text-slate-400"}`;return r.jsxs(r.Fragment,{children:[c&&r.jsx("div",{className:"fixed inset-0 z-40 bg-black/50 lg:hidden",onClick:()=>l(!1),children:r.jsxs("div",{onClick:d=>d.stopPropagation(),className:"animate-sheet-up absolute inset-x-0 bottom-0 max-h-[80dvh] overflow-y-auto rounded-t-3xl border-t border-slate-800 bg-surface px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-3",children:[r.jsx("div",{className:"mx-auto mb-3 h-1 w-10 rounded-full bg-slate-700"}),r.jsxs("div",{className:"mb-2 flex items-center justify-between",children:[r.jsx("p",{className:"text-sm font-extrabold text-white",children:e("nav.more")}),r.jsx("button",{onClick:()=>l(!1),"aria-label":e("common.close"),className:"rounded-lg p-1.5 text-slate-400",children:r.jsx(xe,{className:"h-5 w-5"})})]}),h.map((d,v)=>r.jsxs("div",{className:"mt-3",children:[d.title&&r.jsx("p",{className:"mb-1.5 px-1 text-[11px] font-bold uppercase tracking-wider text-slate-500",children:d.title}),r.jsx("div",{className:"grid grid-cols-1 gap-1.5 sm:grid-cols-2",children:d.items.map(x=>{const b=di[x.icon]||(x.page==="home"?di.home:di.info),P=!!x.href&&/^https?:/.test(x.href);return r.jsxs("a",{href:il(x,sn),target:P?"_blank":void 0,rel:P?"noreferrer":void 0,className:`flex items-center gap-3 rounded-2xl p-3 transition ${x.page===n?"bg-sky-500/10":"bg-canvas active:bg-slate-800"}`,children:[r.jsx("span",{className:`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${Ua[x.tone]||Ua.sky}`,children:r.jsx(b,{className:"h-5 w-5"})}),r.jsxs("span",{className:"min-w-0 flex-1",children:[r.jsxs("span",{className:"flex items-center gap-1.5 text-sm font-bold text-white",children:[t(x.label)," ",P&&r.jsx(nl,{className:"h-3 w-3 text-slate-500"})]}),x.desc&&r.jsx("span",{className:"block truncate text-xs text-slate-400",children:t(x.desc)})]})]},x.id)})})]},v))]})}),r.jsx("nav",{"aria-label":e("nav.aria"),className:"fixed inset-x-0 bottom-0 z-50 border-t border-slate-800/90 bg-canvas/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl lg:hidden",children:r.jsxs("ul",{className:"grid h-16 grid-cols-5",children:[o.map(({id:d,key:v,icon:x})=>{const b=n===d&&!c;return r.jsx("li",{children:r.jsxs("a",{href:sn(d),"aria-current":b?"page":void 0,className:p(b),children:[b&&r.jsx("span",{className:"absolute top-0 h-0.5 w-8 rounded-full bg-sky-400"}),r.jsx("span",{className:`flex h-7 w-12 items-center justify-center rounded-full transition ${b?"bg-sky-500/15":""}`,children:r.jsx(x,{className:"h-[18px] w-[18px]"})}),e(v)]})},d)}),r.jsx("li",{children:r.jsxs("button",{onClick:()=>l(d=>!d),"aria-expanded":c,className:p(c||y),children:[(c||y)&&r.jsx("span",{className:"absolute top-0 h-0.5 w-8 rounded-full bg-sky-400"}),r.jsx("span",{className:`flex h-7 w-12 items-center justify-center rounded-full transition ${c||y?"bg-sky-500/15":""}`,children:r.jsx(Bp,{className:"h-[18px] w-[18px]"})}),e("nav.more")]})})]})})]})}const hb=k.lazy(()=>pn(()=>import("./PlaygroundPage-B-S20htX.js"),__vite__mapDeps([4,5,6,7])));function ub({activePage:n}){const{t:e}=tn(),[t,i]=k.useState(!1),[a,o]=k.useState(!1);return k.useEffect(()=>{t&&o(!0);const s=c=>c.key==="Escape"&&i(!1);return document.addEventListener("keydown",s),()=>document.removeEventListener("keydown",s)},[t]),k.useEffect(()=>i(!1),[n]),n==="playground"||n==="practice"?null:r.jsxs(r.Fragment,{children:[a&&r.jsxs("div",{role:"dialog","aria-label":e("nav.playground"),className:`fixed z-[55] flex flex-col overflow-hidden border border-slate-800 bg-surface shadow-2xl shadow-black/50 transition-all duration-300 ${t?"pointer-events-auto translate-y-0 opacity-100":"pointer-events-none translate-y-6 opacity-0"} inset-x-0 bottom-0 top-[12dvh] rounded-t-3xl lg:inset-auto lg:bottom-24 lg:right-6 lg:top-auto lg:h-[min(640px,calc(100dvh-8rem))] lg:w-[min(560px,calc(100vw-3rem))] lg:rounded-3xl`,children:[r.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 px-4 py-2.5",children:[r.jsxs("span",{className:"flex items-center gap-2 text-sm font-extrabold text-white",children:[r.jsx(Xr,{className:"h-4 w-4 text-cyan-400"})," ",e("nav.playground")]}),r.jsxs("div",{className:"flex items-center gap-1",children:[r.jsx("a",{href:sn("playground"),title:e("fab.full"),"aria-label":e("fab.full"),className:"rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white",children:r.jsx(Vp,{className:"h-4 w-4"})}),r.jsx("button",{onClick:()=>i(!1),"aria-label":e("common.close"),className:"rounded-lg p-2 text-slate-400 hover:bg-slate-800 hover:text-white",children:r.jsx(xe,{className:"h-4 w-4"})})]})]}),r.jsx("div",{className:"min-h-0 flex-1 pb-[env(safe-area-inset-bottom)]",children:r.jsx(k.Suspense,{fallback:r.jsx("div",{className:"flex h-full items-center justify-center text-slate-500",children:r.jsx(Ai,{className:"h-5 w-5 animate-spin"})}),children:r.jsx(hb,{embedded:!0})})})]}),r.jsxs("button",{onClick:()=>i(s=>!s),"aria-expanded":t,"aria-label":e("nav.playground"),title:e("nav.playground"),className:`group fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] right-4 z-[56] flex h-12 items-center gap-2 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 px-3.5 text-white shadow-lg shadow-cyan-500/30 ring-1 ring-white/10 transition hover:scale-105 lg:bottom-6 lg:right-6 lg:h-14 lg:px-4 ${t?"opacity-0 max-lg:pointer-events-none lg:opacity-100":""}`,children:[t?r.jsx(xe,{className:"h-5 w-5"}):r.jsx(Xr,{className:"h-5 w-5 lg:h-6 lg:w-6"}),r.jsx("span",{className:"hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-300 group-hover:max-w-[10rem] lg:inline",children:e("fab.label")})]})]})}const db=k.lazy(()=>pn(()=>import("./CoursesPage-Dw9O7lzZ.js"),__vite__mapDeps([8,9]))),gb=k.lazy(()=>pn(()=>import("./PracticePage-Y66brRcE.js"),__vite__mapDeps([10,6]))),mb=k.lazy(()=>pn(()=>import("./AccountPage-BX2ByUbF.js"),__vite__mapDeps([11,7,12,13,14]))),pb=k.lazy(()=>pn(()=>Promise.resolve().then(()=>jv),void 0)),fb=k.lazy(()=>pn(()=>import("./BlogPage-DbRyjngI.js").then(n=>n.B),__vite__mapDeps([15,16,9]))),yb=k.lazy(()=>pn(()=>import("./BlogPostPage-BmKtdd_8.js"),__vite__mapDeps([17,5,6,7,18,16,15,9,12,19]))),vb=k.lazy(()=>pn(()=>import("./TheoryPage-CtpqEW_n.js"),__vite__mapDeps([20,5,6,7]))),bb=k.lazy(()=>pn(()=>import("./TheoryLessonPage-RB7Wmioz.js"),__vite__mapDeps([21,5,6,7,18,22]))),xb=k.lazy(()=>pn(()=>import("./AdminPage-D3z6X3Dl.js"),__vite__mapDeps([23,6,24,9,16,5,7,19,14,22,13]))),kb=k.lazy(()=>pn(()=>import("./CourseLearnPage-CENEcKqb.js"),__vite__mapDeps([25,24,26,5,6,7,14]))),wb=k.lazy(()=>pn(()=>import("./RoadmapPage-lQirahfm.js"),__vite__mapDeps([27,26,9]))),_b=k.lazy(()=>pn(()=>import("./PlaygroundPage-B-S20htX.js"),__vite__mapDeps([4,5,6,7]))),Cb=k.lazy(()=>pn(()=>import("./LeaderboardPage-mz5Kncvi.js"),[])),Tb=k.lazy(()=>pn(()=>import("./AboutPage-DgWiJ0Hl.js"),[]));function Sb(){var fl,yl;const{t:n}=tn(),[e,t]=k.useState(()=>Bc()),i=e.page,a=i==="legal"&&e.params[0]||"gioi-thieu",o=i==="practice"&&wo.some(O=>O.id===e.params[0])?e.params[0]:null,s=zt(),c=ko(s.site),l=sb(),{user:h,progress:y,streak:p}=l,d=((h==null?void 0:h.authEmail)||"").toLowerCase()===xf,v=nf(),x=d&&!!v&&i!=="admin",b=x&&v==="guest"?null:h,{xp:P,solvedIds:m,readLessonIds:u}=y,g=x?v==="buyer"?gi().map(O=>O.id):[]:y.ownedCourseIds,[f,_]=k.useState([]),[S,T]=k.useState(null),[L,D]=k.useState(!1),[N,E]=k.useState(null),[R,q]=k.useState(!1),[G,X]=k.useState(null),[an,dn]=k.useState(!1),w=()=>T("login");k.useEffect(()=>{const O=()=>{t(Bc()),D(!1),T(null),E(null),window.scrollTo({top:0})};return window.addEventListener("hashchange",O),()=>window.removeEventListener("hashchange",O)},[]),k.useEffect(()=>{if(["blog","theory","legal"].includes(i)&&e.params.length)return;const O={home:"meta.home",courses:"nav.courses",theory:"nav.theory",practice:"nav.practice",blog:"nav.blog",account:"nav.account",admin:"nav.admin",roadmap:"nav.roadmap",playground:"nav.playground",leaderboard:"nav.leaderboard",about:"nav.about"}[i];document.title=i==="home"?n("meta.home"):`${n(O)} · Ông Bạn Chí Code`},[i,e.params.length,n]);const j=O=>{X(O),setTimeout(()=>X(null),3200)},B=O=>le("legal",O),K=O=>le(O),I=O=>le("practice",O),jn=O=>{T(null),j(n("toast.welcome",{name:O.name}))},_n=async()=>{await l.logout(),(i==="account"||i==="admin")&&le("home"),j(n("toast.logout"))},se=O=>{f.includes(O.id)||(_(Un=>[...Un,O.id]),j(n("toast.addedToCart")))},Pn=O=>{_(Un=>Un.filter(qd=>qd!==O))},Ge=()=>{D(!1),w(),j(n("toast.loginToBuy"))},dl=async O=>{const Un=await l.placeOrder(O);return _([]),Un},zd=(O,Un)=>{l.markSolved(O,Un)&&j(n("toast.solved",{xp:Un}))},Fd=O=>{l.toggleLessonRead(O)&&j(n("toast.lessonRead"))},gl=gi().filter(O=>f.includes(O.id)),Co=d&&!x,ml=k.useRef(void 0);k.useEffect(()=>{if(!l.authReady)return;const O=ml.current;if(ml.current=(h==null?void 0:h.uid)||null,!d||x)return;(O===null&&h||i==="account")&&le("admin")},[l.authReady,h,d,x,i]),k.useEffect(()=>{l.lockedNotice&&j(n("toast.locked"))},[l.lockedNotice]);const To=r.jsx("div",{className:"min-h-[60vh]","aria-busy":"true"}),So=r.jsx($v,{mode:S,onModeChange:T,onLocalLogin:l.localLogin,isCloud:l.isCloud,onClose:()=>T(null),onSuccess:jn,onOpenLegal:B}),pl=i==="learn"&&!c&&!Co&&!g.includes(e.params[0]);return i==="learn"&&!pl?r.jsxs("div",{className:"min-h-[100dvh] bg-canvas text-slate-100",children:[r.jsx(k.Suspense,{fallback:To,children:r.jsx(kb,{courseId:e.params[0],lectureId:e.params[1],user:b,profileName:(b==null?void 0:b.name)||(b==null?void 0:b.username)||"Học viên",ownedCourseIds:g,isAdmin:Co,inCart:f.includes(e.params[0]),onBuy:()=>{const O=gi().find(Un=>Un.id===e.params[0]);O&&se(O),D(!0)},onOpenCart:()=>D(!0),onOpenAuth:w})}),x&&r.jsx(Fc,{role:v}),So,r.jsx(zc,{isOpen:L,onClose:()=>D(!1),cartCourses:gl,onRemoveItem:Pn,user:b,onRequireLogin:Ge,onPlaceOrder:dl,onOpenLegal:B}),G&&r.jsx("div",{className:"fixed bottom-5 left-4 right-4 z-[60] rounded-2xl border border-sky-500/40 bg-surface px-5 py-3 text-center text-xs font-bold text-sky-200 shadow-2xl md:left-auto md:right-5 md:text-left",children:G})]}):i==="admin"?r.jsxs("div",{className:"min-h-[100dvh] bg-canvas text-slate-100",children:[r.jsx(k.Suspense,{fallback:To,children:r.jsx(xb,{tab:e.params[0]||"",user:h,authReady:l.authReady,onOpenAuth:w,onLogout:_n})}),So]}):r.jsxs("div",{className:"flex min-h-screen flex-col bg-canvas pb-[calc(4rem+env(safe-area-inset-bottom))] text-slate-100 lg:pb-0",children:[r.jsx(Cv,{activePage:i,user:b,authReady:l.authReady,syncState:l.syncState,onOpenAuth:w,onLogout:_n,isAdmin:Co,canPreview:d,viewAs:x?v:null,onOpenFeedback:()=>dn(!0),cartCount:f.length,onOpenCart:()=>D(!0),xp:P,streak:p,showCart:c,showMyCourses:c||g.length>0||(l.orders||[]).length>0}),r.jsx("main",{className:"flex-1",children:r.jsxs(k.Suspense,{fallback:To,children:[i==="home"&&r.jsx(Gv,{layout:(yl=(fl=s.site)==null?void 0:fl.home)==null?void 0:yl.sections,user:b,onOpenAuth:w,onNavigate:K,onStartLanguage:I,onSelectCourse:O=>E(O)}),(pl||i==="courses"&&!c)&&r.jsx(nb,{}),i==="courses"&&c&&r.jsx(db,{ownedCourseIds:g,cartIds:f,onAddToCart:se,onSelectCourse:O=>E(O),onStartLanguage:I}),i==="theory"&&(e.params[0]?r.jsx(bb,{trackId:e.params[0],lessonSlug:e.params[1],readLessonIds:u,onToggleRead:Fd,onStartLanguage:I}):r.jsx(vb,{readLessonIds:u})),i==="practice"&&r.jsx(gb,{selectedLanguageId:o,onSelectLanguage:O=>O?le("practice",O):le("practice"),solvedIds:m,onMarkSolved:zd}),i==="blog"&&(e.params[0]?r.jsx(yb,{slug:e.params[0]}):r.jsx(fb,{})),i==="legal"&&r.jsx(pb,{docId:a,onOpenDoc:B}),i==="roadmap"&&r.jsx(wb,{params:e.params,user:b,progress:l.progress}),i==="playground"&&r.jsx(_b,{params:e.params}),i==="leaderboard"&&r.jsx(Cb,{user:b,progress:l.progress,streak:l.streak,onOpenAuth:w,onSetHideRank:l.setHideRank}),i==="about"&&r.jsx(Tb,{user:b,params:e.params}),i==="account"&&r.jsx(mb,{tab:e.params[0]||"",user:b,authReady:l.authReady,progress:y,syncState:l.syncState,orders:l.orders,onSaveProfile:l.saveProfile,onDeleteAccount:async()=>{await l.deleteAccount(),le("home"),j(n("acc.deleted"))},xp:P,streak:p,solvedIds:m,ownedCourseIds:g,readLessonIds:u,onOpenAuth:w,onStartLanguage:I,onLogout:_n})]})}),r.jsx(Bv,{hideFollow:i==="about",onNavigate:K,onOpenLegal:B,onOpenDesignSystem:()=>q(!0)}),r.jsx(cb,{activePage:i}),So,r.jsx(Jv,{course:N,isOwned:N?g.includes(N.id):!1,inCart:N?f.includes(N.id):!1,onClose:()=>E(null),onAddToCart:se,onLearn:O=>{E(null),le("learn",O)}}),r.jsx(zc,{isOpen:L,onClose:()=>D(!1),cartCourses:gl,onRemoveItem:Pn,user:b,onRequireLogin:Ge,onPlaceOrder:dl,onOpenLegal:B}),r.jsx(ub,{activePage:i}),x&&r.jsx(Fc,{role:v}),r.jsx(bv,{open:an,onClose:()=>dn(!1),user:b}),r.jsx(Zv,{isOpen:R,onClose:()=>q(!1)}),G&&r.jsx("div",{className:"fixed bottom-[calc(5rem+env(safe-area-inset-bottom))] left-4 right-4 z-[60] rounded-2xl text-center lg:bottom-24 lg:left-auto lg:right-6 lg:text-left border border-sky-500/40 bg-surface px-5 py-3 text-xs font-bold text-sky-200 shadow-2xl shadow-sky-950/80",children:G})]})}tr.createRoot(document.getElementById("root")).render(r.jsx(Za.StrictMode,{children:r.jsx(av,{children:r.jsx(uv,{children:r.jsx(Sb,{})})})}));export{Ys as $,ad as A,Vt as B,Ub as C,Cp as D,el as E,Ap as F,ll as G,ix as H,ei as I,Xa as J,tv as K,wo as L,pf as M,Ga as N,ld as O,Qr as P,Ep as Q,Op as R,yo as S,qv as T,nb as U,Xp as V,Xb as W,Of as X,Rv as Y,Zp as Z,Wa as _,Ov as a,Lp as a$,Mv as a0,cd as a1,Q0 as a2,ev as a3,Jb as a4,Yb as a5,xe as a6,Zb as a7,le as a8,Zs as a9,Uv as aA,od as aB,Rb as aC,Vb as aD,Hb as aE,xf as aF,zb as aG,Fb as aH,qb as aI,$b as aJ,Wp as aK,rd as aL,Tp as aM,Gb as aN,Wb as aO,Kb as aP,ef as aQ,Nb as aR,di as aS,Ua as aT,cn as aU,Rp as aV,jb as aW,sd as aX,hd as aY,fd as aZ,pv as a_,zt as aa,Wv as ab,Mp as ac,er as ad,uv as ae,Gv as af,Mb as ag,Mc as ah,_f as ai,ko as aj,Eb as ak,Lb as al,Ab as am,Qa as an,Bf as ao,Df as ap,et as aq,nl as ar,Db as as,Bb as at,Y0 as au,J0 as av,pi as aw,Ib as ax,Ob as ay,Hv as az,fo as b,Xr as b0,Za as b1,H as b2,Qb as b3,Pb as b4,tb as b5,ib as b6,z as b7,Hp as b8,Dv as b9,ff as ba,tl as c,st as d,md as e,ex as f,gi as g,sn as h,tx as i,r as j,nx as k,hl as l,qa as m,Np as n,Ai as o,pd as p,Di as q,k as r,Ip as s,Qp as t,tn as u,jp as v,A as w,_o as x,Bp as y,Sp as z};
