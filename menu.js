(()=>{var Bw=Object.create;var ux=Object.defineProperty;var zw=Object.getOwnPropertyDescriptor;var Fw=Object.getOwnPropertyNames;var Hw=Object.getPrototypeOf,Gw=Object.prototype.hasOwnProperty;var Br=(e,t)=>()=>{try{return t||e((t={exports:{}}).exports,t),t.exports}catch(n){throw t=0,n}};var Vw=(e,t,n,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of Fw(t))!Gw.call(e,s)&&s!==n&&ux(e,s,{get:()=>t[s],enumerable:!(i=zw(t,s))||i.enumerable});return e};var cx=(e,t,n)=>(n=e!=null?Bw(Hw(e)):{},Vw(t||!e||!e.__esModule?ux(n,"default",{value:e,enumerable:!0}):n,e));var bx=Br(Bt=>{"use strict";var Fm=Symbol.for("react.transitional.element"),kw=Symbol.for("react.portal"),Xw=Symbol.for("react.fragment"),Ww=Symbol.for("react.strict_mode"),qw=Symbol.for("react.profiler"),Yw=Symbol.for("react.consumer"),Zw=Symbol.for("react.context"),Jw=Symbol.for("react.forward_ref"),Kw=Symbol.for("react.suspense"),Qw=Symbol.for("react.memo"),mx=Symbol.for("react.lazy"),jw=Symbol.for("react.activity"),$w=Symbol.for("react.view_transition"),hx=Symbol.iterator;function tR(e){return e===null||typeof e!="object"?null:(e=hx&&e[hx]||e["@@iterator"],typeof e=="function"?e:null)}var gx={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_x=Object.assign,vx={};function Io(e,t,n){this.props=e,this.context=t,this.refs=vx,this.updater=n||gx}Io.prototype.isReactComponent={};Io.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};Io.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function yx(){}yx.prototype=Io.prototype;function Hm(e,t,n){this.props=e,this.context=t,this.refs=vx,this.updater=n||gx}var Gm=Hm.prototype=new yx;Gm.constructor=Hm;_x(Gm,Io.prototype);Gm.isPureReactComponent=!0;var fx=Array.isArray;function zm(){}var Se={H:null,A:null,T:null,S:null},xx=Object.prototype.hasOwnProperty;function Vm(e,t,n){var i=n.ref;return{$$typeof:Fm,type:e,key:t,ref:i!==void 0?i:null,props:n}}function eR(e,t){return Vm(e.type,t,e.props)}function km(e){return typeof e=="object"&&e!==null&&e.$$typeof===Fm}function nR(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var dx=/\/+/g;function Bm(e,t){return typeof e=="object"&&e!==null&&e.key!=null?nR(""+e.key):t.toString(36)}function iR(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(zm,zm):(e.status="pending",e.then(function(t){e.status==="pending"&&(e.status="fulfilled",e.value=t)},function(t){e.status==="pending"&&(e.status="rejected",e.reason=t)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Uo(e,t,n,i,s){var r=typeof e;(r==="undefined"||r==="boolean")&&(e=null);var a=!1;if(e===null)a=!0;else switch(r){case"bigint":case"string":case"number":a=!0;break;case"object":switch(e.$$typeof){case Fm:case kw:a=!0;break;case mx:return a=e._init,Uo(a(e._payload),t,n,i,s)}}if(a)return s=s(e),a=i===""?"."+Bm(e,0):i,fx(s)?(n="",a!=null&&(n=a.replace(dx,"$&/")+"/"),Uo(s,t,n,"",function(u){return u})):s!=null&&(km(s)&&(s=eR(s,n+(s.key==null||e&&e.key===s.key?"":(""+s.key).replace(dx,"$&/")+"/")+a)),t.push(s)),1;a=0;var o=i===""?".":i+":";if(fx(e))for(var l=0;l<e.length;l++)i=e[l],r=o+Bm(i,l),a+=Uo(i,t,n,r,s);else if(l=tR(e),typeof l=="function")for(e=l.call(e),l=0;!(i=e.next()).done;)i=i.value,r=o+Bm(i,l++),a+=Uo(i,t,n,r,s);else if(r==="object"){if(typeof e.then=="function")return Uo(iR(e),t,n,i,s);throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return a}function Nh(e,t,n){if(e==null)return e;var i=[],s=0;return Uo(e,i,"","",function(r){return t.call(n,r,s++)}),i}function sR(e){if(e._status===-1){var t=e._result,n=t();n.then(function(i){(e._status===0||e._status===-1)&&(e._status=1,e._result=i,n.status===void 0&&(n.status="fulfilled",n.value=i))},function(i){(e._status===0||e._status===-1)&&(e._status=2,e._result=i,n.status===void 0&&(n.status="rejected",n.reason=i))}),e._status===-1&&(e._status=0,e._result=n)}if(e._status===1)return e._result.default;throw e._result}var px=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Sx(e){var t=Se.T,n={};n.types=t!==null?t.types:null,Se.T=n;try{var i=e(),s=Se.S;s!==null&&s(n,i),typeof i=="object"&&i!==null&&typeof i.then=="function"&&i.then(zm,px)}catch(r){px(r)}finally{t!==null&&n.types!==null&&(t.types=n.types),Se.T=t}}function Mx(e){var t=Se.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else Sx(Mx.bind(null,e))}var rR={map:Nh,forEach:function(e,t,n){Nh(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return Nh(e,function(){t++}),t},toArray:function(e){return Nh(e,function(t){return t})||[]},only:function(e){if(!km(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};Bt.Activity=jw;Bt.Children=rR;Bt.Component=Io;Bt.Fragment=Xw;Bt.Profiler=qw;Bt.PureComponent=Hm;Bt.StrictMode=Ww;Bt.Suspense=Kw;Bt.ViewTransition=$w;Bt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Se;Bt.__COMPILER_RUNTIME={__proto__:null,c:function(e){return Se.H.useMemoCache(e)}};Bt.addTransitionType=Mx;Bt.cache=function(e){return function(){return e.apply(null,arguments)}};Bt.cacheSignal=function(){return null};Bt.cloneElement=function(e,t,n){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var i=_x({},e.props),s=e.key;if(t!=null)for(r in t.key!==void 0&&(s=""+t.key),t)!xx.call(t,r)||r==="key"||r==="__self"||r==="__source"||r==="ref"&&t.ref===void 0||(i[r]=t[r]);var r=arguments.length-2;if(r===1)i.children=n;else if(1<r){for(var a=Array(r),o=0;o<r;o++)a[o]=arguments[o+2];i.children=a}return Vm(e.type,s,i)};Bt.createContext=function(e){return e={$$typeof:Zw,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:Yw,_context:e},e};Bt.createElement=function(e,t,n){var i,s={},r=null;if(t!=null)for(i in t.key!==void 0&&(r=""+t.key),t)xx.call(t,i)&&i!=="key"&&i!=="__self"&&i!=="__source"&&(s[i]=t[i]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var o=Array(a),l=0;l<a;l++)o[l]=arguments[l+2];s.children=o}if(e&&e.defaultProps)for(i in a=e.defaultProps,a)s[i]===void 0&&(s[i]=a[i]);return Vm(e,r,s)};Bt.createRef=function(){return{current:null}};Bt.forwardRef=function(e){return{$$typeof:Jw,render:e}};Bt.isValidElement=km;Bt.lazy=function(e){return{$$typeof:mx,_payload:{_status:-1,_result:e},_init:sR}};Bt.memo=function(e,t){return{$$typeof:Qw,type:e,compare:t===void 0?null:t}};Bt.startTransition=Sx;Bt.unstable_useCacheRefresh=function(){return Se.H.useCacheRefresh()};Bt.use=function(e){return Se.H.use(e)};Bt.useActionState=function(e,t,n){return Se.H.useActionState(e,t,n)};Bt.useCallback=function(e,t){return Se.H.useCallback(e,t)};Bt.useContext=function(e){return Se.H.useContext(e)};Bt.useDebugValue=function(){};Bt.useDeferredValue=function(e,t){return Se.H.useDeferredValue(e,t)};Bt.useEffect=function(e,t){return Se.H.useEffect(e,t)};Bt.useEffectEvent=function(e){return Se.H.useEffectEvent(e)};Bt.useId=function(){return Se.H.useId()};Bt.useImperativeHandle=function(e,t,n){return Se.H.useImperativeHandle(e,t,n)};Bt.useInsertionEffect=function(e,t){return Se.H.useInsertionEffect(e,t)};Bt.useLayoutEffect=function(e,t){return Se.H.useLayoutEffect(e,t)};Bt.useMemo=function(e,t){return Se.H.useMemo(e,t)};Bt.useOptimistic=function(e,t){return Se.H.useOptimistic(e,t)};Bt.useReducer=function(e,t,n){return Se.H.useReducer(e,t,n)};Bt.useRef=function(e){return Se.H.useRef(e)};Bt.useState=function(e){return Se.H.useState(e)};Bt.useSyncExternalStore=function(e,t,n){return Se.H.useSyncExternalStore(e,t,n)};Bt.useTransition=function(){return Se.H.useTransition()};Bt.version="19.3.1"});var Lh=Br((XP,Tx)=>{"use strict";Tx.exports=bx()});var Ux=Br(Le=>{"use strict";function Ym(e,t){var n=e.length;e.push(t);t:for(;0<n;){var i=n-1>>>1,s=e[i];if(0<Oh(s,t))e[i]=t,e[n]=s,n=i;else break t}}function ys(e){return e.length===0?null:e[0]}function Ih(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;t:for(var i=0,s=e.length,r=s>>>1;i<r;){var a=2*(i+1)-1,o=e[a],l=a+1,u=e[l];if(0>Oh(o,n))l<s&&0>Oh(u,o)?(e[i]=u,e[l]=n,i=l):(e[i]=o,e[a]=n,i=a);else if(l<s&&0>Oh(u,n))e[i]=u,e[l]=n,i=l;else break t}}return t}function Oh(e,t){var n=e.sortIndex-t.sortIndex;return n!==0?n:e.id-t.id}Le.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Ex=performance,Le.unstable_now=function(){return Ex.now()}):(Xm=Date,Ax=Xm.now(),Le.unstable_now=function(){return Xm.now()-Ax});var Ex,Xm,Ax,nr=[],zr=[],aR=1,zi=null,Dn=3,Zm=!1,Mu=!1,bu=!1,Jm=!1,Cx=typeof setTimeout=="function"?setTimeout:null,Dx=typeof clearTimeout=="function"?clearTimeout:null,wx=typeof setImmediate<"u"?setImmediate:null;function Uh(e){for(var t=ys(zr);t!==null;){if(t.callback===null)Ih(zr);else if(t.startTime<=e)Ih(zr),t.sortIndex=t.expirationTime,Ym(nr,t);else break;t=ys(zr)}}function Km(e){if(bu=!1,Uh(e),!Mu)if(ys(nr)!==null)Mu=!0,Bo||(Bo=!0,Po());else{var t=ys(zr);t!==null&&Qm(Km,t.startTime-e)}}var Bo=!1,Tu=-1,Nx=5,Lx=-1;function Ox(){return Jm?!0:!(Le.unstable_now()-Lx<Nx)}function Wm(){if(Jm=!1,Bo){var e=Le.unstable_now();Lx=e;var t=!0;try{t:{Mu=!1,bu&&(bu=!1,Dx(Tu),Tu=-1),Zm=!0;var n=Dn;try{e:{for(Uh(e),zi=ys(nr);zi!==null&&!(zi.expirationTime>e&&Ox());){var i=zi.callback;if(typeof i=="function"){zi.callback=null,Dn=zi.priorityLevel;var s=i(zi.expirationTime<=e);if(e=Le.unstable_now(),typeof s=="function"){zi.callback=s,Uh(e),t=!0;break e}zi===ys(nr)&&Ih(nr),Uh(e)}else Ih(nr);zi=ys(nr)}if(zi!==null)t=!0;else{var r=ys(zr);r!==null&&Qm(Km,r.startTime-e),t=!1}}break t}finally{zi=null,Dn=n,Zm=!1}t=void 0}}finally{t?Po():Bo=!1}}}var Po;typeof wx=="function"?Po=function(){wx(Wm)}:typeof MessageChannel<"u"?(qm=new MessageChannel,Rx=qm.port2,qm.port1.onmessage=Wm,Po=function(){Rx.postMessage(null)}):Po=function(){Cx(Wm,0)};var qm,Rx;function Qm(e,t){Tu=Cx(function(){e(Le.unstable_now())},t)}Le.unstable_IdlePriority=5;Le.unstable_ImmediatePriority=1;Le.unstable_LowPriority=4;Le.unstable_NormalPriority=3;Le.unstable_Profiling=null;Le.unstable_UserBlockingPriority=2;Le.unstable_cancelCallback=function(e){e.callback=null};Le.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Nx=0<e?Math.floor(1e3/e):5};Le.unstable_getCurrentPriorityLevel=function(){return Dn};Le.unstable_next=function(e){switch(Dn){case 1:case 2:case 3:var t=3;break;default:t=Dn}var n=Dn;Dn=t;try{return e()}finally{Dn=n}};Le.unstable_requestPaint=function(){Jm=!0};Le.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=Dn;Dn=e;try{return t()}finally{Dn=n}};Le.unstable_scheduleCallback=function(e,t,n){var i=Le.unstable_now();switch(typeof n=="object"&&n!==null?(n=n.delay,n=typeof n=="number"&&0<n?i+n:i):n=i,e){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=n+s,e={id:aR++,callback:t,priorityLevel:e,startTime:n,expirationTime:s,sortIndex:-1},n>i?(e.sortIndex=n,Ym(zr,e),ys(nr)===null&&e===ys(zr)&&(bu?(Dx(Tu),Tu=-1):bu=!0,Qm(Km,n-i))):(e.sortIndex=s,Ym(nr,e),Mu||Zm||(Mu=!0,Bo||(Bo=!0,Po()))),e};Le.unstable_shouldYield=Ox;Le.unstable_wrapCallback=function(e){var t=Dn;return function(){var n=Dn;Dn=t;try{return e.apply(this,arguments)}finally{Dn=n}}}});var Px=Br((qP,Ix)=>{"use strict";Ix.exports=Ux()});var Fx=Br(Nn=>{"use strict";var oR=Lh();function zx(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Fr(){}var Vn={d:{f:Fr,r:function(){throw Error(zx(522))},D:Fr,C:Fr,L:Fr,m:Fr,X:Fr,S:Fr,M:Fr},p:0,findDOMNode:null},lR=Symbol.for("react.portal"),uR=Symbol.for("react.recoverable"),Bx=Symbol.for("react.optimistic_key");function cR(e,t,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:lR,key:i==null?null:i===Bx?Bx:""+i,children:e,containerInfo:t,implementation:n}}var Eu=oR.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Ph(e,t){if(e==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Vn;Nn.browser=function(e){return{$$typeof:uR,_reason:e}};Nn.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(zx(299));return cR(e,t,null,n)};Nn.flushSync=function(e){var t=Eu.T,n=Vn.p;try{if(Eu.T=null,Vn.p=2,e)return e()}finally{Eu.T=t,Vn.p=n,Vn.d.f()}};Nn.preconnect=function(e,t){typeof e=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Vn.d.C(e,t))};Nn.prefetchDNS=function(e){typeof e=="string"&&Vn.d.D(e)};Nn.preinit=function(e,t){if(typeof e=="string"&&t&&typeof t.as=="string"){var n=t.as,i=Ph(n,t.crossOrigin),s=typeof t.integrity=="string"?t.integrity:void 0,r=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;n==="style"?Vn.d.S(e,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:i,integrity:s,fetchPriority:r}):n==="script"&&Vn.d.X(e,{crossOrigin:i,integrity:s,fetchPriority:r,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Nn.preinitModule=function(e,t){if(typeof e=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var n=Ph(t.as,t.crossOrigin);Vn.d.M(e,{crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Vn.d.M(e)};Nn.preload=function(e,t){if(typeof e=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var n=t.as,i=Ph(n,t.crossOrigin);Vn.d.L(e,n,{crossOrigin:i,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Nn.preloadModule=function(e,t){if(typeof e=="string")if(t){var n=Ph(t.as,t.crossOrigin);Vn.d.m(e,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Vn.d.m(e)};Nn.requestFormReset=function(e){Vn.d.r(e)};Nn.unstable_batchedUpdates=function(e,t){return e(t)};Nn.useFormState=function(e,t,n){return Eu.H.useFormState(e,t,n)};Nn.useFormStatus=function(){return Eu.H.useHostTransitionStatus()};Nn.version="19.3.1"});var Vx=Br((ZP,Gx)=>{"use strict";function Hx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Hx)}catch(e){console.error(e)}}Hx(),Gx.exports=Fx()});var RT=Br(vd=>{"use strict";var an=Px(),wM=Lh(),hR=Vx();function j(e){var t="https://react.dev/errors/"+e;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function RM(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function fc(e){for(var t=e,n=t;n&&!n.alternate;)t=n,(t.flags&4098)!==0&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function CM(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function DM(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function kx(e){if(fc(e)!==e)throw Error(j(188))}function fR(e){var t=e.alternate;if(!t){if(t=fc(e),t===null)throw Error(j(188));return t!==e?null:e}for(var n=e,i=t;;){var s=n.return;if(s===null)break;var r=s.alternate;if(r===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===r.child){for(r=s.child;r;){if(r===n)return kx(s),e;if(r===i)return kx(s),t;r=r.sibling}throw Error(j(188))}if(n.return!==i.return)n=s,i=r;else{for(var a=!1,o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a){for(o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a)throw Error(j(189))}}if(n.alternate!==i)throw Error(j(190))}if(n.tag!==3)throw Error(j(188));return n.stateNode.current===n?e:t}function NM(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=NM(e),t!==null)return t;e=e.sibling}return null}function si(e,t,n,i,s,r){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,i,s,r)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&si(e.child,t,n,i,s,r))return!0;e=e.sibling}return!1}function lo(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Xx(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return t}function LM(e){var t=[null,null],n=lo(e);return n===null||OM(t,e,n.child,{foundSelf:!1}),t}function OM(e,t,n,i){for(;n!==null;){if(n===t)i.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(i.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&OM(e,t,n.child,i))return!0;n=n.sibling}return!1}function rn(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(j(559))}}var Xo=null,Cg=null;function dR(e,t,n){return e===n?!0:e===t?(Xo=e,!0):!1}function pR(e,t,n){return e===n?(Cg=e,!1):e===t?(Cg!==null&&(Xo=e),!0):!1}function Wx(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Dg(e,t,n){for(var i=0,s=e;s;s=n(s))i++;s=0;for(var r=t;r;r=n(r))s++;for(;0<i-s;)e=n(e),i--;for(;0<s-i;)t=n(t),s--;for(;i--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var ve=Object.assign,mR=Symbol.for("react.element"),Bh=Symbol.for("react.transitional.element"),Lu=Symbol.for("react.portal"),Wo=Symbol.for("react.fragment"),UM=Symbol.for("react.strict_mode"),Ng=Symbol.for("react.profiler"),IM=Symbol.for("react.consumer"),Es=Symbol.for("react.context"),H0=Symbol.for("react.forward_ref"),Lg=Symbol.for("react.suspense"),Og=Symbol.for("react.suspense_list"),G0=Symbol.for("react.memo"),kr=Symbol.for("react.lazy"),Ug=Symbol.for("react.activity"),gR=Symbol.for("react.legacy_hidden"),_R=Symbol.for("react.memo_cache_sentinel"),Ig=Symbol.for("react.view_transition"),vR=Symbol.for("react.recoverable"),qx=Symbol.iterator;function Au(e){return e===null||typeof e!="object"?null:(e=qx&&e[qx]||e["@@iterator"],typeof e=="function"?e:null)}var yR=Symbol.for("react.client.reference");function Pg(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===yR?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Wo:return"Fragment";case Ng:return"Profiler";case UM:return"StrictMode";case Lg:return"Suspense";case Og:return"SuspenseList";case Ug:return"Activity";case Ig:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case Lu:return"Portal";case Es:return e.displayName||"Context";case IM:return(e._context.displayName||"Context")+".Consumer";case H0:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case G0:return t=e.displayName||null,t!==null?t:Pg(e.type)||"Memo";case kr:t=e._payload,e=e._init;try{return Pg(e(t))}catch{}}return null}var Ou=Array.isArray,Ut=wM.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ae=hR.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ja={pending:!1,data:null,method:null,action:null},Bg=[],qo=-1;function Ls(e){return{current:e}}function Sn(e){0>qo||(e.current=Bg[qo],Bg[qo]=null,qo--)}function Te(e,t){qo++,Bg[qo]=e.current,e.current=t}var Cs=Ls(null),Ku=Ls(null),jr=Ls(null),Tf=Ls(null);function Ef(e,t){switch(Te(jr,t),Te(Ku,e),Te(Cs,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?aM(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=aM(t),e=iT(t,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Sn(Cs),Te(Cs,e)}function fl(){Sn(Cs),Sn(Ku),Sn(jr)}function zg(e){var t=e.memoizedState;t!==null&&(Ml._currentValue=t.memoizedState,Te(Tf,e)),t=Cs.current;var n=iT(t,e.type);t!==n&&(Te(Ku,e),Te(Cs,n))}function Af(e){Ku.current===e&&(Sn(Cs),Sn(Ku)),Tf.current===e&&(Sn(Tf),Ml._currentValue=Ja)}var jm,Yx;function Gr(e){if(jm===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);jm=t&&t[1]||"",Yx=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+jm+e+Yx}var $m=!1;function tg(e,t){if(!e||$m)return"";$m=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var i={DetermineComponentFrameRoot:function(){try{if(t){var f=function(){throw Error()};if(Object.defineProperty(f.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(f,[])}catch(v){var h=v}Reflect.construct(e,[],f)}else{try{f.call()}catch(v){h=v}f=!1;try{var d=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),f=!0,new e}finally{f&&(d!==void 0?Object.defineProperty(e.prototype,"props",d):delete e.prototype.props)}}}else{try{throw Error()}catch(v){h=v}(f=e())&&typeof f.catch=="function"&&f.catch(function(){})}}catch(v){if(v&&h&&typeof v.stack=="string")return[v.stack,h.stack]}return[null,null]}};i.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var s=Object.getOwnPropertyDescriptor(i.DetermineComponentFrameRoot,"name");s&&s.configurable&&Object.defineProperty(i.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var r=i.DetermineComponentFrameRoot(),a=r[0],o=r[1];if(a&&o){var l=a.split(`
`),u=o.split(`
`);for(s=i=0;i<l.length&&!l[i].includes("DetermineComponentFrameRoot");)i++;for(;s<u.length&&!u[s].includes("DetermineComponentFrameRoot");)s++;if(i===l.length||s===u.length)for(i=l.length-1,s=u.length-1;1<=i&&0<=s&&l[i]!==u[s];)s--;for(;1<=i&&0<=s;i--,s--)if(l[i]!==u[s]){if(i!==1||s!==1)do if(i--,s--,0>s||l[i]!==u[s]){var c=`
`+l[i].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=i&&0<=s);break}}}finally{$m=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:"")?Gr(n):""}function xR(e,t){switch(e.tag){case 26:case 27:case 5:return Gr(e.type);case 16:return Gr("Lazy");case 13:return e.child!==t&&t!==null?Gr("Suspense Fallback"):Gr("Suspense");case 19:return Gr("SuspenseList");case 0:case 15:return tg(e.type,!1);case 11:return tg(e.type.render,!1);case 1:return tg(e.type,!0);case 31:return Gr("Activity");case 30:return Gr("ViewTransition");default:return""}}function Zx(e){try{var t="",n=null;do t+=xR(e,n),n=e,e=e.return;while(e);return t}catch(i){return`
Error generating stack: `+i.message+`
`+i.stack}}var Fg=Object.prototype.hasOwnProperty,V0=an.unstable_scheduleCallback,eg=an.unstable_cancelCallback,SR=an.unstable_shouldYield,MR=an.unstable_requestPaint,vi=an.unstable_now,bR=an.unstable_getCurrentPriorityLevel,PM=an.unstable_ImmediatePriority,BM=an.unstable_UserBlockingPriority,wf=an.unstable_NormalPriority,TR=an.unstable_LowPriority,zM=an.unstable_IdlePriority,ER=an.log,AR=an.unstable_setDisableYieldValue,dc=null,yi=null;function qr(e){if(typeof ER=="function"&&AR(e),yi&&typeof yi.setStrictMode=="function")try{yi.setStrictMode(dc,e)}catch{}}var xi=Math.clz32?Math.clz32:CR,wR=Math.log,RR=Math.LN2;function CR(e){return e>>>=0,e===0?32:31-(wR(e)/RR|0)|0}var zh=256,Fh=262144,Hh=4194304;function Xa(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function $f(e,t,n){var i=e.pendingLanes;if(i===0)return 0;var s=0,r=e.suspendedLanes,a=e.pingedLanes;e=e.warmLanes;var o=i&134217727;return o!==0?(i=o&~r,i!==0?s=Xa(i):(a&=o,a!==0?s=Xa(a):n||(n=o&~e,n!==0&&(s=Xa(n))))):(o=i&~r,o!==0?s=Xa(o):a!==0?s=Xa(a):n||(n=i&~e,n!==0&&(s=Xa(n)))),s===0?0:t!==0&&t!==s&&(t&r)===0&&(r=s&-s,n=t&-t,r>=n||r===32&&(n&4194048)!==0)?t:s}function pc(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function FM(e,t){(t&8)!==0&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var i=31-xi(n),s=1<<i;t|=e[i],n&=~s}return t}function DR(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function HM(){var e=Hh;return Hh<<=1,(Hh&62914560)===0&&(Hh=4194304),e}function ng(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function mc(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function NR(e,t,n,i,s,r){var a=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var o=e.entanglements,l=e.expirationTimes,u=e.hiddenUpdates;for(n=a&~n;0<n;){var c=31-xi(n),f=1<<c;o[c]=0,l[c]=-1;var h=u[c];if(h!==null)for(u[c]=null,c=0;c<h.length;c++){var d=h[c];d!==null&&(d.lane&=-536870913)}n&=~f}i!==0&&GM(e,i,0),r!==0&&s===0&&e.tag!==0&&(e.suspendedLanes|=r&~(a&~t))}function GM(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var i=31-xi(t);e.entangledLanes|=t,e.entanglements[i]=e.entanglements[i]|1073741824|n&261930}function VM(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var i=31-xi(n),s=1<<i;s&t|e[i]&t&&(e[i]|=t),n&=~s}}function kM(e,t){var n=t&-t;return n=(n&42)!==0?1:k0(n),(n&(e.suspendedLanes|t))!==0?0:n}function k0(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function X0(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function XM(){var e=ae.p;return e!==0?e:(e=window.event,e===void 0?32:ET(e.type))}function Jx(e,t){var n=ae.p;try{return ae.p=e,t()}finally{ae.p=n}}var mr=Math.random().toString(36).slice(2),yn="__reactFiber$"+mr,ri="__reactProps$"+mr,El="__reactContainer$"+mr,Kx="__reactEvents$"+mr,LR="__reactListeners$"+mr,OR="__reactHandles$"+mr,Qx="__reactResources$"+mr,gc="__reactMarker$"+mr,Rf="__reactLoad$"+mr;function td(e){delete e[yn],delete e[ri],delete e[LR],delete e[OR]}function Ya(e){var t;if(t=e[yn])return t;for(var n=e.parentNode;n;){if(t=n[El]||n[yn]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=pM(e);e!==null;){if(n=e[yn])return n;e=pM(e)}return t}e=n,n=e.parentNode}return null}function Al(e){if(e=e[yn]||e[El]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Uu(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(j(33))}function nl(e){var t=e[Qx];return t||(t=e[Qx]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function pn(e){e[gc]=!0}function WM(e){e[Rf]=void 0}var qM=new Set,YM={};function uo(e,t){dl(e,t),dl(e+"Capture",t)}function dl(e,t){for(YM[e]=t,e=0;e<t.length;e++)qM.add(t[e])}var UR=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),jx={},$x={};function IR(e){return Fg.call($x,e)?!0:Fg.call(jx,e)?!1:UR.test(e)?$x[e]=!0:(jx[e]=!0,!1)}var ie=!1;function tS(){var e=ie;return ie=!1,e}function rf(e,t,n){if(IR(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":e.removeAttribute(t);return;case"boolean":var i=t.toLowerCase().slice(0,5);if(i!=="data-"&&i!=="aria-"){e.removeAttribute(t);return}}e.setAttribute(t,n)}}function Gh(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttribute(t,n)}}function ir(e,t,n,i){if(i===null)e.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttributeNS(t,n,i)}}function pi(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ZM(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function PR(e,t,n){var i=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&typeof i<"u"&&typeof i.get=="function"&&typeof i.set=="function"){var s=i.get,r=i.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return s.call(this)},set:function(a){n=""+a,r.call(this,a)}}),Object.defineProperty(e,t,{enumerable:i.enumerable}),{getValue:function(){return n},setValue:function(a){n=""+a},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Hg(e){if(!e._valueTracker){var t=ZM(e)?"checked":"value";e._valueTracker=PR(e,t,""+e[t])}}function JM(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),i="";return e&&(i=ZM(e)?e.checked?"true":"false":e.value),e=i,e!==n?(t.setValue(e),!0):!1}var BR=/[\n"\\]/g;function ki(e){return e.replace(BR,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Gg(e,t,n,i,s,r,a,o){e.name="",a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"?e.type=a:e.removeAttribute("type"),t!=null?a==="number"?(t===0&&e.value===""||e.value!=t)&&(e.value=""+pi(t)):e.value!==""+pi(t)&&(e.value=""+pi(t)):a!=="submit"&&a!=="reset"||e.removeAttribute("value"),t!=null?a==="number"&&e.value==t?ig(e,pi(e.value)):ig(e,pi(t)):n!=null?ig(e,pi(n)):i!=null&&e.removeAttribute("value"),s==null&&r!=null&&(e.defaultChecked=!!r),s!=null&&(e.checked=s&&typeof s!="function"&&typeof s!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?e.name=""+pi(o):e.removeAttribute("name")}function KM(e,t,n,i,s,r,a,o){if(r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.type=r),t!=null||n!=null){if(!(r!=="submit"&&r!=="reset"||t!=null)){Hg(e);return}n=n!=null?""+pi(n):"",t=t!=null?""+pi(t):n,o||t===e.value||(e.value=t),e.defaultValue=t}i=i??s,i=typeof i!="function"&&typeof i!="symbol"&&!!i,e.checked=o?e.checked:!!i,e.defaultChecked=!!i,a!=null&&typeof a!="function"&&typeof a!="symbol"&&typeof a!="boolean"&&(e.name=a),Hg(e)}function ig(e,t){e.defaultValue!==""+t&&(e.defaultValue=""+t)}function il(e,t,n,i){if(e=e.options,t){t={};for(var s=0;s<n.length;s++)t["$"+n[s]]=!0;for(n=0;n<e.length;n++)s=t.hasOwnProperty("$"+e[n].value),e[n].selected!==s&&(e[n].selected=s),s&&i&&(e[n].defaultSelected=!0)}else{for(n=""+pi(n),t=null,s=0;s<e.length;s++){if(e[s].value===n){e[s].selected=!0,i&&(e[s].defaultSelected=!0);return}t!==null||e[s].disabled||(t=e[s])}t!==null&&(t.selected=!0)}}function QM(e,t,n){if(t!=null&&(t=""+pi(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n!=null?""+pi(n):""}function jM(e,t,n,i){if(t==null){if(i!=null){if(n!=null)throw Error(j(92));if(Ou(i)){if(1<i.length)throw Error(j(93));i=i[0]}n=i}n==null&&(n=""),t=n}n=pi(t),e.defaultValue=n,i=e.textContent,i===n&&i!==""&&i!==null&&(e.value=i),Hg(e)}function pl(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var zR=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function eS(e,t,n){var i=t.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?i?e.setProperty(t,""):t==="float"?e.cssFloat="":e[t]="":i?e.setProperty(t,n):typeof n!="number"||n===0||zR.has(t)?t==="float"?e.cssFloat=n:e[t]=(""+n).trim():e[t]=n+"px"}function $M(e,t,n){if(t!=null&&typeof t!="object")throw Error(j(62));if(e=e.style,n!=null){for(var i in n)!n.hasOwnProperty(i)||t!=null&&t.hasOwnProperty(i)||(i.indexOf("--")===0?e.setProperty(i,""):i==="float"?e.cssFloat="":e[i]="",ie=!0);for(var s in t)i=t[s],t.hasOwnProperty(s)&&n[s]!==i&&(eS(e,s,i),ie=!0)}else for(var r in t)t.hasOwnProperty(r)&&eS(e,r,t[r])}function W0(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var FR=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),HR=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function af(e){return HR.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function As(){}var Vg=null;function q0(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Yo=null,sl=null;function nS(e){var t=Al(e);if(t&&(e=t.stateNode)){var n=e[ri]||null;t:switch(e=t.stateNode,t.type){case"input":if(Gg(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+ki(""+t)+'"][type="radio"]'),t=0;t<n.length;t++){var i=n[t];if(i!==e&&i.form===e.form){var s=i[ri]||null;if(!s)throw Error(j(90));Gg(i,s.value,s.defaultValue,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name)}}for(t=0;t<n.length;t++)i=n[t],i.form===e.form&&JM(i)}break t;case"textarea":QM(e,n.value,n.defaultValue);break t;case"select":t=n.value,t!=null&&il(e,!!n.multiple,t,!1)}}}var sg=!1;function t1(e,t,n){if(sg)return e(t,n);sg=!0;try{var i=e(t);return i}finally{if(sg=!1,(Yo!==null||sl!==null)&&(pd(),Yo&&(t=Yo,e=sl,sl=Yo=null,nS(t),e)))for(t=0;t<e.length;t++)nS(e[t])}}function Qu(e,t){var n=e.stateNode;if(n===null)return null;var i=n[ri]||null;if(i===null)return null;n=i[t];t:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(e=e.type,i=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!i;break t;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(j(231,t,typeof n));return n}var ur=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),kg=!1;if(ur)try{zo={},Object.defineProperty(zo,"passive",{get:function(){kg=!0}}),window.addEventListener("test",zo,zo),window.removeEventListener("test",zo,zo)}catch{kg=!1}var zo,Yr=null,Y0=null,of=null;function e1(){if(of)return of;var e,t=Y0,n=t.length,i,s="value"in Yr?Yr.value:Yr.textContent,r=s.length;for(e=0;e<n&&t[e]===s[e];e++);var a=n-e;for(i=1;i<=a&&t[n-i]===s[r-i];i++);return of=s.slice(e,1<i?1-i:void 0)}function lf(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Vh(){return!0}function iS(){return!1}function qn(e){function t(n,i,s,r,a){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=r,this.target=a,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(n=e[o],this[o]=n?n(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?Vh:iS,this.isPropagationStopped=iS,this}return ve(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Vh)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Vh)},persist:function(){},isPersistent:Vh}),t}var da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ed=qn(da),_c=ve({},da,{view:0,detail:0}),GR=qn(_c),rg,ag,wu,nd=ve({},_c,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Z0,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wu&&(wu&&e.type==="mousemove"?(rg=e.screenX-wu.screenX,ag=e.screenY-wu.screenY):ag=rg=0,wu=e),rg)},movementY:function(e){return"movementY"in e?e.movementY:ag}}),sS=qn(nd),VR=ve({},nd,{dataTransfer:0}),kR=qn(VR),XR=ve({},_c,{relatedTarget:0}),og=qn(XR),WR=ve({},da,{animationName:0,elapsedTime:0,pseudoElement:0}),qR=qn(WR),YR=ve({},da,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ZR=qn(YR),JR=ve({},da,{data:0}),rS=qn(JR),KR={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},QR={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jR={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function $R(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=jR[e])?!!t[e]:!1}function Z0(){return $R}var tC=ve({},_c,{key:function(e){if(e.key){var t=KR[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=lf(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?QR[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Z0,charCode:function(e){return e.type==="keypress"?lf(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?lf(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),eC=qn(tC),nC=ve({},nd,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),aS=qn(nC),iC=ve({},da,{submitter:0}),sC=qn(iC),rC=ve({},_c,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Z0}),aC=qn(rC),oC=ve({},da,{propertyName:0,elapsedTime:0,pseudoElement:0}),lC=qn(oC),uC=ve({},nd,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),cC=qn(uC),hC=ve({},da,{newState:0,oldState:0,source:0}),fC=qn(hC),dC=[9,13,27,32],J0=ur&&"CompositionEvent"in window,Bu=null;ur&&"documentMode"in document&&(Bu=document.documentMode);var pC=ur&&"TextEvent"in window&&!Bu,n1=ur&&(!J0||Bu&&8<Bu&&11>=Bu),oS=" ",lS=!1;function i1(e,t){switch(e){case"keyup":return dC.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function s1(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Zo=!1;function mC(e,t){switch(e){case"compositionend":return s1(t);case"keypress":return t.which!==32?null:(lS=!0,oS);case"textInput":return e=t.data,e===oS&&lS?null:e;default:return null}}function gC(e,t){if(Zo)return e==="compositionend"||!J0&&i1(e,t)?(e=e1(),of=Y0=Yr=null,Zo=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return n1&&t.locale!=="ko"?null:t.data;default:return null}}var _C={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function uS(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!_C[e.type]:t==="textarea"}function r1(e,t,n,i){Yo?sl?sl.push(i):sl=[i]:Yo=i,t=Kf(t,"onChange"),0<t.length&&(n=new ed("onChange","change",null,n,i),e.push({event:n,listeners:t}))}var zu=null,ju=null;function vC(e){tT(e,0)}function id(e){var t=Uu(e);if(JM(t))return e}function cS(e,t){if(e==="change")return t}var a1=!1;ur&&(ur?(Xh="oninput"in document,Xh||(lg=document.createElement("div"),lg.setAttribute("oninput","return;"),Xh=typeof lg.oninput=="function"),kh=Xh):kh=!1,a1=kh&&(!document.documentMode||9<document.documentMode));var kh,Xh,lg;function hS(){zu&&(zu.detachEvent("onpropertychange",o1),ju=zu=null)}function o1(e){if(e.propertyName==="value"&&id(ju)){var t=[];r1(t,ju,e,q0(e)),t1(vC,t)}}function yC(e,t,n){e==="focusin"?(hS(),zu=t,ju=n,zu.attachEvent("onpropertychange",o1)):e==="focusout"&&hS()}function xC(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return id(ju)}function SC(e,t){if(e==="click")return id(t)}function MC(e,t){if(e==="input"||e==="change")return id(t)}function bC(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Mi=typeof Object.is=="function"?Object.is:bC;function $u(e,t){if(Mi(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),i=Object.keys(t);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!Fg.call(t,s)||!Mi(e[s],t[s]))return!1}return!0}function Xg(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function fS(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function dS(e,t){var n=fS(e);e=0;for(var i;n;){if(n.nodeType===3){if(i=e+n.textContent.length,e<=t&&i>=t)return{node:n,offset:t-e};e=i}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=fS(n)}}function l1(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?l1(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function u1(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Xg(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Xg(e.document)}return t}function K0(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}var TC=ur&&"documentMode"in document&&11>=document.documentMode,Jo=null,Wg=null,Fu=null,qg=!1;function pS(e,t,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;qg||Jo==null||Jo!==Xg(i)||(i=Jo,"selectionStart"in i&&K0(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),Fu&&$u(Fu,i)||(Fu=i,i=Kf(Wg,"onSelect"),0<i.length&&(t=new ed("onSelect","select",null,t,n),e.push({event:t,listeners:i}),t.target=Jo)))}function Va(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var Ko={animationend:Va("Animation","AnimationEnd"),animationiteration:Va("Animation","AnimationIteration"),animationstart:Va("Animation","AnimationStart"),transitionrun:Va("Transition","TransitionRun"),transitionstart:Va("Transition","TransitionStart"),transitioncancel:Va("Transition","TransitionCancel"),transitionend:Va("Transition","TransitionEnd")},ug={},c1={};ur&&(c1=document.createElement("div").style,"AnimationEvent"in window||(delete Ko.animationend.animation,delete Ko.animationiteration.animation,delete Ko.animationstart.animation),"TransitionEvent"in window||delete Ko.transitionend.transition);function co(e){if(ug[e])return ug[e];if(!Ko[e])return e;var t=Ko[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in c1)return ug[e]=t[n];return e}var h1=co("animationend"),f1=co("animationiteration"),d1=co("animationstart"),EC=co("transitionrun"),AC=co("transitionstart"),wC=co("transitioncancel"),p1=co("transitionend"),m1=new Map,Yg="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Yg.push("scrollEnd");function us(e,t){m1.set(e,t),uo(t,[e])}var RC=0;function cr(e,t){if(e.name!=null&&e.name!=="auto")return e.name;if(t.autoName!==null)return t.autoName;e=ls.identifierPrefix;var n=RC++;return e="_"+e+"t_"+n.toString(32)+"_",t.autoName=e}function mS(e){if(e==null||typeof e=="string")return e;var t=null,n=hl;if(n!==null)for(var i=0;i<n.length;i++){var s=e[n[i]];if(s!=null){if(s==="none")return"none";t=t==null?s:t+(" "+s)}}return t??e.default}function gr(e,t){return e=mS(e),t=mS(t),t==null?e==="auto"?null:e:t==="auto"?null:t}var Cf=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Hi=[],Qo=0,Q0=0;function sd(){for(var e=Qo,t=Q0=Qo=0;t<e;){var n=Hi[t];Hi[t++]=null;var i=Hi[t];Hi[t++]=null;var s=Hi[t];Hi[t++]=null;var r=Hi[t];if(Hi[t++]=null,i!==null&&s!==null){var a=i.pending;a===null?s.next=s:(s.next=a.next,a.next=s),i.pending=s}r!==0&&g1(n,s,r)}}function rd(e,t,n,i){Hi[Qo++]=e,Hi[Qo++]=t,Hi[Qo++]=n,Hi[Qo++]=i,Q0|=i,e.lanes|=i,e=e.alternate,e!==null&&(e.lanes|=i)}function j0(e,t,n,i){return rd(e,t,n,i),Df(e)}function ho(e,t){return rd(e,null,null,t),Df(e)}function g1(e,t,n){e.lanes|=n;var i=e.alternate;i!==null&&(i.lanes|=n);for(var s=!1,r=e.return;r!==null;)r.childLanes|=n,i=r.alternate,i!==null&&(i.childLanes|=n),r.tag===22&&(e=r.stateNode,e===null||e._visibility&1||(s=!0)),e=r,r=r.return;return e.tag===3?(r=e.stateNode,s&&t!==null&&(s=31-xi(n),e=r.hiddenUpdates,i=e[s],i===null?e[s]=[t]:i.push(t),t.lane=n|536870912),r):null}function Df(e){if(50<Ju)throw Ju=0,vf=null,Error(j(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var jo={};function CC(e,t,n,i){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(e,t,n,i){return new CC(e,t,n,i)}function $0(e){return e=e.prototype,!(!e||!e.isReactComponent)}function or(e,t){var n=e.alternate;return n===null?(n=ni(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&1206910976,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function _1(e,t){e.flags&=1206910978;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function uf(e,t,n,i,s,r){var a=0;if(i=e,typeof i=="function")$0(i)&&(a=1);else if(typeof i=="string")a=e2(e,n,Cs.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(i){case Ug:return e=ni(31,n,t,s),e.elementType=Ug,e.lanes=r,e;case Wo:return Ka(n.children,s,r,t);case UM:a=8,s|=24;break;case Ng:return e=ni(12,n,t,s|2),e.elementType=Ng,e.lanes=r,e;case Lg:return e=ni(13,n,t,s),e.elementType=Lg,e.lanes=r,e;case Og:return e=ni(19,n,t,s),e.elementType=Og,e.lanes=r,e;case gR:case Ig:return e=s|32,e=ni(30,n,t,e),e.elementType=Ig,e.lanes=r,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof i=="object"&&i!==null)switch(i.$$typeof){case Es:a=10;break t;case IM:a=9;break t;case H0:a=11;break t;case G0:a=14;break t;case kr:a=16,i=null;break t}a=29,n=Error(j(130,e===null?"null":typeof e,"")),i=null}return t=ni(a,n,t,s),t.elementType=e,t.type=i,t.lanes=r,t}function Ka(e,t,n,i){return e=ni(7,e,i,t),e.lanes=n,e}function cg(e,t,n){return e=ni(6,e,null,t),e.lanes=n,e}function v1(e){var t=ni(18,null,null,0);return t.stateNode=e,t}function hg(e,t,n){return t=ni(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var gS=new WeakMap;function Xi(e,t){if(typeof e=="object"&&e!==null){var n=gS.get(e);return n!==void 0?n:(t={value:e,source:t,stack:Zx(t)},gS.set(e,t),t)}return{value:e,source:t,stack:Zx(t)}}var $o=[],tl=0,Nf=null,tc=0,Gi=[],Vi=0,la=null,ws=1,Rs="";function rr(e,t){$o[tl++]=tc,$o[tl++]=Nf,Nf=e,tc=t}function y1(e,t,n){Gi[Vi++]=ws,Gi[Vi++]=Rs,Gi[Vi++]=la,la=e;var i=ws;e=Rs;var s=32-xi(i)-1;i&=~(1<<s),n+=1;var r=32-xi(t)+s;if(30<r){var a=s-s%5;r=(i&(1<<a)-1).toString(32),i>>=a,s-=a,ws=1<<32-xi(t)+s|n<<s|i,Rs=r+e}else ws=1<<r|n<<s|i,Rs=e}function ad(e){e.return!==null&&(rr(e,1),y1(e,1,0))}function t_(e){for(;e===Nf;)Nf=$o[--tl],$o[tl]=null,tc=$o[--tl],$o[tl]=null;for(;e===la;)la=Gi[--Vi],Gi[Vi]=null,Rs=Gi[--Vi],Gi[Vi]=null,ws=Gi[--Vi],Gi[Vi]=null}function x1(e,t){Gi[Vi++]=ws,Gi[Vi++]=Rs,Gi[Vi++]=la,ws=t.id,Rs=t.overflow,la=e}var mn=null,be=null,Xt=!1,$r=null,Wi=!1,Zg=Error(j(519));function ua(e){var t=Error(j(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw ec(Xi(t,e)),Zg}function _S(e){var t=e.stateNode,n=e.type,i=e.memoizedProps;switch(t[yn]=e,t[ri]=i,n){case"dialog":Yt("cancel",t),Yt("close",t);break;case"iframe":case"object":case"embed":Yt("load",t);break;case"video":case"audio":for(n=0;n<rc.length;n++)Yt(rc[n],t);break;case"source":Yt("error",t);break;case"img":case"image":case"link":Yt("error",t),Yt("load",t);break;case"details":Yt("toggle",t);break;case"input":Yt("invalid",t),KM(t,i.value,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name,!0);break;case"select":Yt("invalid",t);break;case"textarea":Yt("invalid",t),jM(t,i.value,i.defaultValue,i.children)}n=i.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||t.textContent===""+n||i.suppressHydrationWarning===!0||nT(t.textContent,n)?(i.popover!=null&&(Yt("beforetoggle",t),Yt("toggle",t)),i.onScroll!=null&&Yt("scroll",t),i.onScrollEnd!=null&&Yt("scrollend",t),i.onClick!=null&&(t.onclick=As),t=!0):t=!1,t||ua(e,!0)}function Lf(e){for(mn=e.return;mn;)switch(mn.tag){case 5:case 31:case 13:Wi=!1;return;case 27:case 3:Wi=!0;return;default:mn=mn.return}}function Fo(e){if(e!==mn)return!1;if(!Xt)return Lf(e),Xt=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!=="form"&&n!=="button")||L0(e.type,e.memoizedProps)),n=!n),n&&be&&ua(e),Lf(e),t===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));be=dM(e)}else if(t===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(317));be=dM(e)}else t===27?(t=be,pa(e.type)?(e=P0,P0=null,be=e):be=t):be=mn?qi(e.stateNode.nextSibling):null;return!0}function to(){be=mn=null,Xt=!1}function fg(){var e=$r;return e!==null&&(ti===null?ti=e:ti.push.apply(ti,e),$r=null),e}function ec(e){$r===null?$r=[e]:$r.push(e)}var Jg=Ls(null),fo=null,ar=null;function Zr(e,t,n){Te(Jg,t._currentValue),t._currentValue=n}function lr(e){e._currentValue=Jg.current,Sn(Jg)}function cf(e,t,n){for(;e!==null;){var i=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,i!==null&&(i.childLanes|=t)):i!==null&&(i.childLanes&t)!==t&&(i.childLanes|=t),e===n)break;e=e.return}}function Kg(e,t,n,i){var s=e.child;for(s!==null&&(s.return=e);s!==null;){var r=s.dependencies;if(r!==null){var a=s.child;r=r.firstContext;t:for(;r!==null;){var o=r;r=s;for(var l=0;l<t.length;l++)if(o.context===t[l]){r.lanes|=n,o=r.alternate,o!==null&&(o.lanes|=n),cf(r.return,n,e),i||(a=null);break t}r=o.next}}else if(s.tag===18){if(a=s.return,a===null)throw Error(j(341));a.lanes|=n,r=a.alternate,r!==null&&(r.lanes|=n),cf(a,n,e),a=null}else s.tag===13&&s.memoizedState!==null&&s.memoizedState.dehydrated===null?(s.lanes|=n,a=s.alternate,a!==null&&(a.lanes|=n),cf(s.return,n,e),a=s.child,a=a!==null?a.sibling:null):a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}}function eo(e,t,n,i){e=null;for(var s=t,r=!1;s!==null;){if(!r){if((s.flags&524288)!==0)r=!0;else if((s.flags&262144)!==0)break}if(s.tag===10){var a=s.alternate;if(a===null)throw Error(j(387));if(a=a.memoizedProps,a!==null){var o=s.type;Mi(s.pendingProps.value,a.value)||(e!==null?e.push(o):e=[o])}}else if(s===Tf.current){if(a=s.alternate,a===null)throw Error(j(387));a.memoizedState.memoizedState!==s.memoizedState.memoizedState&&(e!==null?e.push(Ml):e=[Ml])}s=s.return}return e!==null&&Kg(t,e,n,i),t.flags|=262144,e!==null}function Of(e){for(e=e.firstContext;e!==null;){if(!Mi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function no(e){fo=e,ar=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function xn(e){return S1(fo,e)}function Wh(e,t){return fo===null&&no(e),S1(e,t)}function S1(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},ar===null){if(e===null)throw Error(j(308));ar=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else ar=ar.next=t;return n}var DC=typeof AbortController<"u"?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(n,i){e.push(i)}};this.abort=function(){t.aborted=!0,e.forEach(function(n){return n()})}},NC=an.unstable_scheduleCallback,LC=an.unstable_NormalPriority,je={$$typeof:Es,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function e_(){return{controller:new DC,data:new Map,refCount:0}}function vc(e){e.refCount--,e.refCount===0&&NC(LC,function(){e.controller.abort()})}function vS(e,t){if((e.pendingLanes&4194048)!==0){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var i=t[e];n.indexOf(i)===-1&&n.push(i)}}}var Iu=null;function OC(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Hu=null,Qg=0,io=0,rl=null;function UC(e,t){if(Hu===null){var n=Hu=[];Qg=0,io=C_(),rl={status:"pending",value:void 0,then:function(i){n.push(i)}}}return Qg++,t.then(yS,yS),t}function yS(){if(--Qg===0&&(Iu=null,Hu!==null)){rl!==null&&(rl.status="fulfilled");var e=Hu;Hu=null,io=0,rl=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function IC(e,t){var n=[],i={status:"pending",value:null,reason:null,then:function(s){n.push(s)}};return e.then(function(){i.status="fulfilled",i.value=t;for(var s=0;s<n.length;s++)(0,n[s])(t)},function(s){for(i.status="rejected",i.reason=s,s=0;s<n.length;s++)(0,n[s])(void 0)}),i}var xS=Ut.S;Ut.S=function(e,t){if(Fb=vi(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&UC(e,t),Iu!==null)for(var n=yl;n!==null;)vS(n,Iu),n=n.next;if(n=e.types,n!==null){for(var i=yl;i!==null;)vS(i,n),i=i.next;if(io!==0){i=Iu,i===null&&(i=Iu=[]);for(var s=0;s<n.length;s++){var r=n[s];i.indexOf(r)===-1&&i.push(r)}}}xS!==null&&xS(e,t)};var Qa=Ls(null);function n_(){var e=Qa.current;return e!==null?e:_e.pooledCache}function hf(e,t){t===null?Te(Qa,Qa.current):Te(Qa,t.pool)}function M1(){var e=n_();return e===null?null:{parent:je._currentValue,pool:e}}var wl=Error(j(460)),i_=Error(j(474)),od=Error(j(542)),Uf={then:function(){}};function SS(e){return e=e.status,e==="fulfilled"||e==="rejected"}function b1(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(As,As),t=n),t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,bS(e),e===void 0&&!("reason"in t)?Error(j(600)):e;default:if(typeof t.status=="string")t.then(As,As);else{if(e=_e,e!==null&&100<e.shellSuspendCounter)throw Error(j(482));e=t,e.status="pending",e.then(function(i){if(t.status==="pending"){var s=t;s.status="fulfilled",s.value=i}},function(i){if(t.status==="pending"){var s=t;s.status="rejected",s.reason=i}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw e=t.reason,bS(e),e}throw ja=t,wl}}function Wa(e){try{var t=e._init;return t(e._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ja=n,wl):n}}var ja=null;function MS(){if(ja===null)throw Error(j(459));var e=ja;return ja=null,e}function bS(e){if(e===wl||e===od)throw Error(j(483))}var al=null,nc=0;function qh(e){var t=nc;return nc+=1,al===null&&(al=[]),b1(al,e,t)}function Hr(e,t){t=t.props.ref,e.ref=t!==void 0?t:null}function Yh(e,t){throw t.$$typeof===mR?Error(j(525)):(e=Object.prototype.toString.call(t),Error(j(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)))}function T1(e){function t(p,m){if(e){var x=p.deletions;x===null?(p.deletions=[m],p.flags|=16):x.push(m)}}function n(p,m){if(!e)return null;for(;m!==null;)t(p,m),m=m.sibling;return null}function i(p){for(var m=new Map;p!==null;)p.key===null?m.set(p.index,p):m.set(p.key,p),p=p.sibling;return m}function s(p,m){return p=or(p,m),p.index=0,p.sibling=null,p}function r(p,m,x){return p.index=x,e?(x=p.alternate,x!==null?(x=x.index,x<m?(p.flags|=2,m):x):(p.flags|=134217730,m)):(p.flags|=1048576,m)}function a(p){return e&&p.alternate===null&&(p.flags|=134217730),p}function o(p,m,x,S){return m===null||m.tag!==6?(m=cg(x,p.mode,S),m.return=p,m):(m=s(m,x),m.return=p,m)}function l(p,m,x,S){var b=x.type;return b===Wo?(p=c(p,m,x.props.children,S,x.key),Hr(p,x),p):m!==null&&(m.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===kr&&Wa(b)===m.type)?(m=s(m,x.props),Hr(m,x),m.return=p,m):(m=uf(x.type,x.key,x.props,null,p.mode,S),Hr(m,x),m.return=p,m)}function u(p,m,x,S){return m===null||m.tag!==4||m.stateNode.containerInfo!==x.containerInfo||m.stateNode.implementation!==x.implementation?(m=hg(x,p.mode,S),m.return=p,m):(m=s(m,x.children||[]),m.return=p,m)}function c(p,m,x,S,b){return m===null||m.tag!==7?(m=Ka(x,p.mode,S,b),m.return=p,m):(m=s(m,x),m.return=p,m)}function f(p,m,x){if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return m=cg(""+m,p.mode,x),m.return=p,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Bh:return x=uf(m.type,m.key,m.props,null,p.mode,x),Hr(x,m),x.return=p,x;case Lu:return m=hg(m,p.mode,x),m.return=p,m;case kr:return m=Wa(m),f(p,m,x)}if(Ou(m)||Au(m))return m=Ka(m,p.mode,x,null),m.return=p,m;if(typeof m.then=="function")return f(p,qh(m),x);if(m.$$typeof===Es)return f(p,Wh(p,m),x);Yh(p,m)}return null}function h(p,m,x,S){var b=m!==null?m.key:null;if(typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint")return b!==null?null:o(p,m,""+x,S);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Bh:return x.key===b?l(p,m,x,S):null;case Lu:return x.key===b?u(p,m,x,S):null;case kr:return x=Wa(x),h(p,m,x,S)}if(Ou(x)||Au(x))return b!==null?null:c(p,m,x,S,null);if(typeof x.then=="function")return h(p,m,qh(x),S);if(x.$$typeof===Es)return h(p,m,Wh(p,x),S);Yh(p,x)}return null}function d(p,m,x,S,b){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return p=p.get(x)||null,o(m,p,""+S,b);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Bh:return p=p.get(S.key===null?x:S.key)||null,l(m,p,S,b);case Lu:return p=p.get(S.key===null?x:S.key)||null,u(m,p,S,b);case kr:return S=Wa(S),d(p,m,x,S,b)}if(Ou(S)||Au(S))return p=p.get(x)||null,c(m,p,S,b,null);if(typeof S.then=="function")return d(p,m,x,qh(S),b);if(S.$$typeof===Es)return d(p,m,x,Wh(m,S),b);Yh(m,S)}return null}function v(p,m,x,S){for(var b=null,T=null,g=m,M=m=0,R=null;g!==null&&M<x.length;M++){g.index>M?(R=g,g=null):R=g.sibling;var w=h(p,g,x[M],S);if(w===null){g===null&&(g=R);break}e&&g&&w.alternate===null&&t(p,g),m=r(w,m,M),T===null?b=w:T.sibling=w,T=w,g=R}if(M===x.length)return n(p,g),Xt&&rr(p,M),b;if(g===null){for(;M<x.length;M++)g=f(p,x[M],S),g!==null&&(m=r(g,m,M),T===null?b=g:T.sibling=g,T=g);return Xt&&rr(p,M),b}for(g=i(g);M<x.length;M++)R=d(g,p,M,x[M],S),R!==null&&(e&&(w=R.alternate,w!==null&&g.delete(w.key===null?M:w.key)),m=r(R,m,M),T===null?b=R:T.sibling=R,T=R);return e&&g.forEach(function(O){return t(p,O)}),Xt&&rr(p,M),b}function y(p,m,x,S){if(x==null)throw Error(j(151));for(var b=null,T=null,g=m,M=m=0,R=null,w=x.next();g!==null&&!w.done;M++,w=x.next()){g.index>M?(R=g,g=null):R=g.sibling;var O=h(p,g,w.value,S);if(O===null){g===null&&(g=R);break}e&&g&&O.alternate===null&&t(p,g),m=r(O,m,M),T===null?b=O:T.sibling=O,T=O,g=R}if(w.done)return n(p,g),Xt&&rr(p,M),b;if(g===null){for(;!w.done;M++,w=x.next())w=f(p,w.value,S),w!==null&&(m=r(w,m,M),T===null?b=w:T.sibling=w,T=w);return Xt&&rr(p,M),b}for(g=i(g);!w.done;M++,w=x.next())w=d(g,p,M,w.value,S),w!==null&&(e&&(R=w.alternate,R!==null&&g.delete(R.key===null?M:R.key)),m=r(w,m,M),T===null?b=w:T.sibling=w,T=w);return e&&g.forEach(function(I){return t(p,I)}),Xt&&rr(p,M),b}function _(p,m,x,S){if(typeof x=="object"&&x!==null&&x.type===Wo&&x.key===null&&x.props.ref===void 0&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Bh:t:{for(var b=x.key;m!==null;){if(m.key===b){if(b=x.type,b===Wo){if(m.tag===7){n(p,m.sibling),S=s(m,x.props.children),Hr(S,x),S.return=p,p=S;break t}}else if(m.elementType===b||typeof b=="object"&&b!==null&&b.$$typeof===kr&&Wa(b)===m.type){n(p,m.sibling),S=s(m,x.props),Hr(S,x),S.return=p,p=S;break t}n(p,m);break}else t(p,m);m=m.sibling}x.type===Wo?(S=Ka(x.props.children,p.mode,S,x.key),Hr(S,x),S.return=p,p=S):(S=uf(x.type,x.key,x.props,null,p.mode,S),Hr(S,x),S.return=p,p=S)}return a(p);case Lu:t:{for(b=x.key;m!==null;){if(m.key===b)if(m.tag===4&&m.stateNode.containerInfo===x.containerInfo&&m.stateNode.implementation===x.implementation){n(p,m.sibling),S=s(m,x.children||[]),S.return=p,p=S;break t}else{n(p,m);break}else t(p,m);m=m.sibling}S=hg(x,p.mode,S),S.return=p,p=S}return a(p);case kr:return x=Wa(x),_(p,m,x,S)}if(Ou(x))return v(p,m,x,S);if(Au(x)){if(b=Au(x),typeof b!="function")throw Error(j(150));return x=b.call(x),y(p,m,x,S)}if(typeof x.then=="function")return _(p,m,qh(x),S);if(x.$$typeof===Es)return _(p,m,Wh(p,x),S);Yh(p,x)}return typeof x=="string"&&x!==""||typeof x=="number"||typeof x=="bigint"?(x=""+x,m!==null&&m.tag===6?(n(p,m.sibling),S=s(m,x),S.return=p,p=S):(n(p,m),S=cg(x,p.mode,S),S.return=p,p=S),a(p)):n(p,m)}return function(p,m,x,S){try{nc=0;var b=_(p,m,x,S);return al=null,b}catch(g){if(g===wl||g===od)throw g;var T=ni(29,g,null,p.mode);return T.lanes=S,T.return=p,T}}}var so=T1(!0),E1=T1(!1),Xr=!1;function s_(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function jg(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function ta(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function ea(e,t,n){var i=e.updateQueue;if(i===null)return null;if(i=i.shared,(re&2)!==0){var s=i.pending;return s===null?t.next=t:(t.next=s.next,s.next=t),i.pending=t,t=Df(e),g1(e,null,n),t}return rd(e,i,t,n),Df(e)}function Gu(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194048)!==0)){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,VM(e,n)}}function dg(e,t){var n=e.updateQueue,i=e.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var a={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};r===null?s=r=a:r=r.next=a,n=n.next}while(n!==null);r===null?s=r=t:r=r.next=t}else s=r=t;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:r,shared:i.shared,callbacks:i.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var $g=!1;function Vu(){if($g){var e=rl;if(e!==null)throw e}}function ku(e,t,n,i){$g=!1;var s=e.updateQueue;Xr=!1;var r=s.firstBaseUpdate,a=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,u=l.next;l.next=null,a===null?r=u:a.next=u,a=l;var c=e.alternate;c!==null&&(c=c.updateQueue,o=c.lastBaseUpdate,o!==a&&(o===null?c.firstBaseUpdate=u:o.next=u,c.lastBaseUpdate=l))}if(r!==null){var f=s.baseState;a=0,c=u=l=null,o=r;do{var h=o.lane&-536870913,d=h!==o.lane;if(d?($t&h)===h:(i&h)===h){h!==0&&h===io&&($g=!0),c!==null&&(c=c.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});t:{var v=e,y=o;h=t;var _=n;switch(y.tag){case 1:if(v=y.payload,typeof v=="function"){f=v.call(_,f,h);break t}f=v;break t;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,h=typeof v=="function"?v.call(_,f,h):v,h==null)break t;f=ve({},f,h);break t;case 2:Xr=!0}}h=o.callback,h!==null&&(e.flags|=64,d&&(e.flags|=8192),d=s.callbacks,d===null?s.callbacks=[h]:d.push(h))}else d={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},c===null?(u=c=d,l=f):c=c.next=d,a|=h;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;d=o,o=d.next,d.next=null,s.lastBaseUpdate=d,s.shared.pending=null}}while(!0);c===null&&(l=f),s.baseState=l,s.firstBaseUpdate=u,s.lastBaseUpdate=c,r===null&&(s.shared.lanes=0),fa|=a,e.lanes=a,e.memoizedState=f}}function A1(e,t){if(typeof e!="function")throw Error(j(191,e));e.call(t)}function w1(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)A1(n[e],t)}var ca=Ls(null),If=Ls(0);function TS(e,t){e=pr,Te(If,e),Te(ca,t),pr=e|t.baseLanes}function t0(){Te(If,pr),Te(ca,ca.current)}function r_(){pr=If.current,Sn(ca),Sn(If)}var Tn=Ls(null),Ln=null;function na(e){var t=e.alternate;Te(Mn,Mn.current&1),Te(Tn,e),Ln===null&&(t===null||ca.current!==null||t.memoizedState!==null)&&(Ln=e)}function e0(e){Te(Mn,Mn.current),Te(Tn,e),Ln===null&&(Ln=e)}function R1(e){e.tag===22?(Te(Mn,Mn.current),Te(Tn,e),Ln===null&&(Ln=e)):ia()}function ia(){Te(Mn,Mn.current),Te(Tn,Tn.current)}function mi(e){Sn(Tn),Ln===e&&(Ln=null),Sn(Mn)}var Mn=Ls(0);function ic(e,t){Te(Tn,Tn.current),Te(Mn,t)}function a_(e){Sn(Mn),Sn(Tn),Ln===e&&(Ln=null)}function Pf(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||I0(n)||O_(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var hr=0,Ft=null,pe=null,Qe=null,Bf=!1,ol=!1,ro=!1,zf=0,sc=0,ll=null,PC=0;function ke(){throw Error(j(321))}function o_(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Mi(e[n],t[n]))return!1;return!0}function l_(e,t,n,i,s,r){return hr=r,Ft=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Ut.H=e===null||e.memoizedState===null?rb:ab,ro=!1,r=n(i,s),ro=!1,ol&&(r=D1(t,n,i,s)),C1(e),r}function C1(e){Ut.H=Ff;var t=pe!==null&&pe.next!==null;if(hr=0,Qe=pe=Ft=null,Bf=!1,sc=0,ll=null,t)throw Error(j(300));e===null||$e||(e=e.dependencies,e!==null&&Of(e)&&($e=!0))}function D1(e,t,n,i){Ft=e;var s=0;do{if(ol&&(ll=null),sc=0,ol=!1,25<=s)throw Error(j(301));if(s+=1,Qe=pe=null,e.updateQueue!=null){var r=e.updateQueue;r.lastEffect=null,r.events=null,r.stores=null,r.memoCache!=null&&(r.memoCache.index=0)}Ut.H=XC,r=t(n,i)}while(ol);return r}function BC(){var e=Ut.H,t=e.useState()[0];return t=typeof t.then=="function"?yc(t):t,e=e.useState()[0],(pe!==null?pe.memoizedState:null)!==e&&(Ft.flags|=1024),t}function u_(){var e=zf!==0;return zf=0,e}function c_(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function h_(e){if(Bf){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Bf=!1}hr=0,Qe=pe=Ft=null,ol=!1,sc=zf=0,ll=null}function Wn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Qe===null?Ft.memoizedState=Qe=e:Qe=Qe.next=e,Qe}function Ye(){if(pe===null){var e=Ft.alternate;e=e!==null?e.memoizedState:null}else e=pe.next;var t=Qe===null?Ft.memoizedState:Qe.next;if(t!==null)Qe=t,pe=e;else{if(e===null)throw Ft.alternate===null?Error(j(467)):Error(j(310));pe=e,e={memoizedState:pe.memoizedState,baseState:pe.baseState,baseQueue:pe.baseQueue,queue:pe.queue,next:null},Qe===null?Ft.memoizedState=Qe=e:Qe=Qe.next=e}return Qe}function ld(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function yc(e){var t=sc;return sc+=1,ll===null&&(ll=[]),e=b1(ll,e,t),t=Ft,(Qe===null?t.memoizedState:Qe.next)===null&&(t=t.alternate,Ut.H=t===null||t.memoizedState===null?rb:ab),e}function ud(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return yc(e);if(e.$$typeof===vR)return;if(e.$$typeof===Es)return xn(e)}throw Error(j(438,String(e)))}function f_(e){var t=null,n=Ft.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var i=Ft.alternate;i!==null&&(i=i.updateQueue,i!==null&&(i=i.memoCache,i!=null&&(t={data:i.data.map(function(s){return s.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),n===null&&(n=ld(),Ft.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),i=0;i<e;i++)n[i]=_R;return t.index++,n}function fr(e,t){return typeof t=="function"?t(e):t}function ff(e){var t=Ye();return d_(t,pe,e)}function d_(e,t,n){var i=e.queue;if(i===null)throw Error(j(311));i.lastRenderedReducer=n;var s=e.baseQueue,r=i.pending;if(r!==null){if(s!==null){var a=s.next;s.next=r.next,r.next=a}t.baseQueue=s=r,i.pending=null}if(r=e.baseState,s===null)e.memoizedState=r;else{t=s.next;var o=a=null,l=null,u=t,c=!1;do{var f=u.lane&-536870913;if(f!==u.lane?($t&f)===f:(hr&f)===f){var h=u.revertLane;if(h===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===io&&(c=!0);else if((hr&h)===h){u=u.next,h===io&&(c=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=f,a=r):l=l.next=f,Ft.lanes|=h,fa|=h;f=u.action,ro&&n(r,f),r=u.hasEagerState?u.eagerState:n(r,f)}else h={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(o=l=h,a=r):l=l.next=h,Ft.lanes|=f,fa|=f;u=u.next}while(u!==null&&u!==t);if(l===null?a=r:l.next=o,!Mi(r,e.memoizedState)&&($e=!0,c&&(n=rl,n!==null)))throw n;e.memoizedState=r,e.baseState=a,e.baseQueue=l,i.lastRenderedState=r}return s===null&&(i.lanes=0),[e.memoizedState,i.dispatch]}function pg(e){var t=Ye(),n=t.queue;if(n===null)throw Error(j(311));n.lastRenderedReducer=e;var i=n.dispatch,s=n.pending,r=t.memoizedState;if(s!==null){n.pending=null;var a=s=s.next;do r=e(r,a.action),a=a.next;while(a!==s);Mi(r,t.memoizedState)||($e=!0),t.memoizedState=r,t.baseQueue===null&&(t.baseState=r),n.lastRenderedState=r}return[r,i]}function N1(e,t,n){var i=Ft,s=Ye(),r=Xt;if(r){if(n===void 0)throw Error(j(407));n=n()}else n=t();var a=!Mi((pe||s).memoizedState,n);if(a&&(s.memoizedState=n,$e=!0),s=s.queue,p_(U1.bind(null,i,s,e),[e]),e=s.getSnapshot!==t||a||Qe!==null&&(Qe.memoizedState.tag&1)!==0,ml(e?9:8,{destroy:void 0},O1.bind(null,i,s,n,t),null),e){if(i.flags|=2048,_e===null)throw Error(j(349));r||(hr&127)!==0||L1(i,t,n)}return n}function L1(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=Ft.updateQueue,t===null?(t=ld(),Ft.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function O1(e,t,n,i){t.value=n,t.getSnapshot=i,I1(t)&&P1(e)}function U1(e,t,n){return n(function(){I1(t)&&P1(e)})}function I1(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Mi(e,n)}catch{return!0}}function P1(e){var t=ho(e,2);t!==null&&ii(t,e,2)}function n0(e){var t=Wn();if(typeof e=="function"){var n=e;if(e=n(),ro){qr(!0);try{n()}finally{qr(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:fr,lastRenderedState:e},t}function B1(e,t,n,i){return e.baseState=n,d_(e,pe,typeof i=="function"?i:fr)}function zC(e,t,n,i,s){if(hd(e))throw Error(j(485));if(e=t.action,e!==null){var r={payload:s,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(a){r.listeners.push(a)}};Ut.T!==null?n(!0):r.isTransition=!1,i(r),n=t.pending,n===null?(r.next=t.pending=r,z1(t,r)):(r.next=n.next,t.pending=n.next=r)}}function z1(e,t){var n=t.action,i=t.payload,s=e.state;if(t.isTransition){var r=Ut.T,a={};a.types=r!==null?r.types:null,Ut.T=a;try{var o=n(s,i),l=Ut.S;l!==null&&l(a,o),ES(e,t,o)}catch(u){i0(e,t,u)}finally{r!==null&&a.types!==null&&(r.types=a.types),Ut.T=r}}else try{r=n(s,i),ES(e,t,r)}catch(u){i0(e,t,u)}}function ES(e,t,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(i){AS(e,t,i)},function(i){return i0(e,t,i)}):AS(e,t,n)}function AS(e,t,n){t.status="fulfilled",t.value=n,F1(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,z1(e,n)))}function i0(e,t,n){var i=e.pending;if(e.pending=null,i!==null){i=i.next;do t.status="rejected",t.reason=n,F1(t),t=t.next;while(t!==i)}e.action=null}function F1(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function H1(e,t){return t}function wS(e,t){if(Xt){var n=_e.formState;if(n!==null){t:{var i=Ft;if(Xt){if(be){e:{for(var s=be,r=Wi;s.nodeType!==8;){if(!r){s=null;break e}if(s=qi(s.nextSibling),s===null){s=null;break e}}r=s.data,s=r==="F!"||r==="F"?s:null}if(s){be=qi(s.nextSibling),i=s.data==="F!";break t}}ua(i)}i=!1}i&&(t=n[0])}}return n=Wn(),n.memoizedState=n.baseState=t,i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:H1,lastRenderedState:t},n.queue=i,n=nb.bind(null,Ft,i),i.dispatch=n,i=n0(!1),r=v_.bind(null,Ft,!1,i.queue),i=Wn(),s={state:t,dispatch:null,action:e,pending:null},i.queue=s,n=zC.bind(null,Ft,s,r,n),s.dispatch=n,i.memoizedState=e,[t,n,!1]}function RS(e){var t=Ye();return G1(t,pe,e)}function G1(e,t,n){if(t=d_(e,t,H1)[0],e=ff(fr)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var i=yc(t)}catch(a){throw a===wl?od:a}else i=t;t=Ye();var s=t.queue,r=s.dispatch;return n!==t.memoizedState&&(Ft.flags|=2048,ml(9,{destroy:void 0},FC.bind(null,s,n),null)),[i,r,e]}function FC(e,t){e.action=t}function CS(e){var t=Ye(),n=pe;if(n!==null)return G1(t,n,e);Ye(),t=t.memoizedState,n=Ye();var i=n.queue.dispatch;return n.memoizedState=e,[t,i,!1]}function ml(e,t,n,i){return e={tag:e,create:n,deps:i,inst:t,next:null},t=Ft.updateQueue,t===null&&(t=ld(),Ft.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(i=n.next,n.next=e,e.next=i,t.lastEffect=e),e}function V1(){return Ye().memoizedState}function df(e,t,n,i){var s=Wn();Ft.flags|=e,s.memoizedState=ml(1|t,{destroy:void 0},n,i===void 0?null:i)}function cd(e,t,n,i){var s=Ye();i=i===void 0?null:i;var r=s.memoizedState.inst;pe!==null&&i!==null&&o_(i,pe.memoizedState.deps)?s.memoizedState=ml(t,r,n,i):(Ft.flags|=e,s.memoizedState=ml(1|t,r,n,i))}function DS(e,t){df(8390656,8,e,t)}function p_(e,t){cd(2048,8,e,t)}function HC(e){Ft.flags|=4;var t=Ft.updateQueue;if(t===null)t=ld(),Ft.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function k1(e){var t=Ye().memoizedState;return HC({ref:t,nextImpl:e}),function(){if((re&2)!==0)throw Error(j(440));return t.impl.apply(void 0,arguments)}}function X1(e,t){return cd(4,2,e,t)}function W1(e,t){return cd(4,4,e,t)}function q1(e,t){if(typeof t=="function"){e=e();var n=t(e);return function(){typeof n=="function"?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Y1(e,t,n){n=n!=null?n.concat([e]):null,cd(4,4,q1.bind(null,t,e),n)}function m_(){}function Z1(e,t){var n=Ye();t=t===void 0?null:t;var i=n.memoizedState;return t!==null&&o_(t,i[1])?i[0]:(n.memoizedState=[e,t],e)}function J1(e,t){var n=Ye();t=t===void 0?null:t;var i=n.memoizedState;if(t!==null&&o_(t,i[1]))return i[0];if(i=e(),ro){qr(!0);try{e()}finally{qr(!1)}}return n.memoizedState=[i,t],i}function g_(e,t,n){return n===void 0||(hr&1073741824)!==0&&($t&261930)===0?e.memoizedState=t:(e.memoizedState=n,e=Gb(),Ft.lanes|=e,fa|=e,n)}function K1(e,t,n,i){return Mi(n,t)?n:ca.current!==null?(e=g_(e,n,i),Mi(e,t)||($e=!0),e):(hr&106)===0||(hr&1073741824)!==0&&($t&261930)===0?($e=!0,e.memoizedState=n):(e=Gb(),Ft.lanes|=e,fa|=e,t)}function Q1(e,t,n,i,s){var r=ae.p;ae.p=r!==0&&8>r?r:8;var a=Ut.T,o={};o.types=a!==null?a.types:null,Ut.T=o,v_(e,!1,t,n);try{var l=s(),u=Ut.S;if(u!==null&&u(o,l),l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=IC(l,i);Xu(e,t,c,Si(e))}else Xu(e,t,i,Si(e))}catch(f){Xu(e,t,{then:function(){},status:"rejected",reason:f},Si())}finally{ae.p=r,a!==null&&o.types!==null&&(a.types=o.types),Ut.T=a}}function GC(){}function s0(e,t,n,i){if(e.tag!==5)throw Error(j(476));var s=j1(e).queue;Q1(e,s,t,Ja,n===null?GC:function(){return $1(e),n(i)})}function j1(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ja,baseState:Ja,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fr,lastRenderedState:Ja},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:fr,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function $1(e){var t=j1(e);t.next===null&&(t=e.alternate.memoizedState),Xu(e,t.next.queue,{},Si())}function __(){return xn(Ml)}function tb(){return Ye().memoizedState}function eb(){return Ye().memoizedState}function VC(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=Si();e=ta(n);var i=ea(t,e,n);i!==null&&(ii(i,t,n),Gu(i,t,n)),t={cache:e_()},e.payload=t;return}t=t.return}}function kC(e,t,n){var i=Si();n={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},hd(e)?ib(t,n):(n=j0(e,t,n,i),n!==null&&(ii(n,e,i),sb(n,t,i)))}function nb(e,t,n){var i=Si();Xu(e,t,n,i)}function Xu(e,t,n,i){var s={lane:i,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(hd(e))ib(t,s);else{var r=e.alternate;if(e.lanes===0&&(r===null||r.lanes===0)&&(r=t.lastRenderedReducer,r!==null))try{var a=t.lastRenderedState,o=r(a,n);if(s.hasEagerState=!0,s.eagerState=o,Mi(o,a))return rd(e,t,s,0),_e===null&&sd(),!1}catch{}if(n=j0(e,t,s,i),n!==null)return ii(n,e,i),sb(n,t,i),!0}return!1}function v_(e,t,n,i){if(i={lane:2,revertLane:C_(),gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},hd(e)){if(t)throw Error(j(479))}else t=j0(e,n,i,2),t!==null&&ii(t,e,2)}function hd(e){var t=e.alternate;return e===Ft||t!==null&&t===Ft}function ib(e,t){ol=Bf=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function sb(e,t,n){if((n&4194048)!==0){var i=t.lanes;i&=e.pendingLanes,n|=i,t.lanes=n,VM(e,n)}}var Ff={readContext:xn,use:ud,useCallback:ke,useContext:ke,useEffect:ke,useImperativeHandle:ke,useLayoutEffect:ke,useInsertionEffect:ke,useMemo:ke,useReducer:ke,useRef:ke,useState:ke,useDebugValue:ke,useDeferredValue:ke,useTransition:ke,useSyncExternalStore:ke,useId:ke,useHostTransitionStatus:ke,useFormState:ke,useActionState:ke,useOptimistic:ke,useMemoCache:ke,useCacheRefresh:ke,useEffectEvent:ke},rb={readContext:xn,use:ud,useCallback:function(e,t){return Wn().memoizedState=[e,t===void 0?null:t],e},useContext:xn,useEffect:DS,useImperativeHandle:function(e,t,n){n=n!=null?n.concat([e]):null,df(4194308,4,q1.bind(null,t,e),n)},useLayoutEffect:function(e,t){return df(4194308,4,e,t)},useInsertionEffect:function(e,t){df(4,2,e,t)},useMemo:function(e,t){var n=Wn();t=t===void 0?null:t;var i=e();if(ro){qr(!0);try{e()}finally{qr(!1)}}return n.memoizedState=[i,t],i},useReducer:function(e,t,n){var i=Wn();if(n!==void 0){var s=n(t);if(ro){qr(!0);try{n(t)}finally{qr(!1)}}}else s=t;return i.memoizedState=i.baseState=s,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:s},i.queue=e,e=e.dispatch=kC.bind(null,Ft,e),[i.memoizedState,e]},useRef:function(e){var t=Wn();return e={current:e},t.memoizedState=e},useState:function(e){e=n0(e);var t=e.queue,n=nb.bind(null,Ft,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:m_,useDeferredValue:function(e,t){var n=Wn();return g_(n,e,t)},useTransition:function(){var e=n0(!1);return e=Q1.bind(null,Ft,e.queue,!0,!1),Wn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var i=Ft,s=Wn();if(Xt){if(n===void 0)throw Error(j(407));n=n()}else{if(n=t(),_e===null)throw Error(j(349));($t&127)!==0||L1(i,t,n)}s.memoizedState=n;var r={value:n,getSnapshot:t};return s.queue=r,DS(U1.bind(null,i,r,e),[e]),i.flags|=2048,ml(9,{destroy:void 0},O1.bind(null,i,r,n,t),null),n},useId:function(){var e=Wn(),t=_e.identifierPrefix;if(Xt){var n=Rs,i=ws;n=(i&~(1<<32-xi(i)-1)).toString(32)+n,t="_"+t+"R_"+n,n=zf++,0<n&&(t+="H"+n.toString(32)),t+="_"}else n=PC++,t="_"+t+"r_"+n.toString(32)+"_";return e.memoizedState=t},useHostTransitionStatus:__,useFormState:wS,useActionState:wS,useOptimistic:function(e){var t=Wn();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=v_.bind(null,Ft,!0,n),n.dispatch=t,[e,t]},useMemoCache:f_,useCacheRefresh:function(){return Wn().memoizedState=VC.bind(null,Ft)},useEffectEvent:function(e){var t=Wn(),n={impl:e};return t.memoizedState=n,function(){if((re&2)!==0)throw Error(j(440));return n.impl.apply(void 0,arguments)}}},ab={readContext:xn,use:ud,useCallback:Z1,useContext:xn,useEffect:p_,useImperativeHandle:Y1,useInsertionEffect:X1,useLayoutEffect:W1,useMemo:J1,useReducer:ff,useRef:V1,useState:function(){return ff(fr)},useDebugValue:m_,useDeferredValue:function(e,t){var n=Ye();return K1(n,pe.memoizedState,e,t)},useTransition:function(){var e=ff(fr)[0],t=Ye().memoizedState;return[typeof e=="boolean"?e:yc(e),t]},useSyncExternalStore:N1,useId:tb,useHostTransitionStatus:__,useFormState:RS,useActionState:RS,useOptimistic:function(e,t){var n=Ye();return B1(n,pe,e,t)},useMemoCache:f_,useCacheRefresh:eb,useEffectEvent:k1},XC={readContext:xn,use:ud,useCallback:Z1,useContext:xn,useEffect:p_,useImperativeHandle:Y1,useInsertionEffect:X1,useLayoutEffect:W1,useMemo:J1,useReducer:pg,useRef:V1,useState:function(){return pg(fr)},useDebugValue:m_,useDeferredValue:function(e,t){var n=Ye();return pe===null?g_(n,e,t):K1(n,pe.memoizedState,e,t)},useTransition:function(){var e=pg(fr)[0],t=Ye().memoizedState;return[typeof e=="boolean"?e:yc(e),t]},useSyncExternalStore:N1,useId:tb,useHostTransitionStatus:__,useFormState:CS,useActionState:CS,useOptimistic:function(e,t){var n=Ye();return pe!==null?B1(n,pe,e,t):(n.baseState=e,[e,n.queue.dispatch])},useMemoCache:f_,useCacheRefresh:eb,useEffectEvent:k1};function mg(e,t,n,i){t=e.memoizedState,n=n(i,t),n=n==null?t:ve({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var r0={enqueueSetState:function(e,t,n){e=e._reactInternals;var i=Si(),s=ta(i);s.payload=t,n!=null&&(s.callback=n),t=ea(e,s,i),t!==null&&(ii(t,e,i),Gu(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var i=Si(),s=ta(i);s.tag=1,s.payload=t,n!=null&&(s.callback=n),t=ea(e,s,i),t!==null&&(ii(t,e,i),Gu(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=Si(),i=ta(n);i.tag=2,t!=null&&(i.callback=t),t=ea(e,i,n),t!==null&&(ii(t,e,n),Gu(t,e,n))}};function NS(e,t,n,i,s,r,a){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(i,r,a):t.prototype&&t.prototype.isPureReactComponent?!$u(n,i)||!$u(s,r):!0}function LS(e,t,n,i){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,i),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,i),t.state!==e&&r0.enqueueReplaceState(t,t.state,null)}function ao(e,t){var n=t;if("ref"in t){n={};for(var i in t)i!=="ref"&&(n[i]=t[i])}if(e=e.defaultProps){n===t&&(n=ve({},n));for(var s in e)n[s]===void 0&&(n[s]=e[s])}return n}function ob(e){Cf(e)}function lb(e){console.error(e)}function ub(e){Cf(e)}function Hf(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(i){setTimeout(function(){throw i})}}function OS(e,t,n){try{var i=e.onCaughtError;i(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(s){setTimeout(function(){throw s})}}function a0(e,t,n){return n=ta(n),n.tag=3,n.payload={element:null},n.callback=function(){Hf(e,t)},n}function cb(e){return e=ta(e),e.tag=3,e}function hb(e,t,n,i){var s=n.type.getDerivedStateFromError;if(typeof s=="function"){var r=i.value;e.payload=function(){return s(r)},e.callback=function(){OS(t,n,i)}}var a=n.stateNode;a!==null&&typeof a.componentDidCatch=="function"&&(e.callback=function(){OS(t,n,i),typeof s!="function"&&(sa===null?sa=new Set([this]):sa.add(this));var o=i.stack;this.componentDidCatch(i.value,{componentStack:o!==null?o:""})})}function WC(e,t,n,i,s){if(n.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){if(t=n.alternate,t!==null&&eo(t,n,s,!0),n=Tn.current,n!==null){switch(n.tag){case 31:case 13:case 19:return Ln===null?Zf():n.alternate===null&&Xe===0&&(Xe=3),n.flags&=-257,n.flags|=65536,n.lanes=s,i===Uf?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([i]):t.add(i),Mg(e,i,s)),!1;case 22:return n.flags|=65536,i===Uf?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([i])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([i]):n.add(i)),Mg(e,i,s)),!1}throw Error(j(435,n.tag))}return Mg(e,i,s),Zf(),!1}if(Xt)return t=Tn.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=s,i!==Zg&&(e=Error(j(422),{cause:i}),ec(Xi(e,n)))):(i!==Zg&&(t=Error(j(423),{cause:i}),ec(Xi(t,n))),e=e.current.alternate,e.flags|=65536,s&=-s,e.lanes|=s,i=Xi(i,n),s=a0(e.stateNode,i,s),dg(e,s),Xe!==4&&(Xe=2)),!1;var r=Error(j(520),{cause:i});if(r=Xi(r,n),Zu===null?Zu=[r]:Zu.push(r),Xe!==4&&(Xe=2),t===null)return!0;i=Xi(i,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=s&-s,n.lanes|=e,e=a0(n.stateNode,i,e),dg(n,e),!1;case 1:if(t=n.type,r=n.stateNode,(n.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||r!==null&&typeof r.componentDidCatch=="function"&&(sa===null||!sa.has(r))))return n.flags|=65536,s&=-s,n.lanes|=s,s=cb(s),hb(s,e,n,i),dg(n,s),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var y_=Error(j(461)),$e=!1;function sn(e,t,n,i){t.child=e===null?E1(t,null,n,i):so(t,e.child,n,i)}function US(e,t,n,i,s){n=n.render;var r=t.ref;if("ref"in i){var a={};for(var o in i)o!=="ref"&&(a[o]=i[o])}else a=i;return no(t),i=l_(e,t,n,a,r,s),o=u_(),e!==null&&!$e?(c_(e,t,s),dr(e,t,s)):(Xt&&o&&ad(t),t.flags|=1,sn(e,t,i,s),t.child)}function IS(e,t,n,i,s){if(e===null){var r=n.type;return typeof r=="function"&&!$0(r)&&r.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=r,fb(e,t,r,i,s)):(e=uf(n.type,null,i,t,t.mode,s),e.ref=t.ref,e.return=t,t.child=e)}if(r=e.child,!S_(e,s)){var a=r.memoizedProps;if(n=n.compare,n=n!==null?n:$u,n(a,i)&&e.ref===t.ref)return dr(e,t,s)}return t.flags|=1,e=or(r,i),e.ref=t.ref,e.return=t,t.child=e}function fb(e,t,n,i,s){if(e!==null){var r=e.memoizedProps;if($u(r,i)&&e.ref===t.ref)if($e=!1,t.pendingProps=i=r,S_(e,s))(e.flags&131072)!==0&&($e=!0);else return t.lanes=e.lanes,dr(e,t,s)}return o0(e,t,n,i,s)}function db(e,t,n,i){var s=i.children,r=e!==null?e.memoizedState:null;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),i.mode==="hidden"){if((t.flags&128)!==0){if(r=r!==null?r.baseLanes|n:n,e!==null){for(i=t.child=e.child,s=0;i!==null;)s=s|i.lanes|i.childLanes,i=i.sibling;i=s&~r}else i=0,t.child=null;return PS(e,t,r,n,i)}if((n&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&hf(t,r!==null?r.cachePool:null),r!==null?TS(t,r):t0(),R1(t);else return i=t.lanes=536870912,PS(e,t,r!==null?r.baseLanes|n:n,n,i)}else r!==null?(hf(t,r.cachePool),TS(t,r),ia(),t.memoizedState=null):(e!==null&&hf(t,null),t0(),ia());return sn(e,t,s,n),t.child}function Wu(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function PS(e,t,n,i,s){var r=n_();return r=r===null?null:{parent:je._currentValue,pool:r},t.memoizedState={baseLanes:n,cachePool:r},e!==null&&hf(t,null),t0(),R1(t),e!==null&&eo(e,t,i,!0),t.childLanes=s,null}function pf(e,t){return t=fd({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function BS(e,t,n){return so(t,e.child,null,n),e=pf(t,t.pendingProps),e.flags|=2,mi(t),t.memoizedState=null,e}function qC(e,t,n){var i=t.pendingProps,s=(t.flags&128)!==0;if(t.flags&=-129,e===null){if(Xt){if(i.mode==="hidden")return e=pf(t,i),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Wu(null,e);if(e0(t),(e=be)?(e=dT(e,Wi),e=e!==null&&e.data==="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:la!==null?{id:ws,overflow:Rs}:null,retryLane:536870912,hydrationErrors:null},n=v1(e),n.return=t,t.child=n,mn=t,be=null)):e=null,e===null)throw ua(t);return t.lanes=536870912,null}return pf(t,i)}var r=e.memoizedState;if(r!==null){var a=r.dehydrated;if(e0(t),s)if(t.flags&256)t.flags&=-257,t=BS(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(j(558));else if($e||eo(e,t,n,!1),s=(n&e.childLanes)!==0,$e||s){if(ca.current===null){if(i=_e,i!==null&&(a=kM(i,n),a!==0&&a!==r.retryLane))throw r.retryLane=a,ho(e,a),ii(i,e,a),y_;Zf()}t=BS(e,t,n)}else e=r.treeContext,be=qi(a.nextSibling),mn=t,Xt=!0,$r=null,Wi=!1,e!==null&&x1(t,e),t=pf(t,i),t.flags|=134221824;return t}return e=or(e.child,{mode:i.mode,children:i.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Go(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(j(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function o0(e,t,n,i,s){return no(t),n=l_(e,t,n,i,void 0,s),i=u_(),e!==null&&!$e?(c_(e,t,s),dr(e,t,s)):(Xt&&i&&ad(t),t.flags|=1,sn(e,t,n,s),t.child)}function zS(e,t,n,i,s,r){return no(t),t.updateQueue=null,n=D1(t,i,n,s),C1(e),i=u_(),e!==null&&!$e?(c_(e,t,r),dr(e,t,r)):(Xt&&i&&ad(t),t.flags|=1,sn(e,t,n,r),t.child)}function FS(e,t,n,i,s){if(no(t),t.stateNode===null){var r=jo,a=n.contextType;typeof a=="object"&&a!==null&&(r=xn(a)),r=new n(i,r),t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=r0,t.stateNode=r,r._reactInternals=t,r=t.stateNode,r.props=i,r.state=t.memoizedState,r.refs={},s_(t),a=n.contextType,r.context=typeof a=="object"&&a!==null?xn(a):jo,r.state=t.memoizedState,a=n.getDerivedStateFromProps,typeof a=="function"&&(mg(t,n,a,i),r.state=t.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(a=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),a!==r.state&&r0.enqueueReplaceState(r,r.state,null),ku(t,i,r,s),Vu(),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!0}else if(e===null){r=t.stateNode;var o=t.memoizedProps,l=ao(n,o);r.props=l;var u=r.context,c=n.contextType;a=jo,typeof c=="object"&&c!==null&&(a=xn(c));var f=n.getDerivedStateFromProps;c=typeof f=="function"||typeof r.getSnapshotBeforeUpdate=="function",o=t.pendingProps!==o,c||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(o||u!==a)&&LS(t,r,i,a),Xr=!1;var h=t.memoizedState;r.state=h,ku(t,i,r,s),Vu(),u=t.memoizedState,o||h!==u||Xr?(typeof f=="function"&&(mg(t,n,f,i),u=t.memoizedState),(l=Xr||NS(t,n,l,i,h,u,a))?(c||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount()),typeof r.componentDidMount=="function"&&(t.flags|=4194308)):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=i,t.memoizedState=u),r.props=i,r.state=u,r.context=a,i=l):(typeof r.componentDidMount=="function"&&(t.flags|=4194308),i=!1)}else{r=t.stateNode,jg(e,t),a=t.memoizedProps,c=ao(n,a),r.props=c,f=t.pendingProps,h=r.context,u=n.contextType,l=jo,typeof u=="object"&&u!==null&&(l=xn(u)),o=n.getDerivedStateFromProps,(u=typeof o=="function"||typeof r.getSnapshotBeforeUpdate=="function")||typeof r.UNSAFE_componentWillReceiveProps!="function"&&typeof r.componentWillReceiveProps!="function"||(a!==f||h!==l)&&LS(t,r,i,l),Xr=!1,h=t.memoizedState,r.state=h,ku(t,i,r,s),Vu();var d=t.memoizedState;a!==f||h!==d||Xr||e!==null&&e.dependencies!==null&&Of(e.dependencies)?(typeof o=="function"&&(mg(t,n,o,i),d=t.memoizedState),(c=Xr||NS(t,n,c,i,h,d,l)||e!==null&&e.dependencies!==null&&Of(e.dependencies))?(u||typeof r.UNSAFE_componentWillUpdate!="function"&&typeof r.componentWillUpdate!="function"||(typeof r.componentWillUpdate=="function"&&r.componentWillUpdate(i,d,l),typeof r.UNSAFE_componentWillUpdate=="function"&&r.UNSAFE_componentWillUpdate(i,d,l)),typeof r.componentDidUpdate=="function"&&(t.flags|=4),typeof r.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof r.componentDidUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),t.memoizedProps=i,t.memoizedState=d),r.props=i,r.state=d,r.context=l,i=c):(typeof r.componentDidUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=4),typeof r.getSnapshotBeforeUpdate!="function"||a===e.memoizedProps&&h===e.memoizedState||(t.flags|=1024),i=!1)}return r=i,Go(e,t),i=(t.flags&128)!==0,r||i?(r=t.stateNode,n=i&&typeof n.getDerivedStateFromError!="function"?null:r.render(),t.flags|=1,e!==null&&i?(t.child=so(t,e.child,null,s),t.child=so(t,null,n,s)):sn(e,t,n,s),t.memoizedState=r.state,e=t.child):e=dr(e,t,s),e}function HS(e,t,n,i){return to(),t.flags|=256,sn(e,t,n,i),t.child}var l0={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function u0(e){return{baseLanes:e,cachePool:M1()}}function c0(e,t,n){return e=e!==null?e.childLanes&~n:0,t&&(e|=_i),e}function pb(e,t,n){var i=t.pendingProps,s=!1,r=(t.flags&128)!==0,a;if((a=r)||(a=e!==null&&e.memoizedState===null?!1:(Mn.current&2)!==0),a&&(s=!0,t.flags&=-129),a=(t.flags&32)!==0,t.flags&=-33,e===null){if(Xt){if(s?na(t):ia(),(e=be)?(e=dT(e,Wi),e=e!==null&&e.data!=="&"?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:la!==null?{id:ws,overflow:Rs}:null,retryLane:536870912,hydrationErrors:null},n=v1(e),n.return=t,t.child=n,mn=t,be=null)):e=null,e===null)throw ua(t);return O_(e)?t.lanes=32:t.lanes=536870912,null}return r=i.children,i=i.fallback,s?(ia(),s=t.mode,r=fd({mode:"hidden",children:r},s),i=Ka(i,s,n,null),r.return=t,i.return=t,r.sibling=i,t.child=r,i=t.child,i.memoizedState=u0(n),i.childLanes=c0(e,a,n),t.memoizedState=l0,Wu(null,i)):(na(t),x_(t,r))}var o=e.memoizedState;if(o!==null){var l=o.dehydrated;if(l!==null)return YC(e,t,r,a,i,l,o,n)}return s?(ia(),s=i.fallback,r=t.mode,o=e.child,l=o.sibling,i=or(o,{mode:"hidden",children:i.children}),i.subtreeFlags=o.subtreeFlags&1206910976,l!==null?s=or(l,s):(s=Ka(s,r,n,null),s.flags|=2),s.return=t,i.return=t,i.sibling=s,t.child=i,Wu(null,i),i=t.child,s=e.child.memoizedState,s===null?s=u0(n):(r=s.cachePool,r!==null?(o=je._currentValue,r=r.parent!==o?{parent:o,pool:o}:r):r=M1(),s={baseLanes:s.baseLanes|n,cachePool:r}),i.memoizedState=s,i.childLanes=c0(e,a,n),t.memoizedState=l0,Wu(e.child,i)):(na(t),n=e.child,e=n.sibling,n=or(n,{mode:"visible",children:i.children}),n.return=t,n.sibling=null,e!==null&&(a=t.deletions,a===null?(t.deletions=[e],t.flags|=16):a.push(e)),t.child=n,t.memoizedState=null,n)}function x_(e,t){return t=fd({mode:"visible",children:t},e.mode),t.return=e,e.child=t}function fd(e,t){return e=ni(22,e,null,t),e.lanes=0,e}function Zh(e,t,n){return so(t,e.child,null,n),e=x_(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function YC(e,t,n,i,s,r,a,o){if(n)return t.flags&256?(na(t),t.flags&=-257,Zh(e,t,o)):t.memoizedState!==null?(ia(),t.child=e.child,t.flags|=128,null):(ia(),r=s.fallback,a=t.mode,s=fd({mode:"visible",children:s.children},a),r=Ka(r,a,o,null),r.flags|=2,s.return=t,r.return=t,s.sibling=r,t.child=s,so(t,e.child,null,o),s=t.child,s.memoizedState=u0(o),s.childLanes=c0(e,i,o),t.memoizedState=l0,Wu(null,s));if(na(t),O_(r)){if(i=r.nextSibling&&r.nextSibling.dataset,i)var l=i.dgst;return i=l,i!==""&&(s=Error(j(419)),s.stack="",s.digest=i,ec({value:s,source:null,stack:null})),Zh(e,t,o)}if($e||eo(e,t,o,!1),i=(o&e.childLanes)!==0,$e||i){if(ca.current!==null)return Zh(e,t,o);if(i=_e,i!==null&&(s=kM(i,o),s!==0&&s!==a.retryLane))throw a.retryLane=s,ho(e,s),ii(i,e,s),y_;return I0(r)||Zf(),Zh(e,t,o)}return I0(r)?(t.flags|=192,t.child=e.child,null):(e=a.treeContext,be=qi(r.nextSibling),mn=t,Xt=!0,$r=null,Wi=!1,e!==null&&x1(t,e),t=x_(t,s.children),t.flags|=134221824,t)}function GS(e,t,n){e.lanes|=t;var i=e.alternate;i!==null&&(i.lanes|=t),cf(e.return,t,n)}function VS(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Pf(n)===null&&(t=e),e=e.sibling}return t}function Jh(e,t,n,i,s,r){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s,treeForkCount:r}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=i,a.tail=n,a.tailMode=s,a.treeForkCount=r)}function gg(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function h0(e,t,n){var i=t.pendingProps,s=i.revealOrder,r=i.tail;i=i.children;var a=Mn.current;if(t.flags&128)return ic(t,a),null;var o=(a&2)!==0;if(o?(a=a&1|2,t.flags|=128):a&=1,ic(t,a),s==="backwards"&&e!==null?(gg(e),sn(e,t,i,n),gg(e)):sn(e,t,i,n),i=Xt?tc:0,!o&&e!==null&&(e.flags&128)!==0)t:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&GS(e,n,t);else if(e.tag===19)GS(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(s){case"backwards":n=VS(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null,gg(t)),Jh(t,!0,s,null,r,i);break;case"unstable_legacy-backwards":for(n=null,s=t.child,t.child=null;s!==null;){if(e=s.alternate,e!==null&&Pf(e)===null){t.child=s;break}e=s.sibling,s.sibling=n,n=s,s=e}Jh(t,!0,n,null,r,i);break;case"together":Jh(t,!1,null,null,void 0,i);break;case"independent":t.memoizedState=null;break;default:n=VS(t.child),n===null?(s=t.child,t.child=null):(s=n.sibling,n.sibling=null),Jh(t,!1,s,n,r,i)}return t.child}function kS(e,t,n){var i=t.pendingProps;return Zr(t,t.type,i.value),sn(e,t,i.children,n),t.child}function dr(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),fa|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(eo(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(j(153));if(t.child!==null){for(e=t.child,n=or(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=or(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function S_(e,t){return(e.lanes&t)!==0?!0:(e=e.dependencies,!!(e!==null&&Of(e)))}function ZC(e,t,n){switch(t.tag){case 3:Ef(t,t.stateNode.containerInfo),Zr(t,je,e.memoizedState.cache),to();break;case 27:case 5:zg(t);break;case 4:Ef(t,t.stateNode.containerInfo);break;case 10:Zr(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,e0(t),null;break;case 13:var i=t.memoizedState;if(i!==null){if(i.dehydrated!==null)return na(t),t.flags|=128,null;i=eo(e,t,n,!1);var s=t.child.childLanes;return i||(n&s)!==0?pb(e,t,n):(na(t),e=dr(e,t,n),e!==null?e.sibling:null)}na(t);break;case 19:if(t.flags&128)return h0(e,t,n);if(s=(e.flags&128)!==0,i=(n&t.childLanes)!==0,i||(eo(e,t,n,!1),i=(n&t.childLanes)!==0),s){if(i)return h0(e,t,n);t.flags|=128}if(s=t.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),ic(t,Mn.current),i)break;return null;case 22:return t.lanes=0,db(e,t,n,t.pendingProps);case 24:Zr(t,je,e.memoizedState.cache)}return dr(e,t,n)}function mb(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)$e=!0;else{if(!S_(e,n)&&(t.flags&128)===0)return $e=!1,ZC(e,t,n);$e=(e.flags&131072)!==0}else $e=!1,Xt&&(t.flags&1048576)!==0&&y1(t,tc,t.index);switch(t.lanes=0,t.tag){case 16:t:{var i=t.pendingProps;if(e=Wa(t.elementType),t.type=e,typeof e=="function")$0(e)?(i=ao(e,i),t.tag=1,t=FS(null,t,e,i,n)):(t.tag=0,t=o0(null,t,e,i,n));else{if(e!=null){var s=e.$$typeof;if(s===H0){t.tag=11,t=US(null,t,e,i,n);break t}else if(s===G0){t.tag=14,t=IS(null,t,e,i,n);break t}else if(s===Es){t.tag=10,t.type=e,t=kS(null,t,n);break t}}throw t=Pg(e)||e,Error(j(306,t,""))}}return t;case 0:return o0(e,t,t.type,t.pendingProps,n);case 1:return i=t.type,s=ao(i,t.pendingProps),FS(e,t,i,s,n);case 3:t:{if(Ef(t,t.stateNode.containerInfo),e===null)throw Error(j(387));i=t.pendingProps;var r=t.memoizedState;s=r.element,jg(e,t),ku(t,i,null,n);var a=t.memoizedState;if(i=a.cache,Zr(t,je,i),i!==r.cache&&Kg(t,[je],n,!0),Vu(),i=a.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:a.cache},t.updateQueue.baseState=r,t.memoizedState=r,t.flags&256){t=HS(e,t,i,n);break t}else if(i!==s){s=Xi(Error(j(424)),t),ec(s),t=HS(e,t,i,n);break t}else for(e=t.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,be=qi(e.firstChild),mn=t,Xt=!0,$r=null,Wi=!0,n=E1(t,null,i,n),t.child=n;n;)n.flags=n.flags&-3|134221824,n=n.sibling;else{if(to(),i===s){t=dr(e,t,n);break t}sn(e,t,i,n)}t=t.child}return t;case 26:return Go(e,t),e===null?(n=gM(t.type,null,t.pendingProps,null))?t.memoizedState=n:Xt||(t.stateNode=sT(t.type,t.pendingProps,jr.current,t)):t.memoizedState=gM(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return zg(t),e===null&&Xt&&(i=t.stateNode=pT(t.type,t.pendingProps,jr.current),mn=t,Wi=!0,s=be,pa(t.type)?(P0=s,be=qi(i.firstChild)):be=s),sn(e,t,t.pendingProps.children,n),Go(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&Xt&&((s=i=be)&&(i=H3(i,t.type,t.pendingProps,Wi),i!==null?(t.stateNode=i,mn=t,be=qi(i.firstChild),Wi=!1,s=!0):s=!1),s||ua(t)),zg(t),s=t.type,r=t.pendingProps,a=e!==null?e.memoizedProps:null,i=r.children,L0(s,r)?i=null:a!==null&&L0(s,a)&&(t.flags|=32),t.memoizedState!==null&&(s=l_(e,t,BC,null,null,n),Ml._currentValue=s),Go(e,t),sn(e,t,i,n),t.child;case 6:return e===null&&Xt&&((e=n=be)&&(n=G3(n,t.pendingProps,Wi),n!==null?(t.stateNode=n,mn=t,be=null,e=!0):e=!1),e||ua(t)),null;case 13:return pb(e,t,n);case 4:return Ef(t,t.stateNode.containerInfo),i=t.pendingProps,e===null?t.child=so(t,null,i,n):sn(e,t,i,n),t.child;case 11:return US(e,t,t.type,t.pendingProps,n);case 7:return i=t.pendingProps,Go(e,t),sn(e,t,i,n),t.child;case 8:return sn(e,t,t.pendingProps.children,n),t.child;case 12:return sn(e,t,t.pendingProps.children,n),t.child;case 10:return kS(e,t,n);case 9:return s=t.type._context,i=t.pendingProps.children,no(t),s=xn(s),i=i(s),t.flags|=1,sn(e,t,i,n),t.child;case 14:return IS(e,t,t.type,t.pendingProps,n);case 15:return fb(e,t,t.type,t.pendingProps,n);case 19:return h0(e,t,n);case 31:return qC(e,t,n);case 22:return db(e,t,n,t.pendingProps);case 24:return no(t),i=xn(je),e===null?(s=n_(),s===null&&(s=_e,r=e_(),s.pooledCache=r,r.refCount++,r!==null&&(s.pooledCacheLanes|=n),s=r),t.memoizedState={parent:i,cache:s},s_(t),Zr(t,je,s)):((e.lanes&n)!==0&&(jg(e,t),ku(t,null,null,n),Vu()),s=e.memoizedState,r=t.memoizedState,s.parent!==i?(s={parent:i,cache:i},t.memoizedState=s,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=s),Zr(t,je,i)):(i=r.cache,Zr(t,je,i),i!==s.cache&&Kg(t,[je],n,!0))),sn(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),i=t.pendingProps,i.name!=null&&i.name!=="auto"?t.flags|=e===null?18882560:18874368:Xt&&ad(t),e!==null&&e.memoizedProps.name!==i.name?t.flags|=4194816:Go(e,t),sn(e,t,i.children,n),t.child;case 29:throw t.pendingProps}throw Error(j(156,t.tag))}function sr(e){e.flags|=4}function _g(e,t,n,i,s){var r;if((r=(e.mode&32)!==0)&&(r=n===null?yM(t,i):yM(t,i)&&(i.src!==n.src||i.srcSet!==n.srcSet)),r){if(e.flags|=16777216,(s&335544128)===s)if(e.stateNode.complete)e.flags|=8192;else if(Xb())e.flags|=8192;else throw ja=Uf,i_}else e.flags&=-16777217}function XS(e,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!vT(t))if(Xb())e.flags|=8192;else throw ja=Uf,i_}function Kh(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag!==22?HM():536870912,e.lanes|=t,gl|=t)}function Ru(e,t){if(!Xt)switch(e.tailMode){case"visible":break;case"collapsed":for(var n=e.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:i.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function Me(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,i=0;if(t)for(var s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&1206910976,i|=s.flags&1206910976,s.return=e,s=s.sibling;else for(s=e.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=e,s=s.sibling;return e.subtreeFlags|=i,e.childLanes=n,t}function JC(e,t,n){var i=t.pendingProps;switch(t_(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Me(t),null;case 1:return Me(t),null;case 3:return n=t.stateNode,i=null,e!==null&&(i=e.memoizedState.cache),t.memoizedState.cache!==i&&(t.flags|=2048),lr(je),fl(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Fo(t)?sr(t):e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,fg())),Me(t),null;case 26:var s=t.type,r=t.memoizedState;return e===null?(sr(t),r!==null?(Me(t),XS(t,r)):(Me(t),_g(t,s,null,i,n))):r?r!==e.memoizedState?(sr(t),Me(t),XS(t,r)):(Me(t),t.flags&=-16777217):(e=e.memoizedProps,e!==i&&sr(t),Me(t),_g(t,s,e,i,n)),null;case 27:if(Af(t),n=jr.current,s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&sr(t);else{if(!i){if(t.stateNode===null)throw Error(j(166));return Me(t),t.subtreeFlags&=-33554433,null}e=Cs.current,Fo(t)?_S(t,e):(e=pT(s,i,n),t.stateNode=e,sr(t))}return Me(t),t.subtreeFlags&=-33554433,null;case 5:if(Af(t),s=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==i&&sr(t);else{if(!i){if(t.stateNode===null)throw Error(j(166));return Me(t),t.subtreeFlags&=-33554433,null}if(r=Cs.current,Fo(t))_S(t,r);else{var a=oc(jr.current);switch(r){case 1:r=a.createElementNS("http://www.w3.org/2000/svg",s);break;case 2:r=a.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;default:switch(s){case"svg":r=a.createElementNS("http://www.w3.org/2000/svg",s);break;case"math":r=a.createElementNS("http://www.w3.org/1998/Math/MathML",s);break;case"script":r=a.createElement("div"),r.innerHTML="<script><\/script>",r=r.removeChild(r.firstChild);break;case"select":r=typeof i.is=="string"?a.createElement("select",{is:i.is}):a.createElement("select"),i.multiple?r.multiple=!0:i.size&&(r.size=i.size);break;default:r=typeof i.is=="string"?a.createElement(s,{is:i.is}):a.createElement(s)}}r[yn]=t,r[ri]=i;t:for(a=t.child;a!==null;){if(a.tag===5||a.tag===6)r.appendChild(a.stateNode);else if(a.tag!==4&&a.tag!==27&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break t;for(;a.sibling===null;){if(a.return===null||a.return===t)break t;a=a.return}a.sibling.return=a.return,a=a.sibling}t.stateNode=r;t:switch(bn(r,s,i),s){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break t;case"img":i=!0;break t;default:i=!1}i&&sr(t)}}return Me(t),t.subtreeFlags&=-33554433,_g(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==i&&sr(t);else{if(typeof i!="string"&&t.stateNode===null)throw Error(j(166));if(e=jr.current,Fo(t)){if(e=t.stateNode,n=t.memoizedProps,i=null,s=mn,s!==null)switch(s.tag){case 27:case 5:i=s.memoizedProps}e[yn]=t,e=!!(e.nodeValue===n||i!==null&&i.suppressHydrationWarning===!0||nT(e.nodeValue,n)),e||ua(t,!0)}else e=oc(e).createTextNode(i),e[yn]=t,t.stateNode=e}return Me(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(i=Fo(t),n!==null){if(e===null){if(!i)throw Error(j(318));if(e=t.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(j(557));e[yn]=t}else to(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Me(t),e=!1}else n=fg(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(mi(t),t):(mi(t),null);if((t.flags&128)!==0)throw Error(j(558))}return Me(t),null;case 13:if(i=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(s=Fo(t),i!==null&&i.dehydrated!==null){if(e===null){if(!s)throw Error(j(318));if(s=t.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(j(317));s[yn]=t}else to(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;Me(t),s=!1}else s=fg(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=s),s=!0;if(!s)return t.flags&256?(mi(t),t):(mi(t),null)}return mi(t),(t.flags&128)!==0?(t.lanes=n,t):(n=i!==null,e=e!==null&&e.memoizedState!==null,n&&(i=t.child,s=null,i.alternate!==null&&i.alternate.memoizedState!==null&&i.alternate.memoizedState.cachePool!==null&&(s=i.alternate.memoizedState.cachePool.pool),r=null,i.memoizedState!==null&&i.memoizedState.cachePool!==null&&(r=i.memoizedState.cachePool.pool),r!==s&&(i.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Kh(t,t.updateQueue),Me(t),null);case 4:return fl(),e===null&&D_(t.stateNode.containerInfo),t.flags|=67108864,Me(t),null;case 10:return lr(t.type),Me(t),null;case 19:if(a_(t),i=t.memoizedState,i===null)return Me(t),null;if(s=(t.flags&128)!==0,r=i.rendering,r===null)if(s)Ru(i,!1);else{if(Xe!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(r=Pf(e),r!==null){for(t.flags|=128,Ru(i,!1),e=r.updateQueue,t.updateQueue=e,Kh(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)_1(n,e),n=n.sibling;return ic(t,Mn.current&1|2),Xt&&rr(t,i.treeForkCount),t.child}e=e.sibling}i.tail!==null&&vi()>qf&&(t.flags|=128,s=!0,Ru(i,!1),t.lanes=4194304)}else{if(!s)if(e=Pf(r),e!==null){if(t.flags|=128,s=!0,e=e.updateQueue,t.updateQueue=e,Kh(t,e),Ru(i,!0),i.tail===null&&i.tailMode!=="collapsed"&&i.tailMode!=="visible"&&!r.alternate&&!Xt)return Me(t),null}else 2*vi()-i.renderingStartTime>qf&&n!==536870912&&(t.flags|=128,s=!0,Ru(i,!1),t.lanes=4194304);i.isBackwards?(r.sibling=t.child,t.child=r):(e=i.last,e!==null?e.sibling=r:t.child=r,i.last=r)}if(i.tail!==null){e=i.tail;t:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break t}n=n.sibling}n=!0}return i.rendering=e,i.tail=e.sibling,i.renderingStartTime=vi(),e.sibling=null,r=Mn.current,r=s?r&1|2:r&1,i.tailMode==="visible"||i.tailMode==="collapsed"||!n||Xt?ic(t,r):(n=r,Te(Tn,t),Te(Mn,n),Ln===null&&(Ln=t)),Xt&&rr(t,i.treeForkCount),e}return Me(t),null;case 22:case 23:return mi(t),r_(),i=t.memoizedState!==null,e!==null?e.memoizedState!==null!==i&&(t.flags|=8192):i&&(t.flags|=8192),i?(n&536870912)!==0&&(t.flags&128)===0&&(Me(t),t.subtreeFlags&6&&(t.flags|=8192)):Me(t),n=t.updateQueue,n!==null&&Kh(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),i=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==n&&(t.flags|=2048),e!==null&&Sn(Qa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),lr(je),Me(t),null;case 25:return null;case 30:return t.flags|=33554432,Me(t),null}throw Error(j(156,t.tag))}function KC(e,t){switch(t_(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return lr(je),fl(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Af(t),null;case 31:if(t.memoizedState!==null){if(mi(t),t.alternate===null)throw Error(j(340));to()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(mi(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(j(340));to()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return a_(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return fl(),null;case 10:return lr(t.type),null;case 22:case 23:return mi(t),r_(),e!==null&&Sn(Qa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return lr(je),null;case 25:return null;default:return null}}function gb(e,t){switch(t_(t),t.tag){case 3:lr(je),fl();break;case 26:case 27:case 5:Af(t);break;case 4:fl();break;case 31:t.memoizedState!==null&&mi(t);break;case 13:mi(t);break;case 19:a_(t);break;case 10:lr(t.type);break;case 22:case 23:mi(t),r_(),e!==null&&Sn(Qa);break;case 24:lr(je)}}function xc(e,t){try{var n=t.updateQueue,i=n!==null?n.lastEffect:null;if(i!==null){var s=i.next;n=s;do{if((n.tag&e)===e){i=void 0;var r=n.create,a=n.inst;i=r(),a.destroy=i}n=n.next}while(n!==s)}}catch(o){fe(t,t.return,o)}}function ha(e,t,n){try{var i=t.updateQueue,s=i!==null?i.lastEffect:null;if(s!==null){var r=s.next;i=r;do{if((i.tag&e)===e){var a=i.inst,o=a.destroy;if(o!==void 0){a.destroy=void 0,s=t;var l=n,u=o;try{u()}catch(c){fe(s,l,c)}}}i=i.next}while(i!==r)}}catch(c){fe(t,t.return,c)}}function _b(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{w1(t,n)}catch(i){fe(e,e.return,i)}}}function vb(e,t,n){n.props=ao(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(i){fe(e,t,i)}}function bs(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var i=e.stateNode;break;case 30:var s=e.stateNode,r=cr(e.memoizedProps,s);(s.ref===null||s.ref.name!==r)&&(s.ref=lT(r)),i=s.ref;break;case 7:if(e.stateNode===null){var a=new bi(e);si(e.child,!1,z3,a,void 0,void 0),e.stateNode=a}i=e.stateNode;break;default:i=e.stateNode}typeof n=="function"?e.refCleanup=n(i):n.current=i}}catch(o){fe(e,t,o)}}function vn(e,t){var n=e.ref,i=e.refCleanup;if(n!==null)if(typeof i=="function")try{i()}catch(s){fe(e,t,s)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(s){fe(e,t,s)}else n.current=null}function Gf(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)fT(e.stateNode,t[n])}function WS(e){for(var t=e.return;t!==null&&(b_(t)&&fT(e.stateNode,t.stateNode),!M_(t));)t=t.return}function qu(e){for(var t=e.return;t!==null&&(b_(t)&&F3(e.stateNode,t.stateNode),!M_(t));)t=t.return}function M_(e){return e.tag===5||e.tag===3||e.tag===27}function b_(e){return e&&e.tag===7&&e.stateNode!==null}function f0(e){var t=e.type,n=e.memoizedProps,i=e.stateNode;try{t:switch(t){case"button":case"input":case"select":case"textarea":n.autoFocus&&i.focus();break t;case"img":n.src?i.src=n.src:n.srcSet&&(i.srcset=n.srcSet)}}catch(s){fe(e,e.return,s)}}function vg(e,t,n){try{var i=e.stateNode;x3(i,e.type,n,t),i[ri]=t}catch(s){fe(e,e.return,s)}}function yb(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&pa(e.type)||e.tag===4}function yg(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||yb(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&pa(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function d0(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(s,t):(t=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,t.appendChild(s),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=As)),Gf(e,i),ie=!0;else if(s!==4&&(s===27&&(Gf(e,i),i=null,pa(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(d0(e,t,n,i),e=e.sibling;e!==null;)d0(e,t,n,i),e=e.sibling}function Vf(e,t,n,i){var s=e.tag;if(s===5||s===6)s=e.stateNode,t?n.insertBefore(s,t):n.appendChild(s),Gf(e,i),ie=!0;else if(s!==4&&(s===27&&(Gf(e,i),i=null,pa(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(Vf(e,t,n,i),e=e.sibling;e!==null;)Vf(e,t,n,i),e=e.sibling}function xb(e){var t=e.stateNode,n=e.memoizedProps;try{for(var i=e.type,s=t.attributes;s.length;)t.removeAttributeNode(s[0]);bn(t,i,n),t[yn]=e,t[ri]=n}catch(r){fe(e,e.return,r)}}var kf=!1,gi=null;function qS(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(kf=!0)}var Ts=null;function YS(){var e=Ts;return Ts=null,e}var ei=0;function Rl(e,t,n,i,s){return ei=0,Sb(e.child,t,n,i,s)}function Sb(e,t,n,i,s){for(var r=!1;e!==null;){if(e.tag===5){var a=e.stateNode;if(i!==null){var o=O0(a);i.push(o),o.view&&(r=!0)}else r||O0(a).view&&(r=!0);kf=!0,rT(a,ei===0?t:t+"_"+ei,n),ei++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&s||Sb(e.child,t,n,i,s)&&(r=!0));e=e.sibling}return r}function Ns(e,t){for(;e!==null;)e.tag===5?aT(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&t||Ns(e.child,t)),e=e.sibling}function mf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(mf(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name==="auto")throw Error(j(544));var n=t.name;t=gr(t.default,t.share),t!=="none"&&(Rl(e,n,t,null,!1)||Ns(e.child,!1))}e=e.sibling}}function p0(e,t){if(e.tag===30){var n=e.stateNode,i=e.memoizedProps,s=cr(i,n),r=gr(i.default,n.paired?i.share:i.enter);r!=="none"?Rl(e,s,r,null,!1)?(mf(e),n.paired||t||_l(e,i.onEnter)):Ns(e.child,!1):mf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)p0(e,t),e=e.sibling;else mf(e)}function m0(e){if(gi!==null&&gi.size!==0){var t=gi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.memoizedProps,i=n.name;if(i!=null&&i!=="auto"){var s=t.get(i);if(s!==void 0){var r=gr(n.default,n.share);if(r!=="none"&&(Rl(e,i,r,null,!1)?(r=e.stateNode,s.paired=r,r.paired=s,_l(e,n.onShare)):Ns(e.child,!1)),t.delete(i),t.size===0)break}}}m0(e)}e=e.sibling}}}function g0(e){if(e.tag===30){var t=e.memoizedProps,n=cr(t,e.stateNode),i=gi!==null?gi.get(n):void 0,s=gr(t.default,i!==void 0?t.share:t.exit);s!=="none"&&(Rl(e,n,s,null,!1)?i!==void 0?(s=e.stateNode,i.paired=s,s.paired=i,gi.delete(n),_l(e,t.onShare)):_l(e,t.onExit):Ns(e.child,!1)),gi!==null&&m0(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)g0(e),e=e.sibling;else gi!==null&&m0(e)}function Mb(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=cr(t,e.stateNode);t=gr(t.default,t.update),e.flags&=-5,t!=="none"&&Rl(e,n,t,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&Mb(e);e=e.sibling}}function _0(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.stateNode;t.paired!==null&&(t.paired=null,Ns(e.child,!1))}_0(e)}e=e.sibling}}function gf(e){if(e.tag===30)e.stateNode.paired=null,Ns(e.child,!1),_0(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)gf(e),e=e.sibling;else _0(e)}function bb(e){for(e=e.child;e!==null;)e.tag===30?Ns(e.child,!1):(e.subtreeFlags&33554432)!==0&&bb(e),e=e.sibling}function T_(e,t,n,i,s,r,a){for(var o=!1;t!==null;){if(t.tag===5){var l=t.stateNode;if(r!==null&&ei<r.length){var u=r[ei],c=O0(l);(u.view||c.view)&&(o=!0);var f;if(f=(e.flags&4)===0)if(c.clip)f=!0;else{f=u.rect;var h=c.rect;f=f.y!==h.y||f.x!==h.x||f.height!==h.height||f.width!==h.width}f&&(e.flags|=4),c.abs?c=!u.abs:(u=u.rect,c=c.rect,c=u.height!==c.height||u.width!==c.width),c&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&rT(l,ei===0?n:n+"_"+ei,s),o&&(e.flags&4)!==0||(Ts===null&&(Ts=[]),Ts.push(l,ei===0?i:i+"_"+ei,t.memoizedProps)),ei++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&a?e.flags|=t.flags&32:T_(e,t.child,n,i,s,r,a)&&(o=!0));t=t.sibling}return o}function Tb(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,i=e.stateNode,s=cr(n,i),r=gr(n.default,n.update);if(t){i=i.clones;var a=i===null?null:i.map(A3)}else a=e.memoizedState,e.memoizedState=null;i=e;var o=e.child;ei=0,s=T_(i,o,s,s,r,a,!1),(e.flags&4)!==0&&s&&(t||_l(e,n.onUpdate))}else(e.subtreeFlags&33554432)!==0&&Tb(e,t);e=e.sibling}}var fn=!1,oe=!1,xs=!1,xg=!1,ZS=typeof WeakSet=="function"?WeakSet:Set,dn=null,Ss=!1,Pu=!1,Xf=!1,v0=!1;function QC(e,t,n){if(e=e.containerInfo,D0=bl,e=u1(e),K0(e)){if("selectionStart"in e)var i={start:e.selectionStart,end:e.selectionEnd};else t:{i=(i=e.ownerDocument)&&i.defaultView||window;var s=i.getSelection&&i.getSelection();if(s&&s.rangeCount!==0){i=s.anchorNode;var r=s.anchorOffset,a=s.focusNode;s=s.focusOffset;try{i.nodeType,a.nodeType}catch{i=null;break t}var o=0,l=-1,u=-1,c=0,f=0,h=e,d=null;e:for(;;){for(var v;h!==i||r!==0&&h.nodeType!==3||(l=o+r),h!==a||s!==0&&h.nodeType!==3||(u=o+s),h.nodeType===3&&(o+=h.nodeValue.length),(v=h.firstChild)!==null;)d=h,h=v;for(;;){if(h===e)break e;if(d===i&&++c===r&&(l=o),d===a&&++f===s&&(u=o),(v=h.nextSibling)!==null)break;h=d,d=h.parentNode}h=v}i=l===-1||u===-1?null:{start:l,end:u}}else i=null}i=i||{start:0,end:0}}else i=null;for(N0={focusedElem:e,selectionRange:i},bl=!1,n=(n&335544064)===n,dn=t,t=n?9270:1024;dn!==null;){if(e=dn,n&&(i=e.deletions,i!==null))for(r=0;r<i.length;r++)n&&g0(i[r]);if(e.alternate===null&&(e.flags&2)!==0)n&&qS(e),Qh(n);else{if(e.tag===22){if(i=e.alternate,e.memoizedState!==null){i!==null&&i.memoizedState===null&&n&&g0(i),Qh(n);continue}else if(i!==null&&i.memoizedState!==null){n&&qS(e),Qh(n);continue}}i=e.child,(e.subtreeFlags&t)!==0&&i!==null?(i.return=e,dn=i):(n&&Mb(e),Qh(n))}}gi=null}function Qh(e){for(;dn!==null;){var t=dn,n=e,i=t.alternate,s=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((s&1024)!==0&&i!==null){n=void 0,s=i.memoizedProps,i=i.memoizedState;var r=t.stateNode;try{var a=ao(t.type,s);n=r.getSnapshotBeforeUpdate(a,i),r.__reactInternalSnapshotBeforeUpdate=n}catch(o){fe(t,t.return,o)}}break;case 3:if((s&1024)!==0){if(i=t.stateNode.containerInfo,n=i.nodeType,n===9)U0(i);else if(n===1)switch(i.nodeName){case"HEAD":case"HTML":case"BODY":U0(i);break;default:i.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&i!==null&&(n=cr(i.memoizedProps,i.stateNode),s=t.memoizedProps,s=gr(s.default,s.update),s!=="none"&&Rl(i,n,s,i.memoizedState=[],!0));break;default:if((s&1024)!==0)throw Error(j(163))}if(i=t.sibling,i!==null){i.return=t.return,dn=i;break}dn=t.return}}function Eb(e,t,n){var i=n.flags;switch(n.tag){case 0:case 11:case 15:Ms(e,n),i&4&&xc(5,n);break;case 1:if(Ms(e,n),i&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(a){fe(n,n.return,a)}else{var s=ao(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(s,t,e.__reactInternalSnapshotBeforeUpdate)}catch(a){fe(n,n.return,a)}}i&64&&_b(n),i&512&&bs(n,n.return);break;case 3:if(Ms(e,n),i&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{w1(e,t)}catch(a){fe(n,n.return,a)}}break;case 27:t===null&&i&4&&xb(n);case 26:case 5:Ms(e,n),t===null&&i&4&&f0(n),i&512&&bs(n,n.return);break;case 12:Ms(e,n);break;case 31:Ms(e,n),i&4&&Cb(e,n);break;case 13:Ms(e,n),i&4&&Db(e,n),i&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=u3.bind(null,n),V3(e,n))));break;case 22:if(i=n.memoizedState!==null||fn,!i){var r=t!==null&&t.memoizedState!==null||oe;t=fn,s=oe,fn=i,(oe=r)&&!s?(i=2,(n.subtreeFlags&8772)!==0&&(i|=1),rs(e,n,i)):Ms(e,n),fn=t,oe=s}break;case 30:Ms(e,n),i&512&&bs(n,n.return);break;case 7:i&512&&bs(n,n.return);default:Ms(e,n)}}function y0(e,t){for(e=e.child;e!==null;)Ab(e,t),e=e.sibling}function Ab(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var i=n.style;typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"}else{var s=e.stateNode,r=e.memoizedProps.style,a=r!=null&&r.hasOwnProperty("display")?r.display:null;s.style.display=a==null||typeof a=="boolean"?"":(""+a).trim()}}catch(l){fe(e,e.return,l)}x0(e,t);break;case 6:try{e.stateNode.nodeValue=t?"":e.memoizedProps,ie=!0}catch(l){fe(e,e.return,l)}break;case 18:try{var o=e.stateNode;t?cM(o,!0):cM(e.stateNode,!1)}catch(l){fe(e,e.return,l)}break;case 22:case 23:e.memoizedState===null&&y0(e,t);break;default:y0(e,t)}}function x0(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){t:{var n=e,i=t;switch(n.tag){case 4:Ab(n,i);break t;case 22:n.memoizedState===null&&x0(n,i);break t;default:x0(n,i)}}e=e.sibling}}function wb(e){var t=e.alternate;t!==null&&(e.alternate=null,wb(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&td(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var Oe=null,$n=!1;function ss(e,t,n){for(n=n.child;n!==null;)Rb(e,t,n),n=n.sibling}function Rb(e,t,n){if(yi&&typeof yi.onCommitFiberUnmount=="function")try{yi.onCommitFiberUnmount(dc,n)}catch{}switch(n.tag){case 26:oe||vn(n,t),ss(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!oe&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:oe||vn(n,t),qu(n);var i=Oe,s=$n;pa(n.type)&&(Oe=n.stateNode,$n=!1),ss(e,t,n),mT(n.stateNode,n.type,n.memoizedProps),Oe=i,$n=s;break;case 5:oe||vn(n,t),qu(n);case 6:if(n.tag===6&&qu(n),i=Oe,s=$n,Oe=null,ss(e,t,n),Oe=i,$n=s,Oe!==null)if($n)try{(Oe.nodeType===9?Oe.body:Oe.nodeName==="HTML"?Oe.ownerDocument.body:Oe).removeChild(n.stateNode),ie=!0}catch(r){fe(n,t,r)}else try{Oe.removeChild(n.stateNode),ie=!0}catch(r){fe(n,t,r)}break;case 18:Oe!==null&&($n?(e=Oe,uM(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,n.stateNode),Tl(e)):uM(Oe,n.stateNode));break;case 4:i=Oe,s=$n,Oe=n.stateNode.containerInfo,$n=!0,ss(e,t,n),Oe=i,$n=s;break;case 0:case 11:case 14:case 15:ha(2,n,t),oe||ha(4,n,t),ss(e,t,n);break;case 1:oe||(vn(n,t),i=n.stateNode,typeof i.componentWillUnmount=="function"&&vb(n,t,i)),ss(e,t,n);break;case 21:ss(e,t,n);break;case 22:oe=(i=oe)||n.memoizedState!==null,ss(e,t,n),oe=i;break;case 30:vn(n,t),ss(e,t,n);break;case 7:oe||vn(n,t),ss(e,t,n);break;default:ss(e,t,n)}}function Cb(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Tl(e)}catch(n){fe(t,t.return,n)}}}function Db(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Tl(e)}catch(n){fe(t,t.return,n)}}function jC(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new ZS),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new ZS),t;default:throw Error(j(435,e.tag))}}function jh(e,t){var n=jC(e);t.forEach(function(i){if(!n.has(i)){n.add(i);var s=c3.bind(null,e,i);i.then(s,s)}})}function kn(e,t,n){var i=t.deletions;if(i!==null)for(var s=0;s<i.length;s++){var r=i[s],a=e,o=t,l=o;t:for(;l!==null;){switch(l.tag){case 27:if(pa(l.type)){Oe=l.stateNode,$n=!1;break t}break;case 5:Oe=l.stateNode,$n=!1;break t;case 3:case 4:Oe=l.stateNode.containerInfo,$n=!0;break t}l=l.return}if(Oe===null)throw Error(j(160));Rb(a,o,r),Oe=null,$n=!1,a=r.alternate,a!==null&&(a.return=null),r.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Nb(t,e,n),t=t.sibling}var as=null;function Nb(e,t,n){var i=e.alternate,s=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s&4&&(i=e.updateQueue,i=i!==null?i.events:null,i!==null))for(var r=0;r<i.length;r++){var a=i[r];a.ref.impl=a.nextImpl}kn(t,e,n),Xn(e),s&4&&(ha(3,e,e.return),xc(3,e),ha(5,e,e.return));break;case 1:kn(t,e,n),Xn(e),s&512&&(oe||i===null||vn(i,i.return)),s&64&&fn&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(r=as,kn(t,e,n),Xn(e),s&512&&(oe||i===null||vn(i,i.return)),s&4)if(s=i!==null?i.memoizedState:null,n=e.memoizedState,i===null)if(n===null)if(e.stateNode===null)if(fn)e.stateNode=sT(e.type,e.memoizedProps,t.containerInfo,e);else{t:{t=e.type,n=e.memoizedProps,s=r.ownerDocument||r;e:switch(t){case"title":i=s.getElementsByTagName("title")[0],(!i||i[gc]||i[yn]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=s.createElement(t),s.head.insertBefore(i,s.querySelector("head > title"))),bn(i,t,n),i[yn]=e,pn(i),t=i;break t;case"link":if(r=vM("link","href",s).get(t+(n.href||""))){for(a=0;a<r.length;a++)if(i=r[a],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(a,1);break e}}i=s.createElement(t),bn(i,t,n),s.head.appendChild(i);break;case"meta":if(r=vM("meta","content",s).get(t+(n.content||""))){for(a=0;a<r.length;a++)if(i=r[a],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(a,1);break e}}i=s.createElement(t),bn(i,t,n),s.head.appendChild(i);break;default:throw Error(j(468,t))}i[yn]=e,pn(i),t=i}e.stateNode=t}else fn||B0(r,e.type,e.stateNode);else e.stateNode=_M(r,n,e.memoizedProps);else s!==n?(s===null?(t=i.stateNode,t===null||oe||t.parentNode.removeChild(t)):s.count--,n===null?fn||B0(r,e.type,e.stateNode):_M(r,n,e.memoizedProps)):n===null&&e.stateNode!==null&&vg(e,e.memoizedProps,i.memoizedProps);break;case 27:kn(t,e,n),Xn(e),s&512&&(oe||i===null||vn(i,i.return)),i!==null&&s&4&&vg(e,e.memoizedProps,i.memoizedProps);break;case 5:if(r=xs,xs=!1,kn(t,e,n),xs=r,Xn(e),s&512&&(oe||i===null||vn(i,i.return)),e.flags&32){t=e.stateNode;try{pl(t,""),ie=!0}catch(c){fe(e,e.return,c)}}s&4&&e.stateNode!=null&&(t=e.memoizedProps,vg(e,t,i!==null?i.memoizedProps:t)),s&1024&&(xg=!0);break;case 6:if(kn(t,e,n),Xn(e),s&4){if(e.stateNode===null)throw Error(j(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,ie=!0}catch(c){fe(e,e.return,c)}}break;case 3:if(ie=!1,xf=null,r=as,as=lc(t.containerInfo),kn(t,e,n),as=r,Xn(e),s&4&&i!==null&&i.memoizedState.isDehydrated)try{Tl(t.containerInfo)}catch(c){fe(e,e.return,c)}xg&&(xg=!1,Lb(e)),ie=!1;break;case 4:s=xs,xs=fn,i=tS(),r=as,as=lc(e.stateNode.containerInfo),kn(t,e,n),Xn(e),as=r,ie&&Pu&&(Xf=!0),ie=i,xs=s;break;case 12:kn(t,e,n),Xn(e);break;case 31:kn(t,e,n),Xn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,jh(e,t)));break;case 13:kn(t,e,n),Xn(e),e.child.flags&8192&&e.memoizedState!==null!=(i!==null&&i.memoizedState!==null)&&(dd=vi()),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,jh(e,t)));break;case 22:r=e.memoizedState!==null,a=i!==null&&i.memoizedState!==null;var o=fn,l=oe,u=xs;fn=o||r,xs=u||r,oe=l||a,kn(t,e,n),oe=l,xs=u,fn=o,Xn(e),s&8192&&(t=e.stateNode,t._visibility=r?t._visibility&-2:t._visibility|1,!r||i===null||a||fn||oe||(t=a||oe,n=fn,i=oe,fn=r||fn,oe=t,Vr(e,2),fn=n,oe=i),!r&&xs||y0(e,r)),s&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,jh(e,n))));break;case 19:kn(t,e,n),Xn(e),s&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,jh(e,t)));break;case 30:s&512&&(oe||i===null||vn(i,i.return)),s=tS(),r=Pu,a=(n&335544064)===n,o=e.memoizedProps,Pu=a&&gr(o.default,o.update)!=="none",kn(t,e,n),Xn(e),a&&i!==null&&ie&&(e.flags|=4),Pu=r,ie=s;break;case 21:break;case 7:s&512&&(oe||i===null||vn(i,i.return)),i&&i.stateNode!==null&&(i.stateNode._fragmentFiber=e);default:kn(t,e,n),Xn(e)}}function Xn(e){var t=e.flags;if(t&2){try{for(var n,i=e.return;i!==null;){if(yb(i)){n=i;break}i=i.return}i=null;for(var s=e.return;s!==null;){if(b_(s)){var r=s.stateNode;i===null?i=[r]:i.push(r)}if(M_(s))break;s=s.return}var a=i;if(n==null)throw Error(j(160));switch(n.tag){case 27:var o=n.stateNode,l=yg(e);Vf(e,l,o,a);break;case 5:var u=n.stateNode;n.flags&32&&(pl(u,""),n.flags&=-33);var c=yg(e);Vf(e,c,u,a);break;case 3:case 4:var f=n.stateNode.containerInfo,h=yg(e);d0(e,h,f,a);break;default:throw Error(j(161))}}catch(d){fe(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Lb(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Lb(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,bl=!0,t.reset(),bl=!1),e=e.sibling}}function Ho(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Ob(t,e),t=t.sibling;else Tb(t,!1)}function Ob(e,t){var n=e.alternate;if(n===null)p0(e,!1);else switch(e.tag){case 3:if(v0=Ss=!1,YS(),Ho(t,e),!Ss&&!Xf){if(e=Ts,e!==null)for(var i=0;i<e.length;i+=3){n=e[i];var s=e[i+1];aT(n,e[i+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+s+")"})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),v0=!0}Ts=null;break;case 5:Ho(t,e);break;case 4:i=Ss,Ss=!1,Ho(t,e),Ss&&(Xf=!0),Ss=i;break;case 22:e.memoizedState===null&&(n.memoizedState!==null?p0(e,!1):Ho(t,e));break;case 30:i=Ss,s=YS(),Ss=!1,Ho(t,e),Ss&&(e.flags|=4);var r=e.memoizedProps,a=e.stateNode;t=cr(r,a),a=cr(n.memoizedProps,a);var o=gr(r.default,r.update);o==="none"?t=!1:(r=n.memoizedState,n.memoizedState=null,n=e.child,ei=0,t=T_(e,n,t,a,o,r,!0),ei!==(r===null?0:r.length)&&(e.flags|=32)),(e.flags&4)!==0&&t?(_l(e,e.memoizedProps.onUpdate),Ts=s):s!==null&&(s.push.apply(s,Ts),Ts=s),Ss=(e.flags&32)!==0?!0:i;break;default:Ho(t,e)}}function Ms(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Eb(e,t.alternate,t),t=t.sibling}function Vr(e,t){for(e=e.child;e!==null;){var n=e,i=t;switch(n.tag){case 0:case 11:case 14:case 15:ha(4,n,n.return),Vr(n,i);break;case 1:vn(n,n.return);var s=n.stateNode;typeof s.componentWillUnmount=="function"&&vb(n,n.return,s),Vr(n,i);break;case 27:(i&2)!==0&&mT(n.stateNode,n.type,n.memoizedProps);case 5:vn(n,n.return),n.tag!==5&&n.tag!==27||qu(n),Vr(n,i);break;case 6:qu(n);break;case 26:vn(n,n.return),s=n.stateNode,n.memoizedState!==null||s===null||oe||s.parentNode.removeChild(s),Vr(n,i);break;case 22:n.memoizedState===null&&Vr(n,i);break;case 30:vn(n,n.return),Vr(n,i);break;case 7:vn(n,n.return);default:Vr(n,i)}e=e.sibling}}function rs(e,t,n){for(n=(t.subtreeFlags&8772)!==0?n:n&-2,t=t.child;t!==null;){var i=t.alternate,s=e,r=t,a=r.flags,o=(n&1)!==0;switch(r.tag){case 0:case 11:case 15:rs(s,r,n),xc(4,r);break;case 1:if(rs(s,r,n),i=r,s=i.stateNode,typeof s.componentDidMount=="function")try{s.componentDidMount()}catch(c){fe(i,i.return,c)}if(i=r,s=i.updateQueue,s!==null){var l=i.stateNode;try{var u=s.shared.hiddenCallbacks;if(u!==null)for(s.shared.hiddenCallbacks=null,s=0;s<u.length;s++)A1(u[s],l)}catch(c){fe(i,i.return,c)}}o&&a&64&&_b(r),bs(r,r.return);break;case 27:(n&2)!==0&&xb(r);case 5:r.tag!==5&&r.tag!==27||WS(r),rs(s,r,n),o&&i===null&&a&4&&f0(r),bs(r,r.return);break;case 6:WS(r);break;case 26:l=r.stateNode,r.memoizedState!==null||l===null||fn||B0(lc(l.ownerDocument),r.type,l),rs(s,r,n),o&&i===null&&a&4&&f0(r),bs(r,r.return);break;case 12:rs(s,r,n);break;case 31:rs(s,r,n),o&&a&4&&Cb(s,r);break;case 13:rs(s,r,n),o&&a&4&&Db(s,r);break;case 22:r.memoizedState===null&&rs(s,r,n),bs(r,r.return);break;case 30:rs(s,r,n),bs(r,r.return);break;case 7:bs(r,r.return);default:rs(s,r,n)}t=t.sibling}}function E_(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&vc(n))}function A_(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&vc(e))}function Fi(e,t,n,i){var s=(n&335544064)===n;if(t.subtreeFlags&(s?10262:10256))for(t=t.child;t!==null;)Ub(e,t,n,i),t=t.sibling;else s&&bb(t)}function Ub(e,t,n,i){var s=(n&335544064)===n;s&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&gf(t);var r=t.flags;switch(t.tag){case 0:case 11:case 15:Fi(e,t,n,i),r&2048&&xc(9,t);break;case 1:Fi(e,t,n,i);break;case 3:Fi(e,t,n,i),s&&v0&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),r&2048&&(r=null,t.alternate!==null&&(r=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==r&&(t.refCount++,r!=null&&vc(r)));break;case 12:if(r&2048){Fi(e,t,n,i),r=t.stateNode;try{var a=t.memoizedProps,o=a.id,l=a.onPostCommit;typeof l=="function"&&l(o,t.alternate===null?"mount":"update",r.passiveEffectDuration,-0)}catch(u){fe(t,t.return,u)}}else Fi(e,t,n,i);break;case 31:Fi(e,t,n,i);break;case 13:Fi(e,t,n,i);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState!==null?(s&&o!==null&&o.memoizedState===null&&gf(o),a._visibility&2?Fi(e,t,n,i):Yu(e,t)):(s&&o!==null&&o.memoizedState!==null&&gf(t),a._visibility&2?Fi(e,t,n,i):(a._visibility|=2,Vo(e,t,n,i,(t.subtreeFlags&10256)!==0||!1))),r&2048&&E_(o,t);break;case 24:Fi(e,t,n,i),r&2048&&A_(t.alternate,t);break;case 30:s&&(r=t.alternate,r!==null&&(Ns(r.child,!0),Ns(t.child,!0))),Fi(e,t,n,i);break;default:Fi(e,t,n,i)}}function Vo(e,t,n,i,s){for(s=s&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var r=e,a=t,o=n,l=i,u=a.flags;switch(a.tag){case 0:case 11:case 15:Vo(r,a,o,l,s),xc(8,a);break;case 23:break;case 22:var c=a.stateNode;a.memoizedState!==null?c._visibility&2?Vo(r,a,o,l,s):Yu(r,a):(c._visibility|=2,Vo(r,a,o,l,s)),s&&u&2048&&E_(a.alternate,a);break;case 24:Vo(r,a,o,l,s),s&&u&2048&&A_(a.alternate,a);break;default:Vo(r,a,o,l,s)}t=t.sibling}}function Yu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,i=t,s=i.flags;switch(i.tag){case 22:Yu(n,i),s&2048&&E_(i.alternate,i);break;case 24:Yu(n,i),s&2048&&A_(i.alternate,i);break;default:Yu(n,i)}t=t.sibling}}var qa=8192;function ka(e,t,n){if(e.subtreeFlags&qa)for(e=e.child;e!==null;)Ib(e,t,n),e=e.sibling}function Ib(e,t,n){switch(e.tag){case 26:ka(e,t,n),e.flags&qa&&(e.memoizedState!==null?n2(n,as,e.memoizedState,e.memoizedProps):(e=e.stateNode,(t&335544128)===t&&xM(n,e)));break;case 5:ka(e,t,n),e.flags&qa&&(e=e.stateNode,(t&335544128)===t&&xM(n,e));break;case 3:case 4:var i=as;as=lc(e.stateNode.containerInfo),ka(e,t,n),as=i;break;case 22:e.memoizedState===null&&(i=e.alternate,i!==null&&i.memoizedState!==null?(i=qa,qa=16777216,ka(e,t,n),qa=i):ka(e,t,n));break;case 30:if((e.flags&qa)!==0&&(i=e.memoizedProps.name,i!=null&&i!=="auto")){var s=e.stateNode;s.paired=null,gi===null&&(gi=new Map),gi.set(i,s)}ka(e,t,n);break;default:ka(e,t,n)}}function Pb(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Cu(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];dn=i,zb(i,e)}Pb(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Bb(e),e=e.sibling}function Bb(e){switch(e.tag){case 0:case 11:case 15:Cu(e),e.flags&2048&&ha(9,e,e.return);break;case 3:Cu(e);break;case 12:Cu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,_f(e)):Cu(e);break;default:Cu(e)}}function _f(e){var t=e.deletions;if((e.flags&16)!==0){if(t!==null)for(var n=0;n<t.length;n++){var i=t[n];dn=i,zb(i,e)}Pb(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:ha(8,t,t.return),_f(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,_f(t));break;default:_f(t)}e=e.sibling}}function zb(e,t){for(;dn!==null;){var n=dn;switch(n.tag){case 0:case 11:case 15:ha(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var i=n.memoizedState.cachePool.pool;i!=null&&i.refCount++}break;case 24:vc(n.memoizedState.cache)}if(i=n.child,i!==null)i.return=n,dn=i;else t:for(n=e;dn!==null;){i=dn;var s=i.sibling,r=i.return;if(wb(i),i===n){dn=null;break t}if(s!==null){s.return=r,dn=s;break t}dn=r}}}var $C={getCacheForType:function(e){var t=xn(je),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return xn(je).controller.signal}},t3=typeof WeakMap=="function"?WeakMap:Map,re=0,_e=null,Zt=null,$t=0,ce=0,di=null,Jr=!1,Cl=!1,w_=!1,pr=0,Xe=0,fa=0,$a=0,Wf=0,_i=0,gl=0,Zu=null,ti=null,S0=!1,dd=0,Fb=0,qf=1/0,Yf=null,sa=null,Pe=0,ls=null,oo=null,Ds=0,M0=0,b0=null,Hb=null,ul=null,cl=null,hl=null,Ju=0,vf=null;function Si(){return(re&2)!==0&&$t!==0?$t&-$t:Ut.T!==null?C_():XM()}function Gb(){if(_i===0)if(($t&536870912)===0||Xt){var e=Fh;Fh<<=1,(Fh&3932160)===0&&(Fh=262144),_i=e}else _i=536870912;return e=Tn.current,e!==null&&(e.flags|=32),_i}function _l(e,t){if(t!=null){var n=e.stateNode,i=n.ref;i===null&&(i=n.ref=lT(cr(e.memoizedProps,n))),cl===null&&(cl=[]),cl.push(t.bind(null,i))}}function ii(e,t,n){(e===_e&&(ce===2||ce===9)||e.cancelPendingCommit!==null)&&(vl(e,0),Kr(e,$t,_i,!1)),mc(e,n),((re&2)===0||e!==_e)&&(e===_e&&((re&2)===0&&($a|=n),Xe===4&&Kr(e,$t,_i,!1)),Os(e))}function Vb(e,t,n){if((re&6)!==0)throw Error(j(327));var i=!n&&(t&127)===0&&(t&e.expiredLanes)===0||pc(e,t),s=i?i3(e,t):Sg(e,t,!0),r=i;do{if(s===0){Cl&&!i&&Kr(e,t,0,!1);break}else{if(n=e.current.alternate,r&&!e3(n)){s=Sg(e,t,!1),r=!1;continue}if(s===2){if(r=t,e.errorRecoveryDisabledLanes&r)var a=0;else a=e.pendingLanes&-536870913,a=a!==0?a:a&536870912?536870912:0;if(a!==0){t=a;t:{var o=e;s=Zu;var l=o.current.memoizedState.isDehydrated;if(l&&(vl(o,a).flags|=256),a=Sg(o,a,!1),a!==2&&a!==6){if(w_&&!l){o.errorRecoveryDisabledLanes|=r,$a|=r,s=4;break t}r=ti,ti=s,r!==null&&(ti===null?ti=r:ti.push.apply(ti,r))}s=a}if(r=!1,s!==2)continue}}if(s===1){vl(e,0),Kr(e,t,0,!0);break}t:{switch(i=e,r=s,r){case 0:case 1:throw Error(j(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Kr(i,t,_i,!Jr);break t;case 2:ti=null;break;case 3:case 5:break;default:throw Error(j(329))}if((t&62914560)===t&&(s=dd+300-vi(),10<s)){if(Kr(i,t,_i,!Jr),$f(i,0,!0)!==0)break t;Ds=t,i.timeoutHandle=N_(JS.bind(null,i,n,ti,Yf,S0,t,_i,$a,gl,Jr,r,"Throttled",-0,0),s);break t}JS(i,n,ti,Yf,S0,t,_i,$a,gl,Jr,r,null,-0,0)}}break}while(!0);Os(e)}function JS(e,t,n,i,s,r,a,o,l,u,c,f,h,d){e.timeoutHandle=-1;var v=t.subtreeFlags,y=(r&335544064)===r;if(f=null,(y||v&8192||(v&16785408)===16785408)&&(f={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:As},gi=null,Ib(t,r,f),y&&(v=f,y=e.containerInfo,y=(y.nodeType===9?y:y.ownerDocument).__reactViewTransition,y!=null&&(v.count++,v.waitingForViewTransition=!0,v=uc.bind(v),y.finished.then(v,v))),v=(r&62914560)===r?dd-vi():(r&4194048)===r?Fb-vi():0,v=i2(f,v),v!==null)){Ds=r,e.cancelPendingCommit=v(QS.bind(null,e,t,r,n,i,s,a,o,l,u,c,f,null,h,d)),Kr(e,r,a,!u);return}QS(e,t,r,n,i,s,a,o,l,u,c,f)}function e3(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var i=0;i<n.length;i++){var s=n[i],r=s.getSnapshot;s=s.value;try{if(!Mi(r(),s))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Kr(e,t,n,i){t=FM(e,t),t&=~Wf,t&=~$a,e.suspendedLanes|=t,e.pingedLanes&=~t,i&&(e.warmLanes|=t),i=e.expirationTimes;for(var s=t;0<s;){var r=31-xi(s),a=1<<r;i[r]=-1,s&=~a}n!==0&&GM(e,n,t)}function pd(){return(re&6)===0?(Sc(0,!1),!1):!0}function R_(){if(Zt!==null){if(ce===0)var e=Zt.return;else e=Zt,ar=fo=null,h_(e),al=null,nc=0,e=Zt;for(;e!==null;)gb(e.alternate,e),e=e.return;Zt=null}}function vl(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,b3(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Ds=0,R_(),_e=e,Zt=n=or(e.current,null),$t=t,ce=0,di=null,Jr=!1,Cl=pc(e,t),w_=!1,gl=_i=Wf=$a=fa=Xe=0,ti=Zu=null,S0=!1,pr=FM(e,t),sd(),n}function kb(e,t){Ft=null,Ut.H=Ff,t===wl||t===od?(t=MS(),ce=3):t===i_?(t=MS(),ce=4):ce=t===y_?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,di=t,Zt===null&&(Xe=1,Hf(e,Xi(t,e.current)))}function Xb(){var e=Tn.current;return e===null?!0:($t&4194048)===$t?Ln===null:($t&62914560)===$t||($t&536870912)!==0?e===Ln:!1}function Wb(){var e=Ut.H;return Ut.H=Ff,e===null?Ff:e}function qb(){var e=Ut.A;return Ut.A=$C,e}function Zf(){Xe=4,Jr||($t&4194048)!==$t&&Tn.current!==null||(Cl=!0),(fa&134217727)===0&&($a&134217727)===0||_e===null||Kr(_e,$t,_i,!1)}function Sg(e,t,n){var i=re;re|=2;var s=Wb(),r=qb();(_e!==e||$t!==t)&&(Yf=null,vl(e,t)),t=!1;var a=Xe;t:do try{if(ce!==0&&Zt!==null){var o=Zt,l=di;switch(ce){case 8:R_(),a=6;break t;case 3:case 2:case 9:case 6:Tn.current===null&&(t=!0);var u=ce;if(ce=0,di=null,el(e,o,l,u),n&&Cl){a=0;break t}break;default:u=ce,ce=0,di=null,el(e,o,l,u)}}n3(),a=Xe;break}catch(c){kb(e,c)}while(!0);return t&&e.shellSuspendCounter++,ar=fo=null,re=i,Ut.H=s,Ut.A=r,Zt===null&&(_e=null,$t=0,sd()),a}function n3(){for(;Zt!==null;)Yb(Zt)}function i3(e,t){var n=re;re|=2;var i=Wb(),s=qb();_e!==e||$t!==t?(Yf=null,qf=vi()+500,vl(e,t)):Cl=pc(e,t);t:do try{if(ce!==0&&Zt!==null){t=Zt;var r=di;e:switch(ce){case 1:ce=0,di=null,el(e,t,r,1);break;case 2:case 9:if(SS(r)){ce=0,di=null,KS(t);break}t=function(){ce!==2&&ce!==9||_e!==e||(ce=7),Os(e)},r.then(t,t);break t;case 3:ce=7;break t;case 4:ce=5;break t;case 7:SS(r)?(ce=0,di=null,KS(t)):(ce=0,di=null,el(e,t,r,7));break;case 5:var a=null;switch(Zt.tag){case 26:a=Zt.memoizedState;case 5:case 27:var o=Zt;if(a?vT(a):o.stateNode.complete){ce=0,di=null;var l=o.sibling;if(l!==null)Zt=l;else{var u=o.return;u!==null?(Zt=u,md(u)):Zt=null}break e}}ce=0,di=null,el(e,t,r,5);break;case 6:ce=0,di=null,el(e,t,r,6);break;case 8:R_(),Xe=6;break t;default:throw Error(j(462))}}s3();break}catch(c){kb(e,c)}while(!0);return ar=fo=null,Ut.H=i,Ut.A=s,re=n,Zt!==null?0:(_e=null,$t=0,sd(),Xe)}function s3(){for(;Zt!==null&&!SR();)Yb(Zt)}function Yb(e){var t=mb(e.alternate,e,pr);e.memoizedProps=e.pendingProps,t===null?md(e):Zt=t}function KS(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=zS(n,t,t.pendingProps,t.type,void 0,$t);break;case 11:t=zS(n,t,t.pendingProps,t.type.render,t.ref,$t);break;case 5:h_(t);var i=t;i===mn&&(Xt?(Lf(i),i.tag===5&&i.stateNode!=null&&(be=i.stateNode)):(Lf(i),Xt=!0));default:gb(n,t),t=Zt=_1(t,pr),t=mb(n,t,pr)}e.memoizedProps=e.pendingProps,t===null?md(e):Zt=t}function el(e,t,n,i){ar=fo=null,h_(t),al=null,nc=0;var s=t.return;try{if(WC(e,s,t,n,$t)){Xe=1,Hf(e,Xi(n,e.current)),Zt=null;return}}catch(r){if(s!==null)throw Zt=s,r;Xe=1,Hf(e,Xi(n,e.current)),Zt=null;return}t.flags&32768?(Xt||i===1?e=!0:Cl||($t&536870912)!==0?e=!1:(Jr=e=!0,(i===2||i===9||i===3||i===6)&&(i=Tn.current,i!==null&&i.tag===13&&(i.flags|=16384))),Zb(t,e)):md(t)}function md(e){var t=e;do{if((t.flags&32768)!==0){Zb(t,Jr);return}e=t.return;var n=JC(t.alternate,t,pr);if(n!==null){Zt=n;return}if(t=t.sibling,t!==null){Zt=t;return}Zt=t=e}while(t!==null);Xe===0&&(Xe=5)}function Zb(e,t){do{var n=KC(e.alternate,e);if(n!==null){n.flags&=32767,Zt=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){Zt=e;return}Zt=e=n}while(e!==null);Xe=6,Zt=null}function QS(e,t,n,i,s,r,a,o,l,u,c,f){e.cancelPendingCommit=null;do gd();while(Pe!==0);if((re&6)!==0)throw Error(j(327));if(t!==null){if(t===e.current)throw Error(j(177));e===_e&&(Zt=_e=null,$t=0),oo=t,ls=e,Ds=n,b0=s,Hb=i,r3(e,t,n,a,o,l,f)}}function r3(e,t,n,i,s,r,a){var o=t.lanes|t.childLanes;if(M0=o,o|=Q0,NR(e,n,o,i,s,r),cl=null,(n&335544064)===n?(hl=OC(e),i=10262):(hl=null,i=10256),(t.subtreeFlags&i)!==0||(t.flags&i)!==0?(e.callbackNode=null,e.callbackPriority=0,h3(wf,function(){return w0(),null})):(e.callbackNode=null,e.callbackPriority=0),kf=!1,i=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||i){i=Ut.T,Ut.T=null,s=ae.p,ae.p=2,r=re,re|=4;try{QC(e,t,n)}finally{re=r,ae.p=s,Ut.T=i}}Pe=1,kf?ul=C3(a,e.containerInfo,hl,T0,E0,o3,A0,w0,a3,null,null):(T0(),E0(),A0())}function a3(e){if(Pe!==0){var t=ls.onRecoverableError;t(e,{componentStack:null})}}function o3(){Pe===3&&(Pe=0,Ob(oo,ls),Pe=4)}function T0(){if(Pe===1){Pe=0;var e=ls,t=oo,n=Ds,i=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||i){i=Ut.T,Ut.T=null;var s=ae.p;ae.p=2;var r=re;re|=4;try{Pu=Xf=!1,Nb(t,e,n),n=N0;var a=u1(e.containerInfo),o=n.focusedElem,l=n.selectionRange;if(a!==o&&o&&o.ownerDocument&&l1(o.ownerDocument.documentElement,o)){if(l!==null&&K0(o)){var u=l.start,c=l.end;if(c===void 0&&(c=u),"selectionStart"in o)o.selectionStart=u,o.selectionEnd=Math.min(c,o.value.length);else{var f=o.ownerDocument||document,h=f&&f.defaultView||window;if(h.getSelection){var d=h.getSelection(),v=o.textContent.length,y=Math.min(l.start,v),_=l.end===void 0?y:Math.min(l.end,v);!d.extend&&y>_&&(a=_,_=y,y=a);var p=dS(o,y),m=dS(o,_);if(p&&m&&(d.rangeCount!==1||d.anchorNode!==p.node||d.anchorOffset!==p.offset||d.focusNode!==m.node||d.focusOffset!==m.offset)){var x=f.createRange();x.setStart(p.node,p.offset),d.removeAllRanges(),y>_?(d.addRange(x),d.extend(m.node,m.offset)):(x.setEnd(m.node,m.offset),d.addRange(x))}}}}for(f=[],d=o;d=d.parentNode;)d.nodeType===1&&f.push({element:d,left:d.scrollLeft,top:d.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<f.length;o++){var S=f[o];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}bl=!!D0,N0=D0=null}finally{re=r,ae.p=s,Ut.T=i}}e.current=t,Pe=2}}function E0(){if(Pe===2){Pe=0;var e=ls,t=oo,n=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||n){n=Ut.T,Ut.T=null;var i=ae.p;ae.p=2;var s=re;re|=4;try{Eb(e,t.alternate,t)}finally{re=s,ae.p=i,Ut.T=n}}Pe=3}}function A0(){if(Pe===4||Pe===3){Pe=0;var e=ul;ul=null,MR();var t=ls,n=oo,i=Ds,s=Hb,r=(i&335544064)===i?10262:10256;if((n.subtreeFlags&r)!==0||(n.flags&r)!==0?Pe=5:(Pe=0,oo=ls=null,Jb(t,t.pendingLanes)),r=t.pendingLanes,r===0&&(sa=null),X0(i),n=n.stateNode,yi&&typeof yi.onCommitFiberRoot=="function")try{yi.onCommitFiberRoot(dc,n,void 0,(n.current.flags&128)===128)}catch{}if(s!==null){n=Ut.T,r=ae.p,ae.p=2,Ut.T=null;try{for(var a=t.onRecoverableError,o=0;o<s.length;o++){var l=s[o];a(l.value,{componentStack:l.stack})}}finally{Ut.T=n,ae.p=r}}if(s=cl,a=hl,hl=null,s!==null&&(cl=null,a===null&&(a=[]),e!==null))for(l=0;l<s.length;l++)n=(0,s[l])(a),n!==void 0&&e.finished.finally(n);(Ds&3)!==0&&gd(),Os(t),r=t.pendingLanes,(i&261930)!==0&&(r&42)!==0?t===vf?Ju++:(Ju=0,vf=t):(Ju=0,vf=null),Sc(0,!1)}}function Jb(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,vc(t)))}function gd(){return ul!==null&&(ul.skipTransition(),ul=null),T0(),E0(),A0(),w0()}function w0(){if(Pe!==5)return!1;var e=ls,t=M0;M0=0;var n=X0(Ds),i=Ut.T,s=ae.p;try{ae.p=32>n?32:n,Ut.T=null,n=b0,b0=null;var r=ls,a=Ds;if(Pe=0,oo=ls=null,Ds=0,(re&6)!==0)throw Error(j(331));var o=re;if(re|=4,Bb(r.current),Ub(r,r.current,a,n),re=o,Sc(0,!1),yi&&typeof yi.onPostCommitFiberRoot=="function")try{yi.onPostCommitFiberRoot(dc,r)}catch{}return!0}finally{ae.p=s,Ut.T=i,Jb(e,t)}}function jS(e,t,n){t=Xi(n,t),t=a0(e.stateNode,t,2),e=ea(e,t,2),e!==null&&(mc(e,2),Os(e))}function fe(e,t,n){if(e.tag===3)jS(e,e,n);else for(;t!==null;){if(t.tag===3){jS(t,e,n);break}else if(t.tag===1){var i=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(sa===null||!sa.has(i))){e=Xi(n,e),n=cb(2),i=ea(t,n,2),i!==null&&(hb(n,i,t,e),mc(i,2),Os(i));break}}t=t.return}}function Mg(e,t,n){var i=e.pingCache;if(i===null){i=e.pingCache=new t3;var s=new Set;i.set(t,s)}else s=i.get(t),s===void 0&&(s=new Set,i.set(t,s));s.has(n)||(w_=!0,s.add(n),e=l3.bind(null,e,t,n),t.then(e,e))}function l3(e,t,n){var i=e.pingCache;i!==null&&i.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,_e===e&&($t&n)===n&&((Xe===4||Xe===3&&($t&62914560)===$t&&300>vi()-dd)&&(re&2)===0?vl(e,0):Wf|=n,gl===$t&&(gl=0)),Os(e)}function Kb(e,t){t===0&&(t=HM()),e=ho(e,t),e!==null&&(mc(e,t),Os(e))}function u3(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Kb(e,n)}function c3(e,t){var n=0;switch(e.tag){case 31:case 13:var i=e.stateNode,s=e.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=e.stateNode;break;case 22:i=e.stateNode._retryCache;break;default:throw Error(j(314))}i!==null&&i.delete(t),Kb(e,n)}function h3(e,t){return V0(e,t)}var yl=null,ko=null,R0=!1,Jf=!1,bg=!1,Qr=0;function Os(e){e!==ko&&e.next===null&&(ko===null?yl=ko=e:ko=ko.next=e),Jf=!0,R0||(R0=!0,d3())}function Sc(e,t){if(!bg&&Jf){bg=!0;do for(var n=!1,i=yl;i!==null;){if(!t)if(e!==0){var s=i.pendingLanes;if(s===0)var r=0;else{var a=i.suspendedLanes,o=i.pingedLanes;r=(1<<31-xi(42|e)+1)-1,r&=s&~(a&~o),r=r&201326741?r&201326741|1:r?r|2:0}r!==0&&(n=!0,$S(i,r))}else r=$t,r=$f(i,i===_e?r:0,i.cancelPendingCommit!==null||i.timeoutHandle!==-1),(r&3)===0||pc(i,r)||(n=!0,$S(i,r));i=i.next}while(n);bg=!1}}function f3(){Qb()}function Qb(){Jf=R0=!1;var e=0;Qr!==0&&M3()&&(e=Qr);for(var t=vi(),n=null,i=yl;i!==null;){var s=i.next,r=jb(i,t);r===0?(i.next=null,n===null?yl=s:n.next=s,s===null&&(ko=n)):(n=i,(e!==0||(r&3)!==0)&&(Jf=!0)),i=s}Pe!==0&&Pe!==5||Sc(e,!1),Qr!==0&&(Qr=0)}function jb(e,t){for(var n=e.suspendedLanes,i=e.pingedLanes,s=e.expirationTimes,r=e.pendingLanes&-62914561;0<r;){var a=31-xi(r),o=1<<a,l=s[a];l===-1?((o&n)===0||(o&i)!==0)&&(s[a]=DR(o,t)):l<=t&&(e.expiredLanes|=o),r&=~o}if(t=_e,n=$t,n=$f(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i=e.callbackNode,n===0||e===t&&(ce===2||ce===9)||e.cancelPendingCommit!==null)return i!==null&&i!==null&&eg(i),e.callbackNode=null,e.callbackPriority=0;if((n&3)===0||pc(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(i!==null&&eg(i),X0(n)){case 2:case 8:n=BM;break;case 32:n=wf;break;case 268435456:n=zM;break;default:n=wf}return i=$b.bind(null,e),n=V0(n,i),e.callbackPriority=t,e.callbackNode=n,t}return i!==null&&i!==null&&eg(i),e.callbackPriority=2,e.callbackNode=null,2}function $b(e,t){if(Pe!==0&&Pe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(gd()&&e.callbackNode!==n)return null;var i=$t;return i=$f(e,e===_e?i:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),i===0?null:(Vb(e,i,t),jb(e,vi()),e.callbackNode!=null&&e.callbackNode===n?$b.bind(null,e):null)}function $S(e,t){if(gd())return null;Vb(e,t,!0)}function d3(){T3(function(){(re&6)!==0?V0(PM,f3):Qb()})}function C_(){if(Qr===0){var e=io;e===0&&(e=zh,zh<<=1,(zh&261888)===0&&(zh=256)),Qr=e}return Qr}function tM(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:af(e)}function p3(e,t,n,i,s){if(t==="submit"&&n&&n.stateNode===s){var r=tM((s[ri]||null).action),a=i.submitter;a&&(t=(t=a[ri]||null)?tM(t.formAction):a.getAttribute("formAction"),t!==null&&(r=t,a=null));var o=new ed("action","action",null,i,s);e.push({event:o,listeners:[{instance:null,listener:function(){if(i.defaultPrevented){if(Qr!==0){var l=new FormData(s,a);s0(n,{pending:!0,data:l,method:s.method,action:r},null,l)}}else typeof r=="function"&&(o.preventDefault(),l=new FormData(s,a),s0(n,{pending:!0,data:l,method:s.method,action:r},r,l))},currentTarget:s}]})}}for($h=0;$h<Yg.length;$h++)tf=Yg[$h],eM=tf.toLowerCase(),nM=tf[0].toUpperCase()+tf.slice(1),us(eM,"on"+nM);var tf,eM,nM,$h;us(h1,"onAnimationEnd");us(f1,"onAnimationIteration");us(d1,"onAnimationStart");us("dblclick","onDoubleClick");us("focusin","onFocus");us("focusout","onBlur");us(EC,"onTransitionRun");us(AC,"onTransitionStart");us(wC,"onTransitionCancel");us(p1,"onTransitionEnd");dl("onMouseEnter",["mouseout","mouseover"]);dl("onMouseLeave",["mouseout","mouseover"]);dl("onPointerEnter",["pointerout","pointerover"]);dl("onPointerLeave",["pointerout","pointerover"]);uo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));uo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));uo("onBeforeInput",["compositionend","keypress","textInput","paste"]);uo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));uo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));uo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var rc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),m3=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(rc));function tT(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var i=e[n],s=i.event;i=i.listeners;t:{var r=void 0;if(t)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,u=o.currentTarget;if(o=o.listener,l!==r&&s.isPropagationStopped())break t;r=o,s.currentTarget=u;try{r(s)}catch(c){Cf(c)}s.currentTarget=null,r=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,u=o.currentTarget,o=o.listener,l!==r&&s.isPropagationStopped())break t;r=o,s.currentTarget=u;try{r(s)}catch(c){Cf(c)}s.currentTarget=null,r=l}}}}function Yt(e,t){var n=t[Kx];n===void 0&&(n=t[Kx]=new Set);var i=e+"__bubble";n.has(i)||(eT(t,e,2,!1),n.add(i))}function Tg(e,t,n){var i=0;t&&(i|=4),eT(n,e,i,t)}var ef="_reactListening"+Math.random().toString(36).slice(2);function D_(e){if(!e[ef]){e[ef]=!0,qM.forEach(function(n){n!=="selectionchange"&&(m3.has(n)||Tg(n,!1,e),Tg(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[ef]||(t[ef]=!0,Tg("selectionchange",!1,t))}}function eT(e,t,n,i){switch(ET(t)){case 2:var s=o2;break;case 8:s=l2;break;default:s=B_}n=s.bind(null,t,n,e),s=void 0,!kg||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(s=!0),i?s!==void 0?e.addEventListener(t,n,{capture:!0,passive:s}):e.addEventListener(t,n,!0):s!==void 0?e.addEventListener(t,n,{passive:s}):e.addEventListener(t,n,!1)}function Eg(e,t,n,i,s){var r=i;if((t&1)===0&&(t&2)===0&&i!==null)t:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===s)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&a.stateNode.containerInfo===s)return;a=a.return}for(;o!==null;){if(a=Ya(o),a===null)return;if(l=a.tag,l===5||l===6||l===26||l===27){i=r=a;continue t}o=o.parentNode}}i=i.return}t1(function(){var u=r,c=q0(n),f=[];t:{var h=m1.get(e);if(h!==void 0){var d=ed,v=e;switch(e){case"keypress":if(lf(n)===0)break t;case"keydown":case"keyup":d=eC;break;case"focusin":v="focus",d=og;break;case"focusout":v="blur",d=og;break;case"beforeblur":case"afterblur":d=og;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":d=sS;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":d=kR;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":d=aC;break;case h1:case f1:case d1:d=qR;break;case p1:d=lC;break;case"scroll":case"scrollend":d=GR;break;case"wheel":d=cC;break;case"copy":case"cut":case"paste":d=ZR;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":d=aS;break;case"submit":d=sC;break;case"toggle":case"beforetoggle":d=fC}var y=(t&4)!==0,_=!y&&(e==="scroll"||e==="scrollend"),p=y?h!==null?h+"Capture":null:h;y=[];for(var m=u,x;m!==null;){var S=m;if(x=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||x===null||p===null||(S=Qu(m,p),S!=null&&y.push(ac(m,S,x))),_)break;m=m.return}0<y.length&&(h=new d(h,v,null,n,c),f.push({event:h,listeners:y}))}}if((t&7)===0){t:{if(d=e==="mouseover"||e==="pointerover",h=e==="mouseout"||e==="pointerout",d&&n!==Vg&&(v=n.relatedTarget||n.fromElement)&&(Ya(v)||v[El]))break t;(h||d)&&(v=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,h?(d=n.relatedTarget||n.toElement,h=u,d=d?Ya(d):null,d!==null&&(_=fc(d),y=d.tag,d!==_||y!==5&&y!==27&&y!==6)&&(d=null)):(h=null,d=u),h!==d&&(y=sS,S="onMouseLeave",p="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(y=aS,S="onPointerLeave",p="onPointerEnter",m="pointer"),_=h==null?v:Uu(h),x=d==null?v:Uu(d),v=new y(S,m+"leave",h,n,c),v.target=_,v.relatedTarget=x,S=null,Ya(c)===u&&(y=new y(p,m+"enter",d,n,c),y.target=x,y.relatedTarget=_,S=y),_=S,y=h&&d?Dg(h,d,g3):null,h!==null&&iM(f,v,h,y,!1),d!==null&&_!==null&&iM(f,_,d,y,!0)))}t:{if(h=u?Uu(u):window,d=h.nodeName&&h.nodeName.toLowerCase(),d==="select"||d==="input"&&h.type==="file")var b=cS;else if(uS(h))if(a1)b=MC;else{b=xC;var T=yC}else d=h.nodeName,!d||d.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?u&&W0(u.elementType)&&(b=cS):b=SC;if(b&&(b=b(e,u))){r1(f,b,n,c);break t}T&&T(e,h,u)}switch(T=u?Uu(u):window,e){case"focusin":(uS(T)||T.contentEditable==="true")&&(Jo=T,Wg=u,Fu=null);break;case"focusout":Fu=Wg=Jo=null;break;case"mousedown":qg=!0;break;case"contextmenu":case"mouseup":case"dragend":qg=!1,pS(f,n,c);break;case"selectionchange":if(TC)break;case"keydown":case"keyup":pS(f,n,c)}var g;if(J0)t:{switch(e){case"compositionstart":var M="onCompositionStart";break t;case"compositionend":M="onCompositionEnd";break t;case"compositionupdate":M="onCompositionUpdate";break t}M=void 0}else Zo?i1(e,n)&&(M="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(n1&&n.locale!=="ko"&&(Zo||M!=="onCompositionStart"?M==="onCompositionEnd"&&Zo&&(g=e1()):(Yr=c,Y0="value"in Yr?Yr.value:Yr.textContent,Zo=!0)),T=Kf(u,M),0<T.length&&(M=new rS(M,e,null,n,c),f.push({event:M,listeners:T}),g?M.data=g:(g=s1(n),g!==null&&(M.data=g)))),(g=pC?mC(e,n):gC(e,n))&&(M=Kf(u,"onBeforeInput"),0<M.length&&(T=new rS("onBeforeInput","beforeinput",null,n,c),f.push({event:T,listeners:M}),T.data=g)),p3(f,e,u,n,c)}tT(f,t)})}function ac(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Kf(e,t){for(var n=t+"Capture",i=[];e!==null;){var s=e,r=s.stateNode;if(s=s.tag,s!==5&&s!==26&&s!==27||r===null||(s=Qu(e,n),s!=null&&i.unshift(ac(e,s,r)),s=Qu(e,t),s!=null&&i.push(ac(e,s,r))),e.tag===3)return i;e=e.return}return[]}function g3(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function iM(e,t,n,i,s){for(var r=t._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,u=o.stateNode;if(o=o.tag,l!==null&&l===i)break;o!==5&&o!==26&&o!==27||u===null||(l=u,s?(u=Qu(n,r),u!=null&&a.unshift(ac(n,u,l))):s||(u=Qu(n,r),u!=null&&a.push(ac(n,u,l)))),n=n.return}a.length!==0&&e.push({event:t,listeners:a})}var _3=/\r\n?/g,v3=/\u0000|\uFFFD/g;function sM(e){return(typeof e=="string"?e:""+e).replace(_3,`
`).replace(v3,"")}function nT(e,t){return t=sM(t),sM(e)===t}function he(e,t,n,i,s,r){switch(n){case"children":if(typeof i=="string")t==="body"||t==="textarea"&&i===""||pl(e,i);else if(typeof i=="number"||typeof i=="bigint")t!=="body"&&pl(e,""+i);else return;break;case"className":Gh(e,"class",i);break;case"tabIndex":Gh(e,"tabindex",i);break;case"dir":case"role":case"viewBox":case"width":case"height":Gh(e,n,i);break;case"style":$M(e,i,r);return;case"data":if(t!=="object"){Gh(e,"data",i);break}case"src":case"href":if(i===""&&(t!=="a"||n!=="href")){e.removeAttribute(n);break}if(i==null||typeof i=="function"||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=af(i),e.setAttribute(n,i);break;case"action":case"formAction":if(typeof i=="function"){e.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof r=="function"&&(n==="formAction"?(t!=="input"&&he(e,t,"name",s.name,s,null),he(e,t,"formEncType",s.formEncType,s,null),he(e,t,"formMethod",s.formMethod,s,null),he(e,t,"formTarget",s.formTarget,s,null)):(he(e,t,"encType",s.encType,s,null),he(e,t,"method",s.method,s,null),he(e,t,"target",s.target,s,null)));if(i==null||typeof i=="symbol"||typeof i=="boolean"){e.removeAttribute(n);break}i=af(i),e.setAttribute(n,i);break;case"onClick":i!=null&&(e.onclick=As);return;case"onScroll":i!=null&&Yt("scroll",e);return;case"onScrollEnd":i!=null&&Yt("scrollend",e);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(j(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(j(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"multiple":e.multiple=i&&typeof i!="function"&&typeof i!="symbol";break;case"muted":e.muted=i&&typeof i!="function"&&typeof i!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(i==null||typeof i=="function"||typeof i=="boolean"||typeof i=="symbol"){e.removeAttribute("xlink:href");break}n=af(i),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":i&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,""):e.removeAttribute(n);break;case"capture":case"download":i===!0?e.setAttribute(n,""):i!==!1&&i!=null&&typeof i!="function"&&typeof i!="symbol"?e.setAttribute(n,i):e.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":i!=null&&typeof i!="function"&&typeof i!="symbol"&&!isNaN(i)&&1<=i?e.setAttribute(n,i):e.removeAttribute(n);break;case"rowSpan":case"start":i==null||typeof i=="function"||typeof i=="symbol"||isNaN(i)?e.removeAttribute(n):e.setAttribute(n,i);break;case"popover":Yt("beforetoggle",e),Yt("toggle",e),rf(e,"popover",i);break;case"xlinkActuate":ir(e,"http://www.w3.org/1999/xlink","xlink:actuate",i);break;case"xlinkArcrole":ir(e,"http://www.w3.org/1999/xlink","xlink:arcrole",i);break;case"xlinkRole":ir(e,"http://www.w3.org/1999/xlink","xlink:role",i);break;case"xlinkShow":ir(e,"http://www.w3.org/1999/xlink","xlink:show",i);break;case"xlinkTitle":ir(e,"http://www.w3.org/1999/xlink","xlink:title",i);break;case"xlinkType":ir(e,"http://www.w3.org/1999/xlink","xlink:type",i);break;case"xmlBase":ir(e,"http://www.w3.org/XML/1998/namespace","xml:base",i);break;case"xmlLang":ir(e,"http://www.w3.org/XML/1998/namespace","xml:lang",i);break;case"xmlSpace":ir(e,"http://www.w3.org/XML/1998/namespace","xml:space",i);break;case"is":rf(e,"is",i);break;case"innerText":case"textContent":return;default:if(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")n=FR.get(n)||n,rf(e,n,i);else return}ie=!0}function C0(e,t,n,i,s,r){switch(n){case"style":$M(e,i,r);return;case"dangerouslySetInnerHTML":if(i!=null){if(typeof i!="object"||!("__html"in i))throw Error(j(61));if(n=i.__html,n!=null){if(s.children!=null)throw Error(j(60));r?.__html!==n&&(e.innerHTML=n)}}break;case"children":if(typeof i=="string")pl(e,i);else if(typeof i=="number"||typeof i=="bigint")pl(e,""+i);else return;break;case"onScroll":i!=null&&Yt("scroll",e);return;case"onScrollEnd":i!=null&&Yt("scrollend",e);return;case"onClick":i!=null&&(e.onclick=As);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!YM.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(s=n.endsWith("Capture"),r=n.slice(2,s?n.length-7:void 0),t=e[ri]||null,t=t!=null?t[n]:null,typeof t=="function"&&e.removeEventListener(r,t,s),typeof i=="function")){typeof t!="function"&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(r,i,s);break t}ie=!0,n in e?e[n]=i:i===!0?e.setAttribute(n,""):rf(e,n,i)}return}ie=!0}function bn(e,t,n){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":Yt("error",e),Yt("load",e);var i=!1,s=!1,r;for(r in n)if(n.hasOwnProperty(r)){var a=n[r];if(a!=null)switch(r){case"src":i=!0;break;case"srcSet":s=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(j(137,t));default:he(e,t,r,a,n,null)}}s&&he(e,t,"srcSet",n.srcSet,n,null),i&&he(e,t,"src",n.src,n,null);return;case"input":Yt("invalid",e);var o=r=a=s=null,l=null,u=null;for(i in n)if(n.hasOwnProperty(i)){var c=n[i];if(c!=null)switch(i){case"name":s=c;break;case"type":a=c;break;case"checked":l=c;break;case"defaultChecked":u=c;break;case"value":r=c;break;case"defaultValue":o=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(j(137,t));break;default:he(e,t,i,c,n,null)}}KM(e,r,o,l,u,a,s,!1);return;case"select":Yt("invalid",e),i=a=r=null;for(s in n)if(n.hasOwnProperty(s)&&(o=n[s],o!=null))switch(s){case"value":r=o;break;case"defaultValue":a=o;break;case"multiple":i=o;default:he(e,t,s,o,n,null)}t=r,n=a,e.multiple=!!i,t!=null?il(e,!!i,t,!1):n!=null&&il(e,!!i,n,!0);return;case"textarea":Yt("invalid",e),r=s=i=null;for(a in n)if(n.hasOwnProperty(a)&&(o=n[a],o!=null))switch(a){case"value":i=o;break;case"defaultValue":s=o;break;case"children":r=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(j(91));break;default:he(e,t,a,o,n,null)}jM(e,i,s,r);return;case"option":for(l in n)n.hasOwnProperty(l)&&(i=n[l],i!=null)&&(l==="selected"?e.selected=i&&typeof i!="function"&&typeof i!="symbol":he(e,t,l,i,n,null));return;case"dialog":Yt("beforetoggle",e),Yt("toggle",e),Yt("cancel",e),Yt("close",e);break;case"iframe":case"object":Yt("load",e);break;case"video":case"audio":for(i=0;i<rc.length;i++)Yt(rc[i],e);break;case"image":Yt("error",e),Yt("load",e);break;case"details":Yt("toggle",e);break;case"embed":case"source":case"link":Yt("error",e),Yt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(u in n)if(n.hasOwnProperty(u)&&(i=n[u],i!=null))switch(u){case"children":case"dangerouslySetInnerHTML":throw Error(j(137,t));default:he(e,t,u,i,n,null)}return;default:if(W0(t)){for(c in n)n.hasOwnProperty(c)&&(i=n[c],i!==void 0&&C0(e,t,c,i,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(i=n[o],i!=null&&he(e,t,o,i,n,null))}var y3={};function x3(e,t,n,i){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var s=null,r=null,a=null,o=null,l=null,u=null,c=null;for(d in n){var f=n[d];if(n.hasOwnProperty(d)&&f!=null)switch(d){case"checked":break;case"value":break;case"defaultValue":l=f;default:i.hasOwnProperty(d)||he(e,t,d,null,i,f)}}for(var h in i){var d=i[h];if(f=n[h],i.hasOwnProperty(h)&&(d!=null||f!=null))switch(h){case"type":d!==f&&(ie=!0),r=d;break;case"name":d!==f&&(ie=!0),s=d;break;case"checked":d!==f&&(ie=!0),u=d;break;case"defaultChecked":d!==f&&(ie=!0),c=d;break;case"value":d!==f&&(ie=!0),a=d;break;case"defaultValue":d!==f&&(ie=!0),o=d;break;case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(j(137,t));break;default:d!==f&&he(e,t,h,d,i,f)}}Gg(e,a,o,l,u,c,r,s);return;case"select":d=a=o=h=null;for(r in n)if(l=n[r],n.hasOwnProperty(r)&&l!=null)switch(r){case"value":break;case"multiple":d=l;default:i.hasOwnProperty(r)||he(e,t,r,null,i,l)}for(s in i)if(r=i[s],l=n[s],i.hasOwnProperty(s)&&(r!=null||l!=null))switch(s){case"value":r!==l&&(ie=!0),h=r;break;case"defaultValue":r!==l&&(ie=!0),o=r;break;case"multiple":r!==l&&(ie=!0),a=r;default:r!==l&&he(e,t,s,r,i,l)}t=o,n=a,i=d,h!=null?il(e,!!n,h,!1):!!i!=!!n&&(t!=null?il(e,!!n,t,!0):il(e,!!n,n?[]:"",!1));return;case"textarea":d=h=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null&&!i.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:he(e,t,o,null,i,s)}for(a in i)if(s=i[a],r=n[a],i.hasOwnProperty(a)&&(s!=null||r!=null))switch(a){case"value":s!==r&&(ie=!0),h=s;break;case"defaultValue":s!==r&&(ie=!0),d=s;break;case"children":break;case"dangerouslySetInnerHTML":if(s!=null)throw Error(j(91));break;default:s!==r&&he(e,t,a,s,i,r)}QM(e,h,d);return;case"option":for(var v in n)h=n[v],n.hasOwnProperty(v)&&h!=null&&!i.hasOwnProperty(v)&&(v==="selected"?e.selected=!1:he(e,t,v,null,i,h));for(l in i)h=i[l],d=n[l],i.hasOwnProperty(l)&&h!==d&&(h!=null||d!=null)&&(l==="selected"?(h!==d&&(ie=!0),e.selected=h&&typeof h!="function"&&typeof h!="symbol"):he(e,t,l,h,i,d));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var y in n)h=n[y],n.hasOwnProperty(y)&&h!=null&&!i.hasOwnProperty(y)&&he(e,t,y,null,i,h);for(u in i)if(h=i[u],d=n[u],i.hasOwnProperty(u)&&h!==d&&(h!=null||d!=null))switch(u){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(j(137,t));break;default:he(e,t,u,h,i,d)}return;default:if(W0(t)){for(var _ in n)h=n[_],n.hasOwnProperty(_)&&h!==void 0&&!i.hasOwnProperty(_)&&C0(e,t,_,void 0,i,h);for(c in i)h=i[c],d=n[c],!i.hasOwnProperty(c)||h===d||h===void 0&&d===void 0||C0(e,t,c,h,i,d);return}}for(var p in n)h=n[p],n.hasOwnProperty(p)&&h!=null&&!i.hasOwnProperty(p)&&he(e,t,p,null,i,h);for(f in i)h=i[f],d=n[f],!i.hasOwnProperty(f)||h===d||h==null&&d==null||he(e,t,f,h,i,d)}function rM(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function S3(){if(typeof performance.getEntriesByType=="function"){for(var e=0,t=0,n=performance.getEntriesByType("resource"),i=0;i<n.length;i++){var s=n[i],r=s.transferSize,a=s.initiatorType,o=s.duration;if(r&&o&&rM(a)){for(a=0,o=s.responseEnd,i+=1;i<n.length;i++){var l=n[i],u=l.startTime;if(u>o)break;var c=l.transferSize,f=l.initiatorType;c&&rM(f)&&(l=l.responseEnd,a+=c*(l<o?1:(o-u)/(l-u)))}if(--i,t+=8*(r+a)/(s.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var D0=null,N0=null;function oc(e){return e.nodeType===9?e:e.ownerDocument}function aM(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function iT(e,t){if(e===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&t==="foreignObject"?0:e}function sT(e,t,n,i){return n=oc(n).createElement(e),n[yn]=i,n[ri]=t,bn(n,e,t),pn(n),n}function L0(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Ag=null;function M3(){var e=window.event;return e&&e.type==="popstate"?e===Ag?!1:(Ag=e,!0):(Ag=null,!1)}var N_=typeof setTimeout=="function"?setTimeout:void 0,b3=typeof clearTimeout=="function"?clearTimeout:void 0,oM=typeof Promise=="function"?Promise:void 0,lM=typeof requestAnimationFrame=="function"?requestAnimationFrame:N_,T3=typeof queueMicrotask=="function"?queueMicrotask:typeof oM<"u"?function(e){return oM.resolve(null).then(e).catch(E3)}:N_;function E3(e){setTimeout(function(){throw e})}function pa(e){return e==="head"}function uM(e,t){var n=t,i=0;do{var s=n.nextSibling;if(e.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"||n==="/&"){if(i===0){e.removeChild(s),Tl(t);return}i--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")i++;else if(n==="html")Rg(e.ownerDocument.documentElement);else if(n==="head"){n=e.ownerDocument.head,Rg(n);for(var r=n.firstChild;r;){var a=r.nextSibling,o=r.nodeName;r[gc]||o==="SCRIPT"||o==="STYLE"||o==="LINK"&&r.rel.toLowerCase()==="stylesheet"||n.removeChild(r),r=a}}else n==="body"&&Rg(e.ownerDocument.body);n=s}while(n);Tl(t)}function cM(e,t){var n=e;e=0;do{var i=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(e===0)break;e--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||e++;n=i}while(n)}function rT(e,t,n){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display==="inline"){if(t=e.getClientRects(),t.length===1)var i=1;else for(var s=i=0;s<t.length;s++){var r=t[s];0<r.width&&0<r.height&&i++}i===1&&(e=e.style,e.display=t.length===1?"inline-block":"block",e.marginTop="-"+n.paddingTop,e.marginBottom="-"+n.paddingBottom)}}function aT(e,t){e=e.style,t=t.style;var n=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;e.viewTransitionName=n==null||typeof n=="boolean"?"":(""+n).trim(),n=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,e.viewTransitionClass=n==null||typeof n=="boolean"?"":(""+n).trim(),e.display==="inline-block"&&(t==null?e.display=e.margin="":(n=t.display,e.display=n==null||typeof n=="boolean"?"":n,n=t.margin,n!=null?e.margin=n:(n=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],e.marginTop=n==null||typeof n=="boolean"?"":n,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],e.marginBottom=t==null||typeof t=="boolean"?"":t)))}function oT(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function O0(e){var t=e.getBoundingClientRect(),n=getComputedStyle(e);return oT(t,n,e)}function A3(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return oT(t,n,e)}function w3(e){return e.documentElement.clientHeight}function R3(e){this.addEventListener("load",e),this.addEventListener("error",e)}function C3(e,t,n,i,s,r,a,o,l){var u=t.nodeType===9?t:t.ownerDocument;try{var c=u.startViewTransition({update:function(){var h=u.defaultView,d=h.navigation&&h.navigation.transition,v=u.fonts.status;i();var y=[];if(v==="loaded"&&(w3(u),u.fonts.status==="loading"&&y.push(u.fonts.ready)),v=y.length,e!==null)for(var _=e.suspenseyImages,p=0,m=0;m<_.length;m++){var x=_[m];if(!x.complete){var S=x.getBoundingClientRect();if(0<S.bottom&&0<S.right&&S.top<h.innerHeight&&S.left<h.innerWidth){if(p+=yT(x),p>Sf){y.length=v;break}x=new Promise(R3.bind(x)),y.push(x)}}}if(0<y.length)return h=Promise.race([Promise.all(y),new Promise(function(b){return setTimeout(b,500)})]).then(s,s),(d?Promise.allSettled([d.finished,h]):h).then(r,r);if(s(),d)return d.finished.then(r,r);r()},types:n});u.__reactViewTransition=c;var f=[];return c.ready.then(function(){for(var h=u.documentElement.getAnimations({subtree:!0}),d=0;d<h.length;d++){var v=h[d],y=v.effect,_=y.pseudoElement;if(_!=null&&_.startsWith("::view-transition")){f.push(v),v=y.getKeyframes();for(var p=_=void 0,m=!0,x=0;x<v.length;x++){var S=v[x],b=S.width;if(_===void 0)_=b;else if(_!==b){m=!1;break}if(b=S.height,p===void 0)p=b;else if(p!==b){m=!1;break}delete S.width,delete S.height,S.transform==="none"&&delete S.transform}m&&_!==void 0&&p!==void 0&&(y.setKeyframes(v),m=getComputedStyle(y.target,y.pseudoElement),m.width!==_||m.height!==p)&&(m=v[0],m.width=_,m.height=p,m=v[v.length-1],m.width=_,m.height=p,y.setKeyframes(v))}}a()},function(h){u.__reactViewTransition===c&&(u.__reactViewTransition=null);try{typeof h=="object"&&h!==null&&h.name==="InvalidStateError"&&(h.message==="View transition was skipped because document visibility state is hidden."||h.message==="Skipping view transition because document visibility state has become hidden."||h.message==="Skipping view transition because viewport size changed."||h.message==="Transition was aborted because of invalid state")&&(h=null),h!==null&&l(h)}finally{i(),s(),a()}}),c.finished.finally(function(){for(var h=0;h<f.length;h++)f[h].cancel();u.__reactViewTransition===c&&(u.__reactViewTransition=null),o()}),c}catch{return i(),s(),a(),null}}function Za(e,t){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+t+")"}Za.prototype.animate=function(e,t){return t=typeof t=="number"?{duration:t}:ve({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)};Za.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),i=[],s=0;s<n.length;s++){var r=n[s].effect;r!==null&&r.target===e&&r.pseudoElement===t&&i.push(n[s])}return i};Za.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function lT(e){return{name:e,group:new Za("group",e),imagePair:new Za("image-pair",e),old:new Za("old",e),new:new Za("new",e)}}function bi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}bi.prototype.addEventListener=function(e,t,n){var i=null,s=null;if(!(n!=null&&typeof n!="boolean"&&(i=n.signal||null,i!==null&&i.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var r=this._eventListeners;if(uT(r,e,t,n)===-1){var a=this,o=t;n!=null&&typeof n!="boolean"&&n.once===!0&&(o=function(l){a.removeEventListener(e,t,n),typeof t=="function"?t.call(this,l):t.handleEvent(l)}),i!==null&&(s=a.removeEventListener.bind(a,e,t,n),i.addEventListener("abort",s,{once:!0}),s=i.removeEventListener.bind(i,"abort",s)),i=xl(n),r.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:o,cleanup:s}),si(this._fragmentFiber.child,!1,D3,e,o,i)}this._eventListeners=r}};function D3(e,t,n,i){return rn(e).addEventListener(t,n,i),!1}bi.prototype.removeEventListener=function(e,t,n){var i=this._eventListeners;if(i!==null&&(t=uT(i,e,t,n),t!==-1)){var s=i[t];n=s.attachedListener;var r=s.cleanup;s=xl(s.optionsOrUseCapture),si(this._fragmentFiber.child,!1,N3,e,n,s),i.splice(t,1),r!==null&&r()}};function N3(e,t,n,i){return rn(e).removeEventListener(t,n,i),!1}function xl(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function hM(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function uT(e,t,n,i){if(e.length===0)return-1;i=hM(i);for(var s=0;s<e.length;s++){var r=e[s];if(r.type===t&&r.listener===n&&hM(r.optionsOrUseCapture)===i)return s}return-1}bi.prototype.dispatchEvent=function(e){var t=lo(this._fragmentFiber);if(t===null)return!0;t=rn(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var i=t.nodeType===9?t.createComment(""):document.createTextNode("");if(n)for(var s=0;s<n.length;s++){var r=n[s];i.addEventListener(r.type,r.attachedListener,xl(r.optionsOrUseCapture))}if(t.appendChild(i),e=i.dispatchEvent(e),n)for(s=0;s<n.length;s++)r=n[s],i.removeEventListener(r.type,r.attachedListener,xl(r.optionsOrUseCapture));return t.removeChild(i),e}return t.dispatchEvent(e)};bi.prototype.focus=function(e){si(this._fragmentFiber.child,!0,cT,e,void 0,void 0)};function cT(e,t){return e.tag===6?!1:(e=rn(e),k3(e,t))}bi.prototype.focusLast=function(e){var t=[];si(this._fragmentFiber.child,!0,L_,t,void 0,void 0);for(var n=t.length-1;0<=n&&!cT(t[n],e);n--);};function L_(e,t){return t.push(e),!1}bi.prototype.blur=function(){var e=lo(this._fragmentFiber);e!==null&&(e=rn(e),e=oc(e).activeElement,e!==null&&si(this._fragmentFiber.child,!1,L3,e,void 0,void 0))};function L3(e,t){return e.tag===6?!1:(e=rn(e),e===t||e.contains(t)?(t.blur(),!0):!1)}bi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),si(this._fragmentFiber.child,!1,O3,e,void 0,void 0)};function O3(e,t){return e.tag===6||(e=rn(e),t.observe(e)),!1}bi.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),si(this._fragmentFiber.child,!1,U3,e,void 0,void 0);for(var n=t=0;n<os.length;n++){var i=os[n];i.fragmentInstance===this&&i.observer===e?e.unobserve(i.instance):os[t++]=i}os.length=t}};function U3(e,t){return e.tag===6||(e=rn(e),t.unobserve(e)),!1}var os=[],wg=!1;function I3(e,t,n){os.push({fragmentInstance:e,observer:t,instance:n}),wg||(wg=!0,X3(function(){wg=!1;var i=os;os=[];for(var s=0;s<i.length;s++){var r=i[s];r.observer.unobserve(r.instance)}}))}bi.prototype.getClientRects=function(){var e=[];return si(this._fragmentFiber.child,!1,P3,e,void 0,void 0),e};function P3(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=rn(e),t.push.apply(t,e.getClientRects());return!1}bi.prototype.getRootNode=function(e){var t=lo(this._fragmentFiber);return t===null?this:rn(t).getRootNode(e)};bi.prototype.compareDocumentPosition=function(e){var t=lo(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];si(this._fragmentFiber.child,!1,L_,n,void 0,void 0);var i=rn(t);if(n.length===0){if(n=i,Xx(this._fragmentFiber)){t:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break t}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var s=i=n.compareDocumentPosition(e);return n===e?s=Node.DOCUMENT_POSITION_CONTAINS:i&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=LM(t)[1],n===null?s=Node.DOCUMENT_POSITION_PRECEDING:(e=rn(n).compareDocumentPosition(e),s=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),s|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=rn(n[0]),s=rn(n[n.length-1]);var r=Xx(this._fragmentFiber)?t.parentElement:i;if(r==null)return Node.DOCUMENT_POSITION_DISCONNECTED;i=r.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,r=r.compareDocumentPosition(s)&Node.DOCUMENT_POSITION_CONTAINED_BY;var a=t.compareDocumentPosition(e),o=s.compareDocumentPosition(e),l=a&Node.DOCUMENT_POSITION_CONTAINED_BY||o&Node.DOCUMENT_POSITION_CONTAINED_BY;return o=i&&r&&a&Node.DOCUMENT_POSITION_FOLLOWING&&o&Node.DOCUMENT_POSITION_PRECEDING,t=i&&t===e||r&&s===e||l||o?Node.DOCUMENT_POSITION_CONTAINED_BY:!i&&t===e||!r&&s===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:a,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||B3(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function B3(e,t,n,i,s){var r=Ya(s);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!r)t:{for(;r!==null;){if(r.tag===7&&(r===t||r.alternate===t)){n=!0;break t}r=r.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(r===null)return r=s.ownerDocument,s===r||s===r.documentElement||s===r.body;t:{for(r=t,t=lo(t);r!==null;){if(!(r.tag!==5&&r.tag!==3&&r.tag!==27||r!==t&&r.alternate!==t)){r=!0;break t}r=r.return}r=!1}return r}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!r)&&!(t=r===n)&&(t=Dg(n,r,Wx),t===null?t=!1:(si(t,!0,dR,r,n),r=Xo,Xo=null,t=r!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!r)&&!(t=r===i)&&(t=Dg(i,r,Wx),t===null?t=!1:(si(t,!0,pR,r,i),r=Xo,Cg=Xo=null,t=r!==null)),t):!1}function fM(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}bi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(j(566));var t=[];si(this._fragmentFiber.child,!1,L_,t,void 0,void 0);var n=e!==!1;if(t.length===0){var i=LM(this._fragmentFiber);if(i=n?i[1]||i[0]||lo(this._fragmentFiber):i[0]||i[1],i===null)return;if(i.tag===6){e=rn(i),fM(e,n);return}if(i=rn(i),i.nodeType!==9){if(i.nodeType===11){n="host"in i?i.host:null,n!==null&&n.scrollIntoView(e);return}i.scrollIntoView(e)}}for(i=n?t.length-1:0;i!==(n?-1:t.length);){var s=t[i];s.tag===6?(s=rn(s),fM(s,n)):rn(s).scrollIntoView(e),i+=n?-1:1}};function z3(e,t){return e=rn(e),hT(e,t),!1}function hT(e,t){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(t)}function fT(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.addEventListener(s.type,s.attachedListener,xl(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){for(var a=0,o=0;o<os.length;o++){var l=os[o];(l.fragmentInstance!==t||l.observer!==r||l.instance!==e)&&(os[a++]=l)}os.length=a,r.observe(e)}),hT(e,t))}function F3(e,t){var n=t._eventListeners;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];e.removeEventListener(s.type,s.attachedListener,xl(s.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(r){typeof r.rootMargin=="string"?I3(t,r,e):r.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function U0(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":U0(n),td(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}e.removeChild(n)}}function H3(e,t,n,i){for(;e.nodeType===1;){var s=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!i&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(i){if(!e[gc])switch(t){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(r=e.getAttribute("rel"),r==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(r!==s.rel||e.getAttribute("href")!==(s.href==null||s.href===""?null:s.href)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin)||e.getAttribute("title")!==(s.title==null?null:s.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(r=e.getAttribute("src"),(r!==(s.src==null?null:s.src)||e.getAttribute("type")!==(s.type==null?null:s.type)||e.getAttribute("crossorigin")!==(s.crossOrigin==null?null:s.crossOrigin))&&r&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(t==="input"&&e.type==="hidden"){var r=s.name==null?null:""+s.name;if(s.type==="hidden"&&e.getAttribute("name")===r)return e}else return e;if(e=qi(e.nextSibling),e===null)break}return null}function G3(e,t,n){if(t==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=qi(e.nextSibling),e===null))return null;return e}function dT(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=qi(e.nextSibling),e===null))return null;return e}function I0(e){return e.data==="$?"||e.data==="$~"}function O_(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function V3(e,t){var n=e.ownerDocument;if(e.data==="$~")e._reactRetry=t;else if(e.data!=="$?"||n.readyState!=="loading")t();else{var i=function(){t(),n.removeEventListener("DOMContentLoaded",i)};n.addEventListener("DOMContentLoaded",i),e._reactRetry=i}}function qi(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return e}var P0=null;function dM(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"||n==="/&"){if(t===0)return qi(e.nextSibling);t--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||t++}e=e.nextSibling}return null}function pM(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(t===0)return e;t--}else n!=="/$"&&n!=="/&"||t++}e=e.previousSibling}return null}function k3(e,t){function n(){i=!0}if(e.ownerDocument.activeElement===e)return!0;var i=!1;try{e.ownerDocument.addEventListener("focus",n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener("focus",n,!0)}return i}function X3(e){lM(function(){lM(function(t){return e(t)})})}function pT(e,t,n){switch(t=oc(n),e){case"html":if(e=t.documentElement,!e)throw Error(j(452));return e;case"head":if(e=t.head,!e)throw Error(j(453));return e;case"body":if(e=t.body,!e)throw Error(j(454));return e;default:throw Error(j(451))}}function mT(e,t,n){for(var i in n){var s=n[i];n.hasOwnProperty(i)&&s!=null&&he(e,t,i,null,y3,s)}n.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===As&&(e.onclick=null),td(e)}function Rg(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);td(e)}var Yi=new Map,mM=new Set;function lc(e){if(typeof e.getRootNode=="function"){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var _r=ae.d;ae.d={f:W3,r:q3,D:Y3,C:Z3,L:J3,m:K3,X:j3,S:Q3,M:$3};function W3(){var e=_r.f(),t=pd();return e||t}function q3(e){var t=Al(e);t!==null&&t.tag===5&&t.type==="form"?$1(t):_r.r(e)}var Dl=typeof document>"u"?null:document;function gT(e,t,n){var i=Dl;if(i&&typeof t=="string"&&t){var s=ki(t);s='link[rel="'+e+'"][href="'+s+'"]',typeof n=="string"&&(s+='[crossorigin="'+n+'"]'),mM.has(s)||(mM.add(s),e={rel:e,crossOrigin:n,href:t},i.querySelector(s)===null&&(t=i.createElement("link"),bn(t,"link",e),pn(t),i.head.appendChild(t)))}}function Y3(e){_r.D(e),gT("dns-prefetch",e,null)}function Z3(e,t){_r.C(e,t),gT("preconnect",e,t)}function J3(e,t,n){_r.L(e,t,n);var i=Dl;if(i&&e&&t){var s='link[rel="preload"][as="'+ki(t)+'"]';t==="image"&&n&&n.imageSrcSet?(s+='[imagesrcset="'+ki(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(s+='[imagesizes="'+ki(n.imageSizes)+'"]')):s+='[href="'+ki(e)+'"]';var r=s;switch(t){case"style":r=Sl(e);break;case"script":r=Nl(e)}if(!(Yi.has(r)||(e=ve({rel:"preload",href:t==="image"&&n&&n.imageSrcSet?void 0:e,as:t},n),Yi.set(r,e),i.querySelector(s)!==null||t==="style"&&i.querySelector(Mc(r))||t==="script"&&i.querySelector(bc(r))))){var a=i.createElement("link");bn(a,"link",e),t==="style"&&(a[Rf]=!0,a.onload=a.onerror=function(){WM(a)}),pn(a),i.head.appendChild(a)}}}function K3(e,t){_r.m(e,t);var n=Dl;if(n&&e){var i=t&&typeof t.as=="string"?t.as:"script",s='link[rel="modulepreload"][as="'+ki(i)+'"][href="'+ki(e)+'"]',r=s;switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":r=Nl(e)}if(!Yi.has(r)&&(e=ve({rel:"modulepreload",href:e},t),Yi.set(r,e),n.querySelector(s)===null)){switch(i){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(bc(r)))return}i=n.createElement("link"),bn(i,"link",e),pn(i),n.head.appendChild(i)}}}function Q3(e,t,n){_r.S(e,t,n);var i=Dl;if(i&&e){var s=nl(i).hoistableStyles,r=Sl(e);t=t||"default";var a=s.get(r);if(!a){var o={loading:0,preload:null};if(a=i.querySelector(Mc(r)))o.loading=5;else{e=ve({rel:"stylesheet",href:e,"data-precedence":t},n),(n=Yi.get(r))&&U_(e,n);var l=a=i.createElement("link");pn(l),bn(l,"link",e),l._p=new Promise(function(u,c){l.onload=u,l.onerror=c}),l.addEventListener("load",function(){o.loading|=1}),l.addEventListener("error",function(){o.loading|=2}),o.loading|=4,yf(a,t,i)}a={type:"stylesheet",instance:a,count:1,state:o},s.set(r,a)}}}function j3(e,t){_r.X(e,t);var n=Dl;if(n&&e){var i=nl(n).hoistableScripts,s=Nl(e),r=i.get(s);r||(r=n.querySelector(bc(s)),r||(e=ve({src:e,async:!0},t),(t=Yi.get(s))&&I_(e,t),r=n.createElement("script"),pn(r),bn(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(s,r))}}function $3(e,t){_r.M(e,t);var n=Dl;if(n&&e){var i=nl(n).hoistableScripts,s=Nl(e),r=i.get(s);r||(r=n.querySelector(bc(s)),r||(e=ve({src:e,async:!0,type:"module"},t),(t=Yi.get(s))&&I_(e,t),r=n.createElement("script"),pn(r),bn(r,"link",e),n.head.appendChild(r)),r={type:"script",instance:r,count:1,state:null},i.set(s,r))}}function gM(e,t,n,i){var s=(s=jr.current)?lc(s):null;if(!s)throw Error(j(446));switch(e){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(n=Sl(n.href),t=nl(s).hoistableStyles,i=t.get(n),i||(i={type:"style",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){e=Sl(n.href);var r=nl(s).hoistableStyles,a=r.get(e);if(a||(s=s.ownerDocument||s,a={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},r.set(e,a),(r=s.querySelector(Mc(e)))?r._p||(a.instance=r,a.state.loading=5):(r=Yi.get(e),r||(r={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Yi.set(e,r)),t2(s,e,r,a.state))),t&&i===null)throw Error(j(528,""));return a}if(t&&i!==null)throw Error(j(529,""));return null;case"script":return t=n.async,n=n.src,typeof n=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(n=Nl(n),t=nl(s).hoistableScripts,i=t.get(n),i||(i={type:"script",instance:null,count:0,state:null},t.set(n,i)),i):{type:"void",instance:null,count:0,state:null};default:throw Error(j(444,e))}}function Sl(e){return'href="'+ki(e)+'"'}function Mc(e){return'link[rel="stylesheet"]['+e+"]"}function _T(e){return ve({},e,{"data-precedence":e.precedence,precedence:null})}function t2(e,t,n,i){if(t=e.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Rf]!==!0){i.loading=1;return}}else t=e.createElement("link"),t[Rf]=!0,t.onload=t.onerror=WM.bind(null,t),bn(t,"link",n),pn(t),e.head.appendChild(t);i.preload=t,t.addEventListener("load",function(){return i.loading|=1}),t.addEventListener("error",function(){return i.loading|=2})}function Nl(e){return'[src="'+ki(e)+'"]'}function bc(e){return"script[async]"+e}function _M(e,t,n){if(t.count++,t.instance===null)switch(t.type){case"style":var i=e.querySelector('style[data-href~="'+ki(n.href)+'"]');if(i)return t.instance=i,pn(i),i;var s=ve({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return i=(e.ownerDocument||e).createElement("style"),pn(i),bn(i,"style",s),yf(i,n.precedence,e),t.instance=i;case"stylesheet":s=Sl(n.href);var r=e.querySelector(Mc(s));if(r)return t.state.loading|=4,t.instance=r,pn(r),r;i=_T(n),(s=Yi.get(s))&&U_(i,s),r=(e.ownerDocument||e).createElement("link"),pn(r);var a=r;return a._p=new Promise(function(o,l){a.onload=o,a.onerror=l}),bn(r,"link",i),t.state.loading|=4,yf(r,n.precedence,e),t.instance=r;case"script":return r=Nl(n.src),(s=e.querySelector(bc(r)))?(t.instance=s,pn(s),s):(i=n,(s=Yi.get(r))&&(i=ve({},n),I_(i,s)),e=e.ownerDocument||e,s=e.createElement("script"),pn(s),bn(s,"link",i),e.head.appendChild(s),t.instance=s);case"void":return null;default:throw Error(j(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(i=t.instance,t.state.loading|=4,yf(i,n.precedence,e));return t.instance}function yf(e,t,n){for(var i=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),s=i.length?i[i.length-1]:null,r=s,a=0;a<i.length;a++){var o=i[a];if(o.dataset.precedence===t)r=o;else if(r!==s)break}r?r.parentNode.insertBefore(e,r.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function U_(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.title==null&&(e.title=t.title)}function I_(e,t){e.crossOrigin==null&&(e.crossOrigin=t.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=t.referrerPolicy),e.integrity==null&&(e.integrity=t.integrity)}var xf=null;function vM(e,t,n){if(xf===null){var i=new Map,s=xf=new Map;s.set(n,i)}else s=xf,i=s.get(n),i||(i=new Map,s.set(n,i));if(i.has(e))return i;for(i.set(e,null),n=n.getElementsByTagName(e),s=0;s<n.length;s++){var r=n[s];if(!(r[gc]||r[yn]||e==="link"&&r.getAttribute("rel")==="stylesheet")&&r.namespaceURI!=="http://www.w3.org/2000/svg"){var a=r.getAttribute(t)||"";a=e+a;var o=i.get(a);o?o.push(r):i.set(a,[r])}}return i}function B0(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t==="title"?e.querySelector("head > title"):null)}function e2(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(e=t.disabled,typeof t.precedence=="string"&&e==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function yM(e,t){return e==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function vT(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function yT(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function xM(e,t){typeof t.decode=="function"&&(e.imgCount++,t.complete||(e.imgBytes+=yT(t),e.suspenseyImages.push(t)),e=s2.bind(e),t.decode().then(e,e))}function n2(e,t,n,i){if(n.type==="stylesheet"&&(typeof i.media!="string"||matchMedia(i.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var s=Sl(i.href),r=t.querySelector(Mc(s));if(r){t=r._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(e.count++,e=uc.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=r,pn(r);return}r=t.ownerDocument||t,i=_T(i),(s=Yi.get(s))&&U_(i,s),r=r.createElement("link"),pn(r);var a=r;a._p=new Promise(function(o,l){a.onload=o,a.onerror=l}),bn(r,"link",i),n.instance=r}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&(n.state.loading&3)===0&&(e.count++,n=uc.bind(e),t.addEventListener("load",n),t.addEventListener("error",n))}}var Sf=0;function i2(e,t){return e.stylesheets&&e.count===0&&Mf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var i=setTimeout(function(){if(e.stylesheets&&Mf(e,e.stylesheets),e.unsuspend){var r=e.unsuspend;e.unsuspend=null,r()}},6e4+t);0<e.imgBytes&&Sf===0&&(Sf=62500*S3());var s=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Mf(e,e.stylesheets),e.unsuspend)){var r=e.unsuspend;e.unsuspend=null,r()}},(e.imgBytes>Sf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(i),clearTimeout(s)}}:null}function xT(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Mf(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function uc(){this.count--,xT(this)}function s2(){this.imgCount--,xT(this)}var Qf=null;function Mf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Qf=new Map,t.forEach(r2,e),Qf=null,uc.call(e))}function r2(e,t){if(!(t.state.loading&4)){var n=Qf.get(e);if(n)var i=n.get(null);else{n=new Map,Qf.set(e,n);for(var s=e.querySelectorAll("link[data-precedence],style[data-precedence]"),r=0;r<s.length;r++){var a=s[r];(a.nodeName==="LINK"||a.getAttribute("media")!=="not all")&&(n.set(a.dataset.precedence,a),i=a)}i&&n.set(null,i)}s=t.instance,a=s.getAttribute("data-precedence"),r=n.get(a)||i,r===i&&n.set(null,s),n.set(a,s),this.count++,i=uc.bind(this),s.addEventListener("load",i),s.addEventListener("error",i),r?r.parentNode.insertBefore(s,r.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(s,e.firstChild)),t.state.loading|=4}}var Ml={$$typeof:Es,Provider:null,Consumer:null,_currentValue:Ja,_currentValue2:Ja,_threadCount:0};function a2(e,t,n,i,s,r,a,o,l){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ng(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ng(0),this.hiddenUpdates=ng(null),this.identifierPrefix=i,this.onUncaughtError=s,this.onCaughtError=r,this.onRecoverableError=a,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=l,this.transitionTypes=null,this.incompleteTransitions=new Map}function ST(e,t,n,i,s,r,a,o,l,u,c,f){return e=new a2(e,t,n,a,l,u,c,f,o),t=1,r===!0&&(t|=24),r=ni(3,null,null,t),e.current=r,r.stateNode=e,t=e_(),t.refCount++,e.pooledCache=t,t.refCount++,r.memoizedState={element:i,isDehydrated:n,cache:t},s_(r),e}function MT(e){return e?(e=jo,e):jo}function bT(e,t,n,i,s,r){s=MT(s),i.context===null?i.context=s:i.pendingContext=s,i=ta(t),i.payload={element:n},r=r===void 0?null:r,r!==null&&(i.callback=r),n=ea(e,i,t),n!==null&&(ii(n,e,t),Gu(n,e,t))}function SM(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function P_(e,t){SM(e,t),(e=e.alternate)&&SM(e,t)}function TT(e){if(e.tag===13||e.tag===31){var t=ho(e,67108864);t!==null&&ii(t,e,67108864),P_(e,67108864)}}function MM(e){if(e.tag===13||e.tag===31){var t=Si();t=k0(t);var n=ho(e,t);n!==null&&ii(n,e,t),P_(e,t)}}var bl=!0;function o2(e,t,n,i){var s=Ut.T;Ut.T=null;var r=ae.p;try{ae.p=2,B_(e,t,n,i)}finally{ae.p=r,Ut.T=s}}function l2(e,t,n,i){var s=Ut.T;Ut.T=null;var r=ae.p;try{ae.p=8,B_(e,t,n,i)}finally{ae.p=r,Ut.T=s}}function B_(e,t,n,i){if(bl){var s=z0(i);if(s===null)Eg(e,t,i,jf,n),bM(e,i);else if(c2(s,e,t,n,i))i.stopPropagation();else if(bM(e,i),t&4&&-1<u2.indexOf(e)){for(;s!==null;){var r=Al(s);if(r!==null)switch(r.tag){case 3:if(r=r.stateNode,r.current.memoizedState.isDehydrated){var a=Xa(r.pendingLanes);if(a!==0){var o=r;for(o.pendingLanes|=2,o.entangledLanes|=2;a;){var l=1<<31-xi(a);o.entanglements[1]|=l,a&=~l}Os(r),(re&6)===0&&(qf=vi()+500,Sc(0,!1))}}break;case 31:case 13:o=ho(r,2),o!==null&&ii(o,r,2),pd(),P_(r,2)}if(r=z0(i),r===null&&Eg(e,t,i,jf,n),r===s)break;s=r}s!==null&&i.stopPropagation()}else Eg(e,t,i,null,n)}}function z0(e){return e=q0(e),z_(e)}var jf=null;function z_(e){if(jf=null,e=Ya(e),e!==null){var t=fc(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=CM(t),e!==null)return e;e=null}else if(n===31){if(e=DM(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return jf=e,null}function ET(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(bR()){case PM:return 2;case BM:return 8;case wf:case TR:return 32;case zM:return 268435456;default:return 32}default:return 32}}var F0=!1,ra=null,aa=null,oa=null,cc=new Map,hc=new Map,Wr=[],u2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bM(e,t){switch(e){case"focusin":case"focusout":ra=null;break;case"dragenter":case"dragleave":aa=null;break;case"mouseover":case"mouseout":oa=null;break;case"pointerover":case"pointerout":cc.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":hc.delete(t.pointerId)}}function Du(e,t,n,i,s,r){return e===null||e.nativeEvent!==r?(e={blockedOn:t,domEventName:n,eventSystemFlags:i,nativeEvent:r,targetContainers:[s]},t!==null&&(t=Al(t),t!==null&&TT(t)),e):(e.eventSystemFlags|=i,t=e.targetContainers,s!==null&&t.indexOf(s)===-1&&t.push(s),e)}function c2(e,t,n,i,s){switch(t){case"focusin":return ra=Du(ra,e,t,n,i,s),!0;case"dragenter":return aa=Du(aa,e,t,n,i,s),!0;case"mouseover":return oa=Du(oa,e,t,n,i,s),!0;case"pointerover":var r=s.pointerId;return cc.set(r,Du(cc.get(r)||null,e,t,n,i,s)),!0;case"gotpointercapture":return r=s.pointerId,hc.set(r,Du(hc.get(r)||null,e,t,n,i,s)),!0}return!1}function AT(e){var t=Ya(e.target);if(t!==null){var n=fc(t);if(n!==null){if(t=n.tag,t===13){if(t=CM(n),t!==null){e.blockedOn=t,Jx(e.priority,function(){MM(n)});return}}else if(t===31){if(t=DM(n),t!==null){e.blockedOn=t,Jx(e.priority,function(){MM(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function bf(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=z0(e.nativeEvent);if(n===null){n=e.nativeEvent;var i=new n.constructor(n.type,n);Vg=i,n.target.dispatchEvent(i),Vg=null}else return t=Al(n),t!==null&&TT(t),e.blockedOn=n,!1;t.shift()}return!0}function TM(e,t,n){bf(e)&&n.delete(t)}function h2(){F0=!1,ra!==null&&bf(ra)&&(ra=null),aa!==null&&bf(aa)&&(aa=null),oa!==null&&bf(oa)&&(oa=null),cc.forEach(TM),hc.forEach(TM)}function nf(e,t){e.blockedOn===t&&(e.blockedOn=null,F0||(F0=!0,an.unstable_scheduleCallback(an.unstable_NormalPriority,h2)))}var sf=null;function EM(e){sf!==e&&(sf=e,an.unstable_scheduleCallback(an.unstable_NormalPriority,function(){sf===e&&(sf=null);for(var t=0;t<e.length;t+=3){var n=e[t],i=e[t+1],s=e[t+2];if(typeof i!="function"){if(z_(i||n)===null)continue;break}var r=Al(n);r!==null&&(e.splice(t,3),t-=3,s0(r,{pending:!0,data:s,method:n.method,action:i},i,s))}}))}function Tl(e){function t(l){return nf(l,e)}ra!==null&&nf(ra,e),aa!==null&&nf(aa,e),oa!==null&&nf(oa,e),cc.forEach(t),hc.forEach(t);for(var n=0;n<Wr.length;n++){var i=Wr[n];i.blockedOn===e&&(i.blockedOn=null)}for(;0<Wr.length&&(n=Wr[0],n.blockedOn===null);)AT(n),n.blockedOn===null&&Wr.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(i=0;i<n.length;i+=3){var s=n[i],r=n[i+1],a=s[ri]||null;if(typeof r=="function")a||EM(n);else if(a){var o=null;if(r&&r.hasAttribute("formAction")){if(s=r,a=r[ri]||null)o=a.formAction;else if(z_(s)!==null)continue}else o=a.action;typeof o=="function"?n[i+1]=o:(n.splice(i,3),i-=3),EM(n)}}}function wT(){function e(r){r.canIntercept&&r.info==="react-transition"&&r.intercept({handler:function(){return new Promise(function(a){return s=a})},focusReset:"manual",scroll:"manual"})}function t(){s!==null&&(s(),s=null),i||setTimeout(n,20)}function n(){if(!i&&!navigation.transition){var r=navigation.currentEntry;r&&r.url!=null&&navigation.navigate(r.url,{state:r.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var i=!1,s=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(n,100),function(){i=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),s!==null&&(s(),s=null)}}}function F_(e){this._internalRoot=e}_d.prototype.render=F_.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(j(409));var n=t.current,i=Si();bT(n,i,e,t,null,null)};_d.prototype.unmount=F_.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;bT(e.current,2,null,e,null,null),pd(),t[El]=null}};function _d(e){this._internalRoot=e}_d.prototype.unstable_scheduleHydration=function(e){if(e){var t=XM();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Wr.length&&t!==0&&t<Wr[n].priority;n++);Wr.splice(n,0,e),n===0&&AT(e)}};var AM=wM.version;if(AM!=="19.3.1")throw Error(j(527,AM,"19.3.1"));ae.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(j(188)):(e=Object.keys(e).join(","),Error(j(268,e)));return e=fR(t),e=e!==null?NM(e):null,e=e===null?null:e.stateNode,e};var f2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Ut,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(Nu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!Nu.isDisabled&&Nu.supportsFiber))try{dc=Nu.inject(f2),yi=Nu}catch{}var Nu;vd.createRoot=function(e,t){if(!RM(e))throw Error(j(299));var n=!1,i="",s=ob,r=lb,a=ub;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(i=t.identifierPrefix),t.onUncaughtError!==void 0&&(s=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(a=t.onRecoverableError)),t=ST(e,1,!1,null,null,n,i,null,s,r,a,wT),e[El]=t.current,D_(e),new F_(t)};vd.hydrateRoot=function(e,t,n){if(!RM(e))throw Error(j(299));var i=!1,s="",r=ob,a=lb,o=ub,l=null;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(r=n.onUncaughtError),n.onCaughtError!==void 0&&(a=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.formState!==void 0&&(l=n.formState)),t=ST(e,1,!0,t,n??null,i,s,l,r,a,o,wT),t.context=MT(null),n=t.current,i=Si(),i=k0(i),s=ta(i),s.callback=null,ea(n,s,i),n=i,t.current.lanes=n,mc(t,n),Os(t),e[El]=t.current,D_(e),new _d(t)};vd.version="19.3.1"});var NT=Br((KP,DT)=>{"use strict";function CT(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(CT)}catch(e){console.error(e)}}CT(),DT.exports=RT()});var Lt=cx(Lh()),Nw=cx(NT());var rE=0,gv=1,aE=2;var th=1,Sp=2,iu=3,qs=0,En=1,Ys=2,yo=0,su=1,_v=2,vv=3,yv=4,oE=5;var xo=100,lE=101,uE=102,cE=103,hE=104,fE=200,dE=201,pE=202,mE=203,xv=204,Sv=205,gE=206,_E=207,vE=208,yE=209,xE=210,SE=211,ME=212,bE=213,TE=214,qd=0,Yd=1,Zd=2,ql=3,Jd=4,Kd=5,Qd=6,jd=7,Mv=0,EE=1,AE=2,Zs=0,bv=1,Tv=2,Ev=3,Av=4,wv=5,Rv=6,Cv=7;var Dv=300,Cr=301,Ta=302,eh=303,nh=304,Yl=1e3,Ps=1001,$d=1002,Be=1003,Mp=1004;var Nv=1005;var Jn=1006,wE=1007;var So=1008;var ai=1009,Lv=1010,Ov=1011,ru=1012,bp=1013,ms=1014,Ki=1015,gs=1016,Tp=1017,Ep=1018,Mo=1020,Uv=35902,Iv=35899,Pv=1021,Bv=1022,_s=1023,Hs=1026,Js=1027,zv=1028,Ap=1029,Ea=1030,wp=1031;var Rp=1033,ih=33776,sh=33777,rh=33778,ah=33779,Cp=35840,Dp=35841,Np=35842,Lp=35843,Op=36196,Up=37492,Ip=37496,Pp=37488,Bp=37489,oh=37490,zp=37491,Fp=37808,Hp=37809,Gp=37810,Vp=37811,kp=37812,Xp=37813,Wp=37814,qp=37815,Yp=37816,Zp=37817,Jp=37818,Kp=37819,Qp=37820,jp=37821,$p=36492,tm=36494,em=36495,nm=36283,im=36284,lh=36285,sm=36286;var Dc=2300,tp=2301,Xd=2302,lv=2303,uv=2400,cv=2401,hv=2402;var RE=3200;var rm=0,CE=1,Dr="",Yn="srgb",Nc="srgb-linear",Lc="linear",le="srgb";var Wd=7680;var DE=519,NE=512,LE=513,OE=514,Fv=515,UE=516,IE=517,Hv=518,Gv=519,PE=35044;var Vv="300 es",Ji=2e3,Zl=2001;function d2(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}var p2={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(p2.Float16Array=Float16Array);function m2(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Oc(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function BE(){let e=Oc("canvas");return e.style.display="block",e}var LT={},Jl=null;function kv(...e){let t="THREE."+e.shift();Jl?Jl("log",t,...e):console.log(t,...e)}function zE(e){let t=e[0];if(typeof t=="string"&&t.startsWith("TSL:")){let n=e[1];n&&n.isStackTrace?e[0]+=" "+n.getLocation():e[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return e}function wt(...e){e=zE(e);let t="THREE."+e.shift();if(Jl)Jl("warn",t,...e);else{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function Nt(...e){e=zE(e);let t="THREE."+e.shift();if(Jl)Jl("error",t,...e);else{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Bs(...e){let t=e.join(" ");t in LT||(LT[t]=!0,wt(...e))}function FE(e,t,n){return new Promise(function(i,s){function r(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:s();break;case e.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}var HE={[qd]:qd,[Zd]:Qd,[Jd]:Jd,[ql]:Kd,[Yd]:Yd,[Qd]:Zd,[jd]:jd,[Kd]:ql},Gs=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],OT=1234567,Rc=Math.PI/180,Kl=180/Math.PI;function au(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(On[e&255]+On[e>>8&255]+On[e>>16&255]+On[e>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[n&63|128]+On[n>>8&255]+"-"+On[n>>16&255]+On[n>>24&255]+On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]).toLowerCase()}function Jt(e,t,n){return Math.max(t,Math.min(n,e))}function Xv(e,t){return(e%t+t)%t}function g2(e,t,n,i,s){return i+(e-t)*(s-i)/(n-t)}function _2(e,t,n){return e!==t?(n-e)/(t-e):0}function Cc(e,t,n){return(1-n)*e+n*t}function v2(e,t,n,i){return Cc(e,t,1-Math.exp(-n*i))}function y2(e,t=1){return t-Math.abs(Xv(e,t*2)-t)}function x2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function S2(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function M2(e,t){return e+Math.floor(Math.random()*(t-e+1))}function b2(e,t){return e+Math.random()*(t-e)}function T2(e){return e*(.5-Math.random())}function E2(e){e!==void 0&&(OT=e);let t=OT+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function A2(e){return e*Rc}function w2(e){return e*Kl}function R2(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function C2(e){return Math.pow(2,Math.ceil(Math.log2(e)))}function uh(e){return Math.pow(2,Math.floor(Math.log2(e)))}function D2(e,t,n,i,s){let r=Math.cos,a=Math.sin,o=r(n/2),l=a(n/2),u=r((t+i)/2),c=a((t+i)/2),f=r((t-i)/2),h=a((t-i)/2),d=r((i-t)/2),v=a((i-t)/2);switch(s){case"XYX":e.set(o*c,l*f,l*h,o*u);break;case"YZY":e.set(l*h,o*c,l*f,o*u);break;case"ZXZ":e.set(l*f,l*h,o*c,o*u);break;case"XZX":e.set(o*c,l*v,l*d,o*u);break;case"YXY":e.set(l*d,o*c,l*v,o*u);break;case"ZYZ":e.set(l*v,l*d,o*c,o*u);break;default:wt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wv(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function GE(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Wv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(e/n,-1)}function VE(e,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return e;let n=Wv(t);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(e*n)}var am={DEG2RAD:Rc,RAD2DEG:Kl,generateUUID:au,clamp:Jt,euclideanModulo:Xv,mapLinear:g2,inverseLerp:_2,lerp:Cc,damp:v2,pingpong:y2,smoothstep:x2,smootherstep:S2,randInt:M2,randFloat:b2,randFloatSpread:T2,seededRandom:E2,degToRad:A2,radToDeg:w2,isPowerOfTwo:R2,ceilPowerOfTwo:C2,floorPowerOfTwo:uh,setQuaternionFromProperEuler:D2,normalize:VE,denormalize:GE},Wt=class{static{this.prototype.isVector2=!0}constructor(t=0,n=0){this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Jt(this.x,t.x,n.x),this.y=Jt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Jt(this.x,t,n),this.y=Jt(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),s=Math.sin(n),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vs=class{constructor(t=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=s}static slerpFlat(t,n,i,s,r,a,o){let l=i[s+0],u=i[s+1],c=i[s+2],f=i[s+3],h=r[a+0],d=r[a+1],v=r[a+2],y=r[a+3];if(f!==y||l!==h||u!==d||c!==v){let _=l*h+u*d+c*v+f*y;_<0&&(h=-h,d=-d,v=-v,y=-y,_=-_);let p=1-o;if(_<.9995){let m=Math.acos(_),x=Math.sin(m);p=Math.sin(p*m)/x,o=Math.sin(o*m)/x,l=l*p+h*o,u=u*p+d*o,c=c*p+v*o,f=f*p+y*o}else{l=l*p+h*o,u=u*p+d*o,c=c*p+v*o,f=f*p+y*o;let m=1/Math.sqrt(l*l+u*u+c*c+f*f);l*=m,u*=m,c*=m,f*=m}}t[n]=l,t[n+1]=u,t[n+2]=c,t[n+3]=f}static multiplyQuaternionsFlat(t,n,i,s,r,a){let o=i[s],l=i[s+1],u=i[s+2],c=i[s+3],f=r[a],h=r[a+1],d=r[a+2],v=r[a+3];return t[n]=o*v+c*f+l*d-u*h,t[n+1]=l*v+c*h+u*f-o*d,t[n+2]=u*v+c*d+o*h-l*f,t[n+3]=c*v-o*f-l*h-u*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,s){return this._x=t,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(s/2),f=o(r/2),h=l(i/2),d=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=h*c*f+u*d*v,this._y=u*d*f-h*c*v,this._z=u*c*v+h*d*f,this._w=u*c*f-h*d*v;break;case"YXZ":this._x=h*c*f+u*d*v,this._y=u*d*f-h*c*v,this._z=u*c*v-h*d*f,this._w=u*c*f+h*d*v;break;case"ZXY":this._x=h*c*f-u*d*v,this._y=u*d*f+h*c*v,this._z=u*c*v+h*d*f,this._w=u*c*f-h*d*v;break;case"ZYX":this._x=h*c*f-u*d*v,this._y=u*d*f+h*c*v,this._z=u*c*v-h*d*f,this._w=u*c*f+h*d*v;break;case"YZX":this._x=h*c*f+u*d*v,this._y=u*d*f+h*c*v,this._z=u*c*v-h*d*f,this._w=u*c*f-h*d*v;break;case"XZY":this._x=h*c*f-u*d*v,this._y=u*d*f-h*c*v,this._z=u*c*v+h*d*f,this._w=u*c*f+h*d*v;break;default:wt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],u=n[2],c=n[6],f=n[10],h=i+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-u)*d,this._z=(a-s)*d}else if(i>o&&i>f){let d=2*Math.sqrt(1+i-o-f);this._w=(c-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+u)/d}else if(o>f){let d=2*Math.sqrt(1+o-i-f);this._w=(r-u)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+f-i-o);this._w=(a-s)/d,this._x=(r+u)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,n/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+a*o+s*u-r*l,this._y=s*c+a*l+r*o-i*u,this._z=r*c+a*u+i*l-s*o,this._w=a*c-i*o-s*l-r*u,this._onChangeCallback(),this}slerp(t,n){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){let u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(n),r*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class{static{this.prototype.isVector3=!0}constructor(t=0,n=0,i=0){this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(UT.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(UT.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,u=2*(a*s-o*i),c=2*(o*n-r*s),f=2*(r*i-a*n);return this.x=n+l*u+a*f-o*c,this.y=i+l*c+o*u-r*f,this.z=s+l*f+r*c-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Jt(this.x,t.x,n.x),this.y=Jt(this.y,t.y,n.y),this.z=Jt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Jt(this.x,t,n),this.y=Jt(this.y,t,n),this.z=Jt(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,s=t.y,r=t.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return H_.copy(this).projectOnVector(t),this.sub(H_)}reflect(t){return this.sub(H_.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return n*n+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let s=Math.sin(n)*t;return this.x=s*Math.sin(i),this.y=Math.cos(n)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},H_=new V,UT=new Vs,It=class{static{this.prototype.isMatrix3=!0}constructor(t,n,i,s,r,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,u)}set(t,n,i,s,r,a,o,l,u){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=n,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],u=i[1],c=i[4],f=i[7],h=i[2],d=i[5],v=i[8],y=s[0],_=s[3],p=s[6],m=s[1],x=s[4],S=s[7],b=s[2],T=s[5],g=s[8];return r[0]=a*y+o*m+l*b,r[3]=a*_+o*x+l*T,r[6]=a*p+o*S+l*g,r[1]=u*y+c*m+f*b,r[4]=u*_+c*x+f*T,r[7]=u*p+c*S+f*g,r[2]=h*y+d*m+v*b,r[5]=h*_+d*x+v*T,r[8]=h*p+d*S+v*g,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],c=t[8];return n*a*c-n*o*u-i*r*c+i*o*l+s*r*u-s*a*l}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],c=t[8],f=c*a-o*u,h=o*l-c*r,d=u*r-a*l,v=n*f+i*h+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return t[0]=f*y,t[1]=(s*u-c*i)*y,t[2]=(o*i-s*a)*y,t[3]=h*y,t[4]=(c*n-s*l)*y,t[5]=(s*r-o*n)*y,t[6]=d*y,t[7]=(i*l-u*n)*y,t[8]=(a*n-i*r)*y,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(i*l,i*u,-i*(l*a+u*o)+a+t,-s*u,s*l,-s*(-u*a+l*o)+o+n,0,0,1),this}scale(t,n){return Bs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(G_.makeScale(t,n)),this}rotate(t){return Bs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(G_.makeRotation(-t)),this}translate(t,n){return Bs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(G_.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},G_=new It,IT=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),PT=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function N2(){let e={enabled:!0,workingColorSpace:Nc,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Wl(s.r),s.g=Wl(s.g),s.b=Wl(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dr?Lc:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[Nc]:{primaries:t,whitePoint:i,transfer:Lc,toXYZ:IT,fromXYZ:PT,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:t,whitePoint:i,transfer:le,toXYZ:IT,fromXYZ:PT,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),e}var te=N2();function br(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function Wl(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Ll,ep=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Ll===void 0&&(Ll=Oc("canvas")),Ll.width=t.width,Ll.height=t.height;let s=Ll.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Ll}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Oc("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=br(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(br(n[i]/255)*255):n[i]=br(n[i]);return{data:n,width:t.width,height:t.height}}else return wt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L2=0,Ql=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L2++}),this.uuid=au(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?t.set(n.displayWidth,n.displayHeight,0):n!==null?t.set(n.width||0,n.height||0,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(V_(s[a].image)):r.push(V_(s[a]))}else r=V_(s);i.url=r}return n||(t.images[this.uuid]=i),i}};function V_(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?ep.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(wt("Texture: Unable to serialize Texture."),{})}var O2=0,k_=new V,Kn=class e extends Gs{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Ps,s=Ps,r=Jn,a=So,o=_s,l=ai,u=e.DEFAULT_ANISOTROPY,c=Dr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:O2++}),this.uuid=au(),this.name="",this.source=new Ql(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Wt(0,0),this.repeat=new Wt(1,1),this.center=new Wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(k_).x}get height(){return this.source.getSize(k_).y}get depth(){return this.source.getSize(k_).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){wt(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){wt(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dv)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yl:t.x=t.x-Math.floor(t.x);break;case Ps:t.x=t.x<0?0:1;break;case $d:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yl:t.y=t.y-Math.floor(t.y);break;case Ps:t.y=t.y<0?0:1;break;case $d:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Kn.DEFAULT_IMAGE=null;Kn.DEFAULT_MAPPING=Dv;Kn.DEFAULT_ANISOTROPY=1;var Ee=class{static{this.prototype.isVector4=!0}constructor(t=0,n=0,i=0,s=1){this.x=t,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,s){return this.x=t,this.y=n,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let n=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let n=Jt(t.w,-1,1);this.w=2*Math.acos(n);let i=Math.sqrt(1-n*n);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let n,i,s,r,l=t.elements,u=l[0],c=l[4],f=l[8],h=l[1],d=l[5],v=l[9],y=l[2],_=l[6],p=l[10];if(Math.abs(c-h)<.01&&Math.abs(f-y)<.01&&Math.abs(v-_)<.01){if(Math.abs(c+h)<.1&&Math.abs(f+y)<.1&&Math.abs(v+_)<.1&&Math.abs(u+d+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;let x=(u+1)/2,S=(d+1)/2,b=(p+1)/2,T=(c+h)/4,g=(f+y)/4,M=(v+_)/4;return x>S&&x>b?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=T/i,r=g/i):S>b?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=T/s,r=M/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=g/r,s=M/r),this.set(i,s,r,n),this}let m=Math.sqrt((_-v)*(_-v)+(f-y)*(f-y)+(h-c)*(h-c));return Math.abs(m)<.001&&(m=1),this.x=(_-v)/m,this.y=(f-y)/m,this.z=(h-c)/m,this.w=Math.acos((u+d+p-1)/2),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Jt(this.x,t.x,n.x),this.y=Jt(this.y,t.y,n.y),this.z=Jt(this.z,t.z,n.z),this.w=Jt(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Jt(this.x,t,n),this.y=Jt(this.y,t,n),this.z=Jt(this.z,t,n),this.w=Jt(this.w,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},np=class extends Gs{constructor(t=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=i.depth,this.scissor=new Ee(0,0,t,n),this.scissorTest=!1,this.viewport=new Ee(0,0,t,n),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Kn({width:t,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let n={minFilter:Jn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=n,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=n,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;let s=Object.assign({},t.textures[n].image);this.textures[n].source=new Ql(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let n=t.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ai=class extends np{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}},Uc=class extends Kn{constructor(t=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ip=class extends Kn{constructor(t=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:s},this.magFilter=Be,this.minFilter=Be,this.wrapR=Ps,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ue=class e{static{this.prototype.isMatrix4=!0}constructor(t,n,i,s,r,a,o,l,u,c,f,h,d,v,y,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,s,r,a,o,l,u,c,f,h,d,v,y,_)}set(t,n,i,s,r,a,o,l,u,c,f,h,d,v,y,_){let p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=u,p[6]=c,p[10]=f,p[14]=h,p[3]=d,p[7]=v,p[11]=y,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return this.determinantAffine()===0?(t.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let n=this.elements,i=t.elements,s=1/Ol.setFromMatrixColumn(t,0).length(),r=1/Ol.setFromMatrixColumn(t,1).length(),a=1/Ol.setFromMatrixColumn(t,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*c,d=a*f,v=o*c,y=o*f;n[0]=l*c,n[4]=-l*f,n[8]=u,n[1]=d+v*u,n[5]=h-y*u,n[9]=-o*l,n[2]=y-h*u,n[6]=v+d*u,n[10]=a*l}else if(t.order==="YXZ"){let h=l*c,d=l*f,v=u*c,y=u*f;n[0]=h+y*o,n[4]=v*o-d,n[8]=a*u,n[1]=a*f,n[5]=a*c,n[9]=-o,n[2]=d*o-v,n[6]=y+h*o,n[10]=a*l}else if(t.order==="ZXY"){let h=l*c,d=l*f,v=u*c,y=u*f;n[0]=h-y*o,n[4]=-a*f,n[8]=v+d*o,n[1]=d+v*o,n[5]=a*c,n[9]=y-h*o,n[2]=-a*u,n[6]=o,n[10]=a*l}else if(t.order==="ZYX"){let h=a*c,d=a*f,v=o*c,y=o*f;n[0]=l*c,n[4]=v*u-d,n[8]=h*u+y,n[1]=l*f,n[5]=y*u+h,n[9]=d*u-v,n[2]=-u,n[6]=o*l,n[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*u,v=o*l,y=o*u;n[0]=l*c,n[4]=y-h*f,n[8]=v*f+d,n[1]=f,n[5]=a*c,n[9]=-o*c,n[2]=-u*c,n[6]=d*f+v,n[10]=h-y*f}else if(t.order==="XZY"){let h=a*l,d=a*u,v=o*l,y=o*u;n[0]=l*c,n[4]=-f,n[8]=u*c,n[1]=h*f+y,n[5]=a*c,n[9]=d*f-v,n[2]=v*f-d,n[6]=o*c,n[10]=y*f+h}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(U2,t,I2)}lookAt(t,n,i){let s=this.elements;return Ti.subVectors(t,n),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),ma.crossVectors(i,Ti),ma.lengthSq()===0&&(Math.abs(i.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),ma.crossVectors(i,Ti)),ma.normalize(),yd.crossVectors(Ti,ma),s[0]=ma.x,s[4]=yd.x,s[8]=Ti.x,s[1]=ma.y,s[5]=yd.y,s[9]=Ti.y,s[2]=ma.z,s[6]=yd.z,s[10]=Ti.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],u=i[12],c=i[1],f=i[5],h=i[9],d=i[13],v=i[2],y=i[6],_=i[10],p=i[14],m=i[3],x=i[7],S=i[11],b=i[15],T=s[0],g=s[4],M=s[8],R=s[12],w=s[1],O=s[5],I=s[9],N=s[13],P=s[2],H=s[6],X=s[10],B=s[14],K=s[3],W=s[7],$=s[11],ft=s[15];return r[0]=a*T+o*w+l*P+u*K,r[4]=a*g+o*O+l*H+u*W,r[8]=a*M+o*I+l*X+u*$,r[12]=a*R+o*N+l*B+u*ft,r[1]=c*T+f*w+h*P+d*K,r[5]=c*g+f*O+h*H+d*W,r[9]=c*M+f*I+h*X+d*$,r[13]=c*R+f*N+h*B+d*ft,r[2]=v*T+y*w+_*P+p*K,r[6]=v*g+y*O+_*H+p*W,r[10]=v*M+y*I+_*X+p*$,r[14]=v*R+y*N+_*B+p*ft,r[3]=m*T+x*w+S*P+b*K,r[7]=m*g+x*O+S*H+b*W,r[11]=m*M+x*I+S*X+b*$,r[15]=m*R+x*N+S*B+b*ft,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],u=t[13],c=t[2],f=t[6],h=t[10],d=t[14],v=t[3],y=t[7],_=t[11],p=t[15],m=l*d-u*h,x=o*d-u*f,S=o*h-l*f,b=a*d-u*c,T=a*h-l*c,g=a*f-o*c;return n*(y*m-_*x+p*S)-i*(v*m-_*b+p*T)+s*(v*x-y*b+p*g)-r*(v*S-y*T+_*g)}determinantAffine(){let t=this.elements,n=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],u=t[6],c=t[10];return n*(a*c-o*u)-i*(r*c-o*l)+s*(r*u-a*l)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=n,s[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],c=t[8],f=t[9],h=t[10],d=t[11],v=t[12],y=t[13],_=t[14],p=t[15],m=n*o-i*a,x=n*l-s*a,S=n*u-r*a,b=i*l-s*o,T=i*u-r*o,g=s*u-r*l,M=c*y-f*v,R=c*_-h*v,w=c*p-d*v,O=f*_-h*y,I=f*p-d*y,N=h*p-d*_,P=m*N-x*I+S*O+b*w-T*R+g*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/P;return t[0]=(o*N-l*I+u*O)*H,t[1]=(s*I-i*N-r*O)*H,t[2]=(y*g-_*T+p*b)*H,t[3]=(h*T-f*g-d*b)*H,t[4]=(l*w-a*N-u*R)*H,t[5]=(n*N-s*w+r*R)*H,t[6]=(_*S-v*g-p*x)*H,t[7]=(c*g-h*S+d*x)*H,t[8]=(a*I-o*w+u*M)*H,t[9]=(i*w-n*I-r*M)*H,t[10]=(v*T-y*S+p*m)*H,t[11]=(f*S-c*T-d*m)*H,t[12]=(o*R-a*O-l*M)*H,t[13]=(n*O-i*R+s*M)*H,t[14]=(y*x-v*b-_*m)*H,t[15]=(c*b-f*x+h*m)*H,this}scale(t){let n=this.elements,i=t.x,s=t.y,r=t.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),s=Math.sin(n),r=1-i,a=t.x,o=t.y,l=t.z,u=r*a,c=r*o;return this.set(u*a+i,u*o-s*l,u*l+s*o,0,u*o+s*l,c*o+i,c*l-s*a,0,u*l-s*o,c*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,n,s,1,0,0,0,0,1),this}compose(t,n,i){let s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,u=r+r,c=a+a,f=o+o,h=r*u,d=r*c,v=r*f,y=a*c,_=a*f,p=o*f,m=l*u,x=l*c,S=l*f,b=i.x,T=i.y,g=i.z;return s[0]=(1-(y+p))*b,s[1]=(d+S)*b,s[2]=(v-x)*b,s[3]=0,s[4]=(d-S)*T,s[5]=(1-(h+p))*T,s[6]=(_+m)*T,s[7]=0,s[8]=(v+x)*g,s[9]=(_-m)*g,s[10]=(1-(h+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,n,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Ol.set(s[0],s[1],s[2]).length(),o=Ol.set(s[4],s[5],s[6]).length(),l=Ol.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cs.copy(this);let u=1/a,c=1/o,f=1/l;return cs.elements[0]*=u,cs.elements[1]*=u,cs.elements[2]*=u,cs.elements[4]*=c,cs.elements[5]*=c,cs.elements[6]*=c,cs.elements[8]*=f,cs.elements[9]*=f,cs.elements[10]*=f,n.setFromRotationMatrix(cs),i.x=a,i.y=o,i.z=l,this}makePerspective(t,n,i,s,r,a,o=Ji,l=!1){let u=this.elements,c=2*r/(n-t),f=2*r/(i-s),h=(n+t)/(n-t),d=(i+s)/(i-s),v,y;if(l)v=r/(a-r),y=a*r/(a-r);else if(o===Ji)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Zl)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=f,u[9]=d,u[13]=0,u[2]=0,u[6]=0,u[10]=v,u[14]=y,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,n,i,s,r,a,o=Ji,l=!1){let u=this.elements,c=2/(n-t),f=2/(i-s),h=-(n+t)/(n-t),d=-(i+s)/(i-s),v,y;if(l)v=1/(a-r),y=a/(a-r);else if(o===Ji)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===Zl)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=f,u[9]=0,u[13]=d,u[2]=0,u[6]=0,u[10]=v,u[14]=y,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Ol=new V,cs=new Ue,U2=new V(0,0,0),I2=new V(1,1,1),ma=new V,yd=new V,Ti=new V,BT=new Ue,zT=new Vs,Tr=class e{constructor(t=0,n=0,i=0,s=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,s=this._order){return this._x=t,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],c=s[9],f=s[2],h=s[6],d=s[10];switch(n){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:wt("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return BT.makeRotationFromQuaternion(t),this.setFromRotationMatrix(BT,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return zT.setFromEuler(this),this.setFromQuaternion(zT,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tr.DEFAULT_ORDER="XYZ";var Ic=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},P2=0,FT=new V,Ul=new Vs,vr=new Ue,xd=new V,Tc=new V,B2=new V,z2=new Vs,HT=new V(1,0,0),GT=new V(0,1,0),VT=new V(0,0,1),kT={type:"added"},F2={type:"removed"},Il={type:"childadded",child:null},X_={type:"childremoved",child:null},W_=!0,q_=!0,wi=class e extends Gs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=au(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new V,n=new Tr,i=new Vs,s=new V(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new It}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=W_,this.matrixWorldAutoUpdate=q_,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ul.setFromAxisAngle(t,n),this.quaternion.multiply(Ul),this}rotateOnWorldAxis(t,n){return Ul.setFromAxisAngle(t,n),this.quaternion.premultiply(Ul),this}rotateX(t){return this.rotateOnAxis(HT,t)}rotateY(t){return this.rotateOnAxis(GT,t)}rotateZ(t){return this.rotateOnAxis(VT,t)}translateOnAxis(t,n){return FT.copy(t).applyQuaternion(this.quaternion),this.position.add(FT.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(HT,t)}translateY(t){return this.translateOnAxis(GT,t)}translateZ(t){return this.translateOnAxis(VT,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vr.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?xd.copy(t):xd.set(t,n,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Tc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vr.lookAt(Tc,xd,this.up):vr.lookAt(xd,Tc,this.up),this.quaternion.setFromRotationMatrix(vr),s&&(vr.extractRotation(s.matrixWorld),Ul.setFromRotationMatrix(vr),this.quaternion.premultiply(Ul.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(Nt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kT),Il.child=t,this.dispatchEvent(Il),Il.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(F2),X_.child=t,this.dispatchEvent(X_),X_.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vr.multiply(t.parent.matrixWorld)),t.applyMatrix4(vr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kT),Il.child=t,this.dispatchEvent(Il),Il.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tc,t,B2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tc,z2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let n=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let f=l[u];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(n){let o=a(t.geometries),l=a(t.materials),u=a(t.textures),c=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Bs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),W_}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Bs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),W_=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Bs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),q_}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Bs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),q_=t}};wi.DEFAULT_UP=new V(0,1,0);var zs=class extends wi{constructor(){super(),this.isGroup=!0,this.type="Group"}},H2={type:"move"},jl=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let n=this._hand;if(n)for(let i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let y of t.hand.values()){let _=n.getJointPose(y,i),p=this._getHandJoint(u,y);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}let c=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],h=c.position.distanceTo(f.position),d=.02,v=.005;u.inputState.pinching&&h>d+v?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&h<=d-v&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=n.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=n.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(H2)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){let i=new zs;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}},kE={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hs={h:0,s:0,l:0},po={h:0,s:0,l:0};function Y_(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Kt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,n),this}setRGB(t,n,i,s=te.workingColorSpace){return this.r=t,this.g=n,this.b=i,te.colorSpaceToWorking(this,s),this}setHSL(t,n,i,s=te.workingColorSpace){if(t=Xv(t,1),n=Jt(n,0,1),i=Jt(i,0,1),n===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Y_(a,r,t+1/3),this.g=Y_(a,r,t),this.b=Y_(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,n=Yn){function i(r){r!==void 0&&parseFloat(r)<1&&wt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:wt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);wt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=Yn){let i=kE[t.toLowerCase()];return i!==void 0?this.setHex(i,n):wt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}copyLinearToSRGB(t){return this.r=Wl(t.r),this.g=Wl(t.g),this.b=Wl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return te.workingToColorSpace(Un.copy(this),t),Math.round(Jt(Un.r*255,0,255))*65536+Math.round(Jt(Un.g*255,0,255))*256+Math.round(Jt(Un.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=te.workingColorSpace){te.workingToColorSpace(Un.copy(this),n);let i=Un.r,s=Un.g,r=Un.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,u,c=(o+a)/2;if(o===a)l=0,u=0;else{let f=a-o;switch(u=c<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,n=te.workingColorSpace){return te.workingToColorSpace(Un.copy(this),n),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=Yn){te.workingToColorSpace(Un.copy(this),t);let n=Un.r,i=Un.g,s=Un.b;return t!==Yn?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,n,i){return this.getHSL(hs),this.setHSL(hs.h+t,hs.s+n,hs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(hs),t.getHSL(po),hs.s===0&&(hs.h=po.h),po.s===0&&(po.h=hs.h);let i=Cc(hs.h,po.h,n),s=Cc(hs.s,po.s,n),r=Cc(hs.l,po.l,n);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Kt;Kt.NAMES=kE;var Pc=class extends wi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tr,this.environmentIntensity=1,this.environmentRotation=new Tr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}},fs=new V,yr=new V,Z_=new V,xr=new V,Pl=new V,Bl=new V,XT=new V,J_=new V,K_=new V,Q_=new V,j_=new Ee,$_=new Ee,tv=new Ee,Bc=class e{constructor(t=new V,n=new V,i=new V){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,s){s.subVectors(i,n),fs.subVectors(t,n),s.cross(fs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,n,i,s,r){fs.subVectors(s,n),yr.subVectors(i,n),Z_.subVectors(t,n);let a=fs.dot(fs),o=fs.dot(yr),l=fs.dot(Z_),u=yr.dot(yr),c=yr.dot(Z_),f=a*u-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(u*l-o*c)*h,v=(a*c-o*l)*h;return r.set(1-d-v,v,d)}static containsPoint(t,n,i,s){return this.getBarycoord(t,n,i,s,xr)===null?!1:xr.x>=0&&xr.y>=0&&xr.x+xr.y<=1}static getInterpolation(t,n,i,s,r,a,o,l){return this.getBarycoord(t,n,i,s,xr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xr.x),l.addScaledVector(a,xr.y),l.addScaledVector(o,xr.z),l)}static getInterpolatedAttribute(t,n,i,s,r,a){return j_.setScalar(0),$_.setScalar(0),tv.setScalar(0),j_.fromBufferAttribute(t,n),$_.fromBufferAttribute(t,i),tv.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(j_,r.x),a.addScaledVector($_,r.y),a.addScaledVector(tv,r.z),a}static isFrontFacing(t,n,i,s){return fs.subVectors(i,n),yr.subVectors(t,n),fs.cross(yr).dot(s)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,s){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,n,i,s){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fs.subVectors(this.c,this.b),yr.subVectors(this.a,this.b),fs.cross(yr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,s,r){return e.getInterpolation(t,this.a,this.b,this.c,n,i,s,r)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){let i=this.a,s=this.b,r=this.c,a,o;Pl.subVectors(s,i),Bl.subVectors(r,i),J_.subVectors(t,i);let l=Pl.dot(J_),u=Bl.dot(J_);if(l<=0&&u<=0)return n.copy(i);K_.subVectors(t,s);let c=Pl.dot(K_),f=Bl.dot(K_);if(c>=0&&f<=c)return n.copy(s);let h=l*f-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),n.copy(i).addScaledVector(Pl,a);Q_.subVectors(t,r);let d=Pl.dot(Q_),v=Bl.dot(Q_);if(v>=0&&d<=v)return n.copy(r);let y=d*u-l*v;if(y<=0&&u>=0&&v<=0)return o=u/(u-v),n.copy(i).addScaledVector(Bl,o);let _=c*v-d*f;if(_<=0&&f-c>=0&&d-v>=0)return XT.subVectors(r,s),o=(f-c)/(f-c+(d-v)),n.copy(s).addScaledVector(XT,o);let p=1/(_+y+h);return a=y*p,o=h*p,n.copy(i).addScaledVector(Pl,a).addScaledVector(Bl,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ya=class{constructor(t=new V(1/0,1/0,1/0),n=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(ds.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(ds.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){let i=ds.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(n===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ds):ds.fromBufferAttribute(r,a),ds.applyMatrix4(t.matrixWorld),this.expandByPoint(ds);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sd.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Sd.copy(i.boundingBox)),Sd.applyMatrix4(t.matrixWorld),this.union(Sd)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ds),ds.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ec),Md.subVectors(this.max,Ec),zl.subVectors(t.a,Ec),Fl.subVectors(t.b,Ec),Hl.subVectors(t.c,Ec),!ev(G2,zl,Fl,Hl,Md)))return!1;ga.subVectors(Fl,zl),_a.subVectors(Hl,Fl),mo.subVectors(zl,Hl);let n=[0,-ga.z,ga.y,0,-_a.z,_a.y,0,-mo.z,mo.y,ga.z,0,-ga.x,_a.z,0,-_a.x,mo.z,0,-mo.x,-ga.y,ga.x,0,-_a.y,_a.x,0,-mo.y,mo.x,0];return ev(n,zl,Fl,Hl,Md)?(bd.crossVectors(ga,_a),n=[bd.x,bd.y,bd.z],ev(n,zl,Fl,Hl,Md)):!1}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ds).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ds).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Sr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Sr=[new V,new V,new V,new V,new V,new V,new V,new V],ds=new V,Sd=new ya,zl=new V,Fl=new V,Hl=new V,ga=new V,_a=new V,mo=new V,Ec=new V,Md=new V,bd=new V,go=new V,G2=[1,0,0,0,1,0,0,0,1];function ev(e,t,n,i,s){for(let r=0,a=e.length-3;r<=a;r+=3){go.fromArray(e,r);let o=s.x*Math.abs(go.x)+s.y*Math.abs(go.y)+s.z*Math.abs(go.z),l=t.dot(go),u=n.dot(go),c=i.dot(go);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var tn=new V,Td=new Wt,V2=0,Fs=class extends Gs{constructor(t,n,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:V2++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=PE,this.updateRanges=[],this.gpuType=Ki,this.version=0,this._normalizationScale=t!==void 0?Wv(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=n.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Td.fromBufferAttribute(this,n),Td.applyMatrix3(t),this.setXY(n,Td.x,Td.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyMatrix3(t),this.setXYZ(n,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyMatrix4(t),this.setXYZ(n,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.applyNormalMatrix(t),this.setXYZ(n,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)tn.fromBufferAttribute(this,n),tn.transformDirection(t),this.setXYZ(n,tn.x,tn.y,tn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,n,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(t,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,s){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,n,i,s,r){return t*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let n=this._normalizationScale;return n!==void 0?Math.max(t/n,-1):GE(t,this.array)}_normalize(t){let n=this._normalizationScale;return n!==void 0?Math.round(t*n):VE(t,this.array)}};var zc=class extends Fs{constructor(t,n,i){super(new Uint16Array(t),n,i)}};var Fc=class extends Fs{constructor(t,n,i){super(new Uint32Array(t),n,i)}};var Zn=class extends Fs{constructor(t,n,i){super(new Float32Array(t),n,i)}},k2=new ya,Ac=new V,nv=new V,$l=class{constructor(t=new V,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){let i=this.center;n!==void 0?i.copy(n):k2.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){let i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ac.subVectors(t,this.center);let n=Ac.lengthSq();if(n>this.radius*this.radius){let i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Ac,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nv.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ac.copy(t.center).add(nv)),this.expandByPoint(Ac.copy(t.center).sub(nv))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},X2=0,Zi=new Ue,iv=new wi,Gl=new V,Ei=new ya,wc=new ya,Us=new V,Ed=new V,Ad=new V,Er=class e extends Gs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:X2++}),this.uuid=au(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(d2(t)?Fc:zc)(t,1):this.index=t,this}setIndirect(t,n=0){return this.indirect=t,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){let n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new It().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zi.makeRotationFromQuaternion(t),this.applyMatrix4(Zi),this}rotateX(t){return Zi.makeRotationX(t),this.applyMatrix4(Zi),this}rotateY(t){return Zi.makeRotationY(t),this.applyMatrix4(Zi),this}rotateZ(t){return Zi.makeRotationZ(t),this.applyMatrix4(Zi),this}translate(t,n,i){return Zi.makeTranslation(t,n,i),this.applyMatrix4(Zi),this}scale(t,n,i){return Zi.makeScale(t,n,i),this.applyMatrix4(Zi),this}lookAt(t){return iv.lookAt(t),iv.updateMatrix(),this.applyMatrix4(iv.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gl).negate(),this.translate(Gl.x,Gl.y,Gl.z),this}setFromPoints(t){let n=this.getAttribute("position");if(n===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zn(i,3))}else{let i=Math.min(t.length,n.count);for(let s=0;s<i;s++){let r=t[s];n.setXYZ(s,r.x,r.y,r.z||0)}t.length>n.count&&wt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ya);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,s=n.length;i<s;i++){let r=n[i];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Ed.addVectors(this.boundingBox.min,Ei.min),Ad.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Ed),this.boundingBox.expandByPoint(Ad)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $l);let t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),n)for(let r=0,a=n.length;r<a;r++){let o=n[r];wc.setFromBufferAttribute(o),this.morphTargetsRelative?(Ed.addVectors(Ei.min,wc.min),Ad.addVectors(Ei.max,wc.max),Ei.expandByPoint(Ed),Ei.expandByPoint(Ad)):(Ei.expandByPoint(wc.min),Ei.expandByPoint(wc.max))}Ei.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Us.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Us));if(n)for(let r=0,a=n.length;r<a;r++){let o=n[r],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)Us.fromBufferAttribute(o,u),l&&(Gl.fromBufferAttribute(t,u),Us.add(Gl)),s=Math.max(s,i.distanceToSquared(Us))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=n.position,s=n.normal,r=n.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Fs(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)o[R]=new V,l[R]=new V;let c=new V,f=new V,h=new V,d=new Wt,v=new Wt,y=new Wt,_=new V,p=new V;function m(R,w,O){u[R]=u[w]=u[O]=1,c.fromBufferAttribute(i,R),f.fromBufferAttribute(i,w),h.fromBufferAttribute(i,O),d.fromBufferAttribute(r,R),v.fromBufferAttribute(r,w),y.fromBufferAttribute(r,O),f.sub(c),h.sub(c),v.sub(d),y.sub(d);let I=1/(v.x*y.y-y.x*v.y);isFinite(I)&&(_.copy(f).multiplyScalar(y.y).addScaledVector(h,-v.y).multiplyScalar(I),p.copy(h).multiplyScalar(v.x).addScaledVector(f,-y.x).multiplyScalar(I),o[R].add(_),o[w].add(_),o[O].add(_),l[R].add(p),l[w].add(p),l[O].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,w=x.length;R<w;++R){let O=x[R],I=O.start,N=O.count;for(let P=I,H=Math.min(t.count,I+N);P<H;P+=3)m(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new V,b=new V,T=new V,g=new V;function M(R){T.fromBufferAttribute(s,R),g.copy(T);let w=o[R];S.copy(w),S.sub(T.multiplyScalar(T.dot(w))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),b.crossVectors(g,w);let I=b.dot(l[R])<0?-1:1;a.setXYZW(R,S.x,S.y,S.z,I)}for(let R=0,w=i.count;R<w;++R)u[R]&&M(R);this._transformed=!0}computeVertexNormals(){let t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Fs(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new V,r=new V,a=new V,o=new V,l=new V,u=new V,c=new V,f=new V;if(t)for(let h=0,d=t.count;h<d;h+=3){let v=t.getX(h+0),y=t.getX(h+1),_=t.getX(h+2);s.fromBufferAttribute(n,v),r.fromBufferAttribute(n,y),a.fromBufferAttribute(n,_),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),u.fromBufferAttribute(i,_),o.add(c),l.add(c),u.add(c),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(_,u.x,u.y,u.z)}else for(let h=0,d=n.count;h<d;h+=3)s.fromBufferAttribute(n,h+0),r.fromBufferAttribute(n,h+1),a.fromBufferAttribute(n,h+2),c.subVectors(a,r),f.subVectors(s,r),c.cross(f),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Us.fromBufferAttribute(t,n),Us.normalize(),t.setXYZ(n,Us.x,Us.y,Us.z)}toNonIndexed(){function t(o,l){let u=o.array,c=o.itemSize,f=o.normalized,h=new u.constructor(l.length*c),d=0,v=0;for(let y=0,_=l.length;y<_;y++){o.isInterleavedBufferAttribute?d=l[y]*o.data.stride+o.offset:d=l[y]*c;for(let p=0;p<c;p++)h[v++]=u[d++]}return new Fs(h,c,f)}if(this.index===null)return wt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let n=new e,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=t(l,i);n.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let c=0,f=u.length;c<f;c++){let h=u[c],d=t(h,i);l.push(d)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});let i=this.attributes;for(let l in i){let u=i[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let f=0,h=u.length;f<h;f++){let d=u[f];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let n={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(n))}let r=t.morphAttributes;for(let u in r){let c=[],f=r[u];for(let h=0,d=f.length;h<d;h++)c.push(f[h].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,c=a.length;u<c;u++){let f=a[u];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sv=new V,W2=new V,q2=new It,ps=class{constructor(t=new V(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,s){return this.normal.set(t,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){let s=sv.subVectors(i,n).cross(W2.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n,i=!0){let s=t.delta(sv),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){let i=n||q2.getNormalMatrix(t),s=this.coplanarPoint(sv).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Y2=0,Ar=class extends Gs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Y2++}),this.uuid=au(),this.name="",this.type="Material",this.blending=su,this.side=qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xv,this.blendDst=Sv,this.blendEquation=xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ql,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=DE,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wd,this.stencilZFail=Wd,this.stencilZPass=Wd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let n in t){let i=t[n];if(i===void 0){wt(`Material: parameter '${n}' has value of undefined.`);continue}let s=this[n];if(s===void 0){wt(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,n){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ps().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=n[t.map]||null),t.matcap!==void 0&&(this.matcap=n[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=n[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=n[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=n[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Wt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=n[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=n[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=n[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=n[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=n[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=n[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=n[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=n[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=n[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=n[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=n[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Wt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=n[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=n[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=n[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=n[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=n[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let n=t.clippingPlanes,i=null;if(n!==null){let s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Mr=new V,rv=new V,wd=new V,Rd=new V,sp=class{constructor(t=new V,n=new V(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Mr)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);let i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let n=Mr.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(Mr.copy(this.origin).addScaledVector(this.direction,n),Mr.distanceToSquared(t))}distanceSqToSegment(t,n,i,s){rv.copy(t).add(n).multiplyScalar(.5),wd.copy(n).sub(t).normalize(),Rd.copy(this.origin).sub(rv);let r=t.distanceTo(n)*.5,a=-this.direction.dot(wd),o=Rd.dot(this.direction),l=-Rd.dot(wd),u=Rd.lengthSq(),c=Math.abs(1-a*a),f,h,d,v;if(c>0)if(f=a*l-o,h=a*o-l,v=r*c,f>=0)if(h>=-v)if(h<=v){let y=1/c;f*=y,h*=y,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+u}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+u;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+u;else h<=-v?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+u):h<=v?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+u):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+u);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(rv).addScaledVector(wd,h),d}intersectSphere(t,n){if(t.radius<0)return null;Mr.subVectors(t.center,this.origin);let i=Mr.dot(this.direction),s=Mr.dot(Mr)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){let i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){let n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,s,r,a,o,l,u=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,h=this.origin;return u>=0?(i=(t.min.x-h.x)*u,s=(t.max.x-h.x)*u):(i=(t.max.x-h.x)*u,s=(t.min.x-h.x)*u),c>=0?(r=(t.min.y-h.y)*c,a=(t.max.y-h.y)*c):(r=(t.max.y-h.y)*c,a=(t.min.y-h.y)*c),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(t){return this.intersectBox(t,Mr)!==null}intersectTriangle(t,n,i,s,r){let a=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,v=n.x-a.x,y=n.y-a.y,_=n.z-a.z,p=i.x-a.x,m=i.y-a.y,x=i.z-a.z,S=Math.abs(l),b=Math.abs(u),T=Math.abs(c),g,M,R,w,O,I,N,P,H,X,B,K;if(S>=b&&S>=T?(R=l,I=f,H=v,K=p,l>=0?(g=u,M=c,w=h,O=d,N=y,P=_,X=m,B=x):(g=c,M=u,w=d,O=h,N=_,P=y,X=x,B=m)):b>=T?(R=u,I=h,H=y,K=m,u>=0?(g=c,M=l,w=d,O=f,N=_,P=v,X=x,B=p):(g=l,M=c,w=f,O=d,N=v,P=_,X=p,B=x)):(R=c,I=d,H=_,K=x,c>=0?(g=l,M=u,w=f,O=h,N=v,P=y,X=p,B=m):(g=u,M=l,w=h,O=f,N=y,P=v,X=m,B=p)),R===0)return null;let W=g/R,$=M/R,ft=1/R,vt=w-W*I,Gt=O-$*I,q=N-W*H,at=P-$*H,xt=X-W*K,At=B-$*K,gt=xt*at-At*q,zt=vt*At-Gt*xt,Je=q*Gt-at*vt;if(s){if(gt<0||zt<0||Je<0)return null}else if((gt<0||zt<0||Je<0)&&(gt>0||zt>0||Je>0))return null;let Rt=gt+zt+Je;if(Rt===0)return null;let ue=ft*(gt*I+zt*H+Je*K);return(Rt>0?ue<0:ue>0)?null:this.at(ue/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tu=class extends Ar{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.combine=Mv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},WT=new Ue,_o=new sp,Cd=new $l,qT=new V,Dd=new V,Nd=new V,Ld=new V,YT=new V,ZT=new V,JT=new V,Od=new Wt,Ud=new Wt,Id=new Wt,av=new Ee,Pd=new Ee,KT=new V,Bd=new V,on=class extends wi{constructor(t=new Er,n=new tu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){let s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,n){return this.getVertexAttribute("position",t,n)}getVertexAttribute(t,n,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,n);let l=this.morphTargetInfluences;if(a&&l){Pd.setScalar(0);for(let u=0,c=a.length;u<c;u++){let f=l[u];f!==0&&(av.fromBufferAttribute(a[u],n),o?Pd.addScaledVector(av,f):Pd.addScaledVector(av.sub(i),f))}i.add(Pd)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,n){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Cd.copy(i.boundingSphere),Cd.applyMatrix4(r),_o.copy(t.ray).recast(t.near),!(Cd.containsPoint(_o.origin)===!1&&(_o.intersectSphere(Cd,qT)===null||_o.origin.distanceToSquared(qT)>(t.far-t.near)**2))&&(WT.copy(r).invert(),_o.copy(t.ray).applyMatrix4(WT),!(i.boundingBox!==null&&_o.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,_o)))}_computeIntersections(t,n,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=h.length;v<y;v++){let _=h[v],p=a[_.materialIndex],m=Math.max(_.start,d.start),x=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let S=m,b=x;S<b;S+=3){let T=o.getX(S),g=o.getX(S+1),M=o.getX(S+2);s=zd(this,p,t,i,u,c,f,T,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let _=v,p=y;_<p;_+=3){let m=o.getX(_),x=o.getX(_+1),S=o.getX(_+2);s=zd(this,a,t,i,u,c,f,m,x,S),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=h.length;v<y;v++){let _=h[v],p=a[_.materialIndex],m=Math.max(_.start,d.start),x=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let S=m,b=x;S<b;S+=3){let T=S,g=S+1,M=S+2;s=zd(this,p,t,i,u,c,f,T,g,M),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=_.materialIndex,n.push(s))}}else{let v=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let _=v,p=y;_<p;_+=3){let m=_,x=_+1,S=_+2;s=zd(this,a,t,i,u,c,f,m,x,S),s&&(s.faceIndex=Math.floor(_/3),n.push(s))}}}};function Z2(e,t,n,i,s,r,a,o){let l;if(t.side===En?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===qs,o),l===null)return null;Bd.copy(o),Bd.applyMatrix4(e.matrixWorld);let u=n.ray.origin.distanceTo(Bd);return u<n.near||u>n.far?null:{distance:u,point:Bd.clone(),object:e}}function zd(e,t,n,i,s,r,a,o,l,u){e.getVertexAttribute("position",o,Dd),e.getVertexAttribute("position",l,Nd),e.getVertexAttribute("position",u,Ld);let c=Z2(e,t,n,i,Dd,Nd,Ld,KT);if(c){let f=new V;Bc.getBarycoord(KT,Dd,Nd,Ld,f),s&&(e.getVertexAttribute("uv",o,Od),e.getVertexAttribute("uv",l,Ud),e.getVertexAttribute("uv",u,Id),c.uv=new Wt().addScaledVector(Od,f.x).addScaledVector(Ud,f.y).addScaledVector(Id,f.z)),r&&(e.getVertexAttribute("uv1",o,Od),e.getVertexAttribute("uv1",l,Ud),e.getVertexAttribute("uv1",u,Id),c.uv1=new Wt().addScaledVector(Od,f.x).addScaledVector(Ud,f.y).addScaledVector(Id,f.z)),a&&(e.getVertexAttribute("normal",o,YT),e.getVertexAttribute("normal",l,ZT),e.getVertexAttribute("normal",u,JT),c.normal=new V().addScaledVector(YT,f.x).addScaledVector(ZT,f.y).addScaledVector(JT,f.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:l,c:u,normal:new V,materialIndex:0};Bc.getNormal(Dd,Nd,Ld,h.normal),c.face=h,c.barycoord=f}return c}var rp=class extends Kn{constructor(t=null,n=1,i=1,s,r,a,o,l,u=Be,c=Be,f,h){super(null,a,o,l,u,c,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vo=new $l,J2=new Wt(.5,.5),Fd=new V,xa=class{constructor(t=new ps,n=new ps,i=new ps,s=new ps,r=new ps,a=new ps){this.planes=[t,n,i,s,r,a]}set(t,n,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=Ji,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],u=r[3],c=r[4],f=r[5],h=r[6],d=r[7],v=r[8],y=r[9],_=r[10],p=r[11],m=r[12],x=r[13],S=r[14],b=r[15];if(s[0].setComponents(u-a,d-c,p-v,b-m).normalize(),s[1].setComponents(u+a,d+c,p+v,b+m).normalize(),s[2].setComponents(u+o,d+f,p+y,b+x).normalize(),s[3].setComponents(u-o,d-f,p-y,b-x).normalize(),i)s[4].setComponents(l,h,_,S).normalize(),s[5].setComponents(u-l,d-h,p-_,b-S).normalize();else if(s[4].setComponents(u-l,d-h,p-_,b-S).normalize(),n===Ji)s[5].setComponents(u+l,d+h,p+_,b+S).normalize();else if(n===Zl)s[5].setComponents(l,h,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),vo.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vo)}intersectsSprite(t){vo.center.set(0,0,0);let n=J2.distanceTo(t.center);return vo.radius=.7071067811865476+n,vo.applyMatrix4(t.matrixWorld),this.intersectsSphere(vo)}intersectsSphere(t){let n=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let n=this.planes;for(let i=0;i<6;i++){let s=n[i];if(Fd.x=s.normal.x>0?t.max.x:t.min.x,Fd.y=s.normal.y>0?t.max.y:t.min.y,Fd.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Fd)<0)return!1}return!0}containsPoint(t){let n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},QT=new Ue,ap=class e{constructor(){this.coordinateSystem=Ji,this._frustums=[],this._count=0}setFromArrayCamera(t){let n=t.cameras,i=this._frustums;for(let s=0;s<n.length;s++){let r=n[s];QT.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new xa),i[s].setFromProjectionMatrix(QT,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(t))return!0;return!1}containsPoint(t){let n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let n=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)n[s]===void 0&&(n[s]=new xa),n[s].copy(i[s]);return this._count=t._count,this}clone(){return new e().copy(this)}};var Hc=class extends Kn{constructor(t=[],n=Cr,i,s,r,a,o,l,u,c){super(t,n,i,s,r,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Gc=class extends Kn{constructor(t,n,i,s,r,a,o,l,u){super(t,n,i,s,r,a,o,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wr=class extends Kn{constructor(t,n,i=ms,s,r,a,o=Be,l=Be,u,c=Hs,f=1){if(c!==Hs&&c!==Js)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:n,depth:f};super(h,s,r,a,o,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ql(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let n=super.toJSON(t);return n.compareFunction=this.compareFunction,n}},Vc=class extends wr{constructor(t,n=ms,i=Cr,s,r,a=Be,o=Be,l,u=Hs){let c={width:t,height:t,depth:1},f=[c,c,c,c,c,c];super(t,t,n,i,s,r,a,o,l,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},kc=class extends Kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ks=class e extends Er{constructor(t=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],c=[],f=[],h=0,d=0;v("z","y","x",-1,-1,i,n,t,a,r,0),v("z","y","x",1,-1,i,n,-t,a,r,1),v("x","z","y",1,1,t,i,n,s,a,2),v("x","z","y",1,-1,t,i,-n,s,a,3),v("x","y","z",1,-1,t,n,i,s,r,4),v("x","y","z",-1,-1,t,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zn(u,3)),this.setAttribute("normal",new Zn(c,3)),this.setAttribute("uv",new Zn(f,2));function v(y,_,p,m,x,S,b,T,g,M,R){let w=S/g,O=b/M,I=S/2,N=b/2,P=T/2,H=g+1,X=M+1,B=0,K=0,W=new V;for(let $=0;$<X;$++){let ft=$*O-N;for(let vt=0;vt<H;vt++){let Gt=vt*w-I;W[y]=Gt*m,W[_]=ft*x,W[p]=P,u.push(W.x,W.y,W.z),W[y]=0,W[_]=0,W[p]=T>0?1:-1,c.push(W.x,W.y,W.z),f.push(vt/g),f.push(1-$/M),B+=1}}for(let $=0;$<M;$++)for(let ft=0;ft<g;ft++){let vt=h+ft+H*$,Gt=h+ft+H*($+1),q=h+(ft+1)+H*($+1),at=h+(ft+1)+H*$;l.push(vt,Gt,at),l.push(Gt,q,at),K+=6}o.addGroup(d,K,R),d+=K,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xc=class e extends Er{constructor(t=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let c=[],f=[],h=[],d=[],v=0,y=[],_=i/2,p=0;m(),a===!1&&(t>0&&x(!0),n>0&&x(!1)),this.setIndex(c),this.setAttribute("position",new Zn(f,3)),this.setAttribute("normal",new Zn(h,3)),this.setAttribute("uv",new Zn(d,2));function m(){let S=new V,b=new V,T=0,g=(n-t)/i;for(let M=0;M<=r;M++){let R=[],w=M/r,O=w*(n-t)+t;for(let I=0;I<=s;I++){let N=I/s,P=N*l+o,H=Math.sin(P),X=Math.cos(P);b.x=O*H,b.y=-w*i+_,b.z=O*X,f.push(b.x,b.y,b.z),S.set(H,g,X).normalize(),h.push(S.x,S.y,S.z),d.push(N,1-w),R.push(v++)}y.push(R)}for(let M=0;M<s;M++)for(let R=0;R<r;R++){let w=y[R][M],O=y[R+1][M],I=y[R+1][M+1],N=y[R][M+1];(t>0||R!==0)&&(c.push(w,O,N),T+=3),(n>0||R!==r-1)&&(c.push(O,I,N),T+=3)}u.addGroup(p,T,0),p+=T}function x(S){let b=v,T=new Wt,g=new V,M=0,R=S===!0?t:n,w=S===!0?1:-1;for(let I=1;I<=s;I++)f.push(0,_*w,0),h.push(0,w,0),d.push(.5,.5),v++;let O=v;for(let I=0;I<=s;I++){let P=I/s*l+o,H=Math.cos(P),X=Math.sin(P);g.x=R*X,g.y=_*w,g.z=R*H,f.push(g.x,g.y,g.z),h.push(0,w,0),T.x=H*.5+.5,T.y=X*.5*w+.5,d.push(T.x,T.y),v++}for(let I=0;I<s;I++){let N=b+I,P=O+I;S===!0?c.push(P,P+1,N):c.push(P+1,P,N),M+=3}u.addGroup(p,M,S===!0?1:2),p+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Rr=class e extends Er{constructor(t=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:s};let r=t/2,a=n/2,o=Math.floor(i),l=Math.floor(s),u=o+1,c=l+1,f=t/o,h=n/l,d=[],v=[],y=[],_=[];for(let p=0;p<c;p++){let m=p*h-a;for(let x=0;x<u;x++){let S=x*f-r;v.push(S,-m,0),y.push(0,0,1),_.push(x/o),_.push(1-p/l)}}for(let p=0;p<l;p++)for(let m=0;m<o;m++){let x=m+u*p,S=m+u*(p+1),b=m+1+u*(p+1),T=m+1+u*p;d.push(x,S,T),d.push(S,b,T)}this.setIndex(d),this.setAttribute("position",new Zn(v,3)),this.setAttribute("normal",new Zn(y,3)),this.setAttribute("uv",new Zn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};var Wc=class extends Ar{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new Kt(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}};function bo(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let s=e[n][i];if(jT(s))s.isRenderTargetTexture?(wt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=s.clone();else if(Array.isArray(s))if(jT(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[n][i]=r}else t[n][i]=s.slice();else t[n][i]=s}}return t}function Pn(e){let t={};for(let n=0;n<e.length;n++){let i=bo(e[n]);for(let s in i)t[s]=i[s]}return t}function jT(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function K2(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function qv(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var XE={clone:bo,merge:Pn},Q2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,j2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xs=class extends Ar{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Q2,this.fragmentShader=j2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bo(t.uniforms),this.uniformsGroups=K2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(t,n){if(super.fromJSON(t,n),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Wt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ee().fromArray(s.value);break;case"m3":this.uniforms[i].value=new It().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ue().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},op=class extends Xs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ws=class extends Ar{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rm,this.normalScale=new Wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var lp=class extends Ar{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=RE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},up=class extends Ar{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vl(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function Hd(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Sa=class{constructor(t,n,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,s=n[i],r=n[i-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=n[++i],t<s)break e}a=n.length;break n}if(!(t>=r)){let o=n[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=n[--i-1],t>=r)break e}a=i,i=0;break n}break t}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(s=n[i],r=n[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)n[a]=i[r+a];return n}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cp=class extends Sa{constructor(t,n,i,s){super(t,n,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uv,endingEnd:uv}}intervalChanged_(t,n,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cv:r=t,o=2*n-i;break;case hv:r=s.length-2,o=n+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case cv:a=t,l=2*i-n;break;case hv:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=n}let u=(i-n)*.5,c=this.valueSize;this._weightPrev=u/(n-o),this._weightNext=u/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,c=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,v=(i-n)/(s-n),y=v*v,_=y*v,p=-h*_+2*h*y-h*v,m=(1+h)*_+(-1.5-2*h)*y+(-.5+h)*v+1,x=(-1-d)*_+(1.5+d)*y+.5*v,S=d*_-d*y;for(let b=0;b!==o;++b)r[b]=p*a[c+b]+m*a[u+b]+x*a[l+b]+S*a[f+b];return r}},hp=class extends Sa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,c=(i-n)/(s-n),f=1-c;for(let h=0;h!==o;++h)r[h]=a[u+h]*f+a[l+h]*c;return r}},fp=class extends Sa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},dp=class extends Sa{interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,c=this.inTangents,f=this.outTangents;if(!c||!f){let v=(i-n)/(s-n),y=1-v;for(let _=0;_!==o;++_)r[_]=a[u+_]*y+a[l+_]*v;return r}let h=o*2,d=t-1;for(let v=0;v!==o;++v){let y=a[u+v],_=a[l+v],p=d*h+v*2,m=f[p],x=f[p+1],S=t*h+v*2,b=c[S],T=c[S+1],g=tD(i,n,m,b,s);r[v]=WE(g,y,x,T,_)}return r}};function WE(e,t,n,i,s){let r=1-e;return r*r*r*t+3*r*r*e*n+3*r*e*e*i+e*e*e*s}function $2(e,t,n,i,s){let r=1-e;return 3*r*r*(n-t)+6*r*e*(i-n)+3*e*e*(s-i)}function tD(e,t,n,i,s){let r=(e-t)/(s-t);for(let a=0;a<8;a++){let o=WE(r,t,n,i,s)-e;if(Math.abs(o)<1e-10)break;let l=$2(r,t,n,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ri=class{constructor(t,n,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vl(n,this.TimeBufferType),this.values=Vl(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Vl(t.times,Array),values:Vl(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Hd(t.settings)&&(i.settings={inTangents:Vl(t.settings.inTangents,Array),outTangents:Vl(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let n=new dp(this.times,this.values,this.getValueSize(),t);return this.settings&&(n.inTangents=this.settings.inTangents,n.outTangents=this.settings.outTangents),n}setInterpolation(t){let n;switch(t){case Dc:n=this.InterpolantFactoryMethodDiscrete;break;case tp:n=this.InterpolantFactoryMethodLinear;break;case Xd:n=this.InterpolantFactoryMethodSmooth;break;case lv:n=this.InterpolantFactoryMethodBezier;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return wt("KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dc;case this.InterpolantFactoryMethodLinear:return tp;case this.InterpolantFactoryMethodSmooth:return Xd;case this.InterpolantFactoryMethodBezier:return lv}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]+=t;Hd(this.settings)&&($T(this.settings.inTangents,t),$T(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,s=n.length;i!==s;++i)n[i]*=t;Hd(this.settings)&&(tE(this.settings.inTangents,t),tE(this.settings.outTangents,t))}return this}trim(t,n){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>n;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(Nt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Nt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Nt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Nt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&m2(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){Nt("KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Xd,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=t[o],c=t[o+1];if(u!==c&&(o!==1||u!==t[0]))if(s)l=!0;else{let f=o*i,h=f-i,d=f+i;for(let v=0;v!==i;++v){let y=n[f+v];if(y!==n[h+v]||y!==n[d+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,h=a*i;for(let d=0;d!==i;++d)n[h+d]=n[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,u=0;u!==i;++u)n[l+u]=n[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,s=new i(this.name,t,n);return s.createInterpolant=this.createInterpolant,Hd(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $T(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]+=t}function tE(e,t){for(let n=0,i=e.length;n!==i;n+=2)e[n]*=t}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=tp;var Ma=class extends Ri{constructor(t,n,i){super(t,n,i)}};Ma.prototype.ValueTypeName="bool";Ma.prototype.ValueBufferType=Array;Ma.prototype.DefaultInterpolation=Dc;Ma.prototype.InterpolantFactoryMethodLinear=void 0;Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var pp=class extends Ri{constructor(t,n,i,s){super(t,n,i,s)}};pp.prototype.ValueTypeName="color";var mp=class extends Ri{constructor(t,n,i,s){super(t,n,i,s)}};mp.prototype.ValueTypeName="number";var gp=class extends Sa{constructor(t,n,i,s){super(t,n,i,s)}interpolate_(t,n,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-n)/(s-n),u=t*o;for(let c=u+o;u!==c;u+=4)Vs.slerpFlat(r,0,a,u-o,a,u,l);return r}},qc=class extends Ri{constructor(t,n,i,s){super(t,n,i,s)}InterpolantFactoryMethodLinear(t){return new gp(this.times,this.values,this.getValueSize(),t)}};qc.prototype.ValueTypeName="quaternion";qc.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends Ri{constructor(t,n,i){super(t,n,i)}};ba.prototype.ValueTypeName="string";ba.prototype.ValueBufferType=Array;ba.prototype.DefaultInterpolation=Dc;ba.prototype.InterpolantFactoryMethodLinear=void 0;ba.prototype.InterpolantFactoryMethodSmooth=void 0;var _p=class extends Ri{constructor(t,n,i,s){super(t,n,i,s)}};_p.prototype.ValueTypeName="vector";var vp=class{constructor(t,n,i){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,f){return u.push(c,f),this},this.removeHandler=function(c){let f=u.indexOf(c);return f!==-1&&u.splice(f,2),this},this.getHandler=function(c){for(let f=0,h=u.length;f<h;f+=2){let d=u[f],v=u[f+1];if(d.global&&(d.lastIndex=0),d.test(c))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},qE=new vp,yp=class{constructor(t){this.manager=t!==void 0?t:qE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,n){let i=this;return new Promise(function(s,r){i.load(t,s,n,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yp.DEFAULT_MATERIAL_NAME="__DEFAULT";var eu=class extends wi{static registerNode(t){this.prototype._lightNode=t}constructor(t,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=n}copy(t,n){return super.copy(t,n),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let n=super.toJSON(t);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}};var ov=new Ue,eE=new V,nE=new V,Yc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Wt(512,512),this.mapType=ai,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xa,this._frameExtents=new Wt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let n=this.camera;eE.setFromMatrixPosition(t.matrixWorld),n.position.copy(eE),nE.setFromMatrixPosition(t.target.matrixWorld),n.lookAt(nE),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(t,n,i,s){ov.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ov,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Zl||t.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),n.multiply(ov)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Gd=new V,Vd=new Vs,Is=new V,Zc=class extends wi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Gd,Vd,Is),Is.x===1&&Is.y===1&&Is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gd,Vd,Is.set(1,1,1)).invert()}updateWorldMatrix(t,n,i=!1){let s=super.updateWorldMatrix(t,n,i);return this.matrixWorld.decompose(Gd,Vd,Is),Is.x===1&&Is.y===1&&Is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Gd,Vd,Is.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},va=new V,iE=new Wt,sE=new Wt,In=class extends Zc{constructor(t=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let n=.5*this.getFilmHeight()/t;this.fov=Kl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Rc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Kl*2*Math.atan(Math.tan(Rc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){va.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(va.x,va.y).multiplyScalar(-t/va.z),va.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(va.x,va.y).multiplyScalar(-t/va.z)}getViewSize(t,n){return this.getViewBounds(t,iE,sE),n.subVectors(sE,iE)}setViewOffset(t,n,i,s,r,a){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,n=t*Math.tan(Rc*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/u,s*=a.width/l,i*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}};var fv=class extends Yc{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0}},Jc=class extends eu{constructor(t,n,i=0,s=2){super(t,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new fv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}},Kc=class extends Zc{constructor(t=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}},dv=class extends Yc{constructor(){super(new Kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qc=class extends eu{constructor(t,n){super(t,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wi.DEFAULT_UP),this.updateMatrix(),this.target=new wi,this.shadow=new dv}dispose(){super.dispose(),this.shadow.dispose()}copy(t,n){return super.copy(t,n),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let n=super.toJSON(t);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}},jc=class extends eu{constructor(t,n){super(t,n),this.isAmbientLight=!0,this.type="AmbientLight"}};var kl=-90,Xl=1,nu=class extends wi{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(kl,Xl,t,n);s.layers=this.layers,this.add(s);let r=new In(kl,Xl,t,n);r.layers=this.layers,this.add(r);let a=new In(kl,Xl,t,n);a.layers=this.layers,this.add(a);let o=new In(kl,Xl,t,n);o.layers=this.layers,this.add(o);let l=new In(kl,Xl,t,n);l.layers=this.layers,this.add(l);let u=new In(kl,Xl,t,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(let u of n)this.remove(u);if(t===Ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of n)this.add(u),u.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,c]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,r),t.setRenderTarget(i,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,a),t.setRenderTarget(i,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,o),t.setRenderTarget(i,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,l),t.setRenderTarget(i,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,u),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(n,c),t.setRenderTarget(f,h,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},xp=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yv="\\[\\]\\.:\\/",eD=new RegExp("["+Yv+"]","g"),Zv="[^"+Yv+"]",nD="[^"+Yv.replace("\\.","")+"]",iD=/((?:WC+[\/:])*)/.source.replace("WC",Zv),sD=/(WCOD+)?/.source.replace("WCOD",nD),rD=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zv),aD=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zv),oD=new RegExp("^"+iD+sD+rD+aD+"$"),lD=["material","materials","bones","map"],kd=["__proto__","constructor","prototype"],pv=class{constructor(t,n,i){let s=i||we.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,s)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},we=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(eD,"")}static parseTrackName(t){let n=oD.exec(t);if(n===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);lD.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===n||o.uuid===n)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[n++]=i[s]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,s=n.propertyName,r=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){wt("PropertyBinding: No target node found for track: "+this.path+".");return}if(kd.includes(i)||kd.includes(n.objectIndex)||kd.includes(s)||kd.includes(r)){Nt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=n.objectIndex;switch(i){case"materials":if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Nt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Nt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Nt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Nt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Nt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(u!==void 0){if(t[u]===void 0){Nt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=n.nodeName;Nt("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Nt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Nt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=pv;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QP=new Float32Array(1);var $c=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,wt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let n=performance.now();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}};var mv=class{static{this.prototype.isMatrix2=!0}constructor(t,n,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,n,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,n=0){for(let i=0;i<4;i++)this.elements[i]=t[i+n];return this}set(t,n,i,s){let r=this.elements;return r[0]=t,r[2]=n,r[1]=i,r[3]=s,this}};function Jv(e,t,n,i){let s=uD(i);switch(n){case Pv:return e*t;case zv:return e*t/s.components*s.byteLength;case Ap:return e*t/s.components*s.byteLength;case Ea:return e*t*2/s.components*s.byteLength;case wp:return e*t*2/s.components*s.byteLength;case Bv:return e*t*3/s.components*s.byteLength;case _s:return e*t*4/s.components*s.byteLength;case Rp:return e*t*4/s.components*s.byteLength;case ih:case sh:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rh:case ah:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Dp:case Lp:return Math.max(e,16)*Math.max(t,8)/4;case Cp:case Np:return Math.max(e,8)*Math.max(t,8)/2;case Op:case Up:case Pp:case Bp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Ip:case oh:case zp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Fp:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Hp:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Gp:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Vp:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case kp:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Xp:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Wp:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case qp:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Yp:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Zp:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Jp:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Kp:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Qp:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case jp:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case $p:case tm:case em:return Math.ceil(e/4)*Math.ceil(t/4)*16;case nm:case im:return Math.ceil(e/4)*Math.ceil(t/4)*8;case lh:case sm:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function uD(e){switch(e){case ai:case Lv:return{byteLength:1,components:1};case ru:case Ov:case gs:return{byteLength:2,components:1};case Tp:case Ep:return{byteLength:2,components:4};case ms:case bp:case Ki:return{byteLength:4,components:1};case Uv:case Iv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?wt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pA(){let e=null,t=!1,n=null,i=null;function s(r,a){i=e.requestAnimationFrame(s),n(r,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(i=e.requestAnimationFrame(s),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){n=r},setContext:function(r){e=r}}}function hD(e){let t=new WeakMap;function n(l,u){let c=l.array,f=l.usage,h=c.byteLength,d=e.createBuffer();e.bindBuffer(u,d),e.bufferData(u,c,f),l.onUploadCallback();let v;if(c instanceof Float32Array)v=e.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)v=e.HALF_FLOAT;else if(c instanceof Uint16Array)v=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)v=e.SHORT;else if(c instanceof Uint32Array)v=e.UNSIGNED_INT;else if(c instanceof Int32Array)v=e.INT;else if(c instanceof Int8Array)v=e.BYTE;else if(c instanceof Uint8Array)v=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)v=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:v,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,u,c){let f=u.array,h=u.updateRanges;if(e.bindBuffer(c,l),h.length===0)e.bufferSubData(c,0,f);else{h.sort(s);let d=0;for(let v=1;v<h.length;v++){let y=h[d],_=h[v];_.start<=y.start+y.count+1?y.count=Math.max(y.count,_.start+_.count-y.start):(++d,h[d]=_)}h.length=d+1;for(let v=0,y=h.length;v<y;v++){let _=h[v];e.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=t.get(l);u&&(e.deleteBuffer(u.buffer),t.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,n(l,u));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,u),c.version=l.version}}return{get:r,remove:a,update:o}}var fD=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dD=`#ifdef USE_ALPHAHASH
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
#endif`,pD=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mD=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gD=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_D=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vD=`#ifdef USE_AOMAP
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
#endif`,yD=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xD=`#ifdef USE_BATCHING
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
#endif`,SD=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,MD=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bD=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,TD=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ED=`#ifdef USE_IRIDESCENCE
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
#endif`,AD=`#ifdef USE_BUMPMAP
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
#endif`,wD=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,RD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,CD=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,DD=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ND=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,LD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,OD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,UD=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,ID=`#define PI 3.141592653589793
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
} // validated`,PD=`vec3 transformedNormal = objectNormal;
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
#endif`,BD=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zD=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,FD=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,HD=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,GD="gl_FragColor = linearToOutputTexel( gl_FragColor );",VD=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kD=`#ifdef USE_ENVMAP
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
#endif`,XD=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,WD=`#ifdef USE_ENVMAP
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
#endif`,qD=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,YD=`#ifdef USE_ENVMAP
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
#endif`,ZD=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,JD=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,KD=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,QD=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jD=`#ifdef USE_GRADIENTMAP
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
}`,$D=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tN=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,eN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nN=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,iN=`#ifdef USE_ANISOTROPY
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
#endif`,sN=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,aN=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oN=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lN=`PhysicalMaterial material;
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
#endif`,uN=`uniform sampler2D dfgLUT;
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
}`,cN=`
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
#endif`,hN=`#if defined( RE_IndirectDiffuse )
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
#endif`,fN=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dN=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mN=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gN=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_N=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vN=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yN=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xN=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,SN=`#if defined( USE_POINTS_UV )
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
#endif`,MN=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bN=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TN=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,EN=`#if defined( USE_MORPHCOLORS )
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
#endif`,AN=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wN=`#ifdef USE_MORPHTARGETS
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
#endif`,RN=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CN=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,DN=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,NN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LN=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ON=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,UN=`#ifdef USE_NORMALMAP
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
#endif`,IN=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,PN=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,BN=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zN=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,FN=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,HN=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,GN=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,VN=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kN=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,XN=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WN=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qN=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,YN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZN=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JN=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,KN=`float getShadowMask() {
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
}`,QN=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jN=`#ifdef USE_SKINNING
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
#endif`,$N=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tL=`#ifdef USE_SKINNING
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
#endif`,eL=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nL=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iL=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sL=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rL=`#ifdef USE_TRANSMISSION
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
#endif`,aL=`#ifdef USE_TRANSMISSION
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
#endif`,oL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uL=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cL=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hL=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fL=`uniform sampler2D t2D;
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
}`,dL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pL=`uniform float backgroundBlurriness;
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
}`,mL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gL=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_L=`#include <common>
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
}`,vL=`#if DEPTH_PACKING == 3200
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
}`,yL=`#define DISTANCE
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
}`,xL=`#define DISTANCE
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
}`,SL=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ML=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bL=`uniform float scale;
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
}`,TL=`uniform vec3 diffuse;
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
}`,EL=`#include <common>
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
}`,AL=`uniform vec3 diffuse;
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
}`,wL=`#define LAMBERT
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
}`,RL=`#define LAMBERT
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
}`,CL=`#define MATCAP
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
}`,DL=`#define MATCAP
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
}`,NL=`#define NORMAL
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
}`,LL=`#define NORMAL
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
}`,OL=`#define PHONG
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
}`,UL=`#define PHONG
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
}`,IL=`#define STANDARD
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
}`,PL=`#define STANDARD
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
}`,BL=`#define TOON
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
}`,zL=`#define TOON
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
}`,FL=`uniform float size;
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
}`,HL=`uniform vec3 diffuse;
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
}`,GL=`#include <common>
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
}`,VL=`uniform vec3 color;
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
}`,kL=`uniform float rotation;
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
}`,XL=`uniform vec3 diffuse;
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
}`,kt={alphahash_fragment:fD,alphahash_pars_fragment:dD,alphamap_fragment:pD,alphamap_pars_fragment:mD,alphatest_fragment:gD,alphatest_pars_fragment:_D,aomap_fragment:vD,aomap_pars_fragment:yD,batching_pars_vertex:xD,batching_vertex:SD,begin_vertex:MD,beginnormal_vertex:bD,bsdfs:TD,iridescence_fragment:ED,bumpmap_pars_fragment:AD,clipping_planes_fragment:wD,clipping_planes_pars_fragment:RD,clipping_planes_pars_vertex:CD,clipping_planes_vertex:DD,color_fragment:ND,color_pars_fragment:LD,color_pars_vertex:OD,color_vertex:UD,common:ID,defaultnormal_vertex:PD,displacementmap_pars_vertex:BD,displacementmap_vertex:zD,emissivemap_fragment:FD,emissivemap_pars_fragment:HD,colorspace_fragment:GD,colorspace_pars_fragment:VD,envmap_fragment:kD,envmap_common_pars_fragment:XD,envmap_pars_fragment:WD,envmap_pars_vertex:qD,envmap_physical_pars_fragment:iN,envmap_vertex:YD,fog_vertex:ZD,fog_pars_vertex:JD,fog_fragment:KD,fog_pars_fragment:QD,gradientmap_pars_fragment:jD,lightmap_pars_fragment:$D,lights_lambert_fragment:tN,lights_lambert_pars_fragment:eN,lights_pars_begin:nN,lights_toon_fragment:sN,lights_toon_pars_fragment:rN,lights_phong_fragment:aN,lights_phong_pars_fragment:oN,lights_physical_fragment:lN,lights_physical_pars_fragment:uN,lights_fragment_begin:cN,lights_fragment_maps:hN,lights_fragment_end:fN,lightprobes_pars_fragment:dN,logdepthbuf_fragment:pN,logdepthbuf_pars_fragment:mN,logdepthbuf_pars_vertex:gN,logdepthbuf_vertex:_N,map_fragment:vN,map_pars_fragment:yN,map_particle_fragment:xN,map_particle_pars_fragment:SN,metalnessmap_fragment:MN,metalnessmap_pars_fragment:bN,morphinstance_vertex:TN,morphcolor_vertex:EN,morphnormal_vertex:AN,morphtarget_pars_vertex:wN,morphtarget_vertex:RN,normal_fragment_begin:CN,normal_fragment_maps:DN,normal_pars_fragment:NN,normal_pars_vertex:LN,normal_vertex:ON,normalmap_pars_fragment:UN,clearcoat_normal_fragment_begin:IN,clearcoat_normal_fragment_maps:PN,clearcoat_pars_fragment:BN,iridescence_pars_fragment:zN,opaque_fragment:FN,packing:HN,premultiplied_alpha_fragment:GN,project_vertex:VN,dithering_fragment:kN,dithering_pars_fragment:XN,roughnessmap_fragment:WN,roughnessmap_pars_fragment:qN,shadowmap_pars_fragment:YN,shadowmap_pars_vertex:ZN,shadowmap_vertex:JN,shadowmask_pars_fragment:KN,skinbase_vertex:QN,skinning_pars_vertex:jN,skinning_vertex:$N,skinnormal_vertex:tL,specularmap_fragment:eL,specularmap_pars_fragment:nL,tonemapping_fragment:iL,tonemapping_pars_fragment:sL,transmission_fragment:rL,transmission_pars_fragment:aL,uv_pars_fragment:oL,uv_pars_vertex:lL,uv_vertex:uL,worldpos_vertex:cL,background_vert:hL,background_frag:fL,backgroundCube_vert:dL,backgroundCube_frag:pL,cube_vert:mL,cube_frag:gL,depth_vert:_L,depth_frag:vL,distance_vert:yL,distance_frag:xL,equirect_vert:SL,equirect_frag:ML,linedashed_vert:bL,linedashed_frag:TL,meshbasic_vert:EL,meshbasic_frag:AL,meshlambert_vert:wL,meshlambert_frag:RL,meshmatcap_vert:CL,meshmatcap_frag:DL,meshnormal_vert:NL,meshnormal_frag:LL,meshphong_vert:OL,meshphong_frag:UL,meshphysical_vert:IL,meshphysical_frag:PL,meshtoon_vert:BL,meshtoon_frag:zL,points_vert:FL,points_frag:HL,shadow_vert:GL,shadow_frag:VL,sprite_vert:kL,sprite_frag:XL},fh=class extends Ai{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Hc(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ks(5,5,5),r=new Xs({name:"CubemapFromEquirect",uniforms:bo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:yo});r.uniforms.tEquirect.value=n;let a=new on(s,r),o=n.minFilter;return n.minFilter===So&&(n.minFilter=Jn),new nu(1,10,this).update(t,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,n=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(n,i,s);t.setRenderTarget(r)}},um=class{constructor(t,n){this._renderer=t,this._name=n,this._cubeCamera=new nu(1,10,null),this._boxMesh=new on(new ks(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,n){let i;return t.mapping===Cr||t.mapping===Ta?(this._cubemapMaterial===null&&(this._cubemapMaterial=ZE(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=YE(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(n,0,i),n}render(t,n,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=n;let a=t.width>>n;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ZE(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=YE(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cm(e,t,n){return new fh(e,{minFilter:So,generateMipmaps:t,type:gs,colorSpace:Nc,depthBuffer:n})}function lu(e,t,n){return new Xs({name:e,uniforms:t,vertexShader:kt.cube_vert,fragmentShader:n,side:En,blending:yo,depthTest:!1,depthWrite:!1})}function YE(e){return lu(e+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ZE(e){return lu(e+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var WL=256,JE=256,qL=512,jv=class{constructor(t){this._cubeMapGenerator=new um(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,n,i=null){let s=n*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(uh(6/r),16),WL),o=Math.min(2*a,JE),l=2/o,u=2/a,c=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=cm(a,!1,!1),i.texture.minFilter=Jn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=YL());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let n=t.image,s=t.mapping===Cr||t.mapping===Ta?n[0].width||n[0].image.width:n.width/8,r=Math.min(Math.max(uh(s),JE),qL);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cm(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function YL(){return lu("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var mt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new Wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},Qs={basic:{uniforms:Pn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:Pn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:Pn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:Pn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:Pn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:Pn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:Pn([mt.points,mt.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:Pn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:Pn([mt.common,mt.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:Pn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:Pn([mt.sprite,mt.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distance:{uniforms:Pn([mt.common,mt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distance_vert,fragmentShader:kt.distance_frag},shadow:{uniforms:Pn([mt.lights,mt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};Qs.physical={uniforms:Pn([Qs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new Wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new Wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new Wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};var om={r:0,b:0,g:0},ZL=new Ue,mA=new It;mA.set(-1,0,0,0,1,0,0,0,1);function JL(e,t,n,i,s,r){let a=new Kt(0),o=s===!0?0:1,l,u,c=null,f=0,h=null,d=new WeakMap,v=null;function y(b){let T=b.isScene===!0?b.background:null;if(T&&T.isTexture){let g=T.mapping;(g===Cr||g===Ta||g===eh||g===nh)&&b.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=_(b):T=t.get(T)}return T}function _(b){let T=b.background,g=d.get(b);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(b,g));let M=b.backgroundBlurriness;if(g.texture!==T||g.version!==T.pmremVersion||g.blurriness!==M){let R=T.image;if(!(R&&(T.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;v===null&&(v=new jv(e)),g.renderTarget=v.fromTexture(T,M,g.renderTarget),g.texture!==T&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),T.addEventListener("dispose",g.onTextureDispose),g.texture=T),g.version=T.pmremVersion,g.blurriness=M}return g.renderTarget.texture}function p(b){let T=!1,g=y(b);g===null?x(a,o):g&&g.isColor&&(x(g,1),T=!0);let M=e.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(e.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(b,T){let g=y(T);g&&g.isCubeTexture?(u===void 0&&(u=new on(new ks(1,1,1),new Xs({name:"BackgroundCubeMaterial",uniforms:bo(Qs.backgroundCube.uniforms),vertexShader:Qs.backgroundCube.vertexShader,fragmentShader:Qs.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=g,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ZL.makeRotationFromEuler(T.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(mA),u.material.toneMapped=te.getTransfer(g.colorSpace)!==le,(c!==g||f!==g.version||h!==e.toneMapping)&&(u.material.needsUpdate=!0,c=g,f=g.version,h=e.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new on(new Rr(2,2),new Xs({name:"BackgroundMaterial",uniforms:bo(Qs.background.uniforms),vertexShader:Qs.background.vertexShader,fragmentShader:Qs.background.fragmentShader,side:qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=te.getTransfer(g.colorSpace)!==le,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(c!==g||f!==g.version||h!==e.toneMapping)&&(l.material.needsUpdate=!0,c=g,f=g.version,h=e.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function x(b,T){b.getRGB(om,qv(e)),n.buffers.color.setClear(om.r,om.g,om.b,T,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(b,T=1){a.set(b),o=T,x(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,x(a,o)},render:p,addToRenderList:m,dispose:S}}function KL(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(O,I,N,P,H){let X=!1,B=f(O,P,N,I);r!==B&&(r=B,u(r.object)),X=d(O,P,N,H),X&&v(O,P,N,H),H!==null&&t.update(H,e.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,S(O,I,N,P),H!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return e.createVertexArray()}function u(O){return e.bindVertexArray(O)}function c(O){return e.deleteVertexArray(O)}function f(O,I,N,P){let H=P.wireframe===!0,X=i[I.id];X===void 0&&(X={},i[I.id]=X);let B=O.isInstancedMesh===!0?O.id:0,K=X[B];K===void 0&&(K={},X[B]=K);let W=K[N.id];W===void 0&&(W={},K[N.id]=W);let $=W[H];return $===void 0&&($=h(l()),W[H]=$),$}function h(O){let I=[],N=[],P=[];for(let H=0;H<n;H++)I[H]=0,N[H]=0,P[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:P,object:O,attributes:{},index:null}}function d(O,I,N,P){let H=r.attributes,X=I.attributes,B=0,K=N.getAttributes();for(let W in K)if(K[W].location>=0){let ft=H[W],vt=X[W];if(vt===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(vt=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(vt=O.instanceColor)),ft===void 0||ft.attribute!==vt||vt&&ft.data!==vt.data)return!0;B++}return r.attributesNum!==B||r.index!==P}function v(O,I,N,P){let H={},X=I.attributes,B=0,K=N.getAttributes();for(let W in K)if(K[W].location>=0){let ft=X[W];ft===void 0&&(W==="instanceMatrix"&&O.instanceMatrix&&(ft=O.instanceMatrix),W==="instanceColor"&&O.instanceColor&&(ft=O.instanceColor));let vt={};vt.attribute=ft,ft&&ft.data&&(vt.data=ft.data),H[W]=vt,B++}r.attributes=H,r.attributesNum=B,r.index=P}function y(){let O=r.newAttributes;for(let I=0,N=O.length;I<N;I++)O[I]=0}function _(O){p(O,0)}function p(O,I){let N=r.newAttributes,P=r.enabledAttributes,H=r.attributeDivisors;N[O]=1,P[O]===0&&(e.enableVertexAttribArray(O),P[O]=1),H[O]!==I&&(e.vertexAttribDivisor(O,I),H[O]=I)}function m(){let O=r.newAttributes,I=r.enabledAttributes;for(let N=0,P=I.length;N<P;N++)I[N]!==O[N]&&(e.disableVertexAttribArray(N),I[N]=0)}function x(O,I,N,P,H,X,B){B===!0?e.vertexAttribIPointer(O,I,N,H,X):e.vertexAttribPointer(O,I,N,P,H,X)}function S(O,I,N,P){y();let H=P.attributes,X=N.getAttributes(),B=I.defaultAttributeValues;for(let K in X){let W=X[K];if(W.location>=0){let $=H[K];if($===void 0&&(K==="instanceMatrix"&&O.instanceMatrix&&($=O.instanceMatrix),K==="instanceColor"&&O.instanceColor&&($=O.instanceColor)),$!==void 0){let ft=$.normalized,vt=$.itemSize,Gt=t.get($);if(Gt===void 0)continue;let q=Gt.buffer,at=Gt.type,xt=Gt.bytesPerElement,At=at===e.INT||at===e.UNSIGNED_INT||$.gpuType===bp;if($.isInterleavedBufferAttribute){let gt=$.data,zt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Je=$.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Rt=0;Rt<W.locationSize;Rt++)p(W.location+Rt,gt.meshPerAttribute);O.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Rt=0;Rt<W.locationSize;Rt++)_(W.location+Rt);e.bindBuffer(e.ARRAY_BUFFER,q);for(let Rt=0;Rt<W.locationSize;Rt++)x(W.location+Rt,vt/W.locationSize,at,ft,zt*xt,(Je+vt/W.locationSize*Rt)*xt,At)}else{if($.isInstancedBufferAttribute){for(let gt=0;gt<W.locationSize;gt++)p(W.location+gt,$.meshPerAttribute);O.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let gt=0;gt<W.locationSize;gt++)_(W.location+gt);e.bindBuffer(e.ARRAY_BUFFER,q);for(let gt=0;gt<W.locationSize;gt++)x(W.location+gt,vt/W.locationSize,at,ft,vt*xt,vt/W.locationSize*gt*xt,At)}}else if(B!==void 0){let ft=B[K];if(ft!==void 0)switch(ft.length){case 2:e.vertexAttrib2fv(W.location,ft);break;case 3:e.vertexAttrib3fv(W.location,ft);break;case 4:e.vertexAttrib4fv(W.location,ft);break;default:e.vertexAttrib1fv(W.location,ft)}}}}m()}function b(){R();for(let O in i){let I=i[O];for(let N in I){let P=I[N];for(let H in P){let X=P[H];for(let B in X)c(X[B].object),delete X[B];delete P[H]}}delete i[O]}}function T(O){if(i[O.id]===void 0)return;let I=i[O.id];for(let N in I){let P=I[N];for(let H in P){let X=P[H];for(let B in X)c(X[B].object),delete X[B];delete P[H]}}delete i[O.id]}function g(O){for(let I in i){let N=i[I];for(let P in N){let H=N[P];if(H[O.id]===void 0)continue;let X=H[O.id];for(let B in X)c(X[B].object),delete X[B];delete H[O.id]}}}function M(O){for(let I in i){let N=i[I],P=O.isInstancedMesh===!0?O.id:0,H=N[P];if(H!==void 0){for(let X in H){let B=H[X];for(let K in B)c(B[K].object),delete B[K];delete H[X]}delete N[P],Object.keys(N).length===0&&delete i[I]}}}function R(){w(),a=!0,r!==s&&(r=s,u(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:_,disableUnusedAttributes:m}}function QL(e,t,n){let i;function s(l){i=l}function r(l,u){e.drawArrays(i,l,u),n.update(u,i,1)}function a(l,u,c){c!==0&&(e.drawArraysInstanced(i,l,u,c),n.update(u,i,c))}function o(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let h=0;for(let d=0;d<c;d++)h+=u[d];n.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function jL(e,t,n,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=e.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(g){return!(g!==_s&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(g){let M=g===gs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ai&&g!==Ki&&!M&&i.convert(g)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp",c=l(u);c!==u&&(wt("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let f=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=n.logarithmicDepthBuffer===!0&&f===!1;n.reversedDepthBuffer===!0&&f===!1&&wt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&f===!0&&wt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),v=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=e.getParameter(e.MAX_TEXTURE_SIZE),_=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),m=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),x=e.getParameter(e.MAX_VARYING_VECTORS),S=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),b=e.getParameter(e.MAX_SAMPLES),T=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:m,maxVaryings:x,maxFragmentUniforms:S,maxSamples:b,samples:T}}function $L(e){let t=this,n=null,i=0,s=!1,r=!1,a=new ps,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||i!==0||s;return s=h,i=f.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){n=c(f,h,0)},this.setState=function(f,h,d){let v=f.clippingPlanes,y=f.clipIntersection,_=f.clipShadows,p=e.get(f);if(!s||v===null||v.length===0||r&&!_)r?c(null):u();else{let m=r?0:i,x=m*4,S=p.clippingState||null;l.value=S,S=c(v,h,x,d);for(let b=0;b!==x;++b)S[b]=n[b];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=m}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(f,h,d,v){let y=f!==null?f.length:0,_=null;if(y!==0){if(_=l.value,v!==!0||_===null){let p=d+y*4,m=h.matrixWorldInverse;o.getNormalMatrix(m),(_===null||_.length<p)&&(_=new Float32Array(p));for(let x=0,S=d;x!==y;++x,S+=4)a.copy(f[x]).applyMatrix4(m,o),a.normal.toArray(_,S),_[S+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,_}}var KE=256,tO=3,eO=20,gA=256,_A=16,nO=3,iO=new V,sO=new Kt,hm=class e{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new um(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,n=0,i=.1,s=100,r={}){let{size:a=256,position:o=iO}=r,l=this._renderer;this._setSize(a);let u=this._allocateTarget(),c=this._getSourceTarget(!0);n>0&&(c.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,v=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(sO));let _=new nu(i,s,c);return _.position.copy(o),_.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=v,t.background=y,n>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,n){return n>0?1-Math.sqrt(1-t/n):0}_setSize(t){this._cubeSize=Math.max(KE,uh(t))}_fromTexture(t,n){t.mapping===Cr||t.mapping===Ta?this._setSize(t.image.length===0?KE:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=n||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,n=cm(t,!1,!1),i=Math.log2(t)-tO;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:t>>s,height:t>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(t=!1){let n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=cm(n,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=rO(),this._integrationMaterial=aO());let n=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/_A);for(let a=0;a<=i;a++){let o=e.lodToRoughness(a,i);if(a>i-nO)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(n)+.5*Math.log2(6/(gA*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,n){this._blurMaterial===null&&(this._blurMaterial=oO());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function rO(){return lu("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gA}u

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
	`)}function aO(){return lu("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_A}},`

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
	`)}function oO(){return lu("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eO}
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
	`)}function lO(e){let t=new WeakMap,n=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===eh||d===nh)if(t.has(h)){let v=t.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let y=new fh(v.height);return y.fromEquirectangularTexture(e,h),t.set(h,y),h.addEventListener("dispose",u),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,v=d===eh||d===nh,y=d===Cr||d===Ta;if(v||y){let _=n.get(h),p=_!==void 0?_.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==p)return i===null&&(i=new hm(e)),_=v?i.fromEquirectangular(h,_):i.fromCubemap(h,_),_.texture.pmremVersion=h.pmremVersion,n.set(h,_),_.texture;if(_!==void 0)return _.texture;{let m=h.image;return v&&m&&m.height>0||y&&m&&l(m)?(i===null&&(i=new hm(e)),_=v?i.fromEquirectangular(h):i.fromCubemap(h),_.texture.pmremVersion=h.pmremVersion,n.set(h,_),h.addEventListener("dispose",c),_.texture):null}}}return h}function o(h,d){return d===eh?h.mapping=Cr:d===nh&&(h.mapping=Ta),h}function l(h){let d=0,v=6;for(let y=0;y<v;y++)h[y]!==void 0&&d++;return d===v}function u(h){let d=h.target;d.removeEventListener("dispose",u);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function c(h){let d=h.target;d.removeEventListener("dispose",c);let v=n.get(d);v!==void 0&&(n.delete(d),v.dispose())}function f(){t=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function uO(e){let t={};function n(i){if(t[i]!==void 0)return t[i];let s=e.getExtension(i);return t[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){let s=n(i);return s===null&&Bs("WebGLRenderer: "+i+" extension not supported."),s}}}function cO(e,t,n,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let _ in v.attributes)t.remove(v.attributes[_]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let y=r.get(v);y&&(t.remove(y),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function u(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++),y}function c(v){let y=v.attributes;for(let _ in y)t.update(y[_],e.ARRAY_BUFFER)}function f(v){let y=v.index,_=v.attributes.position,p=0;if(_===void 0)return;let m=y!==null?y.count:_.count-1,x=_.count>=65535?Fc:zc,S=new x(Math.ceil(m/3)*6,1),b=S.array;if(y!==null){let g=y.array;p=y.version;for(let M=0,R=0;M<m;M+=3){let w=g[M+0],O=g[M+1],I=g[M+2];b[R++]=w,b[R++]=O,b[R++]=O,b[R++]=I,b[R++]=I,b[R++]=w}}else{p=_.version;for(let g=0,M=0;g<m;g+=3){let R=g+0,w=g+1,O=g+2;b[M++]=R,b[M++]=w,b[M++]=w,b[M++]=O,b[M++]=O,b[M++]=R}}S.version=p;let T=r.get(v);T&&t.remove(T),r.set(v,S)}function h(v){let y=r.get(v);if(y){let _=v.index;_!==null&&y.version<_.version&&f(v)}else f(v);return r.get(v)}function d(){for(let v in s){let y=s[v].deref();y!==void 0&&l(y)}}return{get:u,update:c,getWireframeAttribute:h,dispose:d}}function hO(e,t,n){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){e.drawElements(i,h,r,f*a),n.update(h,i,1)}function u(f,h,d){d!==0&&(e.drawElementsInstanced(i,h,r,f*a,d),n.update(h,i,d))}function c(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,f,0,d);let y=0;for(let _=0;_<d;_++)y+=h[_];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function fO(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case e.TRIANGLES:n.triangles+=o*(r/3);break;case e.LINES:n.lines+=o*(r/2);break;case e.LINE_STRIP:n.lines+=o*(r-1);break;case e.LINE_LOOP:n.lines+=o*r;break;case e.POINTS:n.points+=o*r;break;default:Nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:s,update:i}}function dO(e,t,n){let i=new WeakMap,s=new Ee;function r(a,o,l){let u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=c!==void 0?c.length:0,h=i.get(o);if(h===void 0||h.count!==f){let R=function(){g.dispose(),i.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],x=0;d===!0&&(x=1),v===!0&&(x=2),y===!0&&(x=3);let S=o.attributes.position.count*x,b=1;S>t.maxTextureSize&&(b=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let T=new Float32Array(S*b*4*f),g=new Uc(T,S,b,f);g.type=Ki,g.needsUpdate=!0;let M=x*4;for(let w=0;w<f;w++){let O=_[w],I=p[w],N=m[w],P=S*b*4*w;for(let H=0;H<O.count;H++){let X=H*M;d===!0&&(s.fromBufferAttribute(O,H),T[P+X+0]=s.x,T[P+X+1]=s.y,T[P+X+2]=s.z,T[P+X+3]=0),v===!0&&(s.fromBufferAttribute(I,H),T[P+X+4]=s.x,T[P+X+5]=s.y,T[P+X+6]=s.z,T[P+X+7]=0),y===!0&&(s.fromBufferAttribute(N,H),T[P+X+8]=s.x,T[P+X+9]=s.y,T[P+X+10]=s.z,T[P+X+11]=N.itemSize===4?s.w:1)}}h={count:f,texture:g,size:new Wt(S,b)},i.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",a.morphTexture,n);else{let d=0;for(let y=0;y<u.length;y++)d+=u[y];let v=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(e,"morphTargetBaseInfluence",v),l.getUniforms().setValue(e,"morphTargetInfluences",u)}l.getUniforms().setValue(e,"morphTargetsTexture",h.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",h.size)}return{update:r}}function pO(e,t,n,i,s){let r=new WeakMap;function a(u){let c=s.render.frame,f=u.geometry,h=t.get(u,f);if(r.get(h)!==c&&(t.update(h),r.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==c&&(n.update(u.instanceMatrix,e.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,e.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){let d=u.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return h}function o(){r=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:a,dispose:o}}var mO={[bv]:"LINEAR_TONE_MAPPING",[Tv]:"REINHARD_TONE_MAPPING",[Ev]:"CINEON_TONE_MAPPING",[Av]:"ACES_FILMIC_TONE_MAPPING",[Rv]:"AGX_TONE_MAPPING",[Cv]:"NEUTRAL_TONE_MAPPING",[wv]:"CUSTOM_TONE_MAPPING"};function gO(e,t,n,i,s,r){let a=new Ai(t,n,{type:e,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,c=new Er;c.setAttribute("position",new Zn([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Zn([0,2,0,0,2,0],2));let f=new op({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new on(c,f),d=new Kc(-1,1,1,-1,0,1),v=null,y=null,_=!1,p,m=null,x=[],S=!1,b=performance.now();this.setSize=function(T,g){a.setSize(T,g),o!==null&&o.setSize(T,g),l!==null&&l.setSize(T,g);for(let M=0;M<x.length;M++){let R=x[M];R.setSize&&R.setSize(T,g)}},this.setEffects=function(T){x=T,S=x.length>0&&x[0].isRenderPass===!0;let g=a.width,M=a.height;x.length>0&&o===null&&(o=new Ai(g,M,{type:gs,depthBuffer:!1,stencilBuffer:!1}),l=new Ai(g,M,{type:gs,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&x.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&u===null&&(u=new wr(g,M),r===!0&&(u.format=Js,u.type=Mo)),a.dispose(),a.depthTexture=R?u:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<x.length;w++){let O=x[w];O.setSize&&O.setSize(g,M),R&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(u)}},this.begin=function(T,g){if(_||T.toneMapping===Zs&&x.length===0)return!1;if(m=g,g!==null){let M=g.width,R=g.height;(a.width!==M||a.height!==R)&&this.setSize(M,R)}return S===!1&&T.setRenderTarget(a),p=T.toneMapping,T.toneMapping=Zs,!0},this.hasRenderPass=function(){return S},this.end=function(T){T.toneMapping=p,_=!0;let g=performance.now(),M=(g-b)/1e3;b=g;let R=a,w=o;for(let O=0;O<x.length;O++){let I=x[O];I.enabled!==!1&&(I.render(T,w,R,M),I.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(v!==T.outputColorSpace||y!==T.toneMapping){v=T.outputColorSpace,y=T.toneMapping,f.defines={},te.getTransfer(v)===le&&(f.defines.SRGB_TRANSFER="");let O=mO[y];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,T.setRenderTarget(m),T.render(h,d),m=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),f.dispose()}}var vA=new Kn,yA=new wr(1,1),xA=new Vc(1),SA=new Uc,MA=new ip,bA=new Hc,QE=[],jE=[],$E=new Float32Array(16),tA=new Float32Array(9),eA=new Float32Array(4);function uu(e,t,n){let i=e[0];if(i<=0||i>0)return e;let s=t*n,r=QE[s];if(r===void 0&&(r=new Float32Array(s),QE[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=n,e[a].toArray(r,o)}return r}function ln(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function un(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function dm(e,t){let n=jE[t];n===void 0&&(n=new Int32Array(t),jE[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function _O(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function vO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ln(n,t))return;e.uniform2fv(this.addr,t),un(n,t)}}function yO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(ln(n,t))return;e.uniform3fv(this.addr,t),un(n,t)}}function xO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ln(n,t))return;e.uniform4fv(this.addr,t),un(n,t)}}function SO(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ln(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),un(n,t)}else{if(ln(n,i))return;eA.set(i),e.uniformMatrix2fv(this.addr,!1,eA),un(n,i)}}function MO(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ln(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),un(n,t)}else{if(ln(n,i))return;tA.set(i),e.uniformMatrix3fv(this.addr,!1,tA),un(n,i)}}function bO(e,t){let n=this.cache,i=t.elements;if(i===void 0){if(ln(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),un(n,t)}else{if(ln(n,i))return;$E.set(i),e.uniformMatrix4fv(this.addr,!1,$E),un(n,i)}}function TO(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function EO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ln(n,t))return;e.uniform2iv(this.addr,t),un(n,t)}}function AO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ln(n,t))return;e.uniform3iv(this.addr,t),un(n,t)}}function wO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ln(n,t))return;e.uniform4iv(this.addr,t),un(n,t)}}function RO(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function CO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(ln(n,t))return;e.uniform2uiv(this.addr,t),un(n,t)}}function DO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(ln(n,t))return;e.uniform3uiv(this.addr,t),un(n,t)}}function NO(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(ln(n,t))return;e.uniform4uiv(this.addr,t),un(n,t)}}function pm(e){return e.version===0&&(e.compareFunction=Gv,e.needsUpdate=!0),e}function LO(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_2D_SHADOW?r=pm(yA):r=vA,n.setTexture2D(t||r,s)}function OO(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(t||MA,s)}function UO(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s);let r;this.type===e.SAMPLER_CUBE_SHADOW?r=pm(xA):r=bA,n.setTextureCube(t||r,s)}function IO(e,t,n){let i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(e.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(t||SA,s)}function PO(e){switch(e){case 5126:return _O;case 35664:return vO;case 35665:return yO;case 35666:return xO;case 35674:return SO;case 35675:return MO;case 35676:return bO;case 5124:case 35670:return TO;case 35667:case 35671:return EO;case 35668:case 35672:return AO;case 35669:case 35673:return wO;case 5125:return RO;case 36294:return CO;case 36295:return DO;case 36296:return NO;case 35678:case 36198:case 36298:case 36306:case 35682:return LO;case 35679:case 36299:case 36307:return OO;case 35680:case 36300:case 36308:case 36293:return UO;case 36289:case 36303:case 36311:case 36292:return IO}}function BO(e,t){e.uniform1fv(this.addr,t)}function zO(e,t){let n=uu(t,this.size,2);e.uniform2fv(this.addr,n)}function FO(e,t){let n=uu(t,this.size,3);e.uniform3fv(this.addr,n)}function HO(e,t){let n=uu(t,this.size,4);e.uniform4fv(this.addr,n)}function GO(e,t){let n=uu(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function VO(e,t){let n=uu(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function kO(e,t){let n=uu(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function XO(e,t){e.uniform1iv(this.addr,t)}function WO(e,t){e.uniform2iv(this.addr,t)}function qO(e,t){e.uniform3iv(this.addr,t)}function YO(e,t){e.uniform4iv(this.addr,t)}function ZO(e,t){e.uniform1uiv(this.addr,t)}function JO(e,t){e.uniform2uiv(this.addr,t)}function KO(e,t){e.uniform3uiv(this.addr,t)}function QO(e,t){e.uniform4uiv(this.addr,t)}function jO(e,t,n){let i=this.cache,s=t.length,r=dm(n,s);ln(i,r)||(e.uniform1iv(this.addr,r),un(i,r));let a;this.type===e.SAMPLER_2D_SHADOW?a=pm(yA):a=vA;for(let o=0;o!==s;++o)n.setTexture2D(t[o]||a,r[o])}function $O(e,t,n){let i=this.cache,s=t.length,r=dm(n,s);ln(i,r)||(e.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)n.setTexture3D(t[a]||MA,r[a])}function tU(e,t,n){let i=this.cache,s=t.length,r=dm(n,s);ln(i,r)||(e.uniform1iv(this.addr,r),un(i,r));let a;this.type===e.SAMPLER_CUBE_SHADOW?a=pm(xA):a=bA;for(let o=0;o!==s;++o)n.setTextureCube(t[o]||a,r[o])}function eU(e,t,n){let i=this.cache,s=t.length,r=dm(n,s);ln(i,r)||(e.uniform1iv(this.addr,r),un(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(t[a]||SA,r[a])}function nU(e){switch(e){case 5126:return BO;case 35664:return zO;case 35665:return FO;case 35666:return HO;case 35674:return GO;case 35675:return VO;case 35676:return kO;case 5124:case 35670:return XO;case 35667:case 35671:return WO;case 35668:case 35672:return qO;case 35669:case 35673:return YO;case 5125:return ZO;case 36294:return JO;case 36295:return KO;case 36296:return QO;case 35678:case 36198:case 36298:case 36306:case 35682:return jO;case 35679:case 36299:case 36307:return $O;case 35680:case 36300:case 36308:case 36293:return tU;case 36289:case 36303:case 36311:case 36292:return eU}}var $v=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=PO(n.type)}},ty=class{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=nU(n.type)}},ey=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,n[o.id],i)}}},Kv=/(\w+)(\])?(\[|\.)?/g;function nA(e,t){e.seq.push(t),e.map[t.id]=t}function iU(e,t,n){let i=e.name,s=i.length;for(Kv.lastIndex=0;;){let r=Kv.exec(i),a=Kv.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){nA(n,u===void 0?new $v(o,e,t):new ty(o,e,t));break}else{let f=n.map[o];f===void 0&&(f=new ey(o),nA(n,f)),n=f}}}var ou=class{constructor(t,n){this.seq=[],this.map={};let i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(n,a),l=t.getUniformLocation(n,o.name);iU(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,n,i,s){let r=this.map[n];r!==void 0&&r.setValue(t,i,s)}setOptional(t,n,i){let s=n[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,n,i,s){for(let r=0,a=n.length;r!==a;++r){let o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,n){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in n&&i.push(a)}return i}};function iA(e,t,n){let i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}var sU=37297,rU=0;function aU(e,t){let n=e.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,n.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}var sA=new It;function oU(e){te._getMatrix(sA,te.workingColorSpace,e);let t=`mat3( ${sA.elements.map(n=>n.toFixed(4))} )`;switch(te.getTransfer(e)){case Lc:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return wt("WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function rA(e,t,n){let i=e.getShaderParameter(t,e.COMPILE_STATUS),r=(e.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+aU(e.getShaderSource(t),o)}else return r}function lU(e,t){let n=oU(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var uU={[bv]:"Linear",[Tv]:"Reinhard",[Ev]:"Cineon",[Av]:"ACESFilmic",[Rv]:"AgX",[Cv]:"Neutral",[wv]:"Custom"};function cU(e,t){let n=uU[t];return n===void 0?(wt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+e+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}var lm=new V;function hU(){te.getLuminanceCoefficients(lm);let e=lm.x.toFixed(4),t=lm.y.toFixed(4),n=lm.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fU(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hh).join(`
`)}function dU(e){let t=[];for(let n in e){let i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function pU(e,t){let n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=e.getActiveAttrib(t,s),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function hh(e){return e!==""}function aA(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function oA(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mU=/^[ \t]*#include +<([\w\d./]+)>/gm;function ny(e){return e.replace(mU,gU)}function gU(e,t){let n=kt[t];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ny(n)}var _U=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lA(e){return e.replace(_U,vU)}function vU(e,t,n,i){let s="";for(let r=parseInt(t);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function uA(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var yU={[th]:"SHADOWMAP_TYPE_PCF",[iu]:"SHADOWMAP_TYPE_VSM"};function xU(e){return yU[e.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var SU={[Ta]:"ENVMAP_MODE_REFRACTION"};function MU(e){return e.envMap===!1?"ENVMAP_MODE_REFLECTION":SU[e.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bU={[Mv]:"ENVMAP_BLENDING_MULTIPLY",[EE]:"ENVMAP_BLENDING_MIX",[AE]:"ENVMAP_BLENDING_ADD"};function TU(e){return e.envMap===!1?"ENVMAP_BLENDING_NONE":bU[e.combine]||"ENVMAP_BLENDING_NONE"}function EU(e,t,n,i){let s=e.getContext(),r=n.defines,a=n.vertexShader,o=n.fragmentShader,l=xU(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=MU(n),f=TU(n),h=fU(n),d=dU(r),v=s.createProgram(),y,_,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(hh).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d].filter(hh).join(`
`),_.length>0&&(_+=`
`)):(y=[uA(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hh).join(`
`),_=[uA(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,d,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+f:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Zs?"#define TONE_MAPPING":"",n.toneMapping!==Zs?kt.tonemapping_pars_fragment:"",n.toneMapping!==Zs?cU("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,lU("linearToOutputTexel",n.outputColorSpace),hU(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(hh).join(`
`)),a=ny(a),a=aA(a,n),a=oA(a,n),o=ny(o),o=aA(o,n),o=oA(o,n),a=lA(a),o=lA(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",n.glslVersion===Vv?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Vv?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let m=p+y+a,x=p+_+o,S=iA(s,s.VERTEX_SHADER,m),b=iA(s,s.FRAGMENT_SHADER,x);s.attachShader(v,S),s.attachShader(v,b),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(w){if(e.debug.checkShaderErrors){let O=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(S)||"",N=s.getShaderInfoLog(b)||"",P=O.trim(),H=I.trim(),X=N.trim(),B=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(s,v,S,b);else{let W=rA(s,S,"vertex"),$=rA(s,b,"fragment");Nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+P+`
`+W+`
`+$)}else P!==""?wt("WebGLProgram: Program Info Log:",P):(H===""||X==="")&&(K=!1);K&&(w.diagnostics={runnable:B,programLog:P,vertexShader:{log:H,prefix:y},fragmentShader:{log:X,prefix:_}})}s.deleteShader(S),s.deleteShader(b),g=new ou(s,v),M=pU(s,v)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(v,sU)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=rU++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=b,this}var AU=0,iy=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,n,i){let s=this._getShaderCacheForMaterial(t);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let n=this.materialCache.get(t);for(let i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let n=this.materialCache,i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){let n=this.shaderCache,i=n.get(t);return i===void 0&&(i=new sy(t),n.set(t,i)),i}},sy=class{constructor(t){this.id=AU++,this.code=t,this.usedTimes=0}};function wU(e){return e===Ea||e===oh||e===lh}function RU(e,t,n,i,s,r){let a=new Ic,o=new iy,l=new Set,u=[],c=new Map,f=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function v(g,M,R,w,O,I){let N=w.fog,P=O.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?w.environment:null,X=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,B=t.get(g.envMap||H,X),K=h[g.type],W=i.precision;g.precision!==null&&(W=i.getMaxPrecision(g.precision),W!==g.precision&&wt("WebGLProgram.getParameters:",g.precision,"not supported, using",W,"instead."));let $=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,ft=$!==void 0?$.length:0,vt=0;P.morphAttributes.position!==void 0&&(vt=1),P.morphAttributes.normal!==void 0&&(vt=2),P.morphAttributes.color!==void 0&&(vt=3);let Gt,q,at,xt;if(K){let pt=Qs[K];Gt=pt.vertexShader,q=pt.fragmentShader}else{Gt=g.vertexShader,q=g.fragmentShader;let pt=o.getVertexShaderStage(g),Vt=o.getFragmentShaderStage(g);o.update(g,pt,Vt),at=pt.id,xt=Vt.id}let At=e.getRenderTarget(),gt=e.state.buffers.depth.getReversed(),zt=O.isInstancedMesh===!0,Je=O.isBatchedMesh===!0,Rt=!!g.map,ue=!!g.matcap,Re=!!B,Qt=Re&&B.isPMREMTexture===!0,gn=!!g.aoMap,Ge=!!g.lightMap,Ui=!!g.bumpMap&&g.wireframe===!1,Ce=!!g.normalMap,es=!!g.displacementMap,_n=!!g.emissiveMap,fi=!!g.metalnessMap,Ii=!!g.roughnessMap,Pi=g.anisotropy>0,U=g.clearcoat>0,Bi=g.diffuseRoughness>0,De=g.dispersion>0,Ne=g.retroreflectivity>0,ot=g.iridescence>0,en=g.sheen>0,Ct=g.transmission>0,Pt=Pi&&!!g.anisotropyMap,C=U&&!!g.clearcoatMap,E=U&&!!g.clearcoatNormalMap,z=U&&!!g.clearcoatRoughnessMap,tt=Bi&&!!g.diffuseRoughnessMap,Q=ot&&!!g.iridescenceMap,st=ot&&!!g.iridescenceThicknessMap,lt=en&&!!g.sheenColorMap,Z=en&&!!g.sheenRoughnessMap,J=!!g.specularMap,rt=!!g.specularColorMap,yt=!!g.specularIntensityMap,D=Ct&&!!g.transmissionMap,Y=Ct&&!!g.thicknessMap,et=!!g.gradientMap,it=!!g.alphaMap,ht=g.alphaTest>0,dt=!!g.alphaHash,Dt=!!g.extensions,nt=Zs;g.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(nt=e.toneMapping);let Ht=Qt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Tt={shaderID:K,shaderType:g.type,shaderName:g.name,vertexShader:Gt,fragmentShader:q,defines:g.defines,customVertexShaderID:at,customFragmentShaderID:xt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:W,batching:Je,batchingColor:Je&&O._colorsTexture!==null,instancing:zt,instancingColor:zt&&O.instanceColor!==null,instancingMorph:zt&&O.morphTexture!==null,outputColorSpace:At===null?e.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Rt,matcap:ue,envMap:Re,envMapMode:Re&&B.mapping,envMapPMREM:Qt,envMapMaxLod:Qt?Ht.length-1:null,envMapSize:Qt?Ht[0].width:null,aoMap:gn,lightMap:Ge,bumpMap:Ui,normalMap:Ce,displacementMap:es,emissiveMap:_n,normalMapObjectSpace:Ce&&g.normalMapType===CE,normalMapTangentSpace:Ce&&g.normalMapType===rm,packedNormalMap:Ce&&g.normalMapType===rm&&wU(g.normalMap.format),metalnessMap:fi,roughnessMap:Ii,anisotropy:Pi,anisotropyMap:Pt,clearcoat:U,clearcoatMap:C,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:Bi,diffuseRoughnessMap:tt,dispersion:De,retroreflection:Ne,iridescence:ot,iridescenceMap:Q,iridescenceThicknessMap:st,sheen:en,sheenColorMap:lt,sheenRoughnessMap:Z,specularMap:J,specularColorMap:rt,specularIntensityMap:yt,transmission:Ct,transmissionMap:D,thicknessMap:Y,gradientMap:et,opaque:g.transparent===!1&&g.blending===su&&g.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:dt,combine:g.combine,mapUv:Rt&&d(g.map.channel),aoMapUv:gn&&d(g.aoMap.channel),lightMapUv:Ge&&d(g.lightMap.channel),bumpMapUv:Ui&&d(g.bumpMap.channel),normalMapUv:Ce&&d(g.normalMap.channel),displacementMapUv:es&&d(g.displacementMap.channel),emissiveMapUv:_n&&d(g.emissiveMap.channel),metalnessMapUv:fi&&d(g.metalnessMap.channel),roughnessMapUv:Ii&&d(g.roughnessMap.channel),anisotropyMapUv:Pt&&d(g.anisotropyMap.channel),clearcoatMapUv:C&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:st&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:Z&&d(g.sheenRoughnessMap.channel),specularMapUv:J&&d(g.specularMap.channel),specularColorMapUv:rt&&d(g.specularColorMap.channel),specularIntensityMapUv:yt&&d(g.specularIntensityMap.channel),transmissionMapUv:D&&d(g.transmissionMap.channel),thicknessMapUv:Y&&d(g.thicknessMap.channel),alphaMapUv:it&&d(g.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Ce||Pi),vertexNormals:!!P.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!P.attributes.uv&&(Rt||it),fog:!!N,useFog:g.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||P.attributes.normal===void 0&&Ce===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:gt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:ft,morphTextureStride:vt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(pt=>pt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:e.shadowMap.enabled&&R.length>0,shadowMapType:e.shadowMap.type,toneMapping:nt,decodeVideoTexture:Rt&&g.map.isVideoTexture===!0&&te.getTransfer(g.map.colorSpace)===le,decodeVideoTextureEmissive:_n&&g.emissiveMap.isVideoTexture===!0&&te.getTransfer(g.emissiveMap.colorSpace)===le,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ys,flipSided:g.side===En,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Dt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&g.extensions.multiDraw===!0||Je)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function y(g){let M=[];if(g.shaderID?M.push(g.shaderID):(M.push(g.customVertexShaderID),M.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)M.push(R),M.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(_(M,g),p(M,g)),M.push(g.customProgramCacheKey),M.join()}function _(g,M){g.push(M.precision),g.push(M.outputColorSpace),g.push(M.envMapMode),g.push(M.envMapPMREM),g.push(M.envMapMaxLod),g.push(M.envMapSize),g.push(M.mapUv),g.push(M.alphaMapUv),g.push(M.lightMapUv),g.push(M.aoMapUv),g.push(M.bumpMapUv),g.push(M.normalMapUv),g.push(M.displacementMapUv),g.push(M.emissiveMapUv),g.push(M.metalnessMapUv),g.push(M.roughnessMapUv),g.push(M.anisotropyMapUv),g.push(M.clearcoatMapUv),g.push(M.clearcoatNormalMapUv),g.push(M.clearcoatRoughnessMapUv),g.push(M.diffuseRoughnessMapUv),g.push(M.iridescenceMapUv),g.push(M.iridescenceThicknessMapUv),g.push(M.sheenColorMapUv),g.push(M.sheenRoughnessMapUv),g.push(M.specularMapUv),g.push(M.specularColorMapUv),g.push(M.specularIntensityMapUv),g.push(M.transmissionMapUv),g.push(M.thicknessMapUv),g.push(M.combine),g.push(M.fogExp2),g.push(M.sizeAttenuation),g.push(M.morphTargetsCount),g.push(M.numSunLights),g.push(M.numDirLights),g.push(M.numPointLights),g.push(M.numSpotLights),g.push(M.numSpotLightMaps),g.push(M.numHemiLights),g.push(M.numRectAreaLights),g.push(M.numSunLightShadows),g.push(M.numDirLightShadows),g.push(M.numPointLightShadows),g.push(M.numSpotLightShadows),g.push(M.numSpotLightShadowsWithMaps),g.push(M.numLightProbeGrids),g.push(M.shadowMapType),g.push(M.toneMapping),g.push(M.numClippingPlanes),g.push(M.numClipIntersection),g.push(M.depthPacking)}function p(g,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function m(g){let M=h[g.type],R;if(M){let w=Qs[M];R=XE.clone(w.uniforms)}else R=g.uniforms;return R}function x(g,M){let R=c.get(M);return R!==void 0?++R.usedTimes:(R=new EU(e,M,g,s),u.push(R),c.set(M,R)),R}function S(g){if(--g.usedTimes===0){let M=u.indexOf(g);u[M]=u[u.length-1],u.pop(),c.delete(g.cacheKey),g.destroy()}}function b(g){o.remove(g)}function T(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:m,acquireProgram:x,releaseProgram:S,releaseShaderCache:b,programs:u,dispose:T}}function CU(){let e=new WeakMap;function t(a){return e.has(a)}function n(a){let o=e.get(a);return o===void 0&&(o={},e.set(a,o)),o}function i(a){e.delete(a)}function s(a,o,l){e.get(a)[o]=l}function r(){e=new WeakMap}return{has:t,get:n,remove:i,update:s,dispose:r}}function DU(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.materialVariant!==t.materialVariant?e.materialVariant-t.materialVariant:e.z!==t.z?e.z-t.z:e.id-t.id}function cA(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function hA(){let e=[],t=0,n=[],i=[],s=[];function r(){t=0,n.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,v,y,_,p){let m=e[t];return m===void 0?(m={id:h.id,object:h,geometry:d,material:v,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:_,group:p},e[t]=m):(m.id=h.id,m.object=h,m.geometry=d,m.material=v,m.materialVariant=a(h),m.groupOrder=y,m.renderOrder=h.renderOrder,m.z=_,m.group=p),t++,m}function l(h,d,v,y,_,p,m){m.reversedDepth===!0&&(_=-_);let x=o(h,d,v,y,_,p);v.transmission>0?i.push(x):v.transparent===!0?s.push(x):n.push(x)}function u(h,d,v,y,_,p){let m=o(h,d,v,y,_,p);v.transmission>0?i.unshift(m):v.transparent===!0?s.unshift(m):n.unshift(m)}function c(h,d){n.length>1&&n.sort(h||DU),i.length>1&&i.sort(d||cA),s.length>1&&s.sort(d||cA)}function f(){for(let h=t,d=e.length;h<d;h++){let v=e[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:u,finish:f,sort:c}}function NU(){let e=new WeakMap;function t(i,s){let r=e.get(i),a;return r===void 0?(a=new hA,e.set(i,[a])):s>=r.length?(a=new hA,r.push(a)):a=r[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function LU(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={direction:new V,color:new Kt};break;case"SpotLight":n={position:new V,direction:new V,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new V,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":n={direction:new V,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":n={color:new Kt,position:new V,halfWidth:new V,halfHeight:new V};break}return e[t.id]=n,n}}}function OU(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}var UU=0;function IU(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function PU(e){let t=new LU,n=OU(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Ue,a=new Ue;function o(u){let c=0,f=0,h=0,d=0,v=0,y=0,_=0,p=0,m=0,x=0,S=0,b=0,T=0,g=0,M=0,R=0;u.sort(IU);for(let O=0,I=u.length;O<I;O++){let N=u[O],P=N.color,H=N.intensity,X=N.distance,B=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Ea?B=N.shadow.map.texture:B=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)c+=P.r*H,f+=P.g*H,h+=P.b*H;else if(N.isSunLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,$=n.get(N);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),i.sunShadow[v]=$,i.sunShadowMap[v]=B;let ft=W.getViewportCount();for(let vt=0;vt<ft;vt++)i.sunShadowMatrix[y+vt]=W.getMatrix(vt),i.sunShadowCascade[y+vt]=W._cascadeData[vt];y+=ft,v++}i.sun[d]=K,d++}else if(N.isDirectionalLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,$=n.get(N);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.directionalShadow[_]=$,i.directionalShadowMap[_]=B,i.directionalShadowMatrix[_]=N.shadow.matrix,b++}i.directional[_]=K,_++}else if(N.isSpotLight){let K=t.get(N);K.position.setFromMatrixPosition(N.matrixWorld),K.color.copy(P).multiplyScalar(H),K.distance=X,K.coneCos=Math.cos(N.angle),K.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),K.decay=N.decay,i.spot[m]=K;let W=N.shadow;if(N.map&&(i.spotLightMap[M]=N.map,M++,W.updateMatrices(N),N.castShadow&&R++),i.spotLightMatrix[m]=W.matrix,N.castShadow){let $=n.get(N);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,i.spotShadow[m]=$,i.spotShadowMap[m]=B,g++}m++}else if(N.isRectAreaLight){let K=t.get(N);K.color.copy(P).multiplyScalar(H),K.halfWidth.set(N.width*.5,0,0),K.halfHeight.set(0,N.height*.5,0),i.rectArea[x]=K,x++}else if(N.isPointLight){let K=t.get(N);if(K.color.copy(N.color).multiplyScalar(N.intensity),K.distance=N.distance,K.decay=N.decay,N.castShadow){let W=N.shadow,$=n.get(N);$.shadowIntensity=W.intensity,$.shadowBias=W.bias,$.shadowNormalBias=W.normalBias,$.shadowRadius=W.radius,$.shadowMapSize=W.mapSize,$.shadowCameraNear=W.camera.near,$.shadowCameraFar=W.camera.far,i.pointShadow[p]=$,i.pointShadowMap[p]=B,i.pointShadowMatrix[p]=N.shadow.matrix,T++}i.point[p]=K,p++}else if(N.isHemisphereLight){let K=t.get(N);K.skyColor.copy(N.color).multiplyScalar(H),K.groundColor.copy(N.groundColor).multiplyScalar(H),i.hemi[S]=K,S++}}x>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=mt.LTC_FLOAT_1,i.rectAreaLTC2=mt.LTC_FLOAT_2):(i.rectAreaLTC1=mt.LTC_HALF_1,i.rectAreaLTC2=mt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=f,i.ambient[2]=h;let w=i.hash;(w.sunLength!==d||w.directionalLength!==_||w.pointLength!==p||w.spotLength!==m||w.rectAreaLength!==x||w.hemiLength!==S||w.numSunShadows!==v||w.numDirectionalShadows!==b||w.numPointShadows!==T||w.numSpotShadows!==g||w.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=_,i.spot.length=m,i.rectArea.length=x,i.point.length=p,i.hemi.length=S,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,w.sunLength=d,w.directionalLength=_,w.pointLength=p,w.spotLength=m,w.rectAreaLength=x,w.hemiLength=S,w.numSunShadows=v,w.numDirectionalShadows=b,w.numPointShadows=T,w.numSpotShadows=g,w.numSpotMaps=M,i.version=UU++)}function l(u,c){let f=0,h=0,d=0,v=0,y=0,_=0,p=c.matrixWorldInverse;for(let m=0,x=u.length;m<x;m++){let S=u[m];if(S.isSunLight){let b=i.sun[f];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),f++}else if(S.isDirectionalLight){let b=i.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(S.isSpotLight){let b=i.spot[v];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),v++}else if(S.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(S.isPointLight){let b=i.point[d];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),d++}else if(S.isHemisphereLight){let b=i.hemi[_];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),_++}}}return{setup:o,setupView:l,state:i}}function fA(e){let t=new PU(e),n=[],i=[],s=[];function r(f){c.camera=f,n.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):n.push(f)}function o(f){i.push(f)}function l(){t.setup(n),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function u(f){t.setupView(n,f)}let c={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function BU(e){let t=new WeakMap;function n(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fA(e),t.set(s,[o])):r>=a.length?(o=new fA(e),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:n,dispose:i}}var zU=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FU=`uniform sampler2D shadow_pass;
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
}`,HU=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],GU=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],dA=new Ue,ch=new V,Qv=new V;function VU(e,t,n){let i=new xa,s=new Wt,r=new Wt,a=new Ee,o=new lp,l=new up,u={},c=n.maxTextureSize,f={[qs]:En,[En]:qs,[Ys]:Ys},h=new Xs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Wt},radius:{value:4}},vertexShader:zU,fragmentShader:FU}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let v=new Er;v.setAttribute("position",new Fs(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new on(v,h),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let p=this.type;this.render=function(T,g,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===Sp&&(wt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=th);let R=e.getRenderTarget(),w=e.getActiveCubeFace(),O=e.getActiveMipmapLevel(),I=e.state;I.setBlending(yo),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let N=p!==this.type;N&&g.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(H=>H.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,H=T.length;P<H;P++){let X=T[P],B=X.shadow;if(B===void 0){wt("WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let K=B.getFrameExtents();s.multiply(K),r.copy(B.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/K.x),s.x=r.x*K.x,B.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/K.y),s.y=r.y*K.y,B.mapSize.y=r.y));let W=e.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||N===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===iu){if(X.isPointLight){wt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Ai(s.x,s.y,{format:Ea,type:gs,minFilter:Jn,magFilter:Jn,generateMipmaps:!1}),B.map.texture.name=X.name+".shadowMap",B.map.depthTexture=new wr(s.x,s.y,Ki),B.map.depthTexture.name=X.name+".shadowMapDepth",B.map.depthTexture.format=Hs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Be,B.map.depthTexture.magFilter=Be}else X.isPointLight?(B.map=new fh(s.x),B.map.depthTexture=new Vc(s.x,ms)):(B.map=new Ai(s.x,s.y),B.map.depthTexture=new wr(s.x,s.y,ms)),B.map.depthTexture.name=X.name+".shadowMap",B.map.depthTexture.format=Hs,this.type===th?(B.map.depthTexture.compareFunction=W?Hv:Fv,B.map.depthTexture.minFilter=Jn,B.map.depthTexture.magFilter=Jn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Be,B.map.depthTexture.magFilter=Be);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let $=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();X.isPointLight!==!0&&B.updateMatrices(X,M);let ft=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let vt=0;vt<$;vt++){let Gt=B.getCamera(vt);if(X.isPointLight){let q=B.camera,at=B.matrix,xt=X.distance||q.far;xt!==q.far&&(q.far=xt,q.updateProjectionMatrix()),ch.setFromMatrixPosition(X.matrixWorld),q.position.copy(ch),Qv.copy(q.position),Qv.add(HU[vt]),q.up.copy(GU[vt]),q.lookAt(Qv),q.updateMatrixWorld(),at.makeTranslation(-ch.x,-ch.y,-ch.z),dA.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),B._frustum.setFromProjectionMatrix(dA,q.coordinateSystem,q.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)e.setRenderTarget(B.map,vt),e.clear();else{vt===0&&(e.setRenderTarget(B.map),e.clear());let q=B.getViewport(vt);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(a)}i=B.getFrustum(vt),S(g,M,Gt,X,ft,this.type)}B.isPointLightShadow!==!0&&this.type===iu&&m(B,M),B.needsUpdate=!1}p=this.type,_.needsUpdate=!1,e.setRenderTarget(R,w,O)};function m(T,g){let M=t.update(y);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ai(s.x,s.y,{format:Ea,type:gs}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,e.setRenderTarget(T.mapPass),e.clear(),e.renderBufferDirect(g,null,M,h,y,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,e.setRenderTarget(T.map),e.clear(),e.renderBufferDirect(g,null,M,d,y,null)}function x(T,g,M,R){let w=null,O=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)w=O;else if(w=M.isPointLight===!0?l:o,e.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let I=w.uuid,N=g.uuid,P=u[I];P===void 0&&(P={},u[I]=P);let H=P[N];H===void 0&&(H=w.clone(),P[N]=H,g.addEventListener("dispose",b)),w=H}if(w.visible=g.visible,w.wireframe=g.wireframe,R===iu?w.side=g.shadowSide!==null?g.shadowSide:g.side:w.side=g.shadowSide!==null?g.shadowSide:f[g.side],w.alphaMap=g.alphaMap,w.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,w.map=g.map,w.clipShadows=g.clipShadows,w.clippingPlanes=g.clippingPlanes,w.clipIntersection=g.clipIntersection,w.displacementMap=g.displacementMap,w.displacementScale=g.displacementScale,w.displacementBias=g.displacementBias,w.wireframeLinewidth=g.wireframeLinewidth,w.linewidth=g.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let I=e.properties.get(w);I.light=M}return w}function S(T,g,M,R,w,O){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===iu)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let P=t.update(T),H=T.material;if(Array.isArray(H)){let X=P.groups;for(let B=0,K=X.length;B<K;B++){let W=X[B],$=H[W.materialIndex];if($&&$.visible){let ft=x(T,$,R,O);T.onBeforeShadow(e,T,g,M,P,ft,W),e.renderBufferDirect(M,null,P,ft,T,W),T.onAfterShadow(e,T,g,M,P,ft,W)}}}else if(H.visible){let X=x(T,H,R,O);T.onBeforeShadow(e,T,g,M,P,X,null),e.renderBufferDirect(M,null,P,X,T,null),T.onAfterShadow(e,T,g,M,P,X,null)}}let N=T.children;for(let P=0,H=N.length;P<H;P++)S(N[P],g,M,R,w,O)}function b(T){T.target.removeEventListener("dispose",b);for(let M in u){let R=u[M],w=T.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function kU(e,t){function n(){let D=!1,Y=new Ee,et=null,it=new Ee(0,0,0,0);return{setMask:function(ht){et!==ht&&!D&&(e.colorMask(ht,ht,ht,ht),et=ht)},setLocked:function(ht){D=ht},setClear:function(ht,dt,Dt,nt,Ht){Ht===!0&&(ht*=nt,dt*=nt,Dt*=nt),Y.set(ht,dt,Dt,nt),it.equals(Y)===!1&&(e.clearColor(ht,dt,Dt,nt),it.copy(Y))},reset:function(){D=!1,et=null,it.set(-1,0,0,0)}}}function i(){let D=!1,Y=!1,et=null,it=null,ht=null;return{setReversed:function(dt){if(Y!==dt){let Dt=t.get("EXT_clip_control");dt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),Y=dt;let nt=ht;ht=null,this.setClear(nt)}},getReversed:function(){return Y},setTest:function(dt){dt?gt(e.DEPTH_TEST):zt(e.DEPTH_TEST)},setMask:function(dt){et!==dt&&!D&&(e.depthMask(dt),et=dt)},setFunc:function(dt){if(Y&&(dt=HE[dt]),it!==dt){switch(dt){case qd:e.depthFunc(e.NEVER);break;case Yd:e.depthFunc(e.ALWAYS);break;case Zd:e.depthFunc(e.LESS);break;case ql:e.depthFunc(e.LEQUAL);break;case Jd:e.depthFunc(e.EQUAL);break;case Kd:e.depthFunc(e.GEQUAL);break;case Qd:e.depthFunc(e.GREATER);break;case jd:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}it=dt}},setLocked:function(dt){D=dt},setClear:function(dt){ht!==dt&&(ht=dt,Y&&(dt=1-dt),e.clearDepth(dt))},reset:function(){D=!1,et=null,it=null,ht=null,Y=!1}}}function s(){let D=!1,Y=null,et=null,it=null,ht=null,dt=null,Dt=null,nt=null,Ht=null;return{setTest:function(Tt){D||(Tt?gt(e.STENCIL_TEST):zt(e.STENCIL_TEST))},setMask:function(Tt){Y!==Tt&&!D&&(e.stencilMask(Tt),Y=Tt)},setFunc:function(Tt,pt,Vt){(et!==Tt||it!==pt||ht!==Vt)&&(e.stencilFunc(Tt,pt,Vt),et=Tt,it=pt,ht=Vt)},setOp:function(Tt,pt,Vt){(dt!==Tt||Dt!==pt||nt!==Vt)&&(e.stencilOp(Tt,pt,Vt),dt=Tt,Dt=pt,nt=Vt)},setLocked:function(Tt){D=Tt},setClear:function(Tt){Ht!==Tt&&(e.clearStencil(Tt),Ht=Tt)},reset:function(){D=!1,Y=null,et=null,it=null,ht=null,dt=null,Dt=null,nt=null,Ht=null}}}let r=new n,a=new i,o=new s,l={},u=new WeakMap,c={},f={},h={},d=new WeakMap,v=[],y=null,_=!1,p=null,m=null,x=null,S=null,b=null,T=null,g=null,M=new Kt(0,0,0),R=0,w=!1,O=null,I=null,N=null,P=null,H=null,X=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,K=0,W=e.getParameter(e.VERSION);W.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=K>=1):W.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=K>=2);let $=null,ft={},vt=e.getParameter(e.SCISSOR_BOX),Gt=e.getParameter(e.VIEWPORT),q=new Ee().fromArray(vt),at=new Ee().fromArray(Gt);function xt(D,Y,et,it){let ht=new Uint8Array(4),dt=e.createTexture();e.bindTexture(D,dt),e.texParameteri(D,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(D,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let Dt=0;Dt<et;Dt++)D===e.TEXTURE_3D||D===e.TEXTURE_2D_ARRAY?e.texImage3D(Y,0,e.RGBA,1,1,it,0,e.RGBA,e.UNSIGNED_BYTE,ht):e.texImage2D(Y+Dt,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ht);return dt}let At={};At[e.TEXTURE_2D]=xt(e.TEXTURE_2D,e.TEXTURE_2D,1),At[e.TEXTURE_CUBE_MAP]=xt(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[e.TEXTURE_2D_ARRAY]=xt(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),At[e.TEXTURE_3D]=xt(e.TEXTURE_3D,e.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),gt(e.DEPTH_TEST),a.setFunc(ql),Ce(!1),es(gv),gt(e.CULL_FACE),Ge(yo);function gt(D){c[D]!==!0&&(e.enable(D),c[D]=!0)}function zt(D){c[D]!==!1&&(e.disable(D),c[D]=!1)}function Je(D,Y){return D===e.FRAMEBUFFER?h[e.DRAW_FRAMEBUFFER]===Y&&h[e.READ_FRAMEBUFFER]===Y?!1:(e.bindFramebuffer(e.FRAMEBUFFER,Y),h[e.DRAW_FRAMEBUFFER]=Y,h[e.READ_FRAMEBUFFER]=Y,!0):h[D]===Y?!1:(e.bindFramebuffer(D,Y),h[D]=Y,!0)}function Rt(D){return D===e.FRAMEBUFFER&&(D=e.DRAW_FRAMEBUFFER),h[D]||null}function ue(D,Y){let et=v,it=!1;if(D){et=d.get(Y),et===void 0&&(et=[],d.set(Y,et));let ht=D.textures;if(et.length!==ht.length||et[0]!==e.COLOR_ATTACHMENT0){for(let dt=0,Dt=ht.length;dt<Dt;dt++)et[dt]=e.COLOR_ATTACHMENT0+dt;et.length=ht.length,it=!0}}else et[0]!==e.BACK&&(et[0]=e.BACK,it=!0);it&&e.drawBuffers(et)}function Re(D){return y!==D?(e.useProgram(D),y=D,!0):!1}let Qt={[xo]:e.FUNC_ADD,[lE]:e.FUNC_SUBTRACT,[uE]:e.FUNC_REVERSE_SUBTRACT};Qt[cE]=e.MIN,Qt[hE]=e.MAX;let gn={[fE]:e.ZERO,[dE]:e.ONE,[pE]:e.SRC_COLOR,[xv]:e.SRC_ALPHA,[xE]:e.SRC_ALPHA_SATURATE,[vE]:e.DST_COLOR,[gE]:e.DST_ALPHA,[mE]:e.ONE_MINUS_SRC_COLOR,[Sv]:e.ONE_MINUS_SRC_ALPHA,[yE]:e.ONE_MINUS_DST_COLOR,[_E]:e.ONE_MINUS_DST_ALPHA,[SE]:e.CONSTANT_COLOR,[ME]:e.ONE_MINUS_CONSTANT_COLOR,[bE]:e.CONSTANT_ALPHA,[TE]:e.ONE_MINUS_CONSTANT_ALPHA};function Ge(D,Y,et,it,ht,dt,Dt,nt,Ht,Tt){if(D===yo){_===!0&&(zt(e.BLEND),_=!1);return}if(_===!1&&(gt(e.BLEND),_=!0),D!==oE){if(D!==p||Tt!==w){if((m!==xo||b!==xo)&&(e.blendEquation(e.FUNC_ADD),m=xo,b=xo),Tt)switch(D){case su:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _v:e.blendFunc(e.ONE,e.ONE);break;case vv:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case yv:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Nt("WebGLState: Invalid blending: ",D);break}else switch(D){case su:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case _v:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case vv:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yv:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",D);break}x=null,S=null,T=null,g=null,M.set(0,0,0),R=0,p=D,w=Tt}return}ht=ht||Y,dt=dt||et,Dt=Dt||it,(Y!==m||ht!==b)&&(e.blendEquationSeparate(Qt[Y],Qt[ht]),m=Y,b=ht),(et!==x||it!==S||dt!==T||Dt!==g)&&(e.blendFuncSeparate(gn[et],gn[it],gn[dt],gn[Dt]),x=et,S=it,T=dt,g=Dt),(nt.equals(M)===!1||Ht!==R)&&(e.blendColor(nt.r,nt.g,nt.b,Ht),M.copy(nt),R=Ht),p=D,w=!1}function Ui(D,Y){D.side===Ys?zt(e.CULL_FACE):gt(e.CULL_FACE);let et=D.side===En;Y&&(et=!et),Ce(et),D.blending===su&&D.transparent===!1?Ge(yo):Ge(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let it=D.stencilWrite;o.setTest(it),it&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),fi(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?gt(e.SAMPLE_ALPHA_TO_COVERAGE):zt(e.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(D){O!==D&&(D?e.frontFace(e.CW):e.frontFace(e.CCW),O=D)}function es(D){D!==rE?(gt(e.CULL_FACE),D!==I&&(D===gv?e.cullFace(e.BACK):D===aE?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):zt(e.CULL_FACE),I=D}function _n(D){D!==N&&(B&&e.lineWidth(D),N=D)}function fi(D,Y,et){D?(gt(e.POLYGON_OFFSET_FILL),(P!==Y||H!==et)&&(P=Y,H=et,a.getReversed()&&(Y=-Y,et=-et),e.polygonOffset(Y,et))):zt(e.POLYGON_OFFSET_FILL)}function Ii(D){D?gt(e.SCISSOR_TEST):zt(e.SCISSOR_TEST)}function Pi(D){D===void 0&&(D=e.TEXTURE0+X-1),$!==D&&(e.activeTexture(D),$=D)}function U(D,Y,et){et===void 0&&($===null?et=e.TEXTURE0+X-1:et=$);let it=ft[et];it===void 0&&(it={type:void 0,texture:void 0},ft[et]=it),(it.type!==D||it.texture!==Y)&&($!==et&&(e.activeTexture(et),$=et),e.bindTexture(D,Y||At[D]),it.type=D,it.texture=Y)}function Bi(){let D=ft[$];D!==void 0&&D.type!==void 0&&(e.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Ne(){try{e.compressedTexImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function ot(){try{e.texSubImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function en(){try{e.texSubImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Ct(){try{e.compressedTexSubImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Pt(){try{e.compressedTexSubImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function C(){try{e.texStorage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function E(){try{e.texStorage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function z(){try{e.texImage2D(...arguments)}catch(D){Nt("WebGLState:",D)}}function tt(){try{e.texImage3D(...arguments)}catch(D){Nt("WebGLState:",D)}}function Q(D){return f[D]!==void 0?f[D]:e.getParameter(D)}function st(D,Y){f[D]!==Y&&(e.pixelStorei(D,Y),f[D]=Y)}function lt(D){q.equals(D)===!1&&(e.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function Z(D){at.equals(D)===!1&&(e.viewport(D.x,D.y,D.z,D.w),at.copy(D))}function J(D,Y){let et=u.get(Y);et===void 0&&(et=new WeakMap,u.set(Y,et));let it=et.get(D);it===void 0&&(it=e.getUniformBlockIndex(Y,D.name),e.uniformBlockBinding(Y,it,it),et.set(D,it))}function rt(D,Y,et){let ht=u.get(Y).get(D);l[ht]!==et&&(e.bindBufferBase(e.UNIFORM_BUFFER,ht,et),l[ht]=et)}function yt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),a.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),c={},f={},$=null,ft={},h={},l={},d=new WeakMap,v=[],y=null,_=!1,p=null,m=null,x=null,S=null,b=null,T=null,g=null,M=new Kt(0,0,0),R=0,w=!1,O=null,I=null,N=null,P=null,H=null,q.set(0,0,e.canvas.width,e.canvas.height),at.set(0,0,e.canvas.width,e.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:gt,disable:zt,bindFramebuffer:Je,getBoundFramebuffer:Rt,drawBuffers:ue,useProgram:Re,setBlending:Ge,setMaterial:Ui,setFlipSided:Ce,setCullFace:es,setLineWidth:_n,setPolygonOffset:fi,setScissorTest:Ii,activeTexture:Pi,bindTexture:U,unbindTexture:Bi,compressedTexImage2D:De,compressedTexImage3D:Ne,texImage2D:z,texImage3D:tt,pixelStorei:st,getParameter:Q,updateUBOMapping:J,uniformBlockBinding:rt,texStorage2D:C,texStorage3D:E,texSubImage2D:ot,texSubImage3D:en,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Pt,scissor:lt,viewport:Z,reset:yt}}function XU(e,t,n,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Wt,c=new WeakMap,f=new Set,h,d=new WeakMap,v=new Set,y=new FinalizationRegistry(C=>v.delete(C)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(C,E){return _?new OffscreenCanvas(C,E):Oc("canvas")}function m(C,E,z){let tt=1,Q=Pt(C);if((Q.width>z||Q.height>z)&&(tt=z/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let st=Math.floor(tt*Q.width),lt=Math.floor(tt*Q.height);h===void 0&&(h=p(st,lt));let Z=E?p(st,lt):h;return Z.width=st,Z.height=lt,Z.getContext("2d").drawImage(C,0,0,st,lt),wt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+st+"x"+lt+")."),Z}else return"data"in C&&wt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),C;return C}function x(C){return C.type===Ki&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function S(C){e.generateMipmap(C)}function b(C){return C.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?e.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(C,E,z,tt,Q,st=!1){if(C!==null){if(e[C]!==void 0)return e[C];wt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||wt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=E;if(E===e.RED&&(z===e.FLOAT&&(Z=e.R32F),z===e.HALF_FLOAT&&(Z=e.R16F),z===e.UNSIGNED_BYTE&&(Z=e.R8),z===e.UNSIGNED_SHORT&&lt&&(Z=lt.R16_EXT),z===e.SHORT&&lt&&(Z=lt.R16_SNORM_EXT)),E===e.RED_INTEGER&&(z===e.UNSIGNED_BYTE&&(Z=e.R8UI),z===e.UNSIGNED_SHORT&&(Z=e.R16UI),z===e.UNSIGNED_INT&&(Z=e.R32UI),z===e.BYTE&&(Z=e.R8I),z===e.SHORT&&(Z=e.R16I),z===e.INT&&(Z=e.R32I)),E===e.RG&&(z===e.FLOAT&&(Z=e.RG32F),z===e.HALF_FLOAT&&(Z=e.RG16F),z===e.UNSIGNED_BYTE&&(Z=e.RG8),z===e.UNSIGNED_SHORT&&lt&&(Z=lt.RG16_EXT),z===e.SHORT&&lt&&(Z=lt.RG16_SNORM_EXT)),E===e.RG_INTEGER&&(z===e.UNSIGNED_BYTE&&(Z=e.RG8UI),z===e.UNSIGNED_SHORT&&(Z=e.RG16UI),z===e.UNSIGNED_INT&&(Z=e.RG32UI),z===e.BYTE&&(Z=e.RG8I),z===e.SHORT&&(Z=e.RG16I),z===e.INT&&(Z=e.RG32I)),E===e.RGB_INTEGER&&(z===e.UNSIGNED_BYTE&&(Z=e.RGB8UI),z===e.UNSIGNED_SHORT&&(Z=e.RGB16UI),z===e.UNSIGNED_INT&&(Z=e.RGB32UI),z===e.BYTE&&(Z=e.RGB8I),z===e.SHORT&&(Z=e.RGB16I),z===e.INT&&(Z=e.RGB32I)),E===e.RGBA_INTEGER&&(z===e.UNSIGNED_BYTE&&(Z=e.RGBA8UI),z===e.UNSIGNED_SHORT&&(Z=e.RGBA16UI),z===e.UNSIGNED_INT&&(Z=e.RGBA32UI),z===e.BYTE&&(Z=e.RGBA8I),z===e.SHORT&&(Z=e.RGBA16I),z===e.INT&&(Z=e.RGBA32I)),E===e.RGB&&(z===e.UNSIGNED_SHORT&&lt&&(Z=lt.RGB16_EXT),z===e.SHORT&&lt&&(Z=lt.RGB16_SNORM_EXT),z===e.UNSIGNED_INT_5_9_9_9_REV&&(Z=e.RGB9_E5),z===e.UNSIGNED_INT_10F_11F_11F_REV&&(Z=e.R11F_G11F_B10F)),E===e.RGBA){let J=st?Lc:te.getTransfer(Q);z===e.FLOAT&&(Z=e.RGBA32F),z===e.HALF_FLOAT&&(Z=e.RGBA16F),z===e.UNSIGNED_BYTE&&(Z=J===le?e.SRGB8_ALPHA8:e.RGBA8),z===e.UNSIGNED_SHORT&&lt&&(Z=lt.RGBA16_EXT),z===e.SHORT&&lt&&(Z=lt.RGBA16_SNORM_EXT),z===e.UNSIGNED_SHORT_4_4_4_4&&(Z=e.RGBA4),z===e.UNSIGNED_SHORT_5_5_5_1&&(Z=e.RGB5_A1)}return(Z===e.R16F||Z===e.R32F||Z===e.RG16F||Z===e.RG32F||Z===e.RGBA16F||Z===e.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function g(C,E){let z;return C?E===null||E===ms||E===Mo?z=e.DEPTH24_STENCIL8:E===Ki?z=e.DEPTH32F_STENCIL8:E===ru&&(z=e.DEPTH24_STENCIL8,wt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ms||E===Mo?z=e.DEPTH_COMPONENT24:E===Ki?z=e.DEPTH_COMPONENT32F:E===ru&&(z=e.DEPTH_COMPONENT16),z}function M(C,E){return x(C)===!0||C.isFramebufferTexture&&C.minFilter!==Be&&C.minFilter!==Jn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function R(C){let E=new WeakRef(C);i.get(C).__ref=E,v.add(E),y.register(C,E,E)}function w(C){let E=i.get(C).__ref;E!==void 0&&(v.delete(E),y.unregister(E))}function O(C){N(C.target)}function I(C){P(C.target)}function N(C){C.removeEventListener("dispose",O),w(C),X(C),C.isVideoTexture&&c.delete(C),C.isHTMLTexture&&f.delete(C)}function P(C){C.removeEventListener("dispose",I),w(C),K(C)}function H(){for(let C of v){let E=C.deref();E!==void 0&&(E.isRenderTarget===!0?P(E):N(E))}v.clear(),f.clear()}function X(C){let E=i.get(C);if(E.__webglInit===void 0)return;let z=C.source,tt=d.get(z);if(tt){let Q=tt[E.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&B(C),Object.keys(tt).length===0&&d.delete(z)}i.remove(C)}function B(C){let E=i.get(C);e.deleteTexture(E.__webglTexture);let z=C.source,tt=d.get(z);delete tt[E.__cacheKey],a.memory.textures--}function K(C){let E=i.get(C);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=C.depthTexture;if(z&&z.renderTarget===C&&N(z),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(E.__webglFramebuffer[Q]))for(let st=0;st<E.__webglFramebuffer[Q].length;st++)e.deleteFramebuffer(E.__webglFramebuffer[Q][st]);else e.deleteFramebuffer(E.__webglFramebuffer[Q]);E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer[Q])}else{if(Array.isArray(E.__webglFramebuffer))for(let Q=0;Q<E.__webglFramebuffer.length;Q++)e.deleteFramebuffer(E.__webglFramebuffer[Q]);else e.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&e.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&e.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Q=0;Q<E.__webglColorRenderbuffer.length;Q++)E.__webglColorRenderbuffer[Q]&&e.deleteRenderbuffer(E.__webglColorRenderbuffer[Q]);E.__webglDepthRenderbuffer&&e.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let tt=C.textures;for(let Q=0,st=tt.length;Q<st;Q++){let lt=i.get(tt[Q]);lt.__webglTexture&&(e.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(tt[Q])}i.remove(C)}let W=0;function $(){W=0}function ft(){return W}function vt(C){W=C}function Gt(){let C=W;return C>=s.maxTextures&&wt("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,C}function q(C){let E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.mipmapsAutoUpdate),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function at(C,E){let z=i.get(C);if(C.isVideoTexture&&en(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&z.__version!==C.version){let tt=C.image;if(tt===null)wt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)wt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ge(z,C,E);return}}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,z.__webglTexture,e.TEXTURE0+E)}function xt(C,E){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Ge(z,C,E);return}else C.isExternalTexture&&(z.__webglTexture=C.sourceTexture?C.sourceTexture:null);n.bindTexture(e.TEXTURE_2D_ARRAY,z.__webglTexture,e.TEXTURE0+E)}function At(C,E){let z=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&z.__version!==C.version){Ge(z,C,E);return}n.bindTexture(e.TEXTURE_3D,z.__webglTexture,e.TEXTURE0+E)}function gt(C,E){let z=i.get(C);if(C.version>0&&z.__version!==C.version){Ui(z,C,E);return}n.bindTexture(e.TEXTURE_CUBE_MAP,z.__webglTexture,e.TEXTURE0+E)}let zt={[Yl]:e.REPEAT,[Ps]:e.CLAMP_TO_EDGE,[$d]:e.MIRRORED_REPEAT},Je={[Be]:e.NEAREST,[Mp]:e.NEAREST_MIPMAP_NEAREST,[Nv]:e.NEAREST_MIPMAP_LINEAR,[Jn]:e.LINEAR,[wE]:e.LINEAR_MIPMAP_NEAREST,[So]:e.LINEAR_MIPMAP_LINEAR},Rt={[NE]:e.NEVER,[Gv]:e.ALWAYS,[LE]:e.LESS,[Fv]:e.LEQUAL,[OE]:e.EQUAL,[Hv]:e.GEQUAL,[UE]:e.GREATER,[IE]:e.NOTEQUAL};function ue(C,E){let z=E.magFilter,tt=E.minFilter;if(E.type===Ki&&E.format!==Hs&&E.format!==Js&&t.has("OES_texture_float_linear")===!1&&((z!==Be||tt!==Be&&tt!==Mp)&&Bs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=Be,tt=tt!==Be&&tt!==Jn&&E.mipmaps.length>0?Mp:Be),e.texParameteri(C,e.TEXTURE_WRAP_S,zt[E.wrapS]),e.texParameteri(C,e.TEXTURE_WRAP_T,zt[E.wrapT]),(C===e.TEXTURE_3D||C===e.TEXTURE_2D_ARRAY)&&e.texParameteri(C,e.TEXTURE_WRAP_R,zt[E.wrapR]),e.texParameteri(C,e.TEXTURE_MAG_FILTER,Je[z]),e.texParameteri(C,e.TEXTURE_MIN_FILTER,Je[tt]),E.compareFunction&&(e.texParameteri(C,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(C,e.TEXTURE_COMPARE_FUNC,Rt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Be||E.minFilter!==Nv&&E.minFilter!==So||E.type===Ki&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");e.texParameterf(C,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Re(C,E){let z=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",O),R(E));let tt=E.source,Q=d.get(tt);Q===void 0&&(Q={},d.set(tt,Q));let st=q(E);if(st!==C.__cacheKey){Q[st]===void 0&&(Q[st]={texture:e.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[st].usedTimes++;let lt=Q[C.__cacheKey];lt!==void 0&&(Q[C.__cacheKey].usedTimes--,lt.usedTimes===0&&B(E)),C.__cacheKey=st,C.__webglTexture=Q[st].texture}return z}function Qt(C,E,z){return Math.floor(Math.floor(C/z)/E)}function gn(C,E,z,tt){let st=C.updateRanges;if(st.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,E.width,E.height,z,tt,E.data);else{st.sort((yt,D)=>yt.start-D.start);let lt=0;for(let yt=1;yt<st.length;yt++){let D=st[lt],Y=st[yt],et=D.start+D.count,it=Qt(Y.start,E.width,4),ht=Qt(D.start,E.width,4);Y.start<=et+1&&it===ht&&Qt(Y.start+Y.count-1,E.width,4)===it?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++lt,st[lt]=Y)}st.length=lt+1;let Z=n.getParameter(e.UNPACK_ROW_LENGTH),J=n.getParameter(e.UNPACK_SKIP_PIXELS),rt=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,E.width);for(let yt=0,D=st.length;yt<D;yt++){let Y=st[yt],et=Math.floor(Y.start/4),it=Math.ceil(Y.count/4),ht=et%E.width,dt=Math.floor(et/E.width),Dt=it,nt=1;n.pixelStorei(e.UNPACK_SKIP_PIXELS,ht),n.pixelStorei(e.UNPACK_SKIP_ROWS,dt),n.texSubImage2D(e.TEXTURE_2D,0,ht,dt,Dt,nt,z,tt,E.data)}C.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,Z),n.pixelStorei(e.UNPACK_SKIP_PIXELS,J),n.pixelStorei(e.UNPACK_SKIP_ROWS,rt)}}function Ge(C,E,z){let tt=e.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(tt=e.TEXTURE_2D_ARRAY),E.isData3DTexture&&(tt=e.TEXTURE_3D);let Q=Re(C,E),st=E.source;n.bindTexture(tt,C.__webglTexture,e.TEXTURE0+z);let lt=i.get(st);if(st.version!==lt.__version||Q===!0){if(n.activeTexture(e.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let nt=te.getPrimaries(te.workingColorSpace),Ht=E.colorSpace===Dr?null:te.getPrimaries(E.colorSpace),Tt=E.colorSpace===Dr||nt===Ht?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment);let J=m(E.image,!1,s.maxTextureSize);J=Ct(E,J);let rt=r.convert(E.format,E.colorSpace),yt=r.convert(E.type),D=T(E.internalFormat,rt,yt,E.normalized,E.colorSpace,E.isVideoTexture);ue(tt,E);let Y,et=E.mipmaps,it=E.isVideoTexture!==!0,ht=lt.__version===void 0||Q===!0,dt=st.dataReady,Dt=M(E,J);if(E.isDepthTexture)D=g(E.format===Js,E.type),ht&&(it?n.texStorage2D(e.TEXTURE_2D,1,D,J.width,J.height):n.texImage2D(e.TEXTURE_2D,0,D,J.width,J.height,0,rt,yt,null));else if(E.isDataTexture)if(et.length>0){it&&ht&&n.texStorage2D(e.TEXTURE_2D,Dt,D,et[0].width,et[0].height);for(let nt=0,Ht=et.length;nt<Ht;nt++)Y=et[nt],it?dt&&n.texSubImage2D(e.TEXTURE_2D,nt,0,0,Y.width,Y.height,rt,yt,Y.data):n.texImage2D(e.TEXTURE_2D,nt,D,Y.width,Y.height,0,rt,yt,Y.data);E.generateMipmaps=!1}else it?(ht&&n.texStorage2D(e.TEXTURE_2D,Dt,D,J.width,J.height),dt&&gn(E,J,rt,yt)):n.texImage2D(e.TEXTURE_2D,0,D,J.width,J.height,0,rt,yt,J.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){it&&ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Dt,D,et[0].width,et[0].height,J.depth);for(let nt=0,Ht=et.length;nt<Ht;nt++)if(Y=et[nt],E.format!==_s)if(rt!==null)if(it){if(dt)if(E.layerUpdates.size>0){let Tt=Jv(Y.width,Y.height,E.format,E.type);for(let pt of E.layerUpdates){let Vt=Y.data.subarray(pt*Tt/Y.data.BYTES_PER_ELEMENT,(pt+1)*Tt/Y.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,pt,Y.width,Y.height,1,rt,Vt)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,J.depth,rt,Y.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,nt,D,Y.width,Y.height,J.depth,0,Y.data,0,0);else wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?dt&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,nt,0,0,0,Y.width,Y.height,J.depth,rt,yt,Y.data):n.texImage3D(e.TEXTURE_2D_ARRAY,nt,D,Y.width,Y.height,J.depth,0,rt,yt,Y.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{it&&ht&&n.texStorage2D(e.TEXTURE_2D,Dt,D,et[0].width,et[0].height);for(let nt=0,Ht=et.length;nt<Ht;nt++)Y=et[nt],E.format!==_s?rt!==null?it?dt&&n.compressedTexSubImage2D(e.TEXTURE_2D,nt,0,0,Y.width,Y.height,rt,Y.data):n.compressedTexImage2D(e.TEXTURE_2D,nt,D,Y.width,Y.height,0,Y.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?dt&&n.texSubImage2D(e.TEXTURE_2D,nt,0,0,Y.width,Y.height,rt,yt,Y.data):n.texImage2D(e.TEXTURE_2D,nt,D,Y.width,Y.height,0,rt,yt,Y.data)}else if(E.isDataArrayTexture)if(it){if(ht&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Dt,D,J.width,J.height,J.depth),dt)if(E.layerUpdates.size>0){let nt=Jv(J.width,J.height,E.format,E.type);for(let Ht of E.layerUpdates){let Tt=J.data.subarray(Ht*nt/J.data.BYTES_PER_ELEMENT,(Ht+1)*nt/J.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Ht,J.width,J.height,1,rt,yt,Tt)}E.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,rt,yt,J.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,D,J.width,J.height,J.depth,0,rt,yt,J.data);else if(E.isData3DTexture)it?(ht&&n.texStorage3D(e.TEXTURE_3D,Dt,D,J.width,J.height,J.depth),dt&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,rt,yt,J.data)):n.texImage3D(e.TEXTURE_3D,0,D,J.width,J.height,J.depth,0,rt,yt,J.data);else if(E.isFramebufferTexture){if(ht)if(it)n.texStorage2D(e.TEXTURE_2D,Dt,D,J.width,J.height);else{let nt=J.width,Ht=J.height;for(let Tt=0;Tt<Dt;Tt++)n.texImage2D(e.TEXTURE_2D,Tt,D,nt,Ht,0,rt,yt,null),nt>>=1,Ht>>=1}}else if(E.isHTMLTexture){if(typeof e.texElementSubImage2D=="function"){let nt=e.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==nt){nt.appendChild(J),f.add(E),nt.onpaint=Vt=>{let Ke=Vt.changedElements;for(let ns of f)Ke.includes(ns.image)&&(ns.needsUpdate=!0)},nt.requestPaint();return}let Ht;try{Ht=nt.getElementImageDefaultSize(J)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;nt.requestPaint();return}let Tt=Math.ceil(Ht.width),pt=Math.ceil(Ht.height);if(Tt===0||pt===0)return;(ht||C.__width!==Tt||C.__height!==pt)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,Tt,pt,0,e.RGBA,e.UNSIGNED_BYTE,null),C.__width=Tt,C.__height=pt),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,J,{width:Tt,height:pt}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ht){let nt=Pt(et[0]);n.texStorage2D(e.TEXTURE_2D,Dt,D,nt.width,nt.height)}for(let nt=0,Ht=et.length;nt<Ht;nt++)Y=et[nt],it?dt&&n.texSubImage2D(e.TEXTURE_2D,nt,0,0,rt,yt,Y):n.texImage2D(e.TEXTURE_2D,nt,D,rt,yt,Y);E.generateMipmaps=!1}else if(it){if(ht){let nt=Pt(J);n.texStorage2D(e.TEXTURE_2D,Dt,D,nt.width,nt.height)}dt&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,rt,yt,J)}else n.texImage2D(e.TEXTURE_2D,0,D,rt,yt,J);x(E)&&E.mipmapsAutoUpdate===!0&&S(tt),lt.__version=st.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ui(C,E,z){if(E.image.length!==6)return;let tt=Re(C,E),Q=E.source;n.bindTexture(e.TEXTURE_CUBE_MAP,C.__webglTexture,e.TEXTURE0+z);let st=i.get(Q);if(Q.version!==st.__version||tt===!0){n.activeTexture(e.TEXTURE0+z);let lt=te.getPrimaries(te.workingColorSpace),Z=E.colorSpace===Dr?null:te.getPrimaries(E.colorSpace),J=E.colorSpace===Dr||lt===Z?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let rt=E.isCompressedTexture||E.image[0].isCompressedTexture,yt=E.image[0]&&E.image[0].isDataTexture,D=[];for(let pt=0;pt<6;pt++)!rt&&!yt?D[pt]=m(E.image[pt],!0,s.maxCubemapSize):D[pt]=yt?E.image[pt].image:E.image[pt],D[pt]=Ct(E,D[pt]);let Y=D[0],et=r.convert(E.format,E.colorSpace),it=r.convert(E.type),ht=T(E.internalFormat,et,it,E.normalized,E.colorSpace),dt=E.isVideoTexture!==!0,Dt=st.__version===void 0||tt===!0,nt=Q.dataReady,Ht=M(E,Y);ue(e.TEXTURE_CUBE_MAP,E);let Tt;if(E.isDepthTexture){if(ht=g(E.format===Js,E.type),Dt)if(dt)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,ht,Y.width,Y.height);else for(let pt=0;pt<6;pt++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ht,Y.width,Y.height,0,et,it,null)}else if(rt){dt&&Dt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Ht,ht,Y.width,Y.height);for(let pt=0;pt<6;pt++){Tt=D[pt].mipmaps;for(let Vt=0;Vt<Tt.length;Vt++){let Ke=Tt[Vt];E.format!==_s?et!==null?dt?nt&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt,0,0,Ke.width,Ke.height,et,Ke.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt,ht,Ke.width,Ke.height,0,Ke.data):wt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):dt?nt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt,0,0,Ke.width,Ke.height,et,it,Ke.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt,ht,Ke.width,Ke.height,0,et,it,Ke.data)}}}else{if(Tt=E.mipmaps,dt&&Dt){Tt.length>0&&Ht++;let pt=Pt(D[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Ht,ht,pt.width,pt.height)}for(let pt=0;pt<6;pt++)if(yt){dt?nt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,D[pt].width,D[pt].height,et,it,D[pt].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ht,D[pt].width,D[pt].height,0,et,it,D[pt].data);for(let Vt=0;Vt<Tt.length;Vt++){let ns=Tt[Vt].image[pt].image;dt?nt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt+1,0,0,ns.width,ns.height,et,it,ns.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt+1,ht,ns.width,ns.height,0,et,it,ns.data)}}else{dt?nt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,0,0,et,it,D[pt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0,ht,et,it,D[pt]);for(let Vt=0;Vt<Tt.length;Vt++){let Ke=Tt[Vt];dt?nt&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt+1,0,0,et,it,Ke.image[pt]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+pt,Vt+1,ht,et,it,Ke.image[pt])}}}x(E)&&E.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),st.__version=Q.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Ce(C,E,z,tt,Q,st){let lt=r.convert(z.format,z.colorSpace),Z=r.convert(z.type),J=T(z.internalFormat,lt,Z,z.normalized,z.colorSpace),rt=i.get(E),yt=i.get(z);if(yt.__renderTarget=E,!rt.__hasExternalTextures){let D=Math.max(1,E.width>>st),Y=Math.max(1,E.height>>st);Q===e.TEXTURE_3D||Q===e.TEXTURE_2D_ARRAY?n.texImage3D(Q,st,J,D,Y,E.depth,0,lt,Z,null):n.texImage2D(Q,st,J,D,Y,0,lt,Z,null)}n.bindFramebuffer(e.FRAMEBUFFER,C),ot(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,tt,Q,yt.__webglTexture,0,Ne(E)):(Q===e.TEXTURE_2D||Q>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,tt,Q,yt.__webglTexture,st),n.bindFramebuffer(e.FRAMEBUFFER,null)}function es(C,E,z){if(e.bindRenderbuffer(e.RENDERBUFFER,C),E.depthBuffer){let tt=E.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,st=g(E.stencilBuffer,Q),lt=E.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ot(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ne(E),st,E.width,E.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ne(E),st,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,st,E.width,E.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,lt,e.RENDERBUFFER,C)}else{let tt=E.textures;for(let Q=0;Q<tt.length;Q++){let st=tt[Q],lt=r.convert(st.format,st.colorSpace),Z=r.convert(st.type),J=T(st.internalFormat,lt,Z,st.normalized,st.colorSpace);ot(E)?o.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ne(E),J,E.width,E.height):z?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ne(E),J,E.width,E.height):e.renderbufferStorage(e.RENDERBUFFER,J,E.width,E.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function _n(C,E,z){let tt=E.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=i.get(E.depthTexture);Q.__renderTarget=E;let st=tt?E.depthTexture.image[0]:E.depthTexture.image;(!Q.__webglTexture||st.width!==E.width||st.height!==E.height)&&(st.width=E.width,st.height=E.height,E.depthTexture.needsUpdate=!0),tt?gt(E.depthTexture,0):at(E.depthTexture,0);let lt=Q.__webglTexture,Z=Ne(E),J=tt?e.TEXTURE_CUBE_MAP_POSITIVE_X+z:e.TEXTURE_2D,rt=E.depthTexture.format===Js?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(E.depthTexture.format===Hs)ot(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,rt,J,lt,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,rt,J,lt,0);else if(E.depthTexture.format===Js)ot(E)?o.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,rt,J,lt,0,Z):e.framebufferTexture2D(e.FRAMEBUFFER,rt,J,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function fi(C){let E=i.get(C),z=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){let tt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),tt){let Q=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),E.__depthDisposeCallback=Q}E.__boundDepthTexture=tt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)_n(E.__webglFramebuffer[tt],C,tt);else C.texture.mipmaps.length>0?_n(E.__webglFramebuffer[0],C,0):_n(E.__webglFramebuffer,C,0);else if(z){E.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[tt]),E.__webglDepthbuffer[tt]===void 0)E.__webglDepthbuffer[tt]=e.createRenderbuffer(),es(E.__webglDepthbuffer[tt],C,!1);else{let Q=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer[tt];e.bindRenderbuffer(e.RENDERBUFFER,st),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,st)}}else if(C.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=e.createRenderbuffer(),es(E.__webglDepthbuffer,C,!1);else{let Q=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=E.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,st),e.framebufferRenderbuffer(e.FRAMEBUFFER,Q,e.RENDERBUFFER,st)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ii(C,E,z){let tt=i.get(C);E!==void 0&&Ce(tt.__webglFramebuffer,C,C.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),z!==void 0&&fi(C)}function Pi(C){let E=C.texture,z=i.get(C),tt=i.get(E);C.addEventListener("dispose",I),R(C);let Q=C.textures,st=C.isWebGLCubeRenderTarget===!0,lt=Q.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=e.createTexture()),tt.__version=E.version,a.memory.textures++),st){z.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0){z.__webglFramebuffer[Z]=[];for(let J=0;J<E.mipmaps.length;J++)z.__webglFramebuffer[Z][J]=e.createFramebuffer()}else z.__webglFramebuffer[Z]=e.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let Z=0;Z<E.mipmaps.length;Z++)z.__webglFramebuffer[Z]=e.createFramebuffer()}else z.__webglFramebuffer=e.createFramebuffer();if(lt)for(let Z=0,J=Q.length;Z<J;Z++){let rt=i.get(Q[Z]);rt.__webglTexture===void 0&&(rt.__webglTexture=e.createTexture(),a.memory.textures++)}if(C.samples>0&&ot(C)===!1){z.__webglMultisampledFramebuffer=e.createFramebuffer(),z.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let J=Q[Z];z.__webglColorRenderbuffer[Z]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,z.__webglColorRenderbuffer[Z]);let rt=r.convert(J.format,J.colorSpace),yt=r.convert(J.type),D=T(J.internalFormat,rt,yt,J.normalized,J.colorSpace,C.isXRRenderTarget===!0),Y=Ne(C);e.renderbufferStorageMultisample(e.RENDERBUFFER,Y,D,C.width,C.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+Z,e.RENDERBUFFER,z.__webglColorRenderbuffer[Z])}e.bindRenderbuffer(e.RENDERBUFFER,null),C.depthBuffer&&(z.__webglDepthRenderbuffer=e.createRenderbuffer(),es(z.__webglDepthRenderbuffer,C,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(st){n.bindTexture(e.TEXTURE_CUBE_MAP,tt.__webglTexture),ue(e.TEXTURE_CUBE_MAP,E);for(let Z=0;Z<6;Z++)if(E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)Ce(z.__webglFramebuffer[Z][J],C,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,J);else Ce(z.__webglFramebuffer[Z],C,E,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);x(E)?S(e.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}else if(lt){for(let Z=0,J=Q.length;Z<J;Z++){let rt=Q[Z],yt=i.get(rt),D=e.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(D=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(D,yt.__webglTexture),ue(D,rt),Ce(z.__webglFramebuffer,C,rt,e.COLOR_ATTACHMENT0+Z,D,0),x(rt)&&S(D)}n.unbindTexture()}else{let Z=e.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Z=C.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(Z,tt.__webglTexture),ue(Z,E),E.mipmaps.length>0)for(let J=0;J<E.mipmaps.length;J++)Ce(z.__webglFramebuffer[J],C,E,e.COLOR_ATTACHMENT0,Z,J);else Ce(z.__webglFramebuffer,C,E,e.COLOR_ATTACHMENT0,Z,0);x(E)?S(Z):E.mipmaps.length>0&&e.texParameteri(Z,e.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),n.unbindTexture()}C.depthBuffer&&fi(C)}function U(C){let E=C.textures;for(let z=0,tt=E.length;z<tt;z++){let Q=E[z];if(x(Q)&&Q.mipmapsAutoUpdate===!0){let st=b(C),lt=i.get(Q).__webglTexture;n.bindTexture(st,lt),S(st),n.unbindTexture()}}}let Bi=[];function De(C){if(C.samples>0){if(ot(C)===!1){let E=C.textures,z=C.width,tt=C.height,Q=e.COLOR_BUFFER_BIT,st=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,lt=i.get(C),Z=E.length>1;if(Z)for(let rt=0;rt<E.length;rt++)n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let rt=0;rt<E.length;rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Q|=e.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Q|=e.STENCIL_BUFFER_BIT)),Z){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,lt.__webglColorRenderbuffer[rt]);let yt=i.get(E[rt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,yt,0)}e.blitFramebuffer(0,0,z,tt,0,0,z,tt,Q,e.NEAREST),l===!0&&(Bi.length=0,Bi.push(e.COLOR_ATTACHMENT0+rt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Bi.push(st),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Bi))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),Z)for(let rt=0;rt<E.length;rt++){n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,lt.__webglColorRenderbuffer[rt]);let yt=i.get(E[rt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,lt.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.TEXTURE_2D,yt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let E=C.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[E])}}}function Ne(C){return Math.min(s.maxSamples,C.samples)}function ot(C){let E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function en(C){let E=a.render.frame;c.get(C)!==E&&(c.set(C,E),C.update())}function Ct(C,E){let z=C.colorSpace,tt=C.format,Q=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||z!==Nc&&z!==Dr&&(te.getTransfer(z)===le?(tt!==_s||Q!==ai)&&wt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",z)),E}function Pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=Gt,this.resetTextureUnits=$,this.getTextureUnits=ft,this.setTextureUnits=vt,this.setTexture2D=at,this.setTexture2DArray=xt,this.setTexture3D=At,this.setTextureCube=gt,this.rebindTextures=Ii,this.setupRenderTarget=Pi,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=fi,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=ot,this.dispose=H}function WU(e,t){function n(i,s=Dr){let r,a=te.getTransfer(s);if(i===ai)return e.UNSIGNED_BYTE;if(i===Tp)return e.UNSIGNED_SHORT_4_4_4_4;if(i===Ep)return e.UNSIGNED_SHORT_5_5_5_1;if(i===Uv)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===Iv)return e.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lv)return e.BYTE;if(i===Ov)return e.SHORT;if(i===ru)return e.UNSIGNED_SHORT;if(i===bp)return e.INT;if(i===ms)return e.UNSIGNED_INT;if(i===Ki)return e.FLOAT;if(i===gs)return e.HALF_FLOAT;if(i===Pv)return e.ALPHA;if(i===Bv)return e.RGB;if(i===_s)return e.RGBA;if(i===Hs)return e.DEPTH_COMPONENT;if(i===Js)return e.DEPTH_STENCIL;if(i===zv)return e.RED;if(i===Ap)return e.RED_INTEGER;if(i===Ea)return e.RG;if(i===wp)return e.RG_INTEGER;if(i===Rp)return e.RGBA_INTEGER;if(i===ih||i===sh||i===rh||i===ah)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ih)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===sh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rh)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ah)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ih)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===sh)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rh)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ah)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cp||i===Dp||i===Np||i===Lp)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cp)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dp)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Np)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lp)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Op||i===Up||i===Ip||i===Pp||i===Bp||i===oh||i===zp)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Op||i===Up)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ip)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pp)return r.COMPRESSED_R11_EAC;if(i===Bp)return r.COMPRESSED_SIGNED_R11_EAC;if(i===oh)return r.COMPRESSED_RG11_EAC;if(i===zp)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fp||i===Hp||i===Gp||i===Vp||i===kp||i===Xp||i===Wp||i===qp||i===Yp||i===Zp||i===Jp||i===Kp||i===Qp||i===jp)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===kp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Kp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jp)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===$p||i===tm||i===em)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===$p)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tm)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===em)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nm||i===im||i===lh||i===sm)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===nm)return r.COMPRESSED_RED_RGTC1_EXT;if(i===im)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lh)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===sm)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mo?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}var qU=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YU=`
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

}`,ry=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){let i=new kc(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let n=t.cameras[0].viewport,i=new Xs({vertexShader:qU,fragmentShader:YU,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new on(new Rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ay=class extends Gs{constructor(t,n){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,c=null,f=null,h=null,d=null,v=null,y=typeof XRWebGLBinding<"u",_=new ry,p={},m=n.getContextAttributes(),x=null,S=null,b=[],T=[],g=new Wt,M=null,R=null,w=new In;w.viewport=new Ee;let O=new In;O.viewport=new Ee;let I=[w,O],N=new xp,P=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let at=b[q];return at===void 0&&(at=new jl,b[q]=at),at.getTargetRaySpace()},this.getControllerGrip=function(q){let at=b[q];return at===void 0&&(at=new jl,b[q]=at),at.getGripSpace()},this.getHand=function(q){let at=b[q];return at===void 0&&(at=new jl,b[q]=at),at.getHandSpace()};function X(q){let at=T.indexOf(q.inputSource);if(at===-1)return;let xt=b[at];xt!==void 0&&(xt.update(q.inputSource,q.frame,u||a),xt.dispatchEvent({type:q.type,data:q.inputSource}))}function B(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",K);for(let q=0;q<b.length;q++){let at=T[q];at!==null&&(T[q]=null,b[q].disconnect(at))}P=null,H=null,_.reset();for(let q in p)delete p[q];if(t.setRenderTarget(x),d=null,h=null,f=null,s=null,S=null,Gt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(g.width,g.height,!1),R!==null){let q=R.camera;q.fov=R.fov,q.zoom=R.zoom,q.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&wt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&wt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,n)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(x=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",B),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await n.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,At=null,gt=null;m.depth&&(gt=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,xt=m.stencil?Js:Hs,At=m.stencil?Mo:ms);let zt={colorFormat:n.RGBA8,depthFormat:gt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(zt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),S=new Ai(h.textureWidth,h.textureHeight,{format:_s,type:ai,depthTexture:new wr(h.textureWidth,h.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,n,xt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new Ai(d.framebufferWidth,d.framebufferHeight,{format:_s,type:ai,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),Gt.setContext(s),Gt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function K(q){for(let at=0;at<q.removed.length;at++){let xt=q.removed[at],At=T.indexOf(xt);At>=0&&(T[At]=null,b[At].disconnect(xt))}for(let at=0;at<q.added.length;at++){let xt=q.added[at],At=T.indexOf(xt);if(At===-1){for(let zt=0;zt<b.length;zt++)if(zt>=T.length){T.push(xt),At=zt;break}else if(T[zt]===null){T[zt]=xt,At=zt;break}if(At===-1)break}let gt=b[At];gt&&gt.connect(xt)}}function W(q,at){at===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(at.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let at=q.near,xt=q.far;_.texture!==null&&(_.depthNear>0&&(at=_.depthNear),_.depthFar>0&&(xt=_.depthFar)),N.near=O.near=w.near=at,N.far=O.far=w.far=xt,(P!==N.near||H!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),P=N.near,H=N.far),N.layers.mask=q.layers.mask|6,w.layers.mask=N.layers.mask&-5,O.layers.mask=N.layers.mask&-3;let At=q.parent,gt=N.cameras;W(N,At);for(let zt=0;zt<gt.length;zt++)W(gt[zt],At);N.projectionMatrix.copy(w.projectionMatrix),N.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&q.isPerspectiveCamera&&(R={camera:q,fov:q.fov,zoom:q.zoom}),$(q,N,At)};function $(q,at,xt){xt===null?q.matrix.copy(at.matrixWorld):(q.matrix.copy(xt.matrixWorld),q.matrix.invert(),q.matrix.multiply(at.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(at.projectionMatrix),q.projectionMatrixInverse.copy(at.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Kl*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(q){l=q,h!==null&&(h.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(q){return p[q]};let ft=null;function vt(q,at){if(c=at.getViewerPose(u||a),v=at,c!==null){let xt=c.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let At=!1;xt.length!==N.cameras.length&&(N.cameras.length=0,At=!0);for(let Rt=0;Rt<xt.length;Rt++){let ue=xt[Rt],Re=null;if(d!==null)Re=d.getViewport(ue);else{let gn=f.getViewSubImage(h,ue);Re=gn.viewport,Rt===0&&(t.setRenderTargetTextures(S,gn.colorTexture,gn.depthStencilTexture),t.setRenderTarget(S))}let Qt=I[Rt];Qt===void 0&&(Qt=new In,Qt.layers.enable(Rt),Qt.viewport=new Ee,I[Rt]=Qt),Qt.matrix.fromArray(ue.transform.matrix),Qt.matrix.decompose(Qt.position,Qt.quaternion,Qt.scale),Qt.projectionMatrix.fromArray(ue.projectionMatrix),Qt.projectionMatrixInverse.copy(Qt.projectionMatrix).invert(),Qt.viewport.set(Re.x,Re.y,Re.width,Re.height),Rt===0&&(N.matrix.copy(Qt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),At===!0&&N.cameras.push(Qt)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Rt=f.getDepthInformation(xt[0]);Rt&&Rt.isValid&&Rt.texture&&_.init(Rt,s.renderState)}if(gt&&gt.includes("camera-access")&&y){t.state.unbindTexture(),f=i.getBinding();for(let Rt=0;Rt<xt.length;Rt++){let ue=xt[Rt].camera;if(ue){let Re=p[ue];Re||(Re=new kc,p[ue]=Re);let Qt=f.getCameraImage(ue);Re.sourceTexture=Qt}}}}for(let xt=0;xt<b.length;xt++){let At=T[xt],gt=b[xt];At!==null&&gt!==void 0&&gt.update(At,at,u||a)}ft&&ft(q,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),v=null}let Gt=new pA;Gt.setAnimationLoop(vt),this.setAnimationLoop=function(q){ft=q},this.dispose=function(){}}},ZU=new Ue,TA=new It;TA.set(-1,0,0,0,1,0,0,0,1);function JU(e,t){function n(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,qv(e)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function s(_,p,m,x,S){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(_,p):p.isMeshLambertMaterial?(r(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(_,p),f(_,p)):p.isMeshPhongMaterial?(r(_,p),c(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(_,p),h(_,p),p.isMeshPhysicalMaterial&&d(_,p,S)):p.isMeshMatcapMaterial?(r(_,p),v(_,p)):p.isMeshDepthMaterial?r(_,p):p.isMeshDistanceMaterial?(r(_,p),y(_,p)):p.isMeshNormalMaterial?r(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?l(_,p,m,x):p.isSpriteMaterial?u(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,n(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,n(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,n(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===En&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,n(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===En&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,n(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,n(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);let m=t.get(p),x=m.envMap,S=m.envMapRotation;x&&(_.envMap.value=x,_.envMapRotation.value.setFromMatrix4(ZU.makeRotationFromEuler(S)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(TA),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,n(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function l(_,p,m,x){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*m,_.scale.value=x*.5,p.map&&(_.map.value=p.map,n(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,n(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function u(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,n(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,n(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function c(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function f(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function h(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function d(_,p,m){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===En&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=m.texture,_.transmissionSamplerSize.value.set(m.width,m.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,p){p.matcap&&(_.matcap.value=p.matcap)}function y(_,p){let m=t.get(p).light;_.referencePosition.value.setFromMatrixPosition(m.matrixWorld),_.nearDistance.value=m.shadow.camera.near,_.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function KU(e,t,n,i){let s={},r={};function a(m,x){let S=x.program;i.uniformBlockBinding(m,S,s[m.id])}function o(m,x){let S=s[m.id];S===void 0&&(v(m),S=l(m),s[m.id]=S,m.addEventListener("dispose",_));let b=x.program;i.updateUBOMapping(m,b);let T=t.render.frame;r[m.id]!==T&&(u(m),r[m.id]=T)}function l(m){let x=e.createBuffer(),S=m.__size,b=m.usage;return e.bindBuffer(e.UNIFORM_BUFFER,x),e.bufferData(e.UNIFORM_BUFFER,S,b),e.bindBuffer(e.UNIFORM_BUFFER,null),x}function u(m){let x=s[m.id],S=m.uniforms,b=m.__cache;e.bindBuffer(e.UNIFORM_BUFFER,x);for(let T=0,g=S.length;T<g;T++){let M=S[T];if(Array.isArray(M))for(let R=0,w=M.length;R<w;R++)c(M[R],T,R,b);else c(M,T,0,b)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function c(m,x,S,b){if(h(m,x,S,b)===!0){let T=m.__offset,g=m.value;if(Array.isArray(g)){let M=0;for(let R=0;R<g.length;R++){let w=g[R],O=y(w,!0);f(w,m.__data,M),M+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,m.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,T,m.__data)}}function f(m,x,S){typeof m=="number"||typeof m=="boolean"?x[S]=m:m.isMatrix3?(x[S]=m.elements[0],x[S+1]=m.elements[1],x[S+2]=m.elements[2],x[S+3]=0,x[S+4]=m.elements[3],x[S+5]=m.elements[4],x[S+6]=m.elements[5],x[S+7]=0,x[S+8]=m.elements[6],x[S+9]=m.elements[7],x[S+10]=m.elements[8],x[S+11]=0):ArrayBuffer.isView(m)?x.set(m.subarray(0,x.length-S),S):m.toArray(x,S)}function h(m,x,S,b){let T=m.value,g=x+"_"+S;if(Array.isArray(T)){b[g]===void 0&&(b[g]=[]);let M=b[g],R=!1;for(let w=0;w<T.length;w++)d(T[w],M,w)===!0&&(R=!0);return R}return d(T,b,g)}function d(m,x,S){if(x[S]===void 0)return typeof m=="number"||typeof m=="boolean"?x[S]=m:ArrayBuffer.isView(m)?x[S]=m.slice():x[S]=m.clone(),!0;{let b=x[S];if(typeof m=="number"||typeof m=="boolean"){if(b!==m)return x[S]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(b.equals(m)===!1)return b.copy(m),!0}}return!1}function v(m){let x=m.uniforms,S=0,b=16;for(let g=0,M=x.length;g<M;g++){let R=Array.isArray(x[g])?x[g]:[x[g]];for(let w=0,O=R.length;w<O;w++){let I=R[w],N=Array.isArray(I.value)?I.value:[I.value],P=Array.isArray(x[g])||Array.isArray(I.value),H=S;for(let B=0,K=N.length;B<K;B++){let W=N[B],$=y(W,P),ft=S%b,vt=ft%$.boundary,Gt=ft+vt;S+=vt,Gt!==0&&b-Gt<$.storage&&(S+=b-Gt),B===0&&(H=S),S+=$.storage}let X=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new X((S-H)/Float32Array.BYTES_PER_ELEMENT),I.__offset=H}}let T=S%b;return T>0&&(S+=b-T),m.__size=S,m.__cache={},this}function y(m,x){let S={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(S.boundary=4,S.storage=4):m.isVector2?(S.boundary=8,S.storage=8):m.isVector3||m.isColor?(S.boundary=16,S.storage=12):m.isVector4?(S.boundary=16,S.storage=16):m.isMatrix3?(S.boundary=16,S.storage=48):m.isMatrix4?(S.boundary=16,S.storage=64):m.isTexture?wt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(S.boundary=16,S.storage=m.byteLength):wt("WebGLRenderer: Unsupported uniform value type.",m),x===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function _(m){let x=m.target;x.removeEventListener("dispose",_),e.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let m in s)e.deleteBuffer(s[m]);s={},r={}}return{bind:a,update:o,dispose:p}}var QU=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ks=null;function jU(){return Ks===null&&(Ks=new rp(QU,16,16,Ea,gs),Ks.name="DFG_LUT",Ks.minFilter=Jn,Ks.magFilter=Jn,Ks.wrapS=Ps,Ks.wrapT=Ps,Ks.generateMipmaps=!1,Ks.needsUpdate=!0),Ks}var fm=class{constructor(t={}){let{canvas:n=BE(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=ai}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let y=d,_=new Set([Rp,wp,Ap]),p=new Set([ai,ms,ru,Mo,Tp,Ep]),m=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,T=null,g=[],M=[],R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,O=!1,I=null,N=null,P=null,H=null;this._outputColorSpace=Yn;let X=0,B=0,K=null,W=-1,$=null,ft=new Ee,vt=new Ee,Gt=null,q=new Kt(0),at=0,xt=n.width,At=n.height,gt=1,zt=null,Je=null,Rt=new Ee(0,0,xt,At),ue=new Ee(0,0,xt,At),Re=!1,Qt=new xa,gn=new ap,Ge=!1,Ui=!1,Ce=new Ue,es=new V,_n=new Ee,fi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ii=!1;function Pi(){return K===null?gt:1}let U=i;function Bi(A,L){return n.getContext(A,L)}let De,Ne,ot,en,Ct,Pt,C,E,z,tt,Q,st,lt,Z,J,rt,yt,D,Y,et,it,ht,dt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${"188"}`),n.addEventListener("webglcontextlost",Ht,!1),n.addEventListener("webglcontextrestored",Tt,!1),n.addEventListener("webglcontextcreationerror",pt,!1),U===null){let L="webgl2";if(U=Bi(L,A),U===null)throw Bi(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(A){throw n.removeEventListener("webglcontextlost",Ht,!1),n.removeEventListener("webglcontextrestored",Tt,!1),n.removeEventListener("webglcontextcreationerror",pt,!1),Nt("WebGLRenderer: "+A.message),A}function Dt(){De=new uO(U),De.init(),it=new WU(U,De),Ne=new jL(U,De,t,it),ot=new kU(U,De),Ne.reversedDepthBuffer&&h&&ot.buffers.depth.setReversed(!0),N=U.createFramebuffer(),P=U.createFramebuffer(),H=U.createFramebuffer(),en=new fO(U),Ct=new CU,Pt=new XU(U,De,ot,Ct,Ne,it,en),C=new lO(w),E=new hD(U),ht=new KL(U,E),z=new cO(U,E,en,ht),tt=new pO(U,z,E,ht,en),D=new dO(U,Ne,Pt),J=new $L(Ct),Q=new RU(w,C,De,Ne,ht,J),st=new JU(w,Ct),lt=new NU,Z=new BU(De),yt=new JL(w,C,ot,tt,v,l),rt=new VU(w,tt,Ne),dt=new KU(U,en,Ne,ot),Y=new QL(U,De,en),et=new hO(U,De,en),en.programs=Q.programs,w.capabilities=Ne,w.extensions=De,w.properties=Ct,w.renderLists=lt,w.shadowMap=rt,w.state=ot,w.info=en}y!==ai&&(R=new gO(y,n.width,n.height,o,s,r));let nt=new ay(w,U);this.xr=nt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let A=De.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=De.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(A){A===void 0||A===gt||(gt=A,this.setSize(xt,At,!1))},this.getSize=function(A){return A.set(xt,At)},this.setSize=function(A,L,k=!0){if(nt.isPresenting){wt("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=A,At=L,n.width=Math.floor(A*gt),n.height=Math.floor(L*gt),k===!0&&(n.style.width=A+"px",n.style.height=L+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,A,L)},this.getDrawingBufferSize=function(A){return A.set(xt*gt,At*gt).floor()},this.setDrawingBufferSize=function(A,L,k){xt=A,At=L,gt=k,n.width=Math.floor(A*k),n.height=Math.floor(L*k),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,A,L)},this.setEffects=function(A){if(y===ai){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let L=0;L<A.length;L++)if(A[L].isOutputPass===!0){wt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ft)},this.getViewport=function(A){return A.copy(Rt)},this.setViewport=function(A,L,k,F){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,L,k,F),ot.viewport(ft.copy(Rt).multiplyScalar(Pi()).round())},this.getScissor=function(A){return A.copy(ue)},this.setScissor=function(A,L,k,F){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,L,k,F),ot.scissor(vt.copy(ue).multiplyScalar(Pi()).round())},this.getScissorTest=function(){return Re},this.setScissorTest=function(A){ot.setScissorTest(Re=A)},this.setOpaqueSort=function(A){zt=A},this.setTransparentSort=function(A){Je=A},this.getClearColor=function(A){return A.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(A=!0,L=!0,k=!0){let F=0;if(A){let G=!1;if(K!==null){let ut=K.texture.format;G=_.has(ut)}if(G){let ut=K.texture.type,St=p.has(ut),ct=yt.getClearColor(),_t=yt.getClearAlpha(),Et=ct.r,Ot=ct.g,jt=ct.b;St?(m[0]=Et,m[1]=Ot,m[2]=jt,m[3]=_t,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=Et,x[1]=Ot,x[2]=jt,x[3]=_t,U.clearBufferiv(U.COLOR,0,x))}else F|=U.COLOR_BUFFER_BIT}L&&(F|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),k&&(F|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&U.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Ht,!1),n.removeEventListener("webglcontextrestored",Tt,!1),n.removeEventListener("webglcontextcreationerror",pt,!1),R!==null&&R.dispose(),yt.dispose(),lt.dispose(),Z.dispose(),Pt.dispose(),Ct.dispose(),C.dispose(),tt.dispose(),z.dispose(),ht.dispose(),dt.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",$y),nt.removeEventListener("sessionend",tx),Fa.stop()};function Ht(A){A.preventDefault(),kv("WebGLRenderer: Context Lost."),O=!0}function Tt(){kv("WebGLRenderer: Context Restored."),O=!1;let A=en.autoReset,L=rt.enabled,k=rt.autoUpdate,F=rt.needsUpdate,G=rt.type;Dt(),en.autoReset=A,rt.enabled=L,rt.autoUpdate=k,rt.needsUpdate=F,rt.type=G}function pt(A){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Vt(A){let L=A.target;L.removeEventListener("dispose",Vt),Ke(L)}function Ke(A){ns(A),Ct.remove(A)}function ns(A){let L=Ct.get(A).programs;L!==void 0&&(L.forEach(function(k){Q.releaseProgram(k)}),(A.isShaderMaterial||A.isNodeMaterial)&&Q.releaseShaderCache(A))}this.renderBufferDirect=function(A,L,k,F,G,ut){L===null&&(L=fi);let St=G.isMesh&&G.matrixWorld.determinantAffine()<0,ct=Uw(A,L,k,F,G);ot.setMaterial(F,St);let _t=k.index,Et=1;if(F.wireframe===!0){if(_t=z.getWireframeAttribute(k),_t===void 0)return;Et=2}let Ot=k.drawRange,jt=k.attributes.position,bt=Ot.start*Et,qt=(Ot.start+Ot.count)*Et;ut!==null&&(bt=Math.max(bt,ut.start*Et),qt=Math.min(qt,(ut.start+ut.count)*Et)),_t!==null?(bt=Math.max(bt,0),qt=Math.min(qt,_t.count)):jt!=null&&(bt=Math.max(bt,0),qt=Math.min(qt,jt.count));let Ve=qt-bt;if(Ve<0||Ve===1/0)return;ht.setup(G,F,ct,k,_t);let xe,ge=Y;if(_t!==null&&(xe=E.get(_t),ge=et,ge.setIndex(xe)),G.isMesh)F.wireframe===!0?(ot.setLineWidth(F.wireframeLinewidth*Pi()),ge.setMode(U.LINES)):ge.setMode(U.TRIANGLES);else if(G.isLine){let Rn=F.linewidth;Rn===void 0&&(Rn=1),ot.setLineWidth(Rn*Pi()),G.isLineSegments?ge.setMode(U.LINES):G.isLineLoop?ge.setMode(U.LINE_LOOP):ge.setMode(U.LINE_STRIP)}else G.isPoints?ge.setMode(U.POINTS):G.isSprite&&ge.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(De.get("WEBGL_multi_draw"))ge.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Rn=G._multiDrawStarts,Mt=G._multiDrawCounts,Gn=G._multiDrawCount,se=_t?E.get(_t).bytesPerElement:1,Ha=Ct.get(F).currentProgram.getUniforms();for(let Cn=0;Cn<Gn;Cn++)Ha.setValue(U,"_gl_DrawID",Cn),ge.render(Rn[Cn]/se,Mt[Cn])}else if(G.isInstancedMesh)ge.renderInstances(bt,Ve,G.count);else if(k.isInstancedBufferGeometry){let Rn=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Mt=Math.min(k.instanceCount,Rn);ge.renderInstances(bt,Ve,Mt)}else ge.render(bt,Ve)};function jy(A,L,k,F){I!==null&&A.isNodeMaterial&&I.setObject(F,A),Ge===!0&&J.setState(A,k,!1),A.transparent===!0&&A.side===Ys&&A.forceSinglePass===!1?(A.side=En,A.needsUpdate=!0,Su(A,L,F),A.side=qs,A.needsUpdate=!0,Su(A,L,F),A.side=Ys):Su(A,L,F)}this.compile=function(A,L,k=null){k===null&&(k=A),I!==null&&I.renderStart(A,L,k),T=Z.get(k),T.init(L),M.push(T),k.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),A!==k&&A.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(T.pushLight(G),G.castShadow&&T.pushShadow(G))}),T.setupLights(),I!==null&&I.updateLights(T.state.lightsArray),Ui=this.localClippingEnabled,Ge=J.init(this.clippingPlanes,Ui),Ge===!0&&J.setGlobalState(this.clippingPlanes,L),I!==null&&rt.render(T.state.shadowsArray,k,L);let F=new Set;return A.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ut=G.material;if(ut)if(Array.isArray(ut))for(let St=0;St<ut.length;St++){let ct=ut[St];jy(ct,k,L,G),F.add(ct)}else jy(ut,k,L,G),F.add(ut)}),T=M.pop(),I!==null&&I.renderEnd(),F},this.compileAsync=function(A,L,k=null){let F=this.compile(A,L,k);return new Promise(G=>{function ut(){if(F.forEach(function(St){let _t=Ct.get(St).currentProgram;(_t===void 0||_t.isReady())&&F.delete(St)}),F.size===0){G(A);return}setTimeout(ut,10)}De.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let Im=null;function Lw(A){Im&&Im(A)}function $y(){Fa.stop()}function tx(){Fa.start()}let Fa=new pA;Fa.setAnimationLoop(Lw),typeof self<"u"&&Fa.setContext(self),this.setAnimationLoop=function(A){Im=A,nt.setAnimationLoop(A),A===null?Fa.stop():Fa.start()},nt.addEventListener("sessionstart",$y),nt.addEventListener("sessionend",tx),this.render=function(A,L){if(L!==void 0&&L.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;I!==null&&I.renderStart(A,L);let k=nt.enabled===!0&&nt.isPresenting===!0,F=R!==null&&(K===null||k)&&R.begin(w,K);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,L,K),T=Z.get(A,M.length),T.init(L),T.state.textureUnits=Pt.getTextureUnits(),M.push(T),Ce.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?gn.setFromArrayCamera(L):Qt.setFromProjectionMatrix(Ce,Ji,L.reversedDepth),Ui=this.localClippingEnabled,Ge=J.init(this.clippingPlanes,Ui),b=lt.get(A,g.length),b.init(),g.push(b),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let St=w.xr.getDepthSensingMesh();St!==null&&Pm(St,L,-1/0,w.sortObjects)}Pm(A,L,0,w.sortObjects),b.finish(),I!==null&&I.updateLights(T.state.lightsArray),w.sortObjects===!0&&b.sort(zt,Je),Ii=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Ii&&yt.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),Ge===!0&&J.beginShadows();let G=T.state.shadowsArray;if(rt.render(G,A,L),Ge===!0&&J.endShadows(),(F&&R.hasRenderPass())===!1){let St=b.opaque,ct=b.transmissive;if(T.setupLights(),L.isArrayCamera){let _t=L.cameras;if(ct.length>0)for(let Et=0,Ot=_t.length;Et<Ot;Et++){let jt=_t[Et];nx(St,ct,A,jt)}Ii&&yt.render(A);for(let Et=0,Ot=_t.length;Et<Ot;Et++){let jt=_t[Et];ex(b,A,jt,jt.viewport)}}else ct.length>0&&nx(St,ct,A,L),Ii&&yt.render(A),ex(b,A,L)}K!==null&&B===0&&(Pt.updateMultisampleRenderTarget(K),Pt.updateRenderTargetMipmap(K)),F&&R.end(w),A.isScene===!0&&A.onAfterRender(w,A,L),ht.resetDefaultState(),W=-1,$=null,M.pop(),M.length>0?(T=M[M.length-1],Pt.setTextureUnits(T.state.textureUnits),Ge===!0&&J.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?b=g[g.length-1]:b=null,I!==null&&I.renderEnd()};function Pm(A,L,k,F){if(A.visible===!1)return;if(A.layers.test(L.layers)){if(A.isGroup)k=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(L);else if(A.isLight)T.pushLight(A),A.castShadow&&T.pushShadow(A);else if(A.isSprite){let St=L.isArrayCamera?gn:Qt;if(!A.frustumCulled||A.intersectsFrustum(St)){F&&_n.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ce);let ct=tt.update(A),_t=A.material;_t.visible&&b.push(A,ct,_t,k,_n.z,null,L)}}else if(A.isMesh||A.isLine||A.isPoints){let St=L.isArrayCamera?gn:Qt;if(!A.frustumCulled||A.intersectsFrustum(St)){let ct=tt.update(A),_t=A.material;if(F&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),_n.copy(A.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),_n.copy(ct.boundingSphere.center)),_n.applyMatrix4(A.matrixWorld).applyMatrix4(Ce)),Array.isArray(_t)){let Et=ct.groups;for(let Ot=0,jt=Et.length;Ot<jt;Ot++){let bt=Et[Ot],qt=_t[bt.materialIndex];qt&&qt.visible&&b.push(A,ct,qt,k,_n.z,bt,L)}}else _t.visible&&b.push(A,ct,_t,k,_n.z,null,L)}}}let ut=A.children;for(let St=0,ct=ut.length;St<ct;St++)Pm(ut[St],L,k,F)}function ex(A,L,k,F){let{opaque:G,transmissive:ut,transparent:St}=A;T.setupLightsView(k),Ge===!0&&J.setGlobalState(w.clippingPlanes,k),F&&ot.viewport(ft.copy(F)),G.length>0&&Ch(G,L,k),ut.length>0&&Ch(ut,L,k),St.length>0&&Ch(St,L,k),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function nx(A,L,k,F){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[F.id]===void 0){let bt=De.has("EXT_color_buffer_half_float")||De.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[F.id]=new Ai(1,1,{generateMipmaps:!0,type:bt?gs:ai,minFilter:So,samples:Math.max(4,Ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let ut=T.state.transmissionRenderTarget[F.id],St=F.viewport||ft;ut.setSize(St.z*w.transmissionResolutionScale,St.w*w.transmissionResolutionScale);let ct=w.getRenderTarget(),_t=w.getActiveCubeFace(),Et=w.getActiveMipmapLevel();w.setRenderTarget(ut),w.getClearColor(q),at=w.getClearAlpha(),at<1&&w.setClearColor(16777215,.5),w.clear(),Ii&&yt.render(k);let Ot=w.toneMapping;w.toneMapping=Zs;let jt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),T.setupLightsView(F),Ge===!0&&J.setGlobalState(w.clippingPlanes,F),Ch(A,k,F),Pt.updateMultisampleRenderTarget(ut),Pt.updateRenderTargetMipmap(ut),De.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let qt=0,Ve=L.length;qt<Ve;qt++){let xe=L[qt],{object:ge,geometry:Rn,material:Mt,group:Gn}=xe;if(Mt.side===Ys&&ge.layers.test(F.layers)){let se=Mt.side;Mt.side=En,Mt.needsUpdate=!0,ix(ge,k,F,Rn,Mt,Gn),Mt.side=se,Mt.needsUpdate=!0,bt=!0}}bt===!0&&(Pt.updateMultisampleRenderTarget(ut),Pt.updateRenderTargetMipmap(ut))}w.setRenderTarget(ct,_t,Et),w.setClearColor(q,at),jt!==void 0&&(F.viewport=jt),w.toneMapping=Ot}function Ch(A,L,k){let F=L.isScene===!0?L.overrideMaterial:null;for(let G=0,ut=A.length;G<ut;G++){let St=A[G],{object:ct,geometry:_t,group:Et}=St,Ot=St.material;Ot.allowOverride===!0&&F!==null&&(Ot=F),ct.layers.test(k.layers)&&ix(ct,L,k,_t,Ot,Et)}}function ix(A,L,k,F,G,ut){I!==null&&G.isNodeMaterial&&I.setObject(A,G),A.onBeforeRender(w,L,k,F,G,ut),A.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(w,L,k,F,A,ut),G.transparent===!0&&G.side===Ys&&G.forceSinglePass===!1?(G.side=En,G.needsUpdate=!0,w.renderBufferDirect(k,L,F,G,A,ut),G.side=qs,G.needsUpdate=!0,w.renderBufferDirect(k,L,F,G,A,ut),G.side=Ys):w.renderBufferDirect(k,L,F,G,A,ut),A.onAfterRender(w,L,k,F,G,ut)}function sx(A){let L=0;for(let k of A)k.texture!==null&&L++;return L}function Su(A,L,k){L.isScene!==!0&&(L=fi);let F=Ct.get(A),G=T.state.lights,ut=T.state.shadowsArray,St=G.state.version,ct=Q.getParameters(A,G.state,ut,L,k,T.state.lightProbeGridArray),_t=Q.getProgramCacheKey(ct),Et=F.programs;F.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?L.environment:null,F.fog=L.fog;let Ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;F.envMap=C.get(A.envMap||F.environment,Ot),F.envMapRotation=F.environment!==null&&A.envMap===null?L.environmentRotation:A.envMapRotation,Et===void 0&&(A.addEventListener("dispose",Vt),Et=new Map,F.programs=Et,F.programVariants=new Map);let jt=Et.get(_t);if(jt!==void 0){if(F.currentProgram===jt&&F.lightsStateVersion===St)return ax(A,ct),jt}else ct.uniforms=Q.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,k,ct),A.onBeforeCompile(ct,w),jt=Q.acquireProgram(ct,_t),Et.set(_t,jt),F.uniforms=ct.uniforms;let bt=F.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(bt.clippingPlanes=J.uniform),ax(A,ct),F.needsLights=Pw(A),F.lightsStateVersion=St,F.needsLights&&(bt.ambientLightColor.value=G.state.ambient,bt.sunLights.value=G.state.sun,bt.sunLightShadows.value=G.state.sunShadow,bt.directionalLights.value=G.state.directional,bt.directionalLightShadows.value=G.state.directionalShadow,bt.spotLights.value=G.state.spot,bt.spotLightShadows.value=G.state.spotShadow,bt.rectAreaLights.value=G.state.rectArea,bt.ltc_1.value=G.state.rectAreaLTC1,bt.ltc_2.value=G.state.rectAreaLTC2,bt.pointLights.value=G.state.point,bt.pointLightShadows.value=G.state.pointShadow,bt.hemisphereLights.value=G.state.hemi,bt.sunShadowMatrix.value=G.state.sunShadowMatrix,bt.sunShadowCascade.value=G.state.sunShadowCascade,bt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,bt.spotLightMatrix.value=G.state.spotLightMatrix,bt.spotLightMap.value=G.state.spotLightMap,bt.pointShadowMatrix.value=G.state.pointShadowMatrix),F.numLightProbeGrids=sx(T.state.lightProbeGridArray),F.currentProgram=jt,F.uniformsList=null,jt}function Ow(A,L,k,F,G){let ut=Ct.get(A),St=ut.currentProgram.id+","+F+","+G,ct=ut.programVariants.get(St);return ct===void 0?(ct=Su(A,L,k),ut.programVariants.set(St,ct)):(ut.currentProgram=ct,ut.uniformsList=null,ut.outputColorSpace=F,ut.toneMapping=G),ct}function rx(A){if(A.uniformsList===null){let L=A.currentProgram.getUniforms();A.uniformsList=ou.seqWithValue(L.seq,A.uniforms)}return A.uniformsList}function ax(A,L){let k=Ct.get(A);k.outputColorSpace=L.outputColorSpace,k.batching=L.batching,k.batchingColor=L.batchingColor,k.instancing=L.instancing,k.instancingColor=L.instancingColor,k.instancingMorph=L.instancingMorph,k.skinning=L.skinning,k.morphTargets=L.morphTargets,k.morphNormals=L.morphNormals,k.morphColors=L.morphColors,k.morphTargetsCount=L.morphTargetsCount,k.numClippingPlanes=L.numClippingPlanes,k.numIntersection=L.numClipIntersection,k.vertexAlphas=L.vertexAlphas,k.vertexTangents=L.vertexTangents,k.toneMapping=L.toneMapping}function Uw(A,L,k,F,G){L.isScene!==!0&&(L=fi),Pt.resetTextureUnits();let ut=L.fog,St=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?L.environment:null,ct=K===null?w.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:te.workingColorSpace,_t=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Et=C.get(F.envMap||St,_t),Ot=F.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,jt=!!k.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),bt=!!k.morphAttributes.position,qt=!!k.morphAttributes.normal,Ve=!!k.morphAttributes.color,xe=Zs;F.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(xe=w.toneMapping);let ge=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Rn=ge!==void 0?ge.length:0,Mt=Ct.get(F),Gn=T.state.lights;if(Ge===!0&&(Ui===!0||A!==$)){let Ae=A===$&&F.id===W;J.setState(F,A,Ae)}let se=!1,Ha=!1;F.version===Mt.__version?Mt.needsLights&&Mt.lightsStateVersion!==Gn.state.version||G.isBatchedMesh&&Mt.batching===!1||!G.isBatchedMesh&&Mt.batching===!0||G.isBatchedMesh&&Mt.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Mt.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Mt.instancing===!1||!G.isInstancedMesh&&Mt.instancing===!0||G.isSkinnedMesh&&Mt.skinning===!1||!G.isSkinnedMesh&&Mt.skinning===!0||G.isInstancedMesh&&Mt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Mt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Mt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Mt.instancingMorph===!1&&G.morphTexture!==null||Mt.envMap!==Et||F.fog===!0&&Mt.fog!==ut||Mt.numClippingPlanes!==void 0&&(Mt.numClippingPlanes!==J.numPlanes||Mt.numIntersection!==J.numIntersection)||Mt.vertexAlphas!==Ot||Mt.vertexTangents!==jt||Mt.morphTargets!==bt||Mt.morphNormals!==qt||Mt.morphColors!==Ve||Mt.morphTargetsCount!==Rn||Mt.numLightProbeGrids!==sx(T.state.lightProbeGridArray)?se=!0:(Mt.outputColorSpace!==ct||Mt.toneMapping!==xe)&&(Ha=!0):(se=!0,Mt.__version=F.version);let Cn=Mt.currentProgram;(se===!0||Ha===!0)&&(Cn=Ha===!0?Ow(F,L,G,ct,xe):Su(F,L,G),I&&F.isNodeMaterial&&I.onUpdateProgram(F,Cn,Mt));let Dh=!1,Pr=!1,Ga=!1,ne=Cn.getUniforms(),hn=Mt.uniforms;if(ot.useProgram(Cn.program)&&(Dh=!0,Pr=!0,Ga=!0),F.id!==W&&(W=F.id,Pr=!0),Dh||$!==A){ot.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ne.setValue(U,"projectionMatrix",A.projectionMatrix),ne.setValue(U,"viewMatrix",A.matrixWorldInverse);let nn=ne.map.cameraPosition;nn!==void 0&&nn.setValue(U,es.setFromMatrixPosition(A.matrixWorld)),Ne.logarithmicDepthBuffer&&ne.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ne.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),$!==A&&($=A,Pr=!0,Ga=!0)}if(Mt.needsLights&&(Gn.state.sunShadowMap.length>0&&ne.setValue(U,"sunShadowMap",Gn.state.sunShadowMap,Pt),Gn.state.directionalShadowMap.length>0&&ne.setValue(U,"directionalShadowMap",Gn.state.directionalShadowMap,Pt),Gn.state.spotShadowMap.length>0&&ne.setValue(U,"spotShadowMap",Gn.state.spotShadowMap,Pt),Gn.state.pointShadowMap.length>0&&ne.setValue(U,"pointShadowMap",Gn.state.pointShadowMap,Pt)),G.isSkinnedMesh){ne.setOptional(U,G,"bindMatrix"),ne.setOptional(U,G,"bindMatrixInverse");let Ae=G.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),ne.setValue(U,"boneTexture",Ae.boneTexture,Pt))}G.isBatchedMesh&&(ne.setOptional(U,G,"batchingTexture"),ne.setValue(U,"batchingTexture",G._matricesTexture,Pt),ne.setOptional(U,G,"batchingIdTexture"),ne.setValue(U,"batchingIdTexture",G._indirectTexture,Pt),ne.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&ne.setValue(U,"batchingColorTexture",G._colorsTexture,Pt));let is=k.morphAttributes;if((is.position!==void 0||is.normal!==void 0||is.color!==void 0)&&D.update(G,k,Cn),(Pr||Mt.receiveShadow!==G.receiveShadow)&&(Mt.receiveShadow=G.receiveShadow,ne.setValue(U,"receiveShadow",G.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&L.environment!==null&&(hn.envMapIntensity.value=L.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=jU()),Pr){if(ne.setValue(U,"toneMappingExposure",w.toneMappingExposure),Mt.needsLights&&Iw(hn,Ga),ut&&F.fog===!0&&st.refreshFogUniforms(hn,ut),st.refreshMaterialUniforms(hn,F,gt,At,T.state.transmissionRenderTarget[A.id]),Mt.needsLights&&Mt.numLightProbeGrids>0){let Ae=S,nn=0;for(let vs of T.state.lightProbeGridArray)vs.texture!==null&&(Ae.textures[nn]=vs.texture,Ae.min[nn]=vs.boundingBox.min,Ae.max[nn]=vs.boundingBox.max,Ae.resolution[nn]=vs.resolution,Ae.intensity[nn]=vs.intensity,nn++);for(let vs in Ae)Ae[vs].length=nn;hn.probesSH.value=Ae.textures,hn.probesMin.value=Ae.min,hn.probesMax.value=Ae.max,hn.probesResolution.value=Ae.resolution,hn.probesIntensity.value=Ae.intensity}ou.upload(U,rx(Mt),hn,Pt)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(ou.upload(U,rx(Mt),hn,Pt),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ne.setValue(U,"center",G.center),ne.setValue(U,"modelViewMatrix",G.modelViewMatrix),ne.setValue(U,"normalMatrix",G.normalMatrix),ne.setValue(U,"modelMatrix",G.matrixWorld),F.uniformsGroups!==void 0){let Ae=F.uniformsGroups;for(let nn=0,vs=Ae.length;nn<vs;nn++){let lx=Ae[nn];dt.update(lx,Cn),dt.bind(lx,Cn)}}return Cn}function Iw(A,L){A.ambientLightColor.needsUpdate=L,A.sunLights.needsUpdate=L,A.sunLightShadows.needsUpdate=L,A.directionalLights.needsUpdate=L,A.directionalLightShadows.needsUpdate=L,A.pointLights.needsUpdate=L,A.pointLightShadows.needsUpdate=L,A.spotLights.needsUpdate=L,A.spotLightShadows.needsUpdate=L,A.rectAreaLights.needsUpdate=L,A.hemisphereLights.needsUpdate=L}function Pw(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(A,L,k){let F=Ct.get(A);F.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Ct.get(A.texture).__webglTexture=L,Ct.get(A.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:k,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,L){let k=Ct.get(A);k.__webglFramebuffer=L,k.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(A,L=0,k=0){K=A,X=L,B=k;let F=null,G=!1,ut=!1;if(A){let ct=Ct.get(A);if(ct.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(U.FRAMEBUFFER,ct.__webglFramebuffer),ft.copy(A.viewport),vt.copy(A.scissor),Gt=A.scissorTest,ot.viewport(ft),ot.scissor(vt),ot.setScissorTest(Gt),W=-1;return}else if(ct.__webglFramebuffer===void 0)Pt.setupRenderTarget(A);else if(ct.__hasExternalTextures)Pt.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ot=A.depthTexture;if(ct.__boundDepthTexture!==Ot){if(Ot!==null&&Ct.has(Ot)&&(A.width!==Ot.image.width||A.height!==Ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(A)}}let _t=A.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ut=!0);let Et=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Et[L])?F=Et[L][k]:F=Et[L],G=!0):A.samples>0&&Pt.useMultisampledRTT(A)===!1?F=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Et)?F=Et[k]:F=Et,ft.copy(A.viewport),vt.copy(A.scissor),Gt=A.scissorTest}else ft.copy(Rt).multiplyScalar(gt).round(),vt.copy(ue).multiplyScalar(gt).round(),Gt=Re;if(k!==0&&(F=N),ot.bindFramebuffer(U.FRAMEBUFFER,F)&&ot.drawBuffers(A,F),ot.viewport(ft),ot.scissor(vt),ot.setScissorTest(Gt),G){let ct=Ct.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,ct.__webglTexture,k)}else if(ut){let ct=L;for(let _t=0;_t<A.textures.length;_t++){let Et=Ct.get(A.textures[_t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_t,Et.__webglTexture,k,ct)}}else if(A!==null&&k!==0){let ct=Ct.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ct.__webglTexture,k)}W=-1};function ox(A){let L=Ct.get(A);return(L.__readFormat!==A.format||L.__readType!==A.type)&&(L.__readFormat=A.format,L.__readType=A.type,L.__formatReadable=Ne.textureFormatReadable(A.format),L.__typeReadable=Ne.textureTypeReadable(A.type)),L}this.readRenderTargetPixels=function(A,L,k,F,G,ut,St,ct=0){if(!(A&&A.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t){let Et=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,_t);try{let Ot=A.textures[ct],jt=Ot.format,bt=Ot.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ct);let qt=ox(Ot);if(qt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=A.width-F&&k>=0&&k<=A.height-G&&U.readPixels(L,k,F,G,it.convert(jt),it.convert(bt),ut)}finally{ot.bindFramebuffer(U.READ_FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(A,L,k,F,G,ut,St,ct=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&St!==void 0&&(_t=_t[St]),Array.isArray(_t)&&(_t=_t[0]),_t)if(L>=0&&L<=A.width-F&&k>=0&&k<=A.height-G){let Et=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,_t);let Ot=A.textures[ct],jt=Ot.format,bt=Ot.type;A.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ct);let qt=ox(Ot);if(qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.bufferData(U.PIXEL_PACK_BUFFER,ut.byteLength,U.STREAM_READ),U.readPixels(L,k,F,G,it.convert(jt),it.convert(bt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(U.READ_FRAMEBUFFER,Et);let xe=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await FE(U,xe,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ut),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(Ve),U.deleteSync(xe),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,L=null,k=0){let F=Math.pow(2,-k),G=Math.floor(A.image.width*F),ut=Math.floor(A.image.height*F),St=L!==null?L.x:0,ct=L!==null?L.y:0;Pt.setTexture2D(A,0),ot.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,k,0,0,St,ct,G,ut),ot.unbindTexture()},this.copyTextureToTexture=function(A,L,k=null,F=null,G=0,ut=0){let St,ct,_t,Et,Ot,jt,bt,qt,Ve,xe=A.isCompressedTexture?A.mipmaps[ut]:A.image;if(k!==null)St=k.max.x-k.min.x,ct=k.max.y-k.min.y,_t=k.isBox3?k.max.z-k.min.z:1,Et=k.min.x,Ot=k.min.y,jt=k.isBox3?k.min.z:0;else{let ne=Math.pow(2,-G);St=Math.floor(A.width*ne),ct=Math.floor(A.height*ne),A.isDataArrayTexture?_t=xe.depth:A.isData3DTexture?_t=Math.floor(xe.depth*ne):_t=1,Et=0,Ot=0,jt=0}F!==null?(bt=F.x,qt=F.y,Ve=F.z):(bt=0,qt=0,Ve=0);let ge=it.convert(L.format),Rn=it.convert(L.type),Mt;L.isData3DTexture?(Pt.setTexture3D(L,0),Mt=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Pt.setTexture2DArray(L,0),Mt=U.TEXTURE_2D_ARRAY):(Pt.setTexture2D(L,0),Mt=U.TEXTURE_2D),ot.activeTexture(U.TEXTURE0),ot.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),ot.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),ot.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let Gn=ot.getParameter(U.UNPACK_ROW_LENGTH),se=ot.getParameter(U.UNPACK_IMAGE_HEIGHT),Ha=ot.getParameter(U.UNPACK_SKIP_PIXELS),Cn=ot.getParameter(U.UNPACK_SKIP_ROWS),Dh=ot.getParameter(U.UNPACK_SKIP_IMAGES);ot.pixelStorei(U.UNPACK_ROW_LENGTH,xe.width),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xe.height),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,Et),ot.pixelStorei(U.UNPACK_SKIP_ROWS,Ot),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,jt);let Pr=A.isDataArrayTexture||A.isData3DTexture,Ga=L.isDataArrayTexture||L.isData3DTexture;if(A.isDepthTexture){let ne=Ct.get(A),hn=Ct.get(L),is=Ct.get(ne.__renderTarget),Ae=Ct.get(hn.__renderTarget);ot.bindFramebuffer(U.READ_FRAMEBUFFER,is.__webglFramebuffer),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let nn=0;nn<_t;nn++)Pr&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,G,jt+nn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ct.get(L).__webglTexture,ut,Ve+nn)),U.blitFramebuffer(Et,Ot,Et+St,Ot+ct,bt,qt,bt+St,qt+ct,U.DEPTH_BUFFER_BIT,U.NEAREST);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||A.isRenderTargetTexture||Ct.has(A)){let ne=Ct.get(A),hn=Ct.get(L);ot.bindFramebuffer(U.READ_FRAMEBUFFER,P),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,H);for(let is=0;is<_t;is++)Pr?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ne.__webglTexture,G,jt+is):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ne.__webglTexture,G),Ga?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,hn.__webglTexture,ut,Ve+is):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,hn.__webglTexture,ut),G!==0?U.blitFramebuffer(Et,Ot,Et+St,Ot+ct,bt,qt,bt+St,qt+ct,U.COLOR_BUFFER_BIT,U.NEAREST):Ga?U.copyTexSubImage3D(Mt,ut,bt,qt,Ve+is,Et,Ot,St,ct):U.copyTexSubImage2D(Mt,ut,bt,qt,Et,Ot,St,ct);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ga?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Mt,ut,bt,qt,Ve,St,ct,_t,ge,Rn,xe.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(Mt,ut,bt,qt,Ve,xe.width,xe.height,_t,ge,xe.data):U.texSubImage3D(Mt,ut,bt,qt,Ve,St,ct,_t,ge,Rn,xe):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ut,bt,qt,St,ct,ge,Rn,xe.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ut,bt,qt,xe.width,xe.height,ge,xe.data):U.texSubImage2D(U.TEXTURE_2D,ut,bt,qt,St,ct,ge,Rn,xe);ot.pixelStorei(U.UNPACK_ROW_LENGTH,Gn),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,se),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,Ha),ot.pixelStorei(U.UNPACK_SKIP_ROWS,Cn),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,Dh),ut===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(Mt),ot.unbindTexture()},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&Pt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Pt.setTextureCube(A,0):A.isData3DTexture?Pt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Pt.setTexture2DArray(A,0):Pt.setTexture2D(A,0),ot.unbindTexture()},this.resetState=function(){X=0,B=0,K=null,ot.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let n=this.getContext();n.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),n.unpackColorSpace=te._getUnpackColorSpace()}};function Nr(e){if(e===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}function OA(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var ci={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},vh={duration:.5,overwrite:!1,delay:0},My,An,Ie,ji=1e8,me=1/ji,py=Math.PI*2,tI=py/4,eI=0,UA=Math.sqrt,nI=Math.cos,iI=Math.sin,cn=function(t){return typeof t=="string"},We=function(t){return typeof t=="function"},Or=function(t){return typeof t=="number"},Am=function(t){return typeof t>"u"},tr=function(t){return typeof t=="object"},ui=function(t){return t!==!1},by=function(){return typeof window<"u"},mm=function(t){return We(t)||cn(t)},IA=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},zn=Array.isArray,sI=/random\([^)]+\)/g,rI=/,\s*/g,EA=/(?:-?\.?\d|\.)+/gi,Ty=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,wo=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,oy=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Ey=/[+-]=-?[.\d]+/,aI=/[^,'"\[\]\s]+/gi,oI=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Fe,js,my,Ay,Di={},ym={},PA,BA=function(t){return(ym=hu(t,Di))&&Fn},wm=function(t,n){return console.warn("Invalid property",t,"set to",n,"Missing plugin? gsap.registerPlugin()")},yh=function(t,n){return!n&&console.warn(t)},zA=function(t,n){return t&&(Di[t]=n)&&ym&&(ym[t]=n)||Di},xh=function(){return 0},lI={suppressEvents:!0,isStart:!0,kill:!1},gm={suppressEvents:!0,kill:!1},uI={suppressEvents:!0},wy={},wa=[],gy={},FA,oi={},ly={},AA=30,_m=[],Ry="",Cy=function(t){var n=t[0],i,s;if(tr(n)||We(n)||(t=[t]),!(i=(n._gsap||{}).harness)){for(s=_m.length;s--&&!_m[s].targetTest(n););i=_m[s]}for(s=t.length;s--;)t[s]&&(t[s]._gsap||(t[s]._gsap=new Oy(t[s],i)))||t.splice(s,1);return t},Ra=function(t){return t._gsap||Cy($i(t))[0]._gsap},Dy=function(t,n,i){return(i=t[n])&&We(i)?t[n]():Am(i)&&t.getAttribute&&t.getAttribute(n)||i},Qn=function(t,n){return(t=t.split(",")).forEach(n)||t},qe=function(t){return Math.round(t*1e5)/1e5||0},ze=function(t){return Math.round(t*1e7)/1e7||0},Ro=function(t,n){var i=n.charAt(0),s=parseFloat(n.substr(2));return t=parseFloat(t),i==="+"?t+s:i==="-"?t-s:i==="*"?t*s:t/s},cI=function(t,n){for(var i=n.length,s=0;t.indexOf(n[s])<0&&++s<i;);return s<i},xm=function(){var t=wa.length,n=wa.slice(0),i,s;for(gy={},wa.length=0,i=0;i<t;i++)s=n[i],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},Ny=function(t){return!!(t._initted||t._startAt||t.add)},HA=function(t,n,i,s){wa.length&&!An&&xm(),t.render(n,i,s||!!(An&&n<0&&Ny(t))),wa.length&&!An&&xm()},GA=function(t){var n=parseFloat(t);return(n||n===0)&&(t+"").match(aI).length<2?n:cn(t)?t.trim():t},VA=function(t){return t},Ni=function(t,n){for(var i in n)i in t||(t[i]=n[i]);return t},hI=function(t){return function(n,i){for(var s in i)s in n||s==="duration"&&t||s==="ease"||(n[s]=i[s])}},hu=function(t,n){for(var i in n)t[i]=n[i];return t},wA=function e(t,n){for(var i in n)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(t[i]=tr(n[i])?e(t[i]||(t[i]={}),n[i]):n[i]);return t},Sm=function(t,n){var i={},s;for(s in t)s in n||(i[s]=t[s]);return i},mh=function(t){var n=t.parent||Fe,i=t.keyframes?hI(zn(t.keyframes)):Ni;if(ui(t.inherit))for(;n;)i(t,n.vars.defaults),n=n.parent||n._dp;return t},fI=function(t,n){for(var i=t.length,s=i===n.length;s&&i--&&t[i]===n[i];);return i<0},kA=function(t,n,i,s,r){i===void 0&&(i="_first"),s===void 0&&(s="_last");var a=t[s],o;if(r)for(o=n[r];a&&a[r]>o;)a=a._prev;return a?(n._next=a._next,a._next=n):(n._next=t[i],t[i]=n),n._next?n._next._prev=n:t[s]=n,n._prev=a,n.parent=n._dp=t,n},Rm=function(t,n,i,s){i===void 0&&(i="_first"),s===void 0&&(s="_last");var r=n._prev,a=n._next;r?r._next=a:t[i]===n&&(t[i]=a),a?a._prev=r:t[s]===n&&(t[s]=r),n._next=n._prev=n.parent=null},Ca=function(t,n){t.parent&&(!n||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0},To=function(t,n){if(t&&(!n||n._end>t._dur||n._start<0))for(var i=t;i;)i._dirty=1,i=i.parent;return t},dI=function(t){for(var n=t.parent;n&&n.parent;)n._dirty=1,n.totalDuration(),n=n.parent;return t},_y=function(t,n,i,s){return t._startAt&&(An?t._startAt.revert(gm):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(n,!0,s))},pI=function e(t){return!t||t._ts&&e(t.parent)},RA=function(t){return t._repeat?fu(t._tTime,t=t.duration()+t._rDelay)*t:0},fu=function(t,n){var i=Math.floor(t=ze(t/n));return t&&i===t?i-1:i},Mm=function(t,n){return(t-n._start)*n._ts+(n._ts>=0?0:n._dirty?n.totalDuration():n._tDur)},Cm=function(t){return t._end=ze(t._start+(t._tDur/Math.abs(t._ts||t._rts||me)||0))},Dm=function(t,n){var i=t._dp;return i&&i.smoothChildTiming&&t._ts&&(t._start=ze(i._time-(t._ts>0?n/t._ts:((t._dirty?t.totalDuration():t._tDur)-n)/-t._ts)),Cm(t),i._dirty||To(i,t)),t},XA=function(t,n){var i;if((n._time||!n._dur&&n._initted||n._start<t._time&&(n._dur||!n.add))&&(i=Mm(t.rawTime(),n),(!n._dur||Th(0,n.totalDuration(),i)-n._tTime>me)&&n.render(i,!0)),To(t,n)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(i=t;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;t._zTime=-me}},$s=function(t,n,i,s){return n.parent&&Ca(n),n._start=ze((Or(i)?i:!i&&bm(n)&&(!t._last||t._last._start>=t._time)?t._last?t._last._start:t._time:i||t!==Fe?Qi(t,i,n):t._time)+n._delay),n._end=ze(n._start+(n.totalDuration()/Math.abs(n.timeScale())||0)),kA(t,n,"_first","_last",t._sort?"_start":0),bm(n)||(t._recent=n),s||XA(t,n),t._ts<0&&Dm(t,t._tTime),t},WA=function(t,n){return(Di.ScrollTrigger||wm("scrollTrigger",n))&&Di.ScrollTrigger.create(n,t)},qA=function(t,n,i,s,r){if(Py(t,n,r),!t._initted)return 1;if(!i&&t._pt&&!An&&(t._dur&&t.vars.lazy!==!1||!t._dur&&t.vars.lazy)&&FA!==li.frame)return wa.push(t),t._lazy=[r,s],1},mI=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},bm=function(t){var n=t.data;return n==="isFromStart"||n==="isStart"},gI=function(t,n,i,s){var r=t.ratio,a=n<0||!n&&(!t._start&&mI(t)&&!(!t._initted&&bm(t))||(t._ts<0||t._dp._ts<0)&&!bm(t))?0:1,o=t._rDelay,l=0,u,c,f;if(o&&t._repeat&&(l=Th(0,t._tDur,n),c=fu(l,o),t._yoyo&&c&1&&(a=1-a),c!==fu(t._tTime,o)&&(r=1-a,t.vars.repeatRefresh&&t._initted&&t.invalidate())),a!==r||An||s||t._zTime===me||!n&&t._zTime){if(!t._initted&&qA(t,n,s,i,l))return;for(f=t._zTime,t._zTime=n||(i?me:0),i||(i=n&&!f),t.ratio=a,t._from&&(a=1-a),t._time=0,t._tTime=l,u=t._pt;u;)u.r(a,u.d),u=u._next;n<0&&_y(t,n,i,!0),t._onUpdate&&!i&&Ci(t,"onUpdate"),l&&t._repeat&&!i&&t.parent&&Ci(t,"onRepeat"),(n>=t._tDur||n<0)&&t.ratio===a&&(a&&Ca(t,1),!i&&!An&&(Ci(t,a?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=n)},_I=function(t,n,i){var s;if(i>n)for(s=t._first;s&&s._start<=i;){if(s.data==="isPause"&&s._start>n)return s;s=s._next}else for(s=t._last;s&&s._start>=i;){if(s.data==="isPause"&&s._start<n)return s;s=s._prev}},du=function(t,n,i,s){var r=t._repeat,a=ze(n)||0,o=t._tTime/t._tDur;return o&&!s&&(t._time*=a/t._dur),t._dur=a,t._tDur=r?r<0?1e10:ze(a*(r+1)+t._rDelay*r):a,o>0&&!s&&Dm(t,t._tTime=t._tDur*o),t.parent&&Cm(t),i||To(t.parent,t),t},CA=function(t){return t instanceof Bn?To(t):du(t,t._dur)},vI={_start:0,endTime:xh,totalDuration:xh},Qi=function e(t,n,i){var s=t.labels,r=t._recent||vI,a=t.duration()>=ji?r.endTime(!1):t._dur,o,l,u;return cn(n)&&(isNaN(n)||n in s)?(l=n.charAt(0),u=n.substr(-1)==="%",o=n.indexOf("="),l==="<"||l===">"?(o>=0&&(n=n.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(n.substr(1))||0)*(u?(o<0?r:i).totalDuration()/100:1)):o<0?(n in s||(s[n]=a),s[n]):(l=parseFloat(n.charAt(o-1)+n.substr(o+1)),u&&i&&(l=l/100*(zn(i)?i[0]:i).totalDuration()),o>1?e(t,n.substr(0,o-1),i)+l:a+l)):n==null?a:+n},gh=function(t,n,i){var s=Or(n[1]),r=(s?2:1)+(t<2?0:1),a=n[r],o,l;if(s&&(a.duration=n[1]),a.parent=i,t){for(o=a,l=i;l&&!("immediateRender"in o);)o=l.vars.defaults||{},l=ui(l.vars.inherit)&&l.parent;a.immediateRender=ui(o.immediateRender),t<2?a.runBackwards=1:a.startAt=n[r-1]}return new Ze(n[0],a,n[r+1])},Da=function(t,n){return t||t===0?n(t):n},Th=function(t,n,i){return i<t?t:i>n?n:i},wn=function(t,n){return!cn(t)||!(n=oI.exec(t))?"":n[1]},yI=function(t,n,i){return Da(i,function(s){return Th(t,n,s)})},vy=[].slice,YA=function(t,n){return t&&tr(t)&&"length"in t&&(!n&&!t.length||t.length-1 in t&&tr(t[0]))&&!t.nodeType&&t!==js},xI=function(t,n,i){return i===void 0&&(i=[]),t.forEach(function(s){var r;return cn(s)&&!n||YA(s,1)?(r=i).push.apply(r,$i(s)):i.push(s)})||i},$i=function(t,n,i){return Ie&&!n&&Ie.selector?Ie.selector(t):cn(t)&&!i&&(my||!pu())?vy.call((n||Ay).querySelectorAll(t),0):zn(t)?xI(t,i):YA(t)?vy.call(t,0):t?[t]:[]},yy=function(t){return t=$i(t)[0]||yh("Invalid scope")||{},function(n){var i=t.current||t.nativeElement||t;return $i(n,i.querySelectorAll?i:i===t?yh("Invalid scope")||Ay.createElement("div"):t)}},ZA=function(t){return t.sort(function(){return .5-Math.random()})},JA=function(t){if(We(t))return t;var n=tr(t)?t:{each:t},i=Eo(n.ease),s=n.from||0,r=parseFloat(n.base)||0,a={},o=s>0&&s<1,l=isNaN(s)||o,u=n.axis,c=s,f=s;return cn(s)?c=f={center:.5,edges:.5,end:1}[s]||0:!o&&l&&(c=s[0],f=s[1]),function(h,d,v){var y=(v||n).length,_=a[y],p,m,x,S,b,T,g,M,R;if(!_){if(R=n.grid==="auto"?0:(n.grid||[1,ji])[1],!R){for(g=-ji;g<(g=v[R++].getBoundingClientRect().left)&&R<y;);R<y&&R--}for(_=a[y]=[],p=l?Math.min(R,y)*c-.5:s%R,m=R===ji?0:l?y*f/R-.5:s/R|0,g=0,M=ji,T=0;T<y;T++)x=T%R-p,S=m-(T/R|0),_[T]=b=u?Math.abs(u==="y"?S:x):UA(x*x+S*S),b>g&&(g=b),b<M&&(M=b);s==="random"&&ZA(_),_.max=g-M,_.min=M,_.v=y=(parseFloat(n.amount)||parseFloat(n.each)*(R>y?y-1:u?u==="y"?y/R:R:Math.max(R,y/R))||0)*(s==="edges"?-1:1),_.b=y<0?r-y:r,_.u=wn(n.amount||n.each)||0,i=i&&y<0?OI(i):i}return y=(_[h]-_.min)/_.max||0,ze(_.b+(i?i(y):y)*_.v)+_.u}},xy=function(t){var n=Math.pow(10,((t+"").split(".")[1]||"").length);return function(i){var s=ze(Math.round(parseFloat(i)/t)*t*n);return(s-s%1)/n+(Or(i)?0:wn(i))}},KA=function(t,n){var i=zn(t),s,r;return!i&&tr(t)&&(s=i=t.radius||ji,t.values?(t=$i(t.values),(r=!Or(t[0]))&&(s*=s)):t=xy(t.increment)),Da(n,i?We(t)?function(a){return r=t(a),Math.abs(r-a)<=s?r:a}:function(a){for(var o=parseFloat(r?a.x:a),l=parseFloat(r?a.y:0),u=ji,c=0,f=t.length,h,d;f--;)r?(h=t[f].x-o,d=t[f].y-l,h=h*h+d*d):h=Math.abs(t[f]-o),h<u&&(u=h,c=f);return c=!s||u<=s?t[c]:a,r||c===a||Or(a)?c:c+wn(a)}:xy(t))},QA=function(t,n,i,s){return Da(zn(t)?!n:i===!0?!!(i=0):!s,function(){return zn(t)?t[~~(Math.random()*t.length)]:(i=i||1e-5)&&(s=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((t-i/2+Math.random()*(n-t+i*.99))/i)*i*s)/s})},SI=function(){for(var t=arguments.length,n=new Array(t),i=0;i<t;i++)n[i]=arguments[i];return function(s){return n.reduce(function(r,a){return a(r)},s)}},MI=function(t,n){return function(i){return t(parseFloat(i))+(n||wn(i))}},bI=function(t,n,i){return $A(t,n,0,1,i)},jA=function(t,n,i){return Da(i,function(s){return t[~~n(s)]})},TI=function e(t,n,i){var s=n-t;return zn(t)?jA(t,e(0,t.length),n):Da(i,function(r){return(s+(r-t)%s)%s+t})},EI=function e(t,n,i){var s=n-t,r=s*2;return zn(t)?jA(t,e(0,t.length-1),n):Da(i,function(a){return a=(r+(a-t)%r)%r||0,t+(a>s?r-a:a)})},mu=function(t){return t.replace(sI,function(n){var i=n.indexOf("[")+1,s=n.substring(i||7,i?n.indexOf("]"):n.length-1).split(rI);return QA(i?s:+s[0],i?0:+s[1],+s[2]||1e-5)})},$A=function(t,n,i,s,r){var a=n-t,o=s-i;return Da(r,function(l){return i+((l-t)/a*o||0)})},AI=function e(t,n,i,s){var r=isNaN(t+n)?0:function(d){return(1-d)*t+d*n};if(!r){var a=cn(t),o={},l,u,c,f,h;if(i===!0&&(s=1)&&(i=null),a)t={p:t},n={p:n};else if(zn(t)&&!zn(n)){for(c=[],f=t.length,h=f-2,u=1;u<f;u++)c.push(e(t[u-1],t[u]));f--,r=function(v){v*=f;var y=Math.min(h,~~v);return c[y](v-y)},i=n}else s||(t=hu(zn(t)?[]:{},t));if(!c){for(l in n)Uy.call(o,t,l,"get",n[l]);r=function(v){return Fy(v,o)||(a?t.p:t)}}}return Da(i,r)},DA=function(t,n,i){var s=t.labels,r=ji,a,o,l;for(a in s)o=s[a]-n,o<0==!!i&&o&&r>(o=Math.abs(o))&&(l=a,r=o);return l},Ci=function(t,n,i){var s=t.vars,r=s[n],a=Ie,o=t._ctx,l,u,c;if(r)return l=s[n+"Params"],u=s.callbackScope||t,i&&wa.length&&xm(),o&&(Ie=o),c=l?r.apply(u,l):r.call(u),Ie=a,c},dh=function(t){return Ca(t),t.scrollTrigger&&t.scrollTrigger.kill(!!An),t.progress()<1&&Ci(t,"onInterrupt"),t},cu,tw=[],ew=function(t){if(t)if(t=!t.name&&t.default||t,by()||t.headless){var n=t.name,i=We(t),s=n&&!i&&t.init?function(){this._props=[]}:t,r={init:xh,render:Fy,add:Uy,kill:kI,modifier:VI,rawVars:0},a={targetTest:0,get:0,getSetter:Nm,aliases:{},register:0};if(pu(),t!==s){if(oi[n])return;Ni(s,Ni(Sm(t,r),a)),hu(s.prototype,hu(r,Sm(t,a))),oi[s.prop=n]=s,t.targetTest&&(_m.push(s),wy[n]=1),n=(n==="css"?"CSS":n.charAt(0).toUpperCase()+n.substr(1))+"Plugin"}zA(n,s),t.register&&t.register(Fn,s,jn)}else tw.push(t)},ye=255,ph={aqua:[0,ye,ye],lime:[0,ye,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,ye],navy:[0,0,128],white:[ye,ye,ye],olive:[128,128,0],yellow:[ye,ye,0],orange:[ye,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[ye,0,0],pink:[ye,192,203],cyan:[0,ye,ye],transparent:[ye,ye,ye,0]},uy=function(t,n,i){return t+=t<0?1:t>1?-1:0,(t*6<1?n+(i-n)*t*6:t<.5?i:t*3<2?n+(i-n)*(2/3-t)*6:n)*ye+.5|0},nw=function(t,n,i){var s=t?Or(t)?[t>>16,t>>8&ye,t&ye]:0:ph.black,r,a,o,l,u,c,f,h,d,v;if(!s){if(t.substr(-1)===","&&(t=t.substr(0,t.length-1)),ph[t])s=ph[t];else if(t.charAt(0)==="#"){if(t.length<6&&(r=t.charAt(1),a=t.charAt(2),o=t.charAt(3),t="#"+r+r+a+a+o+o+(t.length===5?t.charAt(4)+t.charAt(4):"")),t.length===9)return s=parseInt(t.substr(1,6),16),[s>>16,s>>8&ye,s&ye,parseInt(t.substr(7),16)/255];t=parseInt(t.substr(1),16),s=[t>>16,t>>8&ye,t&ye]}else if(t.substr(0,3)==="hsl"){if(s=v=t.match(EA),!n)l=+s[0]%360/360,u=+s[1]/100,c=+s[2]/100,a=c<=.5?c*(u+1):c+u-c*u,r=c*2-a,s.length>3&&(s[3]*=1),s[0]=uy(l+1/3,r,a),s[1]=uy(l,r,a),s[2]=uy(l-1/3,r,a);else if(~t.indexOf("="))return s=t.match(Ty),i&&s.length<4&&(s[3]=1),s}else s=t.match(EA)||ph.transparent;s=s.map(Number)}return n&&!v&&(r=s[0]/ye,a=s[1]/ye,o=s[2]/ye,f=Math.max(r,a,o),h=Math.min(r,a,o),c=(f+h)/2,f===h?l=u=0:(d=f-h,u=c>.5?d/(2-f-h):d/(f+h),l=f===r?(a-o)/d+(a<o?6:0):f===a?(o-r)/d+2:(r-a)/d+4,l*=60),s[0]=~~(l+.5),s[1]=~~(u*100+.5),s[2]=~~(c*100+.5)),i&&s.length<4&&(s[3]=1),s},iw=function(t){var n=[],i=[],s=-1;return t.split(Lr).forEach(function(r){var a=r.match(wo)||[];n.push.apply(n,a),i.push(s+=a.length+1)}),n.c=i,n},NA=function(t,n,i){var s="",r=(t+s).match(Lr),a=n?"hsla(":"rgba(",o=0,l,u,c,f;if(!r)return t;if(r=r.map(function(h){return(h=nw(h,n,1))&&a+(n?h[0]+","+h[1]+"%,"+h[2]+"%,"+h[3]:h.join(","))+")"}),i&&(c=iw(t),l=i.c,l.join(s)!==c.c.join(s)))for(u=t.replace(Lr,"1").split(wo),f=u.length-1;o<f;o++)s+=u[o]+(~l.indexOf(o)?r.shift()||a+"0,0,0,0)":(c.length?c:r.length?r:i).shift());if(!u)for(u=t.split(Lr),f=u.length-1;o<f;o++)s+=u[o]+r[o];return s+u[f]},Lr=(function(){var e="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",t;for(t in ph)e+="|"+t+"\\b";return new RegExp(e+")","gi")})(),wI=/hsl[a]?\(/,Ly=function(t){var n=t.join(" "),i;if(Lr.lastIndex=0,Lr.test(n))return i=wI.test(n),t[1]=NA(t[1],i),t[0]=NA(t[0],i,iw(t[1])),!0},Sh,li=(function(){var e=Date.now,t=500,n=33,i=e(),s=i,r=1e3/240,a=r,o=[],l,u,c,f,h,d,v=function y(_){var p=e()-s,m=_===!0,x,S,b,T;if((p>t||p<0)&&(i+=p-n),s+=p,b=s-i,x=b-a,(x>0||m)&&(T=++f.frame,h=b-f.time*1e3,f.time=b=b/1e3,a+=x+(x>=r?0:r-x),S=1),m||(l=u(y)),S)for(d=0;d<o.length;d++)o[d](b,h,T,_)};return f={time:0,frame:0,tick:function(){v(!0)},deltaRatio:function(_){return h/(1e3/(_||60))},wake:function(){PA&&(!my&&by()&&(js=my=window,Ay=js.document||{},Di.gsap=Fn,(js.gsapVersions||(js.gsapVersions=[])).push(Fn.version),BA(ym||js.GreenSockGlobals||!js.gsap&&js||{}),tw.forEach(ew)),c=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&f.sleep(),u=c||function(_){return setTimeout(_,a-f.time*1e3+1|0)},Sh=1,v(2))},sleep:function(){(c?cancelAnimationFrame:clearTimeout)(l),Sh=0,u=xh},lagSmoothing:function(_,p){t=_||1/0,n=Math.min(p||33,t)},fps:function(_){r=1e3/(_||240),a=f.time*1e3+r},add:function(_,p,m){var x=p?function(S,b,T,g){_(S,b,T,g),f.remove(x)}:_;return f.remove(_),o[m?"unshift":"push"](x),pu(),x},remove:function(_,p){~(p=o.indexOf(_))&&o.splice(p,1)&&d>=p&&d--},_listeners:o},f})(),pu=function(){return!Sh&&li.wake()},ee={},RI=/^[\d.\-M][\d.\-,\s]/,CI=/["']/g,DI=function(t){for(var n={},i=t.substr(1,t.length-3).split(":"),s=i[0],r=1,a=i.length,o,l,u;r<a;r++)l=i[r],o=r!==a-1?l.lastIndexOf(","):l.length,u=l.substr(0,o),n[s]=isNaN(u)?u.replace(CI,"").trim():+u,s=l.substr(o+1).trim();return n},NI=function(t){var n=t.indexOf("(")+1,i=t.indexOf(")"),s=t.indexOf("(",n);return t.substring(n,~s&&s<i?t.indexOf(")",i+1):i)},LI=function(t){var n=(t+"").split("("),i=ee[n[0]];return i&&n.length>1&&i.config?i.config.apply(null,~t.indexOf("{")?[DI(n[1])]:NI(t).split(",").map(GA)):ee._CE&&RI.test(t)?ee._CE("",t):i},OI=function(t){return function(n){return 1-t(1-n)}},Eo=function(t,n){return t&&(We(t)?t:ee[t]||LI(t))||n},Co=function(t,n,i,s){i===void 0&&(i=function(l){return 1-n(1-l)}),s===void 0&&(s=function(l){return l<.5?n(l*2)/2:1-n((1-l)*2)/2});var r={easeIn:n,easeOut:i,easeInOut:s},a;return Qn(t,function(o){ee[o]=Di[o]=r,ee[a=o.toLowerCase()]=i;for(var l in r)ee[a+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=ee[o+"."+l]=r[l]}),r},sw=function(t){return function(n){return n<.5?(1-t(1-n*2))/2:.5+t((n-.5)*2)/2}},cy=function e(t,n,i){var s=n>=1?n:1,r=(i||(t?.3:.45))/(n<1?n:1),a=r/py*(Math.asin(1/s)||0),o=function(c){return c===1?1:s*Math.pow(2,-10*c)*iI((c-a)*r)+1},l=t==="out"?o:t==="in"?function(u){return 1-o(1-u)}:sw(o);return r=py/r,l.config=function(u,c){return e(t,u,c)},l},hy=function e(t,n){n===void 0&&(n=1.70158);var i=function(a){return a?--a*a*((n+1)*a+n)+1:0},s=t==="out"?i:t==="in"?function(r){return 1-i(1-r)}:sw(i);return s.config=function(r){return e(t,r)},s};Qn("Linear,Quad,Cubic,Quart,Quint,Strong",function(e,t){var n=t<5?t+1:t;Co(e+",Power"+(n-1),t?function(i){return Math.pow(i,n)}:function(i){return i},function(i){return 1-Math.pow(1-i,n)},function(i){return i<.5?Math.pow(i*2,n)/2:1-Math.pow((1-i)*2,n)/2})});ee.Linear.easeNone=ee.none=ee.Linear.easeIn;Co("Elastic",cy("in"),cy("out"),cy());(function(e,t){var n=1/t,i=2*n,s=2.5*n,r=function(o){return o<n?e*o*o:o<i?e*Math.pow(o-1.5/t,2)+.75:o<s?e*(o-=2.25/t)*o+.9375:e*Math.pow(o-2.625/t,2)+.984375};Co("Bounce",function(a){return 1-r(1-a)},r)})(7.5625,2.75);Co("Expo",function(e){return Math.pow(2,10*(e-1))*e+e*e*e*e*e*e*(1-e)});Co("Circ",function(e){return-(UA(1-e*e)-1)});Co("Sine",function(e){return e===1?1:-nI(e*tI)+1});Co("Back",hy("in"),hy("out"),hy());ee.SteppedEase=ee.steps=Di.SteppedEase={config:function(t,n){t===void 0&&(t=1);var i=1/t,s=t+(n?0:1),r=n?1:0,a=1-me;return function(o){return((s*Th(0,a,o)|0)+r)*i}}};vh.ease=ee["quad.out"];Qn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(e){return Ry+=e+","+e+"Params,"});var Oy=function(t,n){this.id=eI++,t._gsap=this,this.target=t,this.harness=n,this.get=n?n.get:Dy,this.set=n?n.getSetter:Nm},Mh=(function(){function e(n){this.vars=n,this._delay=+n.delay||0,(this._repeat=n.repeat===1/0?-2:n.repeat||0)&&(this._rDelay=n.repeatDelay||0,this._yoyo=!!n.yoyo||!!n.yoyoEase),this._ts=1,du(this,+n.duration,1,1),this.data=n.data,Ie&&(this._ctx=Ie,Ie.data.push(this)),Sh||li.wake()}var t=e.prototype;return t.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},t.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},t.totalDuration=function(i){return arguments.length?(this._dirty=0,du(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(i,s){if(pu(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Dm(this,i),!r._dp||r.parent||XA(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&$s(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===me||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),HA(this,i,s)),this},t.time=function(i,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+RA(this))%(this._dur+this._rDelay)||(i?this._dur:0),s):this._time},t.totalProgress=function(i,s){return arguments.length?this.totalTime(this.totalDuration()*i,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(i,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+RA(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},t.iteration=function(i,s){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*r,s):this._repeat?fu(this._tTime,r)+1:1},t.timeScale=function(i,s){if(!arguments.length)return this._rts===-me?0:this._rts;if(this._rts===i)return this;var r=this.parent&&this._ts?Mm(this.parent._time,this):this._tTime,a=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-me?0:this._rts;var o=this.totalDuration();return(a!==this._rts<0||r>0&&r<o)&&this.totalTime(Th(-Math.abs(this._delay),o,r),s!==!1),Cm(this),dI(this)},t.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{pu(),this._ts=this._rts;var s=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==me,a;if(r)for(this._tTime-=me,a=this._first;a;){if(!a._dur&&a._zTime<0&&a._ts&&a._start<=s+me){r=!1;break}a=a._next}this.totalTime(s,r)}return this},t.startTime=function(i){if(arguments.length){this._start=ze(i);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&$s(s,this,this._start-this._delay),this}return this._start},t.endTime=function(i){return this._start+(ui(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(i){var s=this.parent||this._dp;return s?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Mm(s.rawTime(i),this):this._tTime:this._tTime},t.revert=function(i){i===void 0&&(i=uI);var s=An;return An=i,Ny(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),An=s,this},t.globalTime=function(i){for(var s=this,r=arguments.length?i:s.rawTime();s;)r=s._start+r/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(i):r},t.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,CA(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(i){if(arguments.length){var s=this._time;return this._rDelay=i,CA(this),s?this.time(s):this}return this._rDelay},t.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},t.seek=function(i,s){return this.totalTime(Qi(this,i),ui(s))},t.restart=function(i,s){return this.play().totalTime(i?-this._delay:0,ui(s)),this._dur||(this._zTime=-me),this},t.play=function(i,s){return i!=null&&this.seek(i,s),this.reversed(!1).paused(!1)},t.reverse=function(i,s){return i!=null&&this.seek(i||this.totalDuration(),s),this.reversed(!0).paused(!1)},t.pause=function(i,s){return i!=null&&this.seek(i,s),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-me:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-me,this},t.isActive=function(){var i=this.parent||this._dp,s=this._start,r;return!!(!i||this._ts&&this._initted&&i.isActive()&&(r=i.rawTime(!0))>=s&&r<this.endTime(!0)-me)},t.eventCallback=function(i,s,r){var a=this.vars;return arguments.length>1?(s?(a[i]=s,r&&(a[i+"Params"]=r),i==="onUpdate"&&(this._onUpdate=s)):delete a[i],this):a[i]},t.then=function(i){var s=this,r=s._prom;return new Promise(function(a){var o=We(i)?i:VA,l=function(){var c=s.then;s.then=null,r&&r(),We(o)&&(o=o(s))&&(o.then||o===s)&&(s.then=c),a(o),s.then=c};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?l():s._prom=l})},t.kill=function(){dh(this)},e})();Ni(Mh.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-me,_prom:0,_ps:!1,_rts:1});var Bn=(function(e){OA(t,e);function t(i,s){var r;return i===void 0&&(i={}),r=e.call(this,i)||this,r.labels={},r.smoothChildTiming=!!i.smoothChildTiming,r.autoRemoveChildren=!!i.autoRemoveChildren,r._sort=ui(i.sortChildren),Fe&&$s(i.parent||Fe,Nr(r),s),i.reversed&&r.reverse(),i.paused&&r.paused(!0),i.scrollTrigger&&WA(Nr(r),i.scrollTrigger),r}var n=t.prototype;return n.to=function(s,r,a){return gh(0,arguments,this),this},n.from=function(s,r,a){return gh(1,arguments,this),this},n.fromTo=function(s,r,a,o){return gh(2,arguments,this),this},n.set=function(s,r,a){return r.duration=0,r.parent=this,mh(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new Ze(s,r,Qi(this,a),1),this},n.call=function(s,r,a){return $s(this,Ze.delayedCall(0,s,r),a)},n.staggerTo=function(s,r,a,o,l,u,c){return a.duration=r,a.stagger=a.stagger||o,a.onComplete=u,a.onCompleteParams=c,a.parent=this,new Ze(s,a,Qi(this,l)),this},n.staggerFrom=function(s,r,a,o,l,u,c){return a.runBackwards=1,mh(a).immediateRender=ui(a.immediateRender),this.staggerTo(s,r,a,o,l,u,c)},n.staggerFromTo=function(s,r,a,o,l,u,c,f){return o.startAt=a,mh(o).immediateRender=ui(o.immediateRender),this.staggerTo(s,r,o,l,u,c,f)},n.render=function(s,r,a){var o=this._time,l=this._dirty?this.totalDuration():this._tDur,u=this._dur,c=s<=0?0:ze(s),f=this._zTime<0!=s<0&&(this._initted||!u),h,d,v,y,_,p,m,x,S,b,T,g;if(this!==Fe&&c>l&&s>=0&&(c=l),c!==this._tTime||a||f){if(o!==this._time&&u&&(c+=this._time-o,s+=this._time-o),h=c,S=this._start,x=this._ts,p=!x,f&&(u||(o=this._zTime),(s||!r)&&(this._zTime=s)),this._repeat){if(T=this._yoyo,_=u+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(_*100+s,r,a);if(h=ze(c%_),c===l?(y=this._repeat,h=u):(b=ze(c/_),y=~~b,y&&y===b&&(h=u,y--),h>u&&(h=u)),b=fu(this._tTime,_),!o&&this._tTime&&b!==y&&this._tTime-b*_-this._dur<=0&&(b=y),T&&y&1&&(h=u-h,g=1),y!==b&&!this._lock){var M=T&&b&1,R=M===(T&&y&1);if(y<b&&(M=!M),o=M?0:c%u?u:c,this._lock=1,this.render(o||(g?0:ze(y*_)),r,!u)._lock=0,this._tTime=c,!r&&this.parent&&Ci(this,"onRepeat"),this.vars.repeatRefresh&&!g&&(this.invalidate()._lock=1,b=y),o&&o!==this._time||p!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(u=this._dur,l=this._tDur,R&&(this._lock=2,o=M?u:-1e-4,this.render(o,!0),this.vars.repeatRefresh&&!g&&this.invalidate()),this._lock=0,!this._ts&&!p)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(m=_I(this,ze(o),ze(h)),m&&(c-=h-(h=m._start))),this._tTime=c,this._time=h,this._act=!!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,o=0),!o&&c&&u&&!r&&!b&&(Ci(this,"onStart"),this._tTime!==c))return this;if(h>=o&&s>=0)for(d=this._first;d;){if(v=d._next,(d._act||h>=d._start)&&d._ts&&m!==d){if(d.parent!==this)return this.render(s,r,a);if(d.render(d._ts>0?(h-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(h-d._start)*d._ts,r,a),h!==this._time||!this._ts&&!p){m=0,v&&(c+=this._zTime=-me);break}}d=v}else{d=this._last;for(var w=s<0?s:h;d;){if(v=d._prev,(d._act||w<=d._end)&&d._ts&&m!==d){if(d.parent!==this)return this.render(s,r,a);if(d.render(d._ts>0?(w-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(w-d._start)*d._ts,r,a||An&&Ny(d)),h!==this._time||!this._ts&&!p){m=0,v&&(c+=this._zTime=w?-me:me);break}}d=v}}if(m&&!r&&(this.pause(),m.render(h>=o?0:-me)._zTime=h>=o?1:-1,this._ts))return this._start=S,Cm(this),this.render(s,r,a);this._onUpdate&&!r&&Ci(this,"onUpdate",!0),(c===l&&this._tTime>=this.totalDuration()||!c&&o)&&(S===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((s||!u)&&(c===l&&this._ts>0||!c&&this._ts<0)&&Ca(this,1),!r&&!(s<0&&!o)&&(c||o||!l)&&(Ci(this,c===l&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(c<l&&this.timeScale()>0)&&this._prom())))}return this},n.add=function(s,r){var a=this;if(Or(r)||(r=Qi(this,r,s)),!(s instanceof Mh)){if(zn(s))return s.forEach(function(o){return a.add(o,r)}),this;if(cn(s))return this.addLabel(s,r);if(We(s))s=Ze.delayedCall(0,s);else return this}return this!==s?$s(this,s,r):this},n.getChildren=function(s,r,a,o){s===void 0&&(s=!0),r===void 0&&(r=!0),a===void 0&&(a=!0),o===void 0&&(o=-ji);for(var l=[],u=this._first;u;)u._start>=o&&(u instanceof Ze?r&&l.push(u):(a&&l.push(u),s&&l.push.apply(l,u.getChildren(!0,r,a)))),u=u._next;return l},n.getById=function(s){for(var r=this.getChildren(1,1,1),a=r.length;a--;)if(r[a].vars.id===s)return r[a]},n.remove=function(s){return cn(s)?this.removeLabel(s):We(s)?this.killTweensOf(s):(s.parent===this&&Rm(this,s),s===this._recent&&(this._recent=this._last),To(this))},n.totalTime=function(s,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ze(li.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),e.prototype.totalTime.call(this,s,r),this._forcing=0,this):this._tTime},n.addLabel=function(s,r){return this.labels[s]=Qi(this,r),this},n.removeLabel=function(s){return delete this.labels[s],this},n.addPause=function(s,r,a){var o=Ze.delayedCall(0,r||xh,a);return o.data="isPause",this._hasPause=1,$s(this,o,Qi(this,s))},n.removePause=function(s){var r=this._first;for(s=Qi(this,s);r;)r._start===s&&r.data==="isPause"&&Ca(r),r=r._next},n.killTweensOf=function(s,r,a){for(var o=this.getTweensOf(s,a),l=o.length;l--;)Aa!==o[l]&&o[l].kill(s,r);return this},n.getTweensOf=function(s,r){for(var a=[],o=$i(s),l=this._first,u=Or(r),c;l;)l instanceof Ze?cI(l._targets,o)&&(u?(!Aa||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&a.push(l):(c=l.getTweensOf(o,r)).length&&a.push.apply(a,c),l=l._next;return a},n.tweenTo=function(s,r){r=r||{};var a=this,o=Qi(a,s),l=r,u=l.startAt,c=l.onStart,f=l.onStartParams,h=l.immediateRender,d,v=Ze.to(a,Ni({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:o,overwrite:"auto",duration:r.duration||Math.abs((o-(u&&"time"in u?u.time:a._time))/a.timeScale())||me,onStart:function(){if(a.pause(),!d){var _=r.duration||Math.abs((o-(u&&"time"in u?u.time:a._time))/a.timeScale());v._dur!==_&&du(v,_,0,1).render(v._time,!0,!0),d=1}c&&c.apply(v,f||[])}},r));return h?v.render(0):v},n.tweenFromTo=function(s,r,a){return this.tweenTo(r,Ni({startAt:{time:Qi(this,s)}},a))},n.recent=function(){return this._recent},n.nextLabel=function(s){return s===void 0&&(s=this._time),DA(this,Qi(this,s))},n.previousLabel=function(s){return s===void 0&&(s=this._time),DA(this,Qi(this,s),1)},n.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+me)},n.shiftChildren=function(s,r,a){a===void 0&&(a=0);var o=this._first,l=this.labels,u;for(s=ze(s);o;)o._start>=a&&(o._start+=s,o._end+=s),o=o._next;if(r)for(u in l)l[u]>=a&&(l[u]+=s);return To(this)},n.invalidate=function(s){var r=this._first;for(this._lock=0;r;)r.invalidate(s),r=r._next;return e.prototype.invalidate.call(this,s)},n.clear=function(s){s===void 0&&(s=!0);for(var r=this._first,a;r;)a=r._next,this.remove(r),r=a;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),To(this)},n.totalDuration=function(s){var r=0,a=this,o=a._last,l=ji,u,c,f;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-s:s));if(a._dirty){for(f=a.parent;o;)u=o._prev,o._dirty&&o.totalDuration(),c=o._start,c>l&&a._sort&&o._ts&&!a._lock?(a._lock=1,$s(a,o,c-o._delay,1)._lock=0):l=c,c<0&&o._ts&&(r-=c,(!f&&!a._dp||f&&f.smoothChildTiming)&&(a._start+=ze(c/a._ts),a._time-=c,a._tTime-=c),a.shiftChildren(-c,!1,-1/0),l=0),o._end>r&&o._ts&&(r=o._end),o=u;du(a,a===Fe&&a._time>r?a._time:r,1,1),a._dirty=0}return a._tDur},t.updateRoot=function(s){if(Fe._ts&&(HA(Fe,Mm(s,Fe)),FA=li.frame),li.frame>=AA){AA+=ci.autoSleep||120;var r=Fe._first;if((!r||!r._ts)&&ci.autoSleep&&li._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||li.sleep()}}},t})(Mh);Ni(Bn.prototype,{_lock:0,_hasPause:0,_forcing:0});var UI=function(t,n,i,s,r,a,o){var l=new jn(this._pt,t,n,0,1,zy,null,r),u=0,c=0,f,h,d,v,y,_,p,m;for(l.b=i,l.e=s,i+="",s+="",(p=~s.indexOf("random("))&&(s=mu(s)),a&&(m=[i,s],a(m,t,n),i=m[0],s=m[1]),h=i.match(oy)||[];f=oy.exec(s);)v=f[0],y=s.substring(u,f.index),d?d=(d+1)%5:y.substr(-5)==="rgba("&&(d=1),v!==h[c++]&&(_=parseFloat(h[c-1])||0,l._pt={_next:l._pt,p:y||c===1?y:",",s:_,c:v.charAt(1)==="="?Ro(_,v)-_:parseFloat(v)-_,m:d&&d<4?Math.round:0},u=oy.lastIndex);return l.c=u<s.length?s.substring(u,s.length):"",l.fp=o,(Ey.test(s)||p)&&(l.e=0),this._pt=l,l},Uy=function(t,n,i,s,r,a,o,l,u,c){We(s)&&(s=s(r||0,t,a));var f=t[n],h=i!=="get"?i:We(f)?u?t[n.indexOf("set")||!We(t["get"+n.substr(3)])?n:"get"+n.substr(3)](u):t[n]():f,d=We(f)?u?FI:aw:By,v;if(cn(s)&&(~s.indexOf("random(")&&(s=mu(s)),s.charAt(1)==="="&&(v=Ro(h,s)+(wn(h)||0),(v||v===0)&&(s=v))),!c||h!==s||Sy)return!isNaN(h*s)&&s!==""?(v=new jn(this._pt,t,n,+h||0,s-(h||0),typeof f=="boolean"?GI:ow,0,d),u&&(v.fp=u),o&&v.modifier(o,this,t),this._pt=v):(!f&&!(n in t)&&wm(n,s),UI.call(this,t,n,h,s,d,l||ci.stringFilter,u))},II=function(t,n,i,s,r){if(We(t)&&(t=_h(t,r,n,i,s)),!tr(t)||t.style&&t.nodeType||zn(t)||IA(t))return cn(t)?_h(t,r,n,i,s):t;var a={},o;for(o in t)a[o]=_h(t[o],r,n,i,s);return a},Iy=function(t,n,i,s,r,a){var o,l,u,c;if(oi[t]&&(o=new oi[t]).init(r,o.rawVars?n[t]:II(n[t],s,r,a,i),i,s,a)!==!1&&(i._pt=l=new jn(i._pt,r,t,0,1,o.render,o,0,o.priority),i!==cu))for(u=i._ptLookup[i._targets.indexOf(r)],c=o._props.length;c--;)u[o._props[c]]=l;return o},Aa,Sy,Py=function e(t,n,i){var s=t.vars,r=s.ease,a=s.startAt,o=s.immediateRender,l=s.lazy,u=s.onUpdate,c=s.runBackwards,f=s.yoyoEase,h=s.keyframes,d=s.autoRevert,v=t._dur,y=t._startAt,_=t._targets,p=t.parent,m=p&&p.data==="nested"?p.vars.targets:_,x=t._overwrite==="auto"&&!My,S=t.timeline,b=s.easeReverse||f,T,g,M,R,w,O,I,N,P,H,X,B,K;if(S&&(!h||!r)&&(r="none"),t._ease=Eo(r,vh.ease),t._rEase=b&&(Eo(b)||t._ease),t._from=!S&&!!s.runBackwards,t._from&&(t.ratio=1),!S||h&&!s.stagger){if(N=_[0]?Ra(_[0]).harness:0,B=N&&s[N.prop],T=Sm(s,wy),y&&(y._zTime<0&&y.progress(1),n<0&&c&&o&&!d?y.render(-1,!0):y.revert(c&&v?gm:lI),y._lazy=0),a){if(Ca(t._startAt=Ze.set(_,Ni({data:"isStart",overwrite:!1,parent:p,immediateRender:!0,lazy:!y&&ui(l),startAt:null,delay:0,onUpdate:u&&function(){return Ci(t,"onUpdate")},stagger:0},a))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(An||!o&&!d)&&t._startAt.revert(gm),o&&v&&n<=0&&i<=0){n&&(t._zTime=n);return}}else if(c&&v&&!y){if(n&&(o=!1),M=Ni({overwrite:!1,data:"isFromStart",lazy:o&&!y&&ui(l),immediateRender:o,stagger:0,parent:p},T),B&&(M[N.prop]=B),Ca(t._startAt=Ze.set(_,M)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(An?t._startAt.revert(gm):t._startAt.render(-1,!0)),t._zTime=n,!o)e(t._startAt,me,me);else if(!n)return}for(t._pt=t._ptCache=0,l=v&&ui(l)||l&&!v,g=0;g<_.length;g++){if(w=_[g],I=w._gsap||Cy(_)[g]._gsap,t._ptLookup[g]=H={},gy[I.id]&&wa.length&&xm(),X=m===_?g:m.indexOf(w),N&&(P=new N).init(w,B||T,t,X,m)!==!1&&(t._pt=R=new jn(t._pt,w,P.name,0,1,P.render,P,0,P.priority),P._props.forEach(function(W){H[W]=R}),P.priority&&(O=1)),!N||B)for(M in T)oi[M]&&(P=Iy(M,T,t,X,w,m))?P.priority&&(O=1):H[M]=R=Uy.call(t,w,M,"get",T[M],X,m,0,s.stringFilter);t._op&&t._op[g]&&t.kill(w,t._op[g]),x&&t._pt&&(Aa=t,Fe.killTweensOf(w,H,t.globalTime(n)),K=!t.parent,Aa=0),t._pt&&l&&(gy[I.id]=1)}O&&Hy(t),t._onInit&&t._onInit(t)}t._onUpdate=u,t._initted=(!t._op||t._pt)&&!K,h&&n<=0&&S.render(ji,!0,!0)},PI=function(t,n,i,s,r,a,o,l){var u=(t._pt&&t._ptCache||(t._ptCache={}))[n],c,f,h,d;if(!u)for(u=t._ptCache[n]=[],h=t._ptLookup,d=t._targets.length;d--;){if(c=h[d][n],c&&c.d&&c.d._pt)for(c=c.d._pt;c&&c.p!==n&&c.fp!==n;)c=c._next;if(!c)return Sy=1,t.vars[n]="+=0",Py(t,o),Sy=0,l?yh(n+" not eligible for reset. Try splitting into individual properties"):1;u.push(c)}for(d=u.length;d--;)f=u[d],c=f._pt||f,c.s=(s||s===0)&&!r?s:c.s+(s||0)+a*c.c,c.c=i-c.s,f.e&&(f.e=qe(i)+wn(f.e)),f.b&&(f.b=c.s+wn(f.b))},BI=function(t,n){var i=t[0]?Ra(t[0]).harness:0,s=i&&i.aliases,r,a,o,l;if(!s)return n;r=hu({},n);for(a in s)if(a in r)for(l=s[a].split(","),o=l.length;o--;)r[l[o]]=r[a];return r},zI=function(t,n,i,s){var r=n.ease||s||"power1.inOut",a,o;if(zn(n))o=i[t]||(i[t]=[]),n.forEach(function(l,u){return o.push({t:u/(n.length-1)*100,v:l,e:r})});else for(a in n)o=i[a]||(i[a]=[]),a==="ease"||o.push({t:parseFloat(t),v:n[a],e:r})},_h=function(t,n,i,s,r){return We(t)?t.call(n,i,s,r):cn(t)&&~t.indexOf("random(")?mu(t):t},Tm=Ry+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",rw={};Qn(Tm+",id,stagger,delay,duration,paused,scrollTrigger",function(e){return rw[e]=1});Tm=Tm.split(",");var Ze=(function(e){OA(t,e);function t(i,s,r,a){var o;typeof s=="number"&&(r.duration=s,s=r,r=null),o=e.call(this,a?s:mh(s))||this;var l=o.vars,u=l.duration,c=l.delay,f=l.immediateRender,h=l.stagger,d=l.overwrite,v=l.keyframes,y=l.defaults,_=l.scrollTrigger,p=s.parent||Fe,m=(zn(i)||IA(i)?Or(i[0]):"length"in s)?[i]:$i(i),x,S,b,T,g,M,R,w;if(o._targets=m.length?Cy(m):yh("GSAP target "+i+" not found. https://gsap.com",!ci.nullTargetWarn)||[],o._ptLookup=[],o._overwrite=d,v||h||mm(u)||mm(c)){s=o.vars;var O=s.easeReverse||s.yoyoEase;if(x=o.timeline=new Bn({data:"nested",defaults:y||{},targets:p&&p.data==="nested"?p.vars.targets:m}),x.kill(),x.parent=x._dp=Nr(o),x._start=0,h||mm(u)||mm(c)){if(T=m.length,R=h&&JA(h),tr(h))for(g in h)~Tm.indexOf(g)&&(w||(w={}),w[g]=h[g]);for(S=0;S<T;S++)b=Sm(s,rw),b.stagger=0,O&&(b.easeReverse=O),w&&hu(b,w),M=m[S],b.duration=+_h(u,Nr(o),S,M,m),b.delay=(+_h(c,Nr(o),S,M,m)||0)-o._delay,!h&&T===1&&b.delay&&(o._delay=c=b.delay,o._start+=c,b.delay=0),x.to(M,b,R?R(S,M,m):0),x._ease=ee.none;x.duration()?u=c=0:o.timeline=0}else if(v){mh(Ni(x.vars.defaults,{ease:"none"})),x._ease=Eo(v.ease||s.ease||"none");var I=0,N,P,H;if(zn(v))v.forEach(function(X){return x.to(m,X,">")}),x.duration();else{b={};for(g in v)g==="ease"||g==="easeEach"||zI(g,v[g],b,v.easeEach);for(g in b)for(N=b[g].sort(function(X,B){return X.t-B.t}),I=0,S=0;S<N.length;S++)P=N[S],H={ease:P.e,duration:(P.t-(S?N[S-1].t:0))/100*u},H[g]=P.v,x.to(m,H,I),I+=H.duration;x.duration()<u&&x.to({},{duration:u-x.duration()})}}u||o.duration(u=x.duration())}else o.timeline=0;return d===!0&&!My&&(Aa=Nr(o),Fe.killTweensOf(m),Aa=0),$s(p,Nr(o),r),s.reversed&&o.reverse(),s.paused&&o.paused(!0),(f||!u&&!v&&o._start===ze(p._time)&&ui(f)&&pI(Nr(o))&&p.data!=="nested")&&(o._tTime=-me,o.render(Math.max(0,-c)||0)),_&&WA(Nr(o),_),o}var n=t.prototype;return n.render=function(s,r,a){var o=this._time,l=this._tDur,u=this._dur,c=s<0,f=s>l-me&&!c?l:s<me?0:s,h,d,v,y,_,p,m,x;if(!u)gI(this,s,r,a);else if(f!==this._tTime||!s||a||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==c||this._lazy){if(h=f,x=this.timeline,this._repeat){if(y=u+this._rDelay,this._repeat<-1&&c)return this.totalTime(y*100+s,r,a);if(h=ze(f%y),f===l?(v=this._repeat,h=u):(_=ze(f/y),v=~~_,v&&v===_?(h=u,v--):h>u&&(h=u)),p=this._yoyo&&v&1,p&&(h=u-h),_=fu(this._tTime,y),h===o&&!a&&this._initted&&v===_)return this._tTime=f,this;v!==_&&this.vars.repeatRefresh&&!p&&!this._lock&&h!==y&&this._initted&&(this._lock=a=1,this.render(ze(y*v),!0).invalidate()._lock=0)}if(!this._initted){if(qA(this,c?s:h,a,r,f))return this._tTime=0,this;if(o!==this._time&&!(a&&this.vars.repeatRefresh&&v!==_))return this;if(u!==this._dur)return this.render(s,r,a)}if(this._rEase){var S=h<o;if(S!==this._inv){var b=S?o:u-o;this._inv=S,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=o,this._invRecip=b?(S?-1:1)/b:0,this._invScale=S?-this.ratio:1-this.ratio,this._invEase=S?this._rEase:this._ease}this.ratio=m=this._invRatio+this._invScale*this._invEase((h-this._invTime)*this._invRecip)}else this.ratio=m=this._ease(h/u);if(this._from&&(this.ratio=m=1-m),this._tTime=f,this._time=h,!this._act&&this._ts&&(this._act=1,this._lazy=0),!o&&f&&!r&&!_&&(Ci(this,"onStart"),this._tTime!==f))return this;for(d=this._pt;d;)d.r(m,d.d),d=d._next;x&&x.render(s<0?s:x._dur*x._ease(h/this._dur),r,a)||this._startAt&&(this._zTime=s),this._onUpdate&&!r&&(c&&_y(this,s,r,a),Ci(this,"onUpdate")),this._repeat&&v!==_&&this.vars.onRepeat&&!r&&this.parent&&Ci(this,"onRepeat"),(f===this._tDur||!f)&&this._tTime===f&&(c&&!this._onUpdate&&_y(this,s,!0,!0),(s||!u)&&(f===this._tDur&&this._ts>0||!f&&this._ts<0)&&Ca(this,1),!r&&!(c&&!o)&&(f||o||p)&&(Ci(this,f===l?"onComplete":"onReverseComplete",!0),this._prom&&!(f<l&&this.timeScale()>0)&&this._prom()))}return this},n.targets=function(){return this._targets},n.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),e.prototype.invalidate.call(this,s)},n.resetTo=function(s,r,a,o,l){Sh||li.wake(),this._ts||this.play();var u=Math.min(this._dur,(this._dp._time-this._start)*this._ts),c;return this._initted||Py(this,u),c=this._ease(u/this._dur),PI(this,s,r,a,o,c,u,l)?this.resetTo(s,r,a,o,1):(Dm(this,0),this.parent||kA(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},n.kill=function(s,r){if(r===void 0&&(r="all"),!s&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?dh(this):this.scrollTrigger&&this.scrollTrigger.kill(!!An),this;if(this.timeline){var a=this.timeline.totalDuration();return this.timeline.killTweensOf(s,r,Aa&&Aa.vars.overwrite!==!0)._first||dh(this),this.parent&&a!==this.timeline.totalDuration()&&du(this,this._dur*this.timeline._tDur/a,0,1),this}var o=this._targets,l=s?$i(s):o,u=this._ptLookup,c=this._pt,f,h,d,v,y,_,p;if((!r||r==="all")&&fI(o,l))return r==="all"&&(this._pt=0),dh(this);for(f=this._op=this._op||[],r!=="all"&&(cn(r)&&(y={},Qn(r,function(m){return y[m]=1}),r=y),r=BI(o,r)),p=o.length;p--;)if(~l.indexOf(o[p])){h=u[p],r==="all"?(f[p]=r,v=h,d={}):(d=f[p]=f[p]||{},v=r);for(y in v)_=h&&h[y],_&&((!("kill"in _.d)||_.d.kill(y)===!0)&&Rm(this,_,"_pt"),delete h[y]),d!=="all"&&(d[y]=1)}return this._initted&&!this._pt&&c&&dh(this),this},t.to=function(s,r){return new t(s,r,arguments[2])},t.from=function(s,r){return gh(1,arguments)},t.delayedCall=function(s,r,a,o){return new t(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:r,onReverseComplete:r,onCompleteParams:a,onReverseCompleteParams:a,callbackScope:o})},t.fromTo=function(s,r,a){return gh(2,arguments)},t.set=function(s,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new t(s,r)},t.killTweensOf=function(s,r,a){return Fe.killTweensOf(s,r,a)},t})(Mh);Ni(Ze.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Qn("staggerTo,staggerFrom,staggerFromTo",function(e){Ze[e]=function(){var t=new Bn,n=vy.call(arguments,0);return n.splice(e==="staggerFromTo"?5:4,0,0),t[e].apply(t,n)}});var By=function(t,n,i){return t[n]=i},aw=function(t,n,i){return t[n](i)},FI=function(t,n,i,s){return t[n](s.fp,i)},HI=function(t,n,i){return t.setAttribute(n,i)},Nm=function(t,n){return We(t[n])?aw:Am(t[n])&&t.setAttribute?HI:By},ow=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e6)/1e6,n)},GI=function(t,n){return n.set(n.t,n.p,!!(n.s+n.c*t),n)},zy=function(t,n){var i=n._pt,s="";if(!t&&n.b)s=n.b;else if(t===1&&n.e)s=n.e;else{for(;i;)s=i.p+(i.m?i.m(i.s+i.c*t):Math.round((i.s+i.c*t)*1e4)/1e4)+s,i=i._next;s+=n.c}n.set(n.t,n.p,s,n)},Fy=function(t,n){for(var i=n._pt;i;)i.r(t,i.d),i=i._next},VI=function(t,n,i,s){for(var r=this._pt,a;r;)a=r._next,r.p===s&&r.modifier(t,n,i),r=a},kI=function(t){for(var n=this._pt,i,s;n;)s=n._next,n.p===t&&!n.op||n.op===t?Rm(this,n,"_pt"):n.dep||(i=1),n=s;return!i},XI=function(t,n,i,s){s.mSet(t,n,s.m.call(s.tween,i,s.mt),s)},Hy=function(t){for(var n=t._pt,i,s,r,a;n;){for(i=n._next,s=r;s&&s.pr>n.pr;)s=s._next;(n._prev=s?s._prev:a)?n._prev._next=n:r=n,(n._next=s)?s._prev=n:a=n,n=i}t._pt=r},jn=(function(){function e(n,i,s,r,a,o,l,u,c){this.t=i,this.s=r,this.c=a,this.p=s,this.r=o||ow,this.d=l||this,this.set=u||By,this.pr=c||0,this._next=n,n&&(n._prev=this)}var t=e.prototype;return t.modifier=function(i,s,r){this.mSet=this.mSet||this.set,this.set=XI,this.m=i,this.mt=r,this.tween=s},e})();Qn(Ry+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(e){return wy[e]=1});Di.TweenMax=Di.TweenLite=Ze;Di.TimelineLite=Di.TimelineMax=Bn;Fe=new Bn({sortChildren:!1,defaults:vh,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ci.stringFilter=Ly;var Ao=[],vm={},WI=[],LA=0,qI=0,fy=function(t){return(vm[t]||WI).map(function(n){return n()})},bh=function(){var t=Date.now(),n=[];t-LA>2&&(fy("matchMediaInit"),Ao.forEach(function(i){var s=i.queries,r=i.conditions,a,o,l,u;for(o in s)a=js.matchMedia(s[o]).matches,a&&(l=1),a!==r[o]&&(r[o]=a,u=1);u&&(i.revert(),l&&n.push(i))}),fy("matchMediaRevert"),n.forEach(function(i){return i.onMatch(i,function(s){return i.add(null,s)})}),LA=t,fy("matchMedia"))},lw=(function(){function e(n,i){this.selector=i&&yy(i),this.data=[],this._r=[],this.isReverted=!1,this.id=qI++,n&&this.add(n)}var t=e.prototype;return t.add=function(i,s,r){We(i)&&(r=s,s=i,i=We);var a=this,o=function(){var u=Ie,c=a.selector,f;return u&&u!==a&&u.data.push(a),r&&(a.selector=yy(r)),Ie=a,f=s.apply(a,arguments),We(f)&&a._r.push(f),Ie=u,a.selector=c,a.isReverted=!1,f};return a.last=o,i===We?o(a,function(l){return a.add(null,l)}):i?a[i]=o:o},t.ignore=function(i){var s=Ie;Ie=null,i(this),Ie=s},t.getTweens=function(){var i=[];return this.data.forEach(function(s){return s instanceof e?i.push.apply(i,s.getTweens()):s instanceof Ze&&!(s.parent&&s.parent.data==="nested")&&i.push(s)}),i},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(i,s){var r=this;if(i?(function(){for(var o=r.getTweens(),l=r.data.length,u;l--;)u=r.data[l],u.data==="isFlip"&&(u.revert(),u.getChildren(!0,!0,!1).forEach(function(c){return o.splice(o.indexOf(c),1)}));for(o.map(function(c){return{g:c._dur||c._delay||c._sat&&!c._sat.vars.immediateRender?c.globalTime(0):-1/0,t:c}}).sort(function(c,f){return f.g-c.g||-1/0}).forEach(function(c){return c.t.revert(i)}),l=r.data.length;l--;)u=r.data[l],u instanceof Bn?u.data!=="nested"&&(u.scrollTrigger&&u.scrollTrigger.revert(),u.kill()):!(u instanceof Ze)&&u.revert&&u.revert(i);r._r.forEach(function(c){return c(i,r)}),r.isReverted=!0})():this.data.forEach(function(o){return o.kill&&o.kill()}),this.clear(),s){for(var a=Ao.length;a--;)Ao[a].id===this.id&&Ao.splice(a,1);this._mqs&&this._mqs.forEach(function(o){return o.removeListener?o.removeListener(bh):o.removeEventListener("change",bh)}),this._mqs=null}},t.revert=function(i){this.kill(i||{})},e})(),YI=(function(){function e(n){this.contexts=[],this.scope=n,Ie&&Ie.data.push(this)}var t=e.prototype;return t.add=function(i,s,r){tr(i)||(i={matches:i});var a=new lw(0,r||this.scope),o=a.conditions={},l,u,c;Ie&&!a.selector&&(a.selector=Ie.selector),this.contexts.push(a),s=a.add("onMatch",s),a.queries=i;for(u in i)u==="all"?c=1:(l=js.matchMedia(i[u]),l&&(Ao.indexOf(a)<0&&Ao.push(a),(o[u]=l.matches)&&(c=1),l.addListener?l.addListener(bh):l.addEventListener("change",bh),(a._mqs||(a._mqs=[])).push(l)));return c&&s(a,function(f){return a.add(null,f)}),this},t.revert=function(i){this.kill(i||{})},t.kill=function(i){this.contexts.forEach(function(s){return s.kill(i,!0)})},e})(),Em={registerPlugin:function(){for(var t=arguments.length,n=new Array(t),i=0;i<t;i++)n[i]=arguments[i];n.forEach(function(s){return ew(s)})},timeline:function(t){return new Bn(t)},getTweensOf:function(t,n){return Fe.getTweensOf(t,n)},getProperty:function(t,n,i,s){cn(t)&&(t=$i(t)[0]);var r=Ra(t||{}).get,a=i?VA:GA;return i==="native"&&(i=""),t&&(n?a((oi[n]&&oi[n].get||r)(t,n,i,s)):function(o,l,u){return a((oi[o]&&oi[o].get||r)(t,o,l,u))})},quickSetter:function(t,n,i){if(t=$i(t),t.length>1){var s=t.map(function(c){return Fn.quickSetter(c,n,i)}),r=s.length;return function(c){for(var f=r;f--;)s[f](c)}}t=t[0]||{};var a=oi[n],o=Ra(t),l=o.harness&&(o.harness.aliases||{})[n]||n,u=a?function(c){var f=new a;cu._pt=0,f.init(t,i?c+i:c,cu,0,[t]),f.render(1,f),cu._pt&&Fy(1,cu)}:o.set(t,l);return a?u:function(c){return u(t,l,i?c+i:c,o,1)}},quickTo:function(t,n,i){var s,r=Fn.to(t,Ni((s={},s[n]="+=0.1",s.paused=!0,s.stagger=0,s),i||{})),a=function(l,u,c){return r.resetTo(n,l,u,c)};return a.tween=r,a},isTweening:function(t){return Fe.getTweensOf(t,!0).length>0},defaults:function(t){return t&&t.ease&&(t.ease=Eo(t.ease,vh.ease)),wA(vh,t||{})},config:function(t){return wA(ci,t||{})},registerEffect:function(t){var n=t.name,i=t.effect,s=t.plugins,r=t.defaults,a=t.extendTimeline;(s||"").split(",").forEach(function(o){return o&&!oi[o]&&!Di[o]&&yh(n+" effect requires "+o+" plugin.")}),ly[n]=function(o,l,u){return i($i(o),Ni(l||{},r),u)},a&&(Bn.prototype[n]=function(o,l,u){return this.add(ly[n](o,tr(l)?l:(u=l)&&{},this),u)})},registerEase:function(t,n){ee[t]=Eo(n)},parseEase:function(t,n){return arguments.length?Eo(t,n):ee},getById:function(t){return Fe.getById(t)},exportRoot:function(t,n){t===void 0&&(t={});var i=new Bn(t),s,r;for(i.smoothChildTiming=ui(t.smoothChildTiming),Fe.remove(i),i._dp=0,i._time=i._tTime=Fe._time,s=Fe._first;s;)r=s._next,(n||!(!s._dur&&s instanceof Ze&&s.vars.onComplete===s._targets[0]))&&$s(i,s,s._start-s._delay),s=r;return $s(Fe,i,0),i},context:function(t,n){return t?new lw(t,n):Ie},matchMedia:function(t){return new YI(t)},matchMediaRefresh:function(){return Ao.forEach(function(t){var n=t.conditions,i,s;for(s in n)n[s]&&(n[s]=!1,i=1);i&&t.revert()})||bh()},addEventListener:function(t,n){var i=vm[t]||(vm[t]=[]);~i.indexOf(n)||i.push(n)},removeEventListener:function(t,n){var i=vm[t],s=i&&i.indexOf(n);s>=0&&i.splice(s,1)},utils:{wrap:TI,wrapYoyo:EI,distribute:JA,random:QA,snap:KA,normalize:bI,getUnit:wn,clamp:yI,splitColor:nw,toArray:$i,selector:yy,mapRange:$A,pipe:SI,unitize:MI,interpolate:AI,shuffle:ZA},install:BA,effects:ly,ticker:li,updateRoot:Bn.updateRoot,plugins:oi,globalTimeline:Fe,core:{PropTween:jn,globals:zA,Tween:Ze,Timeline:Bn,Animation:Mh,getCache:Ra,_removeLinkedListItem:Rm,reverting:function(){return An},context:function(t){return t&&Ie&&(Ie.data.push(t),t._ctx=Ie),Ie},suppressOverwrites:function(t){return My=t}}};Qn("to,from,fromTo,delayedCall,set,killTweensOf",function(e){return Em[e]=Ze[e]});li.add(Bn.updateRoot);cu=Em.to({},{duration:0});var ZI=function(t,n){for(var i=t._pt;i&&i.p!==n&&i.op!==n&&i.fp!==n;)i=i._next;return i},JI=function(t,n){var i=t._targets,s,r,a;for(s in n)for(r=i.length;r--;)a=t._ptLookup[r][s],a&&(a=a.d)&&(a._pt&&(a=ZI(a,s)),a&&a.modifier&&a.modifier(n[s],t,i[r],s))},dy=function(t,n){return{name:t,headless:1,rawVars:1,init:function(s,r,a){a._onInit=function(o){var l,u;if(cn(r)&&(l={},Qn(r,function(c){return l[c]=1}),r=l),n){l={};for(u in r)l[u]=n(r[u]);r=l}JI(o,r)}}}},Fn=Em.registerPlugin({name:"attr",init:function(t,n,i,s,r){var a,o,l;this.tween=i;for(a in n)l=t.getAttribute(a)||"",o=this.add(t,"setAttribute",(l||0)+"",n[a],s,r,0,0,a),o.op=a,o.b=l,this._props.push(a)},render:function(t,n){for(var i=n._pt;i;)An?i.set(i.t,i.p,i.b,i):i.r(t,i.d),i=i._next}},{name:"endArray",headless:1,init:function(t,n){for(var i=n.length;i--;)this.add(t,i,t[i]||0,n[i],0,0,0,0,0,1)}},dy("roundProps",xy),dy("modifiers"),dy("snap",KA))||Em;Ze.version=Bn.version=Fn.version="3.15.1";PA=1;by()&&pu();var KI=ee.Power0,QI=ee.Power1,jI=ee.Power2,$I=ee.Power3,tP=ee.Power4,eP=ee.Linear,nP=ee.Quad,iP=ee.Cubic,sP=ee.Quart,rP=ee.Quint,aP=ee.Strong,oP=ee.Elastic,lP=ee.Back,uP=ee.SteppedEase,cP=ee.Bounce,hP=ee.Sine,fP=ee.Expo,dP=ee.Circ;var uw,Na,_u,qy,Oo,pP,cw,Yy,mP=function(){return typeof window<"u"},Ir={},Lo=180/Math.PI,vu=Math.PI/180,gu=Math.atan2,hw=1e8,Zy=/([A-Z])/g,gP=/(left|right|width|margin|padding|x)/i,_P=/[\s,\(]\S/,er={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Vy=function(t,n){return n.set(n.t,n.p,Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},vP=function(t,n){return n.set(n.t,n.p,t===1?n.e:Math.round((n.s+n.c*t)*1e4)/1e4+n.u,n)},yP=function(t,n){return n.set(n.t,n.p,t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},xP=function(t,n){return n.set(n.t,n.p,t===1?n.e:t?Math.round((n.s+n.c*t)*1e4)/1e4+n.u:n.b,n)},SP=function(t,n){var i=n.s+n.c*t;n.set(n.t,n.p,~~(i+(i<0?-.5:.5))+n.u,n)},yw=function(t,n){return n.set(n.t,n.p,t?n.e:n.b,n)},xw=function(t,n){return n.set(n.t,n.p,t!==1?n.b:n.e,n)},MP=function(t,n,i){return t.style[n]=i},bP=function(t,n,i){return t.style.setProperty(n,i)},TP=function(t,n,i){return t._gsap[n]=i},EP=function(t,n,i){return t._gsap.scaleX=t._gsap.scaleY=i},AP=function(t,n,i,s,r){var a=t._gsap;a.scaleX=a.scaleY=i,a.renderTransform(r,a)},wP=function(t,n,i,s,r){var a=t._gsap;a[n]=i,a.renderTransform(r,a)},He="transform",hi=He+"Origin",RP=function e(t,n){var i=this,s=this.target,r=s.style,a=s._gsap;if(t in Ir&&r){if(this.tfm=this.tfm||{},t!=="transform")t=er[t]||t,~t.indexOf(",")?t.split(",").forEach(function(o){return i.tfm[o]=Ur(s,o)}):this.tfm[t]=a.x?a[t]:Ur(s,t),t===hi&&(this.tfm.zOrigin=a.zOrigin);else return er.transform.split(",").forEach(function(o){return e.call(i,o,n)});if(this.props.indexOf(He)>=0)return;a.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(hi,n,"")),t=He}(r||n)&&this.props.push(t,n,r[t])},Sw=function(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))},CP=function(){var t=this.props,n=this.target,i=n.style,s=n._gsap,r,a;for(r=0;r<t.length;r+=3)t[r+1]?t[r+1]===2?n[t[r]](t[r+2]):n[t[r]]=t[r+2]:t[r+2]?i[t[r]]=t[r+2]:i.removeProperty(t[r].substr(0,2)==="--"?t[r]:t[r].replace(Zy,"-$1").toLowerCase());if(this.tfm){for(a in this.tfm)s[a]=this.tfm[a];s.svg&&(s.renderTransform(),n.setAttribute("data-svg-origin",this.svgo||"")),r=Yy(),(!r||!r.isStart)&&!i[He]&&(Sw(i),s.zOrigin&&i[hi]&&(i[hi]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},Mw=function(t,n){var i={target:t,props:[],revert:CP,save:RP};return t._gsap||Fn.core.getCache(t),n&&t.style&&t.nodeType&&n.split(",").forEach(function(s){return i.save(s)}),i},bw,ky=function(t,n){var i=Na.createElementNS?Na.createElementNS((n||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Na.createElement(t);return i&&i.style?i:Na.createElement(t)},Li=function e(t,n,i){var s=getComputedStyle(t);return s[n]||s.getPropertyValue(n.replace(Zy,"-$1").toLowerCase())||s.getPropertyValue(n)||!i&&e(t,yu(n)||n,1)||""},fw="O,Moz,ms,Ms,Webkit".split(","),yu=function(t,n,i){var s=n||Oo,r=s.style,a=5;if(t in r&&!i)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);a--&&!(fw[a]+t in r););return a<0?null:(a===3?"ms":a>=0?fw[a]:"")+t},Xy=function(){mP()&&window.document&&(uw=window,Na=uw.document,_u=Na.documentElement,Oo=ky("div")||{style:{}},pP=ky("div"),He=yu(He),hi=He+"Origin",Oo.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",bw=!!yu("perspective"),Yy=Fn.core.reverting,qy=1)},dw=function(t){var n=t.ownerSVGElement,i=ky("svg",n&&n.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=t.cloneNode(!0),r;s.style.display="block",i.appendChild(s),_u.appendChild(i);try{r=s.getBBox()}catch{}return i.removeChild(s),_u.removeChild(i),r},pw=function(t,n){for(var i=n.length;i--;)if(t.hasAttribute(n[i]))return t.getAttribute(n[i])},Tw=function(t){var n,i;try{n=t.getBBox()}catch{n=dw(t),i=1}return n&&(n.width||n.height)||i||(n=dw(t)),n&&!n.width&&!n.x&&!n.y?{x:+pw(t,["x","cx","x1"])||0,y:+pw(t,["y","cy","y1"])||0,width:0,height:0}:n},Ew=function(t){return!!(t.getCTM&&(!t.parentNode||t.ownerSVGElement)&&Tw(t))},Oa=function(t,n){if(n){var i=t.style,s;n in Ir&&n!==hi&&(n=He),i.removeProperty?(s=n.substr(0,2),(s==="ms"||n.substr(0,6)==="webkit")&&(n="-"+n),i.removeProperty(s==="--"?n:n.replace(Zy,"-$1").toLowerCase())):i.removeAttribute(n)}},La=function(t,n,i,s,r,a){var o=new jn(t._pt,n,i,0,1,a?xw:yw);return t._pt=o,o.b=s,o.e=r,t._props.push(i),o},mw={deg:1,rad:1,turn:1},DP={grid:1,flex:1},Ua=function e(t,n,i,s){var r=parseFloat(i)||0,a=(i+"").trim().substr((r+"").length)||"px",o=Oo.style,l=gP.test(n),u=t.tagName.toLowerCase()==="svg",c=(u?"client":"offset")+(l?"Width":"Height"),f=100,h=s==="px",d=s==="%",v,y,_,p;if(s===a||!r||mw[s]||mw[a])return r;if(a!=="px"&&!h&&(r=e(t,n,i,"px")),p=t.getCTM&&Ew(t),(d||a==="%")&&(Ir[n]||~n.indexOf("adius")))return v=p?t.getBBox()[l?"width":"height"]:t[c],qe(d?r/v*f:r/100*v);if(o[l?"width":"height"]=f+(h?a:s),y=s!=="rem"&&~n.indexOf("adius")||s==="em"&&t.appendChild&&!u?t:t.parentNode,p&&(y=(t.ownerSVGElement||{}).parentNode),(!y||y===Na||!y.appendChild)&&(y=Na.body),_=y._gsap,_&&d&&_.width&&l&&_.time===li.time&&!_.uncache)return qe(r/_.width*f);if(d&&(n==="height"||n==="width")){var m=t.style[n];t.style[n]=f+s,v=t[c],m?t.style[n]=m:Oa(t,n)}else(d||a==="%")&&!DP[Li(y,"display")]&&(o.position=Li(t,"position")),y===t&&(o.position="static"),y.appendChild(Oo),v=Oo[c],y.removeChild(Oo),o.position="absolute";return l&&d&&(_=Ra(y),_.time=li.time,_.width=y[c]),qe(h?v*r/f:v&&r?f/v*r:0)},Ur=function(t,n,i,s){var r;return qy||Xy(),n in er&&n!=="transform"&&(n=er[n],~n.indexOf(",")&&(n=n.split(",")[0])),Ir[n]&&n!=="transform"?(r=wh(t,s),r=n!=="transformOrigin"?r[n]:r.svg?r.origin:Om(Li(t,hi))+" "+r.zOrigin+"px"):(r=t.style[n],(!r||r==="auto"||s||~(r+"").indexOf("calc("))&&(r=Lm[n]&&Lm[n](t,n,i)||Li(t,n)||Dy(t,n)||(n==="opacity"?1:0))),i&&!~(r+"").trim().indexOf(" ")?Ua(t,n,r,i)+i:r},NP=function(t,n,i,s){if(!i||i==="none"){var r=yu(n,t,1),a=r&&Li(t,r,1);a&&a!==i?(n=r,i=a):n==="borderColor"&&(i=Li(t,"borderTopColor"))}var o=new jn(this._pt,t.style,n,0,1,zy),l=0,u=0,c,f,h,d,v,y,_,p,m,x,S,b;if(o.b=i,o.e=s,i+="",s+="",s.substring(0,6)==="var(--"&&(s=Li(t,s.substring(4,s.indexOf(")")))),s==="auto"&&(y=t.style[n],t.style[n]=s,s=Li(t,n)||s,y?t.style[n]=y:Oa(t,n)),c=[i,s],Ly(c),i=c[0],s=c[1],h=i.match(wo)||[],b=s.match(wo)||[],b.length){for(;f=wo.exec(s);)_=f[0],m=s.substring(l,f.index),v?v=(v+1)%5:(m.substr(-5)==="rgba("||m.substr(-5)==="hsla(")&&(v=1),_!==(y=h[u++]||"")&&(d=parseFloat(y)||0,S=y.substr((d+"").length),_.charAt(1)==="="&&(_=Ro(d,_)+S),p=parseFloat(_),x=_.substr((p+"").length),l=wo.lastIndex-x.length,x||(x=x||ci.units[n]||S,l===s.length&&(s+=x,o.e+=x)),S!==x&&(d=Ua(t,n,y,x)||0),o._pt={_next:o._pt,p:m||u===1?m:",",s:d,c:p-d,m:v&&v<4||n==="zIndex"?Math.round:0});o.c=l<s.length?s.substring(l,s.length):""}else o.r=n==="display"&&s==="none"?xw:yw;return Ey.test(s)&&(o.e=0),this._pt=o,o},gw={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},LP=function(t){var n=t.split(" "),i=n[0],s=n[1]||"50%";return(i==="top"||i==="bottom"||s==="left"||s==="right")&&(t=i,i=s,s=t),n[0]=gw[i]||i,n[1]=gw[s]||s,n.join(" ")},OP=function(t,n){if(n.tween&&n.tween._time===n.tween._dur){var i=n.t,s=i.style,r=n.u,a=i._gsap,o,l,u;if(r==="all"||r===!0)s.cssText="",l=1;else for(r=r.split(","),u=r.length;--u>-1;)o=r[u],Ir[o]&&(l=1,o=o==="transformOrigin"?hi:He),Oa(i,o);l&&(Oa(i,He),a&&(a.svg&&i.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",wh(i,1),a.uncache=1,Sw(s)))}},Lm={clearProps:function(t,n,i,s,r){if(r.data!=="isFromStart"){var a=t._pt=new jn(t._pt,n,i,0,0,OP);return a.u=s,a.pr=-10,a.tween=r,t._props.push(i),1}}},Ah=[1,0,0,1,0,0],Aw={},ww=function(t){return t==="matrix(1, 0, 0, 1, 0, 0)"||t==="none"||!t},_w=function(t){var n=Li(t,He);return ww(n)?Ah:n.substr(7).match(Ty).map(qe)},Jy=function(t,n){var i=t._gsap||Ra(t),s=t.style,r=_w(t),a,o,l,u;return i.svg&&t.getAttribute("transform")?(l=t.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?Ah:r):(r===Ah&&!t.offsetParent&&t!==_u&&!i.svg&&(l=s.display,s.display="block",a=t.parentNode,(!a||!t.offsetParent&&!t.getBoundingClientRect().width)&&(u=1,o=t.nextElementSibling,_u.appendChild(t)),r=_w(t),l?s.display=l:Oa(t,"display"),u&&(o?a.insertBefore(t,o):a?a.appendChild(t):_u.removeChild(t))),n&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Wy=function(t,n,i,s,r,a){var o=t._gsap,l=r||Jy(t,!0),u=o.xOrigin||0,c=o.yOrigin||0,f=o.xOffset||0,h=o.yOffset||0,d=l[0],v=l[1],y=l[2],_=l[3],p=l[4],m=l[5],x=n.split(" "),S=parseFloat(x[0])||0,b=parseFloat(x[1])||0,T,g,M,R;i?l!==Ah&&(g=d*_-v*y)&&(M=S*(_/g)+b*(-y/g)+(y*m-_*p)/g,R=S*(-v/g)+b*(d/g)-(d*m-v*p)/g,S=M,b=R):(T=Tw(t),S=T.x+(~x[0].indexOf("%")?S/100*T.width:S),b=T.y+(~(x[1]||x[0]).indexOf("%")?b/100*T.height:b)),s||s!==!1&&o.smooth?(p=S-u,m=b-c,o.xOffset=f+(p*d+m*y)-p,o.yOffset=h+(p*v+m*_)-m):o.xOffset=o.yOffset=0,o.xOrigin=S,o.yOrigin=b,o.smooth=!!s,o.origin=n,o.originIsAbsolute=!!i,t.style[hi]="0px 0px",a&&(La(a,o,"xOrigin",u,S),La(a,o,"yOrigin",c,b),La(a,o,"xOffset",f,o.xOffset),La(a,o,"yOffset",h,o.yOffset)),t.setAttribute("data-svg-origin",S+" "+b)},wh=function(t,n){var i=t._gsap||new Oy(t);if("x"in i&&!n&&!i.uncache)return i;var s=t.style,r=i.scaleX<0,a="px",o="deg",l=getComputedStyle(t),u=Li(t,hi)||"0",c,f,h,d,v,y,_,p,m,x,S,b,T,g,M,R,w,O,I,N,P,H,X,B,K,W,$,ft,vt,Gt,q,at;return c=f=h=y=_=p=m=x=S=0,d=v=1,i.svg=!!(t.getCTM&&Ew(t)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(s[He]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[He]!=="none"?l[He]:"")),s.scale=s.rotate=s.translate="none"),g=Jy(t,i.svg),i.svg&&(i.uncache?(K=t.getBBox(),u=i.xOrigin-K.x+"px "+(i.yOrigin-K.y)+"px",B=""):B=!n&&t.getAttribute("data-svg-origin"),Wy(t,B||u,!!B||i.originIsAbsolute,i.smooth!==!1,g)),b=i.xOrigin||0,T=i.yOrigin||0,g!==Ah&&(O=g[0],I=g[1],N=g[2],P=g[3],c=H=g[4],f=X=g[5],g.length===6?(d=Math.sqrt(O*O+I*I),v=Math.sqrt(P*P+N*N),y=O||I?gu(I,O)*Lo:0,m=N||P?gu(N,P)*Lo+y:0,m&&(v*=Math.abs(Math.cos(m*vu))),i.svg&&(c-=b-(b*O+T*N),f-=T-(b*I+T*P))):(at=g[6],Gt=g[7],$=g[8],ft=g[9],vt=g[10],q=g[11],c=g[12],f=g[13],h=g[14],M=gu(at,vt),_=M*Lo,M&&(R=Math.cos(-M),w=Math.sin(-M),B=H*R+$*w,K=X*R+ft*w,W=at*R+vt*w,$=H*-w+$*R,ft=X*-w+ft*R,vt=at*-w+vt*R,q=Gt*-w+q*R,H=B,X=K,at=W),M=gu(-N,vt),p=M*Lo,M&&(R=Math.cos(-M),w=Math.sin(-M),B=O*R-$*w,K=I*R-ft*w,W=N*R-vt*w,q=P*w+q*R,O=B,I=K,N=W),M=gu(I,O),y=M*Lo,M&&(R=Math.cos(M),w=Math.sin(M),B=O*R+I*w,K=H*R+X*w,I=I*R-O*w,X=X*R-H*w,O=B,H=K),_&&Math.abs(_)+Math.abs(y)>359.9&&(_=y=0,p=180-p),d=qe(Math.sqrt(O*O+I*I+N*N)),v=qe(Math.sqrt(X*X+at*at)),M=gu(H,X),m=Math.abs(M)>2e-4?M*Lo:0,S=q?1/(q<0?-q:q):0),i.svg&&(B=t.getAttribute("transform"),i.forceCSS=t.setAttribute("transform","")||!ww(Li(t,He)),B&&t.setAttribute("transform",B))),Math.abs(m)>90&&Math.abs(m)<270&&(r?(d*=-1,m+=y<=0?180:-180,y+=y<=0?180:-180):(v*=-1,m+=m<=0?180:-180)),n=n||i.uncache,i.x=c-((i.xPercent=c&&(!n&&i.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-c)?-50:0)))?t.offsetWidth*i.xPercent/100:0)+a,i.y=f-((i.yPercent=f&&(!n&&i.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-f)?-50:0)))?t.offsetHeight*i.yPercent/100:0)+a,i.z=h+a,i.scaleX=qe(d),i.scaleY=qe(v),i.rotation=qe(y)+o,i.rotationX=qe(_)+o,i.rotationY=qe(p)+o,i.skewX=m+o,i.skewY=x+o,i.transformPerspective=S+a,(i.zOrigin=parseFloat(u.split(" ")[2])||!n&&i.zOrigin||0)&&(s[hi]=Om(u)),i.xOffset=i.yOffset=0,i.force3D=ci.force3D,i.renderTransform=i.svg?IP:bw?Rw:UP,i.uncache=0,i},Om=function(t){return(t=t.split(" "))[0]+" "+t[1]},Gy=function(t,n,i){var s=wn(n);return qe(parseFloat(n)+parseFloat(Ua(t,"x",i+"px",s)))+s},UP=function(t,n){n.z="0px",n.rotationY=n.rotationX="0deg",n.force3D=0,Rw(t,n)},Do="0deg",Eh="0px",No=") ",Rw=function(t,n){var i=n||this,s=i.xPercent,r=i.yPercent,a=i.x,o=i.y,l=i.z,u=i.rotation,c=i.rotationY,f=i.rotationX,h=i.skewX,d=i.skewY,v=i.scaleX,y=i.scaleY,_=i.transformPerspective,p=i.force3D,m=i.target,x=i.zOrigin,S="",b=p==="auto"&&t&&t!==1||p===!0;if(x&&(f!==Do||c!==Do)){var T=parseFloat(c)*vu,g=Math.sin(T),M=Math.cos(T),R;T=parseFloat(f)*vu,R=Math.cos(T),a=Gy(m,a,g*R*-x),o=Gy(m,o,-Math.sin(T)*-x),l=Gy(m,l,M*R*-x+x)}_!==Eh&&(S+="perspective("+_+No),(s||r)&&(S+="translate("+s+"%, "+r+"%) "),(b||a!==Eh||o!==Eh||l!==Eh)&&(S+=l!==Eh||b?"translate3d("+a+", "+o+", "+l+") ":"translate("+a+", "+o+No),u!==Do&&(S+="rotate("+u+No),c!==Do&&(S+="rotateY("+c+No),f!==Do&&(S+="rotateX("+f+No),(h!==Do||d!==Do)&&(S+="skew("+h+", "+d+No),(v!==1||y!==1)&&(S+="scale("+v+", "+y+No),m.style[He]=S||"translate(0, 0)"},IP=function(t,n){var i=n||this,s=i.xPercent,r=i.yPercent,a=i.x,o=i.y,l=i.rotation,u=i.skewX,c=i.skewY,f=i.scaleX,h=i.scaleY,d=i.target,v=i.xOrigin,y=i.yOrigin,_=i.xOffset,p=i.yOffset,m=i.forceCSS,x=parseFloat(a),S=parseFloat(o),b,T,g,M,R;l=parseFloat(l),u=parseFloat(u),c=parseFloat(c),c&&(c=parseFloat(c),u+=c,l+=c),l||u?(l*=vu,u*=vu,b=Math.cos(l)*f,T=Math.sin(l)*f,g=Math.sin(l-u)*-h,M=Math.cos(l-u)*h,u&&(c*=vu,R=Math.tan(u-c),R=Math.sqrt(1+R*R),g*=R,M*=R,c&&(R=Math.tan(c),R=Math.sqrt(1+R*R),b*=R,T*=R)),b=qe(b),T=qe(T),g=qe(g),M=qe(M)):(b=f,M=h,T=g=0),(x&&!~(a+"").indexOf("px")||S&&!~(o+"").indexOf("px"))&&(x=Ua(d,"x",a,"px"),S=Ua(d,"y",o,"px")),(v||y||_||p)&&(x=qe(x+v-(v*b+y*g)+_),S=qe(S+y-(v*T+y*M)+p)),(s||r)&&(R=d.getBBox(),x=qe(x+s/100*R.width),S=qe(S+r/100*R.height)),R="matrix("+b+","+T+","+g+","+M+","+x+","+S+")",d.setAttribute("transform",R),m&&(d.style[He]=R)},PP=function(t,n,i,s,r){var a=360,o=cn(r),l=parseFloat(r)*(o&&~r.indexOf("rad")?Lo:1),u=l-s,c=s+u+"deg",f,h;return o&&(f=r.split("_")[1],f==="short"&&(u%=a,u!==u%(a/2)&&(u+=u<0?a:-a)),f==="cw"&&u<0?u=(u+a*hw)%a-~~(u/a)*a:f==="ccw"&&u>0&&(u=(u-a*hw)%a-~~(u/a)*a)),t._pt=h=new jn(t._pt,n,i,s,u,vP),h.e=c,h.u="deg",t._props.push(i),h},vw=function(t,n){for(var i in n)t[i]=n[i];return t},BP=function(t,n,i){var s=vw({},i._gsap),r="perspective,force3D,transformOrigin,svgOrigin",a=i.style,o,l,u,c,f,h,d,v;s.svg?(u=i.getAttribute("transform"),i.setAttribute("transform",""),a[He]=n,o=wh(i,1),Oa(i,He),i.setAttribute("transform",u)):(u=getComputedStyle(i)[He],a[He]=n,o=wh(i,1),a[He]=u);for(l in Ir)u=s[l],c=o[l],u!==c&&r.indexOf(l)<0&&(d=wn(u),v=wn(c),f=d!==v?Ua(i,l,u,v):parseFloat(u),h=parseFloat(c),t._pt=new jn(t._pt,o,l,f,h-f,Vy),t._pt.u=v||0,t._props.push(l));vw(o,s)};Qn("padding,margin,Width,Radius",function(e,t){var n="Top",i="Right",s="Bottom",r="Left",a=(t<3?[n,i,s,r]:[n+r,n+i,s+i,s+r]).map(function(o){return t<2?e+o:"border"+o+e});Lm[t>1?"border"+e:e]=function(o,l,u,c,f){var h,d;if(arguments.length<4)return h=a.map(function(v){return Ur(o,v,u)}),d=h.join(" "),d.split(h[0]).length===5?h[0]:d;h=(c+"").split(" "),d={},a.forEach(function(v,y){return d[v]=h[y]=h[y]||h[(y-1)/2|0]}),o.init(l,d,f)}});var Ky={name:"css",register:Xy,targetTest:function(t){return t.style&&t.nodeType},init:function(t,n,i,s,r){var a=this._props,o=t.style,l=i.vars.startAt,u,c,f,h,d,v,y,_,p,m,x,S,b,T,g,M,R;qy||Xy(),this.styles=this.styles||Mw(t),M=this.styles.props,this.tween=i;for(y in n)if(y!=="autoRound"&&(c=n[y],!(oi[y]&&Iy(y,n,i,s,t,r)))){if(d=typeof c,v=Lm[y],d==="function"&&(c=c.call(i,s,t,r),d=typeof c),d==="string"&&~c.indexOf("random(")&&(c=mu(c)),v)v(this,t,y,c,i)&&(g=1);else if(y.substr(0,2)==="--")u=(getComputedStyle(t).getPropertyValue(y)+"").trim(),c+="",Lr.lastIndex=0,Lr.test(u)||(_=wn(u),p=wn(c),p?_!==p&&(u=Ua(t,y,u,p)+p):_&&(c+=_)),this.add(o,"setProperty",u,c,s,r,0,0,y),a.push(y),M.push(y,0,o[y]);else if(d!=="undefined"){if(l&&y in l?(u=typeof l[y]=="function"?l[y].call(i,s,t,r):l[y],cn(u)&&~u.indexOf("random(")&&(u=mu(u)),wn(u+"")||u==="auto"||(u+=ci.units[y]||wn(Ur(t,y))||""),(u+"").charAt(1)==="="&&(u=Ur(t,y))):u=Ur(t,y),h=parseFloat(u),m=d==="string"&&c.charAt(1)==="="&&c.substr(0,2),m&&(c=c.substr(2)),f=parseFloat(c),y in er&&(y==="autoAlpha"&&(h===1&&Ur(t,"visibility")==="hidden"&&f&&(h=0),M.push("visibility",0,o.visibility),La(this,o,"visibility",h?"inherit":"hidden",f?"inherit":"hidden",!f)),y!=="scale"&&y!=="transform"&&(y=er[y],~y.indexOf(",")&&(y=y.split(",")[0]))),x=y in Ir,x){if(this.styles.save(y),R=c,d==="string"&&c.substring(0,6)==="var(--"){if(c=Li(t,c.substring(4,c.indexOf(")"))),c.substring(0,5)==="calc("){var w=t.style.perspective;t.style.perspective=c,c=Li(t,"perspective"),w?t.style.perspective=w:Oa(t,"perspective")}f=parseFloat(c)}if(S||(b=t._gsap,b.renderTransform&&!n.parseTransform||wh(t,n.parseTransform),T=n.smoothOrigin!==!1&&b.smooth,S=this._pt=new jn(this._pt,o,He,0,1,b.renderTransform,b,0,-1),S.dep=1),y==="scale")this._pt=new jn(this._pt,b,"scaleY",b.scaleY,(m?Ro(b.scaleY,m+f):f)-b.scaleY||0,Vy),this._pt.u=0,a.push("scaleY",y),y+="X";else if(y==="transformOrigin"){M.push(hi,0,o[hi]),c=LP(c),b.svg?Wy(t,c,0,T,0,this):(p=parseFloat(c.split(" ")[2])||0,p!==b.zOrigin&&La(this,b,"zOrigin",b.zOrigin,p),La(this,o,y,Om(u),Om(c)));continue}else if(y==="svgOrigin"){Wy(t,c,1,T,0,this);continue}else if(y in Aw){PP(this,b,y,h,m?Ro(h,m+c):c);continue}else if(y==="smoothOrigin"){La(this,b,"smooth",b.smooth,c);continue}else if(y==="force3D"){b[y]=c;continue}else if(y==="transform"){BP(this,c,t);continue}}else y in o||(y=yu(y)||y);if(x||(f||f===0)&&(h||h===0)&&!_P.test(c)&&y in o)_=(u+"").substr((h+"").length),f||(f=0),p=wn(c)||(y in ci.units?ci.units[y]:_),_!==p&&(h=Ua(t,y,u,p)),this._pt=new jn(this._pt,x?b:o,y,h,(m?Ro(h,m+f):f)-h,!x&&(p==="px"||y==="zIndex")&&n.autoRound!==!1?SP:Vy),this._pt.u=p||0,x&&R!==c?(this._pt.b=u,this._pt.e=R,this._pt.r=xP):_!==p&&p!=="%"&&(this._pt.b=u,this._pt.r=yP);else if(y in o)NP.call(this,t,y,u,m?m+c:c);else if(y in t)this.add(t,y,u||t[y],m?m+c:c,s,r);else if(y!=="parseTransform"){wm(y,c);continue}x||(y in o?M.push(y,0,o[y]):typeof t[y]=="function"?M.push(y,2,t[y]()):M.push(y,1,u||t[y])),a.push(y)}}g&&Hy(this)},render:function(t,n){if(n.tween._time||!Yy())for(var i=n._pt;i;)i.r(t,i.d),i=i._next;else n.styles.revert()},get:Ur,aliases:er,getSetter:function(t,n,i){var s=er[n];return s&&s.indexOf(",")<0&&(n=s),n in Ir&&n!==hi&&(t._gsap.x||Ur(t,"x"))?i&&cw===i?n==="scale"?EP:TP:(cw=i||{})&&(n==="scale"?AP:wP):t.style&&!Am(t.style[n])?MP:~n.indexOf("-")?bP:Nm(t,n)},core:{_removeProperty:Oa,_getMatrix:Jy}};Fn.utils.checkPrefix=yu;Fn.core.getStyleSaver=Mw;(function(e,t,n,i){var s=Qn(e+","+t+","+n,function(r){Ir[r]=1});Qn(t,function(r){ci.units[r]="deg",Aw[r]=1}),er[s[13]]=e+","+t,Qn(i,function(r){var a=r.split(":");er[a[1]]=s[a[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Qn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(e){ci.units[e]="px"});Fn.registerPlugin(Ky);var Um=Fn.registerPlugin(Ky)||Fn,B4=Um.core.Tween;var Oi={cover:{band:"BELGIAN CAFE \xB7 CHICAGO FRENCH MARKET",title:["BILLAL'S","CAFE"],sub:"Menu Book \u2014 cr\xEApes, Li\xE8ge waffles, baguette sandwiches, pastries & espresso.",img:"https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=900&q=80&auto=format&fit=crop"},welcome:{kick:"WELCOME",title:["BONJOUR,","CHICAGO."],text:"A Belgian cafe inside the French Market \u2014 made to order at Space #14, for carryout, curbside pickup and catering.",steps:[["Pick your page","Cr\xEApes, waffles, baguettes or drinks \u2014 everything is arranged by section in this book."],["Order your way","WhatsApp us, or order ahead on Toast and DoorDash."],["Collect at Space #14","131 N Clinton St, Chicago, IL 60661 \u2014 inside Chicago French Market."]]},sections:[{tab:"Cr\xEApes",kick:"SECTION 01",title:["CR\xCAPES"],img:"https://images.unsplash.com/photo-1519676867240-f03562e64548?w=900&q=80&auto=format&fit=crop",dishes:[["Nutella Cr\xEApe","Folded cr\xEApe with Nutella.",""],["Apricot Cr\xEApe","Folded cr\xEApe with apricot.",""],["Apple Caramel Cr\xEApe","Apple and caramel, folded warm.",""],["Strawberry-Banana Cr\xE8me Br\xFBl\xE9e Cr\xEApe","Strawberry, banana and cr\xE8me br\xFBl\xE9e in one cr\xEApe.",""]]},{tab:"Waffles",kick:"SECTION 02",title:["LI\xC8GE WAFFLES","& PASTRIES"],img:"https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=900&h=620&q=80&auto=format&fit=crop&crop=bottom",dishes:[["Plain Li\xE8ge Waffle","The Belgian classic, plain and warm.","$8.00"],["Pastries","Fresh pastries at the counter \u2014 ask what came out of the oven today.",""]]},{tab:"Baguettes",kick:"SECTION 03",title:["BAGUETTES","& SAVOURY"],img:"https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=900&q=80&auto=format&fit=crop",dishes:[["Croque Monsieur","The French grilled ham-and-cheese classic.","$8.50"],["Le Dagobert Baguette","Our signature baguette sandwich.",""],["Spicy Tuna Baguette","Baguette with spicy tuna.",""]]},{tab:"Drinks",kick:"SECTION 04",title:["COFFEE","& DRINKS"],img:"https://images.unsplash.com/photo-1541167760496-1628856ab772?w=900&q=80&auto=format&fit=crop",dishes:[["Latte Br\xFBl\xE9","Our br\xFBl\xE9e latte.",""],["Espresso","Straight, strong, Belgian cafe style.",""],["Moroccan Mint Tea","Fresh mint tea, poured hot.",""],["Fresh Orange Juice","Squeezed fresh.",""]]}],visit:{kick:"VISIT",title:["FIND US."],address:["Space #14, 131 N Clinton St","Chicago, IL 60661","Inside Chicago French Market"],hours:[["Monday \u2013 Friday","7:30 AM \u2013 7 PM"],["Saturday","9 AM \u2013 4 PM"],["Sunday","Closed"]]},back:{title:"MERCI.",text:"See you at Space #14 \u2014 Chicago French Market."}},Ba=[{type:"cover"},{type:"welcome"},...Oi.sections.map(e=>({type:"section",s:e})),{type:"visit"},{type:"back"}],zP=[{label:"Cover",page:0},...Oi.sections.map((e,t)=>({label:e.tab,page:t+2})),{label:"Visit",page:6}],Hn=1024,za=1420,de={paper:"#f8f2e4",ink:"#26221d",muted:"#6f675c",red:"#ce171e",red2:"#a51117",char:"#242324",cream:"#f4ecdc",line:"#d8cbb2"};function Ia(e,t,n,i,s,r){let a=t.split(" "),o="",l=i;for(let u of a){let c=o?o+" "+u:u;e.measureText(c).width>s&&o?(e.fillText(o,n,l),o=u,l+=r):o=c}return o&&e.fillText(o,n,l),l+r}function Cw(e,t,n,i,s,r){if(!t){e.fillStyle="#3a332a",e.fillRect(n,i,s,r);return}let a=Math.max(s/t.width,r/t.height),o=t.width*a,l=t.height*a;e.save(),e.beginPath(),e.rect(n,i,s,r),e.clip(),e.drawImage(t,n+(s-o)/2,i+(r-l)/2,o,l),e.restore()}function Pa(e,t,n,i,s,r){e.save(),e.translate(n,i),e.transform(1,0,-.12,1,0,0),e.font=`${s}px Anton, sans-serif`,e.fillStyle=r,e.fillText(t,0,0),e.restore()}function FP(e,t){e.fillStyle=de.paper,e.fillRect(0,0,Hn,za);let n=e.createLinearGradient(t==="left"?Hn:0,0,t==="left"?Hn-150:150,0);n.addColorStop(0,"rgba(80,60,25,.28)"),n.addColorStop(1,"rgba(80,60,25,0)"),e.fillStyle=n,e.fillRect(0,0,Hn,za)}function Rh(e,t,n){e.font="700 26px Roboto",e.fillStyle="#a3937a",e.textAlign=n==="left"?"left":"right",e.fillText(`${t+1} / ${Ba.length}`,n==="left"?64:Hn-64,za-48),e.textAlign="left"}function HP(e,t,n){let i=document.createElement("canvas");i.width=Hn,i.height=za;let s=i.getContext("2d"),r=Ba[e];if(r.type==="cover")return s.fillStyle=de.char,s.fillRect(0,0,Hn,za),s.fillStyle=de.red,s.fillRect(0,0,Hn,86),s.font="700 27px Roboto",s.fillStyle="#fff",s.fillText(Oi.cover.band,56,56),Pa(s,Oi.cover.title[0],56,330,158,de.cream),Pa(s,Oi.cover.title[1],56,478,158,de.red),s.font="36px Roboto",s.fillStyle="#b9b6b7",Ia(s,Oi.cover.sub,60,570,860,52),Cw(s,n.cover,0,za-520,Hn,520),Rh(s,e,t),i;if(r.type==="back")return s.fillStyle=de.red2,s.fillRect(0,0,Hn,za),s.font="700 28px Roboto",s.fillStyle="#fff",s.fillText("BILLAL'S CAFE",64,300),Pa(s,Oi.back.title,60,470,170,"#fff"),s.font="38px Roboto",Ia(s,Oi.back.text,64,570,820,56),Rh(s,e,t),i;if(FP(s,t),r.type==="welcome"){let l=Oi.welcome;s.font="700 28px Roboto",s.fillStyle=de.red,s.fillText(l.kick,64,110),l.title.forEach((c,f)=>Pa(s,c,60,225+f*118,112,de.ink)),s.font="38px Roboto",s.fillStyle=de.ink;let u=Ia(s,l.text,64,520,880,56)+50;return l.steps.forEach((c,f)=>{Pa(s,"0"+(f+1),60,u+8,54,de.red),s.font="700 38px Roboto",s.fillStyle=de.ink,s.fillText(c[0],170,u),s.font="34px Roboto",s.fillStyle=de.muted,u=Ia(s,c[1],170,u+52,790,48)+56}),Rh(s,e,t),i}if(r.type==="visit"){let l=Oi.visit;s.font="700 28px Roboto",s.fillStyle=de.red,s.fillText(l.kick,64,110),Pa(s,l.title[0],60,235,118,de.ink),s.font="40px Roboto",s.fillStyle=de.ink,l.address.forEach((c,f)=>s.fillText(c,64,350+f*58));let u=620;return l.hours.forEach(c=>{s.font="38px Roboto",s.fillStyle=de.ink,s.fillText(c[0],64,u),s.font="700 38px Roboto",s.textAlign="right",s.fillText(c[1],Hn-64,u),s.textAlign="left",s.strokeStyle=de.line,s.setLineDash([6,8]),s.beginPath(),s.moveTo(64,u+26),s.lineTo(Hn-64,u+26),s.stroke(),u+=104}),s.font="700 30px Roboto",s.fillStyle=de.red2,s.fillText("ORDER: WHATSAPP \xB7 TOAST \xB7 DOORDASH",64,u+40),s.font="32px Roboto",s.fillStyle=de.muted,Ia(s,"elhayanibillal1510@gmail.com \xB7 +1 (323) 377-6150 \xB7 Carryout, curbside ordering & catering.",64,u+110,880,48),Rh(s,e,t),i}let a=r.s;Cw(s,n[a.tab],56,48,Hn-112,420),s.font="700 27px Roboto",s.fillStyle=de.red,s.fillText(a.kick,64,545),a.title.forEach((l,u)=>Pa(s,l,60,650+u*102,96,de.ink));let o=650+a.title.length*102+36;return a.dishes.forEach(l=>{s.font="700 41px Roboto",s.fillStyle=de.ink;let u=Math.min(s.measureText(l[0]).width,760);s.measureText(l[0]).width>760?o=Ia(s,l[0],64,o,760,50)-6:s.fillText(l[0],64,o),l[2]&&(s.font="44px Anton",s.fillStyle=de.red2,s.textAlign="right",s.fillText(l[2],Hn-64,o),s.textAlign="left"),s.strokeStyle="#c3b28d",s.setLineDash([2,9]),s.lineWidth=3,s.beginPath(),s.moveTo(74+u,o-12),s.lineTo(Hn-(l[2]?190:80),o-12),s.stroke(),s.setLineDash([]),s.font="33px Roboto",s.fillStyle=de.muted,o=Ia(s,l[1],64,o+50,880,44)+34,s.strokeStyle=de.line,s.setLineDash([6,8]),s.lineWidth=2,s.beginPath(),s.moveTo(64,o-16),s.lineTo(Hn-64,o-16),s.stroke(),s.setLineDash([]),o+=30}),a.dishes.length<3&&(s.save(),s.translate(64,o+10),s.rotate(-.026),s.strokeStyle=de.red,s.lineWidth=4,s.strokeRect(0,0,760,150),Pa(s,"MADE TO ORDER",34,72,52,de.red2),s.font="30px Roboto",s.fillStyle=de.muted,s.fillText("Warm from the iron at Space #14.",34,120),s.restore(),o+=210),s.font="29px Roboto",s.fillStyle=de.muted,Ia(s,"Prices shown where published \u2014 ask at the counter for today's full menu.",64,Math.max(o+20,za-150),880,40),Rh(s,e,t),i}function Dw(e){return new Promise(t=>{let n=new Image;n.crossOrigin="anonymous",n.onload=()=>t(n),n.onerror=()=>t(null),n.src=e})}var ts=2.2,xu=3.05,Qy=class{constructor(t,n,i){this.mobile=i,this.cur=0,this.busy=!1,this.textures=n,this.renderer=new fm({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(devicePixelRatio,2)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Sp,t.appendChild(this.renderer.domElement),this.scene=new Pc,this.camera=new In(38,1,.1,60),this.scene.add(new jc(16773855,1.15));let s=new Qc(16777215,2.2);s.position.set(3.5,5,7),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),this.scene.add(s);let r=new Jc(16757626,12,20);r.position.set(-4,2,4),this.scene.add(r);let a=new on(new Rr(30,16),new Wc({opacity:.42}));a.rotation.x=-Math.PI/2,a.position.y=-1.78,a.receiveShadow=!0,this.scene.add(a),this.book=new zs,this.book.rotation.x=-.07,this.scene.add(this.book);let o=new Ws({color:2761504,roughness:.62,metalness:.05}),l=new Ws({color:15195072,roughness:.95});this.leftParts=[],[-1,1].forEach(d=>{let v=new on(new ks(ts+.1,xu+.1,.07),o);v.position.set(d*(ts/2+.015),0,-.1),v.castShadow=!0,this.book.add(v),d<0&&this.leftParts.push(v);let y=new on(new ks(ts-.03,xu-.04,.09),l);y.position.set(d*(ts/2),0,-.045),this.book.add(y),d<0&&this.leftParts.push(y);for(let _=0;_<5;_++){let p=new on(new ks(.012,xu-.06,.012),new tu({color:13352348}));p.position.set(d*(ts-.01),0,-.075+_*.018),this.book.add(p),d<0&&this.leftParts.push(p)}});let u=new on(new Xc(.085,.085,xu+.1,24),new Ws({color:8196117,roughness:.55}));u.position.set(0,0,-.09),this.book.add(u);let c=d=>{let v=new on(new Rr(ts,xu),new Ws({roughness:.92}));return v.position.set(d*ts/2,0,.012),v.receiveShadow=!0,this.book.add(v),v};this.leftPage=c(-1),this.rightPage=c(1);let f=new Rr(ts,xu,56,1);f.translate(ts/2,0,0),this.sheetGeo=f,this.sheetBase=f.attributes.position.array.slice(),this.sheetFront=new on(f,new Ws({side:qs,roughness:.92})),this.sheetBack=new on(f,new Ws({side:En,roughness:.92})),this.sheetFront.castShadow=!0,this.sheet=new zs,this.sheet.add(this.sheetFront,this.sheetBack),this.sheet.visible=!1,this.book.add(this.sheet),this.mouse={x:0,y:0},this.clock=new $c,this.resize=d=>{let v=d.clientWidth,y=d.clientHeight;this.renderer.setSize(v,y),this.camera.aspect=v/y;let _=this.mobile?2.75:5.05,m=3.85/2/Math.tan(am.degToRad(this.camera.fov/2)),x=_/2/(Math.tan(am.degToRad(this.camera.fov/2))*this.camera.aspect);this.camera.position.set(0,.25,Math.max(m,x)+.4),this.camera.lookAt(0,0,0),this.camera.updateProjectionMatrix()},this.setSpread(0);let h=()=>{requestAnimationFrame(h);let d=this.clock.getElapsedTime();this.book.position.y=Math.sin(d*.9)*.035,this.book.rotation.y+=(this.mouse.x*.14-this.book.rotation.y)*.05,this.book.rotation.x+=(-.07+this.mouse.y*.05-this.book.rotation.x)*.05,this.renderer.render(this.scene,this.camera)};h()}tex(t,n){return this.textures[t][n]}setSpread(t){this.cur=t,this.sheet.visible=!1,this.leftParts.forEach(n=>n.visible=!this.mobile),this.mobile?(this.book.position.x=-ts/2,this.leftPage.visible=!1,this.rightPage.material.map=this.tex(t,"right")):(this.book.position.x=0,this.leftPage.visible=!0,this.leftPage.material.map=this.tex(t,"left"),this.rightPage.material.map=this.tex(t+1,"right")),this.leftPage.material.needsUpdate=!0,this.rightPage.material.needsUpdate=!0}bend(t,n){let i=n>0?t*Math.PI:Math.PI*(1-t),r=(n>0?1:-1)*.95*Math.sin(Math.PI*t)/ts,a=this.sheetGeo.attributes.position;for(let o=0;o<a.count;o++){let l=this.sheetBase[o*3],u=this.sheetBase[o*3+1],c=l/ts,f,h;Math.abs(r)<1e-4?(f=l*Math.cos(i),h=l*Math.sin(i)):(f=(Math.sin(i)-Math.sin(i-r*l))/r,h=(Math.cos(i-r*l)-Math.cos(i))/r),h+=.07*Math.sin(Math.PI*t)*Math.sin(Math.PI*c),a.setXYZ(o,f,u,h)}a.needsUpdate=!0,this.sheetGeo.computeVertexNormals(),this.sheet.position.z=.03+.05*Math.sin(Math.PI*t)}prepareFlip(t,n){this.sheet.visible=!0;let i=(s,r)=>{let a=this.tex(s,r).clone();a.wrapS=Yl,a.repeat.x=-1,a.needsUpdate=!0,this.sheetBack.material.map=a,this.sheetBack.material.needsUpdate=!0};this.mobile?n>0?(this.rightPage.material.map=this.tex(t,"right"),this.sheetFront.material.map=this.tex(this.cur,"right"),i(t,"left")):(this.sheetFront.material.map=this.tex(t,"right"),i(t,"left")):n>0?(this.rightPage.material.map=this.tex(t+1,"right"),this.sheetFront.material.map=this.tex(this.cur+1,"right"),i(t,"left")):(this.leftPage.material.map=this.tex(t,"left"),this.sheetFront.material.map=this.tex(t+1,"right"),i(this.cur,"left")),this.sheetFront.material.needsUpdate=!0,this.rightPage.material.needsUpdate=!0,this.leftPage.material.needsUpdate=!0,this.bend(0,n)}flipTo(t,n,i){if(this.busy||t===this.cur)return;this.busy=!0,this.prepareFlip(t,n);let s={p:0};Um.to(s,{p:1,duration:1.25,ease:"power2.inOut",onUpdate:()=>this.bend(s.p,n),onComplete:()=>{this.busy=!1,this.setSpread(t),i&&i()}})}dragFlip(t,n){return this.busy?null:(this.busy=!0,this.prepareFlip(t,n),{p:0,set:i=>this.bend(i,n),finish:(i,s)=>{let r={p:this._dp||0};Um.to(r,{p:i?1:0,duration:.55,ease:"power2.out",onUpdate:()=>this.bend(r.p,n),onComplete:()=>{this.busy=!1,this.setSpread(i?t:this.cur),s&&s(i)}})}})}};function GP(){let e=(0,Lt.useRef)(null),t=(0,Lt.useRef)(null),n=(0,Lt.useRef)(null),[i,s]=(0,Lt.useState)(0),[r,a]=(0,Lt.useState)(!1),[o,l]=(0,Lt.useState)(!1),[u,c]=(0,Lt.useState)(()=>matchMedia("(max-width:760px)").matches),f=u?1:2,h=u?Ba.length-1:Ba.length-2;(0,Lt.useEffect)(()=>{let m=matchMedia("(max-width:760px)"),x=()=>c(m.matches);return m.addEventListener("change",x),()=>m.removeEventListener("change",x)},[]),(0,Lt.useEffect)(()=>{let m=!1,x=setTimeout(()=>{r||l(!0)},9e3);return(async()=>{try{await Promise.race([Promise.all([document.fonts.load("100px Anton"),document.fonts.load("700 40px Roboto")]),new Promise(M=>setTimeout(M,2500))]);let S={cover:await Dw(Oi.cover.img)};for(let M of Oi.sections)S[M.tab]=await Dw(M.img);if(m)return;let b=Ba.map((M,R)=>({left:null,right:null}));Ba.forEach((M,R)=>{["left","right"].forEach(w=>{let O=new Gc(HP(R,w,S));O.colorSpace=Yn,O.anisotropy=8,b[R][w]=O})});let T=new Qy(e.current,b,u);t.current=T,T.resize(e.current),a(!0),clearTimeout(x);let g=new ResizeObserver(()=>T.resize(e.current));g.observe(e.current),t.current._ro=g}catch(S){console.error(S),l(!0)}})(),()=>{m=!0,clearTimeout(x)}},[]),(0,Lt.useEffect)(()=>{let m=t.current;if(!m||!r)return;m.mobile=u;let x=u?i:Math.floor(i/2)*2;x!==i&&s(x),m.setSpread(x),m.resize(e.current)},[u,r]);let d=(0,Lt.useCallback)(m=>{let x=t.current;if(!x||x.busy)return;let S=i+m*f;S<0||S>h||x.flipTo(S,m,()=>s(S))},[i,f,h]),v=m=>{let x=t.current;if(!x||x.busy)return;let S=u?m:Math.floor(m/2)*2;S!==i&&(Math.abs(S-i)===f?x.flipTo(S,S>i?1:-1,()=>s(S)):(x.setSpread(S),s(S)))};(0,Lt.useEffect)(()=>{let m=x=>{x.key==="ArrowRight"&&d(1),x.key==="ArrowLeft"&&d(-1)};return addEventListener("keydown",m),()=>removeEventListener("keydown",m)},[d]);let y=m=>{n.current={x:m.clientX,flip:null,target:null,dir:0}},_=m=>{let x=t.current;x&&(x.mouse.x=(m.clientX/innerWidth-.5)*2,x.mouse.y=(m.clientY/innerHeight-.5)*2);let S=n.current;if(!S||!x)return;let b=m.clientX-S.x;if(!S.flip&&Math.abs(b)>24){let T=b<0?1:-1,g=i+T*f;if(g<0||g>h)return;S.dir=T,S.target=g,S.flip=x.dragFlip(g,T)}if(S.flip){let T=Math.min(1,Math.abs(b)/320);x._dp=T,S.flip.set(T),S.p=T}},p=()=>{let m=n.current;n.current=null,m&&m.flip&&m.flip.finish((m.p||0)>.32,x=>{x&&s(m.target)})};return Lt.default.createElement("div",null,Lt.default.createElement("header",{className:"top"},Lt.default.createElement("div",{className:"brand"},"BILLAL'S ",Lt.default.createElement("b",null,"CAFE")),Lt.default.createElement("a",{className:"pill",href:"https://wa.me/13233776150",target:"_blank",rel:"noopener"},"WhatsApp order")),Lt.default.createElement("div",{className:"head"},Lt.default.createElement("h1",null,"The ",Lt.default.createElement("span",null,"Menu")),Lt.default.createElement("p",{className:"sub"},"Belgian cr\xEApes, Li\xE8ge waffles, baguettes, pastries & espresso \u2014 inside Chicago French Market, Space #14. Drag the page to flip the book.")),Lt.default.createElement("nav",{className:"tabs"},zP.map(m=>Lt.default.createElement("button",{key:m.label,className:"tab"+((u?m.page===i:m.page===i||m.page===i+1)?" on":""),onClick:()=>v(m.page)},m.label))),Lt.default.createElement("main",{className:"stage"},Lt.default.createElement("div",{className:"book3d",ref:e,onPointerDown:y,onPointerMove:_,onPointerUp:p,onPointerLeave:p,role:"img","aria-label":"Billal's Cafe menu book \u2014 drag or use arrows to turn pages"},!r&&!o&&Lt.default.createElement("div",{className:"loading"},"Opening the book\u2026")),o&&Lt.default.createElement("div",{className:"fallback"},Oi.sections.map(m=>Lt.default.createElement("section",{key:m.tab},Lt.default.createElement("h2",null,m.tab),m.dishes.map(x=>Lt.default.createElement("p",{key:x[0]},Lt.default.createElement("b",null,x[0]),x[2]?" \u2014 "+x[2]:"",Lt.default.createElement("br",null),Lt.default.createElement("span",null,x[1])))))),Lt.default.createElement("div",{className:"controls"},Lt.default.createElement("button",{className:"nav","aria-label":"Previous page",disabled:i<=0,onClick:()=>d(-1)},"\u2039"),Lt.default.createElement("div",{className:"count"},u?`Page ${i+1} / ${Ba.length}`:`Spread ${i/2+1} / ${Ba.length/2}`),Lt.default.createElement("button",{className:"nav","aria-label":"Next page",disabled:i>=h,onClick:()=>d(1)},"\u203A")),Lt.default.createElement("div",{className:"orderbar"},Lt.default.createElement("a",{className:"btn red",href:"https://wa.me/13233776150",target:"_blank",rel:"noopener"},"WhatsApp"),Lt.default.createElement("a",{className:"btn",href:"https://toast.app/r/billal-s-cafe-131-north-clinton-street-space-14",target:"_blank",rel:"noopener"},"Toast"),Lt.default.createElement("a",{className:"btn",href:"https://www.doordash.com/store/billals-cafe-53106047/",target:"_blank",rel:"noopener"},"DoorDash"),Lt.default.createElement("a",{className:"btn",href:"https://www.google.com/maps/search/?api=1&query=Billal%27s+Cafe+131+N+Clinton+St+Chicago+IL+60661",target:"_blank",rel:"noopener"},"Directions")),Lt.default.createElement("p",{className:"hint"},"Drag the page, tap a section, or use arrows \u2014 every page flips in 3D")))}(0,Nw.createRoot)(document.getElementById("root")).render(Lt.default.createElement(GP,null));})();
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
