(()=>{var Hw=Object.create;var px=Object.defineProperty;var Gw=Object.getOwnPropertyDescriptor;var Vw=Object.getOwnPropertyNames;var kw=Object.getPrototypeOf,Xw=Object.prototype.hasOwnProperty;var Br=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var Ww=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Vw(t))!Xw.call(e,s)&&s!==n&&px(e,s,{get:()=>t[s],enumerable:!(i=Gw(t,s))||i.enumerable});return e};var mx=(e,t,n)=>(n=e!=null?Hw(kw(e)):{},Ww(t||!e||!e.__esModule?px(n,"default",{value:e,enumerable:!0}):n,e));var Rx=Br(zt=>{"use strict";var km=Symbol.for("react.transitional.element"),qw=Symbol.for("react.portal"),Yw=Symbol.for("react.fragment"),Zw=Symbol.for("react.strict_mode"),Jw=Symbol.for("react.profiler"),Kw=Symbol.for("react.consumer"),Qw=Symbol.for("react.context"),jw=Symbol.for("react.forward_ref"),$w=Symbol.for("react.suspense"),tR=Symbol.for("react.memo"),xx=Symbol.for("react.lazy"),eR=Symbol.for("react.activity"),nR=Symbol.for("react.view_transition"),gx=Symbol.iterator;function iR(e){return e===null||typeof e!="object"?null:(e=gx&&e[gx]||e["@@iterator"],typeof e=="function"?e:null)}var Sx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Mx=Object.assign,bx={};function Po(e,t,n){this.props=e,this.context=t,this.refs=bx,this.updater=n||Sx}Po.prototype.isReactComponent={};Po.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Po.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Tx(){}Tx.prototype=Po.prototype;function Xm(e,t,n){this.props=e,this.context=t,this.refs=bx,this.updater=n||Sx}var Wm=Xm.prototype=new Tx;Wm.constructor=Xm;Mx(Wm,Po.prototype);Wm.isPureReactComponent=!0;var _x=Array.isArray;function Vm(){}var Se={H:null,A:null,T:null,S:null},Ex=Object.prototype.hasOwnProperty;function qm(e,t,n){var i=n.ref;return{$$typeof:km,type:e,key:t,ref:i!==void 0?i:null,props:n}}function sR(e,t){return qm(e.type,t,e.props)}function Ym(e){return typeof e=="object"&&e!==null&&e.$$typeof===km}function rR(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var vx=/\/+/g;function Gm(e,t){return typeof e=="object"&&e!==null&&e.key!=null?rR(""+e.key):t.toString(36)}function aR(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Vm,Vm):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Io(e,t,n,i,s){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(r){case"bigint":case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case km:case qw:a=!0;break;case xx:return a=e._init,Io(a(e._payload),t,n,i,s)}}if(a)return s=s(e),a=i===""?"."+Gm(e,0):i,_x(s)?(n="",a!=null&&(n=a.replace(vx,"$&/")+"/"),Io(s,t,n,"",function(u){return u})):s!=null&&(Ym(s)&&(s=sR(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(vx,"$&/")+"/")+a)),t.push(s)),1;a=0;var o=i===""?".":i+":";if(_x(e))for(var l=0;l<e.length;l++)i=e[l],r=o+Gm(i,l),a+=Io(i,t,n,r,s);else if(l=iR(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,r=o+Gm(i,l++),a+=Io(i,t,n,r,s);else if(r==="object"){if(typeof e.then=="function")return Io(aR(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return a}function Ih(e,t,n){if(e==null)return e;var i=[],s=0;return Io(e,i,"","",function(r){return t.call(n,r,s++)}),i}function oR(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var yx=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Ax(e){var t=Se.T,n={};n.types=t!==null?t.types:null,Se.T=n;try{var i=e(),s=Se.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(Vm,yx)}catch(r){yx(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),Se.T=t}}function wx(e){var t=Se.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Ax(wx.bind(null,e))}var lR={map:Ih,forEach:function(e,t,n){Ih(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Ih(e,function(){t++}),t},toArray:function(e){return Ih(e,function(t){return t})||[]},only:function(e){if(!Ym(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};zt.Activity=eR;zt.Children=lR;zt.Component=Po;zt.Fragment=Yw;zt.Profiler=Jw;zt.PureComponent=Xm;zt.StrictMode=Zw;zt.Suspense=$w;zt.ViewTransition=nR;zt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Se;zt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Se.H.useMemoCache(e)}};zt.addTransitionType=wx;zt.cache=function(e){return function(){return e.apply(null,arguments)}};zt.cacheSignal=function(){return null};zt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=Mx({},e.props),s=e.key;if(t!=null)for(r in t.key!==void 0&&(s=""+t.key),t)!Ex.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var a=Array(r),o=0;o<r;o++)a[o]=arguments[o+2];i.children=a}return qm(e.type,s,i)};zt.createContext=function(e){return e={$$typeof:Qw,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Kw,_context:e},e};zt.createElement=function(e,t,n){var i,s={},r=null;if(t!=null)for(i in t.key!==void 0&&(r=""+t.key),t)Ex.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var o=Array(a),l=0;l<a;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in a=e.defaultProps,a)s[i]===void 0&&(s[i]=a[i]);return qm(e,r,s)};zt.createRef=function(){return{current:null}};zt.forwardRef=function(e){return{$$typeof:jw,render:e}};zt.isValidElement=Ym;zt.lazy=function(e){return{$$typeof:xx,_payload:{_status:-1,_result:e},_init:oR}};zt.memo=function(e,t){return{$$typeof:tR,type:e,compare:t===void 0?null:t}};zt.startTransition=Ax;zt.unstable_useCacheRefresh=function(){return Se.H.useCacheRefresh()};zt.use=function(e){return Se.H.use(e)};zt.useActionState=function(e,t,n){return Se.H.useActionState(e,t,n)};zt.useCallback=function(e,t){return Se.H.useCallback(e,t)};zt.useContext=function(e){return Se.H.useContext(e)};zt.useDebugValue=function(){};zt.useDeferredValue=function(e,t){return Se.H.useDeferredValue(e,t)};zt.useEffect=function(e,t){return Se.H.useEffect(e,t)};zt.useEffectEvent=function(e){return Se.H.useEffectEvent(e)};zt.useId=function(){return Se.H.useId()};zt.useImperativeHandle=function(e,t,n){return Se.H.useImperativeHandle(e,t,n)};zt.useInsertionEffect=function(e,t){return Se.H.useInsertionEffect(e,t)};zt.useLayoutEffect=function(e,t){return Se.H.useLayoutEffect(e,t)};zt.useMemo=function(e,t){return Se.H.useMemo(e,t)};zt.useOptimistic=function(e,t){return Se.H.useOptimistic(e,t)};zt.useReducer=function(e,t,n){return Se.H.useReducer(e,t,n)};zt.useRef=function(e){return Se.H.useRef(e)};zt.useState=function(e){return Se.H.useState(e)};zt.useSyncExternalStore=function(e,t,n){return Se.H.useSyncExternalStore(e,t,n)};zt.useTransition=function(){return Se.H.useTransition()};zt.version="19.3.1"});var Ph=Br((YP,Cx)=>{"use strict";Cx.exports=Rx()});var Fx=Br(Le=>{"use strict";function Qm(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<Bh(s,t))e[i]=t,e[n]=s,n=i;else break t}}function bs(e){return e.length===0?null:e[0]}function Fh(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,r=s>>>1;i<r;){var a=2*(i+1)-1,o=e[a],l=a+1,u=e[l];if(0>Bh(o,n))l<s&&0>Bh(u,o)?(e[i]=u,e[l]=n,i=l):(e[i]=o,e[a]=n,i=a);else if(l<s&&0>Bh(u,n))e[i]=u,e[l]=n,i=l;else break t}}return t}function Bh(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Le.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Dx=performance,Le.unstable_now=function(){return Dx.now()}):(Zm=Date,Nx=Zm.now(),Le.unstable_now=function(){return Zm.now()-Nx});var Dx,Zm,Nx,ir=[],zr=[],uR=1,Fi=null,Nn=3,jm=!1,Tu=!1,Eu=!1,$m=!1,Ux=typeof setTimeout=="function"?setTimeout:null,Ix=typeof clearTimeout=="function"?clearTimeout:null,Lx=typeof setImmediate<"u"?setImmediate:null;function zh(e){for(var t=bs(zr);t!==null;){if(t.callback===null)Fh(zr);else if(t.startTime<=e)Fh(zr),t.sortIndex=t.expirationTime,Qm(ir,t);else break;t=bs(zr)}}function tg(e){if(Eu=!1,zh(e),!Tu)if(bs(ir)!==null)Tu=!0,zo||(zo=!0,Bo());else{var t=bs(zr);t!==null&&eg(tg,t.startTime-e)}}var zo=!1,Au=-1,Px=5,Bx=-1;function zx(){return $m?!0:!(Le.unstable_now()-Bx<Px)}function Jm(){if($m=!1,zo){var e=Le.unstable_now();Bx=e;var t=!0;try{t:{Tu=!1,Eu&&(Eu=!1,Ix(Au),Au=-1),jm=!0;var n=Nn;try{e:{for(zh(e),Fi=bs(ir);Fi!==null&&!(Fi.expirationTime>e&&zx());){var i=Fi.callback;if(typeof i=="function"){Fi.callback=null,Nn=Fi.priorityLevel;var s=i(Fi.expirationTime<=e);if(e=Le.unstable_now(),typeof s=="function"){Fi.callback=s,zh(e),t=!0;break e}Fi===bs(ir)&&Fh(ir),zh(e)}else Fh(ir);Fi=bs(ir)}if(Fi!==null)t=!0;else{var r=bs(zr);r!==null&&eg(tg,r.startTime-e),t=!1}}break t}finally{Fi=null,Nn=n,jm=!1}t=void 0}}finally{t?Bo():zo=!1}}}var Bo;typeof Lx=="function"?Bo=function(){Lx(Jm)}:typeof MessageChannel<"u"?(Km=new MessageChannel,Ox=Km.port2,Km.port1.onmessage=Jm,Bo=function(){Ox.postMessage(null)}):Bo=function(){Ux(Jm,0)};var Km,Ox;function eg(e,t){Au=Ux(function(){e(Le.unstable_now())},t)}Le.unstable_IdlePriority=5;Le.unstable_ImmediatePriority=1;Le.unstable_LowPriority=4;Le.unstable_NormalPriority=3;Le.unstable_Profiling=null;Le.unstable_UserBlockingPriority=2;Le.unstable_cancelCallback=function(e){e.callback=null};Le.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Px=0<e?Math.floor(1e3/e):5};Le.unstable_getCurrentPriorityLevel=function(){return Nn};Le.unstable_next=function(e){switch(Nn){case 1:case 2:case 3:var t=3;break;default:t=Nn}var n=Nn;Nn=t;try{return e()}finally{Nn=n}};Le.unstable_requestPaint=function(){$m=!0};Le.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Nn;Nn=e;try{return t()}finally{Nn=n}};Le.unstable_scheduleCallback=function(e,t,n){var i=Le.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:uR++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,Qm(zr,e),bs(ir)===null&&e===bs(zr)&&(Eu?(Ix(Au),Au=-1):Eu=!0,eg(tg,n-i))):(e.sortIndex=s,Qm(ir,e),Tu||jm||(Tu=!0,zo||(zo=!0,Bo()))),e};Le.unstable_shouldYield=zx;Le.unstable_wrapCallback=function(e){var t=Nn;return function(){var n=Nn;Nn=t;try{return e.apply(this,arguments)}finally{Nn=n}}}});var Gx=Br((JP,Hx)=>{"use strict";Hx.exports=Fx()});var Xx=Br(Ln=>{"use strict";var cR=Ph();function kx(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Fr(){}var Xn={d:{f:Fr,r:function(){throw Error(kx(522))},D:Fr,C:Fr,L:Fr,m:Fr,X:Fr,S:Fr,M:Fr},p:0,findDOMNode:null},hR=Symbol.for("react.portal"),fR=Symbol.for("react.recoverable"),Vx=Symbol.for("react.optimistic_key");function dR(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:hR,key:i==null?null:i===Vx?Vx:""+i,children:e,containerInfo:t,implementation:n}}var wu=cR.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Hh(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Ln.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Xn;Ln.browser=function(e){return{$$typeof:fR,_reason:e}};Ln.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(kx(299));return dR(e,t,null,n)};Ln.flushSync=function(e){var t=wu.T,n=Xn.p;try{if(wu.T=null,Xn.p=2,e)return e()}finally{wu.T=t,Xn.p=n,Xn.d.f()}};Ln.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Xn.d.C(e,t))};Ln.prefetchDNS=function(e){typeof e=="string"&&Xn.d.D(e)};Ln.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Hh(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Xn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:r}):n==="script"&&Xn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Ln.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Hh(t.as,t.crossOrigin);Xn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Xn.d.M(e)};Ln.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Hh(n,t.crossOrigin);Xn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Ln.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Hh(t.as,t.crossOrigin);Xn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Xn.d.m(e)};Ln.requestFormReset=function(e){Xn.d.r(e)};Ln.unstable_batchedUpdates=function(e,t){return e(t)};Ln.useFormState=function(e,t,n){return wu.H.useFormState(e,t,n)};Ln.useFormStatus=function(){return wu.H.useHostTransitionStatus()};Ln.version="19.3.1"});var Yx=Br((QP,qx)=>{"use strict";function Wx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Wx)}catch(e){console.error(e)}}Wx(),qx.exports=Xx()});var OT=Br(Md=>{"use strict";var ln=Gx(),LM=Ph(),pR=Yx();function j(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function OM(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function pc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function UM(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function IM(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Zx(e){if(pc(e)!==e)throw Error(j(188))}function mR(e){var t=e.alternate;if(!t){if(t=pc(e),t===null)throw Error(j(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var r=s.alternate;if(r===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===r.child){for(r=s.child;r;){if(r===n)return Zx(s),e;if(r===i)return Zx(s),t;r=r.sibling}throw Error(j(188))}if(n.return!==i.return)n=s,i=r;else{for(var a=!1,o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a){for(o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a)throw Error(j(189))}}if(n.alternate!==i)throw Error(j(190))}if(n.tag!==3)throw Error(j(188));return n.stateNode.current===n?e:t}function PM(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=PM(e),t!==null)return t;e=e.sibling}return null}function si(e,t,n,i,s,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&si(e.child,t,n,i,s,r))return!0;e=e.sibling}return!1}function lo(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Jx(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function BM(e){var t=[null,null],n=lo(e);return n===null||zM(t,e,n.child,{foundSelf:!1}),t}function zM(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&zM(e,t,n.child,i))return!0;n=n.sibling}return!1}function on(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(j(559))}}var Wo=null,Og=null;function gR(e,t,n){return e===n?!0:e===t?(Wo=e,!0):!1}function _R(e,t,n){return e===n?(Og=e,!1):e===t?(Og!==null&&(Wo=e),!0):!1}function Kx(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Ug(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var r=t;r;r=n(r))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var ve=Object.assign,vR=Symbol.for("react.element"),Gh=Symbol.for("react.transitional.element"),Uu=Symbol.for("react.portal"),qo=Symbol.for("react.fragment"),FM=Symbol.for("react.strict_mode"),Ig=Symbol.for("react.profiler"),HM=Symbol.for("react.consumer"),Cs=Symbol.for("react.context"),X0=Symbol.for("react.forward_ref"),Pg=Symbol.for("react.suspense"),Bg=Symbol.for("react.suspense_list"),W0=Symbol.for("react.memo"),kr=Symbol.for("react.lazy"),zg=Symbol.for("react.activity"),yR=Symbol.for("react.legacy_hidden"),xR=Symbol.for("react.memo_cache_sentinel"),Fg=Symbol.for("react.view_transition"),SR=Symbol.for("react.recoverable"),Qx=Symbol.iterator;function Ru(e){return e===null||typeof e!="object"?null:(e=Qx&&e[Qx]||e["@@iterator"],typeof e=="function"?e:null)}var MR=Symbol.for("react.client.reference");function Hg(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===MR?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case qo:return"Fragment";case Ig:return"Profiler";case FM:return"StrictMode";case Pg:return"Suspense";case Bg:return"SuspenseList";case zg:return"Activity";case Fg:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Uu:return"Portal";case Cs:return e.displayName||"Context";case HM:return(e._context.displayName||"Context")+".Consumer";case X0:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case W0:return t=e.displayName||null,t!==null?t:Hg(e.type)||"Memo";case kr:t=e._payload,e=e._init;try{return Hg(e(t))}catch{}}return null}var Iu=Array.isArray,Ot=LM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ae=pR.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ja={pending:!1,data:null,method:null,action:null},Gg=[],Yo=-1;function Ps(e){return{current:e}}function Mn(e){0>Yo||(e.current=Gg[Yo],Gg[Yo]=null,Yo--)}function Te(e,t){Yo++,Gg[Yo]=e.current,e.current=t}var Os=Ps(null),ju=Ps(null),jr=Ps(null),Rf=Ps(null);function Cf(e,t){switch(Te(jr,t),Te(ju,e),Te(Os,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?hM(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=hM(t),e=lT(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Mn(Os),Te(Os,e)}function dl(){Mn(Os),Mn(ju),Mn(jr)}function Vg(e){var t=e.memoizedState;t!==null&&(bl._currentValue=t.memoizedState,Te(Rf,e)),t=Os.current;var n=lT(t,e.type);t!==n&&(Te(ju,e),Te(Os,n))}function Df(e){ju.current===e&&(Mn(Os),Mn(ju)),Rf.current===e&&(Mn(Rf),bl._currentValue=Ja)}var ng,jx;function Gr(e){if(ng===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);ng=t&&t[1]||"",jx=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ng+e+jx}var ig=!1;function sg(e,t){if(!e||ig)return"";ig=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var d=function(){throw Error()};if(Object.defineProperty(d.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(d,[])}catch(v){var h=v}Reflect.construct(e,[],d)}else{try{d.call()}catch(v){h=v}d=!1;try{var p=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),d=!0,new e}finally{d&&(p!==void 0?Object.defineProperty(e.prototype,"props",p):delete e.prototype.props)}}}else{try{throw Error()}catch(v){h=v}(d=e())&&typeof d.catch=="function"&&d.catch(function(){})}}catch(v){if(v&&h&&typeof v.stack=="string")return[v.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=i.DetermineComponentFrameRoot(),a=r[0],o=r[1];if(a&&o){var l=a.split(`
`),u=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<u.length&&!u[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===u.length)for(i=l.length-1,s=u.length-1;1<=i&&0<=s&&l[i]!==u[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==u[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==u[s]){var c=`
`+l[i].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=i&&0<=s);break}}}finally{ig=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Gr(n):""}function bR(e,t){switch(e.tag){case 26:case 27:case 5:return Gr(e.type);case 16:return Gr("Lazy");case 13:return e.child!==t&&t!==null?Gr("Suspense Fallback"):Gr("Suspense");case 19:return Gr("SuspenseList");case 0:case 15:return sg(e.type,!1);case 11:return sg(e.type.render,!1);case 1:return sg(e.type,!0);case 31:return Gr("Activity");case 30:return Gr("ViewTransition");default:return""}}function $x(e){try{var t="",n=null;do t+=bR(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var kg=Object.prototype.hasOwnProperty,q0=ln.unstable_scheduleCallback,rg=ln.unstable_cancelCallback,TR=ln.unstable_shouldYield,ER=ln.unstable_requestPaint,vi=ln.unstable_now,AR=ln.unstable_getCurrentPriorityLevel,GM=ln.unstable_ImmediatePriority,VM=ln.unstable_UserBlockingPriority,Nf=ln.unstable_NormalPriority,wR=ln.unstable_LowPriority,kM=ln.unstable_IdlePriority,RR=ln.log,CR=ln.unstable_setDisableYieldValue,mc=null,yi=null;function qr(e){if(typeof RR=="function"&&CR(e),yi&&typeof yi.setStrictMode=="function")try{yi.setStrictMode(mc,e)}catch{}}var xi=Math.clz32?Math.clz32:LR,DR=Math.log,NR=Math.LN2;function LR(e){return e>>>=0,e===0?32:31-(DR(e)/NR|0)|0}var Vh=256,kh=262144,Xh=4194304;function Xa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function id(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,r=e.suspendedLanes,a=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~r,i!==0?s=Xa(i):(a&=o,a!==0?s=Xa(a):n||(n=o&~e,n!==0&&(s=Xa(n))))):(o=i&~r,o!==0?s=Xa(o):a!==0?s=Xa(a):n||(n=i&~e,n!==0&&(s=Xa(n)))),s===0?0:t!==0&&t!==s&&(t&r)===0&&(r=s&-s,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:s}function gc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function XM(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-xi(n),s=1<<i;t|=e[i],n&=~s}return t}function OR(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function WM(){var e=Xh;return Xh<<=1,(Xh&62914560)===0&&(Xh=4194304),e}function ag(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function _c(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function UR(e,t,n,i,s,r){var a=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,u=e.hiddenUpdates;for(n=a&~n;0<n;){var c=31-xi(n),d=1<<c;o[c]=0,l[c]=-1;var h=u[c];if(h!==null)for(u[c]=null,c=0;c<h.length;c++){var p=h[c];p!==null&&(p.lane&=-536870913)}n&=~d}i!==0&&qM(e,i,0),r!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=r&~(a&~t))}function qM(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-xi(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function YM(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-xi(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function ZM(e,t){var n=t&-t;return n=(n&42)!==0?1:Y0(n),(n&(e.suspendedLanes|t))!==0?0:n}function Y0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Z0(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function JM(){var e=ae.p;return e!==0?e:(e=window.event,e===void 0?32:DT(e.type))}function tS(e,t){var n=ae.p;try{return ae.p=e,t()}finally{ae.p=n}}var gr=Math.random().toString(36).slice(2),xn="__reactFiber$"+gr,ri="__reactProps$"+gr,Al="__reactContainer$"+gr,eS="__reactEvents$"+gr,IR="__reactListeners$"+gr,PR="__reactHandles$"+gr,nS="__reactResources$"+gr,vc="__reactMarker$"+gr,Lf="__reactLoad$"+gr;function sd(e){delete e[xn],delete e[ri],delete e[IR],delete e[PR]}function Ya(e){var t;if(t=e[xn])return t;for(var n=e.parentNode;n;){if(t=n[Al]||n[xn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=yM(e);e!==null;){if(n=e[xn])return n;e=yM(e)}return t}e=n,n=e.parentNode}return null}function wl(e){if(e=e[xn]||e[Al]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Pu(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(j(33))}function il(e){var t=e[nS];return t||(t=e[nS]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function mn(e){e[vc]=!0}function KM(e){e[Lf]=void 0}var QM=new Set,jM={};function uo(e,t){pl(e,t),pl(e+"Capture",t)}function pl(e,t){for(jM[e]=t,e=0;e<t.length;e++)QM.add(t[e])}var BR=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),iS={},sS={};function zR(e){return kg.call(sS,e)?!0:kg.call(iS,e)?!1:BR.test(e)?sS[e]=!0:(iS[e]=!0,!1)}var ie=!1;function rS(){var e=ie;return ie=!1,e}function uf(e,t,n){if(zR(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Wh(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function sr(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function pi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function $M(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function FR(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,r=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(a){n=""+a,r.call(this,a)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(a){n=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Xg(e){if(!e._valueTracker){var t=$M(e)?"checked":"value";e._valueTracker=FR(e,t,""+e[t])}}function t1(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=$M(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var HR=/[\n"\\]/g;function Xi(e){return e.replace(HR,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Wg(e,t,n,i,s,r,a,o){e.name="",a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"?e.type=a:e.removeAttribute("type"),t!=null?a==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+pi(t)):e.value!==""+pi(t)&&(e.value=""+pi(t)):a!=="submit"&&a!=="reset"||e.removeAttribute("value"),t!=null?a==="number"&&e.value==t?og(e,pi(e.value)):og(e,pi(t)):n!=null?og(e,pi(n)):i!=null&&e.removeAttribute("value"),s==null&&r!=null&&(e.defaultChecked=!!r),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+pi(o):e.removeAttribute("name")}function e1(e,t,n,i,s,r,a,o){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Xg(e);return}n=n!=null?""+pi(n):"",t=t!=null?""+pi(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.name=a),Xg(e)}function og(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function sl(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+pi(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function n1(e,t,n){if(t!=null&&(t=""+pi(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+pi(n):""}function i1(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(j(92));if(Iu(i)){if(1<i.length)throw Error(j(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=pi(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Xg(e)}function ml(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var GR=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function aS(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||GR.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function s1(e,t,n){if(t!=null&&typeof t!="object")throw Error(j(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",ie=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(aS(e,s,i),ie=!0)}else for(var r in t)t.hasOwnProperty(r)&&aS(e,r,t[r])}function J0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var VR=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),kR=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function cf(e){return kR.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ds(){}var qg=null;function K0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Zo=null,rl=null;function oS(e){var t=wl(e);if(t&&(e=t.stateNode)){var n=e[ri]||null;t:switch(e=t.stateNode,t.type){case"input":if(Wg(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Xi(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[ri]||null;if(!s)throw Error(j(90));Wg(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&t1(i)}break t;case"textarea":n1(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&sl(e,!!n.multiple,t,!1)}}}var lg=!1;function r1(e,t,n){if(lg)return e(t,n);lg=!0;try{var i=e(t);return i}finally{if(lg=!1,(Zo!==null||rl!==null)&&(vd(),Zo&&(t=Zo,e=rl,rl=Zo=null,oS(t),e)))for(t=0;t<e.length;t++)oS(e[t])}}function $u(e,t){var n=e.stateNode;if(n===null)return null;var i=n[ri]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(j(231,t,typeof n));return n}var cr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yg=!1;if(cr)try{Fo={},Object.defineProperty(Fo,"passive",{get:function(){Yg=!0}}),window.addEventListener("test",Fo,Fo),window.removeEventListener("test",Fo,Fo)}catch{Yg=!1}var Fo,Yr=null,Q0=null,hf=null;function a1(){if(hf)return hf;var e,t=Q0,n=t.length,i,s="value"in Yr?Yr.value:Yr.textContent,r=s.length;for(e=0;e<n&&t[e]===s[e];e++);var a=n-e;for(i=1;i<=a&&t[n-i]===s[r-i];i++);return hf=s.slice(e,1<i?1-i:void 0)}function ff(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function qh(){return!0}function lS(){return!1}function Zn(e){function t(n,i,s,r,a){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=r,this.target=a,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?qh:lS,this.isPropagationStopped=lS,this}return ve(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=qh)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=qh)},persist:function(){},isPersistent:qh}),t}var da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rd=Zn(da),yc=ve({},da,{view:0,detail:0}),XR=Zn(yc),ug,cg,Cu,ad=ve({},yc,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:j0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Cu&&(Cu&&e.type==="mousemove"?(ug=e.screenX-Cu.screenX,cg=e.screenY-Cu.screenY):cg=ug=0,Cu=e),ug)},movementY:function(e){return"movementY"in e?e.movementY:cg}}),uS=Zn(ad),WR=ve({},ad,{dataTransfer:0}),qR=Zn(WR),YR=ve({},yc,{relatedTarget:0}),hg=Zn(YR),ZR=ve({},da,{animationName:0,elapsedTime:0,pseudoElement:0}),JR=Zn(ZR),KR=ve({},da,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),QR=Zn(KR),jR=ve({},da,{data:0}),cS=Zn(jR),$R={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},tC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},eC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function nC(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=eC[e])?!!t[e]:!1}function j0(){return nC}var iC=ve({},yc,{key:function(e){if(e.key){var t=$R[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=ff(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?tC[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:j0,charCode:function(e){return e.type==="keypress"?ff(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ff(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),sC=Zn(iC),rC=ve({},ad,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),hS=Zn(rC),aC=ve({},da,{submitter:0}),oC=Zn(aC),lC=ve({},yc,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:j0}),uC=Zn(lC),cC=ve({},da,{propertyName:0,elapsedTime:0,pseudoElement:0}),hC=Zn(cC),fC=ve({},ad,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),dC=Zn(fC),pC=ve({},da,{newState:0,oldState:0,source:0}),mC=Zn(pC),gC=[9,13,27,32],$0=cr&&"CompositionEvent"in window,Fu=null;cr&&"documentMode"in document&&(Fu=document.documentMode);var _C=cr&&"TextEvent"in window&&!Fu,o1=cr&&(!$0||Fu&&8<Fu&&11>=Fu),fS=" ",dS=!1;function l1(e,t){switch(e){case"keyup":return gC.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function u1(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Jo=!1;function vC(e,t){switch(e){case"compositionend":return u1(t);case"keypress":return t.which!==32?null:(dS=!0,fS);case"textInput":return e=t.data,e===fS&&dS?null:e;default:return null}}function yC(e,t){if(Jo)return e==="compositionend"||!$0&&l1(e,t)?(e=a1(),hf=Q0=Yr=null,Jo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return o1&&t.locale!=="ko"?null:t.data;default:return null}}var xC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function pS(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!xC[e.type]:t==="textarea"}function c1(e,t,n,i){Zo?rl?rl.push(i):rl=[i]:Zo=i,t=td(t,"onChange"),0<t.length&&(n=new rd("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var Hu=null,tc=null;function SC(e){rT(e,0)}function od(e){var t=Pu(e);if(t1(t))return e}function mS(e,t){if(e==="change")return t}var h1=!1;cr&&(cr?(Zh="oninput"in document,Zh||(fg=document.createElement("div"),fg.setAttribute("oninput","return;"),Zh=typeof fg.oninput=="function"),Yh=Zh):Yh=!1,h1=Yh&&(!document.documentMode||9<document.documentMode));var Yh,Zh,fg;function gS(){Hu&&(Hu.detachEvent("onpropertychange",f1),tc=Hu=null)}function f1(e){if(e.propertyName==="value"&&od(tc)){var t=[];c1(t,tc,e,K0(e)),r1(SC,t)}}function MC(e,t,n){e==="focusin"?(gS(),Hu=t,tc=n,Hu.attachEvent("onpropertychange",f1)):e==="focusout"&&gS()}function bC(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return od(tc)}function TC(e,t){if(e==="click")return od(t)}function EC(e,t){if(e==="input"||e==="change")return od(t)}function AC(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Mi=typeof Object.is=="function"?Object.is:AC;function ec(e,t){if(Mi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!kg.call(t,s)||!Mi(e[s],t[s]))return!1}return!0}function Zg(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function _S(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function vS(e,t){var n=_S(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=_S(n)}}function d1(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?d1(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function p1(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Zg(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Zg(e.document)}return t}function t_(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var wC=cr&&"documentMode"in document&&11>=document.documentMode,Ko=null,Jg=null,Gu=null,Kg=!1;function yS(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Kg||Ko==null||Ko!==Zg(i)||(i=Ko,"selectionStart"in i&&t_(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Gu&&ec(Gu,i)||(Gu=i,i=td(Jg,"onSelect"),0<i.length&&(t=new rd("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Ko)))}function Va(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Qo={animationend:Va("Animation","AnimationEnd"),animationiteration:Va("Animation","AnimationIteration"),animationstart:Va("Animation","AnimationStart"),transitionrun:Va("Transition","TransitionRun"),transitionstart:Va("Transition","TransitionStart"),transitioncancel:Va("Transition","TransitionCancel"),transitionend:Va("Transition","TransitionEnd")},dg={},m1={};cr&&(m1=document.createElement("div").style,"AnimationEvent"in window||(delete Qo.animationend.animation,delete Qo.animationiteration.animation,delete Qo.animationstart.animation),"TransitionEvent"in window||delete Qo.transitionend.transition);function co(e){if(dg[e])return dg[e];if(!Qo[e])return e;var t=Qo[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in m1)return dg[e]=t[n];return e}var g1=co("animationend"),_1=co("animationiteration"),v1=co("animationstart"),RC=co("transitionrun"),CC=co("transitionstart"),DC=co("transitioncancel"),y1=co("transitionend"),x1=new Map,Qg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Qg.push("scrollEnd");function fs(e,t){x1.set(e,t),uo(t,[e])}var NC=0;function hr(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=hs.identifierPrefix;var n=NC++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function xS(e){if(e==null||typeof e=="string")return e;var t=null,n=fl;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function _r(e,t){return e=xS(e),t=xS(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Of=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Gi=[],jo=0,e_=0;function ld(){for(var e=jo,t=e_=jo=0;t<e;){var n=Gi[t];Gi[t++]=null;var i=Gi[t];Gi[t++]=null;var s=Gi[t];Gi[t++]=null;var r=Gi[t];if(Gi[t++]=null,i!==null&&s!==null){var a=i.pending;a===null?s.next=s:(s.next=a.next,a.next=s),i.pending=s}r!==0&&S1(n,s,r)}}function ud(e,t,n,i){Gi[jo++]=e,Gi[jo++]=t,Gi[jo++]=n,Gi[jo++]=i,e_|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function n_(e,t,n,i){return ud(e,t,n,i),Uf(e)}function ho(e,t){return ud(e,null,null,t),Uf(e)}function S1(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,r=e.return;r!==null;)r.childLanes|=n,i=r.alternate,i!==null&&(i.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(s=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,s&&t!==null&&(s=31-xi(n),e=r.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),r):null}function Uf(e){if(50<Qu)throw Qu=0,Mf=null,Error(j(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var $o={};function LC(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(e,t,n,i){return new LC(e,t,n,i)}function i_(e){return e=e.prototype,!(!e||!e.isReactComponent)}function lr(e,t){var n=e.alternate;return n===null?(n=ni(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function M1(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function df(e,t,n,i,s,r){var a=0;if(i=e,typeof i=="function")i_(i)&&(a=1);else if(typeof i=="string")a=s2(e,n,Os.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case zg:return e=ni(31,n,t,s),e.elementType=zg,e.lanes=r,e;case qo:return Ka(n.children,s,r,t);case FM:a=8,s|=24;break;case Ig:return e=ni(12,n,t,s|2),e.elementType=Ig,e.lanes=r,e;case Pg:return e=ni(13,n,t,s),e.elementType=Pg,e.lanes=r,e;case Bg:return e=ni(19,n,t,s),e.elementType=Bg,e.lanes=r,e;case yR:case Fg:return e=s|32,e=ni(30,n,t,e),e.elementType=Fg,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Cs:a=10;break t;case HM:a=9;break t;case X0:a=11;break t;case W0:a=14;break t;case kr:a=16,i=null;break t}a=29,n=Error(j(130,e===null?"null":typeof e,"")),i=null}return t=ni(a,n,t,s),t.elementType=e,t.type=i,t.lanes=r,t}function Ka(e,t,n,i){return e=ni(7,e,i,t),e.lanes=n,e}function pg(e,t,n){return e=ni(6,e,null,t),e.lanes=n,e}function b1(e){var t=ni(18,null,null,0);return t.stateNode=e,t}function mg(e,t,n){return t=ni(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var SS=new WeakMap;function Wi(e,t){if(typeof e=="object"&&e!==null){var n=SS.get(e);return n!==void 0?n:(t={value:e,source:t,stack:$x(t)},SS.set(e,t),t)}return{value:e,source:t,stack:$x(t)}}var tl=[],el=0,If=null,nc=0,Vi=[],ki=0,la=null,Ns=1,Ls="";function ar(e,t){tl[el++]=nc,tl[el++]=If,If=e,nc=t}function T1(e,t,n){Vi[ki++]=Ns,Vi[ki++]=Ls,Vi[ki++]=la,la=e;var i=Ns;e=Ls;var s=32-xi(i)-1;i&=~(1<<s),n+=1;var r=32-xi(t)+s;if(30<r){var a=s-s%5;r=(i&(1<<a)-1).toString(32),i>>=a,s-=a,Ns=1<<32-xi(t)+s|n<<s|i,Ls=r+e}else Ns=1<<r|n<<s|i,Ls=e}function cd(e){e.return!==null&&(ar(e,1),T1(e,1,0))}function s_(e){for(;e===If;)If=tl[--el],tl[el]=null,nc=tl[--el],tl[el]=null;for(;e===la;)la=Vi[--ki],Vi[ki]=null,Ls=Vi[--ki],Vi[ki]=null,Ns=Vi[--ki],Vi[ki]=null}function E1(e,t){Vi[ki++]=Ns,Vi[ki++]=Ls,Vi[ki++]=la,Ns=t.id,Ls=t.overflow,la=e}var gn=null,be=null,Wt=!1,$r=null,qi=!1,jg=Error(j(519));function ua(e){var t=Error(j(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ic(Wi(t,e)),jg}function MS(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[xn]=e,t[ri]=i,n){case"dialog":Zt("cancel",t),Zt("close",t);break;case"iframe":case"object":case"embed":Zt("load",t);break;case"video":case"audio":for(n=0;n<oc.length;n++)Zt(oc[n],t);break;case"source":Zt("error",t);break;case"img":case"image":case"link":Zt("error",t),Zt("load",t);break;case"details":Zt("toggle",t);break;case"input":Zt("invalid",t),e1(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Zt("invalid",t);break;case"textarea":Zt("invalid",t),i1(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||oT(t.textContent,n)?(i.popover!=null&&(Zt("beforetoggle",t),Zt("toggle",t)),i.onScroll!=null&&Zt("scroll",t),i.onScrollEnd!=null&&Zt("scrollend",t),i.onClick!=null&&(t.onclick=Ds),t=!0):t=!1,t||ua(e,!0)}function Pf(e){for(gn=e.return;gn;)switch(gn.tag){case 5:case 31:case 13:qi=!1;return;case 27:case 3:qi=!0;return;default:gn=gn.return}}function Ho(e){if(e!==gn)return!1;if(!Wt)return Pf(e),Wt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||P0(e.type,e.memoizedProps)),n=!n),n&&be&&ua(e),Pf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));be=vM(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));be=vM(e)}else t===27?(t=be,pa(e.type)?(e=H0,H0=null,be=e):be=t):be=gn?Yi(e.stateNode.nextSibling):null;return!0}function to(){be=gn=null,Wt=!1}function gg(){var e=$r;return e!==null&&(ti===null?ti=e:ti.push.apply(ti,e),$r=null),e}function ic(e){$r===null?$r=[e]:$r.push(e)}var $g=Ps(null),fo=null,or=null;function Zr(e,t,n){Te($g,t._currentValue),t._currentValue=n}function ur(e){e._currentValue=$g.current,Mn($g)}function pf(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function t0(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var r=s.dependencies;if(r!==null){var a=s.child;r=r.firstContext;t:for(;r!==null;){var o=r;r=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){r.lanes|=n,o=r.alternate,o!==null&&(o.lanes|=n),pf(r.return,n,e),i||(a=null);break t}r=o.next}}else if(s.tag===18){if(a=s.return,a===null)throw Error(j(341));a.lanes|=n,r=a.alternate,r!==null&&(r.lanes|=n),pf(a,n,e),a=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),pf(s.return,n,e),a=s.child,a=a!==null?a.sibling:null):a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}}function eo(e,t,n,i){e=null;for(var s=t,r=!1;s!==null;){if(!r){if((s.flags&524288)!==0)r=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var a=s.alternate;if(a===null)throw Error(j(387));if(a=a.memoizedProps,a!==null){var o=s.type;Mi(s.pendingProps.value,a.value)||(e!==null?e.push(o):e=[o])}}else if(s===Rf.current){if(a=s.alternate,a===null)throw Error(j(387));a.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(bl):e=[bl])}s=s.return}return e!==null&&t0(t,e,n,i),t.flags|=262144,e!==null}function Bf(e){for(e=e.firstContext;e!==null;){if(!Mi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function no(e){fo=e,or=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Sn(e){return A1(fo,e)}function Jh(e,t){return fo===null&&no(e),A1(e,t)}function A1(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},or===null){if(e===null)throw Error(j(308));or=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else or=or.next=t;return n}var OC=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},UC=ln.unstable_scheduleCallback,IC=ln.unstable_NormalPriority,tn={$$typeof:Cs,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function r_(){return{controller:new OC,data:new Map,refCount:0}}function xc(e){e.refCount--,e.refCount===0&&UC(IC,function(){e.controller.abort()})}function bS(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Bu=null;function PC(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Vu=null,e0=0,io=0,al=null;function BC(e,t){if(Vu===null){var n=Vu=[];e0=0,io=O_(),al={status:"pending",value:void 0,then:function(i){n.push(i)}}}return e0++,t.then(TS,TS),t}function TS(){if(--e0===0&&(Bu=null,Vu!==null)){al!==null&&(al.status="fulfilled");var e=Vu;Vu=null,io=0,al=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function zC(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var ES=Ot.S;Ot.S=function(e,t){if(Xb=vi(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&BC(e,t),Bu!==null)for(var n=xl;n!==null;)bS(n,Bu),n=n.next;if(n=e.types,n!==null){for(var i=xl;i!==null;)bS(i,n),i=i.next;if(io!==0){i=Bu,i===null&&(i=Bu=[]);for(var s=0;s<n.length;s++){var r=n[s];i.indexOf(r)===-1&&i.push(r)}}}ES!==null&&ES(e,t)};var Qa=Ps(null);function a_(){var e=Qa.current;return e!==null?e:_e.pooledCache}function mf(e,t){t===null?Te(Qa,Qa.current):Te(Qa,t.pool)}function w1(){var e=a_();return e===null?null:{parent:tn._currentValue,pool:e}}var Rl=Error(j(460)),o_=Error(j(474)),hd=Error(j(542)),zf={then:function(){}};function AS(e){return e=e.status,e==="fulfilled"||e==="rejected"}function R1(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Ds,Ds),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,RS(e),e===void 0&&!("reason"in t)?Error(j(600)):e;default:if(typeof t.status=="string")t.then(Ds,Ds);else{if(e=_e,e!==null&&100<e.shellSuspendCounter)throw Error(j(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,RS(e),e}throw ja=t,Rl}}function Wa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ja=n,Rl):n}}var ja=null;function wS(){if(ja===null)throw Error(j(459));var e=ja;return ja=null,e}function RS(e){if(e===Rl||e===hd)throw Error(j(483))}var ol=null,sc=0;function Kh(e){var t=sc;return sc+=1,ol===null&&(ol=[]),R1(ol,e,t)}function Hr(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Qh(e,t){throw t.$$typeof===vR?Error(j(525)):(e=Object.prototype.toString.call(t),Error(j(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function C1(e){function t(f,m){if(e){var x=f.deletions;x===null?(f.deletions=[m],f.flags|=16):x.push(m)}}function n(f,m){if(!e)return null;for(;m!==null;)t(f,m),m=m.sibling;return null}function i(f){for(var m=new Map;f!==null;)f.key===null?m.set(f.index,f):m.set(f.key,f),f=f.sibling;return m}function s(f,m){return f=lr(f,m),f.index=0,f.sibling=null,f}function r(f,m,x){return f.index=x,e?(x=f.alternate,x!==null?(x=x.index,x<m?(f.flags|=2,m):x):(f.flags|=134217730,m)):(f.flags|=1048576,m)}function a(f){return e&&f.alternate===null&&(f.flags|=134217730),f}function o(f,m,x,S){return m===null||m.tag!==6?(m=pg(x,f.mode,S),m.return=f,m):(m=s(m,x),m.return=f,m)}function l(f,m,x,S){var M=x.type;return M===qo?(f=c(f,m,x.props.children,S,x.key),Hr(f,x),f):m!==null&&(m.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===kr&&Wa(M)===m.type)?(m=s(m,x.props),Hr(m,x),m.return=f,m):(m=df(x.type,x.key,x.props,null,f.mode,S),Hr(m,x),m.return=f,m)}function u(f,m,x,S){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=mg(x,f.mode,S),m.return=f,m):(m=s(m,x.children||[]),m.return=f,m)}function c(f,m,x,S,M){return m===null||m.tag!==7?(m=Ka(x,f.mode,S,M),m.return=f,m):(m=s(m,x),m.return=f,m)}function d(f,m,x){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=pg(""+m,f.mode,x),m.return=f,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Gh:return x=df(m.type,m.key,m.props,null,f.mode,x),Hr(x,m),x.return=f,x;case Uu:return m=mg(m,f.mode,x),m.return=f,m;case kr:return m=Wa(m),d(f,m,x)}if(Iu(m)||Ru(m))return m=Ka(m,f.mode,x,null),m.return=f,m;if(typeof m.then=="function")return d(f,Kh(m),x);if(m.$$typeof===Cs)return d(f,Jh(f,m),x);Qh(f,m)}return null}function h(f,m,x,S){var M=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return M!==null?null:o(f,m,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Gh:return x.key===M?l(f,m,x,S):null;case Uu:return x.key===M?u(f,m,x,S):null;case kr:return x=Wa(x),h(f,m,x,S)}if(Iu(x)||Ru(x))return M!==null?null:c(f,m,x,S,null);if(typeof x.then=="function")return h(f,m,Kh(x),S);if(x.$$typeof===Cs)return h(f,m,Jh(f,x),S);Qh(f,x)}return null}function p(f,m,x,S,M){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return f=f.get(x)||null,o(m,f,""+S,M);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Gh:return f=f.get(S.key===null?x:S.key)||null,l(m,f,S,M);case Uu:return f=f.get(S.key===null?x:S.key)||null,u(m,f,S,M);case kr:return S=Wa(S),p(f,m,x,S,M)}if(Iu(S)||Ru(S))return f=f.get(x)||null,c(m,f,S,M,null);if(typeof S.then=="function")return p(f,m,x,Kh(S),M);if(S.$$typeof===Cs)return p(f,m,x,Jh(m,S),M);Qh(m,S)}return null}function v(f,m,x,S){for(var M=null,T=null,_=m,b=m=0,R=null;_!==null&&b<x.length;b++){_.index>b?(R=_,_=null):R=_.sibling;var w=h(f,_,x[b],S);if(w===null){_===null&&(_=R);break}e&&_&&w.alternate===null&&t(f,_),m=r(w,m,b),T===null?M=w:T.sibling=w,T=w,_=R}if(b===x.length)return n(f,_),Wt&&ar(f,b),M;if(_===null){for(;b<x.length;b++)_=d(f,x[b],S),_!==null&&(m=r(_,m,b),T===null?M=_:T.sibling=_,T=_);return Wt&&ar(f,b),M}for(_=i(_);b<x.length;b++)R=p(_,f,b,x[b],S),R!==null&&(e&&(w=R.alternate,w!==null&&_.delete(w.key===null?b:w.key)),m=r(R,m,b),T===null?M=R:T.sibling=R,T=R);return e&&_.forEach(function(L){return t(f,L)}),Wt&&ar(f,b),M}function y(f,m,x,S){if(x==null)throw Error(j(151));for(var M=null,T=null,_=m,b=m=0,R=null,w=x.next();_!==null&&!w.done;b++,w=x.next()){_.index>b?(R=_,_=null):R=_.sibling;var L=h(f,_,w.value,S);if(L===null){_===null&&(_=R);break}e&&_&&L.alternate===null&&t(f,_),m=r(L,m,b),T===null?M=L:T.sibling=L,T=L,_=R}if(w.done)return n(f,_),Wt&&ar(f,b),M;if(_===null){for(;!w.done;b++,w=x.next())w=d(f,w.value,S),w!==null&&(m=r(w,m,b),T===null?M=w:T.sibling=w,T=w);return Wt&&ar(f,b),M}for(_=i(_);!w.done;b++,w=x.next())w=p(_,f,b,w.value,S),w!==null&&(e&&(R=w.alternate,R!==null&&_.delete(R.key===null?b:R.key)),m=r(w,m,b),T===null?M=w:T.sibling=w,T=w);return e&&_.forEach(function(U){return t(f,U)}),Wt&&ar(f,b),M}function g(f,m,x,S){if(typeof x=="object"&&x!==null&&x.type===qo&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Gh:t:{for(var M=x.key;m!==null;){if(m.key===M){if(M=x.type,M===qo){if(m.tag===7){n(f,m.sibling),S=s(m,x.props.children),Hr(S,x),S.return=f,f=S;break t}}else if(m.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===kr&&Wa(M)===m.type){n(f,m.sibling),S=s(m,x.props),Hr(S,x),S.return=f,f=S;break t}n(f,m);break}else t(f,m);m=m.sibling}x.type===qo?(S=Ka(x.props.children,f.mode,S,x.key),Hr(S,x),S.return=f,f=S):(S=df(x.type,x.key,x.props,null,f.mode,S),Hr(S,x),S.return=f,f=S)}return a(f);case Uu:t:{for(M=x.key;m!==null;){if(m.key===M)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){n(f,m.sibling),S=s(m,x.children||[]),S.return=f,f=S;break t}else{n(f,m);break}else t(f,m);m=m.sibling}S=mg(x,f.mode,S),S.return=f,f=S}return a(f);case kr:return x=Wa(x),g(f,m,x,S)}if(Iu(x))return v(f,m,x,S);if(Ru(x)){if(M=Ru(x),typeof M!="function")throw Error(j(150));return x=M.call(x),y(f,m,x,S)}if(typeof x.then=="function")return g(f,m,Kh(x),S);if(x.$$typeof===Cs)return g(f,m,Jh(f,x),S);Qh(f,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,m!==null&&m.tag===6?(n(f,m.sibling),S=s(m,x),S.return=f,f=S):(n(f,m),S=pg(x,f.mode,S),S.return=f,f=S),a(f)):n(f,m)}return function(f,m,x,S){try{sc=0;var M=g(f,m,x,S);return ol=null,M}catch(_){if(_===Rl||_===hd)throw _;var T=ni(29,_,null,f.mode);return T.lanes=S,T.return=f,T}}}var so=C1(!0),D1=C1(!1),Xr=!1;function l_(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function n0(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ta(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ea(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(re&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=Uf(e),S1(e,null,n),t}return ud(e,i,t,n),Uf(e)}function ku(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,YM(e,n)}}function _g(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var a={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?s=r=a:r=r.next=a,n=n.next}while(n!==null);r===null?s=r=t:r=r.next=t}else s=r=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:r,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var i0=!1;function Xu(){if(i0){var e=al;if(e!==null)throw e}}function Wu(e,t,n,i){i0=!1;var s=e.updateQueue;Xr=!1;var r=s.firstBaseUpdate,a=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?r=u:a.next=u,a=l;var c=e.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==a&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(r!==null){var d=s.baseState;a=0,c=u=l=null,o=r;do{var h=o.lane&-536870913,p=h!==o.lane;if(p?($t&h)===h:(i&h)===h){h!==0&&h===io&&(i0=!0),c!==null&&(c=c.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,y=o;h=t;var g=n;switch(y.tag){case 1:if(v=y.payload,typeof v=="function"){d=v.call(g,d,h);break t}d=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,h=typeof v=="function"?v.call(g,d,h):v,h==null)break t;d=ve({},d,h);break t;case 2:Xr=!0}}h=o.callback,h!==null&&(e.flags|=64,p&&(e.flags|=8192),p=s.callbacks,p===null?s.callbacks=[h]:p.push(h))}else p={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=p,l=d):c=c.next=p,a|=h;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;p=o,o=p.next,p.next=null,s.lastBaseUpdate=p,s.shared.pending=null}}while(!0);c===null&&(l=d),s.baseState=l,s.firstBaseUpdate=u,s.lastBaseUpdate=c,r===null&&(s.shared.lanes=0),fa|=a,e.lanes=a,e.memoizedState=d}}function N1(e,t){if(typeof e!="function")throw Error(j(191,e));e.call(t)}function L1(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)N1(n[e],t)}var ca=Ps(null),Ff=Ps(0);function CS(e,t){e=mr,Te(Ff,e),Te(ca,t),mr=e|t.baseLanes}function s0(){Te(Ff,mr),Te(ca,ca.current)}function u_(){mr=Ff.current,Mn(ca),Mn(Ff)}var En=Ps(null),On=null;function na(e){var t=e.alternate;Te(bn,bn.current&1),Te(En,e),On===null&&(t===null||ca.current!==null||t.memoizedState!==null)&&(On=e)}function r0(e){Te(bn,bn.current),Te(En,e),On===null&&(On=e)}function O1(e){e.tag===22?(Te(bn,bn.current),Te(En,e),On===null&&(On=e)):ia()}function ia(){Te(bn,bn.current),Te(En,En.current)}function mi(e){Mn(En),On===e&&(On=null),Mn(bn)}var bn=Ps(0);function rc(e,t){Te(En,En.current),Te(bn,t)}function c_(e){Mn(bn),Mn(En),On===e&&(On=null)}function Hf(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||F0(n)||B_(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var fr=0,Ht=null,pe=null,$e=null,Gf=!1,ll=!1,ro=!1,Vf=0,ac=0,ul=null,FC=0;function Xe(){throw Error(j(321))}function h_(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Mi(e[n],t[n]))return!1;return!0}function f_(e,t,n,i,s,r){return fr=r,Ht=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ot.H=e===null||e.memoizedState===null?cb:hb,ro=!1,r=n(i,s),ro=!1,ll&&(r=I1(t,n,i,s)),U1(e),r}function U1(e){Ot.H=kf;var t=pe!==null&&pe.next!==null;if(fr=0,$e=pe=Ht=null,Gf=!1,ac=0,ul=null,t)throw Error(j(300));e===null||en||(e=e.dependencies,e!==null&&Bf(e)&&(en=!0))}function I1(e,t,n,i){Ht=e;var s=0;do{if(ll&&(ul=null),ac=0,ll=!1,25<=s)throw Error(j(301));if(s+=1,$e=pe=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}Ot.H=YC,r=t(n,i)}while(ll);return r}function HC(){var e=Ot.H,t=e.useState()[0];return t=typeof t.then=="function"?Sc(t):t,e=e.useState()[0],(pe!==null?pe.memoizedState:null)!==e&&(Ht.flags|=1024),t}function d_(){var e=Vf!==0;return Vf=0,e}function p_(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function m_(e){if(Gf){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Gf=!1}fr=0,$e=pe=Ht=null,ll=!1,ac=Vf=0,ul=null}function Yn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $e===null?Ht.memoizedState=$e=e:$e=$e.next=e,$e}function Je(){if(pe===null){var e=Ht.alternate;e=e!==null?e.memoizedState:null}else e=pe.next;var t=$e===null?Ht.memoizedState:$e.next;if(t!==null)$e=t,pe=e;else{if(e===null)throw Ht.alternate===null?Error(j(467)):Error(j(310));pe=e,e={memoizedState:pe.memoizedState,baseState:pe.baseState,baseQueue:pe.baseQueue,queue:pe.queue,next:null},$e===null?Ht.memoizedState=$e=e:$e=$e.next=e}return $e}function fd(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Sc(e){var t=ac;return ac+=1,ul===null&&(ul=[]),e=R1(ul,e,t),t=Ht,($e===null?t.memoizedState:$e.next)===null&&(t=t.alternate,Ot.H=t===null||t.memoizedState===null?cb:hb),e}function dd(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Sc(e);if(e.$$typeof===SR)return;if(e.$$typeof===Cs)return Sn(e)}throw Error(j(438,String(e)))}function g_(e){var t=null,n=Ht.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Ht.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=fd(),Ht.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=xR;return t.index++,n}function dr(e,t){return typeof t=="function"?t(e):t}function gf(e){var t=Je();return __(t,pe,e)}function __(e,t,n){var i=e.queue;if(i===null)throw Error(j(311));i.lastRenderedReducer=n;var s=e.baseQueue,r=i.pending;if(r!==null){if(s!==null){var a=s.next;s.next=r.next,r.next=a}t.baseQueue=s=r,i.pending=null}if(r=e.baseState,s===null)e.memoizedState=r;else{t=s.next;var o=a=null,l=null,u=t,c=!1;do{var d=u.lane&-536870913;if(d!==u.lane?($t&d)===d:(fr&d)===d){var h=u.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),d===io&&(c=!0);else if((fr&h)===h){u=u.next,h===io&&(c=!0);continue}else d={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=d,a=r):l=l.next=d,Ht.lanes|=h,fa|=h;d=u.action,ro&&n(r,d),r=u.hasEagerState?u.eagerState:n(r,d)}else h={lane:d,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=h,a=r):l=l.next=h,Ht.lanes|=d,fa|=d;u=u.next}while(u!==null&&u!==t);if(l===null?a=r:l.next=o,!Mi(r,e.memoizedState)&&(en=!0,c&&(n=al,n!==null)))throw n;e.memoizedState=r,e.baseState=a,e.baseQueue=l,i.lastRenderedState=r}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function vg(e){var t=Je(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,r=t.memoizedState;if(s!==null){n.pending=null;var a=s=s.next;do r=e(r,a.action),a=a.next;while(a!==s);Mi(r,t.memoizedState)||(en=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,i]}function P1(e,t,n){var i=Ht,s=Je(),r=Wt;if(r){if(n===void 0)throw Error(j(407));n=n()}else n=t();var a=!Mi((pe||s).memoizedState,n);if(a&&(s.memoizedState=n,en=!0),s=s.queue,v_(F1.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||a||$e!==null&&($e.memoizedState.tag&1)!==0,gl(e?9:8,{destroy:void 0},z1.bind(null,i,s,n,t),null),e){if(i.flags|=2048,_e===null)throw Error(j(349));r||(fr&127)!==0||B1(i,t,n)}return n}function B1(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ht.updateQueue,t===null?(t=fd(),Ht.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function z1(e,t,n,i){t.value=n,t.getSnapshot=i,H1(t)&&G1(e)}function F1(e,t,n){return n(function(){H1(t)&&G1(e)})}function H1(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Mi(e,n)}catch{return!0}}function G1(e){var t=ho(e,2);t!==null&&ii(t,e,2)}function a0(e){var t=Yn();if(typeof e=="function"){var n=e;if(e=n(),ro){qr(!0);try{n()}finally{qr(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:dr,lastRenderedState:e},t}function V1(e,t,n,i){return e.baseState=n,__(e,pe,typeof i=="function"?i:dr)}function GC(e,t,n,i,s){if(md(e))throw Error(j(485));if(e=t.action,e!==null){var r={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(a){r.listeners.push(a)}};Ot.T!==null?n(!0):r.isTransition=!1,i(r),n=t.pending,n===null?(r.next=t.pending=r,k1(t,r)):(r.next=n.next,t.pending=n.next=r)}}function k1(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var r=Ot.T,a={};a.types=r!==null?r.types:null,Ot.T=a;try{var o=n(s,i),l=Ot.S;l!==null&&l(a,o),DS(e,t,o)}catch(u){o0(e,t,u)}finally{r!==null&&a.types!==null&&(r.types=a.types),Ot.T=r}}else try{r=n(s,i),DS(e,t,r)}catch(u){o0(e,t,u)}}function DS(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){NS(e,t,i)},function(i){return o0(e,t,i)}):NS(e,t,n)}function NS(e,t,n){t.status="fulfilled",t.value=n,X1(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,k1(e,n)))}function o0(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,X1(t),t=t.next;while(t!==i)}e.action=null}function X1(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function W1(e,t){return t}function LS(e,t){if(Wt){var n=_e.formState;if(n!==null){t:{var i=Ht;if(Wt){if(be){e:{for(var s=be,r=qi;s.nodeType!==8;){if(!r){s=null;break e}if(s=Yi(s.nextSibling),s===null){s=null;break e}}r=s.data,s=r==="F!"||r==="F"?s:null}if(s){be=Yi(s.nextSibling),i=s.data==="F!";break t}}ua(i)}i=!1}i&&(t=n[0])}}return n=Yn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:W1,lastRenderedState:t},n.queue=i,n=ob.bind(null,Ht,i),i.dispatch=n,i=a0(!1),r=M_.bind(null,Ht,!1,i.queue),i=Yn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=GC.bind(null,Ht,s,r,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function OS(e){var t=Je();return q1(t,pe,e)}function q1(e,t,n){if(t=__(e,t,W1)[0],e=gf(dr)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=Sc(t)}catch(a){throw a===Rl?hd:a}else i=t;t=Je();var s=t.queue,r=s.dispatch;return n!==t.memoizedState&&(Ht.flags|=2048,gl(9,{destroy:void 0},VC.bind(null,s,n),null)),[i,r,e]}function VC(e,t){e.action=t}function US(e){var t=Je(),n=pe;if(n!==null)return q1(t,n,e);Je(),t=t.memoizedState,n=Je();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function gl(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Ht.updateQueue,t===null&&(t=fd(),Ht.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function Y1(){return Je().memoizedState}function _f(e,t,n,i){var s=Yn();Ht.flags|=e,s.memoizedState=gl(1|t,{destroy:void 0},n,i===void 0?null:i)}function pd(e,t,n,i){var s=Je();i=i===void 0?null:i;var r=s.memoizedState.inst;pe!==null&&i!==null&&h_(i,pe.memoizedState.deps)?s.memoizedState=gl(t,r,n,i):(Ht.flags|=e,s.memoizedState=gl(1|t,r,n,i))}function IS(e,t){_f(8390656,8,e,t)}function v_(e,t){pd(2048,8,e,t)}function kC(e){Ht.flags|=4;var t=Ht.updateQueue;if(t===null)t=fd(),Ht.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Z1(e){var t=Je().memoizedState;return kC({ref:t,nextImpl:e}),function(){if((re&2)!==0)throw Error(j(440));return t.impl.apply(void 0,arguments)}}function J1(e,t){return pd(4,2,e,t)}function K1(e,t){return pd(4,4,e,t)}function Q1(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function j1(e,t,n){n=n!=null?n.concat([e]):null,pd(4,4,Q1.bind(null,t,e),n)}function y_(){}function $1(e,t){var n=Je();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&h_(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function tb(e,t){var n=Je();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&h_(t,i[1]))return i[0];if(i=e(),ro){qr(!0);try{e()}finally{qr(!1)}}return n.memoizedState=[i,t],i}function x_(e,t,n){return n===void 0||(fr&1073741824)!==0&&($t&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=qb(),Ht.lanes|=e,fa|=e,n)}function eb(e,t,n,i){return Mi(n,t)?n:ca.current!==null?(e=x_(e,n,i),Mi(e,t)||(en=!0),e):(fr&106)===0||(fr&1073741824)!==0&&($t&261930)===0?(en=!0,e.memoizedState=n):(e=qb(),Ht.lanes|=e,fa|=e,t)}function nb(e,t,n,i,s){var r=ae.p;ae.p=r!==0&&8>r?r:8;var a=Ot.T,o={};o.types=a!==null?a.types:null,Ot.T=o,M_(e,!1,t,n);try{var l=s(),u=Ot.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=zC(l,i);qu(e,t,c,Si(e))}else qu(e,t,i,Si(e))}catch(d){qu(e,t,{then:function(){},status:"rejected",reason:d},Si())}finally{ae.p=r,a!==null&&o.types!==null&&(a.types=o.types),Ot.T=a}}function XC(){}function l0(e,t,n,i){if(e.tag!==5)throw Error(j(476));var s=ib(e).queue;nb(e,s,t,Ja,n===null?XC:function(){return sb(e),n(i)})}function ib(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ja,baseState:Ja,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:dr,lastRenderedState:Ja},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:dr,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function sb(e){var t=ib(e);t.next===null&&(t=e.alternate.memoizedState),qu(e,t.next.queue,{},Si())}function S_(){return Sn(bl)}function rb(){return Je().memoizedState}function ab(){return Je().memoizedState}function WC(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Si();e=ta(n);var i=ea(t,e,n);i!==null&&(ii(i,t,n),ku(i,t,n)),t={cache:r_()},e.payload=t;return}t=t.return}}function qC(e,t,n){var i=Si();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},md(e)?lb(t,n):(n=n_(e,t,n,i),n!==null&&(ii(n,e,i),ub(n,t,i)))}function ob(e,t,n){var i=Si();qu(e,t,n,i)}function qu(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(md(e))lb(t,s);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var a=t.lastRenderedState,o=r(a,n);if(s.hasEagerState=!0,s.eagerState=o,Mi(o,a))return ud(e,t,s,0),_e===null&&ld(),!1}catch{}if(n=n_(e,t,s,i),n!==null)return ii(n,e,i),ub(n,t,i),!0}return!1}function M_(e,t,n,i){if(i={lane:2,revertLane:O_(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},md(e)){if(t)throw Error(j(479))}else t=n_(e,n,i,2),t!==null&&ii(t,e,2)}function md(e){var t=e.alternate;return e===Ht||t!==null&&t===Ht}function lb(e,t){ll=Gf=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function ub(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,YM(e,n)}}var kf={readContext:Sn,use:dd,useCallback:Xe,useContext:Xe,useEffect:Xe,useImperativeHandle:Xe,useLayoutEffect:Xe,useInsertionEffect:Xe,useMemo:Xe,useReducer:Xe,useRef:Xe,useState:Xe,useDebugValue:Xe,useDeferredValue:Xe,useTransition:Xe,useSyncExternalStore:Xe,useId:Xe,useHostTransitionStatus:Xe,useFormState:Xe,useActionState:Xe,useOptimistic:Xe,useMemoCache:Xe,useCacheRefresh:Xe,useEffectEvent:Xe},cb={readContext:Sn,use:dd,useCallback:function(e,t){return Yn().memoizedState=[e,t===void 0?null:t],e},useContext:Sn,useEffect:IS,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,_f(4194308,4,Q1.bind(null,t,e),n)},useLayoutEffect:function(e,t){return _f(4194308,4,e,t)},useInsertionEffect:function(e,t){_f(4,2,e,t)},useMemo:function(e,t){var n=Yn();t=t===void 0?null:t;var i=e();if(ro){qr(!0);try{e()}finally{qr(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Yn();if(n!==void 0){var s=n(t);if(ro){qr(!0);try{n(t)}finally{qr(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=qC.bind(null,Ht,e),[i.memoizedState,e]},useRef:function(e){var t=Yn();return e={current:e},t.memoizedState=e},useState:function(e){e=a0(e);var t=e.queue,n=ob.bind(null,Ht,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:y_,useDeferredValue:function(e,t){var n=Yn();return x_(n,e,t)},useTransition:function(){var e=a0(!1);return e=nb.bind(null,Ht,e.queue,!0,!1),Yn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Ht,s=Yn();if(Wt){if(n===void 0)throw Error(j(407));n=n()}else{if(n=t(),_e===null)throw Error(j(349));($t&127)!==0||B1(i,t,n)}s.memoizedState=n;var r={value:n,getSnapshot:t};return s.queue=r,IS(F1.bind(null,i,r,e),[e]),i.flags|=2048,gl(9,{destroy:void 0},z1.bind(null,i,r,n,t),null),n},useId:function(){var e=Yn(),t=_e.identifierPrefix;if(Wt){var n=Ls,i=Ns;n=(i&~(1<<32-xi(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=Vf++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=FC++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:S_,useFormState:LS,useActionState:LS,useOptimistic:function(e){var t=Yn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=M_.bind(null,Ht,!0,n),n.dispatch=t,[e,t]},useMemoCache:g_,useCacheRefresh:function(){return Yn().memoizedState=WC.bind(null,Ht)},useEffectEvent:function(e){var t=Yn(),n={impl:e};return t.memoizedState=n,function(){if((re&2)!==0)throw Error(j(440));return n.impl.apply(void 0,arguments)}}},hb={readContext:Sn,use:dd,useCallback:$1,useContext:Sn,useEffect:v_,useImperativeHandle:j1,useInsertionEffect:J1,useLayoutEffect:K1,useMemo:tb,useReducer:gf,useRef:Y1,useState:function(){return gf(dr)},useDebugValue:y_,useDeferredValue:function(e,t){var n=Je();return eb(n,pe.memoizedState,e,t)},useTransition:function(){var e=gf(dr)[0],t=Je().memoizedState;return[typeof e=="boolean"?e:Sc(e),t]},useSyncExternalStore:P1,useId:rb,useHostTransitionStatus:S_,useFormState:OS,useActionState:OS,useOptimistic:function(e,t){var n=Je();return V1(n,pe,e,t)},useMemoCache:g_,useCacheRefresh:ab,useEffectEvent:Z1},YC={readContext:Sn,use:dd,useCallback:$1,useContext:Sn,useEffect:v_,useImperativeHandle:j1,useInsertionEffect:J1,useLayoutEffect:K1,useMemo:tb,useReducer:vg,useRef:Y1,useState:function(){return vg(dr)},useDebugValue:y_,useDeferredValue:function(e,t){var n=Je();return pe===null?x_(n,e,t):eb(n,pe.memoizedState,e,t)},useTransition:function(){var e=vg(dr)[0],t=Je().memoizedState;return[typeof e=="boolean"?e:Sc(e),t]},useSyncExternalStore:P1,useId:rb,useHostTransitionStatus:S_,useFormState:US,useActionState:US,useOptimistic:function(e,t){var n=Je();return pe!==null?V1(n,pe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:g_,useCacheRefresh:ab,useEffectEvent:Z1};function yg(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:ve({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var u0={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=Si(),s=ta(i);s.payload=t,n!=null&&(s.callback=n),t=ea(e,s,i),t!==null&&(ii(t,e,i),ku(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=Si(),s=ta(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=ea(e,s,i),t!==null&&(ii(t,e,i),ku(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Si(),i=ta(n);i.tag=2,t!=null&&(i.callback=t),t=ea(e,i,n),t!==null&&(ii(t,e,n),ku(t,e,n))}};function PS(e,t,n,i,s,r,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,r,a):t.prototype&&t.prototype.isPureReactComponent?!ec(n,i)||!ec(s,r):!0}function BS(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&u0.enqueueReplaceState(t,t.state,null)}function ao(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=ve({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function fb(e){Of(e)}function db(e){console.error(e)}function pb(e){Of(e)}function Xf(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function zS(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function c0(e,t,n){return n=ta(n),n.tag=3,n.payload={element:null},n.callback=function(){Xf(e,t)},n}function mb(e){return e=ta(e),e.tag=3,e}function gb(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var r=i.value;e.payload=function(){return s(r)},e.callback=function(){zS(t,n,i)}}var a=n.stateNode;a!==null&&typeof a.componentDidCatch=="function"&&(e.callback=function(){zS(t,n,i),typeof s!="function"&&(sa===null?sa=new Set([this]):sa.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function ZC(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&eo(t,n,s,!0),n=En.current,n!==null){switch(n.tag){case 31:case 13:case 19:return On===null?jf():n.alternate===null&&We===0&&(We=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===zf?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Ag(e,i,s)),!1;case 22:return n.flags|=65536,i===zf?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Ag(e,i,s)),!1}throw Error(j(435,n.tag))}return Ag(e,i,s),jf(),!1}if(Wt)return t=En.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==jg&&(e=Error(j(422),{cause:i}),ic(Wi(e,n)))):(i!==jg&&(t=Error(j(423),{cause:i}),ic(Wi(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Wi(i,n),s=c0(e.stateNode,i,s),_g(e,s),We!==4&&(We=2)),!1;var r=Error(j(520),{cause:i});if(r=Wi(r,n),Ku===null?Ku=[r]:Ku.push(r),We!==4&&(We=2),t===null)return!0;i=Wi(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=c0(n.stateNode,i,e),_g(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(sa===null||!sa.has(r))))return n.flags|=65536,s&=-s,n.lanes|=s,s=mb(s),gb(s,e,n,i),_g(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var b_=Error(j(461)),en=!1;function an(e,t,n,i){t.child=e===null?D1(t,null,n,i):so(t,e.child,n,i)}function FS(e,t,n,i,s){n=n.render;var r=t.ref;if("ref"in i){var a={};for(var o in i)o!=="ref"&&(a[o]=i[o])}else a=i;return no(t),i=f_(e,t,n,a,r,s),o=d_(),e!==null&&!en?(p_(e,t,s),pr(e,t,s)):(Wt&&o&&cd(t),t.flags|=1,an(e,t,i,s),t.child)}function HS(e,t,n,i,s){if(e===null){var r=n.type;return typeof r=="function"&&!i_(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,_b(e,t,r,i,s)):(e=df(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!E_(e,s)){var a=r.memoizedProps;if(n=n.compare,n=n!==null?n:ec,n(a,i)&&e.ref===t.ref)return pr(e,t,s)}return t.flags|=1,e=lr(r,i),e.ref=t.ref,e.return=t,t.child=e}function _b(e,t,n,i,s){if(e!==null){var r=e.memoizedProps;if(ec(r,i)&&e.ref===t.ref)if(en=!1,t.pendingProps=i=r,E_(e,s))(e.flags&131072)!==0&&(en=!0);else return t.lanes=e.lanes,pr(e,t,s)}return h0(e,t,n,i,s)}function vb(e,t,n,i){var s=i.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~r}else i=0,t.child=null;return GS(e,t,r,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&mf(t,r!==null?r.cachePool:null),r!==null?CS(t,r):s0(),O1(t);else return i=t.lanes=536870912,GS(e,t,r!==null?r.baseLanes|n:n,n,i)}else r!==null?(mf(t,r.cachePool),CS(t,r),ia(),t.memoizedState=null):(e!==null&&mf(t,null),s0(),ia());return an(e,t,s,n),t.child}function Yu(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function GS(e,t,n,i,s){var r=a_();return r=r===null?null:{parent:tn._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&mf(t,null),s0(),O1(t),e!==null&&eo(e,t,i,!0),t.childLanes=s,null}function vf(e,t){return t=gd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function VS(e,t,n){return so(t,e.child,null,n),e=vf(t,t.pendingProps),e.flags|=2,mi(t),t.memoizedState=null,e}function JC(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Wt){if(i.mode==="hidden")return e=vf(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Yu(null,e);if(r0(t),(e=be)?(e=vT(e,qi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:la!==null?{id:Ns,overflow:Ls}:null,retryLane:536870912,hydrationErrors:null},n=b1(e),n.return=t,t.child=n,gn=t,be=null)):e=null,e===null)throw ua(t);return t.lanes=536870912,null}return vf(t,i)}var r=e.memoizedState;if(r!==null){var a=r.dehydrated;if(r0(t),s)if(t.flags&256)t.flags&=-257,t=VS(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(j(558));else if(en||eo(e,t,n,!1),s=(n&e.childLanes)!==0,en||s){if(ca.current===null){if(i=_e,i!==null&&(a=ZM(i,n),a!==0&&a!==r.retryLane))throw r.retryLane=a,ho(e,a),ii(i,e,a),b_;jf()}t=VS(e,t,n)}else e=r.treeContext,be=Yi(a.nextSibling),gn=t,Wt=!0,$r=null,qi=!1,e!==null&&E1(t,e),t=vf(t,i),t.flags|=134221824;return t}return e=lr(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Vo(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(j(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function h0(e,t,n,i,s){return no(t),n=f_(e,t,n,i,void 0,s),i=d_(),e!==null&&!en?(p_(e,t,s),pr(e,t,s)):(Wt&&i&&cd(t),t.flags|=1,an(e,t,n,s),t.child)}function kS(e,t,n,i,s,r){return no(t),t.updateQueue=null,n=I1(t,i,n,s),U1(e),i=d_(),e!==null&&!en?(p_(e,t,r),pr(e,t,r)):(Wt&&i&&cd(t),t.flags|=1,an(e,t,n,r),t.child)}function XS(e,t,n,i,s){if(no(t),t.stateNode===null){var r=$o,a=n.contextType;typeof a=="object"&&a!==null&&(r=Sn(a)),r=new n(i,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=u0,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=i,r.state=t.memoizedState,r.refs={},l_(t),a=n.contextType,r.context=typeof a=="object"&&a!==null?Sn(a):$o,r.state=t.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(yg(t,n,a,i),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(a=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),a!==r.state&&u0.enqueueReplaceState(r,r.state,null),Wu(t,i,r,s),Xu(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){r=t.stateNode;var o=t.memoizedProps,l=ao(n,o);r.props=l;var u=r.context,c=n.contextType;a=$o,typeof c=="object"&&c!==null&&(a=Sn(c));var d=n.getDerivedStateFromProps;c=typeof d=="function"||typeof r.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,c||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o||u!==a)&&BS(t,r,i,a),Xr=!1;var h=t.memoizedState;r.state=h,Wu(t,i,r,s),Xu(),u=t.memoizedState,o||h!==u||Xr?(typeof d=="function"&&(yg(t,n,d,i),u=t.memoizedState),(l=Xr||PS(t,n,l,i,h,u,a))?(c||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=u),r.props=i,r.state=u,r.context=a,i=l):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{r=t.stateNode,n0(e,t),a=t.memoizedProps,c=ao(n,a),r.props=c,d=t.pendingProps,h=r.context,u=n.contextType,l=$o,typeof u=="object"&&u!==null&&(l=Sn(u)),o=n.getDerivedStateFromProps,(u=typeof o=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(a!==d||h!==l)&&BS(t,r,i,l),Xr=!1,h=t.memoizedState,r.state=h,Wu(t,i,r,s),Xu();var p=t.memoizedState;a!==d||h!==p||Xr||e!==null&&e.dependencies!==null&&Bf(e.dependencies)?(typeof o=="function"&&(yg(t,n,o,i),p=t.memoizedState),(c=Xr||PS(t,n,c,i,h,p,l)||e!==null&&e.dependencies!==null&&Bf(e.dependencies))?(u||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(i,p,l),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(i,p,l)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=p),r.props=i,r.state=p,r.context=l,i=c):(typeof r.componentDidUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),i=!1)}return r=i,Vo(e,t),i=(t.flags&128)!==0,r||i?(r=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&i?(t.child=so(t,e.child,null,s),t.child=so(t,null,n,s)):an(e,t,n,s),t.memoizedState=r.state,e=t.child):e=pr(e,t,s),e}function WS(e,t,n,i){return to(),t.flags|=256,an(e,t,n,i),t.child}var f0={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function d0(e){return{baseLanes:e,cachePool:w1()}}function p0(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=_i),e}function yb(e,t,n){var i=t.pendingProps,s=!1,r=(t.flags&128)!==0,a;if((a=r)||(a=e!==null&&e.memoizedState===null?!1:(bn.current&2)!==0),a&&(s=!0,t.flags&=-129),a=(t.flags&32)!==0,t.flags&=-33,e===null){if(Wt){if(s?na(t):ia(),(e=be)?(e=vT(e,qi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:la!==null?{id:Ns,overflow:Ls}:null,retryLane:536870912,hydrationErrors:null},n=b1(e),n.return=t,t.child=n,gn=t,be=null)):e=null,e===null)throw ua(t);return B_(e)?t.lanes=32:t.lanes=536870912,null}return r=i.children,i=i.fallback,s?(ia(),s=t.mode,r=gd({mode:"hidden",children:r},s),i=Ka(i,s,n,null),r.return=t,i.return=t,r.sibling=i,t.child=r,i=t.child,i.memoizedState=d0(n),i.childLanes=p0(e,a,n),t.memoizedState=f0,Yu(null,i)):(na(t),T_(t,r))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return KC(e,t,r,a,i,l,o,n)}return s?(ia(),s=i.fallback,r=t.mode,o=e.child,l=o.sibling,i=lr(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=lr(l,s):(s=Ka(s,r,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,Yu(null,i),i=t.child,s=e.child.memoizedState,s===null?s=d0(n):(r=s.cachePool,r!==null?(o=tn._currentValue,r=r.parent!==o?{parent:o,pool:o}:r):r=w1(),s={baseLanes:s.baseLanes|n,cachePool:r}),i.memoizedState=s,i.childLanes=p0(e,a,n),t.memoizedState=f0,Yu(e.child,i)):(na(t),n=e.child,e=n.sibling,n=lr(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(a=t.deletions,a===null?(t.deletions=[e],t.flags|=16):a.push(e)),t.child=n,t.memoizedState=null,n)}function T_(e,t){return t=gd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function gd(e,t){return e=ni(22,e,null,t),e.lanes=0,e}function jh(e,t,n){return so(t,e.child,null,n),e=T_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function KC(e,t,n,i,s,r,a,o){if(n)return t.flags&256?(na(t),t.flags&=-257,jh(e,t,o)):t.memoizedState!==null?(ia(),t.child=e.child,t.flags|=128,null):(ia(),r=s.fallback,a=t.mode,s=gd({mode:"visible",children:s.children},a),r=Ka(r,a,o,null),r.flags|=2,s.return=t,r.return=t,s.sibling=r,t.child=s,so(t,e.child,null,o),s=t.child,s.memoizedState=d0(o),s.childLanes=p0(e,i,o),t.memoizedState=f0,Yu(null,s));if(na(t),B_(r)){if(i=r.nextSibling&&r.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(j(419)),s.stack="",s.digest=i,ic({value:s,source:null,stack:null})),jh(e,t,o)}if(en||eo(e,t,o,!1),i=(o&e.childLanes)!==0,en||i){if(ca.current!==null)return jh(e,t,o);if(i=_e,i!==null&&(s=ZM(i,o),s!==0&&s!==a.retryLane))throw a.retryLane=s,ho(e,s),ii(i,e,s),b_;return F0(r)||jf(),jh(e,t,o)}return F0(r)?(t.flags|=192,t.child=e.child,null):(e=a.treeContext,be=Yi(r.nextSibling),gn=t,Wt=!0,$r=null,qi=!1,e!==null&&E1(t,e),t=T_(t,s.children),t.flags|=134221824,t)}function qS(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),pf(e.return,t,n)}function YS(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Hf(n)===null&&(t=e),e=e.sibling}return t}function $h(e,t,n,i,s,r){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:r}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=s,a.treeForkCount=r)}function xg(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function m0(e,t,n){var i=t.pendingProps,s=i.revealOrder,r=i.tail;i=i.children;var a=bn.current;if(t.flags&128)return rc(t,a),null;var o=(a&2)!==0;if(o?(a=a&1|2,t.flags|=128):a&=1,rc(t,a),s==="backwards"&&e!==null?(xg(e),an(e,t,i,n),xg(e)):an(e,t,i,n),i=Wt?nc:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&qS(e,n,t);else if(e.tag===19)qS(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=YS(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,xg(t)),$h(t,!0,s,null,r,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Hf(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}$h(t,!0,n,null,r,i);break;case"together":$h(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=YS(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),$h(t,!1,s,n,r,i)}return t.child}function ZS(e,t,n){var i=t.pendingProps;return Zr(t,t.type,i.value),an(e,t,i.children,n),t.child}function pr(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),fa|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(eo(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(j(153));if(t.child!==null){for(e=t.child,n=lr(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=lr(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function E_(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Bf(e)))}function QC(e,t,n){switch(t.tag){case 3:Cf(t,t.stateNode.containerInfo),Zr(t,tn,e.memoizedState.cache),to();break;case 27:case 5:Vg(t);break;case 4:Cf(t,t.stateNode.containerInfo);break;case 10:Zr(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,r0(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return na(t),t.flags|=128,null;i=eo(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?yb(e,t,n):(na(t),e=pr(e,t,n),e!==null?e.sibling:null)}na(t);break;case 19:if(t.flags&128)return m0(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(eo(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return m0(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),rc(t,bn.current),i)break;return null;case 22:return t.lanes=0,vb(e,t,n,t.pendingProps);case 24:Zr(t,tn,e.memoizedState.cache)}return pr(e,t,n)}function xb(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)en=!0;else{if(!E_(e,n)&&(t.flags&128)===0)return en=!1,QC(e,t,n);en=(e.flags&131072)!==0}else en=!1,Wt&&(t.flags&1048576)!==0&&T1(t,nc,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=Wa(t.elementType),t.type=e,typeof e=="function")i_(e)?(i=ao(e,i),t.tag=1,t=XS(null,t,e,i,n)):(t.tag=0,t=h0(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===X0){t.tag=11,t=FS(null,t,e,i,n);break t}else if(s===W0){t.tag=14,t=HS(null,t,e,i,n);break t}else if(s===Cs){t.tag=10,t.type=e,t=ZS(null,t,n);break t}}throw t=Hg(e)||e,Error(j(306,t,""))}}return t;case 0:return h0(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=ao(i,t.pendingProps),XS(e,t,i,s,n);case 3:t:{if(Cf(t,t.stateNode.containerInfo),e===null)throw Error(j(387));i=t.pendingProps;var r=t.memoizedState;s=r.element,n0(e,t),Wu(t,i,null,n);var a=t.memoizedState;if(i=a.cache,Zr(t,tn,i),i!==r.cache&&t0(t,[tn],n,!0),Xu(),i=a.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:a.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=WS(e,t,i,n);break t}else if(i!==s){s=Wi(Error(j(424)),t),ic(s),t=WS(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,be=Yi(e.firstChild),gn=t,Wt=!0,$r=null,qi=!0,n=D1(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(to(),i===s){t=pr(e,t,n);break t}an(e,t,i,n)}t=t.child}return t;case 26:return Vo(e,t),e===null?(n=SM(t.type,null,t.pendingProps,null))?t.memoizedState=n:Wt||(t.stateNode=uT(t.type,t.pendingProps,jr.current,t)):t.memoizedState=SM(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Vg(t),e===null&&Wt&&(i=t.stateNode=yT(t.type,t.pendingProps,jr.current),gn=t,qi=!0,s=be,pa(t.type)?(H0=s,be=Yi(i.firstChild)):be=s),an(e,t,t.pendingProps.children,n),Vo(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Wt&&((s=i=be)&&(i=k3(i,t.type,t.pendingProps,qi),i!==null?(t.stateNode=i,gn=t,be=Yi(i.firstChild),qi=!1,s=!0):s=!1),s||ua(t)),Vg(t),s=t.type,r=t.pendingProps,a=e!==null?e.memoizedProps:null,i=r.children,P0(s,r)?i=null:a!==null&&P0(s,a)&&(t.flags|=32),t.memoizedState!==null&&(s=f_(e,t,HC,null,null,n),bl._currentValue=s),Vo(e,t),an(e,t,i,n),t.child;case 6:return e===null&&Wt&&((e=n=be)&&(n=X3(n,t.pendingProps,qi),n!==null?(t.stateNode=n,gn=t,be=null,e=!0):e=!1),e||ua(t)),null;case 13:return yb(e,t,n);case 4:return Cf(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=so(t,null,i,n):an(e,t,i,n),t.child;case 11:return FS(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Vo(e,t),an(e,t,i,n),t.child;case 8:return an(e,t,t.pendingProps.children,n),t.child;case 12:return an(e,t,t.pendingProps.children,n),t.child;case 10:return ZS(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,no(t),s=Sn(s),i=i(s),t.flags|=1,an(e,t,i,n),t.child;case 14:return HS(e,t,t.type,t.pendingProps,n);case 15:return _b(e,t,t.type,t.pendingProps,n);case 19:return m0(e,t,n);case 31:return JC(e,t,n);case 22:return vb(e,t,n,t.pendingProps);case 24:return no(t),i=Sn(tn),e===null?(s=a_(),s===null&&(s=_e,r=r_(),s.pooledCache=r,r.refCount++,r!==null&&(s.pooledCacheLanes|=n),s=r),t.memoizedState={parent:i,cache:s},l_(t),Zr(t,tn,s)):((e.lanes&n)!==0&&(n0(e,t),Wu(t,null,null,n),Xu()),s=e.memoizedState,r=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Zr(t,tn,i)):(i=r.cache,Zr(t,tn,i),i!==s.cache&&t0(t,[tn],n,!0))),an(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:Wt&&cd(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Vo(e,t),an(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(j(156,t.tag))}function rr(e){e.flags|=4}function Sg(e,t,n,i,s){var r;if((r=(e.mode&32)!==0)&&(r=n===null?TM(t,i):TM(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(Jb())e.flags|=8192;else throw ja=zf,o_}else e.flags&=-16777217}function JS(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!bT(t))if(Jb())e.flags|=8192;else throw ja=zf,o_}function tf(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?WM():536870912,e.lanes|=t,_l|=t)}function Du(e,t){if(!Wt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Me(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function jC(e,t,n){var i=t.pendingProps;switch(s_(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Me(t),null;case 1:return Me(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),ur(tn),dl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ho(t)?rr(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,gg())),Me(t),null;case 26:var s=t.type,r=t.memoizedState;return e===null?(rr(t),r!==null?(Me(t),JS(t,r)):(Me(t),Sg(t,s,null,i,n))):r?r!==e.memoizedState?(rr(t),Me(t),JS(t,r)):(Me(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&rr(t),Me(t),Sg(t,s,e,i,n)),null;case 27:if(Df(t),n=jr.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&rr(t);else{if(!i){if(t.stateNode===null)throw Error(j(166));return Me(t),t.subtreeFlags&=-33554433,null}e=Os.current,Ho(t)?MS(t,e):(e=yT(s,i,n),t.stateNode=e,rr(t))}return Me(t),t.subtreeFlags&=-33554433,null;case 5:if(Df(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&rr(t);else{if(!i){if(t.stateNode===null)throw Error(j(166));return Me(t),t.subtreeFlags&=-33554433,null}if(r=Os.current,Ho(t))MS(t,r);else{var a=uc(jr.current);switch(r){case 1:r=a.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:r=a.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":r=a.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":r=a.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":r=a.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof i.is=="string"?a.createElement("select",{is:i.is}):a.createElement("select"),i.multiple?r.multiple=!0:i.size&&(r.size=i.size);break;default:r=typeof i.is=="string"?a.createElement(s,{is:i.is}):a.createElement(s)}}r[xn]=t,r[ri]=i;t:for(a=t.child;a!==null;){if(a.tag===5||a.tag===6)r.appendChild(a.stateNode);else if(a.tag!==4&&a.tag!==27&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break t;for(;a.sibling===null;){if(a.return===null||a.return===t)break t;a=a.return}a.sibling.return=a.return,a=a.sibling}t.stateNode=r;t:switch(Tn(r,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&rr(t)}}return Me(t),t.subtreeFlags&=-33554433,Sg(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&rr(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(j(166));if(e=jr.current,Ho(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=gn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[xn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||oT(e.nodeValue,n)),e||ua(t,!0)}else e=uc(e).createTextNode(i),e[xn]=t,t.stateNode=e}return Me(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Ho(t),n!==null){if(e===null){if(!i)throw Error(j(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(557));e[xn]=t}else to(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Me(t),e=!1}else n=gg(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(mi(t),t):(mi(t),null);if((t.flags&128)!==0)throw Error(j(558))}return Me(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Ho(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(j(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(j(317));s[xn]=t}else to(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Me(t),s=!1}else s=gg(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(mi(t),t):(mi(t),null)}return mi(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),tf(t,t.updateQueue),Me(t),null);case 4:return dl(),e===null&&U_(t.stateNode.containerInfo),t.flags|=67108864,Me(t),null;case 10:return ur(t.type),Me(t),null;case 19:if(c_(t),i=t.memoizedState,i===null)return Me(t),null;if(s=(t.flags&128)!==0,r=i.rendering,r===null)if(s)Du(i,!1);else{if(We!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=Hf(e),r!==null){for(t.flags|=128,Du(i,!1),e=r.updateQueue,t.updateQueue=e,tf(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)M1(n,e),n=n.sibling;return rc(t,bn.current&1|2),Wt&&ar(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&vi()>Kf&&(t.flags|=128,s=!0,Du(i,!1),t.lanes=4194304)}else{if(!s)if(e=Hf(r),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,tf(t,e),Du(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!r.alternate&&!Wt)return Me(t),null}else 2*vi()-i.renderingStartTime>Kf&&n!==536870912&&(t.flags|=128,s=!0,Du(i,!1),t.lanes=4194304);i.isBackwards?(r.sibling=t.child,t.child=r):(e=i.last,e!==null?e.sibling=r:t.child=r,i.last=r)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=vi(),e.sibling=null,r=bn.current,r=s?r&1|2:r&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||Wt?rc(t,r):(n=r,Te(En,t),Te(bn,n),On===null&&(On=t)),Wt&&ar(t,i.treeForkCount),e}return Me(t),null;case 22:case 23:return mi(t),u_(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Me(t),t.subtreeFlags&6&&(t.flags|=8192)):Me(t),n=t.updateQueue,n!==null&&tf(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&Mn(Qa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ur(tn),Me(t),null;case 25:return null;case 30:return t.flags|=33554432,Me(t),null}throw Error(j(156,t.tag))}function $C(e,t){switch(s_(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ur(tn),dl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Df(t),null;case 31:if(t.memoizedState!==null){if(mi(t),t.alternate===null)throw Error(j(340));to()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(mi(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(j(340));to()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return c_(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return dl(),null;case 10:return ur(t.type),null;case 22:case 23:return mi(t),u_(),e!==null&&Mn(Qa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ur(tn),null;case 25:return null;default:return null}}function Sb(e,t){switch(s_(t),t.tag){case 3:ur(tn),dl();break;case 26:case 27:case 5:Df(t);break;case 4:dl();break;case 31:t.memoizedState!==null&&mi(t);break;case 13:mi(t);break;case 19:c_(t);break;case 10:ur(t.type);break;case 22:case 23:mi(t),u_(),e!==null&&Mn(Qa);break;case 24:ur(tn)}}function Mc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var r=n.create,a=n.inst;i=r(),a.destroy=i}n=n.next}while(n!==s)}}catch(o){fe(t,t.return,o)}}function ha(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var r=s.next;i=r;do{if((i.tag&e)===e){var a=i.inst,o=a.destroy;if(o!==void 0){a.destroy=void 0,s=t;var l=n,u=o;try{u()}catch(c){fe(s,l,c)}}}i=i.next}while(i!==r)}}catch(c){fe(t,t.return,c)}}function Mb(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{L1(t,n)}catch(i){fe(e,e.return,i)}}}function bb(e,t,n){n.props=ao(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){fe(e,t,i)}}function ws(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,r=hr(e.memoizedProps,s);(s.ref===null||s.ref.name!==r)&&(s.ref=dT(r)),i=s.ref;break;case 7:if(e.stateNode===null){var a=new bi(e);si(e.child,!1,G3,a,void 0,void 0),e.stateNode=a}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){fe(e,t,o)}}function yn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){fe(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){fe(e,t,s)}else n.current=null}function Wf(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)_T(e.stateNode,t[n])}function KS(e){for(var t=e.return;t!==null&&(w_(t)&&_T(e.stateNode,t.stateNode),!A_(t));)t=t.return}function Zu(e){for(var t=e.return;t!==null&&(w_(t)&&V3(e.stateNode,t.stateNode),!A_(t));)t=t.return}function A_(e){return e.tag===5||e.tag===3||e.tag===27}function w_(e){return e&&e.tag===7&&e.stateNode!==null}function g0(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){fe(e,e.return,s)}}function Mg(e,t,n){try{var i=e.stateNode;b3(i,e.type,n,t),i[ri]=t}catch(s){fe(e,e.return,s)}}function Tb(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&pa(e.type)||e.tag===4}function bg(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||Tb(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&pa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function _0(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Ds)),Wf(e,i),ie=!0;else if(s!==4&&(s===27&&(Wf(e,i),i=null,pa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(_0(e,t,n,i),e=e.sibling;e!==null;)_0(e,t,n,i),e=e.sibling}function qf(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),Wf(e,i),ie=!0;else if(s!==4&&(s===27&&(Wf(e,i),i=null,pa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(qf(e,t,n,i),e=e.sibling;e!==null;)qf(e,t,n,i),e=e.sibling}function Eb(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);Tn(t,i,n),t[xn]=e,t[ri]=n}catch(r){fe(e,e.return,r)}}var Yf=!1,gi=null;function QS(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(Yf=!0)}var Rs=null;function jS(){var e=Rs;return Rs=null,e}var ei=0;function Cl(e,t,n,i,s){return ei=0,Ab(e.child,t,n,i,s)}function Ab(e,t,n,i,s){for(var r=!1;e!==null;){if(e.tag===5){var a=e.stateNode;if(i!==null){var o=B0(a);i.push(o),o.view&&(r=!0)}else r||B0(a).view&&(r=!0);Yf=!0,cT(a,ei===0?t:t+"_"+ei,n),ei++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||Ab(e.child,t,n,i,s)&&(r=!0));e=e.sibling}return r}function Is(e,t){for(;e!==null;)e.tag===5?hT(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Is(e.child,t)),e=e.sibling}function yf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(yf(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(j(544));var n=t.name;t=_r(t.default,t.share),t!=="none"&&(Cl(e,n,t,null,!1)||Is(e.child,!1))}e=e.sibling}}function v0(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=hr(i,n),r=_r(i.default,n.paired?i.share:i.enter);r!=="none"?Cl(e,s,r,null,!1)?(yf(e),n.paired||t||vl(e,i.onEnter)):Is(e.child,!1):yf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)v0(e,t),e=e.sibling;else yf(e)}function y0(e){if(gi!==null&&gi.size!==0){var t=gi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var r=_r(n.default,n.share);if(r!=="none"&&(Cl(e,i,r,null,!1)?(r=e.stateNode,s.paired=r,r.paired=s,vl(e,n.onShare)):Is(e.child,!1)),t.delete(i),t.size===0)break}}}y0(e)}e=e.sibling}}}function x0(e){if(e.tag===30){var t=e.memoizedProps,n=hr(t,e.stateNode),i=gi!==null?gi.get(n):void 0,s=_r(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Cl(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,gi.delete(n),vl(e,t.onShare)):vl(e,t.onExit):Is(e.child,!1)),gi!==null&&y0(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)x0(e),e=e.sibling;else gi!==null&&y0(e)}function wb(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=hr(t,e.stateNode);t=_r(t.default,t.update),e.flags&=-5,t!=="none"&&Cl(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&wb(e);e=e.sibling}}function S0(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Is(e.child,!1))}S0(e)}e=e.sibling}}function xf(e){if(e.tag===30)e.stateNode.paired=null,Is(e.child,!1),S0(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)xf(e),e=e.sibling;else S0(e)}function Rb(e){for(e=e.child;e!==null;)e.tag===30?Is(e.child,!1):(e.subtreeFlags&33554432)!==0&&Rb(e),e=e.sibling}function R_(e,t,n,i,s,r,a){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(r!==null&&ei<r.length){var u=r[ei],c=B0(l);(u.view||c.view)&&(o=!0);var d;if(d=(e.flags&4)===0)if(c.clip)d=!0;else{d=u.rect;var h=c.rect;d=d.y!==h.y||d.x!==h.x||d.height!==h.height||d.width!==h.width}d&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&cT(l,ei===0?n:n+"_"+ei,s),o&&(e.flags&4)!==0||(Rs===null&&(Rs=[]),Rs.push(l,ei===0?i:i+"_"+ei,t.memoizedProps)),ei++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&a?e.flags|=t.flags&32:R_(e,t.child,n,i,s,r,a)&&(o=!0));t=t.sibling}return o}function Cb(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=hr(n,i),r=_r(n.default,n.update);if(t){i=i.clones;var a=i===null?null:i.map(C3)}else a=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;ei=0,s=R_(i,o,s,s,r,a,!1),(e.flags&4)!==0&&s&&(t||vl(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Cb(e,t);e=e.sibling}}var dn=!1,oe=!1,Ts=!1,Tg=!1,$S=typeof WeakSet=="function"?WeakSet:Set,pn=null,Es=!1,zu=!1,Zf=!1,M0=!1;function t3(e,t,n){if(e=e.containerInfo,U0=Tl,e=p1(e),t_(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var r=s.anchorOffset,a=s.focusNode;s=s.focusOffset;try{i.nodeType,a.nodeType}catch{i=null;break t}var o=0,l=-1,u=-1,c=0,d=0,h=e,p=null;e:for(;;){for(var v;h!==i||r!==0&&h.nodeType!==3||(l=o+r),h!==a||s!==0&&h.nodeType!==3||(u=o+s),h.nodeType===3&&(o+=h.nodeValue.length),(v=h.firstChild)!==null;)p=h,h=v;for(;;){if(h===e)break e;if(p===i&&++c===r&&(l=o),p===a&&++d===s&&(u=o),(v=h.nextSibling)!==null)break;h=p,p=h.parentNode}h=v}i=l===-1||u===-1?null:{start:l,end:u}}else i=null}i=i||{start:0,end:0}}else i=null;for(I0={focusedElem:e,selectionRange:i},Tl=!1,n=(n&335544064)===n,pn=t,t=n?9270:1024;pn!==null;){if(e=pn,n&&(i=e.deletions,i!==null))for(r=0;r<i.length;r++)n&&x0(i[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&QS(e),ef(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&x0(i),ef(n);continue}else if(i!==null&&i.memoizedState!==null){n&&QS(e),ef(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,pn=i):(n&&wb(e),ef(n))}}gi=null}function ef(e){for(;pn!==null;){var t=pn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var r=t.stateNode;try{var a=ao(t.type,s);n=r.getSnapshotBeforeUpdate(a,i),r.__reactInternalSnapshotBeforeUpdate=n}catch(o){fe(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)z0(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":z0(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=hr(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=_r(s.default,s.update),s!=="none"&&Cl(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(j(163))}if(i=t.sibling,i!==null){i.return=t.return,pn=i;break}pn=t.return}}function Db(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:As(e,n),i&4&&Mc(5,n);break;case 1:if(As(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(a){fe(n,n.return,a)}else{var s=ao(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(a){fe(n,n.return,a)}}i&64&&Mb(n),i&512&&ws(n,n.return);break;case 3:if(As(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{L1(e,t)}catch(a){fe(n,n.return,a)}}break;case 27:t===null&&i&4&&Eb(n);case 26:case 5:As(e,n),t===null&&i&4&&g0(n),i&512&&ws(n,n.return);break;case 12:As(e,n);break;case 31:As(e,n),i&4&&Ub(e,n);break;case 13:As(e,n),i&4&&Ib(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=f3.bind(null,n),W3(e,n))));break;case 22:if(i=n.memoizedState!==null||dn,!i){var r=t!==null&&t.memoizedState!==null||oe;t=dn,s=oe,dn=i,(oe=r)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),ls(e,n,i)):As(e,n),dn=t,oe=s}break;case 30:As(e,n),i&512&&ws(n,n.return);break;case 7:i&512&&ws(n,n.return);default:As(e,n)}}function b0(e,t){for(e=e.child;e!==null;)Nb(e,t),e=e.sibling}function Nb(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,r=e.memoizedProps.style,a=r!=null&&r.hasOwnProperty("display")?r.display:null;s.style.display=a==null||typeof a=="boolean"?"":(""+a).trim()}}catch(l){fe(e,e.return,l)}T0(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ie=!0}catch(l){fe(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?mM(o,!0):mM(e.stateNode,!1)}catch(l){fe(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&b0(e,t);break;default:b0(e,t)}}function T0(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:Nb(n,i);break t;case 22:n.memoizedState===null&&T0(n,i);break t;default:T0(n,i)}}e=e.sibling}}function Lb(e){var t=e.alternate;t!==null&&(e.alternate=null,Lb(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&sd(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Oe=null,$n=!1;function os(e,t,n){for(n=n.child;n!==null;)Ob(e,t,n),n=n.sibling}function Ob(e,t,n){if(yi&&typeof yi.onCommitFiberUnmount=="function")try{yi.onCommitFiberUnmount(mc,n)}catch{}switch(n.tag){case 26:oe||yn(n,t),os(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!oe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:oe||yn(n,t),Zu(n);var i=Oe,s=$n;pa(n.type)&&(Oe=n.stateNode,$n=!1),os(e,t,n),xT(n.stateNode,n.type,n.memoizedProps),Oe=i,$n=s;break;case 5:oe||yn(n,t),Zu(n);case 6:if(n.tag===6&&Zu(n),i=Oe,s=$n,Oe=null,os(e,t,n),Oe=i,$n=s,Oe!==null)if($n)try{(Oe.nodeType===9?Oe.body:Oe.nodeName==="HTML"?Oe.ownerDocument.body:Oe).removeChild(n.stateNode),ie=!0}catch(r){fe(n,t,r)}else try{Oe.removeChild(n.stateNode),ie=!0}catch(r){fe(n,t,r)}break;case 18:Oe!==null&&($n?(e=Oe,pM(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),El(e)):pM(Oe,n.stateNode));break;case 4:i=Oe,s=$n,Oe=n.stateNode.containerInfo,$n=!0,os(e,t,n),Oe=i,$n=s;break;case 0:case 11:case 14:case 15:ha(2,n,t),oe||ha(4,n,t),os(e,t,n);break;case 1:oe||(yn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&bb(n,t,i)),os(e,t,n);break;case 21:os(e,t,n);break;case 22:oe=(i=oe)||n.memoizedState!==null,os(e,t,n),oe=i;break;case 30:yn(n,t),os(e,t,n);break;case 7:oe||yn(n,t),os(e,t,n);break;default:os(e,t,n)}}function Ub(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{El(e)}catch(n){fe(t,t.return,n)}}}function Ib(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{El(e)}catch(n){fe(t,t.return,n)}}function e3(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new $S),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new $S),t;default:throw Error(j(435,e.tag))}}function nf(e,t){var n=e3(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=d3.bind(null,e,i);i.then(s,s)}})}function Wn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var r=i[s],a=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(pa(l.type)){Oe=l.stateNode,$n=!1;break t}break;case 5:Oe=l.stateNode,$n=!1;break t;case 3:case 4:Oe=l.stateNode.containerInfo,$n=!0;break t}l=l.return}if(Oe===null)throw Error(j(160));Ob(a,o,r),Oe=null,$n=!1,a=r.alternate,a!==null&&(a.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Pb(t,e,n),t=t.sibling}var us=null;function Pb(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var r=0;r<i.length;r++){var a=i[r];a.ref.impl=a.nextImpl}Wn(t,e,n),qn(e),s&4&&(ha(3,e,e.return),Mc(3,e),ha(5,e,e.return));break;case 1:Wn(t,e,n),qn(e),s&512&&(oe||i===null||yn(i,i.return)),s&64&&dn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(r=us,Wn(t,e,n),qn(e),s&512&&(oe||i===null||yn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(dn)e.stateNode=uT(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=r.ownerDocument||r;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[vc]||i[xn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),Tn(i,t,n),i[xn]=e,mn(i),t=i;break t;case"link":if(r=bM("link","href",s).get(t+(n.href||""))){for(a=0;a<r.length;a++)if(i=r[a],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(a,1);break e}}i=s.createElement(t),Tn(i,t,n),s.head.appendChild(i);break;case"meta":if(r=bM("meta","content",s).get(t+(n.content||""))){for(a=0;a<r.length;a++)if(i=r[a],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(a,1);break e}}i=s.createElement(t),Tn(i,t,n),s.head.appendChild(i);break;default:throw Error(j(468,t))}i[xn]=e,mn(i),t=i}e.stateNode=t}else dn||G0(r,e.type,e.stateNode);else e.stateNode=MM(r,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||oe||t.parentNode.removeChild(t)):s.count--,n===null?dn||G0(r,e.type,e.stateNode):MM(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&Mg(e,e.memoizedProps,i.memoizedProps);break;case 27:Wn(t,e,n),qn(e),s&512&&(oe||i===null||yn(i,i.return)),i!==null&&s&4&&Mg(e,e.memoizedProps,i.memoizedProps);break;case 5:if(r=Ts,Ts=!1,Wn(t,e,n),Ts=r,qn(e),s&512&&(oe||i===null||yn(i,i.return)),e.flags&32){t=e.stateNode;try{ml(t,""),ie=!0}catch(c){fe(e,e.return,c)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,Mg(e,t,i!==null?i.memoizedProps:t)),s&1024&&(Tg=!0);break;case 6:if(Wn(t,e,n),qn(e),s&4){if(e.stateNode===null)throw Error(j(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ie=!0}catch(c){fe(e,e.return,c)}}break;case 3:if(ie=!1,Tf=null,r=us,us=cc(t.containerInfo),Wn(t,e,n),us=r,qn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{El(t.containerInfo)}catch(c){fe(e,e.return,c)}Tg&&(Tg=!1,Bb(e)),ie=!1;break;case 4:s=Ts,Ts=dn,i=rS(),r=us,us=cc(e.stateNode.containerInfo),Wn(t,e,n),qn(e),us=r,ie&&zu&&(Zf=!0),ie=i,Ts=s;break;case 12:Wn(t,e,n),qn(e);break;case 31:Wn(t,e,n),qn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,nf(e,t)));break;case 13:Wn(t,e,n),qn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(_d=vi()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,nf(e,t)));break;case 22:r=e.memoizedState!==null,a=i!==null&&i.memoizedState!==null;var o=dn,l=oe,u=Ts;dn=o||r,Ts=u||r,oe=l||a,Wn(t,e,n),oe=l,Ts=u,dn=o,qn(e),s&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||i===null||a||dn||oe||(t=a||oe,n=dn,i=oe,dn=r||dn,oe=t,Vr(e,2),dn=n,oe=i),!r&&Ts||b0(e,r)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,nf(e,n))));break;case 19:Wn(t,e,n),qn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,nf(e,t)));break;case 30:s&512&&(oe||i===null||yn(i,i.return)),s=rS(),r=zu,a=(n&335544064)===n,o=e.memoizedProps,zu=a&&_r(o.default,o.update)!=="none",Wn(t,e,n),qn(e),a&&i!==null&&ie&&(e.flags|=4),zu=r,ie=s;break;case 21:break;case 7:s&512&&(oe||i===null||yn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:Wn(t,e,n),qn(e)}}function qn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(Tb(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(w_(s)){var r=s.stateNode;i===null?i=[r]:i.push(r)}if(A_(s))break;s=s.return}var a=i;if(n==null)throw Error(j(160));switch(n.tag){case 27:var o=n.stateNode,l=bg(e);qf(e,l,o,a);break;case 5:var u=n.stateNode;n.flags&32&&(ml(u,""),n.flags&=-33);var c=bg(e);qf(e,c,u,a);break;case 3:case 4:var d=n.stateNode.containerInfo,h=bg(e);_0(e,h,d,a);break;default:throw Error(j(161))}}catch(p){fe(e,e.return,p)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Bb(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Bb(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,Tl=!0,t.reset(),Tl=!1),e=e.sibling}}function Go(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)zb(t,e),t=t.sibling;else Cb(t,!1)}function zb(e,t){var n=e.alternate;if(n===null)v0(e,!1);else switch(e.tag){case 3:if(M0=Es=!1,jS(),Go(t,e),!Es&&!Zf){if(e=Rs,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];hT(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),M0=!0}Rs=null;break;case 5:Go(t,e);break;case 4:i=Es,Es=!1,Go(t,e),Es&&(Zf=!0),Es=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?v0(e,!1):Go(t,e));break;case 30:i=Es,s=jS(),Es=!1,Go(t,e),Es&&(e.flags|=4);var r=e.memoizedProps,a=e.stateNode;t=hr(r,a),a=hr(n.memoizedProps,a);var o=_r(r.default,r.update);o==="none"?t=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,ei=0,t=R_(e,n,t,a,o,r,!0),ei!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(vl(e,e.memoizedProps.onUpdate),Rs=s):s!==null&&(s.push.apply(s,Rs),Rs=s),Es=(e.flags&32)!==0?!0:i;break;default:Go(t,e)}}function As(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Db(e,t.alternate,t),t=t.sibling}function Vr(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:ha(4,n,n.return),Vr(n,i);break;case 1:yn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&bb(n,n.return,s),Vr(n,i);break;case 27:(i&2)!==0&&xT(n.stateNode,n.type,n.memoizedProps);case 5:yn(n,n.return),n.tag!==5&&n.tag!==27||Zu(n),Vr(n,i);break;case 6:Zu(n);break;case 26:yn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||oe||s.parentNode.removeChild(s),Vr(n,i);break;case 22:n.memoizedState===null&&Vr(n,i);break;case 30:yn(n,n.return),Vr(n,i);break;case 7:yn(n,n.return);default:Vr(n,i)}e=e.sibling}}function ls(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,r=t,a=r.flags,o=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:ls(s,r,n),Mc(4,r);break;case 1:if(ls(s,r,n),i=r,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(c){fe(i,i.return,c)}if(i=r,s=i.updateQueue,s!==null){var l=i.stateNode;try{var u=s.shared.hiddenCallbacks;if(u!==null)for(s.shared.hiddenCallbacks=null,s=0;s<u.length;s++)N1(u[s],l)}catch(c){fe(i,i.return,c)}}o&&a&64&&Mb(r),ws(r,r.return);break;case 27:(n&2)!==0&&Eb(r);case 5:r.tag!==5&&r.tag!==27||KS(r),ls(s,r,n),o&&i===null&&a&4&&g0(r),ws(r,r.return);break;case 6:KS(r);break;case 26:l=r.stateNode,r.memoizedState!==null||l===null||dn||G0(cc(l.ownerDocument),r.type,l),ls(s,r,n),o&&i===null&&a&4&&g0(r),ws(r,r.return);break;case 12:ls(s,r,n);break;case 31:ls(s,r,n),o&&a&4&&Ub(s,r);break;case 13:ls(s,r,n),o&&a&4&&Ib(s,r);break;case 22:r.memoizedState===null&&ls(s,r,n),ws(r,r.return);break;case 30:ls(s,r,n),ws(r,r.return);break;case 7:ws(r,r.return);default:ls(s,r,n)}t=t.sibling}}function C_(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&xc(n))}function D_(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&xc(e))}function Hi(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)Fb(e,t,n,i),t=t.sibling;else s&&Rb(t)}function Fb(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&xf(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:Hi(e,t,n,i),r&2048&&Mc(9,t);break;case 1:Hi(e,t,n,i);break;case 3:Hi(e,t,n,i),s&&M0&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&xc(r)));break;case 12:if(r&2048){Hi(e,t,n,i),r=t.stateNode;try{var a=t.memoizedProps,o=a.id,l=a.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(u){fe(t,t.return,u)}}else Hi(e,t,n,i);break;case 31:Hi(e,t,n,i);break;case 13:Hi(e,t,n,i);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&xf(o),a._visibility&2?Hi(e,t,n,i):Ju(e,t)):(s&&o!==null&&o.memoizedState!==null&&xf(t),a._visibility&2?Hi(e,t,n,i):(a._visibility|=2,ko(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),r&2048&&C_(o,t);break;case 24:Hi(e,t,n,i),r&2048&&D_(t.alternate,t);break;case 30:s&&(r=t.alternate,r!==null&&(Is(r.child,!0),Is(t.child,!0))),Hi(e,t,n,i);break;default:Hi(e,t,n,i)}}function ko(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,a=t,o=n,l=i,u=a.flags;switch(a.tag){case 0:case 11:case 15:ko(r,a,o,l,s),Mc(8,a);break;case 23:break;case 22:var c=a.stateNode;a.memoizedState!==null?c._visibility&2?ko(r,a,o,l,s):Ju(r,a):(c._visibility|=2,ko(r,a,o,l,s)),s&&u&2048&&C_(a.alternate,a);break;case 24:ko(r,a,o,l,s),s&&u&2048&&D_(a.alternate,a);break;default:ko(r,a,o,l,s)}t=t.sibling}}function Ju(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:Ju(n,i),s&2048&&C_(i.alternate,i);break;case 24:Ju(n,i),s&2048&&D_(i.alternate,i);break;default:Ju(n,i)}t=t.sibling}}var qa=8192;function ka(e,t,n){if(e.subtreeFlags&qa)for(e=e.child;e!==null;)Hb(e,t,n),e=e.sibling}function Hb(e,t,n){switch(e.tag){case 26:ka(e,t,n),e.flags&qa&&(e.memoizedState!==null?r2(n,us,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&EM(n,e)));break;case 5:ka(e,t,n),e.flags&qa&&(e=e.stateNode,(t&335544128)===t&&EM(n,e));break;case 3:case 4:var i=us;us=cc(e.stateNode.containerInfo),ka(e,t,n),us=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=qa,qa=16777216,ka(e,t,n),qa=i):ka(e,t,n));break;case 30:if((e.flags&qa)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,gi===null&&(gi=new Map),gi.set(i,s)}ka(e,t,n);break;default:ka(e,t,n)}}function Gb(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Nu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];pn=i,kb(i,e)}Gb(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Vb(e),e=e.sibling}function Vb(e){switch(e.tag){case 0:case 11:case 15:Nu(e),e.flags&2048&&ha(9,e,e.return);break;case 3:Nu(e);break;case 12:Nu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Sf(e)):Nu(e);break;default:Nu(e)}}function Sf(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];pn=i,kb(i,e)}Gb(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ha(8,t,t.return),Sf(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Sf(t));break;default:Sf(t)}e=e.sibling}}function kb(e,t){for(;pn!==null;){var n=pn;switch(n.tag){case 0:case 11:case 15:ha(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:xc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,pn=i;else t:for(n=e;pn!==null;){i=pn;var s=i.sibling,r=i.return;if(Lb(i),i===n){pn=null;break t}if(s!==null){s.return=r,pn=s;break t}pn=r}}}var n3={getCacheForType:function(e){var t=Sn(tn),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Sn(tn).controller.signal}},i3=typeof WeakMap=="function"?WeakMap:Map,re=0,_e=null,Jt=null,$t=0,ce=0,di=null,Jr=!1,Dl=!1,N_=!1,mr=0,We=0,fa=0,$a=0,Jf=0,_i=0,_l=0,Ku=null,ti=null,E0=!1,_d=0,Xb=0,Kf=1/0,Qf=null,sa=null,Be=0,hs=null,oo=null,Us=0,A0=0,w0=null,Wb=null,cl=null,hl=null,fl=null,Qu=0,Mf=null;function Si(){return(re&2)!==0&&$t!==0?$t&-$t:Ot.T!==null?O_():JM()}function qb(){if(_i===0)if(($t&536870912)===0||Wt){var e=kh;kh<<=1,(kh&3932160)===0&&(kh=262144),_i=e}else _i=536870912;return e=En.current,e!==null&&(e.flags|=32),_i}function vl(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=dT(hr(e.memoizedProps,n))),hl===null&&(hl=[]),hl.push(t.bind(null,i))}}function ii(e,t,n){(e===_e&&(ce===2||ce===9)||e.cancelPendingCommit!==null)&&(yl(e,0),Kr(e,$t,_i,!1)),_c(e,n),((re&2)===0||e!==_e)&&(e===_e&&((re&2)===0&&($a|=n),We===4&&Kr(e,$t,_i,!1)),Bs(e))}function Yb(e,t,n){if((re&6)!==0)throw Error(j(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||gc(e,t),s=i?a3(e,t):Eg(e,t,!0),r=i;do{if(s===0){Dl&&!i&&Kr(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!s3(n)){s=Eg(e,t,!1),r=!1;continue}if(s===2){if(r=t,e.errorRecoveryDisabledLanes&r)var a=0;else a=e.pendingLanes&-536870913,a=a!==0?a:a&536870912?536870912:0;if(a!==0){t=a;t:{var o=e;s=Ku;var l=o.current.memoizedState.isDehydrated;if(l&&(yl(o,a).flags|=256),a=Eg(o,a,!1),a!==2&&a!==6){if(N_&&!l){o.errorRecoveryDisabledLanes|=r,$a|=r,s=4;break t}r=ti,ti=s,r!==null&&(ti===null?ti=r:ti.push.apply(ti,r))}s=a}if(r=!1,s!==2)continue}}if(s===1){yl(e,0),Kr(e,t,0,!0);break}t:{switch(i=e,r=s,r){case 0:case 1:throw Error(j(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Kr(i,t,_i,!Jr);break t;case 2:ti=null;break;case 3:case 5:break;default:throw Error(j(329))}if((t&62914560)===t&&(s=_d+300-vi(),10<s)){if(Kr(i,t,_i,!Jr),id(i,0,!0)!==0)break t;Us=t,i.timeoutHandle=I_(tM.bind(null,i,n,ti,Qf,E0,t,_i,$a,_l,Jr,r,"Throttled",-0,0),s);break t}tM(i,n,ti,Qf,E0,t,_i,$a,_l,Jr,r,null,-0,0)}}break}while(!0);Bs(e)}function tM(e,t,n,i,s,r,a,o,l,u,c,d,h,p){e.timeoutHandle=-1;var v=t.subtreeFlags,y=(r&335544064)===r;if(d=null,(y||v&8192||(v&16785408)===16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ds},gi=null,Hb(t,r,d),y&&(v=d,y=e.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(v.count++,v.waitingForViewTransition=!0,v=hc.bind(v),y.finished.then(v,v))),v=(r&62914560)===r?_d-vi():(r&4194048)===r?Xb-vi():0,v=a2(d,v),v!==null)){Us=r,e.cancelPendingCommit=v(nM.bind(null,e,t,r,n,i,s,a,o,l,u,c,d,null,h,p)),Kr(e,r,a,!u);return}nM(e,t,r,n,i,s,a,o,l,u,c,d)}function s3(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],r=s.getSnapshot;s=s.value;try{if(!Mi(r(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Kr(e,t,n,i){t=XM(e,t),t&=~Jf,t&=~$a,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var r=31-xi(s),a=1<<r;i[r]=-1,s&=~a}n!==0&&qM(e,n,t)}function vd(){return(re&6)===0?(bc(0,!1),!1):!0}function L_(){if(Jt!==null){if(ce===0)var e=Jt.return;else e=Jt,or=fo=null,m_(e),ol=null,sc=0,e=Jt;for(;e!==null;)Sb(e.alternate,e),e=e.return;Jt=null}}function yl(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,A3(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Us=0,L_(),_e=e,Jt=n=lr(e.current,null),$t=t,ce=0,di=null,Jr=!1,Dl=gc(e,t),N_=!1,_l=_i=Jf=$a=fa=We=0,ti=Ku=null,E0=!1,mr=XM(e,t),ld(),n}function Zb(e,t){Ht=null,Ot.H=kf,t===Rl||t===hd?(t=wS(),ce=3):t===o_?(t=wS(),ce=4):ce=t===b_?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,di=t,Jt===null&&(We=1,Xf(e,Wi(t,e.current)))}function Jb(){var e=En.current;return e===null?!0:($t&4194048)===$t?On===null:($t&62914560)===$t||($t&536870912)!==0?e===On:!1}function Kb(){var e=Ot.H;return Ot.H=kf,e===null?kf:e}function Qb(){var e=Ot.A;return Ot.A=n3,e}function jf(){We=4,Jr||($t&4194048)!==$t&&En.current!==null||(Dl=!0),(fa&134217727)===0&&($a&134217727)===0||_e===null||Kr(_e,$t,_i,!1)}function Eg(e,t,n){var i=re;re|=2;var s=Kb(),r=Qb();(_e!==e||$t!==t)&&(Qf=null,yl(e,t)),t=!1;var a=We;t:do try{if(ce!==0&&Jt!==null){var o=Jt,l=di;switch(ce){case 8:L_(),a=6;break t;case 3:case 2:case 9:case 6:En.current===null&&(t=!0);var u=ce;if(ce=0,di=null,nl(e,o,l,u),n&&Dl){a=0;break t}break;default:u=ce,ce=0,di=null,nl(e,o,l,u)}}r3(),a=We;break}catch(c){Zb(e,c)}while(!0);return t&&e.shellSuspendCounter++,or=fo=null,re=i,Ot.H=s,Ot.A=r,Jt===null&&(_e=null,$t=0,ld()),a}function r3(){for(;Jt!==null;)jb(Jt)}function a3(e,t){var n=re;re|=2;var i=Kb(),s=Qb();_e!==e||$t!==t?(Qf=null,Kf=vi()+500,yl(e,t)):Dl=gc(e,t);t:do try{if(ce!==0&&Jt!==null){t=Jt;var r=di;e:switch(ce){case 1:ce=0,di=null,nl(e,t,r,1);break;case 2:case 9:if(AS(r)){ce=0,di=null,eM(t);break}t=function(){ce!==2&&ce!==9||_e!==e||(ce=7),Bs(e)},r.then(t,t);break t;case 3:ce=7;break t;case 4:ce=5;break t;case 7:AS(r)?(ce=0,di=null,eM(t)):(ce=0,di=null,nl(e,t,r,7));break;case 5:var a=null;switch(Jt.tag){case 26:a=Jt.memoizedState;case 5:case 27:var o=Jt;if(a?bT(a):o.stateNode.complete){ce=0,di=null;var l=o.sibling;if(l!==null)Jt=l;else{var u=o.return;u!==null?(Jt=u,yd(u)):Jt=null}break e}}ce=0,di=null,nl(e,t,r,5);break;case 6:ce=0,di=null,nl(e,t,r,6);break;case 8:L_(),We=6;break t;default:throw Error(j(462))}}o3();break}catch(c){Zb(e,c)}while(!0);return or=fo=null,Ot.H=i,Ot.A=s,re=n,Jt!==null?0:(_e=null,$t=0,ld(),We)}function o3(){for(;Jt!==null&&!TR();)jb(Jt)}function jb(e){var t=xb(e.alternate,e,mr);e.memoizedProps=e.pendingProps,t===null?yd(e):Jt=t}function eM(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=kS(n,t,t.pendingProps,t.type,void 0,$t);break;case 11:t=kS(n,t,t.pendingProps,t.type.render,t.ref,$t);break;case 5:m_(t);var i=t;i===gn&&(Wt?(Pf(i),i.tag===5&&i.stateNode!=null&&(be=i.stateNode)):(Pf(i),Wt=!0));default:Sb(n,t),t=Jt=M1(t,mr),t=xb(n,t,mr)}e.memoizedProps=e.pendingProps,t===null?yd(e):Jt=t}function nl(e,t,n,i){or=fo=null,m_(t),ol=null,sc=0;var s=t.return;try{if(ZC(e,s,t,n,$t)){We=1,Xf(e,Wi(n,e.current)),Jt=null;return}}catch(r){if(s!==null)throw Jt=s,r;We=1,Xf(e,Wi(n,e.current)),Jt=null;return}t.flags&32768?(Wt||i===1?e=!0:Dl||($t&536870912)!==0?e=!1:(Jr=e=!0,(i===2||i===9||i===3||i===6)&&(i=En.current,i!==null&&i.tag===13&&(i.flags|=16384))),$b(t,e)):yd(t)}function yd(e){var t=e;do{if((t.flags&32768)!==0){$b(t,Jr);return}e=t.return;var n=jC(t.alternate,t,mr);if(n!==null){Jt=n;return}if(t=t.sibling,t!==null){Jt=t;return}Jt=t=e}while(t!==null);We===0&&(We=5)}function $b(e,t){do{var n=$C(e.alternate,e);if(n!==null){n.flags&=32767,Jt=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Jt=e;return}Jt=e=n}while(e!==null);We=6,Jt=null}function nM(e,t,n,i,s,r,a,o,l,u,c,d){e.cancelPendingCommit=null;do xd();while(Be!==0);if((re&6)!==0)throw Error(j(327));if(t!==null){if(t===e.current)throw Error(j(177));e===_e&&(Jt=_e=null,$t=0),oo=t,hs=e,Us=n,w0=s,Wb=i,l3(e,t,n,a,o,l,d)}}function l3(e,t,n,i,s,r,a){var o=t.lanes|t.childLanes;if(A0=o,o|=e_,UR(e,n,o,i,s,r),hl=null,(n&335544064)===n?(fl=PC(e),i=10262):(fl=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,p3(Nf,function(){return N0(),null})):(e.callbackNode=null,e.callbackPriority=0),Yf=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Ot.T,Ot.T=null,s=ae.p,ae.p=2,r=re,re|=4;try{t3(e,t,n)}finally{re=r,ae.p=s,Ot.T=i}}Be=1,Yf?cl=L3(a,e.containerInfo,fl,R0,C0,c3,D0,N0,u3,null,null):(R0(),C0(),D0())}function u3(e){if(Be!==0){var t=hs.onRecoverableError;t(e,{componentStack:null})}}function c3(){Be===3&&(Be=0,zb(oo,hs),Be=4)}function R0(){if(Be===1){Be=0;var e=hs,t=oo,n=Us,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Ot.T,Ot.T=null;var s=ae.p;ae.p=2;var r=re;re|=4;try{zu=Zf=!1,Pb(t,e,n),n=I0;var a=p1(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(a!==o&&o&&o.ownerDocument&&d1(o.ownerDocument.documentElement,o)){if(l!==null&&t_(o)){var u=l.start,c=l.end;if(c===void 0&&(c=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(c,o.value.length);else{var d=o.ownerDocument||document,h=d&&d.defaultView||window;if(h.getSelection){var p=h.getSelection(),v=o.textContent.length,y=Math.min(l.start,v),g=l.end===void 0?y:Math.min(l.end,v);!p.extend&&y>g&&(a=g,g=y,y=a);var f=vS(o,y),m=vS(o,g);if(f&&m&&(p.rangeCount!==1||p.anchorNode!==f.node||p.anchorOffset!==f.offset||p.focusNode!==m.node||p.focusOffset!==m.offset)){var x=d.createRange();x.setStart(f.node,f.offset),p.removeAllRanges(),y>g?(p.addRange(x),p.extend(m.node,m.offset)):(x.setEnd(m.node,m.offset),p.addRange(x))}}}}for(d=[],p=o;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<d.length;o++){var S=d[o];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}Tl=!!U0,I0=U0=null}finally{re=r,ae.p=s,Ot.T=i}}e.current=t,Be=2}}function C0(){if(Be===2){Be=0;var e=hs,t=oo,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Ot.T,Ot.T=null;var i=ae.p;ae.p=2;var s=re;re|=4;try{Db(e,t.alternate,t)}finally{re=s,ae.p=i,Ot.T=n}}Be=3}}function D0(){if(Be===4||Be===3){Be=0;var e=cl;cl=null,ER();var t=hs,n=oo,i=Us,s=Wb,r=(i&335544064)===i?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?Be=5:(Be=0,oo=hs=null,tT(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(sa=null),Z0(i),n=n.stateNode,yi&&typeof yi.onCommitFiberRoot=="function")try{yi.onCommitFiberRoot(mc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Ot.T,r=ae.p,ae.p=2,Ot.T=null;try{for(var a=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];a(l.value,{componentStack:l.stack})}}finally{Ot.T=n,ae.p=r}}if(s=hl,a=fl,fl=null,s!==null&&(hl=null,a===null&&(a=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(a),n!==void 0&&e.finished.finally(n);(Us&3)!==0&&xd(),Bs(t),r=t.pendingLanes,(i&261930)!==0&&(r&42)!==0?t===Mf?Qu++:(Qu=0,Mf=t):(Qu=0,Mf=null),bc(0,!1)}}function tT(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,xc(t)))}function xd(){return cl!==null&&(cl.skipTransition(),cl=null),R0(),C0(),D0(),N0()}function N0(){if(Be!==5)return!1;var e=hs,t=A0;A0=0;var n=Z0(Us),i=Ot.T,s=ae.p;try{ae.p=32>n?32:n,Ot.T=null,n=w0,w0=null;var r=hs,a=Us;if(Be=0,oo=hs=null,Us=0,(re&6)!==0)throw Error(j(331));var o=re;if(re|=4,Vb(r.current),Fb(r,r.current,a,n),re=o,bc(0,!1),yi&&typeof yi.onPostCommitFiberRoot=="function")try{yi.onPostCommitFiberRoot(mc,r)}catch{}return!0}finally{ae.p=s,Ot.T=i,tT(e,t)}}function iM(e,t,n){t=Wi(n,t),t=c0(e.stateNode,t,2),e=ea(e,t,2),e!==null&&(_c(e,2),Bs(e))}function fe(e,t,n){if(e.tag===3)iM(e,e,n);else for(;t!==null;){if(t.tag===3){iM(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(sa===null||!sa.has(i))){e=Wi(n,e),n=mb(2),i=ea(t,n,2),i!==null&&(gb(n,i,t,e),_c(i,2),Bs(i));break}}t=t.return}}function Ag(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new i3;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(N_=!0,s.add(n),e=h3.bind(null,e,t,n),t.then(e,e))}function h3(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,_e===e&&($t&n)===n&&((We===4||We===3&&($t&62914560)===$t&&300>vi()-_d)&&(re&2)===0?yl(e,0):Jf|=n,_l===$t&&(_l=0)),Bs(e)}function eT(e,t){t===0&&(t=WM()),e=ho(e,t),e!==null&&(_c(e,t),Bs(e))}function f3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),eT(e,n)}function d3(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(j(314))}i!==null&&i.delete(t),eT(e,n)}function p3(e,t){return q0(e,t)}var xl=null,Xo=null,L0=!1,$f=!1,wg=!1,Qr=0;function Bs(e){e!==Xo&&e.next===null&&(Xo===null?xl=Xo=e:Xo=Xo.next=e),$f=!0,L0||(L0=!0,g3())}function bc(e,t){if(!wg&&$f){wg=!0;do for(var n=!1,i=xl;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var r=0;else{var a=i.suspendedLanes,o=i.pingedLanes;r=(1<<31-xi(42|e)+1)-1,r&=s&~(a&~o),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,sM(i,r))}else r=$t,r=id(i,i===_e?r:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(r&3)===0||gc(i,r)||(n=!0,sM(i,r));i=i.next}while(n);wg=!1}}function m3(){nT()}function nT(){$f=L0=!1;var e=0;Qr!==0&&E3()&&(e=Qr);for(var t=vi(),n=null,i=xl;i!==null;){var s=i.next,r=iT(i,t);r===0?(i.next=null,n===null?xl=s:n.next=s,s===null&&(Xo=n)):(n=i,(e!==0||(r&3)!==0)&&($f=!0)),i=s}Be!==0&&Be!==5||bc(e,!1),Qr!==0&&(Qr=0)}function iT(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var a=31-xi(r),o=1<<a,l=s[a];l===-1?((o&n)===0||(o&i)!==0)&&(s[a]=OR(o,t)):l<=t&&(e.expiredLanes|=o),r&=~o}if(t=_e,n=$t,n=id(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(ce===2||ce===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&rg(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||gc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&rg(i),Z0(n)){case 2:case 8:n=VM;break;case 32:n=Nf;break;case 268435456:n=kM;break;default:n=Nf}return i=sT.bind(null,e),n=q0(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&rg(i),e.callbackPriority=2,e.callbackNode=null,2}function sT(e,t){if(Be!==0&&Be!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(xd()&&e.callbackNode!==n)return null;var i=$t;return i=id(e,e===_e?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Yb(e,i,t),iT(e,vi()),e.callbackNode!=null&&e.callbackNode===n?sT.bind(null,e):null)}function sM(e,t){if(xd())return null;Yb(e,t,!0)}function g3(){w3(function(){(re&6)!==0?q0(GM,m3):nT()})}function O_(){if(Qr===0){var e=io;e===0&&(e=Vh,Vh<<=1,(Vh&261888)===0&&(Vh=256)),Qr=e}return Qr}function rM(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:cf(e)}function _3(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var r=rM((s[ri]||null).action),a=i.submitter;a&&(t=(t=a[ri]||null)?rM(t.formAction):a.getAttribute("formAction"),t!==null&&(r=t,a=null));var o=new rd("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Qr!==0){var l=new FormData(s,a);l0(n,{pending:!0,data:l,method:s.method,action:r},null,l)}}else typeof r=="function"&&(o.preventDefault(),l=new FormData(s,a),l0(n,{pending:!0,data:l,method:s.method,action:r},r,l))},currentTarget:s}]})}}for(sf=0;sf<Qg.length;sf++)rf=Qg[sf],aM=rf.toLowerCase(),oM=rf[0].toUpperCase()+rf.slice(1),fs(aM,"on"+oM);var rf,aM,oM,sf;fs(g1,"onAnimationEnd");fs(_1,"onAnimationIteration");fs(v1,"onAnimationStart");fs("dblclick","onDoubleClick");fs("focusin","onFocus");fs("focusout","onBlur");fs(RC,"onTransitionRun");fs(CC,"onTransitionStart");fs(DC,"onTransitionCancel");fs(y1,"onTransitionEnd");pl("onMouseEnter",["mouseout","mouseover"]);pl("onMouseLeave",["mouseout","mouseover"]);pl("onPointerEnter",["pointerout","pointerover"]);pl("onPointerLeave",["pointerout","pointerover"]);uo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));uo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));uo("onBeforeInput",["compositionend","keypress","textInput","paste"]);uo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));uo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));uo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),v3=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(oc));function rT(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var r=void 0;if(t)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==r&&s.isPropagationStopped())break t;r=o,s.currentTarget=u;try{r(s)}catch(c){Of(c)}s.currentTarget=null,r=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==r&&s.isPropagationStopped())break t;r=o,s.currentTarget=u;try{r(s)}catch(c){Of(c)}s.currentTarget=null,r=l}}}}function Zt(e,t){var n=t[eS];n===void 0&&(n=t[eS]=new Set);var i=e+"__bubble";n.has(i)||(aT(t,e,2,!1),n.add(i))}function Rg(e,t,n){var i=0;t&&(i|=4),aT(n,e,i,t)}var af="_reactListening"+Math.random().toString(36).slice(2);function U_(e){if(!e[af]){e[af]=!0,QM.forEach(function(n){n!=="selectionchange"&&(v3.has(n)||Rg(n,!1,e),Rg(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[af]||(t[af]=!0,Rg("selectionchange",!1,t))}}function aT(e,t,n,i){switch(DT(t)){case 2:var s=c2;break;case 8:s=h2;break;default:s=G_}n=s.bind(null,t,n,e),s=void 0,!Yg||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Cg(e,t,n,i,s){var r=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===s)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&a.stateNode.containerInfo===s)return;a=a.return}for(;o!==null;){if(a=Ya(o),a===null)return;if(l=a.tag,l===5||l===6||l===26||l===27){i=r=a;continue t}o=o.parentNode}}i=i.return}r1(function(){var u=r,c=K0(n),d=[];t:{var h=x1.get(e);if(h!==void 0){var p=rd,v=e;switch(e){case"keypress":if(ff(n)===0)break t;case"keydown":case"keyup":p=sC;break;case"focusin":v="focus",p=hg;break;case"focusout":v="blur",p=hg;break;case"beforeblur":case"afterblur":p=hg;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=uS;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=qR;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=uC;break;case g1:case _1:case v1:p=JR;break;case y1:p=hC;break;case"scroll":case"scrollend":p=XR;break;case"wheel":p=dC;break;case"copy":case"cut":case"paste":p=QR;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=hS;break;case"submit":p=oC;break;case"toggle":case"beforetoggle":p=mC}var y=(t&4)!==0,g=!y&&(e==="scroll"||e==="scrollend"),f=y?h!==null?h+"Capture":null:h;y=[];for(var m=u,x;m!==null;){var S=m;if(x=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||x===null||f===null||(S=$u(m,f),S!=null&&y.push(lc(m,S,x))),g)break;m=m.return}0<y.length&&(h=new p(h,v,null,n,c),d.push({event:h,listeners:y}))}}if((t&7)===0){t:{if(p=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",p&&n!==qg&&(v=n.relatedTarget||n.fromElement)&&(Ya(v)||v[Al]))break t;(h||p)&&(v=c.window===c?c:(p=c.ownerDocument)?p.defaultView||p.parentWindow:window,h?(p=n.relatedTarget||n.toElement,h=u,p=p?Ya(p):null,p!==null&&(g=pc(p),y=p.tag,p!==g||y!==5&&y!==27&&y!==6)&&(p=null)):(h=null,p=u),h!==p&&(y=uS,S="onMouseLeave",f="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(y=hS,S="onPointerLeave",f="onPointerEnter",m="pointer"),g=h==null?v:Pu(h),x=p==null?v:Pu(p),v=new y(S,m+"leave",h,n,c),v.target=g,v.relatedTarget=x,S=null,Ya(c)===u&&(y=new y(f,m+"enter",p,n,c),y.target=x,y.relatedTarget=g,S=y),g=S,y=h&&p?Ug(h,p,y3):null,h!==null&&lM(d,v,h,y,!1),p!==null&&g!==null&&lM(d,g,p,y,!0)))}t:{if(h=u?Pu(u):window,p=h.nodeName&&h.nodeName.toLowerCase(),p==="select"||p==="input"&&h.type==="file")var M=mS;else if(pS(h))if(h1)M=EC;else{M=bC;var T=MC}else p=h.nodeName,!p||p.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?u&&J0(u.elementType)&&(M=mS):M=TC;if(M&&(M=M(e,u))){c1(d,M,n,c);break t}T&&T(e,h,u)}switch(T=u?Pu(u):window,e){case"focusin":(pS(T)||T.contentEditable==="true")&&(Ko=T,Jg=u,Gu=null);break;case"focusout":Gu=Jg=Ko=null;break;case"mousedown":Kg=!0;break;case"contextmenu":case"mouseup":case"dragend":Kg=!1,yS(d,n,c);break;case"selectionchange":if(wC)break;case"keydown":case"keyup":yS(d,n,c)}var _;if($0)t:{switch(e){case"compositionstart":var b="onCompositionStart";break t;case"compositionend":b="onCompositionEnd";break t;case"compositionupdate":b="onCompositionUpdate";break t}b=void 0}else Jo?l1(e,n)&&(b="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(o1&&n.locale!=="ko"&&(Jo||b!=="onCompositionStart"?b==="onCompositionEnd"&&Jo&&(_=a1()):(Yr=c,Q0="value"in Yr?Yr.value:Yr.textContent,Jo=!0)),T=td(u,b),0<T.length&&(b=new cS(b,e,null,n,c),d.push({event:b,listeners:T}),_?b.data=_:(_=u1(n),_!==null&&(b.data=_)))),(_=_C?vC(e,n):yC(e,n))&&(b=td(u,"onBeforeInput"),0<b.length&&(T=new cS("onBeforeInput","beforeinput",null,n,c),d.push({event:T,listeners:b}),T.data=_)),_3(d,e,u,n,c)}rT(d,t)})}function lc(e,t,n){return{instance:e,listener:t,currentTarget:n}}function td(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,r=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||r===null||(s=$u(e,n),s!=null&&i.unshift(lc(e,s,r)),s=$u(e,t),s!=null&&i.push(lc(e,s,r))),e.tag===3)return i;e=e.return}return[]}function y3(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function lM(e,t,n,i,s){for(var r=t._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||u===null||(l=u,s?(u=$u(n,r),u!=null&&a.unshift(lc(n,u,l))):s||(u=$u(n,r),u!=null&&a.push(lc(n,u,l)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var x3=/\r\n?/g,S3=/\u0000|\uFFFD/g;function uM(e){return(typeof e=="string"?e:""+e).replace(x3,`
`).replace(S3,"")}function oT(e,t){return t=uM(t),uM(e)===t}function he(e,t,n,i,s,r){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||ml(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&ml(e,""+i);else return;break;case"className":Wh(e,"class",i);break;case"tabIndex":Wh(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Wh(e,n,i);break;case"style":s1(e,i,r);return;case"data":if(t!=="object"){Wh(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=cf(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&he(e,t,"name",s.name,s,null),he(e,t,"formEncType",s.formEncType,s,null),he(e,t,"formMethod",s.formMethod,s,null),he(e,t,"formTarget",s.formTarget,s,null)):(he(e,t,"encType",s.encType,s,null),he(e,t,"method",s.method,s,null),he(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=cf(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=Ds);return;case"onScroll":i!=null&&Zt("scroll",e);return;case"onScrollEnd":i!=null&&Zt("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(j(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(j(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=cf(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Zt("beforetoggle",e),Zt("toggle",e),uf(e,"popover",i);break;case"xlinkActuate":sr(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":sr(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":sr(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":sr(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":sr(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":sr(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":sr(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":sr(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":sr(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":uf(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=VR.get(n)||n,uf(e,n,i);else return}ie=!0}function O0(e,t,n,i,s,r){switch(n){case"style":s1(e,i,r);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(j(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(j(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")ml(e,i);else if(typeof i=="number"||typeof i=="bigint")ml(e,""+i);else return;break;case"onScroll":i!=null&&Zt("scroll",e);return;case"onScrollEnd":i!=null&&Zt("scrollend",e);return;case"onClick":i!=null&&(e.onclick=Ds);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!jM.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),r=n.slice(2,s?n.length-7:void 0),t=e[ri]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(r,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,i,s);break t}ie=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):uf(e,n,i)}return}ie=!0}function Tn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Zt("error",e),Zt("load",e);var i=!1,s=!1,r;for(r in n)if(n.hasOwnProperty(r)){var a=n[r];if(a!=null)switch(r){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(j(137,t));default:he(e,t,r,a,n,null)}}s&&he(e,t,"srcSet",n.srcSet,n,null),i&&he(e,t,"src",n.src,n,null);return;case"input":Zt("invalid",e);var o=r=a=s=null,l=null,u=null;for(i in n)if(n.hasOwnProperty(i)){var c=n[i];if(c!=null)switch(i){case"name":s=c;break;case"type":a=c;break;case"checked":l=c;break;case"defaultChecked":u=c;break;case"value":r=c;break;case"defaultValue":o=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(j(137,t));break;default:he(e,t,i,c,n,null)}}e1(e,r,o,l,u,a,s,!1);return;case"select":Zt("invalid",e),i=a=r=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":r=o;break;case"defaultValue":a=o;break;case"multiple":i=o;default:he(e,t,s,o,n,null)}t=r,n=a,e.multiple=!!i,t!=null?sl(e,!!i,t,!1):n!=null&&sl(e,!!i,n,!0);return;case"textarea":Zt("invalid",e),r=s=i=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":i=o;break;case"defaultValue":s=o;break;case"children":r=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(j(91));break;default:he(e,t,a,o,n,null)}i1(e,i,s,r);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":he(e,t,l,i,n,null));return;case"dialog":Zt("beforetoggle",e),Zt("toggle",e),Zt("cancel",e),Zt("close",e);break;case"iframe":case"object":Zt("load",e);break;case"video":case"audio":for(i=0;i<oc.length;i++)Zt(oc[i],e);break;case"image":Zt("error",e),Zt("load",e);break;case"details":Zt("toggle",e);break;case"embed":case"source":case"link":Zt("error",e),Zt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(i=n[u],i!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(j(137,t));default:he(e,t,u,i,n,null)}return;default:if(J0(t)){for(c in n)n.hasOwnProperty(c)&&(i=n[c],i!==void 0&&O0(e,t,c,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&he(e,t,o,i,n,null))}var M3={};function b3(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,r=null,a=null,o=null,l=null,u=null,c=null;for(p in n){var d=n[p];if(n.hasOwnProperty(p)&&d!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":l=d;default:i.hasOwnProperty(p)||he(e,t,p,null,i,d)}}for(var h in i){var p=i[h];if(d=n[h],i.hasOwnProperty(h)&&(p!=null||d!=null))switch(h){case"type":p!==d&&(ie=!0),r=p;break;case"name":p!==d&&(ie=!0),s=p;break;case"checked":p!==d&&(ie=!0),u=p;break;case"defaultChecked":p!==d&&(ie=!0),c=p;break;case"value":p!==d&&(ie=!0),a=p;break;case"defaultValue":p!==d&&(ie=!0),o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(j(137,t));break;default:p!==d&&he(e,t,h,p,i,d)}}Wg(e,a,o,l,u,c,r,s);return;case"select":p=a=o=h=null;for(r in n)if(l=n[r],n.hasOwnProperty(r)&&l!=null)switch(r){case"value":break;case"multiple":p=l;default:i.hasOwnProperty(r)||he(e,t,r,null,i,l)}for(s in i)if(r=i[s],l=n[s],i.hasOwnProperty(s)&&(r!=null||l!=null))switch(s){case"value":r!==l&&(ie=!0),h=r;break;case"defaultValue":r!==l&&(ie=!0),o=r;break;case"multiple":r!==l&&(ie=!0),a=r;default:r!==l&&he(e,t,s,r,i,l)}t=o,n=a,i=p,h!=null?sl(e,!!n,h,!1):!!i!=!!n&&(t!=null?sl(e,!!n,t,!0):sl(e,!!n,n?[]:"",!1));return;case"textarea":p=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:he(e,t,o,null,i,s)}for(a in i)if(s=i[a],r=n[a],i.hasOwnProperty(a)&&(s!=null||r!=null))switch(a){case"value":s!==r&&(ie=!0),h=s;break;case"defaultValue":s!==r&&(ie=!0),p=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(j(91));break;default:s!==r&&he(e,t,a,s,i,r)}n1(e,h,p);return;case"option":for(var v in n)h=n[v],n.hasOwnProperty(v)&&h!=null&&!i.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:he(e,t,v,null,i,h));for(l in i)h=i[l],p=n[l],i.hasOwnProperty(l)&&h!==p&&(h!=null||p!=null)&&(l==="selected"?(h!==p&&(ie=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol"):he(e,t,l,h,i,p));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in n)h=n[y],n.hasOwnProperty(y)&&h!=null&&!i.hasOwnProperty(y)&&he(e,t,y,null,i,h);for(u in i)if(h=i[u],p=n[u],i.hasOwnProperty(u)&&h!==p&&(h!=null||p!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(j(137,t));break;default:he(e,t,u,h,i,p)}return;default:if(J0(t)){for(var g in n)h=n[g],n.hasOwnProperty(g)&&h!==void 0&&!i.hasOwnProperty(g)&&O0(e,t,g,void 0,i,h);for(c in i)h=i[c],p=n[c],!i.hasOwnProperty(c)||h===p||h===void 0&&p===void 0||O0(e,t,c,h,i,p);return}}for(var f in n)h=n[f],n.hasOwnProperty(f)&&h!=null&&!i.hasOwnProperty(f)&&he(e,t,f,null,i,h);for(d in i)h=i[d],p=n[d],!i.hasOwnProperty(d)||h===p||h==null&&p==null||he(e,t,d,h,i,p)}function cM(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function T3(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],r=s.transferSize,a=s.initiatorType,o=s.duration;if(r&&o&&cM(a)){for(a=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],u=l.startTime;if(u>o)break;var c=l.transferSize,d=l.initiatorType;c&&cM(d)&&(l=l.responseEnd,a+=c*(l<o?1:(o-u)/(l-u)))}if(--i,t+=8*(r+a)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var U0=null,I0=null;function uc(e){return e.nodeType===9?e:e.ownerDocument}function hM(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function lT(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function uT(e,t,n,i){return n=uc(n).createElement(e),n[xn]=i,n[ri]=t,Tn(n,e,t),mn(n),n}function P0(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Dg=null;function E3(){var e=window.event;return e&&e.type==="popstate"?e===Dg?!1:(Dg=e,!0):(Dg=null,!1)}var I_=typeof setTimeout=="function"?setTimeout:void 0,A3=typeof clearTimeout=="function"?clearTimeout:void 0,fM=typeof Promise=="function"?Promise:void 0,dM=typeof requestAnimationFrame=="function"?requestAnimationFrame:I_,w3=typeof queueMicrotask=="function"?queueMicrotask:typeof fM<"u"?function(e){return fM.resolve(null).then(e).catch(R3)}:I_;function R3(e){setTimeout(function(){throw e})}function pa(e){return e==="head"}function pM(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),El(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Lg(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Lg(n);for(var r=n.firstChild;r;){var a=r.nextSibling,o=r.nodeName;r[vc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=a}}else n==="body"&&Lg(e.ownerDocument.body);n=s}while(n);El(t)}function mM(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function cT(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var r=t[s];0<r.width&&0<r.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function hT(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function fT(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function B0(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return fT(t,n,e)}function C3(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return fT(t,n,e)}function D3(e){return e.documentElement.clientHeight}function N3(e){this.addEventListener("load",e),this.addEventListener("error",e)}function L3(e,t,n,i,s,r,a,o,l){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var h=u.defaultView,p=h.navigation&&h.navigation.transition,v=u.fonts.status;i();var y=[];if(v==="loaded"&&(D3(u),u.fonts.status==="loading"&&y.push(u.fonts.ready)),v=y.length,e!==null)for(var g=e.suspenseyImages,f=0,m=0;m<g.length;m++){var x=g[m];if(!x.complete){var S=x.getBoundingClientRect();if(0<S.bottom&&0<S.right&&S.top<h.innerHeight&&S.left<h.innerWidth){if(f+=TT(x),f>Ef){y.length=v;break}x=new Promise(N3.bind(x)),y.push(x)}}}if(0<y.length)return h=Promise.race([Promise.all(y),new Promise(function(M){return setTimeout(M,500)})]).then(s,s),(p?Promise.allSettled([p.finished,h]):h).then(r,r);if(s(),p)return p.finished.then(r,r);r()},types:n});u.__reactViewTransition=c;var d=[];return c.ready.then(function(){for(var h=u.documentElement.getAnimations({subtree:!0}),p=0;p<h.length;p++){var v=h[p],y=v.effect,g=y.pseudoElement;if(g!=null&&g.startsWith("::view-transition")){d.push(v),v=y.getKeyframes();for(var f=g=void 0,m=!0,x=0;x<v.length;x++){var S=v[x],M=S.width;if(g===void 0)g=M;else if(g!==M){m=!1;break}if(M=S.height,f===void 0)f=M;else if(f!==M){m=!1;break}delete S.width,delete S.height,S.transform==="none"&&delete S.transform}m&&g!==void 0&&f!==void 0&&(y.setKeyframes(v),m=getComputedStyle(y.target,y.pseudoElement),m.width!==g||m.height!==f)&&(m=v[0],m.width=g,m.height=f,m=v[v.length-1],m.width=g,m.height=f,y.setKeyframes(v))}}a()},function(h){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{typeof h=="object"&&h!==null&&h.name==="InvalidStateError"&&(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null),h!==null&&l(h)}finally{i(),s(),a()}}),c.finished.finally(function(){for(var h=0;h<d.length;h++)d[h].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),o()}),c}catch{return i(),s(),a(),null}}function Za(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Za.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:ve({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Za.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var r=n[s].effect;r!==null&&r.target===e&&r.pseudoElement===t&&i.push(n[s])}return i};Za.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function dT(e){return{name:e,group:new Za("group",e),imagePair:new Za("image-pair",e),old:new Za("old",e),new:new Za("new",e)}}function bi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}bi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(pT(r,e,t,n)===-1){var a=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){a.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=a.removeEventListener.bind(a,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=Sl(n),r.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),si(this._fragmentFiber.child,!1,O3,e,o,i)}this._eventListeners=r}};function O3(e,t,n,i){return on(e).addEventListener(t,n,i),!1}bi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=pT(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var r=s.cleanup;s=Sl(s.optionsOrUseCapture),si(this._fragmentFiber.child,!1,U3,e,n,s),i.splice(t,1),r!==null&&r()}};function U3(e,t,n,i){return on(e).removeEventListener(t,n,i),!1}function Sl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function gM(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function pT(e,t,n,i){if(e.length===0)return-1;i=gM(i);for(var s=0;s<e.length;s++){var r=e[s];if(r.type===t&&r.listener===n&&gM(r.optionsOrUseCapture)===i)return s}return-1}bi.prototype.dispatchEvent=function(e){var t=lo(this._fragmentFiber);if(t===null)return!0;t=on(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var r=n[s];i.addEventListener(r.type,r.attachedListener,Sl(r.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)r=n[s],i.removeEventListener(r.type,r.attachedListener,Sl(r.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};bi.prototype.focus=function(e){si(this._fragmentFiber.child,!0,mT,e,void 0,void 0)};function mT(e,t){return e.tag===6?!1:(e=on(e),q3(e,t))}bi.prototype.focusLast=function(e){var t=[];si(this._fragmentFiber.child,!0,P_,t,void 0,void 0);for(var n=t.length-1;0<=n&&!mT(t[n],e);n--);};function P_(e,t){return t.push(e),!1}bi.prototype.blur=function(){var e=lo(this._fragmentFiber);e!==null&&(e=on(e),e=uc(e).activeElement,e!==null&&si(this._fragmentFiber.child,!1,I3,e,void 0,void 0))};function I3(e,t){return e.tag===6?!1:(e=on(e),e===t||e.contains(t)?(t.blur(),!0):!1)}bi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),si(this._fragmentFiber.child,!1,P3,e,void 0,void 0)};function P3(e,t){return e.tag===6||(e=on(e),t.observe(e)),!1}bi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),si(this._fragmentFiber.child,!1,B3,e,void 0,void 0);for(var n=t=0;n<cs.length;n++){var i=cs[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):cs[t++]=i}cs.length=t}};function B3(e,t){return e.tag===6||(e=on(e),t.unobserve(e)),!1}var cs=[],Ng=!1;function z3(e,t,n){cs.push({fragmentInstance:e,observer:t,instance:n}),Ng||(Ng=!0,Y3(function(){Ng=!1;var i=cs;cs=[];for(var s=0;s<i.length;s++){var r=i[s];r.observer.unobserve(r.instance)}}))}bi.prototype.getClientRects=function(){var e=[];return si(this._fragmentFiber.child,!1,F3,e,void 0,void 0),e};function F3(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=on(e),t.push.apply(t,e.getClientRects());return!1}bi.prototype.getRootNode=function(e){var t=lo(this._fragmentFiber);return t===null?this:on(t).getRootNode(e)};bi.prototype.compareDocumentPosition=function(e){var t=lo(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];si(this._fragmentFiber.child,!1,P_,n,void 0,void 0);var i=on(t);if(n.length===0){if(n=i,Jx(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=BM(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=on(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=on(n[0]),s=on(n[n.length-1]);var r=Jx(this._fragmentFiber)?t.parentElement:i;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var a=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=a&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&r&&a&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||r&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!r&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:a,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||H3(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function H3(e,t,n,i,s){var r=Ya(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)t:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){n=!0;break t}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=s.ownerDocument,s===r||s===r.documentElement||s===r.body;t:{for(r=t,t=lo(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break t}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===n)&&(t=Ug(n,r,Kx),t===null?t=!1:(si(t,!0,gR,r,n),r=Wo,Wo=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===i)&&(t=Ug(i,r,Kx),t===null?t=!1:(si(t,!0,_R,r,i),r=Wo,Og=Wo=null,t=r!==null)),t):!1}function _M(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}bi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(j(566));var t=[];si(this._fragmentFiber.child,!1,P_,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=BM(this._fragmentFiber);if(i=n?i[1]||i[0]||lo(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=on(i),_M(e,n);return}if(i=on(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=on(s),_M(s,n)):on(s).scrollIntoView(e),i+=n?-1:1}};function G3(e,t){return e=on(e),gT(e,t),!1}function gT(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function _T(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,Sl(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){for(var a=0,o=0;o<cs.length;o++){var l=cs[o];(l.fragmentInstance!==t||l.observer!==r||l.instance!==e)&&(cs[a++]=l)}cs.length=a,r.observe(e)}),gT(e,t))}function V3(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,Sl(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?z3(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function z0(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":z0(n),sd(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function k3(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[vc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=Yi(e.nextSibling),e===null)break}return null}function X3(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Yi(e.nextSibling),e===null))return null;return e}function vT(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=Yi(e.nextSibling),e===null))return null;return e}function F0(e){return e.data==="$?"||e.data==="$~"}function B_(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function W3(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function Yi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var H0=null;function vM(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return Yi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function yM(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function q3(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function Y3(e){dM(function(){dM(function(t){return e(t)})})}function yT(e,t,n){switch(t=uc(n),e){case"html":if(e=t.documentElement,!e)throw Error(j(452));return e;case"head":if(e=t.head,!e)throw Error(j(453));return e;case"body":if(e=t.body,!e)throw Error(j(454));return e;default:throw Error(j(451))}}function xT(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&he(e,t,i,null,M3,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ds&&(e.onclick=null),sd(e)}function Lg(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);sd(e)}var Zi=new Map,xM=new Set;function cc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var vr=ae.d;ae.d={f:Z3,r:J3,D:K3,C:Q3,L:j3,m:$3,X:e2,S:t2,M:n2};function Z3(){var e=vr.f(),t=vd();return e||t}function J3(e){var t=wl(e);t!==null&&t.tag===5&&t.type==="form"?sb(t):vr.r(e)}var Nl=typeof document>"u"?null:document;function ST(e,t,n){var i=Nl;if(i&&typeof t=="string"&&t){var s=Xi(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),xM.has(s)||(xM.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),Tn(t,"link",e),mn(t),i.head.appendChild(t)))}}function K3(e){vr.D(e),ST("dns-prefetch",e,null)}function Q3(e,t){vr.C(e,t),ST("preconnect",e,t)}function j3(e,t,n){vr.L(e,t,n);var i=Nl;if(i&&e&&t){var s='link[rel="preload"][as="'+Xi(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+Xi(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+Xi(n.imageSizes)+'"]')):s+='[href="'+Xi(e)+'"]';var r=s;switch(t){case"style":r=Ml(e);break;case"script":r=Ll(e)}if(!(Zi.has(r)||(e=ve({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Zi.set(r,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Tc(r))||t==="script"&&i.querySelector(Ec(r))))){var a=i.createElement("link");Tn(a,"link",e),t==="style"&&(a[Lf]=!0,a.onload=a.onerror=function(){KM(a)}),mn(a),i.head.appendChild(a)}}}function $3(e,t){vr.m(e,t);var n=Nl;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+Xi(i)+'"][href="'+Xi(e)+'"]',r=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Ll(e)}if(!Zi.has(r)&&(e=ve({rel:"modulepreload",href:e},t),Zi.set(r,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(Ec(r)))return}i=n.createElement("link"),Tn(i,"link",e),mn(i),n.head.appendChild(i)}}}function t2(e,t,n){vr.S(e,t,n);var i=Nl;if(i&&e){var s=il(i).hoistableStyles,r=Ml(e);t=t||"default";var a=s.get(r);if(!a){var o={loading:0,preload:null};if(a=i.querySelector(Tc(r)))o.loading=5;else{e=ve({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Zi.get(r))&&z_(e,n);var l=a=i.createElement("link");mn(l),Tn(l,"link",e),l._p=new Promise(function(u,c){l.onload=u,l.onerror=c}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,bf(a,t,i)}a={type:"stylesheet",instance:a,count:1,state:o},s.set(r,a)}}}function e2(e,t){vr.X(e,t);var n=Nl;if(n&&e){var i=il(n).hoistableScripts,s=Ll(e),r=i.get(s);r||(r=n.querySelector(Ec(s)),r||(e=ve({src:e,async:!0},t),(t=Zi.get(s))&&F_(e,t),r=n.createElement("script"),mn(r),Tn(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(s,r))}}function n2(e,t){vr.M(e,t);var n=Nl;if(n&&e){var i=il(n).hoistableScripts,s=Ll(e),r=i.get(s);r||(r=n.querySelector(Ec(s)),r||(e=ve({src:e,async:!0,type:"module"},t),(t=Zi.get(s))&&F_(e,t),r=n.createElement("script"),mn(r),Tn(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(s,r))}}function SM(e,t,n,i){var s=(s=jr.current)?cc(s):null;if(!s)throw Error(j(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Ml(n.href),t=il(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Ml(n.href);var r=il(s).hoistableStyles,a=r.get(e);if(a||(s=s.ownerDocument||s,a={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,a),(r=s.querySelector(Tc(e)))?r._p||(a.instance=r,a.state.loading=5):(r=Zi.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Zi.set(e,r)),i2(s,e,r,a.state))),t&&i===null)throw Error(j(528,""));return a}if(t&&i!==null)throw Error(j(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Ll(n),t=il(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(j(444,e))}}function Ml(e){return'href="'+Xi(e)+'"'}function Tc(e){return'link[rel="stylesheet"]['+e+"]"}function MT(e){return ve({},e,{"data-precedence":e.precedence,precedence:null})}function i2(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Lf]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[Lf]=!0,t.onload=t.onerror=KM.bind(null,t),Tn(t,"link",n),mn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Ll(e){return'[src="'+Xi(e)+'"]'}function Ec(e){return"script[async]"+e}function MM(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+Xi(n.href)+'"]');if(i)return t.instance=i,mn(i),i;var s=ve({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),mn(i),Tn(i,"style",s),bf(i,n.precedence,e),t.instance=i;case"stylesheet":s=Ml(n.href);var r=e.querySelector(Tc(s));if(r)return t.state.loading|=4,t.instance=r,mn(r),r;i=MT(n),(s=Zi.get(s))&&z_(i,s),r=(e.ownerDocument||e).createElement("link"),mn(r);var a=r;return a._p=new Promise(function(o,l){a.onload=o,a.onerror=l}),Tn(r,"link",i),t.state.loading|=4,bf(r,n.precedence,e),t.instance=r;case"script":return r=Ll(n.src),(s=e.querySelector(Ec(r)))?(t.instance=s,mn(s),s):(i=n,(s=Zi.get(r))&&(i=ve({},n),F_(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),mn(s),Tn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(j(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,bf(i,n.precedence,e));return t.instance}function bf(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,r=s,a=0;a<i.length;a++){var o=i[a];if(o.dataset.precedence===t)r=o;else if(r!==s)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function z_(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function F_(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var Tf=null;function bM(e,t,n){if(Tf===null){var i=new Map,s=Tf=new Map;s.set(n,i)}else s=Tf,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var r=n[s];if(!(r[vc]||r[xn]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var a=r.getAttribute(t)||"";a=e+a;var o=i.get(a);o?o.push(r):i.set(a,[r])}}return i}function G0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function s2(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function TM(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function bT(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function TT(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function EM(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=TT(t),e.suspenseyImages.push(t)),e=o2.bind(e),t.decode().then(e,e))}function r2(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Ml(i.href),r=t.querySelector(Tc(s));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=hc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,mn(r);return}r=t.ownerDocument||t,i=MT(i),(s=Zi.get(s))&&z_(i,s),r=r.createElement("link"),mn(r);var a=r;a._p=new Promise(function(o,l){a.onload=o,a.onerror=l}),Tn(r,"link",i),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=hc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Ef=0;function a2(e,t){return e.stylesheets&&e.count===0&&Af(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Af(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Ef===0&&(Ef=62500*T3());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Af(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Ef?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function ET(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Af(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function hc(){this.count--,ET(this)}function o2(){this.imgCount--,ET(this)}var ed=null;function Af(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ed=new Map,t.forEach(l2,e),ed=null,hc.call(e))}function l2(e,t){if(!(t.state.loading&4)){var n=ed.get(e);if(n)var i=n.get(null);else{n=new Map,ed.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<s.length;r++){var a=s[r];(a.nodeName==="LINK"||a.getAttribute("media")!=="not all")&&(n.set(a.dataset.precedence,a),i=a)}i&&n.set(null,i)}s=t.instance,a=s.getAttribute("data-precedence"),r=n.get(a)||i,r===i&&n.set(null,s),n.set(a,s),this.count++,i=hc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),r?r.parentNode.insertBefore(s,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var bl={$$typeof:Cs,Provider:null,Consumer:null,_currentValue:Ja,_currentValue2:Ja,_threadCount:0};function u2(e,t,n,i,s,r,a,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ag(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ag(0),this.hiddenUpdates=ag(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=r,this.onRecoverableError=a,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function AT(e,t,n,i,s,r,a,o,l,u,c,d){return e=new u2(e,t,n,a,l,u,c,d,o),t=1,r===!0&&(t|=24),r=ni(3,null,null,t),e.current=r,r.stateNode=e,t=r_(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:i,isDehydrated:n,cache:t},l_(r),e}function wT(e){return e?(e=$o,e):$o}function RT(e,t,n,i,s,r){s=wT(s),i.context===null?i.context=s:i.pendingContext=s,i=ta(t),i.payload={element:n},r=r===void 0?null:r,r!==null&&(i.callback=r),n=ea(e,i,t),n!==null&&(ii(n,e,t),ku(n,e,t))}function AM(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function H_(e,t){AM(e,t),(e=e.alternate)&&AM(e,t)}function CT(e){if(e.tag===13||e.tag===31){var t=ho(e,67108864);t!==null&&ii(t,e,67108864),H_(e,67108864)}}function wM(e){if(e.tag===13||e.tag===31){var t=Si();t=Y0(t);var n=ho(e,t);n!==null&&ii(n,e,t),H_(e,t)}}var Tl=!0;function c2(e,t,n,i){var s=Ot.T;Ot.T=null;var r=ae.p;try{ae.p=2,G_(e,t,n,i)}finally{ae.p=r,Ot.T=s}}function h2(e,t,n,i){var s=Ot.T;Ot.T=null;var r=ae.p;try{ae.p=8,G_(e,t,n,i)}finally{ae.p=r,Ot.T=s}}function G_(e,t,n,i){if(Tl){var s=V0(i);if(s===null)Cg(e,t,i,nd,n),RM(e,i);else if(d2(s,e,t,n,i))i.stopPropagation();else if(RM(e,i),t&4&&-1<f2.indexOf(e)){for(;s!==null;){var r=wl(s);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var a=Xa(r.pendingLanes);if(a!==0){var o=r;for(o.pendingLanes|=2,o.entangledLanes|=2;a;){var l=1<<31-xi(a);o.entanglements[1]|=l,a&=~l}Bs(r),(re&6)===0&&(Kf=vi()+500,bc(0,!1))}}break;case 31:case 13:o=ho(r,2),o!==null&&ii(o,r,2),vd(),H_(r,2)}if(r=V0(i),r===null&&Cg(e,t,i,nd,n),r===s)break;s=r}s!==null&&i.stopPropagation()}else Cg(e,t,i,null,n)}}function V0(e){return e=K0(e),V_(e)}var nd=null;function V_(e){if(nd=null,e=Ya(e),e!==null){var t=pc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=UM(t),e!==null)return e;e=null}else if(n===31){if(e=IM(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return nd=e,null}function DT(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(AR()){case GM:return 2;case VM:return 8;case Nf:case wR:return 32;case kM:return 268435456;default:return 32}default:return 32}}var k0=!1,ra=null,aa=null,oa=null,fc=new Map,dc=new Map,Wr=[],f2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function RM(e,t){switch(e){case"focusin":case"focusout":ra=null;break;case"dragenter":case"dragleave":aa=null;break;case"mouseover":case"mouseout":oa=null;break;case"pointerover":case"pointerout":fc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":dc.delete(t.pointerId)}}function Lu(e,t,n,i,s,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:r,targetContainers:[s]},t!==null&&(t=wl(t),t!==null&&CT(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function d2(e,t,n,i,s){switch(t){case"focusin":return ra=Lu(ra,e,t,n,i,s),!0;case"dragenter":return aa=Lu(aa,e,t,n,i,s),!0;case"mouseover":return oa=Lu(oa,e,t,n,i,s),!0;case"pointerover":var r=s.pointerId;return fc.set(r,Lu(fc.get(r)||null,e,t,n,i,s)),!0;case"gotpointercapture":return r=s.pointerId,dc.set(r,Lu(dc.get(r)||null,e,t,n,i,s)),!0}return!1}function NT(e){var t=Ya(e.target);if(t!==null){var n=pc(t);if(n!==null){if(t=n.tag,t===13){if(t=UM(n),t!==null){e.blockedOn=t,tS(e.priority,function(){wM(n)});return}}else if(t===31){if(t=IM(n),t!==null){e.blockedOn=t,tS(e.priority,function(){wM(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function wf(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=V0(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);qg=i,n.target.dispatchEvent(i),qg=null}else return t=wl(n),t!==null&&CT(t),e.blockedOn=n,!1;t.shift()}return!0}function CM(e,t,n){wf(e)&&n.delete(t)}function p2(){k0=!1,ra!==null&&wf(ra)&&(ra=null),aa!==null&&wf(aa)&&(aa=null),oa!==null&&wf(oa)&&(oa=null),fc.forEach(CM),dc.forEach(CM)}function of(e,t){e.blockedOn===t&&(e.blockedOn=null,k0||(k0=!0,ln.unstable_scheduleCallback(ln.unstable_NormalPriority,p2)))}var lf=null;function DM(e){lf!==e&&(lf=e,ln.unstable_scheduleCallback(ln.unstable_NormalPriority,function(){lf===e&&(lf=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(V_(i||n)===null)continue;break}var r=wl(n);r!==null&&(e.splice(t,3),t-=3,l0(r,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function El(e){function t(l){return of(l,e)}ra!==null&&of(ra,e),aa!==null&&of(aa,e),oa!==null&&of(oa,e),fc.forEach(t),dc.forEach(t);for(var n=0;n<Wr.length;n++){var i=Wr[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Wr.length&&(n=Wr[0],n.blockedOn===null);)NT(n),n.blockedOn===null&&Wr.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],r=n[i+1],a=s[ri]||null;if(typeof r=="function")a||DM(n);else if(a){var o=null;if(r&&r.hasAttribute("formAction")){if(s=r,a=r[ri]||null)o=a.formAction;else if(V_(s)!==null)continue}else o=a.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),DM(n)}}}function LT(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(a){return s=a})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function k_(e){this._internalRoot=e}Sd.prototype.render=k_.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(j(409));var n=t.current,i=Si();RT(n,i,e,t,null,null)};Sd.prototype.unmount=k_.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;RT(e.current,2,null,e,null,null),vd(),t[Al]=null}};function Sd(e){this._internalRoot=e}Sd.prototype.unstable_scheduleHydration=function(e){if(e){var t=JM();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Wr.length&&t!==0&&t<Wr[n].priority;n++);Wr.splice(n,0,e),n===0&&NT(e)}};var NM=LM.version;if(NM!=="19.3.1")throw Error(j(527,NM,"19.3.1"));ae.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(j(188)):(e=Object.keys(e).join(","),Error(j(268,e)));return e=mR(t),e=e!==null?PM(e):null,e=e===null?null:e.stateNode,e};var m2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ot,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Ou=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Ou.isDisabled&&Ou.supportsFiber))try{mc=Ou.inject(m2),yi=Ou}catch{}var Ou;Md.createRoot=function(e,t){if(!OM(e))throw Error(j(299));var n=!1,i="",s=fb,r=db,a=pb;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=AT(e,1,!1,null,null,n,i,null,s,r,a,LT),e[Al]=t.current,U_(e),new k_(t)};Md.hydrateRoot=function(e,t,n){if(!OM(e))throw Error(j(299));var i=!1,s="",r=fb,a=db,o=pb,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(a=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=AT(e,1,!0,t,n??null,i,s,l,r,a,o,LT),t.context=wT(null),n=t.current,i=Si(),i=Y0(i),s=ta(i),s.callback=null,ea(n,s,i),n=i,t.current.lanes=n,_c(t,n),Bs(t),e[Al]=t.current,U_(e),new Sd(t)};Md.version="19.3.1"});var PT=Br(($P,IT)=>{"use strict";function UT(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(UT)}catch(e){console.error(e)}}UT(),IT.exports=OT()});var Ut=mx(Ph()),Uw=mx(PT());var cE=0,xv=1,hE=2;var sh=1,Ep=2,ru=3,Zs=0,An=1,ji=2,yo=0,au=1,Sv=2,Mv=3,bv=4,fE=5;var xo=100,dE=101,pE=102,mE=103,gE=104,_E=200,vE=201,yE=202,xE=203,Tv=204,Ev=205,SE=206,ME=207,bE=208,TE=209,EE=210,AE=211,wE=212,RE=213,CE=214,Kd=0,Qd=1,jd=2,Yl=3,$d=4,tp=5,ep=6,np=7,Av=0,DE=1,NE=2,Js=0,wv=1,Rv=2,Cv=3,Dv=4,Nv=5,Lv=6,Ov=7;var Uv=300,Cr=301,Ta=302,rh=303,ah=304,Zl=1e3,Hs=1001,ip=1002,ze=1003,Ap=1004;var Iv=1005;var Jn=1006,LE=1007;var So=1008;var ai=1009,Pv=1010,Bv=1011,ou=1012,wp=1013,ys=1014,$i=1015,xs=1016,Rp=1017,Cp=1018,Mo=1020,zv=35902,Fv=35899,Hv=1021,Gv=1022,Ss=1023,ks=1026,Ks=1027,Vv=1028,Dp=1029,Ea=1030,Np=1031;var Lp=1033,oh=33776,lh=33777,uh=33778,ch=33779,Op=35840,Up=35841,Ip=35842,Pp=35843,Bp=36196,zp=37492,Fp=37496,Hp=37488,Gp=37489,hh=37490,Vp=37491,kp=37808,Xp=37809,Wp=37810,qp=37811,Yp=37812,Zp=37813,Jp=37814,Kp=37815,Qp=37816,jp=37817,$p=37818,tm=37819,em=37820,nm=37821,im=36492,sm=36494,rm=36495,am=36283,om=36284,fh=36285,lm=36286;var Lc=2300,sp=2301,Zd=2302,fv=2303,dv=2400,pv=2401,mv=2402;var OE=3200;var um=0,UE=1,Dr="",Pn="srgb",Oc="srgb-linear",Uc="linear",le="srgb";var Jd=7680;var IE=519,PE=512,BE=513,zE=514,kv=515,FE=516,HE=517,Xv=518,Wv=519,GE=35044;var qv="300 es",Ki=2e3,Jl=2001;function g2(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var _2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_2.Float16Array=Float16Array);function v2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ic(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function VE(){let e=Ic("canvas");return e.style.display="block",e}var BT={},Kl=null;function Yv(...e){let t="THREE."+e.shift();Kl?Kl("log",t,...e):console.log(t,...e)}function kE(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function wt(...e){e=kE(e);let t="THREE."+e.shift();if(Kl)Kl("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Nt(...e){e=kE(e);let t="THREE."+e.shift();if(Kl)Kl("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Gs(...e){let t=e.join(" ");t in BT||(BT[t]=!0,wt(...e))}function XE(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var WE={[Kd]:Kd,[jd]:ep,[$d]:$d,[Yl]:tp,[Qd]:Qd,[ep]:jd,[np]:np,[tp]:Yl},Xs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zT=1234567,Dc=Math.PI/180,Ql=180/Math.PI;function lu(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[e&255]+Un[e>>8&255]+Un[e>>16&255]+Un[e>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[n&63|128]+Un[n>>8&255]+"-"+Un[n>>16&255]+Un[n>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function Yt(e,t,n){return Math.max(t,Math.min(n,e))}function Zv(e,t){return(e%t+t)%t}function y2(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function x2(e,t,n){return e!==t?(n-e)/(t-e):0}function Nc(e,t,n){return(1-n)*e+n*t}function S2(e,t,n,i){return Nc(e,t,1-Math.exp(-n*i))}function M2(e,t=1){return t-Math.abs(Zv(e,t*2)-t)}function b2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function T2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function E2(e,t){return e+Math.floor(Math.random()*(t-e+1))}function A2(e,t){return e+Math.random()*(t-e)}function w2(e){return e*(.5-Math.random())}function R2(e){e!==void 0&&(zT=e);let t=zT+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function C2(e){return e*Dc}function D2(e){return e*Ql}function N2(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function L2(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function dh(e){return Math.pow(2,Math.floor(Math.log2(e)))}function O2(e,t,n,i,s){let r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),u=r((t+i)/2),c=a((t+i)/2),d=r((t-i)/2),h=a((t-i)/2),p=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":e.set(o*c,l*d,l*h,o*u);break;case"YZY":e.set(l*h,o*c,l*d,o*u);break;case"ZXZ":e.set(l*d,l*h,o*c,o*u);break;case"XZX":e.set(o*c,l*v,l*p,o*u);break;case"YXY":e.set(l*p,o*c,l*v,o*u);break;case"ZYZ":e.set(l*v,l*p,o*c,o*u);break;default:wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Jv(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qE(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Jv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function YE(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Jv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var cm={DEG2RAD:Dc,RAD2DEG:Ql,generateUUID:lu,clamp:Yt,euclideanModulo:Zv,mapLinear:y2,inverseLerp:x2,lerp:Nc,damp:S2,pingpong:M2,smoothstep:b2,smootherstep:T2,randInt:E2,randFloat:A2,randFloatSpread:w2,seededRandom:R2,degToRad:C2,radToDeg:D2,isPowerOfTwo:N2,ceilPowerOfTwo:L2,floorPowerOfTwo:dh,setQuaternionFromProperEuler:O2,normalize:YE,denormalize:qE},It=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Yt(this.x,t.x,n.x),this.y=Yt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Yt(this.x,t,n),this.y=Yt(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ws=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,o){let l=i[s+0],u=i[s+1],c=i[s+2],d=i[s+3],h=r[a+0],p=r[a+1],v=r[a+2],y=r[a+3];if(d!==y||l!==h||u!==p||c!==v){let g=l*h+u*p+c*v+d*y;g<0&&(h=-h,p=-p,v=-v,y=-y,g=-g);let f=1-o;if(g<.9995){let m=Math.acos(g),x=Math.sin(m);f=Math.sin(f*m)/x,o=Math.sin(o*m)/x,l=l*f+h*o,u=u*f+p*o,c=c*f+v*o,d=d*f+y*o}else{l=l*f+h*o,u=u*f+p*o,c=c*f+v*o,d=d*f+y*o;let m=1/Math.sqrt(l*l+u*u+c*c+d*d);l*=m,u*=m,c*=m,d*=m}}t[n]=l,t[n+1]=u,t[n+2]=c,t[n+3]=d}static multiplyQuaternionsFlat(t,n,i,s,r,a){let o=i[s],l=i[s+1],u=i[s+2],c=i[s+3],d=r[a],h=r[a+1],p=r[a+2],v=r[a+3];return t[n]=o*v+c*d+l*p-u*h,t[n+1]=l*v+c*h+u*d-o*p,t[n+2]=u*v+c*p+o*h-l*d,t[n+3]=c*v-o*d-l*h-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(s/2),d=o(r/2),h=l(i/2),p=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=h*c*d+u*p*v,this._y=u*p*d-h*c*v,this._z=u*c*v+h*p*d,this._w=u*c*d-h*p*v;break;case"YXZ":this._x=h*c*d+u*p*v,this._y=u*p*d-h*c*v,this._z=u*c*v-h*p*d,this._w=u*c*d+h*p*v;break;case"ZXY":this._x=h*c*d-u*p*v,this._y=u*p*d+h*c*v,this._z=u*c*v+h*p*d,this._w=u*c*d-h*p*v;break;case"ZYX":this._x=h*c*d-u*p*v,this._y=u*p*d+h*c*v,this._z=u*c*v-h*p*d,this._w=u*c*d+h*p*v;break;case"YZX":this._x=h*c*d+u*p*v,this._y=u*p*d+h*c*v,this._z=u*c*v-h*p*d,this._w=u*c*d-h*p*v;break;case"XZY":this._x=h*c*d-u*p*v,this._y=u*p*d-h*c*v,this._z=u*c*v+h*p*d,this._w=u*c*d+h*p*v;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],u=n[2],c=n[6],d=n[10],h=i+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-u)*p,this._z=(a-s)*p}else if(i>o&&i>d){let p=2*Math.sqrt(1+i-o-d);this._w=(c-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+u)/p}else if(o>d){let p=2*Math.sqrt(1+o-i-d);this._w=(r-u)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+d-i-o);this._w=(a-s)/p,this._x=(r+u)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+a*o+s*u-r*l,this._y=s*c+a*l+r*o-i*u,this._z=r*c+a*u+i*l-s*o,this._w=a*c-i*o-s*l-r*u,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(FT.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(FT.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,u=2*(a*s-o*i),c=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+l*u+a*d-o*c,this.y=i+l*c+o*u-r*d,this.z=s+l*d+r*c-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Yt(this.x,t.x,n.x),this.y=Yt(this.y,t.y,n.y),this.z=Yt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Yt(this.x,t,n),this.y=Yt(this.y,t,n),this.z=Yt(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return X_.copy(this).projectOnVector(t),this.sub(X_)}reflect(t){return this.sub(X_.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Yt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},X_=new V,FT=new Ws,Pt=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,r,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,u)}set(t,n,i,s,r,a,o,l,u){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=n,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],d=i[7],h=i[2],p=i[5],v=i[8],y=s[0],g=s[3],f=s[6],m=s[1],x=s[4],S=s[7],M=s[2],T=s[5],_=s[8];return r[0]=a*y+o*m+l*M,r[3]=a*g+o*x+l*T,r[6]=a*f+o*S+l*_,r[1]=u*y+c*m+d*M,r[4]=u*g+c*x+d*T,r[7]=u*f+c*S+d*_,r[2]=h*y+p*m+v*M,r[5]=h*g+p*x+v*T,r[8]=h*f+p*S+v*_,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],c=t[8];return n*a*c-n*o*u-i*r*c+i*o*l+s*r*u-s*a*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],c=t[8],d=c*a-o*u,h=o*l-c*r,p=u*r-a*l,v=n*d+i*h+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=d*y,t[1]=(s*u-c*i)*y,t[2]=(o*i-s*a)*y,t[3]=h*y,t[4]=(c*n-s*l)*y,t[5]=(s*r-o*n)*y,t[6]=p*y,t[7]=(i*l-u*n)*y,t[8]=(a*n-i*r)*y,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*a+u*o)+a+t,-s*u,s*l,-s*(-u*a+l*o)+o+n,0,0,1),this}scale(t,n){return Gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(W_.makeScale(t,n)),this}rotate(t){return Gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(W_.makeRotation(-t)),this}translate(t,n){return Gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(W_.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},W_=new Pt,HT=new Pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),GT=new Pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U2(){let e={enabled:!0,workingColorSpace:Oc,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=Tr(s.r),s.g=Tr(s.g),s.b=Tr(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=ql(s.r),s.g=ql(s.g),s.b=ql(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dr?Uc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Oc]:{primaries:t,whitePoint:i,transfer:Uc,toXYZ:HT,fromXYZ:GT,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:i,transfer:le,toXYZ:HT,fromXYZ:GT,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),e}var te=U2();function Tr(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ql(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ol,rp=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ol===void 0&&(Ol=Ic("canvas")),Ol.width=t.width,Ol.height=t.height;let s=Ol.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ol}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Ic("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tr(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(Tr(n[i]/255)*255):n[i]=Tr(n[i]);return{data:n,width:t.width,height:t.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},I2=0,jl=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:I2++}),this.uuid=lu(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(q_(s[a].image)):r.push(q_(s[a]))}else r=q_(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function q_(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?rp.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}var P2=0,Y_=new V,Kn=class e extends Xs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Hs,s=Hs,r=Jn,a=So,o=Ss,l=ai,u=e.DEFAULT_ANISOTROPY,c=Dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=lu(),this.name="",this.source=new jl(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Y_).x}get height(){return this.source.getSize(Y_).y}get depth(){return this.source.getSize(Y_).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){wt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){wt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zl:t.x=t.x-Math.floor(t.x);break;case Hs:t.x=t.x<0?0:1;break;case ip:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zl:t.y=t.y-Math.floor(t.y);break;case Hs:t.y=t.y<0?0:1;break;case ip:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Uv;Kn.DEFAULT_ANISOTROPY=1;var Ee=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let n=Yt(t.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,u=l[0],c=l[4],d=l[8],h=l[1],p=l[5],v=l[9],y=l[2],g=l[6],f=l[10];if(Math.abs(c-h)<.01&&Math.abs(d-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(c+h)<.1&&Math.abs(d+y)<.1&&Math.abs(v+g)<.1&&Math.abs(u+p+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(u+1)/2,S=(p+1)/2,M=(f+1)/2,T=(c+h)/4,_=(d+y)/4,b=(v+g)/4;return x>S&&x>M?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=T/i,r=_/i):S>M?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=b/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=_/r,s=b/r),this.set(i,s,r,n),this}let m=Math.sqrt((g-v)*(g-v)+(d-y)*(d-y)+(h-c)*(h-c));return Math.abs(m)<.001&&(m=1),this.x=(g-v)/m,this.y=(d-y)/m,this.z=(h-c)/m,this.w=Math.acos((u+p+f-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Yt(this.x,t.x,n.x),this.y=Yt(this.y,t.y,n.y),this.z=Yt(this.z,t.z,n.z),this.w=Yt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Yt(this.x,t,n),this.y=Yt(this.y,t,n),this.z=Yt(this.z,t,n),this.w=Yt(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Yt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ap=class extends Xs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ee(0,0,t,n),this.scissorTest=!1,this.viewport=new Ee(0,0,t,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Kn({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new jl(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends ap{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Pc=class extends Kn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var op=class extends Kn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=ze,this.minFilter=ze,this.wrapR=Hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ue=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,r,a,o,l,u,c,d,h,p,v,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,u,c,d,h,p,v,y,g)}set(t,n,i,s,r,a,o,l,u,c,d,h,p,v,y,g){let f=this.elements;return f[0]=t,f[4]=n,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=u,f[6]=c,f[10]=d,f[14]=h,f[3]=p,f[7]=v,f[11]=y,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Ul.setFromMatrixColumn(t,0).length(),r=1/Ul.setFromMatrixColumn(t,1).length(),a=1/Ul.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*c,p=a*d,v=o*c,y=o*d;n[0]=l*c,n[4]=-l*d,n[8]=u,n[1]=p+v*u,n[5]=h-y*u,n[9]=-o*l,n[2]=y-h*u,n[6]=v+p*u,n[10]=a*l}else if(t.order==="YXZ"){let h=l*c,p=l*d,v=u*c,y=u*d;n[0]=h+y*o,n[4]=v*o-p,n[8]=a*u,n[1]=a*d,n[5]=a*c,n[9]=-o,n[2]=p*o-v,n[6]=y+h*o,n[10]=a*l}else if(t.order==="ZXY"){let h=l*c,p=l*d,v=u*c,y=u*d;n[0]=h-y*o,n[4]=-a*d,n[8]=v+p*o,n[1]=p+v*o,n[5]=a*c,n[9]=y-h*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(t.order==="ZYX"){let h=a*c,p=a*d,v=o*c,y=o*d;n[0]=l*c,n[4]=v*u-p,n[8]=h*u+y,n[1]=l*d,n[5]=y*u+h,n[9]=p*u-v,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(t.order==="YZX"){let h=a*l,p=a*u,v=o*l,y=o*u;n[0]=l*c,n[4]=y-h*d,n[8]=v*d+p,n[1]=d,n[5]=a*c,n[9]=-o*c,n[2]=-u*c,n[6]=p*d+v,n[10]=h-y*d}else if(t.order==="XZY"){let h=a*l,p=a*u,v=o*l,y=o*u;n[0]=l*c,n[4]=-d,n[8]=u*c,n[1]=h*d+y,n[5]=a*c,n[9]=p*d-v,n[2]=v*d-p,n[6]=o*c,n[10]=y*d+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(B2,t,z2)}lookAt(t,n,i){let s=this.elements;return Ti.subVectors(t,n),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),ma.crossVectors(i,Ti),ma.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),ma.crossVectors(i,Ti)),ma.normalize(),bd.crossVectors(Ti,ma),s[0]=ma.x,s[4]=bd.x,s[8]=Ti.x,s[1]=ma.y,s[5]=bd.y,s[9]=Ti.y,s[2]=ma.z,s[6]=bd.z,s[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],d=i[5],h=i[9],p=i[13],v=i[2],y=i[6],g=i[10],f=i[14],m=i[3],x=i[7],S=i[11],M=i[15],T=s[0],_=s[4],b=s[8],R=s[12],w=s[1],L=s[5],U=s[9],N=s[13],P=s[2],H=s[6],X=s[10],B=s[14],K=s[3],W=s[7],$=s[11],ft=s[15];return r[0]=a*T+o*w+l*P+u*K,r[4]=a*_+o*L+l*H+u*W,r[8]=a*b+o*U+l*X+u*$,r[12]=a*R+o*N+l*B+u*ft,r[1]=c*T+d*w+h*P+p*K,r[5]=c*_+d*L+h*H+p*W,r[9]=c*b+d*U+h*X+p*$,r[13]=c*R+d*N+h*B+p*ft,r[2]=v*T+y*w+g*P+f*K,r[6]=v*_+y*L+g*H+f*W,r[10]=v*b+y*U+g*X+f*$,r[14]=v*R+y*N+g*B+f*ft,r[3]=m*T+x*w+S*P+M*K,r[7]=m*_+x*L+S*H+M*W,r[11]=m*b+x*U+S*X+M*$,r[15]=m*R+x*N+S*B+M*ft,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],u=t[13],c=t[2],d=t[6],h=t[10],p=t[14],v=t[3],y=t[7],g=t[11],f=t[15],m=l*p-u*h,x=o*p-u*d,S=o*h-l*d,M=a*p-u*c,T=a*h-l*c,_=a*d-o*c;return n*(y*m-g*x+f*S)-i*(v*m-g*M+f*T)+s*(v*x-y*M+f*_)-r*(v*S-y*T+g*_)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],u=t[6],c=t[10];return n*(a*c-o*u)-i*(r*c-o*l)+s*(r*u-a*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],c=t[8],d=t[9],h=t[10],p=t[11],v=t[12],y=t[13],g=t[14],f=t[15],m=n*o-i*a,x=n*l-s*a,S=n*u-r*a,M=i*l-s*o,T=i*u-r*o,_=s*u-r*l,b=c*y-d*v,R=c*g-h*v,w=c*f-p*v,L=d*g-h*y,U=d*f-p*y,N=h*f-p*g,P=m*N-x*U+S*L+M*w-T*R+_*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return t[0]=(o*N-l*U+u*L)*H,t[1]=(s*U-i*N-r*L)*H,t[2]=(y*_-g*T+f*M)*H,t[3]=(h*T-d*_-p*M)*H,t[4]=(l*w-a*N-u*R)*H,t[5]=(n*N-s*w+r*R)*H,t[6]=(g*S-v*_-f*x)*H,t[7]=(c*_-h*S+p*x)*H,t[8]=(a*U-o*w+u*b)*H,t[9]=(i*w-n*U-r*b)*H,t[10]=(v*T-y*S+f*m)*H,t[11]=(d*S-c*T-p*m)*H,t[12]=(o*R-a*L-l*b)*H,t[13]=(n*L-i*R+s*b)*H,t[14]=(y*x-v*M-g*m)*H,t[15]=(c*M-d*x+h*m)*H,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,o=t.y,l=t.z,u=r*a,c=r*o;return this.set(u*a+i,u*o-s*l,u*l+s*o,0,u*o+s*l,c*o+i,c*l-s*a,0,u*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,u=r+r,c=a+a,d=o+o,h=r*u,p=r*c,v=r*d,y=a*c,g=a*d,f=o*d,m=l*u,x=l*c,S=l*d,M=i.x,T=i.y,_=i.z;return s[0]=(1-(y+f))*M,s[1]=(p+S)*M,s[2]=(v-x)*M,s[3]=0,s[4]=(p-S)*T,s[5]=(1-(h+f))*T,s[6]=(g+m)*T,s[7]=0,s[8]=(v+x)*_,s[9]=(g-m)*_,s[10]=(1-(h+y))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Ul.set(s[0],s[1],s[2]).length(),o=Ul.set(s[4],s[5],s[6]).length(),l=Ul.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ds.copy(this);let u=1/a,c=1/o,d=1/l;return ds.elements[0]*=u,ds.elements[1]*=u,ds.elements[2]*=u,ds.elements[4]*=c,ds.elements[5]*=c,ds.elements[6]*=c,ds.elements[8]*=d,ds.elements[9]*=d,ds.elements[10]*=d,n.setFromRotationMatrix(ds),i.x=a,i.y=o,i.z=l,this}makePerspective(t,n,i,s,r,a,o=Ki,l=!1){let u=this.elements,c=2*r/(n-t),d=2*r/(i-s),h=(n+t)/(n-t),p=(i+s)/(i-s),v,y;if(l)v=r/(a-r),y=a*r/(a-r);else if(o===Ki)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Jl)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=d,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,n,i,s,r,a,o=Ki,l=!1){let u=this.elements,c=2/(n-t),d=2/(i-s),h=-(n+t)/(n-t),p=-(i+s)/(i-s),v,y;if(l)v=1/(a-r),y=a/(a-r);else if(o===Ki)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===Jl)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=d,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=v,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Ul=new V,ds=new Ue,B2=new V(0,0,0),z2=new V(1,1,1),ma=new V,bd=new V,Ti=new V,VT=new Ue,kT=new Ws,Er=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],c=s[9],d=s[2],h=s[6],p=s[10];switch(n){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return VT.makeRotationFromQuaternion(t),this.setFromRotationMatrix(VT,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return kT.setFromEuler(this),this.setFromQuaternion(kT,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Er.DEFAULT_ORDER="XYZ";var Bc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},F2=0,XT=new V,Il=new Ws,yr=new Ue,Td=new V,Ac=new V,H2=new V,G2=new Ws,WT=new V(1,0,0),qT=new V(0,1,0),YT=new V(0,0,1),ZT={type:"added"},V2={type:"removed"},Pl={type:"childadded",child:null},Z_={type:"childremoved",child:null},J_=!0,K_=!0,wi=class e extends Xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F2++}),this.uuid=lu(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Er,i=new Ws,s=new V(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new Pt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=J_,this.matrixWorldAutoUpdate=K_,this.matrixWorldNeedsUpdate=!1,this.layers=new Bc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Il.setFromAxisAngle(t,n),this.quaternion.multiply(Il),this}rotateOnWorldAxis(t,n){return Il.setFromAxisAngle(t,n),this.quaternion.premultiply(Il),this}rotateX(t){return this.rotateOnAxis(WT,t)}rotateY(t){return this.rotateOnAxis(qT,t)}rotateZ(t){return this.rotateOnAxis(YT,t)}translateOnAxis(t,n){return XT.copy(t).applyQuaternion(this.quaternion),this.position.add(XT.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(WT,t)}translateY(t){return this.translateOnAxis(qT,t)}translateZ(t){return this.translateOnAxis(YT,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(yr.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Td.copy(t):Td.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ac.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yr.lookAt(Ac,Td,this.up):yr.lookAt(Td,Ac,this.up),this.quaternion.setFromRotationMatrix(yr),s&&(yr.extractRotation(s.matrixWorld),Il.setFromRotationMatrix(yr),this.quaternion.premultiply(Il.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ZT),Pl.child=t,this.dispatchEvent(Pl),Pl.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(V2),Z_.child=t,this.dispatchEvent(Z_),Z_.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),yr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),yr.multiply(t.parent.matrixWorld)),t.applyMatrix4(yr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ZT),Pl.child=t,this.dispatchEvent(Pl),Pl.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ac,t,H2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ac,G2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let d=l[u];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(n){let o=a(t.geometries),l=a(t.materials),u=a(t.textures),c=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),J_}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),J_=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),K_}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),K_=t}};wi.DEFAULT_UP=new V(0,1,0);var vs=class extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},k2={type:"move"},$l=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let y of t.hand.values()){let g=n.getJointPose(y,i),f=this._getHandJoint(u,y);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let c=u.joints["index-finger-tip"],d=u.joints["thumb-tip"],h=c.position.distanceTo(d.position),p=.02,v=.005;u.inputState.pinching&&h>p+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&h<=p-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(k2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new vs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},ZE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ps={h:0,s:0,l:0},po={h:0,s:0,l:0};function Q_(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Kt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=te.workingColorSpace){return this.r=t,this.g=n,this.b=i,te.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=te.workingColorSpace){if(t=Zv(t,1),n=Yt(n,0,1),i=Yt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Q_(a,r,t+1/3),this.g=Q_(a,r,t),this.b=Q_(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,n=Pn){function i(r){r!==void 0&&parseFloat(r)<1&&wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Pn){let i=ZE[t.toLowerCase()];return i!==void 0?this.setHex(i,n):wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tr(t.r),this.g=Tr(t.g),this.b=Tr(t.b),this}copyLinearToSRGB(t){return this.r=ql(t.r),this.g=ql(t.g),this.b=ql(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return te.workingToColorSpace(In.copy(this),t),Math.round(Yt(In.r*255,0,255))*65536+Math.round(Yt(In.g*255,0,255))*256+Math.round(Yt(In.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=te.workingColorSpace){te.workingToColorSpace(In.copy(this),n);let i=In.r,s=In.g,r=In.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,u,c=(o+a)/2;if(o===a)l=0,u=0;else{let d=a-o;switch(u=c<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,n=te.workingColorSpace){return te.workingToColorSpace(In.copy(this),n),t.r=In.r,t.g=In.g,t.b=In.b,t}getStyle(t=Pn){te.workingToColorSpace(In.copy(this),t);let n=In.r,i=In.g,s=In.b;return t!==Pn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(ps),this.setHSL(ps.h+t,ps.s+n,ps.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(ps),t.getHSL(po),ps.s===0&&(ps.h=po.h),po.s===0&&(po.h=ps.h);let i=Nc(ps.h,po.h,n),s=Nc(ps.s,po.s,n),r=Nc(ps.l,po.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new Kt;Kt.NAMES=ZE;var zc=class extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},ms=new V,xr=new V,j_=new V,Sr=new V,Bl=new V,zl=new V,JT=new V,$_=new V,tv=new V,ev=new V,nv=new Ee,iv=new Ee,sv=new Ee,Fc=class e{constructor(t=new V,n=new V,i=new V){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),ms.subVectors(t,n),s.cross(ms);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){ms.subVectors(s,n),xr.subVectors(i,n),j_.subVectors(t,n);let a=ms.dot(ms),o=ms.dot(xr),l=ms.dot(j_),u=xr.dot(xr),c=xr.dot(j_),d=a*u-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(u*l-o*c)*h,v=(a*c-o*l)*h;return r.set(1-p-v,v,p)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,Sr)===null?!1:Sr.x>=0&&Sr.y>=0&&Sr.x+Sr.y<=1}static getInterpolation(t,n,i,s,r,a,o,l){return this.getBarycoord(t,n,i,s,Sr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Sr.x),l.addScaledVector(a,Sr.y),l.addScaledVector(o,Sr.z),l)}static getInterpolatedAttribute(t,n,i,s,r,a){return nv.setScalar(0),iv.setScalar(0),sv.setScalar(0),nv.fromBufferAttribute(t,n),iv.fromBufferAttribute(t,i),sv.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nv,r.x),a.addScaledVector(iv,r.y),a.addScaledVector(sv,r.z),a}static isFrontFacing(t,n,i,s){return ms.subVectors(i,n),xr.subVectors(t,n),ms.cross(xr).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ms.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),ms.cross(xr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,o;Bl.subVectors(s,i),zl.subVectors(r,i),$_.subVectors(t,i);let l=Bl.dot($_),u=zl.dot($_);if(l<=0&&u<=0)return n.copy(i);tv.subVectors(t,s);let c=Bl.dot(tv),d=zl.dot(tv);if(c>=0&&d<=c)return n.copy(s);let h=l*d-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),n.copy(i).addScaledVector(Bl,a);ev.subVectors(t,r);let p=Bl.dot(ev),v=zl.dot(ev);if(v>=0&&p<=v)return n.copy(r);let y=p*u-l*v;if(y<=0&&u>=0&&v<=0)return o=u/(u-v),n.copy(i).addScaledVector(zl,o);let g=c*v-p*d;if(g<=0&&d-c>=0&&p-v>=0)return JT.subVectors(r,s),o=(d-c)/(d-c+(p-v)),n.copy(s).addScaledVector(JT,o);let f=1/(g+y+h);return a=y*f,o=h*f,n.copy(i).addScaledVector(Bl,a).addScaledVector(zl,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ya=class{constructor(t=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(gs.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(gs.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=gs.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gs):gs.fromBufferAttribute(r,a),gs.applyMatrix4(t.matrixWorld),this.expandByPoint(gs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ed.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ed.copy(i.boundingBox)),Ed.applyMatrix4(t.matrixWorld),this.union(Ed)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gs),gs.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(wc),Ad.subVectors(this.max,wc),Fl.subVectors(t.a,wc),Hl.subVectors(t.b,wc),Gl.subVectors(t.c,wc),!rv(X2,Fl,Hl,Gl,Ad)))return!1;ga.subVectors(Hl,Fl),_a.subVectors(Gl,Hl),mo.subVectors(Fl,Gl);let n=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-mo.z,mo.y,ga.z,0,-ga.x,_a.z,0,-_a.x,mo.z,0,-mo.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-mo.y,mo.x,0];return rv(n,Fl,Hl,Gl,Ad)?(wd.crossVectors(ga,_a),n=[wd.x,wd.y,wd.z],rv(n,Fl,Hl,Gl,Ad)):!1}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mr=[new V,new V,new V,new V,new V,new V,new V,new V],gs=new V,Ed=new ya,Fl=new V,Hl=new V,Gl=new V,ga=new V,_a=new V,mo=new V,wc=new V,Ad=new V,wd=new V,go=new V,X2=[1,0,0,0,1,0,0,0,1];function rv(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){go.fromArray(e,r);let o=s.x*Math.abs(go.x)+s.y*Math.abs(go.y)+s.z*Math.abs(go.z),l=t.dot(go),u=n.dot(go),c=i.dot(go);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var nn=new V,Rd=new It,W2=0,Vs=class extends Xs{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W2++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=GE,this.updateRanges=[],this.gpuType=$i,this.version=0,this._normalizationScale=t!==void 0?Jv(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Rd.fromBufferAttribute(this,n),Rd.applyMatrix3(t),this.setXY(n,Rd.x,Rd.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix3(t),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix4(t),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyNormalMatrix(t),this.setXYZ(n,nn.x,nn.y,nn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.transformDirection(t),this.setXYZ(n,nn.x,nn.y,nn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):qE(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):YE(t,this.array)}};var Hc=class extends Vs{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Gc=class extends Vs{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Ie=class extends Vs{constructor(t,n,i){super(new Float32Array(t),n,i)}},q2=new ya,Rc=new V,av=new V,tu=class{constructor(t=new V,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):q2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rc.subVectors(t,this.center);let n=Rc.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Rc,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(av.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rc.copy(t.center).add(av)),this.expandByPoint(Rc.copy(t.center).sub(av))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Y2=0,Ji=new Ue,ov=new wi,Vl=new V,Ei=new ya,Cc=new ya,zs=new V,Cd=new V,Dd=new V,Qi=class e extends Xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y2++}),this.uuid=lu(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(g2(t)?Gc:Hc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Pt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ji.makeRotationFromQuaternion(t),this.applyMatrix4(Ji),this}rotateX(t){return Ji.makeRotationX(t),this.applyMatrix4(Ji),this}rotateY(t){return Ji.makeRotationY(t),this.applyMatrix4(Ji),this}rotateZ(t){return Ji.makeRotationZ(t),this.applyMatrix4(Ji),this}translate(t,n,i){return Ji.makeTranslation(t,n,i),this.applyMatrix4(Ji),this}scale(t,n,i){return Ji.makeScale(t,n,i),this.applyMatrix4(Ji),this}lookAt(t){return ov.lookAt(t),ov.updateMatrix(),this.applyMatrix4(ov.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vl).negate(),this.translate(Vl.x,Vl.y,Vl.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ya);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Cd.addVectors(this.boundingBox.min,Ei.min),Dd.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Cd),this.boundingBox.expandByPoint(Dd)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new tu);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];Cc.setFromBufferAttribute(o),this.morphTargetsRelative?(Cd.addVectors(Ei.min,Cc.min),Dd.addVectors(Ei.max,Cc.max),Ei.expandByPoint(Cd),Ei.expandByPoint(Dd)):(Ei.expandByPoint(Cc.min),Ei.expandByPoint(Cc.max))}Ei.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)zs.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(zs));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)zs.fromBufferAttribute(o,u),l&&(Vl.fromBufferAttribute(t,u),zs.add(Vl)),s=Math.max(s,i.distanceToSquared(zs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Vs(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new V,l[R]=new V;let c=new V,d=new V,h=new V,p=new It,v=new It,y=new It,g=new V,f=new V;function m(R,w,L){u[R]=u[w]=u[L]=1,c.fromBufferAttribute(i,R),d.fromBufferAttribute(i,w),h.fromBufferAttribute(i,L),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,w),y.fromBufferAttribute(r,L),d.sub(c),h.sub(c),v.sub(p),y.sub(p);let U=1/(v.x*y.y-y.x*v.y);isFinite(U)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(h,-v.y).multiplyScalar(U),f.copy(h).multiplyScalar(v.x).addScaledVector(d,-y.x).multiplyScalar(U),o[R].add(g),o[w].add(g),o[L].add(g),l[R].add(f),l[w].add(f),l[L].add(f))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,w=x.length;R<w;++R){let L=x[R],U=L.start,N=L.count;for(let P=U,H=Math.min(t.count,U+N);P<H;P+=3)m(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new V,M=new V,T=new V,_=new V;function b(R){T.fromBufferAttribute(s,R),_.copy(T);let w=o[R];S.copy(w),S.sub(T.multiplyScalar(T.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),M.crossVectors(_,w);let U=M.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,U)}for(let R=0,w=i.count;R<w;++R)u[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Vs(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,u=new V,c=new V,d=new V;if(t)for(let h=0,p=t.count;h<p;h+=3){let v=t.getX(h+0),y=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(n,v),r.fromBufferAttribute(n,y),a.fromBufferAttribute(n,g),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,g),o.add(c),l.add(c),u.add(c),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let h=0,p=n.count;h<p;h+=3)s.fromBufferAttribute(n,h+0),r.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)zs.fromBufferAttribute(t,n),zs.normalize(),t.setXYZ(n,zs.x,zs.y,zs.z)}toNonIndexed(){function t(o,l){let u=o.array,c=o.itemSize,d=o.normalized,h=new u.constructor(l.length*c),p=0,v=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?p=l[y]*o.data.stride+o.offset:p=l[y]*c;for(let f=0;f<c;f++)h[v++]=u[p++]}return new Vs(h,c,d)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=t(l,i);n.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let c=0,d=u.length;c<d;c++){let h=u[c],p=t(h,i);l.push(p)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let d=0,h=u.length;d<h;d++){let p=u[d];c.push(p.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(n))}let r=t.morphAttributes;for(let u in r){let c=[],d=r[u];for(let h=0,p=d.length;h<p;h++)c.push(d[h].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,c=a.length;u<c;u++){let d=a[u];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var lv=new V,Z2=new V,J2=new Pt,_s=class{constructor(t=new V(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=lv.subVectors(i,n).cross(Z2.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(lv),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||J2.getNormalMatrix(t),s=this.coplanarPoint(lv).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},K2=0,Ar=class extends Xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:K2++}),this.uuid=lu(),this.name="",this.type="Material",this.blending=au,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tv,this.blendDst=Ev,this.blendEquation=xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Yl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=IE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jd,this.stencilZFail=Jd,this.stencilZPass=Jd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){wt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){wt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new _s().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new It().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new It().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var br=new V,uv=new V,Nd=new V,Ld=new V,lp=class{constructor(t=new V,n=new V(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,br)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=br.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(br.copy(this.origin).addScaledVector(this.direction,n),br.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){uv.copy(t).add(n).multiplyScalar(.5),Nd.copy(n).sub(t).normalize(),Ld.copy(this.origin).sub(uv);let r=t.distanceTo(n)*.5,a=-this.direction.dot(Nd),o=Ld.dot(this.direction),l=-Ld.dot(Nd),u=Ld.lengthSq(),c=Math.abs(1-a*a),d,h,p,v;if(c>0)if(d=a*l-o,h=a*o-l,v=r*c,d>=0)if(h>=-v)if(h<=v){let y=1/c;d*=y,h*=y,p=d*(d+a*h+2*o)+h*(a*d+h+2*l)+u}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+u;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+u;else h<=-v?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+u):h<=v?(d=0,h=Math.min(Math.max(-r,-l),r),p=h*(h+2*l)+u):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),p=-d*d+h*(h+2*l)+u);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(uv).addScaledVector(Nd,h),p}intersectSphere(t,n){if(t.radius<0)return null;br.subVectors(t.center,this.origin);let i=br.dot(this.direction),s=br.dot(br)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,o,l,u=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,h=this.origin;return u>=0?(i=(t.min.x-h.x)*u,s=(t.max.x-h.x)*u):(i=(t.max.x-h.x)*u,s=(t.min.x-h.x)*u),c>=0?(r=(t.min.y-h.y)*c,a=(t.max.y-h.y)*c):(r=(t.max.y-h.y)*c,a=(t.min.y-h.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,br)!==null}intersectTriangle(t,n,i,s,r){let a=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,d=t.x-a.x,h=t.y-a.y,p=t.z-a.z,v=n.x-a.x,y=n.y-a.y,g=n.z-a.z,f=i.x-a.x,m=i.y-a.y,x=i.z-a.z,S=Math.abs(l),M=Math.abs(u),T=Math.abs(c),_,b,R,w,L,U,N,P,H,X,B,K;if(S>=M&&S>=T?(R=l,U=d,H=v,K=f,l>=0?(_=u,b=c,w=h,L=p,N=y,P=g,X=m,B=x):(_=c,b=u,w=p,L=h,N=g,P=y,X=x,B=m)):M>=T?(R=u,U=h,H=y,K=m,u>=0?(_=c,b=l,w=p,L=d,N=g,P=v,X=x,B=f):(_=l,b=c,w=d,L=p,N=v,P=g,X=f,B=x)):(R=c,U=p,H=g,K=x,c>=0?(_=l,b=u,w=d,L=h,N=v,P=y,X=f,B=m):(_=u,b=l,w=h,L=d,N=y,P=v,X=m,B=f)),R===0)return null;let W=_/R,$=b/R,ft=1/R,vt=w-W*U,Vt=L-$*U,q=N-W*H,at=P-$*H,xt=X-W*K,At=B-$*K,gt=xt*at-At*q,Ft=vt*At-Vt*xt,Qe=q*Vt-at*vt;if(s){if(gt<0||Ft<0||Qe<0)return null}else if((gt<0||Ft<0||Qe<0)&&(gt>0||Ft>0||Qe>0))return null;let Rt=gt+Ft+Qe;if(Rt===0)return null;let ue=ft*(gt*U+Ft*H+Qe*K);return(Rt>0?ue<0:ue>0)?null:this.at(ue/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},eu=class extends Ar{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=Av,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},KT=new Ue,_o=new lp,Od=new tu,QT=new V,Ud=new V,Id=new V,Pd=new V,jT=new V,$T=new V,tE=new V,Bd=new It,zd=new It,Fd=new It,cv=new Ee,Hd=new Ee,eE=new V,Gd=new V,qe=class extends wi{constructor(t=new Qi,n=new eu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){return this.getVertexAttribute("position",t,n)}getVertexAttribute(t,n,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,n);let l=this.morphTargetInfluences;if(a&&l){Hd.setScalar(0);for(let u=0,c=a.length;u<c;u++){let d=l[u];d!==0&&(cv.fromBufferAttribute(a[u],n),o?Hd.addScaledVector(cv,d):Hd.addScaledVector(cv.sub(i),d))}i.add(Hd)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Od.copy(i.boundingSphere),Od.applyMatrix4(r),_o.copy(t.ray).recast(t.near),!(Od.containsPoint(_o.origin)===!1&&(_o.intersectSphere(Od,QT)===null||_o.origin.distanceToSquared(QT)>(t.far-t.near)**2))&&(KT.copy(r).invert(),_o.copy(t.ray).applyMatrix4(KT),!(i.boundingBox!==null&&_o.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,_o)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=h.length;v<y;v++){let g=h[v],f=a[g.materialIndex],m=Math.max(g.start,p.start),x=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let S=m,M=x;S<M;S+=3){let T=o.getX(S),_=o.getX(S+1),b=o.getX(S+2);s=Vd(this,f,t,i,u,c,d,T,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(o.count,p.start+p.count);for(let g=v,f=y;g<f;g+=3){let m=o.getX(g),x=o.getX(g+1),S=o.getX(g+2);s=Vd(this,a,t,i,u,c,d,m,x,S),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=h.length;v<y;v++){let g=h[v],f=a[g.materialIndex],m=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let S=m,M=x;S<M;S+=3){let T=S,_=S+1,b=S+2;s=Vd(this,f,t,i,u,c,d,T,_,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{let v=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=v,f=y;g<f;g+=3){let m=g,x=g+1,S=g+2;s=Vd(this,a,t,i,u,c,d,m,x,S),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}};function Q2(e,t,n,i,s,r,a,o){let l;if(t.side===An?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Zs,o),l===null)return null;Gd.copy(o),Gd.applyMatrix4(e.matrixWorld);let u=n.ray.origin.distanceTo(Gd);return u<n.near||u>n.far?null:{distance:u,point:Gd.clone(),object:e}}function Vd(e,t,n,i,s,r,a,o,l,u){e.getVertexAttribute("position",o,Ud),e.getVertexAttribute("position",l,Id),e.getVertexAttribute("position",u,Pd);let c=Q2(e,t,n,i,Ud,Id,Pd,eE);if(c){let d=new V;Fc.getBarycoord(eE,Ud,Id,Pd,d),s&&(e.getVertexAttribute("uv",o,Bd),e.getVertexAttribute("uv",l,zd),e.getVertexAttribute("uv",u,Fd),c.uv=new It().addScaledVector(Bd,d.x).addScaledVector(zd,d.y).addScaledVector(Fd,d.z)),r&&(e.getVertexAttribute("uv1",o,Bd),e.getVertexAttribute("uv1",l,zd),e.getVertexAttribute("uv1",u,Fd),c.uv1=new It().addScaledVector(Bd,d.x).addScaledVector(zd,d.y).addScaledVector(Fd,d.z)),a&&(e.getVertexAttribute("normal",o,jT),e.getVertexAttribute("normal",l,$T),e.getVertexAttribute("normal",u,tE),c.normal=new V().addScaledVector(jT,d.x).addScaledVector($T,d.y).addScaledVector(tE,d.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:l,c:u,normal:new V,materialIndex:0};Fc.getNormal(Ud,Id,Pd,h.normal),c.face=h,c.barycoord=d}return c}var up=class extends Kn{constructor(t=null,n=1,i=1,s,r,a,o,l,u=ze,c=ze,d,h){super(null,a,o,l,u,c,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vo=new tu,j2=new It(.5,.5),kd=new V,xa=class{constructor(t=new _s,n=new _s,i=new _s,s=new _s,r=new _s,a=new _s){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ki,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],u=r[3],c=r[4],d=r[5],h=r[6],p=r[7],v=r[8],y=r[9],g=r[10],f=r[11],m=r[12],x=r[13],S=r[14],M=r[15];if(s[0].setComponents(u-a,p-c,f-v,M-m).normalize(),s[1].setComponents(u+a,p+c,f+v,M+m).normalize(),s[2].setComponents(u+o,p+d,f+y,M+x).normalize(),s[3].setComponents(u-o,p-d,f-y,M-x).normalize(),i)s[4].setComponents(l,h,g,S).normalize(),s[5].setComponents(u-l,p-h,f-g,M-S).normalize();else if(s[4].setComponents(u-l,p-h,f-g,M-S).normalize(),n===Ki)s[5].setComponents(u+l,p+h,f+g,M+S).normalize();else if(n===Jl)s[5].setComponents(l,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vo)}intersectsSprite(t){vo.center.set(0,0,0);let n=j2.distanceTo(t.center);return vo.radius=.7071067811865476+n,vo.applyMatrix4(t.matrixWorld),this.intersectsSphere(vo)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(kd.x=s.normal.x>0?t.max.x:t.min.x,kd.y=s.normal.y>0?t.max.y:t.min.y,kd.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(kd)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nE=new Ue,cp=class e{constructor(){this.coordinateSystem=Ki,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];nE.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new xa),i[s].setFromProjectionMatrix(nE,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new xa),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var Vc=class extends Kn{constructor(t=[],n=Cr,i,s,r,a,o,l,u,c){super(t,n,i,s,r,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},nu=class extends Kn{constructor(t,n,i,s,r,a,o,l,u){super(t,n,i,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wr=class extends Kn{constructor(t,n,i=ys,s,r,a,o=ze,l=ze,u,c=ks,d=1){if(c!==ks&&c!==Ks)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:n,depth:d};super(h,s,r,a,o,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},kc=class extends wr{constructor(t,n=ys,i=Cr,s,r,a=ze,o=ze,l,u=ks){let c={width:t,height:t,depth:1},d=[c,c,c,c,c,c];super(t,t,n,i,s,r,a,o,l,u),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xc=class extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},qs=class e extends Qi{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],c=[],d=[],h=0,p=0;v("z","y","x",-1,-1,i,n,t,a,r,0),v("z","y","x",1,-1,i,n,-t,a,r,1),v("x","z","y",1,1,t,i,n,s,a,2),v("x","z","y",1,-1,t,i,-n,s,a,3),v("x","y","z",1,-1,t,n,i,s,r,4),v("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(d,2));function v(y,g,f,m,x,S,M,T,_,b,R){let w=S/_,L=M/b,U=S/2,N=M/2,P=T/2,H=_+1,X=b+1,B=0,K=0,W=new V;for(let $=0;$<X;$++){let ft=$*L-N;for(let vt=0;vt<H;vt++){let Vt=vt*w-U;W[y]=Vt*m,W[g]=ft*x,W[f]=P,u.push(W.x,W.y,W.z),W[y]=0,W[g]=0,W[f]=T>0?1:-1,c.push(W.x,W.y,W.z),d.push(vt/_),d.push(1-$/b),B+=1}}for(let $=0;$<b;$++)for(let ft=0;ft<_;ft++){let vt=h+ft+H*$,Vt=h+ft+H*($+1),q=h+(ft+1)+H*($+1),at=h+(ft+1)+H*$;l.push(vt,Vt,at),l.push(Vt,q,at),K+=6}o.addGroup(p,K,R),p+=K,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Wc=class e extends Qi{constructor(t=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);let r=[],a=[],o=[],l=[],u=new V,c=new It;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=n;d++,h+=3){let p=i+d/n*s;u.x=t*Math.cos(p),u.y=t*Math.sin(p),a.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(a[h]/t+1)/2,c.y=(a[h+1]/t+1)/2,l.push(c.x,c.y)}for(let d=1;d<=n;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(o,3)),this.setAttribute("uv",new Ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qc=class e extends Qi{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],h=[],p=[],v=0,y=[],g=i/2,f=0;m(),a===!1&&(t>0&&x(!0),n>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(p,2));function m(){let S=new V,M=new V,T=0,_=(n-t)/i;for(let b=0;b<=r;b++){let R=[],w=b/r,L=w*(n-t)+t;for(let U=0;U<=s;U++){let N=U/s,P=N*l+o,H=Math.sin(P),X=Math.cos(P);M.x=L*H,M.y=-w*i+g,M.z=L*X,d.push(M.x,M.y,M.z),S.set(H,_,X).normalize(),h.push(S.x,S.y,S.z),p.push(N,1-w),R.push(v++)}y.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let w=y[R][b],L=y[R+1][b],U=y[R+1][b+1],N=y[R][b+1];(t>0||R!==0)&&(c.push(w,L,N),T+=3),(n>0||R!==r-1)&&(c.push(L,U,N),T+=3)}u.addGroup(f,T,0),f+=T}function x(S){let M=v,T=new It,_=new V,b=0,R=S===!0?t:n,w=S===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*w,0),h.push(0,w,0),p.push(.5,.5),v++;let L=v;for(let U=0;U<=s;U++){let P=U/s*l+o,H=Math.cos(P),X=Math.sin(P);_.x=R*X,_.y=g*w,_.z=R*H,d.push(_.x,_.y,_.z),h.push(0,w,0),T.x=H*.5+.5,T.y=X*.5*w+.5,p.push(T.x,T.y),v++}for(let U=0;U<s;U++){let N=M+U,P=L+U;S===!0?c.push(P,P+1,N):c.push(P+1,P,N),b+=3}u.addGroup(f,b,S===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Yc=class e extends Qi{constructor(t=[new It(0,-.5),new It(.5,0),new It(0,.5)],n=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:n,phiStart:i,phiLength:s},n=Math.floor(n),s=Yt(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],u=[],c=1/n,d=new V,h=new It,p=new V,v=new V,y=new V,g=0,f=0;for(let m=0;m<=t.length-1;m++)switch(m){case 0:g=t[m+1].x-t[m].x,f=t[m+1].y-t[m].y,p.x=f*1,p.y=-g,p.z=f*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[m+1].x-t[m].x,f=t[m+1].y-t[m].y,p.x=f*1,p.y=-g,p.z=f*0,v.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(v)}for(let m=0;m<=n;m++){let x=i+m*c*s,S=Math.sin(x),M=Math.cos(x);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*S,d.y=t[T].y,d.z=t[T].x*M,a.push(d.x,d.y,d.z),h.x=m/n,h.y=T/(t.length-1),o.push(h.x,h.y);let _=l[3*T+0]*S,b=l[3*T+1],R=l[3*T+0]*M;u.push(_,b,R)}}for(let m=0;m<n;m++)for(let x=0;x<t.length-1;x++){let S=x+m*t.length,M=S,T=S+t.length,_=S+t.length+1,b=S+1;r.push(M,T,b),r.push(_,b,T)}this.setIndex(r),this.setAttribute("position",new Ie(a,3)),this.setAttribute("uv",new Ie(o,2)),this.setAttribute("normal",new Ie(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}};var Rr=class e extends Qi{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,o=Math.floor(i),l=Math.floor(s),u=o+1,c=l+1,d=t/o,h=n/l,p=[],v=[],y=[],g=[];for(let f=0;f<c;f++){let m=f*h-a;for(let x=0;x<u;x++){let S=x*d-r;v.push(S,-m,0),y.push(0,0,1),g.push(x/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let m=0;m<o;m++){let x=m+u*f,S=m+u*(f+1),M=m+1+u*(f+1),T=m+1+u*f;p.push(x,S,T),p.push(S,M,T)}this.setIndex(p),this.setAttribute("position",new Ie(v,3)),this.setAttribute("normal",new Ie(y,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var Zc=class e extends Qi{constructor(t=1,n=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:n,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],u=[],c=[],d=[],h=new V,p=new V,v=new V;for(let y=0;y<=i;y++){let g=a+y/i*o;for(let f=0;f<=s;f++){let m=f/s*r;p.x=(t+n*Math.cos(g))*Math.cos(m),p.y=(t+n*Math.cos(g))*Math.sin(m),p.z=n*Math.sin(g),u.push(p.x,p.y,p.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),v.subVectors(p,h).normalize(),c.push(v.x,v.y,v.z),d.push(f/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let f=(s+1)*y+g-1,m=(s+1)*(y-1)+g-1,x=(s+1)*(y-1)+g,S=(s+1)*y+g;l.push(f,m,S),l.push(m,x,S)}this.setIndex(l),this.setAttribute("position",new Ie(u,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Jc=class extends Ar{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function bo(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(iE(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(iE(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function zn(e){let t={};for(let n=0;n<e.length;n++){let i=bo(e[n]);for(let s in i)t[s]=i[s]}return t}function iE(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function $2(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Kv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var JE={clone:bo,merge:zn},tD=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,eD=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ys=class extends Ar{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tD,this.fragmentShader=eD,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bo(t.uniforms),this.uniformsGroups=$2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new It().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Pt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ue().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},hp=class extends Ys{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ri=class extends Ar{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=um,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fp=class extends Ar{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=OE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dp=class extends Ar{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function kl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Xd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sa=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],t<s)break e}a=n.length;break n}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break e}a=i,i=0;break n}break t}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pp=class extends Sa{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dv,endingEnd:dv}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pv:r=t,o=2*n-i;break;case mv:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pv:a=t,l=2*i-n;break;case mv:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=n}let u=(i-n)*.5,c=this.valueSize;this._weightPrev=u/(n-o),this._weightNext=u/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,c=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,v=(i-n)/(s-n),y=v*v,g=y*v,f=-h*g+2*h*y-h*v,m=(1+h)*g+(-1.5-2*h)*y+(-.5+h)*v+1,x=(-1-p)*g+(1.5+p)*y+.5*v,S=p*g-p*y;for(let M=0;M!==o;++M)r[M]=f*a[c+M]+m*a[u+M]+x*a[l+M]+S*a[d+M];return r}},mp=class extends Sa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,c=(i-n)/(s-n),d=1-c;for(let h=0;h!==o;++h)r[h]=a[u+h]*d+a[l+h]*c;return r}},gp=class extends Sa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_p=class extends Sa{interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,c=this.inTangents,d=this.outTangents;if(!c||!d){let v=(i-n)/(s-n),y=1-v;for(let g=0;g!==o;++g)r[g]=a[u+g]*y+a[l+g]*v;return r}let h=o*2,p=t-1;for(let v=0;v!==o;++v){let y=a[u+v],g=a[l+v],f=p*h+v*2,m=d[f],x=d[f+1],S=t*h+v*2,M=c[S],T=c[S+1],_=iD(i,n,m,M,s);r[v]=KE(_,y,x,T,g)}return r}};function KE(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function nD(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function iD(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=KE(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=nD(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ci=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kl(n,this.TimeBufferType),this.values=kl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:kl(t.times,Array),values:kl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Xd(t.settings)&&(i.settings={inTangents:kl(t.settings.inTangents,Array),outTangents:kl(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new _p(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Lc:n=this.InterpolantFactoryMethodDiscrete;break;case sp:n=this.InterpolantFactoryMethodLinear;break;case Zd:n=this.InterpolantFactoryMethodSmooth;break;case fv:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return wt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lc;case this.InterpolantFactoryMethodLinear:return sp;case this.InterpolantFactoryMethodSmooth:return Zd;case this.InterpolantFactoryMethodBezier:return fv}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;Xd(this.settings)&&(sE(this.settings.inTangents,t),sE(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;Xd(this.settings)&&(rE(this.settings.inTangents,t),rE(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&v2(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){Nt("KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Zd,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=t[o],c=t[o+1];if(u!==c&&(o!==1||u!==t[0]))if(s)l=!0;else{let d=o*i,h=d-i,p=d+i;for(let v=0;v!==i;++v){let y=n[d+v];if(y!==n[h+v]||y!==n[p+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,h=a*i;for(let p=0;p!==i;++p)n[h+p]=n[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,u=0;u!==i;++u)n[l+u]=n[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,Xd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sE(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function rE(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=sp;var Ma=class extends Ci{constructor(t,n,i){super(t,n,i)}};Ma.prototype.ValueTypeName="bool";Ma.prototype.ValueBufferType=Array;Ma.prototype.DefaultInterpolation=Lc;Ma.prototype.InterpolantFactoryMethodLinear=void 0;Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var vp=class extends Ci{constructor(t,n,i,s){super(t,n,i,s)}};vp.prototype.ValueTypeName="color";var yp=class extends Ci{constructor(t,n,i,s){super(t,n,i,s)}};yp.prototype.ValueTypeName="number";var xp=class extends Sa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),u=t*o;for(let c=u+o;u!==c;u+=4)Ws.slerpFlat(r,0,a,u-o,a,u,l);return r}},Kc=class extends Ci{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new xp(this.times,this.values,this.getValueSize(),t)}};Kc.prototype.ValueTypeName="quaternion";Kc.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends Ci{constructor(t,n,i){super(t,n,i)}};ba.prototype.ValueTypeName="string";ba.prototype.ValueBufferType=Array;ba.prototype.DefaultInterpolation=Lc;ba.prototype.InterpolantFactoryMethodLinear=void 0;ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Sp=class extends Ci{constructor(t,n,i,s){super(t,n,i,s)}};Sp.prototype.ValueTypeName="vector";var Mp=class{constructor(t,n,i){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,d){return u.push(c,d),this},this.removeHandler=function(c){let d=u.indexOf(c);return d!==-1&&u.splice(d,2),this},this.getHandler=function(c){for(let d=0,h=u.length;d<h;d+=2){let p=u[d],v=u[d+1];if(p.global&&(p.lastIndex=0),p.test(c))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},QE=new Mp,bp=class{constructor(t){this.manager=t!==void 0?t:QE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bp.DEFAULT_MATERIAL_NAME="__DEFAULT";var iu=class extends wi{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var hv=new Ue,aE=new V,oE=new V,Qc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;aE.setFromMatrixPosition(t.matrixWorld),n.position.copy(aE),oE.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(oE),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){hv.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(hv,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Jl||t.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),n.multiply(hv)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wd=new V,qd=new Ws,Fs=new V,jc=class extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wd,qd,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wd,qd,Fs.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){let s=super.updateWorldMatrix(t,n,i);return this.matrixWorld.decompose(Wd,qd,Fs),Fs.x===1&&Fs.y===1&&Fs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wd,qd,Fs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},va=new V,lE=new It,uE=new It,Bn=class extends jc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Ql*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Dc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ql*2*Math.atan(Math.tan(Dc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){va.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(va.x,va.y).multiplyScalar(-t/va.z),va.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(va.x,va.y).multiplyScalar(-t/va.z)}getViewSize(t,n){return this.getViewBounds(t,lE,uE),n.subVectors(uE,lE)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Dc*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/u,s*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var gv=class extends Qc{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0}},$c=class extends iu{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new gv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},th=class extends jc{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},_v=class extends Qc{constructor(){super(new th(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},eh=class extends iu{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.target=new wi,this.shadow=new _v}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},nh=class extends iu{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var Xl=-90,Wl=1,su=class extends wi{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(Xl,Wl,t,n);s.layers=this.layers,this.add(s);let r=new Bn(Xl,Wl,t,n);r.layers=this.layers,this.add(r);let a=new Bn(Xl,Wl,t,n);a.layers=this.layers,this.add(a);let o=new Bn(Xl,Wl,t,n);o.layers=this.layers,this.add(o);let l=new Bn(Xl,Wl,t,n);l.layers=this.layers,this.add(l);let u=new Bn(Xl,Wl,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let u of n)this.remove(u);if(t===Ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Jl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,c]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(d,h,p),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Tp=class extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Qv="\\[\\]\\.:\\/",sD=new RegExp("["+Qv+"]","g"),jv="[^"+Qv+"]",rD="[^"+Qv.replace("\\.","")+"]",aD=/((?:WC+[\/:])*)/.source.replace("WC",jv),oD=/(WCOD+)?/.source.replace("WCOD",rD),lD=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jv),uD=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jv),cD=new RegExp("^"+aD+oD+lD+uD+"$"),hD=["material","materials","bones","map"],Yd=["__proto__","constructor","prototype"],vv=class{constructor(t,n,i){let s=i||we.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},we=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sD,"")}static parseTrackName(t){let n=cD.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);hD.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Yd.includes(i)||Yd.includes(n.objectIndex)||Yd.includes(s)||Yd.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=n.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=n.nodeName;Nt("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=vv;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tB=new Float32Array(1);var ih=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,wt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=performance.now();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}};var yv=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};function $v(e,t,n,i){let s=fD(i);switch(n){case Hv:return e*t;case Vv:return e*t/s.components*s.byteLength;case Dp:return e*t/s.components*s.byteLength;case Ea:return e*t*2/s.components*s.byteLength;case Np:return e*t*2/s.components*s.byteLength;case Gv:return e*t*3/s.components*s.byteLength;case Ss:return e*t*4/s.components*s.byteLength;case Lp:return e*t*4/s.components*s.byteLength;case oh:case lh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case uh:case ch:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Up:case Pp:return Math.max(e,16)*Math.max(t,8)/4;case Op:case Ip:return Math.max(e,8)*Math.max(t,8)/2;case Bp:case zp:case Hp:case Gp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Fp:case hh:case Vp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case kp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Xp:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Wp:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case qp:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Yp:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Zp:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Jp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Kp:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Qp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case jp:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case $p:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case tm:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case em:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nm:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case im:case sm:case rm:return Math.ceil(e/4)*Math.ceil(t/4)*16;case am:case om:return Math.ceil(e/4)*Math.ceil(t/4)*8;case fh:case lm:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function fD(e){switch(e){case ai:case Pv:return{byteLength:1,components:1};case ou:case Bv:case xs:return{byteLength:2,components:1};case Rp:case Cp:return{byteLength:2,components:4};case ys:case wp:case $i:return{byteLength:4,components:1};case zv:case Fv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function yA(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function pD(e){let t=new WeakMap;function n(l,u){let c=l.array,d=l.usage,h=c.byteLength,p=e.createBuffer();e.bindBuffer(u,p),e.bufferData(u,c,d),l.onUploadCallback();let v;if(c instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)v=e.HALF_FLOAT;else if(c instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=e.SHORT;else if(c instanceof Uint32Array)v=e.UNSIGNED_INT;else if(c instanceof Int32Array)v=e.INT;else if(c instanceof Int8Array)v=e.BYTE;else if(c instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,u,c){let d=u.array,h=u.updateRanges;if(e.bindBuffer(c,l),h.length===0)e.bufferSubData(c,0,d);else{h.sort(s);let p=0;for(let v=1;v<h.length;v++){let y=h[p],g=h[v];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++p,h[p]=g)}h.length=p+1;for(let v=0,y=h.length;v<y;v++){let g=h[v];e.bufferSubData(c,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=t.get(l);u&&(e.deleteBuffer(u.buffer),t.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,n(l,u));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,u),c.version=l.version}}return{get:r,remove:a,update:o}}var mD=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gD=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,_D=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vD=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yD=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xD=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,SD=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,MD=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bD=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,TD=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ED=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,AD=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wD=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,RD=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,CD=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,DD=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ND=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,OD=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,UD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ID=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,PD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,BD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,zD=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,FD=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,HD=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,GD=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,VD=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kD=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,XD="gl_FragColor = linearToOutputTexel( gl_FragColor );",WD=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,qD=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,YD=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ZD=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,JD=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,KD=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,QD=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jD=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$D=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tN=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eN=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,nN=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sN=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rN=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,aN=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,oN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lN=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cN=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hN=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,fN=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,dN=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pN=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,mN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gN=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,_N=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,SN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,MN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,TN=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,EN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,AN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RN=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,CN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DN=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,NN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ON=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,UN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PN=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,BN=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,zN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,FN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,HN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,GN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,VN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kN=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,XN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ZN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,JN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KN=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,QN=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,jN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$N=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tL=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eL=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,nL=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iL=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sL=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rL=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,aL=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,oL=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lL=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,uL=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,cL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dL=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pL=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mL=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_L=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yL=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xL=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,SL=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,ML=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,bL=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,TL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,EL=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AL=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wL=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,RL=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,CL=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,DL=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,NL=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,LL=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,OL=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,UL=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,IL=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,PL=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,BL=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zL=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,FL=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,HL=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,GL=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,VL=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,kL=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,XL=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,WL=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qL=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,YL=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xt={alphahash_fragment:mD,alphahash_pars_fragment:gD,alphamap_fragment:_D,alphamap_pars_fragment:vD,alphatest_fragment:yD,alphatest_pars_fragment:xD,aomap_fragment:SD,aomap_pars_fragment:MD,batching_pars_vertex:bD,batching_vertex:TD,begin_vertex:ED,beginnormal_vertex:AD,bsdfs:wD,iridescence_fragment:RD,bumpmap_pars_fragment:CD,clipping_planes_fragment:DD,clipping_planes_pars_fragment:ND,clipping_planes_pars_vertex:LD,clipping_planes_vertex:OD,color_fragment:UD,color_pars_fragment:ID,color_pars_vertex:PD,color_vertex:BD,common:zD,defaultnormal_vertex:FD,displacementmap_pars_vertex:HD,displacementmap_vertex:GD,emissivemap_fragment:VD,emissivemap_pars_fragment:kD,colorspace_fragment:XD,colorspace_pars_fragment:WD,envmap_fragment:qD,envmap_common_pars_fragment:YD,envmap_pars_fragment:ZD,envmap_pars_vertex:JD,envmap_physical_pars_fragment:aN,envmap_vertex:KD,fog_vertex:QD,fog_pars_vertex:jD,fog_fragment:$D,fog_pars_fragment:tN,gradientmap_pars_fragment:eN,lightmap_pars_fragment:nN,lights_lambert_fragment:iN,lights_lambert_pars_fragment:sN,lights_pars_begin:rN,lights_toon_fragment:oN,lights_toon_pars_fragment:lN,lights_phong_fragment:uN,lights_phong_pars_fragment:cN,lights_physical_fragment:hN,lights_physical_pars_fragment:fN,lights_fragment_begin:dN,lights_fragment_maps:pN,lights_fragment_end:mN,lightprobes_pars_fragment:gN,logdepthbuf_fragment:_N,logdepthbuf_pars_fragment:vN,logdepthbuf_pars_vertex:yN,logdepthbuf_vertex:xN,map_fragment:SN,map_pars_fragment:MN,map_particle_fragment:bN,map_particle_pars_fragment:TN,metalnessmap_fragment:EN,metalnessmap_pars_fragment:AN,morphinstance_vertex:wN,morphcolor_vertex:RN,morphnormal_vertex:CN,morphtarget_pars_vertex:DN,morphtarget_vertex:NN,normal_fragment_begin:LN,normal_fragment_maps:ON,normal_pars_fragment:UN,normal_pars_vertex:IN,normal_vertex:PN,normalmap_pars_fragment:BN,clearcoat_normal_fragment_begin:zN,clearcoat_normal_fragment_maps:FN,clearcoat_pars_fragment:HN,iridescence_pars_fragment:GN,opaque_fragment:VN,packing:kN,premultiplied_alpha_fragment:XN,project_vertex:WN,dithering_fragment:qN,dithering_pars_fragment:YN,roughnessmap_fragment:ZN,roughnessmap_pars_fragment:JN,shadowmap_pars_fragment:KN,shadowmap_pars_vertex:QN,shadowmap_vertex:jN,shadowmask_pars_fragment:$N,skinbase_vertex:tL,skinning_pars_vertex:eL,skinning_vertex:nL,skinnormal_vertex:iL,specularmap_fragment:sL,specularmap_pars_fragment:rL,tonemapping_fragment:aL,tonemapping_pars_fragment:oL,transmission_fragment:lL,transmission_pars_fragment:uL,uv_pars_fragment:cL,uv_pars_vertex:hL,uv_vertex:fL,worldpos_vertex:dL,background_vert:pL,background_frag:mL,backgroundCube_vert:gL,backgroundCube_frag:_L,cube_vert:vL,cube_frag:yL,depth_vert:xL,depth_frag:SL,distance_vert:ML,distance_frag:bL,equirect_vert:TL,equirect_frag:EL,linedashed_vert:AL,linedashed_frag:wL,meshbasic_vert:RL,meshbasic_frag:CL,meshlambert_vert:DL,meshlambert_frag:NL,meshmatcap_vert:LL,meshmatcap_frag:OL,meshnormal_vert:UL,meshnormal_frag:IL,meshphong_vert:PL,meshphong_frag:BL,meshphysical_vert:zL,meshphysical_frag:FL,meshtoon_vert:HL,meshtoon_frag:GL,points_vert:VL,points_frag:kL,shadow_vert:XL,shadow_frag:WL,sprite_vert:qL,sprite_frag:YL},gh=class extends Ai{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Vc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new qs(5,5,5),r=new Ys({name:"CubemapFromEquirect",uniforms:bo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:yo});r.uniforms.tEquirect.value=n;let a=new qe(s,r),o=n.minFilter;return n.minFilter===So&&(n.minFilter=Jn),new su(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}},dm=class{constructor(t,n){this._renderer=t,this._name=n,this._cubeCamera=new su(1,10,null),this._boxMesh=new qe(new qs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,n){let i;return t.mapping===Cr||t.mapping===Ta?(this._cubemapMaterial===null&&(this._cubemapMaterial=$E(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jE(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(n,0,i),n}render(t,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let a=t.width>>n;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$E(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jE(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pm(e,t,n){return new gh(e,{minFilter:So,generateMipmaps:t,type:xs,colorSpace:Oc,depthBuffer:n})}function cu(e,t,n){return new Ys({name:e,uniforms:t,vertexShader:Xt.cube_vert,fragmentShader:n,side:An,blending:yo,depthTest:!1,depthWrite:!1})}function jE(e){return cu(e+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function $E(e){return cu(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var ZL=256,tA=256,JL=512,ny=class{constructor(t){this._cubeMapGenerator=new dm(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,n,i=null){let s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(dh(6/r),16),ZL),o=Math.min(2*a,tA),l=2/o,u=2/a,c=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=pm(a,!1,!1),i.texture.minFilter=Jn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=KL());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let n=t.image,s=t.mapping===Cr||t.mapping===Ta?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(dh(s),tA),JL);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pm(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function KL(){return cu("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var mt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Pt}},envmap:{envMap:{value:null},envMapRotation:{value:new Pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Pt},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0},uvTransform:{value:new Pt}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Pt},alphaMap:{value:null},alphaMapTransform:{value:new Pt},alphaTest:{value:0}}},js={basic:{uniforms:zn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:zn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:zn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:zn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:zn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:zn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:zn([mt.points,mt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:zn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:zn([mt.common,mt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:zn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:zn([mt.sprite,mt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Pt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distance:{uniforms:zn([mt.common,mt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distance_vert,fragmentShader:Xt.distance_frag},shadow:{uniforms:zn([mt.lights,mt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};js.physical={uniforms:zn([js.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Pt},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Pt},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Pt},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Pt},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Pt},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Pt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var hm={r:0,b:0,g:0},QL=new Ue,xA=new Pt;xA.set(-1,0,0,0,1,0,0,0,1);function jL(e,t,n,i,s,r){let a=new Kt(0),o=s===!0?0:1,l,u,c=null,d=0,h=null,p=new WeakMap,v=null;function y(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){let _=T.mapping;(_===Cr||_===Ta||_===rh||_===ah)&&M.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=g(M):T=t.get(T)}return T}function g(M){let T=M.background,_=p.get(M);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},p.set(M,_));let b=M.backgroundBlurriness;if(_.texture!==T||_.version!==T.pmremVersion||_.blurriness!==b){let R=T.image;if(!(R&&(T.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new ny(e)),_.renderTarget=v.fromTexture(T,b,_.renderTarget),_.texture!==T&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),T.addEventListener("dispose",_.onTextureDispose),_.texture=T),_.version=T.pmremVersion,_.blurriness=b}return _.renderTarget.texture}function f(M){let T=!1,_=y(M);_===null?x(a,o):_&&_.isColor&&(x(_,1),T=!0);let b=e.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(M,T){let _=y(T);_&&_.isCubeTexture?(u===void 0&&(u=new qe(new qs(1,1,1),new Ys({name:"BackgroundCubeMaterial",uniforms:bo(js.backgroundCube.uniforms),vertexShader:js.backgroundCube.vertexShader,fragmentShader:js.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(QL.makeRotationFromEuler(T.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(xA),u.material.toneMapped=te.getTransfer(_.colorSpace)!==le,(c!==_||d!==_.version||h!==e.toneMapping)&&(u.material.needsUpdate=!0,c=_,d=_.version,h=e.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new qe(new Rr(2,2),new Ys({name:"BackgroundMaterial",uniforms:bo(js.background.uniforms),vertexShader:js.background.vertexShader,fragmentShader:js.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=te.getTransfer(_.colorSpace)!==le,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(c!==_||d!==_.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,c=_,d=_.version,h=e.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function x(M,T){M.getRGB(hm,Kv(e)),n.buffers.color.setClear(hm.r,hm.g,hm.b,T,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(M,T=1){a.set(M),o=T,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,x(a,o)},render:f,addToRenderList:m,dispose:S}}function $L(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(L,U,N,P,H){let X=!1,B=d(L,P,N,U);r!==B&&(r=B,u(r.object)),X=p(L,P,N,H),X&&v(L,P,N,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(L,U,N,P),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function u(L){return e.bindVertexArray(L)}function c(L){return e.deleteVertexArray(L)}function d(L,U,N,P){let H=P.wireframe===!0,X=i[U.id];X===void 0&&(X={},i[U.id]=X);let B=L.isInstancedMesh===!0?L.id:0,K=X[B];K===void 0&&(K={},X[B]=K);let W=K[N.id];W===void 0&&(W={},K[N.id]=W);let $=W[H];return $===void 0&&($=h(l()),W[H]=$),$}function h(L){let U=[],N=[],P=[];for(let H=0;H<n;H++)U[H]=0,N[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:N,attributeDivisors:P,object:L,attributes:{},index:null}}function p(L,U,N,P){let H=r.attributes,X=U.attributes,B=0,K=N.getAttributes();for(let W in K)if(K[W].location>=0){let ft=H[W],vt=X[W];if(vt===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(vt=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(vt=L.instanceColor)),ft===void 0||ft.attribute!==vt||vt&&ft.data!==vt.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function v(L,U,N,P){let H={},X=U.attributes,B=0,K=N.getAttributes();for(let W in K)if(K[W].location>=0){let ft=X[W];ft===void 0&&(W==="instanceMatrix"&&L.instanceMatrix&&(ft=L.instanceMatrix),W==="instanceColor"&&L.instanceColor&&(ft=L.instanceColor));let vt={};vt.attribute=ft,ft&&ft.data&&(vt.data=ft.data),H[W]=vt,B++}r.attributes=H,r.attributesNum=B,r.index=P}function y(){let L=r.newAttributes;for(let U=0,N=L.length;U<N;U++)L[U]=0}function g(L){f(L,0)}function f(L,U){let N=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;N[L]=1,P[L]===0&&(e.enableVertexAttribArray(L),P[L]=1),H[L]!==U&&(e.vertexAttribDivisor(L,U),H[L]=U)}function m(){let L=r.newAttributes,U=r.enabledAttributes;for(let N=0,P=U.length;N<P;N++)U[N]!==L[N]&&(e.disableVertexAttribArray(N),U[N]=0)}function x(L,U,N,P,H,X,B){B===!0?e.vertexAttribIPointer(L,U,N,H,X):e.vertexAttribPointer(L,U,N,P,H,X)}function S(L,U,N,P){y();let H=P.attributes,X=N.getAttributes(),B=U.defaultAttributeValues;for(let K in X){let W=X[K];if(W.location>=0){let $=H[K];if($===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&($=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&($=L.instanceColor)),$!==void 0){let ft=$.normalized,vt=$.itemSize,Vt=t.get($);if(Vt===void 0)continue;let q=Vt.buffer,at=Vt.type,xt=Vt.bytesPerElement,At=at===e.INT||at===e.UNSIGNED_INT||$.gpuType===wp;if($.isInterleavedBufferAttribute){let gt=$.data,Ft=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Qe=$.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)f(W.location+Rt,gt.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)g(W.location+Rt);e.bindBuffer(e.ARRAY_BUFFER,q);for(let Rt=0;Rt<W.locationSize;Rt++)x(W.location+Rt,vt/W.locationSize,at,ft,Ft*xt,(Qe+vt/W.locationSize*Rt)*xt,At)}else{if($.isInstancedBufferAttribute){for(let gt=0;gt<W.locationSize;gt++)f(W.location+gt,$.meshPerAttribute);L.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let gt=0;gt<W.locationSize;gt++)g(W.location+gt);e.bindBuffer(e.ARRAY_BUFFER,q);for(let gt=0;gt<W.locationSize;gt++)x(W.location+gt,vt/W.locationSize,at,ft,vt*xt,vt/W.locationSize*gt*xt,At)}}else if(B!==void 0){let ft=B[K];if(ft!==void 0)switch(ft.length){case 2:e.vertexAttrib2fv(W.location,ft);break;case 3:e.vertexAttrib3fv(W.location,ft);break;case 4:e.vertexAttrib4fv(W.location,ft);break;default:e.vertexAttrib1fv(W.location,ft)}}}}m()}function M(){R();for(let L in i){let U=i[L];for(let N in U){let P=U[N];for(let H in P){let X=P[H];for(let B in X)c(X[B].object),delete X[B];delete P[H]}}delete i[L]}}function T(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let N in U){let P=U[N];for(let H in P){let X=P[H];for(let B in X)c(X[B].object),delete X[B];delete P[H]}}delete i[L.id]}function _(L){for(let U in i){let N=i[U];for(let P in N){let H=N[P];if(H[L.id]===void 0)continue;let X=H[L.id];for(let B in X)c(X[B].object),delete X[B];delete H[L.id]}}}function b(L){for(let U in i){let N=i[U],P=L.isInstancedMesh===!0?L.id:0,H=N[P];if(H!==void 0){for(let X in H){let B=H[X];for(let K in B)c(B[K].object),delete B[K];delete H[X]}delete N[P],Object.keys(N).length===0&&delete i[U]}}}function R(){w(),a=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:M,releaseStatesOfGeometry:T,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:g,disableUnusedAttributes:m}}function tO(e,t,n){let i;function s(l){i=l}function r(l,u){e.drawArrays(i,l,u),n.update(u,i,1)}function a(l,u,c){c!==0&&(e.drawArraysInstanced(i,l,u,c),n.update(u,i,c))}function o(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let h=0;for(let p=0;p<c;p++)h+=u[p];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function eO(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Ss&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let b=_===xs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==ai&&_!==$i&&!b&&i.convert(_)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp",c=l(u);c!==u&&(wt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let d=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),f=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),M=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:S,maxSamples:M,samples:T}}function nO(e){let t=this,n=null,i=0,s=!1,r=!1,a=new _s,o=new Pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||i!==0||s;return s=h,i=d.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){n=c(d,h,0)},this.setState=function(d,h,p){let v=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,f=e.get(d);if(!s||v===null||v.length===0||r&&!g)r?c(null):u();else{let m=r?0:i,x=m*4,S=f.clippingState||null;l.value=S,S=c(v,h,x,p);for(let M=0;M!==x;++M)S[M]=n[M];f.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(d,h,p,v){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,v!==!0||g===null){let f=p+y*4,m=h.matrixWorldInverse;o.getNormalMatrix(m),(g===null||g.length<f)&&(g=new Float32Array(f));for(let x=0,S=p;x!==y;++x,S+=4)a.copy(d[x]).applyMatrix4(m,o),a.normal.toArray(g,S),g[S+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var eA=256,iO=3,sO=20,SA=256,MA=16,rO=3,aO=new V,oO=new Kt,mm=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dm(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=aO}=r,l=this._renderer;this._setSize(a);let u=this._allocateTarget(),c=this._getSourceTarget(!0);n>0&&(c.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,p=l.autoClearDepth,v=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(oO));let g=new su(i,s,c);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=p,l.autoClearStencil=v,t.background=y,n>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(eA,dh(t))}_fromTexture(t,n){t.mapping===Cr||t.mapping===Ta?this._setSize(t.image.length===0?eA:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=pm(t,!1,!1),i=Math.log2(t)-iO;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pm(n,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lO(),this._integrationMaterial=uO());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/MA);for(let a=0;a<=i;a++){let o=e.lodToRoughness(a,i);if(a>i-rO)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(SA*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=cO());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function lO(){return cu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${SA}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function uO(){return cu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:MA}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cO(){return cu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sO}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hO(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,p=!1){return h==null?null:p?a(h):r(h)}function r(h){if(h&&h.isTexture){let p=h.mapping;if(p===rh||p===ah)if(t.has(h)){let v=t.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let y=new gh(v.height);return y.fromEquirectangularTexture(e,h),t.set(h,y),h.addEventListener("dispose",u),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let p=h.mapping,v=p===rh||p===ah,y=p===Cr||p===Ta;if(v||y){let g=n.get(h),f=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new mm(e)),g=v?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),g.texture;if(g!==void 0)return g.texture;{let m=h.image;return v&&m&&m.height>0||y&&m&&l(m)?(i===null&&(i=new mm(e)),g=v?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),h.addEventListener("dispose",c),g.texture):null}}}return h}function o(h,p){return p===rh?h.mapping=Cr:p===ah&&(h.mapping=Ta),h}function l(h){let p=0,v=6;for(let y=0;y<v;y++)h[y]!==void 0&&p++;return p===v}function u(h){let p=h.target;p.removeEventListener("dispose",u);let v=t.get(p);v!==void 0&&(t.delete(p),v.dispose())}function c(h){let p=h.target;p.removeEventListener("dispose",c);let v=n.get(p);v!==void 0&&(n.delete(p),v.dispose())}function d(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function fO(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Gs("WebGLRenderer: "+i+" extension not supported."),s}}}function dO(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let g in v.attributes)t.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let y=r.get(v);y&&(t.remove(y),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function u(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++),y}function c(v){let y=v.attributes;for(let g in y)t.update(y[g],e.ARRAY_BUFFER)}function d(v){let y=v.index,g=v.attributes.position,f=0;if(g===void 0)return;let m=y!==null?y.count:g.count-1,x=g.count>=65535?Gc:Hc,S=new x(Math.ceil(m/3)*6,1),M=S.array;if(y!==null){let _=y.array;f=y.version;for(let b=0,R=0;b<m;b+=3){let w=_[b+0],L=_[b+1],U=_[b+2];M[R++]=w,M[R++]=L,M[R++]=L,M[R++]=U,M[R++]=U,M[R++]=w}}else{f=g.version;for(let _=0,b=0;_<m;_+=3){let R=_+0,w=_+1,L=_+2;M[b++]=R,M[b++]=w,M[b++]=w,M[b++]=L,M[b++]=L,M[b++]=R}}S.version=f;let T=r.get(v);T&&t.remove(T),r.set(v,S)}function h(v){let y=r.get(v);if(y){let g=v.index;g!==null&&y.version<g.version&&d(v)}else d(v);return r.get(v)}function p(){for(let v in s){let y=s[v].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:h,dispose:p}}function pO(e,t,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){e.drawElements(i,h,r,d*a),n.update(h,i,1)}function u(d,h,p){p!==0&&(e.drawElementsInstanced(i,h,r,d*a,p),n.update(h,i,p))}function c(d,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,d,0,p);let y=0;for(let g=0;g<p;g++)y+=h[g];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function mO(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function gO(e,t,n){let i=new WeakMap,s=new Ee;function r(a,o,l){let u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,h=i.get(o);if(h===void 0||h.count!==d){let R=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],x=0;p===!0&&(x=1),v===!0&&(x=2),y===!0&&(x=3);let S=o.attributes.position.count*x,M=1;S>t.maxTextureSize&&(M=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*M*4*d),_=new Pc(T,S,M,d);_.type=$i,_.needsUpdate=!0;let b=x*4;for(let w=0;w<d;w++){let L=g[w],U=f[w],N=m[w],P=S*M*4*w;for(let H=0;H<L.count;H++){let X=H*b;p===!0&&(s.fromBufferAttribute(L,H),T[P+X+0]=s.x,T[P+X+1]=s.y,T[P+X+2]=s.z,T[P+X+3]=0),v===!0&&(s.fromBufferAttribute(U,H),T[P+X+4]=s.x,T[P+X+5]=s.y,T[P+X+6]=s.z,T[P+X+7]=0),y===!0&&(s.fromBufferAttribute(N,H),T[P+X+8]=s.x,T[P+X+9]=s.y,T[P+X+10]=s.z,T[P+X+11]=N.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new It(S,M)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let p=0;for(let y=0;y<u.length;y++)p+=u[y];let v=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function _O(e,t,n,i,s){let r=new WeakMap;function a(u){let c=s.render.frame,d=u.geometry,h=t.get(u,d);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==c&&(n.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,e.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){let p=u.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return h}function o(){r=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:o}}var vO={[wv]:"LINEAR_TONE_MAPPING",[Rv]:"REINHARD_TONE_MAPPING",[Cv]:"CINEON_TONE_MAPPING",[Dv]:"ACES_FILMIC_TONE_MAPPING",[Lv]:"AGX_TONE_MAPPING",[Ov]:"NEUTRAL_TONE_MAPPING",[Nv]:"CUSTOM_TONE_MAPPING"};function yO(e,t,n,i,s,r){let a=new Ai(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,c=new Qi;c.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let d=new hp({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new qe(c,d),p=new th(-1,1,1,-1,0,1),v=null,y=null,g=!1,f,m=null,x=[],S=!1,M=performance.now();this.setSize=function(T,_){a.setSize(T,_),o!==null&&o.setSize(T,_),l!==null&&l.setSize(T,_);for(let b=0;b<x.length;b++){let R=x[b];R.setSize&&R.setSize(T,_)}},this.setEffects=function(T){x=T,S=x.length>0&&x[0].isRenderPass===!0;let _=a.width,b=a.height;x.length>0&&o===null&&(o=new Ai(_,b,{type:xs,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(_,b,{type:xs,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&x.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&u===null&&(u=new wr(_,b),r===!0&&(u.format=Ks,u.type=Mo)),a.dispose(),a.depthTexture=R?u:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<x.length;w++){let L=x[w];L.setSize&&L.setSize(_,b),R&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(u)}},this.begin=function(T,_){if(g||T.toneMapping===Js&&x.length===0)return!1;if(m=_,_!==null){let b=_.width,R=_.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return S===!1&&T.setRenderTarget(a),f=T.toneMapping,T.toneMapping=Js,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=f,g=!0;let _=performance.now(),b=(_-M)/1e3;M=_;let R=a,w=o;for(let L=0;L<x.length;L++){let U=x[L];U.enabled!==!1&&(U.render(T,w,R,b),U.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(v!==T.outputColorSpace||y!==T.toneMapping){v=T.outputColorSpace,y=T.toneMapping,d.defines={},te.getTransfer(v)===le&&(d.defines.SRGB_TRANSFER="");let L=vO[y];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,T.setRenderTarget(m),T.render(h,p),m=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),d.dispose()}}var bA=new Kn,TA=new wr(1,1),EA=new kc(1),AA=new Pc,wA=new op,RA=new Vc,nA=[],iA=[],sA=new Float32Array(16),rA=new Float32Array(9),aA=new Float32Array(4);function hu(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=nA[s];if(r===void 0&&(r=new Float32Array(s),nA[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function un(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function cn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function _m(e,t){let n=iA[t];n===void 0&&(n=new Int32Array(t),iA[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function xO(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function SO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2fv(this.addr,t),cn(n,t)}}function MO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(un(n,t))return;e.uniform3fv(this.addr,t),cn(n,t)}}function bO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4fv(this.addr,t),cn(n,t)}}function TO(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),cn(n,t)}else{if(un(n,i))return;aA.set(i),e.uniformMatrix2fv(this.addr,!1,aA),cn(n,i)}}function EO(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),cn(n,t)}else{if(un(n,i))return;rA.set(i),e.uniformMatrix3fv(this.addr,!1,rA),cn(n,i)}}function AO(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(un(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),cn(n,t)}else{if(un(n,i))return;sA.set(i),e.uniformMatrix4fv(this.addr,!1,sA),cn(n,i)}}function wO(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function RO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2iv(this.addr,t),cn(n,t)}}function CO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3iv(this.addr,t),cn(n,t)}}function DO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4iv(this.addr,t),cn(n,t)}}function NO(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function LO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(un(n,t))return;e.uniform2uiv(this.addr,t),cn(n,t)}}function OO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(un(n,t))return;e.uniform3uiv(this.addr,t),cn(n,t)}}function UO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(un(n,t))return;e.uniform4uiv(this.addr,t),cn(n,t)}}function vm(e){return e.version===0&&(e.compareFunction=Wv,e.needsUpdate=!0),e}function IO(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=vm(TA):r=bA,n.setTexture2D(t||r,s)}function PO(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||wA,s)}function BO(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=vm(EA):r=RA,n.setTextureCube(t||r,s)}function zO(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||AA,s)}function FO(e){switch(e){case 5126:return xO;case 35664:return SO;case 35665:return MO;case 35666:return bO;case 35674:return TO;case 35675:return EO;case 35676:return AO;case 5124:case 35670:return wO;case 35667:case 35671:return RO;case 35668:case 35672:return CO;case 35669:case 35673:return DO;case 5125:return NO;case 36294:return LO;case 36295:return OO;case 36296:return UO;case 35678:case 36198:case 36298:case 36306:case 35682:return IO;case 35679:case 36299:case 36307:return PO;case 35680:case 36300:case 36308:case 36293:return BO;case 36289:case 36303:case 36311:case 36292:return zO}}function HO(e,t){e.uniform1fv(this.addr,t)}function GO(e,t){let n=hu(t,this.size,2);e.uniform2fv(this.addr,n)}function VO(e,t){let n=hu(t,this.size,3);e.uniform3fv(this.addr,n)}function kO(e,t){let n=hu(t,this.size,4);e.uniform4fv(this.addr,n)}function XO(e,t){let n=hu(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function WO(e,t){let n=hu(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function qO(e,t){let n=hu(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function YO(e,t){e.uniform1iv(this.addr,t)}function ZO(e,t){e.uniform2iv(this.addr,t)}function JO(e,t){e.uniform3iv(this.addr,t)}function KO(e,t){e.uniform4iv(this.addr,t)}function QO(e,t){e.uniform1uiv(this.addr,t)}function jO(e,t){e.uniform2uiv(this.addr,t)}function $O(e,t){e.uniform3uiv(this.addr,t)}function tU(e,t){e.uniform4uiv(this.addr,t)}function eU(e,t,n){let i=this.cache,s=t.length,r=_m(n,s);un(i,r)||(e.uniform1iv(this.addr,r),cn(i,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=vm(TA):a=bA;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function nU(e,t,n){let i=this.cache,s=t.length,r=_m(n,s);un(i,r)||(e.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||wA,r[a])}function iU(e,t,n){let i=this.cache,s=t.length,r=_m(n,s);un(i,r)||(e.uniform1iv(this.addr,r),cn(i,r));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=vm(EA):a=RA;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function sU(e,t,n){let i=this.cache,s=t.length,r=_m(n,s);un(i,r)||(e.uniform1iv(this.addr,r),cn(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||AA,r[a])}function rU(e){switch(e){case 5126:return HO;case 35664:return GO;case 35665:return VO;case 35666:return kO;case 35674:return XO;case 35675:return WO;case 35676:return qO;case 5124:case 35670:return YO;case 35667:case 35671:return ZO;case 35668:case 35672:return JO;case 35669:case 35673:return KO;case 5125:return QO;case 36294:return jO;case 36295:return $O;case 36296:return tU;case 35678:case 36198:case 36298:case 36306:case 35682:return eU;case 35679:case 36299:case 36307:return nU;case 35680:case 36300:case 36308:case 36293:return iU;case 36289:case 36303:case 36311:case 36292:return sU}}var iy=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=FO(n.type)}},sy=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=rU(n.type)}},ry=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,n[o.id],i)}}},ty=/(\w+)(\])?(\[|\.)?/g;function oA(e,t){e.seq.push(t),e.map[t.id]=t}function aU(e,t,n){let i=e.name,s=i.length;for(ty.lastIndex=0;;){let r=ty.exec(i),a=ty.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){oA(n,u===void 0?new iy(o,e,t):new sy(o,e,t));break}else{let d=n.map[o];d===void 0&&(d=new ry(o),oA(n,d)),n=d}}}var uu=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(n,a),l=t.getUniformLocation(n,o.name);aU(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};function lA(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var oU=37297,lU=0;function uU(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var uA=new Pt;function cU(e){te._getMatrix(uA,te.workingColorSpace,e);let t=`mat3( ${uA.elements.map(n=>n.toFixed(4))} )`;switch(te.getTransfer(e)){case Uc:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function cA(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+uU(e.getShaderSource(t),o)}else return r}function hU(e,t){let n=cU(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fU={[wv]:"Linear",[Rv]:"Reinhard",[Cv]:"Cineon",[Dv]:"ACESFilmic",[Lv]:"AgX",[Ov]:"Neutral",[Nv]:"Custom"};function dU(e,t){let n=fU[t];return n===void 0?(wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var fm=new V;function pU(){te.getLuminanceCoefficients(fm);let e=fm.x.toFixed(4),t=fm.y.toFixed(4),n=fm.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mU(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mh).join(`
`)}function gU(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function _U(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function mh(e){return e!==""}function hA(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function fA(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vU=/^[ \t]*#include +<([\w\d./]+)>/gm;function ay(e){return e.replace(vU,yU)}function yU(e,t){let n=Xt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ay(n)}var xU=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dA(e){return e.replace(xU,SU)}function SU(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pA(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var MU={[sh]:"SHADOWMAP_TYPE_PCF",[ru]:"SHADOWMAP_TYPE_VSM"};function bU(e){return MU[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TU={[Ta]:"ENVMAP_MODE_REFRACTION"};function EU(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":TU[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var AU={[Av]:"ENVMAP_BLENDING_MULTIPLY",[DE]:"ENVMAP_BLENDING_MIX",[NE]:"ENVMAP_BLENDING_ADD"};function wU(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":AU[e.combine]||"ENVMAP_BLENDING_NONE"}function RU(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=bU(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=EU(n),d=wU(n),h=mU(n),p=gU(r),v=s.createProgram(),y,g,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(mh).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p].filter(mh).join(`
`),g.length>0&&(g+=`
`)):(y=[pA(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mh).join(`
`),g=[pA(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,p,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Js?"#define TONE_MAPPING":"",n.toneMapping!==Js?Xt.tonemapping_pars_fragment:"",n.toneMapping!==Js?dU("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,hU("linearToOutputTexel",n.outputColorSpace),pU(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(mh).join(`
`)),a=ay(a),a=hA(a,n),a=fA(a,n),o=ay(o),o=hA(o,n),o=fA(o,n),a=dA(a),o=dA(o),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",n.glslVersion===qv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===qv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let m=f+y+a,x=f+g+o,S=lA(s,s.VERTEX_SHADER,m),M=lA(s,s.FRAGMENT_SHADER,x);s.attachShader(v,S),s.attachShader(v,M),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(w){if(e.debug.checkShaderErrors){let L=s.getProgramInfoLog(v)||"",U=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(M)||"",P=L.trim(),H=U.trim(),X=N.trim(),B=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,S,M);else{let W=cA(s,S,"vertex"),$=cA(s,M,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+W+`
`+$)}else P!==""?wt("WebGLProgram: Program Info Log:",P):(H===""||X==="")&&(K=!1);K&&(w.diagnostics={runnable:B,programLog:P,vertexShader:{log:H,prefix:y},fragmentShader:{log:X,prefix:g}})}s.deleteShader(S),s.deleteShader(M),_=new uu(s,v),b=_U(s,v)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,oU)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=lU++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=M,this}var CU=0,oy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new ly(t),n.set(t,i)),i}},ly=class{constructor(t){this.id=CU++,this.code=t,this.usedTimes=0}};function DU(e){return e===Ea||e===hh||e===fh}function NU(e,t,n,i,s,r){let a=new Bc,o=new oy,l=new Set,u=[],c=new Map,d=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function v(_,b,R,w,L,U){let N=w.fog,P=L.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?w.environment:null,X=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||H,X),K=h[_.type],W=i.precision;_.precision!==null&&(W=i.getMaxPrecision(_.precision),W!==_.precision&&wt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ft=$!==void 0?$.length:0,vt=0;P.morphAttributes.position!==void 0&&(vt=1),P.morphAttributes.normal!==void 0&&(vt=2),P.morphAttributes.color!==void 0&&(vt=3);let Vt,q,at,xt;if(K){let pt=js[K];Vt=pt.vertexShader,q=pt.fragmentShader}else{Vt=_.vertexShader,q=_.fragmentShader;let pt=o.getVertexShaderStage(_),kt=o.getFragmentShaderStage(_);o.update(_,pt,kt),at=pt.id,xt=kt.id}let At=e.getRenderTarget(),gt=e.state.buffers.depth.getReversed(),Ft=L.isInstancedMesh===!0,Qe=L.isBatchedMesh===!0,Rt=!!_.map,ue=!!_.matcap,Re=!!B,Qt=Re&&B.isPMREMTexture===!0,_n=!!_.aoMap,Ve=!!_.lightMap,Ii=!!_.bumpMap&&_.wireframe===!1,Ce=!!_.normalMap,ss=!!_.displacementMap,vn=!!_.emissiveMap,fi=!!_.metalnessMap,Pi=!!_.roughnessMap,Bi=_.anisotropy>0,I=_.clearcoat>0,zi=_.diffuseRoughness>0,De=_.dispersion>0,Ne=_.retroreflectivity>0,ot=_.iridescence>0,sn=_.sheen>0,Ct=_.transmission>0,Bt=Bi&&!!_.anisotropyMap,C=I&&!!_.clearcoatMap,E=I&&!!_.clearcoatNormalMap,z=I&&!!_.clearcoatRoughnessMap,tt=zi&&!!_.diffuseRoughnessMap,Q=ot&&!!_.iridescenceMap,st=ot&&!!_.iridescenceThicknessMap,lt=sn&&!!_.sheenColorMap,Z=sn&&!!_.sheenRoughnessMap,J=!!_.specularMap,rt=!!_.specularColorMap,yt=!!_.specularIntensityMap,D=Ct&&!!_.transmissionMap,Y=Ct&&!!_.thicknessMap,et=!!_.gradientMap,it=!!_.alphaMap,ht=_.alphaTest>0,dt=!!_.alphaHash,Dt=!!_.extensions,nt=Js;_.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(nt=e.toneMapping);let Gt=Qt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Tt={shaderID:K,shaderType:_.type,shaderName:_.name,vertexShader:Vt,fragmentShader:q,defines:_.defines,customVertexShaderID:at,customFragmentShaderID:xt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:Qe,batchingColor:Qe&&L._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&L.instanceColor!==null,instancingMorph:Ft&&L.morphTexture!==null,outputColorSpace:At===null?e.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Rt,matcap:ue,envMap:Re,envMapMode:Re&&B.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Gt.length-1:null,envMapSize:Qt?Gt[0].width:null,aoMap:_n,lightMap:Ve,bumpMap:Ii,normalMap:Ce,displacementMap:ss,emissiveMap:vn,normalMapObjectSpace:Ce&&_.normalMapType===UE,normalMapTangentSpace:Ce&&_.normalMapType===um,packedNormalMap:Ce&&_.normalMapType===um&&DU(_.normalMap.format),metalnessMap:fi,roughnessMap:Pi,anisotropy:Bi,anisotropyMap:Bt,clearcoat:I,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:zi,diffuseRoughnessMap:tt,dispersion:De,retroreflection:Ne,iridescence:ot,iridescenceMap:Q,iridescenceThicknessMap:st,sheen:sn,sheenColorMap:lt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:rt,specularIntensityMap:yt,transmission:Ct,transmissionMap:D,thicknessMap:Y,gradientMap:et,opaque:_.transparent===!1&&_.blending===au&&_.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:dt,combine:_.combine,mapUv:Rt&&p(_.map.channel),aoMapUv:_n&&p(_.aoMap.channel),lightMapUv:Ve&&p(_.lightMap.channel),bumpMapUv:Ii&&p(_.bumpMap.channel),normalMapUv:Ce&&p(_.normalMap.channel),displacementMapUv:ss&&p(_.displacementMap.channel),emissiveMapUv:vn&&p(_.emissiveMap.channel),metalnessMapUv:fi&&p(_.metalnessMap.channel),roughnessMapUv:Pi&&p(_.roughnessMap.channel),anisotropyMapUv:Bt&&p(_.anisotropyMap.channel),clearcoatMapUv:C&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&p(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:st&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Z&&p(_.sheenRoughnessMap.channel),specularMapUv:J&&p(_.specularMap.channel),specularColorMapUv:rt&&p(_.specularColorMap.channel),specularIntensityMapUv:yt&&p(_.specularIntensityMap.channel),transmissionMapUv:D&&p(_.transmissionMap.channel),thicknessMapUv:Y&&p(_.thicknessMap.channel),alphaMapUv:it&&p(_.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ce||Bi),vertexNormals:!!P.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!P.attributes.uv&&(Rt||it),fog:!!N,useFog:_.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||P.attributes.normal===void 0&&Ce===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:gt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:vt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:Rt&&_.map.isVideoTexture===!0&&te.getTransfer(_.map.colorSpace)===le,decodeVideoTextureEmissive:vn&&_.emissiveMap.isVideoTexture===!0&&te.getTransfer(_.emissiveMap.colorSpace)===le,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ji,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Dt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&_.extensions.multiDraw===!0||Qe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function y(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let R in _.defines)b.push(R),b.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(g(b,_),f(b,_)),b.push(_.customProgramCacheKey),b.join()}function g(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function f(_,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function m(_){let b=h[_.type],R;if(b){let w=js[b];R=JE.clone(w.uniforms)}else R=_.uniforms;return R}function x(_,b){let R=c.get(b);return R!==void 0?++R.usedTimes:(R=new RU(e,b,_,s),u.push(R),c.set(b,R)),R}function S(_){if(--_.usedTimes===0){let b=u.indexOf(_);u[b]=u[u.length-1],u.pop(),c.delete(_.cacheKey),_.destroy()}}function M(_){o.remove(_)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:m,acquireProgram:x,releaseProgram:S,releaseShaderCache:M,programs:u,dispose:T}}function LU(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function OU(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function mA(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function gA(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,v,y,g,f){let m=e[t];return m===void 0?(m={id:h.id,object:h,geometry:p,material:v,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:g,group:f},e[t]=m):(m.id=h.id,m.object=h,m.geometry=p,m.material=v,m.materialVariant=a(h),m.groupOrder=y,m.renderOrder=h.renderOrder,m.z=g,m.group=f),t++,m}function l(h,p,v,y,g,f,m){m.reversedDepth===!0&&(g=-g);let x=o(h,p,v,y,g,f);v.transmission>0?i.push(x):v.transparent===!0?s.push(x):n.push(x)}function u(h,p,v,y,g,f){let m=o(h,p,v,y,g,f);v.transmission>0?i.unshift(m):v.transparent===!0?s.unshift(m):n.unshift(m)}function c(h,p){n.length>1&&n.sort(h||OU),i.length>1&&i.sort(p||mA),s.length>1&&s.sort(p||mA)}function d(){for(let h=t,p=e.length;h<p;h++){let v=e[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:u,finish:d,sort:c}}function UU(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new gA,e.set(i,[a])):s>=r.length?(a=new gA,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function IU(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new Kt};break;case"SpotLight":n={position:new V,direction:new V,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":n={color:new Kt,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=n,n}}}function PU(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var BU=0;function zU(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function FU(e){let t=new IU,n=PU(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Ue,a=new Ue;function o(u){let c=0,d=0,h=0,p=0,v=0,y=0,g=0,f=0,m=0,x=0,S=0,M=0,T=0,_=0,b=0,R=0;u.sort(zU);for(let L=0,U=u.length;L<U;L++){let N=u[L],P=N.color,H=N.intensity,X=N.distance,B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ea?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=P.r*H,d+=P.g*H,h+=P.b*H;else if(N.isSunLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,$=n.get(N);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[v]=$,i.sunShadowMap[v]=B;let ft=W.getViewportCount();for(let vt=0;vt<ft;vt++)i.sunShadowMatrix[y+vt]=W.getMatrix(vt),i.sunShadowCascade[y+vt]=W._cascadeData[vt];y+=ft,v++}i.sun[p]=K,p++}else if(N.isDirectionalLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,$=n.get(N);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.directionalShadow[g]=$,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=N.shadow.matrix,M++}i.directional[g]=K,g++}else if(N.isSpotLight){let K=t.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(P).multiplyScalar(H),K.distance=X,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,i.spot[m]=K;let W=N.shadow;if(N.map&&(i.spotLightMap[b]=N.map,b++,W.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[m]=W.matrix,N.castShadow){let $=n.get(N);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.spotShadow[m]=$,i.spotShadowMap[m]=B,_++}m++}else if(N.isRectAreaLight){let K=t.get(N);K.color.copy(P).multiplyScalar(H),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=K,x++}else if(N.isPointLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let W=N.shadow,$=n.get(N);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,i.pointShadow[f]=$,i.pointShadowMap[f]=B,i.pointShadowMatrix[f]=N.shadow.matrix,T++}i.point[f]=K,f++}else if(N.isHemisphereLight){let K=t.get(N);K.skyColor.copy(N.color).multiplyScalar(H),K.groundColor.copy(N.groundColor).multiplyScalar(H),i.hemi[S]=K,S++}}x>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=d,i.ambient[2]=h;let w=i.hash;(w.sunLength!==p||w.directionalLength!==g||w.pointLength!==f||w.spotLength!==m||w.rectAreaLength!==x||w.hemiLength!==S||w.numSunShadows!==v||w.numDirectionalShadows!==M||w.numPointShadows!==T||w.numSpotShadows!==_||w.numSpotMaps!==b)&&(i.sun.length=p,i.directional.length=g,i.spot.length=m,i.rectArea.length=x,i.point.length=f,i.hemi.length=S,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-R,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=R,w.sunLength=p,w.directionalLength=g,w.pointLength=f,w.spotLength=m,w.rectAreaLength=x,w.hemiLength=S,w.numSunShadows=v,w.numDirectionalShadows=M,w.numPointShadows=T,w.numSpotShadows=_,w.numSpotMaps=b,i.version=BU++)}function l(u,c){let d=0,h=0,p=0,v=0,y=0,g=0,f=c.matrixWorldInverse;for(let m=0,x=u.length;m<x;m++){let S=u[m];if(S.isSunLight){let M=i.sun[d];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(f),d++}else if(S.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),h++}else if(S.isSpotLight){let M=i.spot[v];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(f),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(f),v++}else if(S.isRectAreaLight){let M=i.rectArea[y];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(f),a.identity(),r.copy(S.matrixWorld),r.premultiply(f),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let M=i.point[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(f),p++}else if(S.isHemisphereLight){let M=i.hemi[g];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function _A(e){let t=new FU(e),n=[],i=[],s=[];function r(d){c.camera=d,n.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):n.push(d)}function o(d){i.push(d)}function l(){t.setup(n),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function u(d){t.setupView(n,d)}let c={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function HU(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;return a===void 0?(o=new _A(e),t.set(s,[o])):r>=a.length?(o=new _A(e),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var GU=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VU=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kU=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],XU=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],vA=new Ue,ph=new V,ey=new V;function WU(e,t,n){let i=new xa,s=new It,r=new It,a=new Ee,o=new fp,l=new dp,u={},c=n.maxTextureSize,d={[Zs]:An,[An]:Zs,[ji]:ji},h=new Ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:GU,fragmentShader:VU}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let v=new Qi;v.setAttribute("position",new Vs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new qe(v,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sh;let f=this.type;this.render=function(T,_,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;this.type===Ep&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sh);let R=e.getRenderTarget(),w=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),U=e.state;U.setBlending(yo),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let N=f!==this.type;N&&_.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=T.length;P<H;P++){let X=T[P],B=X.shadow;if(B===void 0){wt("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),r.copy(B.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/K.y),s.y=r.y*K.y,B.mapSize.y=r.y));let W=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===ru){if(X.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ai(s.x,s.y,{format:Ea,type:xs,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new wr(s.x,s.y,$i),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=ks,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ze,B.map.depthTexture.magFilter=ze}else X.isPointLight?(B.map=new gh(s.x),B.map.depthTexture=new kc(s.x,ys)):(B.map=new Ai(s.x,s.y),B.map.depthTexture=new wr(s.x,s.y,ys)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=ks,this.type===sh?(B.map.depthTexture.compareFunction=W?Xv:kv,B.map.depthTexture.minFilter=Jn,B.map.depthTexture.magFilter=Jn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=ze,B.map.depthTexture.magFilter=ze);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,b);let ft=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let vt=0;vt<$;vt++){let Vt=B.getCamera(vt);if(X.isPointLight){let q=B.camera,at=B.matrix,xt=X.distance||q.far;xt!==q.far&&(q.far=xt,q.updateProjectionMatrix()),ph.setFromMatrixPosition(X.matrixWorld),q.position.copy(ph),ey.copy(q.position),ey.add(kU[vt]),q.up.copy(XU[vt]),q.lookAt(ey),q.updateMatrixWorld(),at.makeTranslation(-ph.x,-ph.y,-ph.z),vA.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(vA,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,vt),e.clear();else{vt===0&&(e.setRenderTarget(B.map),e.clear());let q=B.getViewport(vt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),U.viewport(a)}i=B.getFrustum(vt),S(_,b,Vt,X,ft,this.type)}B.isPointLightShadow!==!0&&this.type===ru&&m(B,b),B.needsUpdate=!1}f=this.type,g.needsUpdate=!1,e.setRenderTarget(R,w,L)};function m(T,_){let b=t.update(y);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ai(s.x,s.y,{format:Ea,type:xs}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(_,null,b,h,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(_,null,b,p,y,null)}function x(T,_,b,R){let w=null,L=b.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)w=L;else if(w=b.isPointLight===!0?l:o,e.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let U=w.uuid,N=_.uuid,P=u[U];P===void 0&&(P={},u[U]=P);let H=P[N];H===void 0&&(H=w.clone(),P[N]=H,_.addEventListener("dispose",M)),w=H}if(w.visible=_.visible,w.wireframe=_.wireframe,R===ru?w.side=_.shadowSide!==null?_.shadowSide:_.side:w.side=_.shadowSide!==null?_.shadowSide:d[_.side],w.alphaMap=_.alphaMap,w.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,w.map=_.map,w.clipShadows=_.clipShadows,w.clippingPlanes=_.clippingPlanes,w.clipIntersection=_.clipIntersection,w.displacementMap=_.displacementMap,w.displacementScale=_.displacementScale,w.displacementBias=_.displacementBias,w.wireframeLinewidth=_.wireframeLinewidth,w.linewidth=_.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=e.properties.get(w);U.light=b}return w}function S(T,_,b,R,w,L){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&L===ru)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,T.matrixWorld);let P=t.update(T),H=T.material;if(Array.isArray(H)){let X=P.groups;for(let B=0,K=X.length;B<K;B++){let W=X[B],$=H[W.materialIndex];if($&&$.visible){let ft=x(T,$,R,L);T.onBeforeShadow(e,T,_,b,P,ft,W),e.renderBufferDirect(b,null,P,ft,T,W),T.onAfterShadow(e,T,_,b,P,ft,W)}}}else if(H.visible){let X=x(T,H,R,L);T.onBeforeShadow(e,T,_,b,P,X,null),e.renderBufferDirect(b,null,P,X,T,null),T.onAfterShadow(e,T,_,b,P,X,null)}}let N=T.children;for(let P=0,H=N.length;P<H;P++)S(N[P],_,b,R,w,L)}function M(T){T.target.removeEventListener("dispose",M);for(let b in u){let R=u[b],w=T.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function qU(e,t){function n(){let D=!1,Y=new Ee,et=null,it=new Ee(0,0,0,0);return{setMask:function(ht){et!==ht&&!D&&(e.colorMask(ht,ht,ht,ht),et=ht)},setLocked:function(ht){D=ht},setClear:function(ht,dt,Dt,nt,Gt){Gt===!0&&(ht*=nt,dt*=nt,Dt*=nt),Y.set(ht,dt,Dt,nt),it.equals(Y)===!1&&(e.clearColor(ht,dt,Dt,nt),it.copy(Y))},reset:function(){D=!1,et=null,it.set(-1,0,0,0)}}}function i(){let D=!1,Y=!1,et=null,it=null,ht=null;return{setReversed:function(dt){if(Y!==dt){let Dt=t.get("EXT_clip_control");dt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Y=dt;let nt=ht;ht=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(dt){dt?gt(e.DEPTH_TEST):Ft(e.DEPTH_TEST)},setMask:function(dt){et!==dt&&!D&&(e.depthMask(dt),et=dt)},setFunc:function(dt){if(Y&&(dt=WE[dt]),it!==dt){switch(dt){case Kd:e.depthFunc(e.NEVER);break;case Qd:e.depthFunc(e.ALWAYS);break;case jd:e.depthFunc(e.LESS);break;case Yl:e.depthFunc(e.LEQUAL);break;case $d:e.depthFunc(e.EQUAL);break;case tp:e.depthFunc(e.GEQUAL);break;case ep:e.depthFunc(e.GREATER);break;case np:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}it=dt}},setLocked:function(dt){D=dt},setClear:function(dt){ht!==dt&&(ht=dt,Y&&(dt=1-dt),e.clearDepth(dt))},reset:function(){D=!1,et=null,it=null,ht=null,Y=!1}}}function s(){let D=!1,Y=null,et=null,it=null,ht=null,dt=null,Dt=null,nt=null,Gt=null;return{setTest:function(Tt){D||(Tt?gt(e.STENCIL_TEST):Ft(e.STENCIL_TEST))},setMask:function(Tt){Y!==Tt&&!D&&(e.stencilMask(Tt),Y=Tt)},setFunc:function(Tt,pt,kt){(et!==Tt||it!==pt||ht!==kt)&&(e.stencilFunc(Tt,pt,kt),et=Tt,it=pt,ht=kt)},setOp:function(Tt,pt,kt){(dt!==Tt||Dt!==pt||nt!==kt)&&(e.stencilOp(Tt,pt,kt),dt=Tt,Dt=pt,nt=kt)},setLocked:function(Tt){D=Tt},setClear:function(Tt){Gt!==Tt&&(e.clearStencil(Tt),Gt=Tt)},reset:function(){D=!1,Y=null,et=null,it=null,ht=null,dt=null,Dt=null,nt=null,Gt=null}}}let r=new n,a=new i,o=new s,l={},u=new WeakMap,c={},d={},h={},p=new WeakMap,v=[],y=null,g=!1,f=null,m=null,x=null,S=null,M=null,T=null,_=null,b=new Kt(0,0,0),R=0,w=!1,L=null,U=null,N=null,P=null,H=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=K>=2);let $=null,ft={},vt=e.getParameter(e.SCISSOR_BOX),Vt=e.getParameter(e.VIEWPORT),q=new Ee().fromArray(vt),at=new Ee().fromArray(Vt);function xt(D,Y,et,it){let ht=new Uint8Array(4),dt=e.createTexture();e.bindTexture(D,dt),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Dt=0;Dt<et;Dt++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(Y,0,e.RGBA,1,1,it,0,e.RGBA,e.UNSIGNED_BYTE,ht):e.texImage2D(Y+Dt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ht);return dt}let At={};At[e.TEXTURE_2D]=xt(e.TEXTURE_2D,e.TEXTURE_2D,1),At[e.TEXTURE_CUBE_MAP]=xt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[e.TEXTURE_2D_ARRAY]=xt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),At[e.TEXTURE_3D]=xt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(e.DEPTH_TEST),a.setFunc(Yl),Ce(!1),ss(xv),gt(e.CULL_FACE),Ve(yo);function gt(D){c[D]!==!0&&(e.enable(D),c[D]=!0)}function Ft(D){c[D]!==!1&&(e.disable(D),c[D]=!1)}function Qe(D,Y){return D===e.FRAMEBUFFER?h[e.DRAW_FRAMEBUFFER]===Y&&h[e.READ_FRAMEBUFFER]===Y?!1:(e.bindFramebuffer(e.FRAMEBUFFER,Y),h[e.DRAW_FRAMEBUFFER]=Y,h[e.READ_FRAMEBUFFER]=Y,!0):h[D]===Y?!1:(e.bindFramebuffer(D,Y),h[D]=Y,!0)}function Rt(D){return D===e.FRAMEBUFFER&&(D=e.DRAW_FRAMEBUFFER),h[D]||null}function ue(D,Y){let et=v,it=!1;if(D){et=p.get(Y),et===void 0&&(et=[],p.set(Y,et));let ht=D.textures;if(et.length!==ht.length||et[0]!==e.COLOR_ATTACHMENT0){for(let dt=0,Dt=ht.length;dt<Dt;dt++)et[dt]=e.COLOR_ATTACHMENT0+dt;et.length=ht.length,it=!0}}else et[0]!==e.BACK&&(et[0]=e.BACK,it=!0);it&&e.drawBuffers(et)}function Re(D){return y!==D?(e.useProgram(D),y=D,!0):!1}let Qt={[xo]:e.FUNC_ADD,[dE]:e.FUNC_SUBTRACT,[pE]:e.FUNC_REVERSE_SUBTRACT};Qt[mE]=e.MIN,Qt[gE]=e.MAX;let _n={[_E]:e.ZERO,[vE]:e.ONE,[yE]:e.SRC_COLOR,[Tv]:e.SRC_ALPHA,[EE]:e.SRC_ALPHA_SATURATE,[bE]:e.DST_COLOR,[SE]:e.DST_ALPHA,[xE]:e.ONE_MINUS_SRC_COLOR,[Ev]:e.ONE_MINUS_SRC_ALPHA,[TE]:e.ONE_MINUS_DST_COLOR,[ME]:e.ONE_MINUS_DST_ALPHA,[AE]:e.CONSTANT_COLOR,[wE]:e.ONE_MINUS_CONSTANT_COLOR,[RE]:e.CONSTANT_ALPHA,[CE]:e.ONE_MINUS_CONSTANT_ALPHA};function Ve(D,Y,et,it,ht,dt,Dt,nt,Gt,Tt){if(D===yo){g===!0&&(Ft(e.BLEND),g=!1);return}if(g===!1&&(gt(e.BLEND),g=!0),D!==fE){if(D!==f||Tt!==w){if((m!==xo||M!==xo)&&(e.blendEquation(e.FUNC_ADD),m=xo,M=xo),Tt)switch(D){case au:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Sv:e.blendFunc(e.ONE,e.ONE);break;case Mv:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case bv:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Nt("WebGLState: Invalid blending: ",D);break}else switch(D){case au:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case Sv:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case Mv:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case bv:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",D);break}x=null,S=null,T=null,_=null,b.set(0,0,0),R=0,f=D,w=Tt}return}ht=ht||Y,dt=dt||et,Dt=Dt||it,(Y!==m||ht!==M)&&(e.blendEquationSeparate(Qt[Y],Qt[ht]),m=Y,M=ht),(et!==x||it!==S||dt!==T||Dt!==_)&&(e.blendFuncSeparate(_n[et],_n[it],_n[dt],_n[Dt]),x=et,S=it,T=dt,_=Dt),(nt.equals(b)===!1||Gt!==R)&&(e.blendColor(nt.r,nt.g,nt.b,Gt),b.copy(nt),R=Gt),f=D,w=!1}function Ii(D,Y){D.side===ji?Ft(e.CULL_FACE):gt(e.CULL_FACE);let et=D.side===An;Y&&(et=!et),Ce(et),D.blending===au&&D.transparent===!1?Ve(yo):Ve(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let it=D.stencilWrite;o.setTest(it),it&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),fi(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?gt(e.SAMPLE_ALPHA_TO_COVERAGE):Ft(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(D){L!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),L=D)}function ss(D){D!==cE?(gt(e.CULL_FACE),D!==U&&(D===xv?e.cullFace(e.BACK):D===hE?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):Ft(e.CULL_FACE),U=D}function vn(D){D!==N&&(B&&e.lineWidth(D),N=D)}function fi(D,Y,et){D?(gt(e.POLYGON_OFFSET_FILL),(P!==Y||H!==et)&&(P=Y,H=et,a.getReversed()&&(Y=-Y,et=-et),e.polygonOffset(Y,et))):Ft(e.POLYGON_OFFSET_FILL)}function Pi(D){D?gt(e.SCISSOR_TEST):Ft(e.SCISSOR_TEST)}function Bi(D){D===void 0&&(D=e.TEXTURE0+X-1),$!==D&&(e.activeTexture(D),$=D)}function I(D,Y,et){et===void 0&&($===null?et=e.TEXTURE0+X-1:et=$);let it=ft[et];it===void 0&&(it={type:void 0,texture:void 0},ft[et]=it),(it.type!==D||it.texture!==Y)&&($!==et&&(e.activeTexture(et),$=et),e.bindTexture(D,Y||At[D]),it.type=D,it.texture=Y)}function zi(){let D=ft[$];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Ne(){try{e.compressedTexImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function ot(){try{e.texSubImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function sn(){try{e.texSubImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Ct(){try{e.compressedTexSubImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Bt(){try{e.compressedTexSubImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function C(){try{e.texStorage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function E(){try{e.texStorage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function z(){try{e.texImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function tt(){try{e.texImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Q(D){return d[D]!==void 0?d[D]:e.getParameter(D)}function st(D,Y){d[D]!==Y&&(e.pixelStorei(D,Y),d[D]=Y)}function lt(D){q.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function Z(D){at.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),at.copy(D))}function J(D,Y){let et=u.get(Y);et===void 0&&(et=new WeakMap,u.set(Y,et));let it=et.get(D);it===void 0&&(it=e.getUniformBlockIndex(Y,D.name),e.uniformBlockBinding(Y,it,it),et.set(D,it))}function rt(D,Y,et){let ht=u.get(Y).get(D);l[ht]!==et&&(e.bindBufferBase(e.UNIFORM_BUFFER,ht,et),l[ht]=et)}function yt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},d={},$=null,ft={},h={},l={},p=new WeakMap,v=[],y=null,g=!1,f=null,m=null,x=null,S=null,M=null,T=null,_=null,b=new Kt(0,0,0),R=0,w=!1,L=null,U=null,N=null,P=null,H=null,q.set(0,0,e.canvas.width,e.canvas.height),at.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:Ft,bindFramebuffer:Qe,getBoundFramebuffer:Rt,drawBuffers:ue,useProgram:Re,setBlending:Ve,setMaterial:Ii,setFlipSided:Ce,setCullFace:ss,setLineWidth:vn,setPolygonOffset:fi,setScissorTest:Pi,activeTexture:Bi,bindTexture:I,unbindTexture:zi,compressedTexImage2D:De,compressedTexImage3D:Ne,texImage2D:z,texImage3D:tt,pixelStorei:st,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:rt,texStorage2D:C,texStorage3D:E,texSubImage2D:ot,texSubImage3D:sn,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Bt,scissor:lt,viewport:Z,reset:yt}}function YU(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new It,c=new WeakMap,d=new Set,h,p=new WeakMap,v=new Set,y=new FinalizationRegistry(C=>v.delete(C)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(C,E){return g?new OffscreenCanvas(C,E):Ic("canvas")}function m(C,E,z){let tt=1,Q=Bt(C);if((Q.width>z||Q.height>z)&&(tt=z/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let st=Math.floor(tt*Q.width),lt=Math.floor(tt*Q.height);h===void 0&&(h=f(st,lt));let Z=E?f(st,lt):h;return Z.width=st,Z.height=lt,Z.getContext("2d").drawImage(C,0,0,st,lt),wt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+st+"x"+lt+")."),Z}else return"data"in C&&wt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function x(C){return C.type===$i&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){e.generateMipmap(C)}function M(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(C,E,z,tt,Q,st=!1){if(C!==null){if(e[C]!==void 0)return e[C];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===e.RED&&(z===e.FLOAT&&(Z=e.R32F),z===e.HALF_FLOAT&&(Z=e.R16F),z===e.UNSIGNED_BYTE&&(Z=e.R8),z===e.UNSIGNED_SHORT&&lt&&(Z=lt.R16_EXT),z===e.SHORT&&lt&&(Z=lt.R16_SNORM_EXT)),E===e.RED_INTEGER&&(z===e.UNSIGNED_BYTE&&(Z=e.R8UI),z===e.UNSIGNED_SHORT&&(Z=e.R16UI),z===e.UNSIGNED_INT&&(Z=e.R32UI),z===e.BYTE&&(Z=e.R8I),z===e.SHORT&&(Z=e.R16I),z===e.INT&&(Z=e.R32I)),E===e.RG&&(z===e.FLOAT&&(Z=e.RG32F),z===e.HALF_FLOAT&&(Z=e.RG16F),z===e.UNSIGNED_BYTE&&(Z=e.RG8),z===e.UNSIGNED_SHORT&&lt&&(Z=lt.RG16_EXT),z===e.SHORT&&lt&&(Z=lt.RG16_SNORM_EXT)),E===e.RG_INTEGER&&(z===e.UNSIGNED_BYTE&&(Z=e.RG8UI),z===e.UNSIGNED_SHORT&&(Z=e.RG16UI),z===e.UNSIGNED_INT&&(Z=e.RG32UI),z===e.BYTE&&(Z=e.RG8I),z===e.SHORT&&(Z=e.RG16I),z===e.INT&&(Z=e.RG32I)),E===e.RGB_INTEGER&&(z===e.UNSIGNED_BYTE&&(Z=e.RGB8UI),z===e.UNSIGNED_SHORT&&(Z=e.RGB16UI),z===e.UNSIGNED_INT&&(Z=e.RGB32UI),z===e.BYTE&&(Z=e.RGB8I),z===e.SHORT&&(Z=e.RGB16I),z===e.INT&&(Z=e.RGB32I)),E===e.RGBA_INTEGER&&(z===e.UNSIGNED_BYTE&&(Z=e.RGBA8UI),z===e.UNSIGNED_SHORT&&(Z=e.RGBA16UI),z===e.UNSIGNED_INT&&(Z=e.RGBA32UI),z===e.BYTE&&(Z=e.RGBA8I),z===e.SHORT&&(Z=e.RGBA16I),z===e.INT&&(Z=e.RGBA32I)),E===e.RGB&&(z===e.UNSIGNED_SHORT&&lt&&(Z=lt.RGB16_EXT),z===e.SHORT&&lt&&(Z=lt.RGB16_SNORM_EXT),z===e.UNSIGNED_INT_5_9_9_9_REV&&(Z=e.RGB9_E5),z===e.UNSIGNED_INT_10F_11F_11F_REV&&(Z=e.R11F_G11F_B10F)),E===e.RGBA){let J=st?Uc:te.getTransfer(Q);z===e.FLOAT&&(Z=e.RGBA32F),z===e.HALF_FLOAT&&(Z=e.RGBA16F),z===e.UNSIGNED_BYTE&&(Z=J===le?e.SRGB8_ALPHA8:e.RGBA8),z===e.UNSIGNED_SHORT&&lt&&(Z=lt.RGBA16_EXT),z===e.SHORT&&lt&&(Z=lt.RGBA16_SNORM_EXT),z===e.UNSIGNED_SHORT_4_4_4_4&&(Z=e.RGBA4),z===e.UNSIGNED_SHORT_5_5_5_1&&(Z=e.RGB5_A1)}return(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(C,E){let z;return C?E===null||E===ys||E===Mo?z=e.DEPTH24_STENCIL8:E===$i?z=e.DEPTH32F_STENCIL8:E===ou&&(z=e.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ys||E===Mo?z=e.DEPTH_COMPONENT24:E===$i?z=e.DEPTH_COMPONENT32F:E===ou&&(z=e.DEPTH_COMPONENT16),z}function b(C,E){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==ze&&C.minFilter!==Jn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);i.get(C).__ref=E,v.add(E),y.register(C,E,E)}function w(C){let E=i.get(C).__ref;E!==void 0&&(v.delete(E),y.unregister(E))}function L(C){N(C.target)}function U(C){P(C.target)}function N(C){C.removeEventListener("dispose",L),w(C),X(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&d.delete(C)}function P(C){C.removeEventListener("dispose",U),w(C),K(C)}function H(){for(let C of v){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):N(E))}v.clear(),d.clear()}function X(C){let E=i.get(C);if(E.__webglInit===void 0)return;let z=C.source,tt=p.get(z);if(tt){let Q=tt[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(C),Object.keys(tt).length===0&&p.delete(z)}i.remove(C)}function B(C){let E=i.get(C);e.deleteTexture(E.__webglTexture);let z=C.source,tt=p.get(z);delete tt[E.__cacheKey],a.memory.textures--}function K(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&N(z),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let st=0;st<E.__webglFramebuffer[Q].length;st++)e.deleteFramebuffer(E.__webglFramebuffer[Q][st]);else e.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)e.deleteFramebuffer(E.__webglFramebuffer[Q]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let tt=C.textures;for(let Q=0,st=tt.length;Q<st;Q++){let lt=i.get(tt[Q]);lt.__webglTexture&&(e.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(tt[Q])}i.remove(C)}let W=0;function $(){W=0}function ft(){return W}function vt(C){W=C}function Vt(){let C=W;return C>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function q(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function at(C,E){let z=i.get(C);if(C.isVideoTexture&&sn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let tt=C.image;if(tt===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ve(z,C,E);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+E)}function xt(C,E){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Ve(z,C,E);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+E)}function At(C,E){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Ve(z,C,E);return}n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+E)}function gt(C,E){let z=i.get(C);if(C.version>0&&z.__version!==C.version){Ii(z,C,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+E)}let Ft={[Zl]:e.REPEAT,[Hs]:e.CLAMP_TO_EDGE,[ip]:e.MIRRORED_REPEAT},Qe={[ze]:e.NEAREST,[Ap]:e.NEAREST_MIPMAP_NEAREST,[Iv]:e.NEAREST_MIPMAP_LINEAR,[Jn]:e.LINEAR,[LE]:e.LINEAR_MIPMAP_NEAREST,[So]:e.LINEAR_MIPMAP_LINEAR},Rt={[PE]:e.NEVER,[Wv]:e.ALWAYS,[BE]:e.LESS,[kv]:e.LEQUAL,[zE]:e.EQUAL,[Xv]:e.GEQUAL,[FE]:e.GREATER,[HE]:e.NOTEQUAL};function ue(C,E){let z=E.magFilter,tt=E.minFilter;if(E.type===$i&&E.format!==ks&&E.format!==Ks&&t.has("OES_texture_float_linear")===!1&&((z!==ze||tt!==ze&&tt!==Ap)&&Gs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=ze,tt=tt!==ze&&tt!==Jn&&E.mipmaps.length>0?Ap:ze),e.texParameteri(C,e.TEXTURE_WRAP_S,Ft[E.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,Ft[E.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,Ft[E.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Qe[z]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Qe[tt]),E.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Rt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ze||E.minFilter!==Iv&&E.minFilter!==So||E.type===$i&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Re(C,E){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",L),R(E));let tt=E.source,Q=p.get(tt);Q===void 0&&(Q={},p.set(tt,Q));let st=q(E);if(st!==C.__cacheKey){Q[st]===void 0&&(Q[st]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[st].usedTimes++;let lt=Q[C.__cacheKey];lt!==void 0&&(Q[C.__cacheKey].usedTimes--,lt.usedTimes===0&&B(E)),C.__cacheKey=st,C.__webglTexture=Q[st].texture}return z}function Qt(C,E,z){return Math.floor(Math.floor(C/z)/E)}function _n(C,E,z,tt){let st=C.updateRanges;if(st.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,z,tt,E.data);else{st.sort((yt,D)=>yt.start-D.start);let lt=0;for(let yt=1;yt<st.length;yt++){let D=st[lt],Y=st[yt],et=D.start+D.count,it=Qt(Y.start,E.width,4),ht=Qt(D.start,E.width,4);Y.start<=et+1&&it===ht&&Qt(Y.start+Y.count-1,E.width,4)===it?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++lt,st[lt]=Y)}st.length=lt+1;let Z=n.getParameter(e.UNPACK_ROW_LENGTH),J=n.getParameter(e.UNPACK_SKIP_PIXELS),rt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let yt=0,D=st.length;yt<D;yt++){let Y=st[yt],et=Math.floor(Y.start/4),it=Math.ceil(Y.count/4),ht=et%E.width,dt=Math.floor(et/E.width),Dt=it,nt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(e.UNPACK_SKIP_ROWS,dt),n.texSubImage2D(e.TEXTURE_2D,0,ht,dt,Dt,nt,z,tt,E.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Z),n.pixelStorei(e.UNPACK_SKIP_PIXELS,J),n.pixelStorei(e.UNPACK_SKIP_ROWS,rt)}}function Ve(C,E,z){let tt=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=e.TEXTURE_3D);let Q=Re(C,E),st=E.source;n.bindTexture(tt,C.__webglTexture,e.TEXTURE0+z);let lt=i.get(st);if(st.version!==lt.__version||Q===!0){if(n.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let nt=te.getPrimaries(te.workingColorSpace),Gt=E.colorSpace===Dr?null:te.getPrimaries(E.colorSpace),Tt=E.colorSpace===Dr||nt===Gt?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment);let J=m(E.image,!1,s.maxTextureSize);J=Ct(E,J);let rt=r.convert(E.format,E.colorSpace),yt=r.convert(E.type),D=T(E.internalFormat,rt,yt,E.normalized,E.colorSpace,E.isVideoTexture);ue(tt,E);let Y,et=E.mipmaps,it=E.isVideoTexture!==!0,ht=lt.__version===void 0||Q===!0,dt=st.dataReady,Dt=b(E,J);if(E.isDepthTexture)D=_(E.format===Ks,E.type),ht&&(it?n.texStorage2D(e.TEXTURE_2D,1,D,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,D,J.width,J.height,0,rt,yt,null));else if(E.isDataTexture)if(et.length>0){it&&ht&&n.texStorage2D(e.TEXTURE_2D,Dt,D,et[0].width,et[0].height);for(let nt=0,Gt=et.length;nt<Gt;nt++)Y=et[nt],it?dt&&n.texSubImage2D(e.TEXTURE_2D,nt,0,0,Y.width,Y.height,rt,yt,Y.data):n.texImage2D(e.TEXTURE_2D,nt,D,Y.width,Y.height,0,rt,yt,Y.data);E.generateMipmaps=!1}else it?(ht&&n.texStorage2D(e.TEXTURE_2D,Dt,D,J.width,J.height),dt&&_n(E,J,rt,yt)):n.texImage2D(e.TEXTURE_2D,0,D,J.width,J.height,0,rt,yt,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){it&&ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Dt,D,et[0].width,et[0].height,J.depth);for(let nt=0,Gt=et.length;nt<Gt;nt++)if(Y=et[nt],E.format!==Ss)if(rt!==null)if(it){if(dt)if(E.layerUpdates.size>0){let Tt=$v(Y.width,Y.height,E.format,E.type);for(let pt of E.layerUpdates){let kt=Y.data.subarray(pt*Tt/Y.data.BYTES_PER_ELEMENT,(pt+1)*Tt/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,pt,Y.width,Y.height,1,rt,kt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,J.depth,rt,Y.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,nt,D,Y.width,Y.height,J.depth,0,Y.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?dt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,J.depth,rt,yt,Y.data):n.texImage3D(e.TEXTURE_2D_ARRAY,nt,D,Y.width,Y.height,J.depth,0,rt,yt,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{it&&ht&&n.texStorage2D(e.TEXTURE_2D,Dt,D,et[0].width,et[0].height);for(let nt=0,Gt=et.length;nt<Gt;nt++)Y=et[nt],E.format!==Ss?rt!==null?it?dt&&n.compressedTexSubImage2D(e.TEXTURE_2D,nt,0,0,Y.width,Y.height,rt,Y.data):n.compressedTexImage2D(e.TEXTURE_2D,nt,D,Y.width,Y.height,0,Y.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?dt&&n.texSubImage2D(e.TEXTURE_2D,nt,0,0,Y.width,Y.height,rt,yt,Y.data):n.texImage2D(e.TEXTURE_2D,nt,D,Y.width,Y.height,0,rt,yt,Y.data)}else if(E.isDataArrayTexture)if(it){if(ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Dt,D,J.width,J.height,J.depth),dt)if(E.layerUpdates.size>0){let nt=$v(J.width,J.height,E.format,E.type);for(let Gt of E.layerUpdates){let Tt=J.data.subarray(Gt*nt/J.data.BYTES_PER_ELEMENT,(Gt+1)*nt/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Gt,J.width,J.height,1,rt,yt,Tt)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,rt,yt,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,rt,yt,J.data);else if(E.isData3DTexture)it?(ht&&n.texStorage3D(e.TEXTURE_3D,Dt,D,J.width,J.height,J.depth),dt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,rt,yt,J.data)):n.texImage3D(e.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,rt,yt,J.data);else if(E.isFramebufferTexture){if(ht)if(it)n.texStorage2D(e.TEXTURE_2D,Dt,D,J.width,J.height);else{let nt=J.width,Gt=J.height;for(let Tt=0;Tt<Dt;Tt++)n.texImage2D(e.TEXTURE_2D,Tt,D,nt,Gt,0,rt,yt,null),nt>>=1,Gt>>=1}}else if(E.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let nt=e.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),d.add(E),nt.onpaint=kt=>{let je=kt.changedElements;for(let rs of d)je.includes(rs.image)&&(rs.needsUpdate=!0)},nt.requestPaint();return}let Gt;try{Gt=nt.getElementImageDefaultSize(J)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;nt.requestPaint();return}let Tt=Math.ceil(Gt.width),pt=Math.ceil(Gt.height);if(Tt===0||pt===0)return;(ht||C.__width!==Tt||C.__height!==pt)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Tt,pt,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=Tt,C.__height=pt),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,J,{width:Tt,height:pt}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ht){let nt=Bt(et[0]);n.texStorage2D(e.TEXTURE_2D,Dt,D,nt.width,nt.height)}for(let nt=0,Gt=et.length;nt<Gt;nt++)Y=et[nt],it?dt&&n.texSubImage2D(e.TEXTURE_2D,nt,0,0,rt,yt,Y):n.texImage2D(e.TEXTURE_2D,nt,D,rt,yt,Y);E.generateMipmaps=!1}else if(it){if(ht){let nt=Bt(J);n.texStorage2D(e.TEXTURE_2D,Dt,D,nt.width,nt.height)}dt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,rt,yt,J)}else n.texImage2D(e.TEXTURE_2D,0,D,rt,yt,J);x(E)&&E.mipmapsAutoUpdate===!0&&S(tt),lt.__version=st.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ii(C,E,z){if(E.image.length!==6)return;let tt=Re(C,E),Q=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+z);let st=i.get(Q);if(Q.version!==st.__version||tt===!0){n.activeTexture(e.TEXTURE0+z);let lt=te.getPrimaries(te.workingColorSpace),Z=E.colorSpace===Dr?null:te.getPrimaries(E.colorSpace),J=E.colorSpace===Dr||lt===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let rt=E.isCompressedTexture||E.image[0].isCompressedTexture,yt=E.image[0]&&E.image[0].isDataTexture,D=[];for(let pt=0;pt<6;pt++)!rt&&!yt?D[pt]=m(E.image[pt],!0,s.maxCubemapSize):D[pt]=yt?E.image[pt].image:E.image[pt],D[pt]=Ct(E,D[pt]);let Y=D[0],et=r.convert(E.format,E.colorSpace),it=r.convert(E.type),ht=T(E.internalFormat,et,it,E.normalized,E.colorSpace),dt=E.isVideoTexture!==!0,Dt=st.__version===void 0||tt===!0,nt=Q.dataReady,Gt=b(E,Y);ue(e.TEXTURE_CUBE_MAP,E);let Tt;if(E.isDepthTexture){if(ht=_(E.format===Ks,E.type),Dt)if(dt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ht,Y.width,Y.height);else for(let pt=0;pt<6;pt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ht,Y.width,Y.height,0,et,it,null)}else if(rt){dt&&Dt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Gt,ht,Y.width,Y.height);for(let pt=0;pt<6;pt++){Tt=D[pt].mipmaps;for(let kt=0;kt<Tt.length;kt++){let je=Tt[kt];E.format!==Ss?et!==null?dt?nt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt,0,0,je.width,je.height,et,je.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt,ht,je.width,je.height,0,je.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?nt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt,0,0,je.width,je.height,et,it,je.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt,ht,je.width,je.height,0,et,it,je.data)}}}else{if(Tt=E.mipmaps,dt&&Dt){Tt.length>0&&Gt++;let pt=Bt(D[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Gt,ht,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(yt){dt?nt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,D[pt].width,D[pt].height,et,it,D[pt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ht,D[pt].width,D[pt].height,0,et,it,D[pt].data);for(let kt=0;kt<Tt.length;kt++){let rs=Tt[kt].image[pt].image;dt?nt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt+1,0,0,rs.width,rs.height,et,it,rs.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt+1,ht,rs.width,rs.height,0,et,it,rs.data)}}else{dt?nt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,et,it,D[pt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ht,et,it,D[pt]);for(let kt=0;kt<Tt.length;kt++){let je=Tt[kt];dt?nt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt+1,0,0,et,it,je.image[pt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,kt+1,ht,et,it,je.image[pt])}}}x(E)&&E.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),st.__version=Q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ce(C,E,z,tt,Q,st){let lt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),J=T(z.internalFormat,lt,Z,z.normalized,z.colorSpace),rt=i.get(E),yt=i.get(z);if(yt.__renderTarget=E,!rt.__hasExternalTextures){let D=Math.max(1,E.width>>st),Y=Math.max(1,E.height>>st);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?n.texImage3D(Q,st,J,D,Y,E.depth,0,lt,Z,null):n.texImage2D(Q,st,J,D,Y,0,lt,Z,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),ot(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,tt,Q,yt.__webglTexture,0,Ne(E)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,tt,Q,yt.__webglTexture,st),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ss(C,E,z){if(e.bindRenderbuffer(e.RENDERBUFFER,C),E.depthBuffer){let tt=E.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,st=_(E.stencilBuffer,Q),lt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ot(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ne(E),st,E.width,E.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ne(E),st,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,st,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,lt,e.RENDERBUFFER,C)}else{let tt=E.textures;for(let Q=0;Q<tt.length;Q++){let st=tt[Q],lt=r.convert(st.format,st.colorSpace),Z=r.convert(st.type),J=T(st.internalFormat,lt,Z,st.normalized,st.colorSpace);ot(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ne(E),J,E.width,E.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ne(E),J,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,J,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function vn(C,E,z){let tt=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(E.depthTexture);Q.__renderTarget=E;let st=tt?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||st.width!==E.width||st.height!==E.height)&&(st.width=E.width,st.height=E.height,E.depthTexture.needsUpdate=!0),tt?gt(E.depthTexture,0):at(E.depthTexture,0);let lt=Q.__webglTexture,Z=Ne(E),J=tt?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,rt=E.depthTexture.format===Ks?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(E.depthTexture.format===ks)ot(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,rt,J,lt,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,rt,J,lt,0);else if(E.depthTexture.format===Ks)ot(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,rt,J,lt,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,rt,J,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fi(C){let E=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let tt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=tt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)vn(E.__webglFramebuffer[tt],C,tt);else C.texture.mipmaps.length>0?vn(E.__webglFramebuffer[0],C,0):vn(E.__webglFramebuffer,C,0);else if(z){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=e.createRenderbuffer(),ss(E.__webglDepthbuffer[tt],C,!1);else{let Q=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer[tt];e.bindRenderbuffer(e.RENDERBUFFER,st),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,st)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),ss(E.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,st),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,st)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Pi(C,E,z){let tt=i.get(C);E!==void 0&&Ce(tt.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),z!==void 0&&fi(C)}function Bi(C){let E=C.texture,z=i.get(C),tt=i.get(E);C.addEventListener("dispose",U),R(C);let Q=C.textures,st=C.isWebGLCubeRenderTarget===!0,lt=Q.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=e.createTexture()),tt.__version=E.version,a.memory.textures++),st){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let J=0;J<E.mipmaps.length;J++)z.__webglFramebuffer[Z][J]=e.createFramebuffer()}else z.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)z.__webglFramebuffer[Z]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(lt)for(let Z=0,J=Q.length;Z<J;Z++){let rt=i.get(Q[Z]);rt.__webglTexture===void 0&&(rt.__webglTexture=e.createTexture(),a.memory.textures++)}if(C.samples>0&&ot(C)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];z.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let rt=r.convert(J.format,J.colorSpace),yt=r.convert(J.type),D=T(J.internalFormat,rt,yt,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),Y=Ne(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,D,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=e.createRenderbuffer(),ss(z.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(st){n.bindTexture(e.TEXTURE_CUBE_MAP,tt.__webglTexture),ue(e.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)Ce(z.__webglFramebuffer[Z][J],C,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Ce(z.__webglFramebuffer[Z],C,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);x(E)?S(e.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(lt){for(let Z=0,J=Q.length;Z<J;Z++){let rt=Q[Z],yt=i.get(rt),D=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(D,yt.__webglTexture),ue(D,rt),Ce(z.__webglFramebuffer,C,rt,e.COLOR_ATTACHMENT0+Z,D,0),x(rt)&&S(D)}n.unbindTexture()}else{let Z=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Z,tt.__webglTexture),ue(Z,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)Ce(z.__webglFramebuffer[J],C,E,e.COLOR_ATTACHMENT0,Z,J);else Ce(z.__webglFramebuffer,C,E,e.COLOR_ATTACHMENT0,Z,0);x(E)?S(Z):E.mipmaps.length>0&&e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&fi(C)}function I(C){let E=C.textures;for(let z=0,tt=E.length;z<tt;z++){let Q=E[z];if(x(Q)&&Q.mipmapsAutoUpdate===!0){let st=M(C),lt=i.get(Q).__webglTexture;n.bindTexture(st,lt),S(st),n.unbindTexture()}}}let zi=[];function De(C){if(C.samples>0){if(ot(C)===!1){let E=C.textures,z=C.width,tt=C.height,Q=e.COLOR_BUFFER_BIT,st=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=i.get(C),Z=E.length>1;if(Z)for(let rt=0;rt<E.length;rt++)n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let rt=0;rt<E.length;rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,lt.__webglColorRenderbuffer[rt]);let yt=i.get(E[rt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,yt,0)}e.blitFramebuffer(0,0,z,tt,0,0,z,tt,Q,e.NEAREST),l===!0&&(zi.length=0,zi.push(e.COLOR_ATTACHMENT0+rt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&zi.push(st),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,zi))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let rt=0;rt<E.length;rt++){n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,lt.__webglColorRenderbuffer[rt]);let yt=i.get(E[rt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.TEXTURE_2D,yt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function Ne(C){return Math.min(s.maxSamples,C.samples)}function ot(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function sn(C){let E=a.render.frame;c.get(C)!==E&&(c.set(C,E),C.update())}function Ct(C,E){let z=C.colorSpace,tt=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Oc&&z!==Dr&&(te.getTransfer(z)===le?(tt!==Ss||Q!==ai)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",z)),E}function Bt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=Vt,this.resetTextureUnits=$,this.getTextureUnits=ft,this.setTextureUnits=vt,this.setTexture2D=at,this.setTexture2DArray=xt,this.setTexture3D=At,this.setTextureCube=gt,this.rebindTextures=Pi,this.setupRenderTarget=Bi,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=fi,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ot,this.dispose=H}function ZU(e,t){function n(i,s=Dr){let r,a=te.getTransfer(s);if(i===ai)return e.UNSIGNED_BYTE;if(i===Rp)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Cp)return e.UNSIGNED_SHORT_5_5_5_1;if(i===zv)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Fv)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Pv)return e.BYTE;if(i===Bv)return e.SHORT;if(i===ou)return e.UNSIGNED_SHORT;if(i===wp)return e.INT;if(i===ys)return e.UNSIGNED_INT;if(i===$i)return e.FLOAT;if(i===xs)return e.HALF_FLOAT;if(i===Hv)return e.ALPHA;if(i===Gv)return e.RGB;if(i===Ss)return e.RGBA;if(i===ks)return e.DEPTH_COMPONENT;if(i===Ks)return e.DEPTH_STENCIL;if(i===Vv)return e.RED;if(i===Dp)return e.RED_INTEGER;if(i===Ea)return e.RG;if(i===Np)return e.RG_INTEGER;if(i===Lp)return e.RGBA_INTEGER;if(i===oh||i===lh||i===uh||i===ch)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===oh)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===lh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ch)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===oh)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===lh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ch)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Op||i===Up||i===Ip||i===Pp)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Op)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Up)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ip)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pp)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bp||i===zp||i===Fp||i===Hp||i===Gp||i===hh||i===Vp)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bp||i===zp)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Hp)return r.COMPRESSED_R11_EAC;if(i===Gp)return r.COMPRESSED_SIGNED_R11_EAC;if(i===hh)return r.COMPRESSED_RG11_EAC;if(i===Vp)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===kp||i===Xp||i===Wp||i===qp||i===Yp||i===Zp||i===Jp||i===Kp||i===Qp||i===jp||i===$p||i===tm||i===em||i===nm)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===kp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Qp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$p)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tm)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===em)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nm)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===im||i===sm||i===rm)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===im)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sm)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rm)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===am||i===om||i===fh||i===lm)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===am)return r.COMPRESSED_RED_RGTC1_EXT;if(i===om)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===fh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lm)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var JU=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KU=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,uy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new Xc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Ys({vertexShader:JU,fragmentShader:KU,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new qe(new Rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cy=class extends Xs{constructor(t,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,c=null,d=null,h=null,p=null,v=null,y=typeof XRWebGLBinding<"u",g=new uy,f={},m=n.getContextAttributes(),x=null,S=null,M=[],T=[],_=new It,b=null,R=null,w=new Bn;w.viewport=new Ee;let L=new Bn;L.viewport=new Ee;let U=[w,L],N=new Tp,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=M[q];return at===void 0&&(at=new $l,M[q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=M[q];return at===void 0&&(at=new $l,M[q]=at),at.getGripSpace()},this.getHand=function(q){let at=M[q];return at===void 0&&(at=new $l,M[q]=at),at.getHandSpace()};function X(q){let at=T.indexOf(q.inputSource);if(at===-1)return;let xt=M[at];xt!==void 0&&(xt.update(q.inputSource,q.frame,u||a),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let q=0;q<M.length;q++){let at=T[q];at!==null&&(T[q]=null,M[q].disconnect(at))}P=null,H=null,g.reset();for(let q in f)delete f[q];if(t.setRenderTarget(x),p=null,h=null,d=null,s=null,S=null,Vt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await n.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,At=null,gt=null;m.depth&&(gt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,xt=m.stencil?Ks:ks,At=m.stencil?Mo:ys);let Ft={colorFormat:n.RGBA8,depthFormat:gt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ft),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Ai(h.textureWidth,h.textureHeight,{format:Ss,type:ai,depthTexture:new wr(h.textureWidth,h.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,n,xt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ai(p.framebufferWidth,p.framebufferHeight,{format:Ss,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function K(q){for(let at=0;at<q.removed.length;at++){let xt=q.removed[at],At=T.indexOf(xt);At>=0&&(T[At]=null,M[At].disconnect(xt))}for(let at=0;at<q.added.length;at++){let xt=q.added[at],At=T.indexOf(xt);if(At===-1){for(let Ft=0;Ft<M.length;Ft++)if(Ft>=T.length){T.push(xt),At=Ft;break}else if(T[Ft]===null){T[Ft]=xt,At=Ft;break}if(At===-1)break}let gt=M[At];gt&&gt.connect(xt)}}function W(q,at){at===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let at=q.near,xt=q.far;g.texture!==null&&(g.depthNear>0&&(at=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),N.near=L.near=w.near=at,N.far=L.far=w.far=xt,(P!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,H=N.far),N.layers.mask=q.layers.mask|6,w.layers.mask=N.layers.mask&-5,L.layers.mask=N.layers.mask&-3;let At=q.parent,gt=N.cameras;W(N,At);for(let Ft=0;Ft<gt.length;Ft++)W(gt[Ft],At);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),$(q,N,At)};function $(q,at,xt){xt===null?q.matrix.copy(at.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Ql*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(N)},this.getCameraTexture=function(q){return f[q]};let ft=null;function vt(q,at){if(c=at.getViewerPose(u||a),v=at,c!==null){let xt=c.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let At=!1;xt.length!==N.cameras.length&&(N.cameras.length=0,At=!0);for(let Rt=0;Rt<xt.length;Rt++){let ue=xt[Rt],Re=null;if(p!==null)Re=p.getViewport(ue);else{let _n=d.getViewSubImage(h,ue);Re=_n.viewport,Rt===0&&(t.setRenderTargetTextures(S,_n.colorTexture,_n.depthStencilTexture),t.setRenderTarget(S))}let Qt=U[Rt];Qt===void 0&&(Qt=new Bn,Qt.layers.enable(Rt),Qt.viewport=new Ee,U[Rt]=Qt),Qt.matrix.fromArray(ue.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ue.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Re.x,Re.y,Re.width,Re.height),Rt===0&&(N.matrix.copy(Qt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),At===!0&&N.cameras.push(Qt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Rt=d.getDepthInformation(xt[0]);Rt&&Rt.isValid&&Rt.texture&&g.init(Rt,s.renderState)}if(gt&&gt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Rt=0;Rt<xt.length;Rt++){let ue=xt[Rt].camera;if(ue){let Re=f[ue];Re||(Re=new Xc,f[ue]=Re);let Qt=d.getCameraImage(ue);Re.sourceTexture=Qt}}}}for(let xt=0;xt<M.length;xt++){let At=T[xt],gt=M[xt];At!==null&&gt!==void 0&&gt.update(At,at,u||a)}ft&&ft(q,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),v=null}let Vt=new yA;Vt.setAnimationLoop(vt),this.setAnimationLoop=function(q){ft=q},this.dispose=function(){}}},QU=new Ue,CA=new Pt;CA.set(-1,0,0,0,1,0,0,0,1);function jU(e,t){function n(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Kv(e)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,m,x,S){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(g,f):f.isMeshLambertMaterial?(r(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),c(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(g,f),h(g,f),f.isMeshPhysicalMaterial&&p(g,f,S)):f.isMeshMatcapMaterial?(r(g,f),v(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),y(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,m,x):f.isSpriteMaterial?u(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,n(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===An&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,n(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===An&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,n(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,n(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let m=t.get(f),x=m.envMap,S=m.envMapRotation;x&&(g.envMap.value=x,g.envMapRotation.value.setFromMatrix4(QU.makeRotationFromEuler(S)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(CA),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,m,x){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*m,g.scale.value=x*.5,f.map&&(g.map.value=f.map,n(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,n(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,n(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,m){g.ior.value=f.ior,f.diffuseRoughness>0&&(g.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===An&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=m.texture,g.transmissionSamplerSize.value.set(m.width,m.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,f){f.matcap&&(g.matcap.value=f.matcap)}function y(g,f){let m=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(m.matrixWorld),g.nearDistance.value=m.shadow.camera.near,g.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $U(e,t,n,i){let s={},r={};function a(m,x){let S=x.program;i.uniformBlockBinding(m,S,s[m.id])}function o(m,x){let S=s[m.id];S===void 0&&(v(m),S=l(m),s[m.id]=S,m.addEventListener("dispose",g));let M=x.program;i.updateUBOMapping(m,M);let T=t.render.frame;r[m.id]!==T&&(u(m),r[m.id]=T)}function l(m){let x=e.createBuffer(),S=m.__size,M=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,S,M),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function u(m){let x=s[m.id],S=m.uniforms,M=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let T=0,_=S.length;T<_;T++){let b=S[T];if(Array.isArray(b))for(let R=0,w=b.length;R<w;R++)c(b[R],T,R,M);else c(b,T,0,M)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(m,x,S,M){if(h(m,x,S,M)===!0){let T=m.__offset,_=m.value;if(Array.isArray(_)){let b=0;for(let R=0;R<_.length;R++){let w=_[R],L=y(w,!0);d(w,m.__data,b),b+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,m.__data)}}function d(m,x,S){typeof m=="number"||typeof m=="boolean"?x[S]=m:m.isMatrix3?(x[S]=m.elements[0],x[S+1]=m.elements[1],x[S+2]=m.elements[2],x[S+3]=0,x[S+4]=m.elements[3],x[S+5]=m.elements[4],x[S+6]=m.elements[5],x[S+7]=0,x[S+8]=m.elements[6],x[S+9]=m.elements[7],x[S+10]=m.elements[8],x[S+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-S),S):m.toArray(x,S)}function h(m,x,S,M){let T=m.value,_=x+"_"+S;if(Array.isArray(T)){M[_]===void 0&&(M[_]=[]);let b=M[_],R=!1;for(let w=0;w<T.length;w++)p(T[w],b,w)===!0&&(R=!0);return R}return p(T,M,_)}function p(m,x,S){if(x[S]===void 0)return typeof m=="number"||typeof m=="boolean"?x[S]=m:ArrayBuffer.isView(m)?x[S]=m.slice():x[S]=m.clone(),!0;{let M=x[S];if(typeof m=="number"||typeof m=="boolean"){if(M!==m)return x[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(M.equals(m)===!1)return M.copy(m),!0}}return!1}function v(m){let x=m.uniforms,S=0,M=16;for(let _=0,b=x.length;_<b;_++){let R=Array.isArray(x[_])?x[_]:[x[_]];for(let w=0,L=R.length;w<L;w++){let U=R[w],N=Array.isArray(U.value)?U.value:[U.value],P=Array.isArray(x[_])||Array.isArray(U.value),H=S;for(let B=0,K=N.length;B<K;B++){let W=N[B],$=y(W,P),ft=S%M,vt=ft%$.boundary,Vt=ft+vt;S+=vt,Vt!==0&&M-Vt<$.storage&&(S+=M-Vt),B===0&&(H=S),S+=$.storage}let X=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new X((S-H)/Float32Array.BYTES_PER_ELEMENT),U.__offset=H}}let T=S%M;return T>0&&(S+=M-T),m.__size=S,m.__cache={},this}function y(m,x){let S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function g(m){let x=m.target;x.removeEventListener("dispose",g),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let m in s)e.deleteBuffer(s[m]);s={},r={}}return{bind:a,update:o,dispose:f}}var tI=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qs=null;function eI(){return Qs===null&&(Qs=new up(tI,16,16,Ea,xs),Qs.name="DFG_LUT",Qs.minFilter=Jn,Qs.magFilter=Jn,Qs.wrapS=Hs,Qs.wrapT=Hs,Qs.generateMipmaps=!1,Qs.needsUpdate=!0),Qs}var gm=class{constructor(t={}){let{canvas:n=VE(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:p=ai}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let y=p,g=new Set([Lp,Np,Dp]),f=new Set([ai,ys,ou,Mo,Rp,Cp]),m=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,T=null,_=[],b=[],R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Js,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,U=null,N=null,P=null,H=null;this._outputColorSpace=Pn;let X=0,B=0,K=null,W=-1,$=null,ft=new Ee,vt=new Ee,Vt=null,q=new Kt(0),at=0,xt=n.width,At=n.height,gt=1,Ft=null,Qe=null,Rt=new Ee(0,0,xt,At),ue=new Ee(0,0,xt,At),Re=!1,Qt=new xa,_n=new cp,Ve=!1,Ii=!1,Ce=new Ue,ss=new V,vn=new Ee,fi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pi=!1;function Bi(){return K===null?gt:1}let I=i;function zi(A,O){return n.getContext(A,O)}let De,Ne,ot,sn,Ct,Bt,C,E,z,tt,Q,st,lt,Z,J,rt,yt,D,Y,et,it,ht,dt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",Gt,!1),n.addEventListener("webglcontextrestored",Tt,!1),n.addEventListener("webglcontextcreationerror",pt,!1),I===null){let O="webgl2";if(I=zi(O,A),I===null)throw zi(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(A){throw n.removeEventListener("webglcontextlost",Gt,!1),n.removeEventListener("webglcontextrestored",Tt,!1),n.removeEventListener("webglcontextcreationerror",pt,!1),Nt("WebGLRenderer: "+A.message),A}function Dt(){De=new fO(I),De.init(),it=new ZU(I,De),Ne=new eO(I,De,t,it),ot=new qU(I,De),Ne.reversedDepthBuffer&&h&&ot.buffers.depth.setReversed(!0),N=I.createFramebuffer(),P=I.createFramebuffer(),H=I.createFramebuffer(),sn=new mO(I),Ct=new LU,Bt=new YU(I,De,ot,Ct,Ne,it,sn),C=new hO(w),E=new pD(I),ht=new $L(I,E),z=new dO(I,E,sn,ht),tt=new _O(I,z,E,ht,sn),D=new gO(I,Ne,Bt),J=new nO(Ct),Q=new NU(w,C,De,Ne,ht,J),st=new jU(w,Ct),lt=new UU,Z=new HU(De),yt=new jL(w,C,ot,tt,v,l),rt=new WU(w,tt,Ne),dt=new $U(I,sn,Ne,ot),Y=new tO(I,De,sn),et=new pO(I,De,sn),sn.programs=Q.programs,w.capabilities=Ne,w.extensions=De,w.properties=Ct,w.renderLists=lt,w.shadowMap=rt,w.state=ot,w.info=sn}y!==ai&&(R=new yO(y,n.width,n.height,o,s,r));let nt=new cy(w,I);this.xr=nt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let A=De.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=De.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(A){A===void 0||A===gt||(gt=A,this.setSize(xt,At,!1))},this.getSize=function(A){return A.set(xt,At)},this.setSize=function(A,O,k=!0){if(nt.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=A,At=O,n.width=Math.floor(A*gt),n.height=Math.floor(O*gt),k===!0&&(n.style.width=A+"px",n.style.height=O+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(xt*gt,At*gt).floor()},this.setDrawingBufferSize=function(A,O,k){xt=A,At=O,gt=k,n.width=Math.floor(A*k),n.height=Math.floor(O*k),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(y===ai){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ft)},this.getViewport=function(A){return A.copy(Rt)},this.setViewport=function(A,O,k,F){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,O,k,F),ot.viewport(ft.copy(Rt).multiplyScalar(Bi()).round())},this.getScissor=function(A){return A.copy(ue)},this.setScissor=function(A,O,k,F){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,O,k,F),ot.scissor(vt.copy(ue).multiplyScalar(Bi()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(A){ot.setScissorTest(Re=A)},this.setOpaqueSort=function(A){Ft=A},this.setTransparentSort=function(A){Qe=A},this.getClearColor=function(A){return A.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,k=!0){let F=0;if(A){let G=!1;if(K!==null){let ut=K.texture.format;G=g.has(ut)}if(G){let ut=K.texture.type,St=f.has(ut),ct=yt.getClearColor(),_t=yt.getClearAlpha(),Et=ct.r,Lt=ct.g,jt=ct.b;St?(m[0]=Et,m[1]=Lt,m[2]=jt,m[3]=_t,I.clearBufferuiv(I.COLOR,0,m)):(x[0]=Et,x[1]=Lt,x[2]=jt,x[3]=_t,I.clearBufferiv(I.COLOR,0,x))}else F|=I.COLOR_BUFFER_BIT}O&&(F|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(F|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&I.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Gt,!1),n.removeEventListener("webglcontextrestored",Tt,!1),n.removeEventListener("webglcontextcreationerror",pt,!1),R!==null&&R.dispose(),yt.dispose(),lt.dispose(),Z.dispose(),Bt.dispose(),Ct.dispose(),C.dispose(),tt.dispose(),z.dispose(),ht.dispose(),dt.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",sx),nt.removeEventListener("sessionend",rx),Fa.stop()};function Gt(A){A.preventDefault(),Yv("WebGLRenderer: Context Lost."),L=!0}function Tt(){Yv("WebGLRenderer: Context Restored."),L=!1;let A=sn.autoReset,O=rt.enabled,k=rt.autoUpdate,F=rt.needsUpdate,G=rt.type;Dt(),sn.autoReset=A,rt.enabled=O,rt.autoUpdate=k,rt.needsUpdate=F,rt.type=G}function pt(A){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function kt(A){let O=A.target;O.removeEventListener("dispose",kt),je(O)}function je(A){rs(A),Ct.remove(A)}function rs(A){let O=Ct.get(A).programs;O!==void 0&&(O.forEach(function(k){Q.releaseProgram(k)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,k,F,G,ut){O===null&&(O=fi);let St=G.isMesh&&G.matrixWorld.determinantAffine()<0,ct=Bw(A,O,k,F,G);ot.setMaterial(F,St);let _t=k.index,Et=1;if(F.wireframe===!0){if(_t=z.getWireframeAttribute(k),_t===void 0)return;Et=2}let Lt=k.drawRange,jt=k.attributes.position,bt=Lt.start*Et,qt=(Lt.start+Lt.count)*Et;ut!==null&&(bt=Math.max(bt,ut.start*Et),qt=Math.min(qt,(ut.start+ut.count)*Et)),_t!==null?(bt=Math.max(bt,0),qt=Math.min(qt,_t.count)):jt!=null&&(bt=Math.max(bt,0),qt=Math.min(qt,jt.count));let ke=qt-bt;if(ke<0||ke===1/0)return;ht.setup(G,F,ct,k,_t);let xe,ge=Y;if(_t!==null&&(xe=E.get(_t),ge=et,ge.setIndex(xe)),G.isMesh)F.wireframe===!0?(ot.setLineWidth(F.wireframeLinewidth*Bi()),ge.setMode(I.LINES)):ge.setMode(I.TRIANGLES);else if(G.isLine){let Cn=F.linewidth;Cn===void 0&&(Cn=1),ot.setLineWidth(Cn*Bi()),G.isLineSegments?ge.setMode(I.LINES):G.isLineLoop?ge.setMode(I.LINE_LOOP):ge.setMode(I.LINE_STRIP)}else G.isPoints?ge.setMode(I.POINTS):G.isSprite&&ge.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(De.get("WEBGL_multi_draw"))ge.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Cn=G._multiDrawStarts,Mt=G._multiDrawCounts,kn=G._multiDrawCount,se=_t?E.get(_t).bytesPerElement:1,Ha=Ct.get(F).currentProgram.getUniforms();for(let Dn=0;Dn<kn;Dn++)Ha.setValue(I,"_gl_DrawID",Dn),ge.render(Cn[Dn]/se,Mt[Dn])}else if(G.isInstancedMesh)ge.renderInstances(bt,ke,G.count);else if(k.isInstancedBufferGeometry){let Cn=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Mt=Math.min(k.instanceCount,Cn);ge.renderInstances(bt,ke,Mt)}else ge.render(bt,ke)};function ix(A,O,k,F){U!==null&&A.isNodeMaterial&&U.setObject(F,A),Ve===!0&&J.setState(A,k,!1),A.transparent===!0&&A.side===ji&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,bu(A,O,F),A.side=Zs,A.needsUpdate=!0,bu(A,O,F),A.side=ji):bu(A,O,F)}this.compile=function(A,O,k=null){k===null&&(k=A),U!==null&&U.renderStart(A,O,k),T=Z.get(k),T.init(O),b.push(T),k.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),A!==k&&A.traverseVisible(function(G){G.isLight&&G.layers.test(O.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),U!==null&&U.updateLights(T.state.lightsArray),Ii=this.localClippingEnabled,Ve=J.init(this.clippingPlanes,Ii),Ve===!0&&J.setGlobalState(this.clippingPlanes,O),U!==null&&rt.render(T.state.shadowsArray,k,O);let F=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ut=G.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){let ct=ut[St];ix(ct,k,O,G),F.add(ct)}else ix(ut,k,O,G),F.add(ut)}),T=b.pop(),U!==null&&U.renderEnd(),F},this.compileAsync=function(A,O,k=null){let F=this.compile(A,O,k);return new Promise(G=>{function ut(){if(F.forEach(function(St){let _t=Ct.get(St).currentProgram;(_t===void 0||_t.isReady())&&F.delete(St)}),F.size===0){G(A);return}setTimeout(ut,10)}De.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Fm=null;function Iw(A){Fm&&Fm(A)}function sx(){Fa.stop()}function rx(){Fa.start()}let Fa=new yA;Fa.setAnimationLoop(Iw),typeof self<"u"&&Fa.setContext(self),this.setAnimationLoop=function(A){Fm=A,nt.setAnimationLoop(A),A===null?Fa.stop():Fa.start()},nt.addEventListener("sessionstart",sx),nt.addEventListener("sessionend",rx),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(A,O);let k=nt.enabled===!0&&nt.isPresenting===!0,F=R!==null&&(K===null||k)&&R.begin(w,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(O),O=nt.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,O,K),T=Z.get(A,b.length),T.init(O),T.state.textureUnits=Bt.getTextureUnits(),b.push(T),Ce.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?_n.setFromArrayCamera(O):Qt.setFromProjectionMatrix(Ce,Ki,O.reversedDepth),Ii=this.localClippingEnabled,Ve=J.init(this.clippingPlanes,Ii),M=lt.get(A,_.length),M.init(),_.push(M),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let St=w.xr.getDepthSensingMesh();St!==null&&Hm(St,O,-1/0,w.sortObjects)}Hm(A,O,0,w.sortObjects),M.finish(),U!==null&&U.updateLights(T.state.lightsArray),w.sortObjects===!0&&M.sort(Ft,Qe),Pi=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Pi&&yt.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),Ve===!0&&J.beginShadows();let G=T.state.shadowsArray;if(rt.render(G,A,O),Ve===!0&&J.endShadows(),(F&&R.hasRenderPass())===!1){let St=M.opaque,ct=M.transmissive;if(T.setupLights(),O.isArrayCamera){let _t=O.cameras;if(ct.length>0)for(let Et=0,Lt=_t.length;Et<Lt;Et++){let jt=_t[Et];ox(St,ct,A,jt)}Pi&&yt.render(A);for(let Et=0,Lt=_t.length;Et<Lt;Et++){let jt=_t[Et];ax(M,A,jt,jt.viewport)}}else ct.length>0&&ox(St,ct,A,O),Pi&&yt.render(A),ax(M,A,O)}K!==null&&B===0&&(Bt.updateMultisampleRenderTarget(K),Bt.updateRenderTargetMipmap(K)),F&&R.end(w),A.isScene===!0&&A.onAfterRender(w,A,O),ht.resetDefaultState(),W=-1,$=null,b.pop(),b.length>0?(T=b[b.length-1],Bt.setTextureUnits(T.state.textureUnits),Ve===!0&&J.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?M=_[_.length-1]:M=null,U!==null&&U.renderEnd()};function Hm(A,O,k,F){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)k=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let St=O.isArrayCamera?_n:Qt;if(!A.frustumCulled||A.intersectsFrustum(St)){F&&vn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ce);let ct=tt.update(A),_t=A.material;_t.visible&&M.push(A,ct,_t,k,vn.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let St=O.isArrayCamera?_n:Qt;if(!A.frustumCulled||A.intersectsFrustum(St)){let ct=tt.update(A),_t=A.material;if(F&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),vn.copy(A.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),vn.copy(ct.boundingSphere.center)),vn.applyMatrix4(A.matrixWorld).applyMatrix4(Ce)),Array.isArray(_t)){let Et=ct.groups;for(let Lt=0,jt=Et.length;Lt<jt;Lt++){let bt=Et[Lt],qt=_t[bt.materialIndex];qt&&qt.visible&&M.push(A,ct,qt,k,vn.z,bt,O)}}else _t.visible&&M.push(A,ct,_t,k,vn.z,null,O)}}}let ut=A.children;for(let St=0,ct=ut.length;St<ct;St++)Hm(ut[St],O,k,F)}function ax(A,O,k,F){let{opaque:G,transmissive:ut,transparent:St}=A;T.setupLightsView(k),Ve===!0&&J.setGlobalState(w.clippingPlanes,k),F&&ot.viewport(ft.copy(F)),G.length>0&&Oh(G,O,k),ut.length>0&&Oh(ut,O,k),St.length>0&&Oh(St,O,k),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function ox(A,O,k,F){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[F.id]===void 0){let bt=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[F.id]=new Ai(1,1,{generateMipmaps:!0,type:bt?xs:ai,minFilter:So,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let ut=T.state.transmissionRenderTarget[F.id],St=F.viewport||ft;ut.setSize(St.z*w.transmissionResolutionScale,St.w*w.transmissionResolutionScale);let ct=w.getRenderTarget(),_t=w.getActiveCubeFace(),Et=w.getActiveMipmapLevel();w.setRenderTarget(ut),w.getClearColor(q),at=w.getClearAlpha(),at<1&&w.setClearColor(16777215,.5),w.clear(),Pi&&yt.render(k);let Lt=w.toneMapping;w.toneMapping=Js;let jt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),T.setupLightsView(F),Ve===!0&&J.setGlobalState(w.clippingPlanes,F),Oh(A,k,F),Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut),De.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let qt=0,ke=O.length;qt<ke;qt++){let xe=O[qt],{object:ge,geometry:Cn,material:Mt,group:kn}=xe;if(Mt.side===ji&&ge.layers.test(F.layers)){let se=Mt.side;Mt.side=An,Mt.needsUpdate=!0,lx(ge,k,F,Cn,Mt,kn),Mt.side=se,Mt.needsUpdate=!0,bt=!0}}bt===!0&&(Bt.updateMultisampleRenderTarget(ut),Bt.updateRenderTargetMipmap(ut))}w.setRenderTarget(ct,_t,Et),w.setClearColor(q,at),jt!==void 0&&(F.viewport=jt),w.toneMapping=Lt}function Oh(A,O,k){let F=O.isScene===!0?O.overrideMaterial:null;for(let G=0,ut=A.length;G<ut;G++){let St=A[G],{object:ct,geometry:_t,group:Et}=St,Lt=St.material;Lt.allowOverride===!0&&F!==null&&(Lt=F),ct.layers.test(k.layers)&&lx(ct,O,k,_t,Lt,Et)}}function lx(A,O,k,F,G,ut){U!==null&&G.isNodeMaterial&&U.setObject(A,G),A.onBeforeRender(w,O,k,F,G,ut),A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(w,O,k,F,A,ut),G.transparent===!0&&G.side===ji&&G.forceSinglePass===!1?(G.side=An,G.needsUpdate=!0,w.renderBufferDirect(k,O,F,G,A,ut),G.side=Zs,G.needsUpdate=!0,w.renderBufferDirect(k,O,F,G,A,ut),G.side=ji):w.renderBufferDirect(k,O,F,G,A,ut),A.onAfterRender(w,O,k,F,G,ut)}function ux(A){let O=0;for(let k of A)k.texture!==null&&O++;return O}function bu(A,O,k){O.isScene!==!0&&(O=fi);let F=Ct.get(A),G=T.state.lights,ut=T.state.shadowsArray,St=G.state.version,ct=Q.getParameters(A,G.state,ut,O,k,T.state.lightProbeGridArray),_t=Q.getProgramCacheKey(ct),Et=F.programs;F.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,F.fog=O.fog;let Lt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;F.envMap=C.get(A.envMap||F.environment,Lt),F.envMapRotation=F.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Et===void 0&&(A.addEventListener("dispose",kt),Et=new Map,F.programs=Et,F.programVariants=new Map);let jt=Et.get(_t);if(jt!==void 0){if(F.currentProgram===jt&&F.lightsStateVersion===St)return hx(A,ct),jt}else ct.uniforms=Q.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,k,ct),A.onBeforeCompile(ct,w),jt=Q.acquireProgram(ct,_t),Et.set(_t,jt),F.uniforms=ct.uniforms;let bt=F.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(bt.clippingPlanes=J.uniform),hx(A,ct),F.needsLights=Fw(A),F.lightsStateVersion=St,F.needsLights&&(bt.ambientLightColor.value=G.state.ambient,bt.sunLights.value=G.state.sun,bt.sunLightShadows.value=G.state.sunShadow,bt.directionalLights.value=G.state.directional,bt.directionalLightShadows.value=G.state.directionalShadow,bt.spotLights.value=G.state.spot,bt.spotLightShadows.value=G.state.spotShadow,bt.rectAreaLights.value=G.state.rectArea,bt.ltc_1.value=G.state.rectAreaLTC1,bt.ltc_2.value=G.state.rectAreaLTC2,bt.pointLights.value=G.state.point,bt.pointLightShadows.value=G.state.pointShadow,bt.hemisphereLights.value=G.state.hemi,bt.sunShadowMatrix.value=G.state.sunShadowMatrix,bt.sunShadowCascade.value=G.state.sunShadowCascade,bt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,bt.spotLightMatrix.value=G.state.spotLightMatrix,bt.spotLightMap.value=G.state.spotLightMap,bt.pointShadowMatrix.value=G.state.pointShadowMatrix),F.numLightProbeGrids=ux(T.state.lightProbeGridArray),F.currentProgram=jt,F.uniformsList=null,jt}function Pw(A,O,k,F,G){let ut=Ct.get(A),St=ut.currentProgram.id+","+F+","+G,ct=ut.programVariants.get(St);return ct===void 0?(ct=bu(A,O,k),ut.programVariants.set(St,ct)):(ut.currentProgram=ct,ut.uniformsList=null,ut.outputColorSpace=F,ut.toneMapping=G),ct}function cx(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=uu.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function hx(A,O){let k=Ct.get(A);k.outputColorSpace=O.outputColorSpace,k.batching=O.batching,k.batchingColor=O.batchingColor,k.instancing=O.instancing,k.instancingColor=O.instancingColor,k.instancingMorph=O.instancingMorph,k.skinning=O.skinning,k.morphTargets=O.morphTargets,k.morphNormals=O.morphNormals,k.morphColors=O.morphColors,k.morphTargetsCount=O.morphTargetsCount,k.numClippingPlanes=O.numClippingPlanes,k.numIntersection=O.numClipIntersection,k.vertexAlphas=O.vertexAlphas,k.vertexTangents=O.vertexTangents,k.toneMapping=O.toneMapping}function Bw(A,O,k,F,G){O.isScene!==!0&&(O=fi),Bt.resetTextureUnits();let ut=O.fog,St=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?O.environment:null,ct=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:te.workingColorSpace,_t=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Et=C.get(F.envMap||St,_t),Lt=F.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,jt=!!k.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),bt=!!k.morphAttributes.position,qt=!!k.morphAttributes.normal,ke=!!k.morphAttributes.color,xe=Js;F.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(xe=w.toneMapping);let ge=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Cn=ge!==void 0?ge.length:0,Mt=Ct.get(F),kn=T.state.lights;if(Ve===!0&&(Ii===!0||A!==$)){let Ae=A===$&&F.id===W;J.setState(F,A,Ae)}let se=!1,Ha=!1;F.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==kn.state.version||G.isBatchedMesh&&Mt.batching===!1||!G.isBatchedMesh&&Mt.batching===!0||G.isBatchedMesh&&Mt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Mt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Mt.instancing===!1||!G.isInstancedMesh&&Mt.instancing===!0||G.isSkinnedMesh&&Mt.skinning===!1||!G.isSkinnedMesh&&Mt.skinning===!0||G.isInstancedMesh&&Mt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Mt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Mt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Mt.instancingMorph===!1&&G.morphTexture!==null||Mt.envMap!==Et||F.fog===!0&&Mt.fog!==ut||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==J.numPlanes||Mt.numIntersection!==J.numIntersection)||Mt.vertexAlphas!==Lt||Mt.vertexTangents!==jt||Mt.morphTargets!==bt||Mt.morphNormals!==qt||Mt.morphColors!==ke||Mt.morphTargetsCount!==Cn||Mt.numLightProbeGrids!==ux(T.state.lightProbeGridArray)?se=!0:(Mt.outputColorSpace!==ct||Mt.toneMapping!==xe)&&(Ha=!0):(se=!0,Mt.__version=F.version);let Dn=Mt.currentProgram;(se===!0||Ha===!0)&&(Dn=Ha===!0?Pw(F,O,G,ct,xe):bu(F,O,G),U&&F.isNodeMaterial&&U.onUpdateProgram(F,Dn,Mt));let Uh=!1,Pr=!1,Ga=!1,ne=Dn.getUniforms(),fn=Mt.uniforms;if(ot.useProgram(Dn.program)&&(Uh=!0,Pr=!0,Ga=!0),F.id!==W&&(W=F.id,Pr=!0),Uh||$!==A){ot.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ne.setValue(I,"projectionMatrix",A.projectionMatrix),ne.setValue(I,"viewMatrix",A.matrixWorldInverse);let rn=ne.map.cameraPosition;rn!==void 0&&rn.setValue(I,ss.setFromMatrixPosition(A.matrixWorld)),Ne.logarithmicDepthBuffer&&ne.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ne.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Pr=!0,Ga=!0)}if(Mt.needsLights&&(kn.state.sunShadowMap.length>0&&ne.setValue(I,"sunShadowMap",kn.state.sunShadowMap,Bt),kn.state.directionalShadowMap.length>0&&ne.setValue(I,"directionalShadowMap",kn.state.directionalShadowMap,Bt),kn.state.spotShadowMap.length>0&&ne.setValue(I,"spotShadowMap",kn.state.spotShadowMap,Bt),kn.state.pointShadowMap.length>0&&ne.setValue(I,"pointShadowMap",kn.state.pointShadowMap,Bt)),G.isSkinnedMesh){ne.setOptional(I,G,"bindMatrix"),ne.setOptional(I,G,"bindMatrixInverse");let Ae=G.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ne.setValue(I,"boneTexture",Ae.boneTexture,Bt))}G.isBatchedMesh&&(ne.setOptional(I,G,"batchingTexture"),ne.setValue(I,"batchingTexture",G._matricesTexture,Bt),ne.setOptional(I,G,"batchingIdTexture"),ne.setValue(I,"batchingIdTexture",G._indirectTexture,Bt),ne.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&ne.setValue(I,"batchingColorTexture",G._colorsTexture,Bt));let as=k.morphAttributes;if((as.position!==void 0||as.normal!==void 0||as.color!==void 0)&&D.update(G,k,Dn),(Pr||Mt.receiveShadow!==G.receiveShadow)&&(Mt.receiveShadow=G.receiveShadow,ne.setValue(I,"receiveShadow",G.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&O.environment!==null&&(fn.envMapIntensity.value=O.environmentIntensity),fn.dfgLUT!==void 0&&(fn.dfgLUT.value=eI()),Pr){if(ne.setValue(I,"toneMappingExposure",w.toneMappingExposure),Mt.needsLights&&zw(fn,Ga),ut&&F.fog===!0&&st.refreshFogUniforms(fn,ut),st.refreshMaterialUniforms(fn,F,gt,At,T.state.transmissionRenderTarget[A.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let Ae=S,rn=0;for(let Ms of T.state.lightProbeGridArray)Ms.texture!==null&&(Ae.textures[rn]=Ms.texture,Ae.min[rn]=Ms.boundingBox.min,Ae.max[rn]=Ms.boundingBox.max,Ae.resolution[rn]=Ms.resolution,Ae.intensity[rn]=Ms.intensity,rn++);for(let Ms in Ae)Ae[Ms].length=rn;fn.probesSH.value=Ae.textures,fn.probesMin.value=Ae.min,fn.probesMax.value=Ae.max,fn.probesResolution.value=Ae.resolution,fn.probesIntensity.value=Ae.intensity}uu.upload(I,cx(Mt),fn,Bt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(uu.upload(I,cx(Mt),fn,Bt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ne.setValue(I,"center",G.center),ne.setValue(I,"modelViewMatrix",G.modelViewMatrix),ne.setValue(I,"normalMatrix",G.normalMatrix),ne.setValue(I,"modelMatrix",G.matrixWorld),F.uniformsGroups!==void 0){let Ae=F.uniformsGroups;for(let rn=0,Ms=Ae.length;rn<Ms;rn++){let dx=Ae[rn];dt.update(dx,Dn),dt.bind(dx,Dn)}}return Dn}function zw(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Fw(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,O,k){let F=Ct.get(A);F.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Ct.get(A.texture).__webglTexture=O,Ct.get(A.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:k,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let k=Ct.get(A);k.__webglFramebuffer=O,k.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,k=0){K=A,X=O,B=k;let F=null,G=!1,ut=!1;if(A){let ct=Ct.get(A);if(ct.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(I.FRAMEBUFFER,ct.__webglFramebuffer),ft.copy(A.viewport),vt.copy(A.scissor),Vt=A.scissorTest,ot.viewport(ft),ot.scissor(vt),ot.setScissorTest(Vt),W=-1;return}else if(ct.__webglFramebuffer===void 0)Bt.setupRenderTarget(A);else if(ct.__hasExternalTextures)Bt.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Lt=A.depthTexture;if(ct.__boundDepthTexture!==Lt){if(Lt!==null&&Ct.has(Lt)&&(A.width!==Lt.image.width||A.height!==Lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(A)}}let _t=A.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ut=!0);let Et=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Et[O])?F=Et[O][k]:F=Et[O],G=!0):A.samples>0&&Bt.useMultisampledRTT(A)===!1?F=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Et)?F=Et[k]:F=Et,ft.copy(A.viewport),vt.copy(A.scissor),Vt=A.scissorTest}else ft.copy(Rt).multiplyScalar(gt).round(),vt.copy(ue).multiplyScalar(gt).round(),Vt=Re;if(k!==0&&(F=N),ot.bindFramebuffer(I.FRAMEBUFFER,F)&&ot.drawBuffers(A,F),ot.viewport(ft),ot.scissor(vt),ot.setScissorTest(Vt),G){let ct=Ct.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+O,ct.__webglTexture,k)}else if(ut){let ct=O;for(let _t=0;_t<A.textures.length;_t++){let Et=Ct.get(A.textures[_t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+_t,Et.__webglTexture,k,ct)}}else if(A!==null&&k!==0){let ct=Ct.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ct.__webglTexture,k)}W=-1};function fx(A){let O=Ct.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=Ne.textureFormatReadable(A.format),O.__typeReadable=Ne.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,k,F,G,ut,St,ct=0){if(!(A&&A.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t){let Et=ot.getBoundFramebuffer(I.READ_FRAMEBUFFER);ot.bindFramebuffer(I.READ_FRAMEBUFFER,_t);try{let Lt=A.textures[ct],jt=Lt.format,bt=Lt.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ct);let qt=fx(Lt);if(qt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-F&&k>=0&&k<=A.height-G&&I.readPixels(O,k,F,G,it.convert(jt),it.convert(bt),ut)}finally{ot.bindFramebuffer(I.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(A,O,k,F,G,ut,St,ct=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t)if(O>=0&&O<=A.width-F&&k>=0&&k<=A.height-G){let Et=ot.getBoundFramebuffer(I.READ_FRAMEBUFFER);ot.bindFramebuffer(I.READ_FRAMEBUFFER,_t);let Lt=A.textures[ct],jt=Lt.format,bt=Lt.type;A.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+ct);let qt=fx(Lt);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ke=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ke),I.bufferData(I.PIXEL_PACK_BUFFER,ut.byteLength,I.STREAM_READ),I.readPixels(O,k,F,G,it.convert(jt),it.convert(bt),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(I.READ_FRAMEBUFFER,Et);let xe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await XE(I,xe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ke),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ut),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(ke),I.deleteSync(xe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,k=0){let F=Math.pow(2,-k),G=Math.floor(A.image.width*F),ut=Math.floor(A.image.height*F),St=O!==null?O.x:0,ct=O!==null?O.y:0;Bt.setTexture2D(A,0),ot.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,St,ct,G,ut),ot.unbindTexture()},this.copyTextureToTexture=function(A,O,k=null,F=null,G=0,ut=0){let St,ct,_t,Et,Lt,jt,bt,qt,ke,xe=A.isCompressedTexture?A.mipmaps[ut]:A.image;if(k!==null)St=k.max.x-k.min.x,ct=k.max.y-k.min.y,_t=k.isBox3?k.max.z-k.min.z:1,Et=k.min.x,Lt=k.min.y,jt=k.isBox3?k.min.z:0;else{let ne=Math.pow(2,-G);St=Math.floor(A.width*ne),ct=Math.floor(A.height*ne),A.isDataArrayTexture?_t=xe.depth:A.isData3DTexture?_t=Math.floor(xe.depth*ne):_t=1,Et=0,Lt=0,jt=0}F!==null?(bt=F.x,qt=F.y,ke=F.z):(bt=0,qt=0,ke=0);let ge=it.convert(O.format),Cn=it.convert(O.type),Mt;O.isData3DTexture?(Bt.setTexture3D(O,0),Mt=I.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Bt.setTexture2DArray(O,0),Mt=I.TEXTURE_2D_ARRAY):(Bt.setTexture2D(O,0),Mt=I.TEXTURE_2D),ot.activeTexture(I.TEXTURE0),ot.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,O.flipY),ot.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),ot.pixelStorei(I.UNPACK_ALIGNMENT,O.unpackAlignment);let kn=ot.getParameter(I.UNPACK_ROW_LENGTH),se=ot.getParameter(I.UNPACK_IMAGE_HEIGHT),Ha=ot.getParameter(I.UNPACK_SKIP_PIXELS),Dn=ot.getParameter(I.UNPACK_SKIP_ROWS),Uh=ot.getParameter(I.UNPACK_SKIP_IMAGES);ot.pixelStorei(I.UNPACK_ROW_LENGTH,xe.width),ot.pixelStorei(I.UNPACK_IMAGE_HEIGHT,xe.height),ot.pixelStorei(I.UNPACK_SKIP_PIXELS,Et),ot.pixelStorei(I.UNPACK_SKIP_ROWS,Lt),ot.pixelStorei(I.UNPACK_SKIP_IMAGES,jt);let Pr=A.isDataArrayTexture||A.isData3DTexture,Ga=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let ne=Ct.get(A),fn=Ct.get(O),as=Ct.get(ne.__renderTarget),Ae=Ct.get(fn.__renderTarget);ot.bindFramebuffer(I.READ_FRAMEBUFFER,as.__webglFramebuffer),ot.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let rn=0;rn<_t;rn++)Pr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,G,jt+rn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.get(O).__webglTexture,ut,ke+rn)),I.blitFramebuffer(Et,Lt,Et+St,Lt+ct,bt,qt,bt+St,qt+ct,I.DEPTH_BUFFER_BIT,I.NEAREST);ot.bindFramebuffer(I.READ_FRAMEBUFFER,null),ot.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||Ct.has(A)){let ne=Ct.get(A),fn=Ct.get(O);ot.bindFramebuffer(I.READ_FRAMEBUFFER,P),ot.bindFramebuffer(I.DRAW_FRAMEBUFFER,H);for(let as=0;as<_t;as++)Pr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ne.__webglTexture,G,jt+as):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ne.__webglTexture,G),Ga?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fn.__webglTexture,ut,ke+as):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fn.__webglTexture,ut),G!==0?I.blitFramebuffer(Et,Lt,Et+St,Lt+ct,bt,qt,bt+St,qt+ct,I.COLOR_BUFFER_BIT,I.NEAREST):Ga?I.copyTexSubImage3D(Mt,ut,bt,qt,ke+as,Et,Lt,St,ct):I.copyTexSubImage2D(Mt,ut,bt,qt,Et,Lt,St,ct);ot.bindFramebuffer(I.READ_FRAMEBUFFER,null),ot.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ga?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(Mt,ut,bt,qt,ke,St,ct,_t,ge,Cn,xe.data):O.isCompressedArrayTexture?I.compressedTexSubImage3D(Mt,ut,bt,qt,ke,xe.width,xe.height,_t,ge,xe.data):I.texSubImage3D(Mt,ut,bt,qt,ke,St,ct,_t,ge,Cn,xe):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ut,bt,qt,St,ct,ge,Cn,xe.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ut,bt,qt,xe.width,xe.height,ge,xe.data):I.texSubImage2D(I.TEXTURE_2D,ut,bt,qt,St,ct,ge,Cn,xe);ot.pixelStorei(I.UNPACK_ROW_LENGTH,kn),ot.pixelStorei(I.UNPACK_IMAGE_HEIGHT,se),ot.pixelStorei(I.UNPACK_SKIP_PIXELS,Ha),ot.pixelStorei(I.UNPACK_SKIP_ROWS,Dn),ot.pixelStorei(I.UNPACK_SKIP_IMAGES,Uh),ut===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&I.generateMipmap(Mt),ot.unbindTexture()},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&Bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Bt.setTextureCube(A,0):A.isData3DTexture?Bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Bt.setTexture2DArray(A,0):Bt.setTexture2D(A,0),ot.unbindTexture()},this.resetState=function(){X=0,B=0,K=null,ot.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),n.unpackColorSpace=te._getUnpackColorSpace()}};function Nr(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function zA(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var ci={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Mh={duration:.5,overwrite:!1,delay:0},Ay,wn,Pe,es=1e8,me=1/es,vy=Math.PI*2,iI=vy/4,sI=0,FA=Math.sqrt,rI=Math.cos,aI=Math.sin,hn=function(t){return typeof t=="string"},Ye=function(t){return typeof t=="function"},Or=function(t){return typeof t=="number"},Dm=function(t){return typeof t>"u"},er=function(t){return typeof t=="object"},ui=function(t){return t!==!1},wy=function(){return typeof window<"u"},ym=function(t){return Ye(t)||hn(t)},HA=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Hn=Array.isArray,oI=/random\([^)]+\)/g,lI=/,\s*/g,DA=/(?:-?\.?\d|\.)+/gi,Ry=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,wo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,hy=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Cy=/[+-]=-?[.\d]+/,uI=/[^,'"\[\]\s]+/gi,cI=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,He,$s,yy,Dy,Ni={},bm={},GA,VA=function(t){return(bm=du(t,Ni))&&Gn},Nm=function(t,n){return console.warn("Invalid property",t,"set to",n,"Missing plugin? gsap.registerPlugin()")},bh=function(t,n){return!n&&console.warn(t)},kA=function(t,n){return t&&(Ni[t]=n)&&bm&&(bm[t]=n)||Ni},Th=function(){return 0},hI={suppressEvents:!0,isStart:!0,kill:!1},xm={suppressEvents:!0,kill:!1},fI={suppressEvents:!0},Ny={},wa=[],xy={},XA,oi={},fy={},NA=30,Sm=[],Ly="",Oy=function(t){var n=t[0],i,s;if(er(n)||Ye(n)||(t=[t]),!(i=(n._gsap||{}).harness)){for(s=Sm.length;s--&&!Sm[s].targetTest(n););i=Sm[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new By(t[s],i)))||t.splice(s,1);return t},Ra=function(t){return t._gsap||Oy(ns(t))[0]._gsap},Uy=function(t,n,i){return(i=t[n])&&Ye(i)?t[n]():Dm(i)&&t.getAttribute&&t.getAttribute(n)||i},Qn=function(t,n){return(t=t.split(",")).forEach(n)||t},Ze=function(t){return Math.round(t*1e5)/1e5||0},Fe=function(t){return Math.round(t*1e7)/1e7||0},Ro=function(t,n){var i=n.charAt(0),s=parseFloat(n.substr(2));return t=parseFloat(t),i==="+"?t+s:i==="-"?t-s:i==="*"?t*s:t/s},dI=function(t,n){for(var i=n.length,s=0;t.indexOf(n[s])<0&&++s<i;);return s<i},Tm=function(){var t=wa.length,n=wa.slice(0),i,s;for(xy={},wa.length=0,i=0;i<t;i++)s=n[i],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},Iy=function(t){return!!(t._initted||t._startAt||t.add)},WA=function(t,n,i,s){wa.length&&!wn&&Tm(),t.render(n,i,s||!!(wn&&n<0&&Iy(t))),wa.length&&!wn&&Tm()},qA=function(t){var n=parseFloat(t);return(n||n===0)&&(t+"").match(uI).length<2?n:hn(t)?t.trim():t},YA=function(t){return t},Li=function(t,n){for(var i in n)i in t||(t[i]=n[i]);return t},pI=function(t){return function(n,i){for(var s in i)s in n||s==="duration"&&t||s==="ease"||(n[s]=i[s])}},du=function(t,n){for(var i in n)t[i]=n[i];return t},LA=function e(t,n){for(var i in n)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=er(n[i])?e(t[i]||(t[i]={}),n[i]):n[i]);return t},Em=function(t,n){var i={},s;for(s in t)s in n||(i[s]=t[s]);return i},yh=function(t){var n=t.parent||He,i=t.keyframes?pI(Hn(t.keyframes)):Li;if(ui(t.inherit))for(;n;)i(t,n.vars.defaults),n=n.parent||n._dp;return t},mI=function(t,n){for(var i=t.length,s=i===n.length;s&&i--&&t[i]===n[i];);return i<0},ZA=function(t,n,i,s,r){i===void 0&&(i="_first"),s===void 0&&(s="_last");var a=t[s],o;if(r)for(o=n[r];a&&a[r]>o;)a=a._prev;return a?(n._next=a._next,a._next=n):(n._next=t[i],t[i]=n),n._next?n._next._prev=n:t[s]=n,n._prev=a,n.parent=n._dp=t,n},Lm=function(t,n,i,s){i===void 0&&(i="_first"),s===void 0&&(s="_last");var r=n._prev,a=n._next;r?r._next=a:t[i]===n&&(t[i]=a),a?a._prev=r:t[s]===n&&(t[s]=r),n._next=n._prev=n.parent=null},Ca=function(t,n){t.parent&&(!n||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},To=function(t,n){if(t&&(!n||n._end>t._dur||n._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},gI=function(t){for(var n=t.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return t},Sy=function(t,n,i,s){return t._startAt&&(wn?t._startAt.revert(xm):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(n,!0,s))},_I=function e(t){return!t||t._ts&&e(t.parent)},OA=function(t){return t._repeat?pu(t._tTime,t=t.duration()+t._rDelay)*t:0},pu=function(t,n){var i=Math.floor(t=Fe(t/n));return t&&i===t?i-1:i},Am=function(t,n){return(t-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},Om=function(t){return t._end=Fe(t._start+(t._tDur/Math.abs(t._ts||t._rts||me)||0))},Um=function(t,n){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=Fe(i._time-(t._ts>0?n/t._ts:((t._dirty?t.totalDuration():t._tDur)-n)/-t._ts)),Om(t),i._dirty||To(i,t)),t},JA=function(t,n){var i;if((n._time||!n._dur&&n._initted||n._start<t._time&&(n._dur||!n.add))&&(i=Am(t.rawTime(),n),(!n._dur||Rh(0,n.totalDuration(),i)-n._tTime>me)&&n.render(i,!0)),To(t,n)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-me}},tr=function(t,n,i,s){return n.parent&&Ca(n),n._start=Fe((Or(i)?i:!i&&wm(n)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:i||t!==He?ts(t,i,n):t._time)+n._delay),n._end=Fe(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),ZA(t,n,"_first","_last",t._sort?"_start":0),wm(n)||(t._recent=n),s||JA(t,n),t._ts<0&&Um(t,t._tTime),t},KA=function(t,n){return(Ni.ScrollTrigger||Nm("scrollTrigger",n))&&Ni.ScrollTrigger.create(n,t)},QA=function(t,n,i,s,r){if(Hy(t,n,r),!t._initted)return 1;if(!i&&t._pt&&!wn&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&XA!==li.frame)return wa.push(t),t._lazy=[r,s],1},vI=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},wm=function(t){var n=t.data;return n==="isFromStart"||n==="isStart"},yI=function(t,n,i,s){var r=t.ratio,a=n<0||!n&&(!t._start&&vI(t)&&!(!t._initted&&wm(t))||(t._ts<0||t._dp._ts<0)&&!wm(t))?0:1,o=t._rDelay,l=0,u,c,d;if(o&&t._repeat&&(l=Rh(0,t._tDur,n),c=pu(l,o),t._yoyo&&c&1&&(a=1-a),c!==pu(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||wn||s||t._zTime===me||!n&&t._zTime){if(!t._initted&&QA(t,n,s,i,l))return;for(d=t._zTime,t._zTime=n||(i?me:0),i||(i=n&&!d),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,u=t._pt;u;)u.r(a,u.d),u=u._next;n<0&&Sy(t,n,i,!0),t._onUpdate&&!i&&Di(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&Di(t,"onRepeat"),(n>=t._tDur||n<0)&&t.ratio===a&&(a&&Ca(t,1),!i&&!wn&&(Di(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=n)},xI=function(t,n,i){var s;if(i>n)for(s=t._first;s&&s._start<=i;){if(s.data==="isPause"&&s._start>n)return s;s=s._next}else for(s=t._last;s&&s._start>=i;){if(s.data==="isPause"&&s._start<n)return s;s=s._prev}},mu=function(t,n,i,s){var r=t._repeat,a=Fe(n)||0,o=t._tTime/t._tDur;return o&&!s&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:Fe(a*(r+1)+t._rDelay*r):a,o>0&&!s&&Um(t,t._tTime=t._tDur*o),t.parent&&Om(t),i||To(t.parent,t),t},UA=function(t){return t instanceof Fn?To(t):mu(t,t._dur)},SI={_start:0,endTime:Th,totalDuration:Th},ts=function e(t,n,i){var s=t.labels,r=t._recent||SI,a=t.duration()>=es?r.endTime(!1):t._dur,o,l,u;return hn(n)&&(isNaN(n)||n in s)?(l=n.charAt(0),u=n.substr(-1)==="%",o=n.indexOf("="),l==="<"||l===">"?(o>=0&&(n=n.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(n.substr(1))||0)*(u?(o<0?r:i).totalDuration()/100:1)):o<0?(n in s||(s[n]=a),s[n]):(l=parseFloat(n.charAt(o-1)+n.substr(o+1)),u&&i&&(l=l/100*(Hn(i)?i[0]:i).totalDuration()),o>1?e(t,n.substr(0,o-1),i)+l:a+l)):n==null?a:+n},xh=function(t,n,i){var s=Or(n[1]),r=(s?2:1)+(t<2?0:1),a=n[r],o,l;if(s&&(a.duration=n[1]),a.parent=i,t){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=ui(l.vars.inherit)&&l.parent;a.immediateRender=ui(o.immediateRender),t<2?a.runBackwards=1:a.startAt=n[r-1]}return new Ke(n[0],a,n[r+1])},Da=function(t,n){return t||t===0?n(t):n},Rh=function(t,n,i){return i<t?t:i>n?n:i},Rn=function(t,n){return!hn(t)||!(n=cI.exec(t))?"":n[1]},MI=function(t,n,i){return Da(i,function(s){return Rh(t,n,s)})},My=[].slice,jA=function(t,n){return t&&er(t)&&"length"in t&&(!n&&!t.length||t.length-1 in t&&er(t[0]))&&!t.nodeType&&t!==$s},bI=function(t,n,i){return i===void 0&&(i=[]),t.forEach(function(s){var r;return hn(s)&&!n||jA(s,1)?(r=i).push.apply(r,ns(s)):i.push(s)})||i},ns=function(t,n,i){return Pe&&!n&&Pe.selector?Pe.selector(t):hn(t)&&!i&&(yy||!gu())?My.call((n||Dy).querySelectorAll(t),0):Hn(t)?bI(t,i):jA(t)?My.call(t,0):t?[t]:[]},by=function(t){return t=ns(t)[0]||bh("Invalid scope")||{},function(n){var i=t.current||t.nativeElement||t;return ns(n,i.querySelectorAll?i:i===t?bh("Invalid scope")||Dy.createElement("div"):t)}},$A=function(t){return t.sort(function(){return .5-Math.random()})},tw=function(t){if(Ye(t))return t;var n=er(t)?t:{each:t},i=Eo(n.ease),s=n.from||0,r=parseFloat(n.base)||0,a={},o=s>0&&s<1,l=isNaN(s)||o,u=n.axis,c=s,d=s;return hn(s)?c=d={center:.5,edges:.5,end:1}[s]||0:!o&&l&&(c=s[0],d=s[1]),function(h,p,v){var y=(v||n).length,g=a[y],f,m,x,S,M,T,_,b,R;if(!g){if(R=n.grid==="auto"?0:(n.grid||[1,es])[1],!R){for(_=-es;_<(_=v[R++].getBoundingClientRect().left)&&R<y;);R<y&&R--}for(g=a[y]=[],f=l?Math.min(R,y)*c-.5:s%R,m=R===es?0:l?y*d/R-.5:s/R|0,_=0,b=es,T=0;T<y;T++)x=T%R-f,S=m-(T/R|0),g[T]=M=u?Math.abs(u==="y"?S:x):FA(x*x+S*S),M>_&&(_=M),M<b&&(b=M);s==="random"&&$A(g),g.max=_-b,g.min=b,g.v=y=(parseFloat(n.amount)||parseFloat(n.each)*(R>y?y-1:u?u==="y"?y/R:R:Math.max(R,y/R))||0)*(s==="edges"?-1:1),g.b=y<0?r-y:r,g.u=Rn(n.amount||n.each)||0,i=i&&y<0?PI(i):i}return y=(g[h]-g.min)/g.max||0,Fe(g.b+(i?i(y):y)*g.v)+g.u}},Ty=function(t){var n=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var s=Fe(Math.round(parseFloat(i)/t)*t*n);return(s-s%1)/n+(Or(i)?0:Rn(i))}},ew=function(t,n){var i=Hn(t),s,r;return!i&&er(t)&&(s=i=t.radius||es,t.values?(t=ns(t.values),(r=!Or(t[0]))&&(s*=s)):t=Ty(t.increment)),Da(n,i?Ye(t)?function(a){return r=t(a),Math.abs(r-a)<=s?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),u=es,c=0,d=t.length,h,p;d--;)r?(h=t[d].x-o,p=t[d].y-l,h=h*h+p*p):h=Math.abs(t[d]-o),h<u&&(u=h,c=d);return c=!s||u<=s?t[c]:a,r||c===a||Or(a)?c:c+Rn(a)}:Ty(t))},nw=function(t,n,i,s){return Da(Hn(t)?!n:i===!0?!!(i=0):!s,function(){return Hn(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(s=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(n-t+i*.99))/i)*i*s)/s})},TI=function(){for(var t=arguments.length,n=new Array(t),i=0;i<t;i++)n[i]=arguments[i];return function(s){return n.reduce(function(r,a){return a(r)},s)}},EI=function(t,n){return function(i){return t(parseFloat(i))+(n||Rn(i))}},AI=function(t,n,i){return sw(t,n,0,1,i)},iw=function(t,n,i){return Da(i,function(s){return t[~~n(s)]})},wI=function e(t,n,i){var s=n-t;return Hn(t)?iw(t,e(0,t.length),n):Da(i,function(r){return(s+(r-t)%s)%s+t})},RI=function e(t,n,i){var s=n-t,r=s*2;return Hn(t)?iw(t,e(0,t.length-1),n):Da(i,function(a){return a=(r+(a-t)%r)%r||0,t+(a>s?r-a:a)})},_u=function(t){return t.replace(oI,function(n){var i=n.indexOf("[")+1,s=n.substring(i||7,i?n.indexOf("]"):n.length-1).split(lI);return nw(i?s:+s[0],i?0:+s[1],+s[2]||1e-5)})},sw=function(t,n,i,s,r){var a=n-t,o=s-i;return Da(r,function(l){return i+((l-t)/a*o||0)})},CI=function e(t,n,i,s){var r=isNaN(t+n)?0:function(p){return(1-p)*t+p*n};if(!r){var a=hn(t),o={},l,u,c,d,h;if(i===!0&&(s=1)&&(i=null),a)t={p:t},n={p:n};else if(Hn(t)&&!Hn(n)){for(c=[],d=t.length,h=d-2,u=1;u<d;u++)c.push(e(t[u-1],t[u]));d--,r=function(v){v*=d;var y=Math.min(h,~~v);return c[y](v-y)},i=n}else s||(t=du(Hn(t)?[]:{},t));if(!c){for(l in n)zy.call(o,t,l,"get",n[l]);r=function(v){return ky(v,o)||(a?t.p:t)}}}return Da(i,r)},IA=function(t,n,i){var s=t.labels,r=es,a,o,l;for(a in s)o=s[a]-n,o<0==!!i&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Di=function(t,n,i){var s=t.vars,r=s[n],a=Pe,o=t._ctx,l,u,c;if(r)return l=s[n+"Params"],u=s.callbackScope||t,i&&wa.length&&Tm(),o&&(Pe=o),c=l?r.apply(u,l):r.call(u),Pe=a,c},_h=function(t){return Ca(t),t.scrollTrigger&&t.scrollTrigger.kill(!!wn),t.progress()<1&&Di(t,"onInterrupt"),t},fu,rw=[],aw=function(t){if(t)if(t=!t.name&&t.default||t,wy()||t.headless){var n=t.name,i=Ye(t),s=n&&!i&&t.init?function(){this._props=[]}:t,r={init:Th,render:ky,add:zy,kill:qI,modifier:WI,rawVars:0},a={targetTest:0,get:0,getSetter:Im,aliases:{},register:0};if(gu(),t!==s){if(oi[n])return;Li(s,Li(Em(t,r),a)),du(s.prototype,du(r,Em(t,a))),oi[s.prop=n]=s,t.targetTest&&(Sm.push(s),Ny[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}kA(n,s),t.register&&t.register(Gn,s,jn)}else rw.push(t)},ye=255,vh={aqua:[0,ye,ye],lime:[0,ye,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ye],navy:[0,0,128],white:[ye,ye,ye],olive:[128,128,0],yellow:[ye,ye,0],orange:[ye,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ye,0,0],pink:[ye,192,203],cyan:[0,ye,ye],transparent:[ye,ye,ye,0]},dy=function(t,n,i){return t+=t<0?1:t>1?-1:0,(t*6<1?n+(i-n)*t*6:t<.5?i:t*3<2?n+(i-n)*(2/3-t)*6:n)*ye+.5|0},ow=function(t,n,i){var s=t?Or(t)?[t>>16,t>>8&ye,t&ye]:0:vh.black,r,a,o,l,u,c,d,h,p,v;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),vh[t])s=vh[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&ye,s&ye,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&ye,t&ye]}else if(t.substr(0,3)==="hsl"){if(s=v=t.match(DA),!n)l=+s[0]%360/360,u=+s[1]/100,c=+s[2]/100,a=c<=.5?c*(u+1):c+u-c*u,r=c*2-a,s.length>3&&(s[3]*=1),s[0]=dy(l+1/3,r,a),s[1]=dy(l,r,a),s[2]=dy(l-1/3,r,a);else if(~t.indexOf("="))return s=t.match(Ry),i&&s.length<4&&(s[3]=1),s}else s=t.match(DA)||vh.transparent;s=s.map(Number)}return n&&!v&&(r=s[0]/ye,a=s[1]/ye,o=s[2]/ye,d=Math.max(r,a,o),h=Math.min(r,a,o),c=(d+h)/2,d===h?l=u=0:(p=d-h,u=c>.5?p/(2-d-h):p/(d+h),l=d===r?(a-o)/p+(a<o?6:0):d===a?(o-r)/p+2:(r-a)/p+4,l*=60),s[0]=~~(l+.5),s[1]=~~(u*100+.5),s[2]=~~(c*100+.5)),i&&s.length<4&&(s[3]=1),s},lw=function(t){var n=[],i=[],s=-1;return t.split(Lr).forEach(function(r){var a=r.match(wo)||[];n.push.apply(n,a),i.push(s+=a.length+1)}),n.c=i,n},PA=function(t,n,i){var s="",r=(t+s).match(Lr),a=n?"hsla(":"rgba(",o=0,l,u,c,d;if(!r)return t;if(r=r.map(function(h){return(h=ow(h,n,1))&&a+(n?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),i&&(c=lw(t),l=i.c,l.join(s)!==c.c.join(s)))for(u=t.replace(Lr,"1").split(wo),d=u.length-1;o<d;o++)s+=u[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(c.length?c:r.length?r:i).shift());if(!u)for(u=t.split(Lr),d=u.length-1;o<d;o++)s+=u[o]+r[o];return s+u[d]},Lr=(function(){var e="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in vh)e+="|"+t+"\\b";return new RegExp(e+")","gi")})(),DI=/hsl[a]?\(/,Py=function(t){var n=t.join(" "),i;if(Lr.lastIndex=0,Lr.test(n))return i=DI.test(n),t[1]=PA(t[1],i),t[0]=PA(t[0],i,lw(t[1])),!0},Eh,li=(function(){var e=Date.now,t=500,n=33,i=e(),s=i,r=1e3/240,a=r,o=[],l,u,c,d,h,p,v=function y(g){var f=e()-s,m=g===!0,x,S,M,T;if((f>t||f<0)&&(i+=f-n),s+=f,M=s-i,x=M-a,(x>0||m)&&(T=++d.frame,h=M-d.time*1e3,d.time=M=M/1e3,a+=x+(x>=r?0:r-x),S=1),m||(l=u(y)),S)for(p=0;p<o.length;p++)o[p](M,h,T,g)};return d={time:0,frame:0,tick:function(){v(!0)},deltaRatio:function(g){return h/(1e3/(g||60))},wake:function(){GA&&(!yy&&wy()&&($s=yy=window,Dy=$s.document||{},Ni.gsap=Gn,($s.gsapVersions||($s.gsapVersions=[])).push(Gn.version),VA(bm||$s.GreenSockGlobals||!$s.gsap&&$s||{}),rw.forEach(aw)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),u=c||function(g){return setTimeout(g,a-d.time*1e3+1|0)},Eh=1,v(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(l),Eh=0,u=Th},lagSmoothing:function(g,f){t=g||1/0,n=Math.min(f||33,t)},fps:function(g){r=1e3/(g||240),a=d.time*1e3+r},add:function(g,f,m){var x=f?function(S,M,T,_){g(S,M,T,_),d.remove(x)}:g;return d.remove(g),o[m?"unshift":"push"](x),gu(),x},remove:function(g,f){~(f=o.indexOf(g))&&o.splice(f,1)&&p>=f&&p--},_listeners:o},d})(),gu=function(){return!Eh&&li.wake()},ee={},NI=/^[\d.\-M][\d.\-,\s]/,LI=/["']/g,OI=function(t){for(var n={},i=t.substr(1,t.length-3).split(":"),s=i[0],r=1,a=i.length,o,l,u;r<a;r++)l=i[r],o=r!==a-1?l.lastIndexOf(","):l.length,u=l.substr(0,o),n[s]=isNaN(u)?u.replace(LI,"").trim():+u,s=l.substr(o+1).trim();return n},UI=function(t){var n=t.indexOf("(")+1,i=t.indexOf(")"),s=t.indexOf("(",n);return t.substring(n,~s&&s<i?t.indexOf(")",i+1):i)},II=function(t){var n=(t+"").split("("),i=ee[n[0]];return i&&n.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[OI(n[1])]:UI(t).split(",").map(qA)):ee._CE&&NI.test(t)?ee._CE("",t):i},PI=function(t){return function(n){return 1-t(1-n)}},Eo=function(t,n){return t&&(Ye(t)?t:ee[t]||II(t))||n},Co=function(t,n,i,s){i===void 0&&(i=function(l){return 1-n(1-l)}),s===void 0&&(s=function(l){return l<.5?n(l*2)/2:1-n((1-l)*2)/2});var r={easeIn:n,easeOut:i,easeInOut:s},a;return Qn(t,function(o){ee[o]=Ni[o]=r,ee[a=o.toLowerCase()]=i;for(var l in r)ee[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ee[o+"."+l]=r[l]}),r},uw=function(t){return function(n){return n<.5?(1-t(1-n*2))/2:.5+t((n-.5)*2)/2}},py=function e(t,n,i){var s=n>=1?n:1,r=(i||(t?.3:.45))/(n<1?n:1),a=r/vy*(Math.asin(1/s)||0),o=function(c){return c===1?1:s*Math.pow(2,-10*c)*aI((c-a)*r)+1},l=t==="out"?o:t==="in"?function(u){return 1-o(1-u)}:uw(o);return r=vy/r,l.config=function(u,c){return e(t,u,c)},l},my=function e(t,n){n===void 0&&(n=1.70158);var i=function(a){return a?--a*a*((n+1)*a+n)+1:0},s=t==="out"?i:t==="in"?function(r){return 1-i(1-r)}:uw(i);return s.config=function(r){return e(t,r)},s};Qn("Linear,Quad,Cubic,Quart,Quint,Strong",function(e,t){var n=t<5?t+1:t;Co(e+",Power"+(n-1),t?function(i){return Math.pow(i,n)}:function(i){return i},function(i){return 1-Math.pow(1-i,n)},function(i){return i<.5?Math.pow(i*2,n)/2:1-Math.pow((1-i)*2,n)/2})});ee.Linear.easeNone=ee.none=ee.Linear.easeIn;Co("Elastic",py("in"),py("out"),py());(function(e,t){var n=1/t,i=2*n,s=2.5*n,r=function(o){return o<n?e*o*o:o<i?e*Math.pow(o-1.5/t,2)+.75:o<s?e*(o-=2.25/t)*o+.9375:e*Math.pow(o-2.625/t,2)+.984375};Co("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);Co("Expo",function(e){return Math.pow(2,10*(e-1))*e+e*e*e*e*e*e*(1-e)});Co("Circ",function(e){return-(FA(1-e*e)-1)});Co("Sine",function(e){return e===1?1:-rI(e*iI)+1});Co("Back",my("in"),my("out"),my());ee.SteppedEase=ee.steps=Ni.SteppedEase={config:function(t,n){t===void 0&&(t=1);var i=1/t,s=t+(n?0:1),r=n?1:0,a=1-me;return function(o){return((s*Rh(0,a,o)|0)+r)*i}}};Mh.ease=ee["quad.out"];Qn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(e){return Ly+=e+","+e+"Params,"});var By=function(t,n){this.id=sI++,t._gsap=this,this.target=t,this.harness=n,this.get=n?n.get:Uy,this.set=n?n.getSetter:Im},Ah=(function(){function e(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,mu(this,+n.duration,1,1),this.data=n.data,Pe&&(this._ctx=Pe,Pe.data.push(this)),Eh||li.wake()}var t=e.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,mu(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,s){if(gu(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Um(this,i),!r._dp||r.parent||JA(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&tr(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===me||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),WA(this,i,s)),this},t.time=function(i,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+OA(this))%(this._dur+this._rDelay)||(i?this._dur:0),s):this._time},t.totalProgress=function(i,s){return arguments.length?this.totalTime(this.totalDuration()*i,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+OA(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,s){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,s):this._repeat?pu(this._tTime,r)+1:1},t.timeScale=function(i,s){if(!arguments.length)return this._rts===-me?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?Am(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-me?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Rh(-Math.abs(this._delay),o,r),s!==!1),Om(this),gI(this)},t.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{gu(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==me,a;if(r)for(this._tTime-=me,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=s+me){r=!1;break}a=a._next}this.totalTime(s,r)}return this},t.startTime=function(i){if(arguments.length){this._start=Fe(i);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&tr(s,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(ui(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var s=this.parent||this._dp;return s?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Am(s.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=fI);var s=wn;return wn=i,Iy(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),wn=s,this},t.globalTime=function(i){for(var s=this,r=arguments.length?i:s.rawTime();s;)r=s._start+r/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,UA(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var s=this._time;return this._rDelay=i,UA(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,s){return this.totalTime(ts(this,i),ui(s))},t.restart=function(i,s){return this.play().totalTime(i?-this._delay:0,ui(s)),this._dur||(this._zTime=-me),this},t.play=function(i,s){return i!=null&&this.seek(i,s),this.reversed(!1).paused(!1)},t.reverse=function(i,s){return i!=null&&this.seek(i||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(i,s){return i!=null&&this.seek(i,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-me:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-me,this},t.isActive=function(){var i=this.parent||this._dp,s=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=s&&r<this.endTime(!0)-me)},t.eventCallback=function(i,s,r){var a=this.vars;return arguments.length>1?(s?(a[i]=s,r&&(a[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=s)):delete a[i],this):a[i]},t.then=function(i){var s=this,r=s._prom;return new Promise(function(a){var o=Ye(i)?i:YA,l=function(){var c=s.then;s.then=null,r&&r(),Ye(o)&&(o=o(s))&&(o.then||o===s)&&(s.then=c),a(o),s.then=c};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?l():s._prom=l})},t.kill=function(){_h(this)},e})();Li(Ah.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-me,_prom:0,_ps:!1,_rts:1});var Fn=(function(e){zA(t,e);function t(i,s){var r;return i===void 0&&(i={}),r=e.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=ui(i.sortChildren),He&&tr(i.parent||He,Nr(r),s),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&KA(Nr(r),i.scrollTrigger),r}var n=t.prototype;return n.to=function(s,r,a){return xh(0,arguments,this),this},n.from=function(s,r,a){return xh(1,arguments,this),this},n.fromTo=function(s,r,a,o){return xh(2,arguments,this),this},n.set=function(s,r,a){return r.duration=0,r.parent=this,yh(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ke(s,r,ts(this,a),1),this},n.call=function(s,r,a){return tr(this,Ke.delayedCall(0,s,r),a)},n.staggerTo=function(s,r,a,o,l,u,c){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=u,a.onCompleteParams=c,a.parent=this,new Ke(s,a,ts(this,l)),this},n.staggerFrom=function(s,r,a,o,l,u,c){return a.runBackwards=1,yh(a).immediateRender=ui(a.immediateRender),this.staggerTo(s,r,a,o,l,u,c)},n.staggerFromTo=function(s,r,a,o,l,u,c,d){return o.startAt=a,yh(o).immediateRender=ui(o.immediateRender),this.staggerTo(s,r,o,l,u,c,d)},n.render=function(s,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,u=this._dur,c=s<=0?0:Fe(s),d=this._zTime<0!=s<0&&(this._initted||!u),h,p,v,y,g,f,m,x,S,M,T,_;if(this!==He&&c>l&&s>=0&&(c=l),c!==this._tTime||a||d){if(o!==this._time&&u&&(c+=this._time-o,s+=this._time-o),h=c,S=this._start,x=this._ts,f=!x,d&&(u||(o=this._zTime),(s||!r)&&(this._zTime=s)),this._repeat){if(T=this._yoyo,g=u+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(g*100+s,r,a);if(h=Fe(c%g),c===l?(y=this._repeat,h=u):(M=Fe(c/g),y=~~M,y&&y===M&&(h=u,y--),h>u&&(h=u)),M=pu(this._tTime,g),!o&&this._tTime&&M!==y&&this._tTime-M*g-this._dur<=0&&(M=y),T&&y&1&&(h=u-h,_=1),y!==M&&!this._lock){var b=T&&M&1,R=b===(T&&y&1);if(y<M&&(b=!b),o=b?0:c%u?u:c,this._lock=1,this.render(o||(_?0:Fe(y*g)),r,!u)._lock=0,this._tTime=c,!r&&this.parent&&Di(this,"onRepeat"),this.vars.repeatRefresh&&!_&&(this.invalidate()._lock=1,M=y),o&&o!==this._time||f!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(u=this._dur,l=this._tDur,R&&(this._lock=2,o=b?u:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!_&&this.invalidate()),this._lock=0,!this._ts&&!f)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=xI(this,Fe(o),Fe(h)),m&&(c-=h-(h=m._start))),this._tTime=c,this._time=h,this._act=!!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,o=0),!o&&c&&u&&!r&&!M&&(Di(this,"onStart"),this._tTime!==c))return this;if(h>=o&&s>=0)for(p=this._first;p;){if(v=p._next,(p._act||h>=p._start)&&p._ts&&m!==p){if(p.parent!==this)return this.render(s,r,a);if(p.render(p._ts>0?(h-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(h-p._start)*p._ts,r,a),h!==this._time||!this._ts&&!f){m=0,v&&(c+=this._zTime=-me);break}}p=v}else{p=this._last;for(var w=s<0?s:h;p;){if(v=p._prev,(p._act||w<=p._end)&&p._ts&&m!==p){if(p.parent!==this)return this.render(s,r,a);if(p.render(p._ts>0?(w-p._start)*p._ts:(p._dirty?p.totalDuration():p._tDur)+(w-p._start)*p._ts,r,a||wn&&Iy(p)),h!==this._time||!this._ts&&!f){m=0,v&&(c+=this._zTime=w?-me:me);break}}p=v}}if(m&&!r&&(this.pause(),m.render(h>=o?0:-me)._zTime=h>=o?1:-1,this._ts))return this._start=S,Om(this),this.render(s,r,a);this._onUpdate&&!r&&Di(this,"onUpdate",!0),(c===l&&this._tTime>=this.totalDuration()||!c&&o)&&(S===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((s||!u)&&(c===l&&this._ts>0||!c&&this._ts<0)&&Ca(this,1),!r&&!(s<0&&!o)&&(c||o||!l)&&(Di(this,c===l&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<l&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(s,r){var a=this;if(Or(r)||(r=ts(this,r,s)),!(s instanceof Ah)){if(Hn(s))return s.forEach(function(o){return a.add(o,r)}),this;if(hn(s))return this.addLabel(s,r);if(Ye(s))s=Ke.delayedCall(0,s);else return this}return this!==s?tr(this,s,r):this},n.getChildren=function(s,r,a,o){s===void 0&&(s=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-es);for(var l=[],u=this._first;u;)u._start>=o&&(u instanceof Ke?r&&l.push(u):(a&&l.push(u),s&&l.push.apply(l,u.getChildren(!0,r,a)))),u=u._next;return l},n.getById=function(s){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===s)return r[a]},n.remove=function(s){return hn(s)?this.removeLabel(s):Ye(s)?this.killTweensOf(s):(s.parent===this&&Lm(this,s),s===this._recent&&(this._recent=this._last),To(this))},n.totalTime=function(s,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Fe(li.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),e.prototype.totalTime.call(this,s,r),this._forcing=0,this):this._tTime},n.addLabel=function(s,r){return this.labels[s]=ts(this,r),this},n.removeLabel=function(s){return delete this.labels[s],this},n.addPause=function(s,r,a){var o=Ke.delayedCall(0,r||Th,a);return o.data="isPause",this._hasPause=1,tr(this,o,ts(this,s))},n.removePause=function(s){var r=this._first;for(s=ts(this,s);r;)r._start===s&&r.data==="isPause"&&Ca(r),r=r._next},n.killTweensOf=function(s,r,a){for(var o=this.getTweensOf(s,a),l=o.length;l--;)Aa!==o[l]&&o[l].kill(s,r);return this},n.getTweensOf=function(s,r){for(var a=[],o=ns(s),l=this._first,u=Or(r),c;l;)l instanceof Ke?dI(l._targets,o)&&(u?(!Aa||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(c=l.getTweensOf(o,r)).length&&a.push.apply(a,c),l=l._next;return a},n.tweenTo=function(s,r){r=r||{};var a=this,o=ts(a,s),l=r,u=l.startAt,c=l.onStart,d=l.onStartParams,h=l.immediateRender,p,v=Ke.to(a,Li({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(u&&"time"in u?u.time:a._time))/a.timeScale())||me,onStart:function(){if(a.pause(),!p){var g=r.duration||Math.abs((o-(u&&"time"in u?u.time:a._time))/a.timeScale());v._dur!==g&&mu(v,g,0,1).render(v._time,!0,!0),p=1}c&&c.apply(v,d||[])}},r));return h?v.render(0):v},n.tweenFromTo=function(s,r,a){return this.tweenTo(r,Li({startAt:{time:ts(this,s)}},a))},n.recent=function(){return this._recent},n.nextLabel=function(s){return s===void 0&&(s=this._time),IA(this,ts(this,s))},n.previousLabel=function(s){return s===void 0&&(s=this._time),IA(this,ts(this,s),1)},n.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+me)},n.shiftChildren=function(s,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,u;for(s=Fe(s);o;)o._start>=a&&(o._start+=s,o._end+=s),o=o._next;if(r)for(u in l)l[u]>=a&&(l[u]+=s);return To(this)},n.invalidate=function(s){var r=this._first;for(this._lock=0;r;)r.invalidate(s),r=r._next;return e.prototype.invalidate.call(this,s)},n.clear=function(s){s===void 0&&(s=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),To(this)},n.totalDuration=function(s){var r=0,a=this,o=a._last,l=es,u,c,d;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-s:s));if(a._dirty){for(d=a.parent;o;)u=o._prev,o._dirty&&o.totalDuration(),c=o._start,c>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,tr(a,o,c-o._delay,1)._lock=0):l=c,c<0&&o._ts&&(r-=c,(!d&&!a._dp||d&&d.smoothChildTiming)&&(a._start+=Fe(c/a._ts),a._time-=c,a._tTime-=c),a.shiftChildren(-c,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=u;mu(a,a===He&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(s){if(He._ts&&(WA(He,Am(s,He)),XA=li.frame),li.frame>=NA){NA+=ci.autoSleep||120;var r=He._first;if((!r||!r._ts)&&ci.autoSleep&&li._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||li.sleep()}}},t})(Ah);Li(Fn.prototype,{_lock:0,_hasPause:0,_forcing:0});var BI=function(t,n,i,s,r,a,o){var l=new jn(this._pt,t,n,0,1,Vy,null,r),u=0,c=0,d,h,p,v,y,g,f,m;for(l.b=i,l.e=s,i+="",s+="",(f=~s.indexOf("random("))&&(s=_u(s)),a&&(m=[i,s],a(m,t,n),i=m[0],s=m[1]),h=i.match(hy)||[];d=hy.exec(s);)v=d[0],y=s.substring(u,d.index),p?p=(p+1)%5:y.substr(-5)==="rgba("&&(p=1),v!==h[c++]&&(g=parseFloat(h[c-1])||0,l._pt={_next:l._pt,p:y||c===1?y:",",s:g,c:v.charAt(1)==="="?Ro(g,v)-g:parseFloat(v)-g,m:p&&p<4?Math.round:0},u=hy.lastIndex);return l.c=u<s.length?s.substring(u,s.length):"",l.fp=o,(Cy.test(s)||f)&&(l.e=0),this._pt=l,l},zy=function(t,n,i,s,r,a,o,l,u,c){Ye(s)&&(s=s(r||0,t,a));var d=t[n],h=i!=="get"?i:Ye(d)?u?t[n.indexOf("set")||!Ye(t["get"+n.substr(3)])?n:"get"+n.substr(3)](u):t[n]():d,p=Ye(d)?u?VI:hw:Gy,v;if(hn(s)&&(~s.indexOf("random(")&&(s=_u(s)),s.charAt(1)==="="&&(v=Ro(h,s)+(Rn(h)||0),(v||v===0)&&(s=v))),!c||h!==s||Ey)return!isNaN(h*s)&&s!==""?(v=new jn(this._pt,t,n,+h||0,s-(h||0),typeof d=="boolean"?XI:fw,0,p),u&&(v.fp=u),o&&v.modifier(o,this,t),this._pt=v):(!d&&!(n in t)&&Nm(n,s),BI.call(this,t,n,h,s,p,l||ci.stringFilter,u))},zI=function(t,n,i,s,r){if(Ye(t)&&(t=Sh(t,r,n,i,s)),!er(t)||t.style&&t.nodeType||Hn(t)||HA(t))return hn(t)?Sh(t,r,n,i,s):t;var a={},o;for(o in t)a[o]=Sh(t[o],r,n,i,s);return a},Fy=function(t,n,i,s,r,a){var o,l,u,c;if(oi[t]&&(o=new oi[t]).init(r,o.rawVars?n[t]:zI(n[t],s,r,a,i),i,s,a)!==!1&&(i._pt=l=new jn(i._pt,r,t,0,1,o.render,o,0,o.priority),i!==fu))for(u=i._ptLookup[i._targets.indexOf(r)],c=o._props.length;c--;)u[o._props[c]]=l;return o},Aa,Ey,Hy=function e(t,n,i){var s=t.vars,r=s.ease,a=s.startAt,o=s.immediateRender,l=s.lazy,u=s.onUpdate,c=s.runBackwards,d=s.yoyoEase,h=s.keyframes,p=s.autoRevert,v=t._dur,y=t._startAt,g=t._targets,f=t.parent,m=f&&f.data==="nested"?f.vars.targets:g,x=t._overwrite==="auto"&&!Ay,S=t.timeline,M=s.easeReverse||d,T,_,b,R,w,L,U,N,P,H,X,B,K;if(S&&(!h||!r)&&(r="none"),t._ease=Eo(r,Mh.ease),t._rEase=M&&(Eo(M)||t._ease),t._from=!S&&!!s.runBackwards,t._from&&(t.ratio=1),!S||h&&!s.stagger){if(N=g[0]?Ra(g[0]).harness:0,B=N&&s[N.prop],T=Em(s,Ny),y&&(y._zTime<0&&y.progress(1),n<0&&c&&o&&!p?y.render(-1,!0):y.revert(c&&v?xm:hI),y._lazy=0),a){if(Ca(t._startAt=Ke.set(g,Li({data:"isStart",overwrite:!1,parent:f,immediateRender:!0,lazy:!y&&ui(l),startAt:null,delay:0,onUpdate:u&&function(){return Di(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(wn||!o&&!p)&&t._startAt.revert(xm),o&&v&&n<=0&&i<=0){n&&(t._zTime=n);return}}else if(c&&v&&!y){if(n&&(o=!1),b=Li({overwrite:!1,data:"isFromStart",lazy:o&&!y&&ui(l),immediateRender:o,stagger:0,parent:f},T),B&&(b[N.prop]=B),Ca(t._startAt=Ke.set(g,b)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(wn?t._startAt.revert(xm):t._startAt.render(-1,!0)),t._zTime=n,!o)e(t._startAt,me,me);else if(!n)return}for(t._pt=t._ptCache=0,l=v&&ui(l)||l&&!v,_=0;_<g.length;_++){if(w=g[_],U=w._gsap||Oy(g)[_]._gsap,t._ptLookup[_]=H={},xy[U.id]&&wa.length&&Tm(),X=m===g?_:m.indexOf(w),N&&(P=new N).init(w,B||T,t,X,m)!==!1&&(t._pt=R=new jn(t._pt,w,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(W){H[W]=R}),P.priority&&(L=1)),!N||B)for(b in T)oi[b]&&(P=Fy(b,T,t,X,w,m))?P.priority&&(L=1):H[b]=R=zy.call(t,w,b,"get",T[b],X,m,0,s.stringFilter);t._op&&t._op[_]&&t.kill(w,t._op[_]),x&&t._pt&&(Aa=t,He.killTweensOf(w,H,t.globalTime(n)),K=!t.parent,Aa=0),t._pt&&l&&(xy[U.id]=1)}L&&Xy(t),t._onInit&&t._onInit(t)}t._onUpdate=u,t._initted=(!t._op||t._pt)&&!K,h&&n<=0&&S.render(es,!0,!0)},FI=function(t,n,i,s,r,a,o,l){var u=(t._pt&&t._ptCache||(t._ptCache={}))[n],c,d,h,p;if(!u)for(u=t._ptCache[n]=[],h=t._ptLookup,p=t._targets.length;p--;){if(c=h[p][n],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==n&&c.fp!==n;)c=c._next;if(!c)return Ey=1,t.vars[n]="+=0",Hy(t,o),Ey=0,l?bh(n+" not eligible for reset. Try splitting into individual properties"):1;u.push(c)}for(p=u.length;p--;)d=u[p],c=d._pt||d,c.s=(s||s===0)&&!r?s:c.s+(s||0)+a*c.c,c.c=i-c.s,d.e&&(d.e=Ze(i)+Rn(d.e)),d.b&&(d.b=c.s+Rn(d.b))},HI=function(t,n){var i=t[0]?Ra(t[0]).harness:0,s=i&&i.aliases,r,a,o,l;if(!s)return n;r=du({},n);for(a in s)if(a in r)for(l=s[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},GI=function(t,n,i,s){var r=n.ease||s||"power1.inOut",a,o;if(Hn(n))o=i[t]||(i[t]=[]),n.forEach(function(l,u){return o.push({t:u/(n.length-1)*100,v:l,e:r})});else for(a in n)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:n[a],e:r})},Sh=function(t,n,i,s,r){return Ye(t)?t.call(n,i,s,r):hn(t)&&~t.indexOf("random(")?_u(t):t},Rm=Ly+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",cw={};Qn(Rm+",id,stagger,delay,duration,paused,scrollTrigger",function(e){return cw[e]=1});Rm=Rm.split(",");var Ke=(function(e){zA(t,e);function t(i,s,r,a){var o;typeof s=="number"&&(r.duration=s,s=r,r=null),o=e.call(this,a?s:yh(s))||this;var l=o.vars,u=l.duration,c=l.delay,d=l.immediateRender,h=l.stagger,p=l.overwrite,v=l.keyframes,y=l.defaults,g=l.scrollTrigger,f=s.parent||He,m=(Hn(i)||HA(i)?Or(i[0]):"length"in s)?[i]:ns(i),x,S,M,T,_,b,R,w;if(o._targets=m.length?Oy(m):bh("GSAP target "+i+" not found. https://gsap.com",!ci.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=p,v||h||ym(u)||ym(c)){s=o.vars;var L=s.easeReverse||s.yoyoEase;if(x=o.timeline=new Fn({data:"nested",defaults:y||{},targets:f&&f.data==="nested"?f.vars.targets:m}),x.kill(),x.parent=x._dp=Nr(o),x._start=0,h||ym(u)||ym(c)){if(T=m.length,R=h&&tw(h),er(h))for(_ in h)~Rm.indexOf(_)&&(w||(w={}),w[_]=h[_]);for(S=0;S<T;S++)M=Em(s,cw),M.stagger=0,L&&(M.easeReverse=L),w&&du(M,w),b=m[S],M.duration=+Sh(u,Nr(o),S,b,m),M.delay=(+Sh(c,Nr(o),S,b,m)||0)-o._delay,!h&&T===1&&M.delay&&(o._delay=c=M.delay,o._start+=c,M.delay=0),x.to(b,M,R?R(S,b,m):0),x._ease=ee.none;x.duration()?u=c=0:o.timeline=0}else if(v){yh(Li(x.vars.defaults,{ease:"none"})),x._ease=Eo(v.ease||s.ease||"none");var U=0,N,P,H;if(Hn(v))v.forEach(function(X){return x.to(m,X,">")}),x.duration();else{M={};for(_ in v)_==="ease"||_==="easeEach"||GI(_,v[_],M,v.easeEach);for(_ in M)for(N=M[_].sort(function(X,B){return X.t-B.t}),U=0,S=0;S<N.length;S++)P=N[S],H={ease:P.e,duration:(P.t-(S?N[S-1].t:0))/100*u},H[_]=P.v,x.to(m,H,U),U+=H.duration;x.duration()<u&&x.to({},{duration:u-x.duration()})}}u||o.duration(u=x.duration())}else o.timeline=0;return p===!0&&!Ay&&(Aa=Nr(o),He.killTweensOf(m),Aa=0),tr(f,Nr(o),r),s.reversed&&o.reverse(),s.paused&&o.paused(!0),(d||!u&&!v&&o._start===Fe(f._time)&&ui(d)&&_I(Nr(o))&&f.data!=="nested")&&(o._tTime=-me,o.render(Math.max(0,-c)||0)),g&&KA(Nr(o),g),o}var n=t.prototype;return n.render=function(s,r,a){var o=this._time,l=this._tDur,u=this._dur,c=s<0,d=s>l-me&&!c?l:s<me?0:s,h,p,v,y,g,f,m,x;if(!u)yI(this,s,r,a);else if(d!==this._tTime||!s||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(h=d,x=this.timeline,this._repeat){if(y=u+this._rDelay,this._repeat<-1&&c)return this.totalTime(y*100+s,r,a);if(h=Fe(d%y),d===l?(v=this._repeat,h=u):(g=Fe(d/y),v=~~g,v&&v===g?(h=u,v--):h>u&&(h=u)),f=this._yoyo&&v&1,f&&(h=u-h),g=pu(this._tTime,y),h===o&&!a&&this._initted&&v===g)return this._tTime=d,this;v!==g&&this.vars.repeatRefresh&&!f&&!this._lock&&h!==y&&this._initted&&(this._lock=a=1,this.render(Fe(y*v),!0).invalidate()._lock=0)}if(!this._initted){if(QA(this,c?s:h,a,r,d))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&v!==g))return this;if(u!==this._dur)return this.render(s,r,a)}if(this._rEase){var S=h<o;if(S!==this._inv){var M=S?o:u-o;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=M?(S?-1:1)/M:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(h/u);if(this._from&&(this.ratio=m=1-m),this._tTime=d,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&d&&!r&&!g&&(Di(this,"onStart"),this._tTime!==d))return this;for(p=this._pt;p;)p.r(m,p.d),p=p._next;x&&x.render(s<0?s:x._dur*x._ease(h/this._dur),r,a)||this._startAt&&(this._zTime=s),this._onUpdate&&!r&&(c&&Sy(this,s,r,a),Di(this,"onUpdate")),this._repeat&&v!==g&&this.vars.onRepeat&&!r&&this.parent&&Di(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(c&&!this._onUpdate&&Sy(this,s,!0,!0),(s||!u)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Ca(this,1),!r&&!(c&&!o)&&(d||o||f)&&(Di(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),e.prototype.invalidate.call(this,s)},n.resetTo=function(s,r,a,o,l){Eh||li.wake(),this._ts||this.play();var u=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||Hy(this,u),c=this._ease(u/this._dur),FI(this,s,r,a,o,c,u,l)?this.resetTo(s,r,a,o,1):(Um(this,0),this.parent||ZA(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(s,r){if(r===void 0&&(r="all"),!s&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?_h(this):this.scrollTrigger&&this.scrollTrigger.kill(!!wn),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(s,r,Aa&&Aa.vars.overwrite!==!0)._first||_h(this),this.parent&&a!==this.timeline.totalDuration()&&mu(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=s?ns(s):o,u=this._ptLookup,c=this._pt,d,h,p,v,y,g,f;if((!r||r==="all")&&mI(o,l))return r==="all"&&(this._pt=0),_h(this);for(d=this._op=this._op||[],r!=="all"&&(hn(r)&&(y={},Qn(r,function(m){return y[m]=1}),r=y),r=HI(o,r)),f=o.length;f--;)if(~l.indexOf(o[f])){h=u[f],r==="all"?(d[f]=r,v=h,p={}):(p=d[f]=d[f]||{},v=r);for(y in v)g=h&&h[y],g&&((!("kill"in g.d)||g.d.kill(y)===!0)&&Lm(this,g,"_pt"),delete h[y]),p!=="all"&&(p[y]=1)}return this._initted&&!this._pt&&c&&_h(this),this},t.to=function(s,r){return new t(s,r,arguments[2])},t.from=function(s,r){return xh(1,arguments)},t.delayedCall=function(s,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(s,r,a){return xh(2,arguments)},t.set=function(s,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(s,r)},t.killTweensOf=function(s,r,a){return He.killTweensOf(s,r,a)},t})(Ah);Li(Ke.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Qn("staggerTo,staggerFrom,staggerFromTo",function(e){Ke[e]=function(){var t=new Fn,n=My.call(arguments,0);return n.splice(e==="staggerFromTo"?5:4,0,0),t[e].apply(t,n)}});var Gy=function(t,n,i){return t[n]=i},hw=function(t,n,i){return t[n](i)},VI=function(t,n,i,s){return t[n](s.fp,i)},kI=function(t,n,i){return t.setAttribute(n,i)},Im=function(t,n){return Ye(t[n])?hw:Dm(t[n])&&t.setAttribute?kI:Gy},fw=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e6)/1e6,n)},XI=function(t,n){return n.set(n.t,n.p,!!(n.s+n.c*t),n)},Vy=function(t,n){var i=n._pt,s="";if(!t&&n.b)s=n.b;else if(t===1&&n.e)s=n.e;else{for(;i;)s=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+s,i=i._next;s+=n.c}n.set(n.t,n.p,s,n)},ky=function(t,n){for(var i=n._pt;i;)i.r(t,i.d),i=i._next},WI=function(t,n,i,s){for(var r=this._pt,a;r;)a=r._next,r.p===s&&r.modifier(t,n,i),r=a},qI=function(t){for(var n=this._pt,i,s;n;)s=n._next,n.p===t&&!n.op||n.op===t?Lm(this,n,"_pt"):n.dep||(i=1),n=s;return!i},YI=function(t,n,i,s){s.mSet(t,n,s.m.call(s.tween,i,s.mt),s)},Xy=function(t){for(var n=t._pt,i,s,r,a;n;){for(i=n._next,s=r;s&&s.pr>n.pr;)s=s._next;(n._prev=s?s._prev:a)?n._prev._next=n:r=n,(n._next=s)?s._prev=n:a=n,n=i}t._pt=r},jn=(function(){function e(n,i,s,r,a,o,l,u,c){this.t=i,this.s=r,this.c=a,this.p=s,this.r=o||fw,this.d=l||this,this.set=u||Gy,this.pr=c||0,this._next=n,n&&(n._prev=this)}var t=e.prototype;return t.modifier=function(i,s,r){this.mSet=this.mSet||this.set,this.set=YI,this.m=i,this.mt=r,this.tween=s},e})();Qn(Ly+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(e){return Ny[e]=1});Ni.TweenMax=Ni.TweenLite=Ke;Ni.TimelineLite=Ni.TimelineMax=Fn;He=new Fn({sortChildren:!1,defaults:Mh,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ci.stringFilter=Py;var Ao=[],Mm={},ZI=[],BA=0,JI=0,gy=function(t){return(Mm[t]||ZI).map(function(n){return n()})},wh=function(){var t=Date.now(),n=[];t-BA>2&&(gy("matchMediaInit"),Ao.forEach(function(i){var s=i.queries,r=i.conditions,a,o,l,u;for(o in s)a=$s.matchMedia(s[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,u=1);u&&(i.revert(),l&&n.push(i))}),gy("matchMediaRevert"),n.forEach(function(i){return i.onMatch(i,function(s){return i.add(null,s)})}),BA=t,gy("matchMedia"))},dw=(function(){function e(n,i){this.selector=i&&by(i),this.data=[],this._r=[],this.isReverted=!1,this.id=JI++,n&&this.add(n)}var t=e.prototype;return t.add=function(i,s,r){Ye(i)&&(r=s,s=i,i=Ye);var a=this,o=function(){var u=Pe,c=a.selector,d;return u&&u!==a&&u.data.push(a),r&&(a.selector=by(r)),Pe=a,d=s.apply(a,arguments),Ye(d)&&a._r.push(d),Pe=u,a.selector=c,a.isReverted=!1,d};return a.last=o,i===Ye?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},t.ignore=function(i){var s=Pe;Pe=null,i(this),Pe=s},t.getTweens=function(){var i=[];return this.data.forEach(function(s){return s instanceof e?i.push.apply(i,s.getTweens()):s instanceof Ke&&!(s.parent&&s.parent.data==="nested")&&i.push(s)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,s){var r=this;if(i?(function(){for(var o=r.getTweens(),l=r.data.length,u;l--;)u=r.data[l],u.data==="isFlip"&&(u.revert(),u.getChildren(!0,!0,!1).forEach(function(c){return o.splice(o.indexOf(c),1)}));for(o.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,d){return d.g-c.g||-1/0}).forEach(function(c){return c.t.revert(i)}),l=r.data.length;l--;)u=r.data[l],u instanceof Fn?u.data!=="nested"&&(u.scrollTrigger&&u.scrollTrigger.revert(),u.kill()):!(u instanceof Ke)&&u.revert&&u.revert(i);r._r.forEach(function(c){return c(i,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),s){for(var a=Ao.length;a--;)Ao[a].id===this.id&&Ao.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(wh):o.removeEventListener("change",wh)}),this._mqs=null}},t.revert=function(i){this.kill(i||{})},e})(),KI=(function(){function e(n){this.contexts=[],this.scope=n,Pe&&Pe.data.push(this)}var t=e.prototype;return t.add=function(i,s,r){er(i)||(i={matches:i});var a=new dw(0,r||this.scope),o=a.conditions={},l,u,c;Pe&&!a.selector&&(a.selector=Pe.selector),this.contexts.push(a),s=a.add("onMatch",s),a.queries=i;for(u in i)u==="all"?c=1:(l=$s.matchMedia(i[u]),l&&(Ao.indexOf(a)<0&&Ao.push(a),(o[u]=l.matches)&&(c=1),l.addListener?l.addListener(wh):l.addEventListener("change",wh),(a._mqs||(a._mqs=[])).push(l)));return c&&s(a,function(d){return a.add(null,d)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(s){return s.kill(i,!0)})},e})(),Cm={registerPlugin:function(){for(var t=arguments.length,n=new Array(t),i=0;i<t;i++)n[i]=arguments[i];n.forEach(function(s){return aw(s)})},timeline:function(t){return new Fn(t)},getTweensOf:function(t,n){return He.getTweensOf(t,n)},getProperty:function(t,n,i,s){hn(t)&&(t=ns(t)[0]);var r=Ra(t||{}).get,a=i?YA:qA;return i==="native"&&(i=""),t&&(n?a((oi[n]&&oi[n].get||r)(t,n,i,s)):function(o,l,u){return a((oi[o]&&oi[o].get||r)(t,o,l,u))})},quickSetter:function(t,n,i){if(t=ns(t),t.length>1){var s=t.map(function(c){return Gn.quickSetter(c,n,i)}),r=s.length;return function(c){for(var d=r;d--;)s[d](c)}}t=t[0]||{};var a=oi[n],o=Ra(t),l=o.harness&&(o.harness.aliases||{})[n]||n,u=a?function(c){var d=new a;fu._pt=0,d.init(t,i?c+i:c,fu,0,[t]),d.render(1,d),fu._pt&&ky(1,fu)}:o.set(t,l);return a?u:function(c){return u(t,l,i?c+i:c,o,1)}},quickTo:function(t,n,i){var s,r=Gn.to(t,Li((s={},s[n]="+=0.1",s.paused=!0,s.stagger=0,s),i||{})),a=function(l,u,c){return r.resetTo(n,l,u,c)};return a.tween=r,a},isTweening:function(t){return He.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Eo(t.ease,Mh.ease)),LA(Mh,t||{})},config:function(t){return LA(ci,t||{})},registerEffect:function(t){var n=t.name,i=t.effect,s=t.plugins,r=t.defaults,a=t.extendTimeline;(s||"").split(",").forEach(function(o){return o&&!oi[o]&&!Ni[o]&&bh(n+" effect requires "+o+" plugin.")}),fy[n]=function(o,l,u){return i(ns(o),Li(l||{},r),u)},a&&(Fn.prototype[n]=function(o,l,u){return this.add(fy[n](o,er(l)?l:(u=l)&&{},this),u)})},registerEase:function(t,n){ee[t]=Eo(n)},parseEase:function(t,n){return arguments.length?Eo(t,n):ee},getById:function(t){return He.getById(t)},exportRoot:function(t,n){t===void 0&&(t={});var i=new Fn(t),s,r;for(i.smoothChildTiming=ui(t.smoothChildTiming),He.remove(i),i._dp=0,i._time=i._tTime=He._time,s=He._first;s;)r=s._next,(n||!(!s._dur&&s instanceof Ke&&s.vars.onComplete===s._targets[0]))&&tr(i,s,s._start-s._delay),s=r;return tr(He,i,0),i},context:function(t,n){return t?new dw(t,n):Pe},matchMedia:function(t){return new KI(t)},matchMediaRefresh:function(){return Ao.forEach(function(t){var n=t.conditions,i,s;for(s in n)n[s]&&(n[s]=!1,i=1);i&&t.revert()})||wh()},addEventListener:function(t,n){var i=Mm[t]||(Mm[t]=[]);~i.indexOf(n)||i.push(n)},removeEventListener:function(t,n){var i=Mm[t],s=i&&i.indexOf(n);s>=0&&i.splice(s,1)},utils:{wrap:wI,wrapYoyo:RI,distribute:tw,random:nw,snap:ew,normalize:AI,getUnit:Rn,clamp:MI,splitColor:ow,toArray:ns,selector:by,mapRange:sw,pipe:TI,unitize:EI,interpolate:CI,shuffle:$A},install:VA,effects:fy,ticker:li,updateRoot:Fn.updateRoot,plugins:oi,globalTimeline:He,core:{PropTween:jn,globals:kA,Tween:Ke,Timeline:Fn,Animation:Ah,getCache:Ra,_removeLinkedListItem:Lm,reverting:function(){return wn},context:function(t){return t&&Pe&&(Pe.data.push(t),t._ctx=Pe),Pe},suppressOverwrites:function(t){return Ay=t}}};Qn("to,from,fromTo,delayedCall,set,killTweensOf",function(e){return Cm[e]=Ke[e]});li.add(Fn.updateRoot);fu=Cm.to({},{duration:0});var QI=function(t,n){for(var i=t._pt;i&&i.p!==n&&i.op!==n&&i.fp!==n;)i=i._next;return i},jI=function(t,n){var i=t._targets,s,r,a;for(s in n)for(r=i.length;r--;)a=t._ptLookup[r][s],a&&(a=a.d)&&(a._pt&&(a=QI(a,s)),a&&a.modifier&&a.modifier(n[s],t,i[r],s))},_y=function(t,n){return{name:t,headless:1,rawVars:1,init:function(s,r,a){a._onInit=function(o){var l,u;if(hn(r)&&(l={},Qn(r,function(c){return l[c]=1}),r=l),n){l={};for(u in r)l[u]=n(r[u]);r=l}jI(o,r)}}}},Gn=Cm.registerPlugin({name:"attr",init:function(t,n,i,s,r){var a,o,l;this.tween=i;for(a in n)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",n[a],s,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,n){for(var i=n._pt;i;)wn?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,n){for(var i=n.length;i--;)this.add(t,i,t[i]||0,n[i],0,0,0,0,0,1)}},_y("roundProps",Ty),_y("modifiers"),_y("snap",ew))||Cm;Ke.version=Fn.version=Gn.version="3.15.1";GA=1;wy()&&gu();var $I=ee.Power0,tP=ee.Power1,eP=ee.Power2,nP=ee.Power3,iP=ee.Power4,sP=ee.Linear,rP=ee.Quad,aP=ee.Cubic,oP=ee.Quart,lP=ee.Quint,uP=ee.Strong,cP=ee.Elastic,hP=ee.Back,fP=ee.SteppedEase,dP=ee.Bounce,pP=ee.Sine,mP=ee.Expo,gP=ee.Circ;var pw,Na,yu,Ky,Oo,_P,mw,Qy,vP=function(){return typeof window<"u"},Ir={},Lo=180/Math.PI,xu=Math.PI/180,vu=Math.atan2,gw=1e8,jy=/([A-Z])/g,yP=/(left|right|width|margin|padding|x)/i,xP=/[\s,\(]\S/,nr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},qy=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},SP=function(t,n){return n.set(n.t,n.p,t===1?n.e:Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},MP=function(t,n){return n.set(n.t,n.p,t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},bP=function(t,n){return n.set(n.t,n.p,t===1?n.e:t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},TP=function(t,n){var i=n.s+n.c*t;n.set(n.t,n.p,~~(i+(i<0?-.5:.5))+n.u,n)},Tw=function(t,n){return n.set(n.t,n.p,t?n.e:n.b,n)},Ew=function(t,n){return n.set(n.t,n.p,t!==1?n.b:n.e,n)},EP=function(t,n,i){return t.style[n]=i},AP=function(t,n,i){return t.style.setProperty(n,i)},wP=function(t,n,i){return t._gsap[n]=i},RP=function(t,n,i){return t._gsap.scaleX=t._gsap.scaleY=i},CP=function(t,n,i,s,r){var a=t._gsap;a.scaleX=a.scaleY=i,a.renderTransform(r,a)},DP=function(t,n,i,s,r){var a=t._gsap;a[n]=i,a.renderTransform(r,a)},Ge="transform",hi=Ge+"Origin",NP=function e(t,n){var i=this,s=this.target,r=s.style,a=s._gsap;if(t in Ir&&r){if(this.tfm=this.tfm||{},t!=="transform")t=nr[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return i.tfm[o]=Ur(s,o)}):this.tfm[t]=a.x?a[t]:Ur(s,t),t===hi&&(this.tfm.zOrigin=a.zOrigin);else return nr.transform.split(",").forEach(function(o){return e.call(i,o,n)});if(this.props.indexOf(Ge)>=0)return;a.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(hi,n,"")),t=Ge}(r||n)&&this.props.push(t,n,r[t])},Aw=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},LP=function(){var t=this.props,n=this.target,i=n.style,s=n._gsap,r,a;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?n[t[r]](t[r+2]):n[t[r]]=t[r+2]:t[r+2]?i[t[r]]=t[r+2]:i.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(jy,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)s[a]=this.tfm[a];s.svg&&(s.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),r=Qy(),(!r||!r.isStart)&&!i[Ge]&&(Aw(i),s.zOrigin&&i[hi]&&(i[hi]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},ww=function(t,n){var i={target:t,props:[],revert:LP,save:NP};return t._gsap||Gn.core.getCache(t),n&&t.style&&t.nodeType&&n.split(",").forEach(function(s){return i.save(s)}),i},Rw,Yy=function(t,n){var i=Na.createElementNS?Na.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Na.createElement(t);return i&&i.style?i:Na.createElement(t)},Oi=function e(t,n,i){var s=getComputedStyle(t);return s[n]||s.getPropertyValue(n.replace(jy,"-$1").toLowerCase())||s.getPropertyValue(n)||!i&&e(t,Su(n)||n,1)||""},_w="O,Moz,ms,Ms,Webkit".split(","),Su=function(t,n,i){var s=n||Oo,r=s.style,a=5;if(t in r&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(_w[a]+t in r););return a<0?null:(a===3?"ms":a>=0?_w[a]:"")+t},Zy=function(){vP()&&window.document&&(pw=window,Na=pw.document,yu=Na.documentElement,Oo=Yy("div")||{style:{}},_P=Yy("div"),Ge=Su(Ge),hi=Ge+"Origin",Oo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Rw=!!Su("perspective"),Qy=Gn.core.reverting,Ky=1)},vw=function(t){var n=t.ownerSVGElement,i=Yy("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),r;s.style.display="block",i.appendChild(s),yu.appendChild(i);try{r=s.getBBox()}catch{}return i.removeChild(s),yu.removeChild(i),r},yw=function(t,n){for(var i=n.length;i--;)if(t.hasAttribute(n[i]))return t.getAttribute(n[i])},Cw=function(t){var n,i;try{n=t.getBBox()}catch{n=vw(t),i=1}return n&&(n.width||n.height)||i||(n=vw(t)),n&&!n.width&&!n.x&&!n.y?{x:+yw(t,["x","cx","x1"])||0,y:+yw(t,["y","cy","y1"])||0,width:0,height:0}:n},Dw=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Cw(t))},Oa=function(t,n){if(n){var i=t.style,s;n in Ir&&n!==hi&&(n=Ge),i.removeProperty?(s=n.substr(0,2),(s==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),i.removeProperty(s==="--"?n:n.replace(jy,"-$1").toLowerCase())):i.removeAttribute(n)}},La=function(t,n,i,s,r,a){var o=new jn(t._pt,n,i,0,1,a?Ew:Tw);return t._pt=o,o.b=s,o.e=r,t._props.push(i),o},xw={deg:1,rad:1,turn:1},OP={grid:1,flex:1},Ua=function e(t,n,i,s){var r=parseFloat(i)||0,a=(i+"").trim().substr((r+"").length)||"px",o=Oo.style,l=yP.test(n),u=t.tagName.toLowerCase()==="svg",c=(u?"client":"offset")+(l?"Width":"Height"),d=100,h=s==="px",p=s==="%",v,y,g,f;if(s===a||!r||xw[s]||xw[a])return r;if(a!=="px"&&!h&&(r=e(t,n,i,"px")),f=t.getCTM&&Dw(t),(p||a==="%")&&(Ir[n]||~n.indexOf("adius")))return v=f?t.getBBox()[l?"width":"height"]:t[c],Ze(p?r/v*d:r/100*v);if(o[l?"width":"height"]=d+(h?a:s),y=s!=="rem"&&~n.indexOf("adius")||s==="em"&&t.appendChild&&!u?t:t.parentNode,f&&(y=(t.ownerSVGElement||{}).parentNode),(!y||y===Na||!y.appendChild)&&(y=Na.body),g=y._gsap,g&&p&&g.width&&l&&g.time===li.time&&!g.uncache)return Ze(r/g.width*d);if(p&&(n==="height"||n==="width")){var m=t.style[n];t.style[n]=d+s,v=t[c],m?t.style[n]=m:Oa(t,n)}else(p||a==="%")&&!OP[Oi(y,"display")]&&(o.position=Oi(t,"position")),y===t&&(o.position="static"),y.appendChild(Oo),v=Oo[c],y.removeChild(Oo),o.position="absolute";return l&&p&&(g=Ra(y),g.time=li.time,g.width=y[c]),Ze(h?v*r/d:v&&r?d/v*r:0)},Ur=function(t,n,i,s){var r;return Ky||Zy(),n in nr&&n!=="transform"&&(n=nr[n],~n.indexOf(",")&&(n=n.split(",")[0])),Ir[n]&&n!=="transform"?(r=Nh(t,s),r=n!=="transformOrigin"?r[n]:r.svg?r.origin:Bm(Oi(t,hi))+" "+r.zOrigin+"px"):(r=t.style[n],(!r||r==="auto"||s||~(r+"").indexOf("calc("))&&(r=Pm[n]&&Pm[n](t,n,i)||Oi(t,n)||Uy(t,n)||(n==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?Ua(t,n,r,i)+i:r},UP=function(t,n,i,s){if(!i||i==="none"){var r=Su(n,t,1),a=r&&Oi(t,r,1);a&&a!==i?(n=r,i=a):n==="borderColor"&&(i=Oi(t,"borderTopColor"))}var o=new jn(this._pt,t.style,n,0,1,Vy),l=0,u=0,c,d,h,p,v,y,g,f,m,x,S,M;if(o.b=i,o.e=s,i+="",s+="",s.substring(0,6)==="var(--"&&(s=Oi(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(y=t.style[n],t.style[n]=s,s=Oi(t,n)||s,y?t.style[n]=y:Oa(t,n)),c=[i,s],Py(c),i=c[0],s=c[1],h=i.match(wo)||[],M=s.match(wo)||[],M.length){for(;d=wo.exec(s);)g=d[0],m=s.substring(l,d.index),v?v=(v+1)%5:(m.substr(-5)==="rgba("||m.substr(-5)==="hsla(")&&(v=1),g!==(y=h[u++]||"")&&(p=parseFloat(y)||0,S=y.substr((p+"").length),g.charAt(1)==="="&&(g=Ro(p,g)+S),f=parseFloat(g),x=g.substr((f+"").length),l=wo.lastIndex-x.length,x||(x=x||ci.units[n]||S,l===s.length&&(s+=x,o.e+=x)),S!==x&&(p=Ua(t,n,y,x)||0),o._pt={_next:o._pt,p:m||u===1?m:",",s:p,c:f-p,m:v&&v<4||n==="zIndex"?Math.round:0});o.c=l<s.length?s.substring(l,s.length):""}else o.r=n==="display"&&s==="none"?Ew:Tw;return Cy.test(s)&&(o.e=0),this._pt=o,o},Sw={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},IP=function(t){var n=t.split(" "),i=n[0],s=n[1]||"50%";return(i==="top"||i==="bottom"||s==="left"||s==="right")&&(t=i,i=s,s=t),n[0]=Sw[i]||i,n[1]=Sw[s]||s,n.join(" ")},PP=function(t,n){if(n.tween&&n.tween._time===n.tween._dur){var i=n.t,s=i.style,r=n.u,a=i._gsap,o,l,u;if(r==="all"||r===!0)s.cssText="",l=1;else for(r=r.split(","),u=r.length;--u>-1;)o=r[u],Ir[o]&&(l=1,o=o==="transformOrigin"?hi:Ge),Oa(i,o);l&&(Oa(i,Ge),a&&(a.svg&&i.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",Nh(i,1),a.uncache=1,Aw(s)))}},Pm={clearProps:function(t,n,i,s,r){if(r.data!=="isFromStart"){var a=t._pt=new jn(t._pt,n,i,0,0,PP);return a.u=s,a.pr=-10,a.tween=r,t._props.push(i),1}}},Dh=[1,0,0,1,0,0],Nw={},Lw=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},Mw=function(t){var n=Oi(t,Ge);return Lw(n)?Dh:n.substr(7).match(Ry).map(Ze)},$y=function(t,n){var i=t._gsap||Ra(t),s=t.style,r=Mw(t),a,o,l,u;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Dh:r):(r===Dh&&!t.offsetParent&&t!==yu&&!i.svg&&(l=s.display,s.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(u=1,o=t.nextElementSibling,yu.appendChild(t)),r=Mw(t),l?s.display=l:Oa(t,"display"),u&&(o?a.insertBefore(t,o):a?a.appendChild(t):yu.removeChild(t))),n&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Jy=function(t,n,i,s,r,a){var o=t._gsap,l=r||$y(t,!0),u=o.xOrigin||0,c=o.yOrigin||0,d=o.xOffset||0,h=o.yOffset||0,p=l[0],v=l[1],y=l[2],g=l[3],f=l[4],m=l[5],x=n.split(" "),S=parseFloat(x[0])||0,M=parseFloat(x[1])||0,T,_,b,R;i?l!==Dh&&(_=p*g-v*y)&&(b=S*(g/_)+M*(-y/_)+(y*m-g*f)/_,R=S*(-v/_)+M*(p/_)-(p*m-v*f)/_,S=b,M=R):(T=Cw(t),S=T.x+(~x[0].indexOf("%")?S/100*T.width:S),M=T.y+(~(x[1]||x[0]).indexOf("%")?M/100*T.height:M)),s||s!==!1&&o.smooth?(f=S-u,m=M-c,o.xOffset=d+(f*p+m*y)-f,o.yOffset=h+(f*v+m*g)-m):o.xOffset=o.yOffset=0,o.xOrigin=S,o.yOrigin=M,o.smooth=!!s,o.origin=n,o.originIsAbsolute=!!i,t.style[hi]="0px 0px",a&&(La(a,o,"xOrigin",u,S),La(a,o,"yOrigin",c,M),La(a,o,"xOffset",d,o.xOffset),La(a,o,"yOffset",h,o.yOffset)),t.setAttribute("data-svg-origin",S+" "+M)},Nh=function(t,n){var i=t._gsap||new By(t);if("x"in i&&!n&&!i.uncache)return i;var s=t.style,r=i.scaleX<0,a="px",o="deg",l=getComputedStyle(t),u=Oi(t,hi)||"0",c,d,h,p,v,y,g,f,m,x,S,M,T,_,b,R,w,L,U,N,P,H,X,B,K,W,$,ft,vt,Vt,q,at;return c=d=h=y=g=f=m=x=S=0,p=v=1,i.svg=!!(t.getCTM&&Dw(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(s[Ge]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Ge]!=="none"?l[Ge]:"")),s.scale=s.rotate=s.translate="none"),_=$y(t,i.svg),i.svg&&(i.uncache?(K=t.getBBox(),u=i.xOrigin-K.x+"px "+(i.yOrigin-K.y)+"px",B=""):B=!n&&t.getAttribute("data-svg-origin"),Jy(t,B||u,!!B||i.originIsAbsolute,i.smooth!==!1,_)),M=i.xOrigin||0,T=i.yOrigin||0,_!==Dh&&(L=_[0],U=_[1],N=_[2],P=_[3],c=H=_[4],d=X=_[5],_.length===6?(p=Math.sqrt(L*L+U*U),v=Math.sqrt(P*P+N*N),y=L||U?vu(U,L)*Lo:0,m=N||P?vu(N,P)*Lo+y:0,m&&(v*=Math.abs(Math.cos(m*xu))),i.svg&&(c-=M-(M*L+T*N),d-=T-(M*U+T*P))):(at=_[6],Vt=_[7],$=_[8],ft=_[9],vt=_[10],q=_[11],c=_[12],d=_[13],h=_[14],b=vu(at,vt),g=b*Lo,b&&(R=Math.cos(-b),w=Math.sin(-b),B=H*R+$*w,K=X*R+ft*w,W=at*R+vt*w,$=H*-w+$*R,ft=X*-w+ft*R,vt=at*-w+vt*R,q=Vt*-w+q*R,H=B,X=K,at=W),b=vu(-N,vt),f=b*Lo,b&&(R=Math.cos(-b),w=Math.sin(-b),B=L*R-$*w,K=U*R-ft*w,W=N*R-vt*w,q=P*w+q*R,L=B,U=K,N=W),b=vu(U,L),y=b*Lo,b&&(R=Math.cos(b),w=Math.sin(b),B=L*R+U*w,K=H*R+X*w,U=U*R-L*w,X=X*R-H*w,L=B,H=K),g&&Math.abs(g)+Math.abs(y)>359.9&&(g=y=0,f=180-f),p=Ze(Math.sqrt(L*L+U*U+N*N)),v=Ze(Math.sqrt(X*X+at*at)),b=vu(H,X),m=Math.abs(b)>2e-4?b*Lo:0,S=q?1/(q<0?-q:q):0),i.svg&&(B=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!Lw(Oi(t,Ge)),B&&t.setAttribute("transform",B))),Math.abs(m)>90&&Math.abs(m)<270&&(r?(p*=-1,m+=y<=0?180:-180,y+=y<=0?180:-180):(v*=-1,m+=m<=0?180:-180)),n=n||i.uncache,i.x=c-((i.xPercent=c&&(!n&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-c)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+a,i.y=d-((i.yPercent=d&&(!n&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-d)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+a,i.z=h+a,i.scaleX=Ze(p),i.scaleY=Ze(v),i.rotation=Ze(y)+o,i.rotationX=Ze(g)+o,i.rotationY=Ze(f)+o,i.skewX=m+o,i.skewY=x+o,i.transformPerspective=S+a,(i.zOrigin=parseFloat(u.split(" ")[2])||!n&&i.zOrigin||0)&&(s[hi]=Bm(u)),i.xOffset=i.yOffset=0,i.force3D=ci.force3D,i.renderTransform=i.svg?zP:Rw?Ow:BP,i.uncache=0,i},Bm=function(t){return(t=t.split(" "))[0]+" "+t[1]},Wy=function(t,n,i){var s=Rn(n);return Ze(parseFloat(n)+parseFloat(Ua(t,"x",i+"px",s)))+s},BP=function(t,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,Ow(t,n)},Do="0deg",Ch="0px",No=") ",Ow=function(t,n){var i=n||this,s=i.xPercent,r=i.yPercent,a=i.x,o=i.y,l=i.z,u=i.rotation,c=i.rotationY,d=i.rotationX,h=i.skewX,p=i.skewY,v=i.scaleX,y=i.scaleY,g=i.transformPerspective,f=i.force3D,m=i.target,x=i.zOrigin,S="",M=f==="auto"&&t&&t!==1||f===!0;if(x&&(d!==Do||c!==Do)){var T=parseFloat(c)*xu,_=Math.sin(T),b=Math.cos(T),R;T=parseFloat(d)*xu,R=Math.cos(T),a=Wy(m,a,_*R*-x),o=Wy(m,o,-Math.sin(T)*-x),l=Wy(m,l,b*R*-x+x)}g!==Ch&&(S+="perspective("+g+No),(s||r)&&(S+="translate("+s+"%, "+r+"%) "),(M||a!==Ch||o!==Ch||l!==Ch)&&(S+=l!==Ch||M?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+No),u!==Do&&(S+="rotate("+u+No),c!==Do&&(S+="rotateY("+c+No),d!==Do&&(S+="rotateX("+d+No),(h!==Do||p!==Do)&&(S+="skew("+h+", "+p+No),(v!==1||y!==1)&&(S+="scale("+v+", "+y+No),m.style[Ge]=S||"translate(0, 0)"},zP=function(t,n){var i=n||this,s=i.xPercent,r=i.yPercent,a=i.x,o=i.y,l=i.rotation,u=i.skewX,c=i.skewY,d=i.scaleX,h=i.scaleY,p=i.target,v=i.xOrigin,y=i.yOrigin,g=i.xOffset,f=i.yOffset,m=i.forceCSS,x=parseFloat(a),S=parseFloat(o),M,T,_,b,R;l=parseFloat(l),u=parseFloat(u),c=parseFloat(c),c&&(c=parseFloat(c),u+=c,l+=c),l||u?(l*=xu,u*=xu,M=Math.cos(l)*d,T=Math.sin(l)*d,_=Math.sin(l-u)*-h,b=Math.cos(l-u)*h,u&&(c*=xu,R=Math.tan(u-c),R=Math.sqrt(1+R*R),_*=R,b*=R,c&&(R=Math.tan(c),R=Math.sqrt(1+R*R),M*=R,T*=R)),M=Ze(M),T=Ze(T),_=Ze(_),b=Ze(b)):(M=d,b=h,T=_=0),(x&&!~(a+"").indexOf("px")||S&&!~(o+"").indexOf("px"))&&(x=Ua(p,"x",a,"px"),S=Ua(p,"y",o,"px")),(v||y||g||f)&&(x=Ze(x+v-(v*M+y*_)+g),S=Ze(S+y-(v*T+y*b)+f)),(s||r)&&(R=p.getBBox(),x=Ze(x+s/100*R.width),S=Ze(S+r/100*R.height)),R="matrix("+M+","+T+","+_+","+b+","+x+","+S+")",p.setAttribute("transform",R),m&&(p.style[Ge]=R)},FP=function(t,n,i,s,r){var a=360,o=hn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?Lo:1),u=l-s,c=s+u+"deg",d,h;return o&&(d=r.split("_")[1],d==="short"&&(u%=a,u!==u%(a/2)&&(u+=u<0?a:-a)),d==="cw"&&u<0?u=(u+a*gw)%a-~~(u/a)*a:d==="ccw"&&u>0&&(u=(u-a*gw)%a-~~(u/a)*a)),t._pt=h=new jn(t._pt,n,i,s,u,SP),h.e=c,h.u="deg",t._props.push(i),h},bw=function(t,n){for(var i in n)t[i]=n[i];return t},HP=function(t,n,i){var s=bw({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,u,c,d,h,p,v;s.svg?(u=i.getAttribute("transform"),i.setAttribute("transform",""),a[Ge]=n,o=Nh(i,1),Oa(i,Ge),i.setAttribute("transform",u)):(u=getComputedStyle(i)[Ge],a[Ge]=n,o=Nh(i,1),a[Ge]=u);for(l in Ir)u=s[l],c=o[l],u!==c&&r.indexOf(l)<0&&(p=Rn(u),v=Rn(c),d=p!==v?Ua(i,l,u,v):parseFloat(u),h=parseFloat(c),t._pt=new jn(t._pt,o,l,d,h-d,qy),t._pt.u=v||0,t._props.push(l));bw(o,s)};Qn("padding,margin,Width,Radius",function(e,t){var n="Top",i="Right",s="Bottom",r="Left",a=(t<3?[n,i,s,r]:[n+r,n+i,s+i,s+r]).map(function(o){return t<2?e+o:"border"+o+e});Pm[t>1?"border"+e:e]=function(o,l,u,c,d){var h,p;if(arguments.length<4)return h=a.map(function(v){return Ur(o,v,u)}),p=h.join(" "),p.split(h[0]).length===5?h[0]:p;h=(c+"").split(" "),p={},a.forEach(function(v,y){return p[v]=h[y]=h[y]||h[(y-1)/2|0]}),o.init(l,p,d)}});var tx={name:"css",register:Zy,targetTest:function(t){return t.style&&t.nodeType},init:function(t,n,i,s,r){var a=this._props,o=t.style,l=i.vars.startAt,u,c,d,h,p,v,y,g,f,m,x,S,M,T,_,b,R;Ky||Zy(),this.styles=this.styles||ww(t),b=this.styles.props,this.tween=i;for(y in n)if(y!=="autoRound"&&(c=n[y],!(oi[y]&&Fy(y,n,i,s,t,r)))){if(p=typeof c,v=Pm[y],p==="function"&&(c=c.call(i,s,t,r),p=typeof c),p==="string"&&~c.indexOf("random(")&&(c=_u(c)),v)v(this,t,y,c,i)&&(_=1);else if(y.substr(0,2)==="--")u=(getComputedStyle(t).getPropertyValue(y)+"").trim(),c+="",Lr.lastIndex=0,Lr.test(u)||(g=Rn(u),f=Rn(c),f?g!==f&&(u=Ua(t,y,u,f)+f):g&&(c+=g)),this.add(o,"setProperty",u,c,s,r,0,0,y),a.push(y),b.push(y,0,o[y]);else if(p!=="undefined"){if(l&&y in l?(u=typeof l[y]=="function"?l[y].call(i,s,t,r):l[y],hn(u)&&~u.indexOf("random(")&&(u=_u(u)),Rn(u+"")||u==="auto"||(u+=ci.units[y]||Rn(Ur(t,y))||""),(u+"").charAt(1)==="="&&(u=Ur(t,y))):u=Ur(t,y),h=parseFloat(u),m=p==="string"&&c.charAt(1)==="="&&c.substr(0,2),m&&(c=c.substr(2)),d=parseFloat(c),y in nr&&(y==="autoAlpha"&&(h===1&&Ur(t,"visibility")==="hidden"&&d&&(h=0),b.push("visibility",0,o.visibility),La(this,o,"visibility",h?"inherit":"hidden",d?"inherit":"hidden",!d)),y!=="scale"&&y!=="transform"&&(y=nr[y],~y.indexOf(",")&&(y=y.split(",")[0]))),x=y in Ir,x){if(this.styles.save(y),R=c,p==="string"&&c.substring(0,6)==="var(--"){if(c=Oi(t,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var w=t.style.perspective;t.style.perspective=c,c=Oi(t,"perspective"),w?t.style.perspective=w:Oa(t,"perspective")}d=parseFloat(c)}if(S||(M=t._gsap,M.renderTransform&&!n.parseTransform||Nh(t,n.parseTransform),T=n.smoothOrigin!==!1&&M.smooth,S=this._pt=new jn(this._pt,o,Ge,0,1,M.renderTransform,M,0,-1),S.dep=1),y==="scale")this._pt=new jn(this._pt,M,"scaleY",M.scaleY,(m?Ro(M.scaleY,m+d):d)-M.scaleY||0,qy),this._pt.u=0,a.push("scaleY",y),y+="X";else if(y==="transformOrigin"){b.push(hi,0,o[hi]),c=IP(c),M.svg?Jy(t,c,0,T,0,this):(f=parseFloat(c.split(" ")[2])||0,f!==M.zOrigin&&La(this,M,"zOrigin",M.zOrigin,f),La(this,o,y,Bm(u),Bm(c)));continue}else if(y==="svgOrigin"){Jy(t,c,1,T,0,this);continue}else if(y in Nw){FP(this,M,y,h,m?Ro(h,m+c):c);continue}else if(y==="smoothOrigin"){La(this,M,"smooth",M.smooth,c);continue}else if(y==="force3D"){M[y]=c;continue}else if(y==="transform"){HP(this,c,t);continue}}else y in o||(y=Su(y)||y);if(x||(d||d===0)&&(h||h===0)&&!xP.test(c)&&y in o)g=(u+"").substr((h+"").length),d||(d=0),f=Rn(c)||(y in ci.units?ci.units[y]:g),g!==f&&(h=Ua(t,y,u,f)),this._pt=new jn(this._pt,x?M:o,y,h,(m?Ro(h,m+d):d)-h,!x&&(f==="px"||y==="zIndex")&&n.autoRound!==!1?TP:qy),this._pt.u=f||0,x&&R!==c?(this._pt.b=u,this._pt.e=R,this._pt.r=bP):g!==f&&f!=="%"&&(this._pt.b=u,this._pt.r=MP);else if(y in o)UP.call(this,t,y,u,m?m+c:c);else if(y in t)this.add(t,y,u||t[y],m?m+c:c,s,r);else if(y!=="parseTransform"){Nm(y,c);continue}x||(y in o?b.push(y,0,o[y]):typeof t[y]=="function"?b.push(y,2,t[y]()):b.push(y,1,u||t[y])),a.push(y)}}_&&Xy(this)},render:function(t,n){if(n.tween._time||!Qy())for(var i=n._pt;i;)i.r(t,i.d),i=i._next;else n.styles.revert()},get:Ur,aliases:nr,getSetter:function(t,n,i){var s=nr[n];return s&&s.indexOf(",")<0&&(n=s),n in Ir&&n!==hi&&(t._gsap.x||Ur(t,"x"))?i&&mw===i?n==="scale"?RP:wP:(mw=i||{})&&(n==="scale"?CP:DP):t.style&&!Dm(t.style[n])?EP:~n.indexOf("-")?AP:Im(t,n)},core:{_removeProperty:Oa,_getMatrix:$y}};Gn.utils.checkPrefix=Su;Gn.core.getStyleSaver=ww;(function(e,t,n,i){var s=Qn(e+","+t+","+n,function(r){Ir[r]=1});Qn(t,function(r){ci.units[r]="deg",Nw[r]=1}),nr[s[13]]=e+","+t,Qn(i,function(r){var a=r.split(":");nr[a[1]]=s[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Qn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(e){ci.units[e]="px"});Gn.registerPlugin(tx);var Uo=Gn.registerPlugin(tx)||Gn,B4=Uo.core.Tween;var Ui={cover:{band:"BELGIAN CAFE \xB7 CHICAGO FRENCH MARKET",title:["BILLAL'S","CAFE"],sub:"Menu Book \u2014 cr\xEApes, Li\xE8ge waffles, baguette sandwiches, pastries & espresso.",img:"https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=900&q=80&auto=format&fit=crop"},welcome:{kick:"WELCOME",title:["BONJOUR,","CHICAGO."],text:"A Belgian cafe inside the French Market \u2014 made to order at Space #14, for carryout, curbside pickup and catering.",steps:[["Pick your page","Cr\xEApes, waffles, baguettes or drinks \u2014 everything is arranged by section in this book."],["Order your way","WhatsApp us, or order ahead on Toast and DoorDash."],["Collect at Space #14","131 N Clinton St, Chicago, IL 60661 \u2014 inside Chicago French Market."]]},sections:[{tab:"Cr\xEApes",kick:"SECTION 01",title:["CR\xCAPES"],img:"https://images.unsplash.com/photo-1519676867240-f03562e64548?w=900&q=80&auto=format&fit=crop",dishes:[["Nutella Cr\xEApe","Folded cr\xEApe with Nutella.",""],["Apricot Cr\xEApe","Folded cr\xEApe with apricot.",""],["Apple Caramel Cr\xEApe","Apple and caramel, folded warm.",""],["Strawberry-Banana Cr\xE8me Br\xFBl\xE9e Cr\xEApe","Strawberry, banana and cr\xE8me br\xFBl\xE9e in one cr\xEApe.",""]]},{tab:"Waffles",kick:"SECTION 02",title:["LI\xC8GE WAFFLES","& PASTRIES"],img:"https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=900&h=620&q=80&auto=format&fit=crop&crop=bottom",dishes:[["Plain Li\xE8ge Waffle","The Belgian classic, plain and warm.","$8.00"],["Pastries","Fresh pastries at the counter \u2014 ask what came out of the oven today.",""]]},{tab:"Baguettes",kick:"SECTION 03",title:["BAGUETTES","& SAVOURY"],img:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900&q=80&auto=format&fit=crop",dishes:[["Croque Monsieur","The French grilled ham-and-cheese classic.","$8.50"],["Le Dagobert Baguette","Our signature baguette sandwich.",""],["Spicy Tuna Baguette","Baguette with spicy tuna.",""]]},{tab:"Drinks",kick:"SECTION 04",title:["COFFEE","& DRINKS"],img:"https://images.unsplash.com/photo-1541167760496-1628856ab772?w=900&q=80&auto=format&fit=crop",dishes:[["Latte Br\xFBl\xE9","Our br\xFBl\xE9e latte.",""],["Espresso","Straight, strong, Belgian cafe style.",""],["Moroccan Mint Tea","Fresh mint tea, poured hot.",""],["Fresh Orange Juice","Squeezed fresh.",""]]}],visit:{kick:"VISIT",title:["FIND US."],address:["Space #14, 131 N Clinton St","Chicago, IL 60661","Inside Chicago French Market"],hours:[["Monday \u2013 Friday","7:30 AM \u2013 7 PM"],["Saturday","9 AM \u2013 4 PM"],["Sunday","Closed"]]},back:{title:"MERCI.",text:"See you at Space #14 \u2014 Chicago French Market."}},Ba=[{type:"cover"},{type:"welcome"},...Ui.sections.map(e=>({type:"section",s:e})),{type:"visit"},{type:"back"}],GP=[{label:"Cover",page:0},...Ui.sections.map((e,t)=>({label:e.tab,page:t+2})),{label:"Visit",page:6}],Vn=1024,za=1420,de={paper:"#f8f2e4",ink:"#26221d",muted:"#6f675c",red:"#ce171e",red2:"#a51117",char:"#242324",cream:"#f4ecdc",line:"#d8cbb2"};function Ia(e,t,n,i,s,r){let a=t.split(" "),o="",l=i;for(let u of a){let c=o?o+" "+u:u;e.measureText(c).width>s&&o?(e.fillText(o,n,l),o=u,l+=r):o=c}return o&&e.fillText(o,n,l),l+r}function ex(e,t,n,i,s,r){if(!t){e.fillStyle="#3a332a",e.fillRect(n,i,s,r);return}let a=Math.max(s/t.width,r/t.height),o=t.width*a,l=t.height*a;e.save(),e.beginPath(),e.rect(n,i,s,r),e.clip(),e.drawImage(t,n+(s-o)/2,i+(r-l)/2,o,l),e.restore()}function Pa(e,t,n,i,s,r){e.save(),e.translate(n,i),e.transform(1,0,-.12,1,0,0),e.font=`${s}px Anton, sans-serif`,e.fillStyle=r,e.fillText(t,0,0),e.restore()}function VP(e,t){e.fillStyle=de.paper,e.fillRect(0,0,Vn,za);let n=e.createLinearGradient(t==="left"?Vn:0,0,t==="left"?Vn-150:150,0);n.addColorStop(0,"rgba(80,60,25,.28)"),n.addColorStop(1,"rgba(80,60,25,0)"),e.fillStyle=n,e.fillRect(0,0,Vn,za)}function Lh(e,t,n){e.font="700 26px Roboto",e.fillStyle="#a3937a",e.textAlign=n==="left"?"left":"right",e.fillText(`${t+1} / ${Ba.length}`,n==="left"?64:Vn-64,za-48),e.textAlign="left"}function kP(e,t,n){let i=document.createElement("canvas");i.width=Vn,i.height=za;let s=i.getContext("2d"),r=Ba[e];if(r.type==="cover")return s.fillStyle=de.char,s.fillRect(0,0,Vn,za),s.fillStyle=de.red,s.fillRect(0,0,Vn,86),s.font="700 27px Roboto",s.fillStyle="#fff",s.fillText(Ui.cover.band,56,56),Pa(s,Ui.cover.title[0],56,330,158,de.cream),Pa(s,Ui.cover.title[1],56,478,158,de.red),s.font="36px Roboto",s.fillStyle="#b9b6b7",Ia(s,Ui.cover.sub,60,570,860,52),ex(s,n.cover,0,za-520,Vn,520),Lh(s,e,t),i;if(r.type==="back")return s.fillStyle=de.red2,s.fillRect(0,0,Vn,za),s.font="700 28px Roboto",s.fillStyle="#fff",s.fillText("BILLAL'S CAFE",64,300),Pa(s,Ui.back.title,60,470,170,"#fff"),s.font="38px Roboto",Ia(s,Ui.back.text,64,570,820,56),Lh(s,e,t),i;if(VP(s,t),r.type==="welcome"){let l=Ui.welcome;s.font="700 28px Roboto",s.fillStyle=de.red,s.fillText(l.kick,64,110),l.title.forEach((c,d)=>Pa(s,c,60,225+d*118,112,de.ink)),s.font="38px Roboto",s.fillStyle=de.ink;let u=Ia(s,l.text,64,520,880,56)+50;return l.steps.forEach((c,d)=>{Pa(s,"0"+(d+1),60,u+8,54,de.red),s.font="700 38px Roboto",s.fillStyle=de.ink,s.fillText(c[0],170,u),s.font="34px Roboto",s.fillStyle=de.muted,u=Ia(s,c[1],170,u+52,790,48)+56}),Lh(s,e,t),i}if(r.type==="visit"){let l=Ui.visit;s.font="700 28px Roboto",s.fillStyle=de.red,s.fillText(l.kick,64,110),Pa(s,l.title[0],60,235,118,de.ink),s.font="40px Roboto",s.fillStyle=de.ink,l.address.forEach((c,d)=>s.fillText(c,64,350+d*58));let u=620;return l.hours.forEach(c=>{s.font="38px Roboto",s.fillStyle=de.ink,s.fillText(c[0],64,u),s.font="700 38px Roboto",s.textAlign="right",s.fillText(c[1],Vn-64,u),s.textAlign="left",s.strokeStyle=de.line,s.setLineDash([6,8]),s.beginPath(),s.moveTo(64,u+26),s.lineTo(Vn-64,u+26),s.stroke(),u+=104}),s.font="700 30px Roboto",s.fillStyle=de.red2,s.fillText("ORDER: WHATSAPP \xB7 TOAST \xB7 DOORDASH",64,u+40),s.font="32px Roboto",s.fillStyle=de.muted,Ia(s,"elhayanibillal1510@gmail.com \xB7 +1 (323) 377-6150 \xB7 Carryout, curbside ordering & catering.",64,u+110,880,48),Lh(s,e,t),i}let a=r.s;ex(s,n[a.tab],56,40,Vn-112,315),s.font="700 27px Roboto",s.fillStyle=de.red,s.fillText(a.kick,64,425),a.title.forEach((l,u)=>Pa(s,l,60,525+u*98,96,de.ink));let o=525+a.title.length*98+42;return a.dishes.forEach(l=>{s.font="700 47px Roboto",s.fillStyle=de.ink;let u=Math.min(s.measureText(l[0]).width,760);s.measureText(l[0]).width>760?o=Ia(s,l[0],64,o,760,50)-6:s.fillText(l[0],64,o),l[2]&&(s.font="44px Anton",s.fillStyle=de.red2,s.textAlign="right",s.fillText(l[2],Vn-64,o),s.textAlign="left"),s.strokeStyle="#c3b28d",s.setLineDash([2,9]),s.lineWidth=3,s.beginPath(),s.moveTo(74+u,o-12),s.lineTo(Vn-(l[2]?190:80),o-12),s.stroke(),s.setLineDash([]),s.font="37px Roboto",s.fillStyle=de.muted,o=Ia(s,l[1],64,o+54,880,46)+20,s.strokeStyle=de.line,s.setLineDash([6,8]),s.lineWidth=2,s.beginPath(),s.moveTo(64,o-16),s.lineTo(Vn-64,o-16),s.stroke(),s.setLineDash([]),o+=22}),a.dishes.length<3&&(s.save(),s.translate(64,o+10),s.rotate(-.026),s.strokeStyle=de.red,s.lineWidth=4,s.strokeRect(0,0,760,150),Pa(s,"MADE TO ORDER",34,72,52,de.red2),s.font="30px Roboto",s.fillStyle=de.muted,s.fillText("Warm from the iron at Space #14.",34,120),s.restore(),o+=210),s.font="29px Roboto",s.fillStyle=de.muted,Ia(s,"Prices shown where published \u2014 ask at the counter for today's full menu.",64,Math.max(o+20,za-150),880,40),Lh(s,e,t),i}function zm(e){return new Promise(t=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e})}var is=2.2,Mu=3.05,nx=class{constructor(t,n,i,s){this.mobile=!1,this.cur=0,this.busy=!1,this.textures=n,this.plateTextures=s||[],this.renderer=new gm({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ep,t.appendChild(this.renderer.domElement),this.scene=new zc,this.camera=new Bn(38,1,.1,60),this.scene.add(new nh(16773855,1.15));let r=new eh(16777215,2.2);r.position.set(3.5,5,7),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),this.scene.add(r);let a=new $c(16757626,12,20);a.position.set(-4,2,4),this.scene.add(a);let o=new qe(new Rr(30,16),new Jc({opacity:.42}));o.rotation.x=-Math.PI/2,o.position.y=-1.78,o.receiveShadow=!0,this.scene.add(o),this.book=new vs,this.book.rotation.x=-.07,this.scene.add(this.book);let l=new Ri({color:2761504,roughness:.62,metalness:.05}),u=new Ri({color:15195072,roughness:.95});this.leftParts=[],[-1,1].forEach(y=>{let g=new qe(new qs(is+.1,Mu+.1,.07),l);g.position.set(y*(is/2+.015),0,-.1),g.castShadow=!0,this.book.add(g),y<0&&this.leftParts.push(g);let f=new qe(new qs(is-.03,Mu-.04,.09),u);f.position.set(y*(is/2),0,-.045),this.book.add(f),y<0&&this.leftParts.push(f);for(let m=0;m<5;m++){let x=new qe(new qs(.012,Mu-.06,.012),new eu({color:13352348}));x.position.set(y*(is-.01),0,-.075+m*.018),this.book.add(x),y<0&&this.leftParts.push(x)}});let c=new qe(new qc(.085,.085,Mu+.1,24),new Ri({color:8196117,roughness:.55}));c.position.set(0,0,-.09),this.book.add(c);let d=y=>{let g=new qe(new Rr(is,Mu),new Ri({roughness:.92}));return g.position.set(y*is/2,0,.012),g.receiveShadow=!0,this.book.add(g),g};this.leftPage=d(-1),this.rightPage=d(1);let h=new Rr(is,Mu,56,1);h.translate(is/2,0,0),this.sheetGeo=h,this.sheetBase=h.attributes.position.array.slice(),this.sheetFront=new qe(h,new Ri({side:Zs,roughness:.92})),this.sheetBack=new qe(h,new Ri({side:An,roughness:.92})),this.sheetFront.castShadow=!0,this.sheet=new vs,this.sheet.add(this.sheetFront,this.sheetBack),this.sheet.visible=!1,this.book.add(this.sheet),this.plates=[];let p=[[0,0],[.34,0],[.44,.035],[.56,.1],[.62,.16],[.58,.17],[.44,.09],[.32,.055],[0,.05]].map(y=>new It(y[0],y[1]));[[-2.38,1.46],[2.38,-1.46],[-2.38,-1.46],[2.38,1.46]].forEach((y,g)=>{let f=new vs,m=new qe(new Yc(p,48),new Ri({color:16117730,roughness:.32,metalness:.04,side:ji}));m.castShadow=!0,f.add(m);let x=new qe(new Wc(.46,48),new Ri({roughness:.85}));x.rotation.x=-Math.PI/2,x.position.y=.075,f.add(x);let S=new qe(new Zc(.6,.022,12,64),new Ri({color:13506334,roughness:.4}));S.rotation.x=Math.PI/2,S.position.y=.16,f.add(S),f.position.set(y[0],y[1],.55),f.scale.setScalar(.82),f.rotation.x=.62,f.rotation.z=g%2?.2:-.2,f.userData={food:x,baseY:y[1],phase:g*1.7},this.scene.add(f),this.plates.push(f)}),this.setPlates(0,!0),this.mouse={x:0,y:0},this.clock=new ih,this.resize=y=>{let g=y.clientWidth,f=y.clientHeight;this.renderer.setSize(g,f),this.camera.aspect=g/f;let m=5.85,S=4.05/2/Math.tan(cm.degToRad(this.camera.fov/2)),M=m/2/(Math.tan(cm.degToRad(this.camera.fov/2))*this.camera.aspect);this.camera.position.set(0,.25,Math.max(S,M)+.4),this.camera.lookAt(0,0,0),this.camera.updateProjectionMatrix()},this.setSpread(0);let v=()=>{requestAnimationFrame(v);let y=this.clock.getElapsedTime();this.book.position.y=Math.sin(y*.9)*.035,this.book.rotation.y+=(this.mouse.x*.14-this.book.rotation.y)*.05,this.book.rotation.x+=(-.07+this.mouse.y*.05-this.book.rotation.x)*.05,this.plates.forEach((g,f)=>{g.position.y=g.userData.baseY+Math.sin(y*1.25+g.userData.phase)*.07,g.rotation.z=(f%2?.2:-.2)+Math.sin(y*.8+g.userData.phase)*.08}),this.renderer.render(this.scene,this.camera)};v()}tex(t,n){return this.textures[t][n]}setPlates(t,n){let i=this.plateTextures[t];i&&this.plates.forEach((s,r)=>{let a=i[r%i.length];if(a){if(n){s.userData.food.material.map=a,s.userData.food.material.needsUpdate=!0;return}Uo.to(s.rotation,{y:"+="+Math.PI*2,duration:1.05,ease:"power2.inOut",delay:r*.07}),Uo.to(s.scale,{x:.58,y:.58,z:.58,duration:.42,ease:"power2.in",delay:r*.07,onComplete:()=>{s.userData.food.material.map=a,s.userData.food.material.needsUpdate=!0,Uo.to(s.scale,{x:.82,y:.82,z:.82,duration:.55,ease:"back.out(1.8)"})}})}})}setSpread(t){this.cur=t,this.sheet.visible=!1,this.leftParts.forEach(n=>n.visible=!0),this.setPlates(Math.floor(t/2)),this.mobile?(this.book.position.x=-is/2,this.leftPage.visible=!1,this.rightPage.material.map=this.tex(t,"right")):(this.book.position.x=0,this.leftPage.visible=!0,this.leftPage.material.map=this.tex(t,"left"),this.rightPage.material.map=this.tex(t+1,"right")),this.leftPage.material.needsUpdate=!0,this.rightPage.material.needsUpdate=!0}bend(t,n){let i=n>0?t*Math.PI:Math.PI*(1-t),r=(n>0?1:-1)*.95*Math.sin(Math.PI*t)/is,a=this.sheetGeo.attributes.position;for(let o=0;o<a.count;o++){let l=this.sheetBase[o*3],u=this.sheetBase[o*3+1],c=l/is,d,h;Math.abs(r)<1e-4?(d=l*Math.cos(i),h=l*Math.sin(i)):(d=(Math.sin(i)-Math.sin(i-r*l))/r,h=(Math.cos(i-r*l)-Math.cos(i))/r),h+=.07*Math.sin(Math.PI*t)*Math.sin(Math.PI*c),a.setXYZ(o,d,u,h)}a.needsUpdate=!0,this.sheetGeo.computeVertexNormals(),this.sheet.position.z=.03+.05*Math.sin(Math.PI*t)}prepareFlip(t,n){this.sheet.visible=!0;let i=(s,r)=>{let a=this.tex(s,r).clone();a.wrapS=Zl,a.repeat.x=-1,a.needsUpdate=!0,this.sheetBack.material.map=a,this.sheetBack.material.needsUpdate=!0};this.mobile?n>0?(this.rightPage.material.map=this.tex(t,"right"),this.sheetFront.material.map=this.tex(this.cur,"right"),i(t,"left")):(this.sheetFront.material.map=this.tex(t,"right"),i(t,"left")):n>0?(this.rightPage.material.map=this.tex(t+1,"right"),this.sheetFront.material.map=this.tex(this.cur+1,"right"),i(t,"left")):(this.leftPage.material.map=this.tex(t,"left"),this.sheetFront.material.map=this.tex(t+1,"right"),i(this.cur,"left")),this.sheetFront.material.needsUpdate=!0,this.rightPage.material.needsUpdate=!0,this.leftPage.material.needsUpdate=!0,this.bend(0,n)}flipTo(t,n,i){if(this.busy||t===this.cur)return;this.busy=!0,this.prepareFlip(t,n);let s={p:0};Uo.to(s,{p:1,duration:1.25,ease:"power2.inOut",onUpdate:()=>this.bend(s.p,n),onComplete:()=>{this.busy=!1,this.setSpread(t),i&&i()}})}dragFlip(t,n){return this.busy?null:(this.busy=!0,this.prepareFlip(t,n),{p:0,set:i=>this.bend(i,n),finish:(i,s)=>{let r={p:this._dp||0};Uo.to(r,{p:i?1:0,duration:.55,ease:"power2.out",onUpdate:()=>this.bend(r.p,n),onComplete:()=>{this.busy=!1,this.setSpread(i?t:this.cur),s&&s(i)}})}})}};function XP(){let e=(0,Ut.useRef)(null),t=(0,Ut.useRef)(null),n=(0,Ut.useRef)(null),[i,s]=(0,Ut.useState)(0),[r,a]=(0,Ut.useState)(!1),[o,l]=(0,Ut.useState)(!1),[u]=(0,Ut.useState)(!1),c=u?1:2,d=u?Ba.length-1:Ba.length-2;(0,Ut.useEffect)(()=>{let f=!1,m=setTimeout(()=>{r||l(!0)},9e3);return(async()=>{try{await Promise.race([Promise.all([document.fonts.load("100px Anton"),document.fonts.load("700 40px Roboto")]),new Promise(R=>setTimeout(R,2500))]);let x={cover:await zm(Ui.cover.img),pastry:await zm("https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=700&q=80&auto=format&fit=crop"),orange:await zm("https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700&q=80&auto=format&fit=crop")};for(let R of Ui.sections)x[R.tab]=await zm(R.img);if(f)return;let S=Ba.map((R,w)=>({left:null,right:null}));Ba.forEach((R,w)=>{["left","right"].forEach(L=>{let U=new nu(kP(w,L,x));U.colorSpace=Pn,U.anisotropy=8,S[w][L]=U})});let M=R=>{let w=document.createElement("canvas");w.width=w.height=512;let L=w.getContext("2d");L.beginPath(),L.arc(256,256,256,0,7),L.clip(),ex(L,R,0,0,512,512);let U=new nu(w);return U.colorSpace=Pn,U},T=[[M(x.cover),M(x.Drinks)],[M(x.Cr\u00EApes),M(x.Waffles)],[M(x.Baguettes),M(x.Drinks)],[M(x.pastry),M(x.orange)]],_=new nx(e.current,S,u,T);t.current=_,_.resize(e.current),a(!0),clearTimeout(m);let b=new ResizeObserver(()=>_.resize(e.current));b.observe(e.current),t.current._ro=b}catch(x){console.error(x),l(!0)}})(),()=>{f=!0,clearTimeout(m)}},[]),(0,Ut.useEffect)(()=>{let f=t.current;if(!f||!r)return;f.mobile=u;let m=u?i:Math.floor(i/2)*2;m!==i&&s(m),f.setSpread(m),f.resize(e.current)},[u,r]);let h=(0,Ut.useCallback)(f=>{let m=t.current;if(!m||m.busy)return;let x=i+f*c;x<0||x>d||m.flipTo(x,f,()=>s(x))},[i,c,d]),p=f=>{let m=t.current;if(!m||m.busy)return;let x=u?f:Math.floor(f/2)*2;x!==i&&(Math.abs(x-i)===c?m.flipTo(x,x>i?1:-1,()=>s(x)):(m.setSpread(x),s(x)))};(0,Ut.useEffect)(()=>{let f=m=>{m.key==="ArrowRight"&&h(1),m.key==="ArrowLeft"&&h(-1)};return addEventListener("keydown",f),()=>removeEventListener("keydown",f)},[h]);let v=f=>{n.current={x:f.clientX,flip:null,target:null,dir:0}},y=f=>{let m=t.current;m&&(m.mouse.x=(f.clientX/innerWidth-.5)*2,m.mouse.y=(f.clientY/innerHeight-.5)*2);let x=n.current;if(!x||!m)return;let S=f.clientX-x.x;if(!x.flip&&Math.abs(S)>24){let M=S<0?1:-1,T=i+M*c;if(T<0||T>d)return;x.dir=M,x.target=T,x.flip=m.dragFlip(T,M)}if(x.flip){let M=Math.min(1,Math.abs(S)/320);m._dp=M,x.flip.set(M),x.p=M}},g=()=>{let f=n.current;n.current=null,f&&f.flip&&f.flip.finish((f.p||0)>.32,m=>{m&&s(f.target)})};return Ut.default.createElement("div",null,Ut.default.createElement("header",{className:"top"},Ut.default.createElement("div",{className:"brand"},"BILLAL'S ",Ut.default.createElement("b",null,"CAFE")),Ut.default.createElement("a",{className:"pill",href:"https://wa.me/13233776150",target:"_blank",rel:"noopener"},"WhatsApp order")),Ut.default.createElement("div",{className:"head"},Ut.default.createElement("h1",null,"The ",Ut.default.createElement("span",null,"Menu")),Ut.default.createElement("p",{className:"sub"},"Belgian cr\xEApes, Li\xE8ge waffles, baguettes, pastries & espresso \u2014 inside Chicago French Market, Space #14. Drag the page to flip the book.")),Ut.default.createElement("nav",{className:"tabs"},GP.map(f=>Ut.default.createElement("button",{key:f.label,className:"tab"+((u?f.page===i:f.page===i||f.page===i+1)?" on":""),onClick:()=>p(f.page)},f.label))),Ut.default.createElement("main",{className:"stage"},Ut.default.createElement("div",{className:"book3d",ref:e,onPointerDown:v,onPointerMove:y,onPointerUp:g,onPointerLeave:g,role:"img","aria-label":"Billal's Cafe menu book \u2014 drag or use arrows to turn pages"},!r&&!o&&Ut.default.createElement("div",{className:"loading"},"Opening the book\u2026")),o&&Ut.default.createElement("div",{className:"fallback"},Ui.sections.map(f=>Ut.default.createElement("section",{key:f.tab},Ut.default.createElement("h2",null,f.tab),f.dishes.map(m=>Ut.default.createElement("p",{key:m[0]},Ut.default.createElement("b",null,m[0]),m[2]?" \u2014 "+m[2]:"",Ut.default.createElement("br",null),Ut.default.createElement("span",null,m[1])))))),Ut.default.createElement("div",{className:"controls"},Ut.default.createElement("button",{className:"nav","aria-label":"Previous page",disabled:i<=0,onClick:()=>h(-1)},"\u2039"),Ut.default.createElement("div",{className:"count"},u?`Page ${i+1} / ${Ba.length}`:`Spread ${i/2+1} / ${Ba.length/2}`),Ut.default.createElement("button",{className:"nav","aria-label":"Next page",disabled:i>=d,onClick:()=>h(1)},"\u203A")),Ut.default.createElement("div",{className:"orderbar"},Ut.default.createElement("a",{className:"btn red",href:"https://wa.me/13233776150",target:"_blank",rel:"noopener"},"WhatsApp"),Ut.default.createElement("a",{className:"btn",href:"https://toast.app/r/billal-s-cafe-131-north-clinton-street-space-14",target:"_blank",rel:"noopener"},"Toast"),Ut.default.createElement("a",{className:"btn",href:"https://www.doordash.com/store/billals-cafe-53106047/",target:"_blank",rel:"noopener"},"DoorDash"),Ut.default.createElement("a",{className:"btn",href:"https://www.google.com/maps/search/?api=1&query=Billal%27s+Cafe+131+N+Clinton+St+Chicago+IL+60661",target:"_blank",rel:"noopener"},"Directions")),Ut.default.createElement("p",{className:"hint"},"Drag the page, tap a section, or use arrows \u2014 every page flips in 3D")))}(0,Uw.createRoot)(document.getElementById("root")).render(Ut.default.createElement(XP,null));})();
/*! Bundled license information:

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
