var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t,n)=>()=>{if(n)throw n[0];try{return e&&(t=e(e=0)),t}catch(e){throw n=[e],e}},s=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),c=(e,n)=>{let r={};for(var i in e)t(r,i,{get:e[i],enumerable:!0});return n||t(r,Symbol.toStringTag,{value:`Module`}),r},l=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},u=(n,r,a)=>(a=n==null?{}:e(i(n)),l(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n)),d=e=>a.call(e,`module.exports`)?e[`module.exports`]:l(t({},`__esModule`,{value:!0}),e);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var f=s((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function te(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ne(e,t){return te(e.type,t,e.props)}function re(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function ie(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ae=/\/+/g;function T(e,t){return typeof e==`object`&&e&&e.key!=null?ie(``+e.key):t.toString(36)}function oe(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+T(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(ae,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(re(o)&&(o=ne(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ae,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+T(a,u),c+=se(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+T(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(oe(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var E=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},D={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!re(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=D,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ee.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return te(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ee.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return te(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=re,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,E)}catch(e){E(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.7`})),p=s(((e,t)=>{t.exports=f()})),m=s((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,S||(S=!0,re());else{var t=n(l);t!==null&&T(x,t.startTime-e)}}var S=!1,C=-1,w=5,ee=-1;function te(){return g?!0:!(e.unstable_now()-ee<w)}function ne(){if(g=!1,S){var t=e.unstable_now();ee=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&te());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&T(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?re():S=!1}}}var re;if(typeof y==`function`)re=function(){y(ne)};else if(typeof MessageChannel<`u`){var ie=new MessageChannel,ae=ie.port2;ie.port1.onmessage=ne,re=function(){ae.postMessage(null)}}else re=function(){_(ne,0)};function T(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,T(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,re()))),r},e.unstable_shouldYield=te,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),h=s(((e,t)=>{t.exports=m()})),g=s((e=>{var t=p();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.7`})),_=s(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=g()})),v=s((e=>{var t=h(),n=p(),r=_();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function u(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function d(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=d(e),t!==null)return t;e=e.sibling}return null}var f=Object.assign,m=Symbol.for(`react.element`),g=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),S=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),w=Symbol.for(`react.forward_ref`),ee=Symbol.for(`react.suspense`),te=Symbol.for(`react.suspense_list`),ne=Symbol.for(`react.memo`),re=Symbol.for(`react.lazy`),ie=Symbol.for(`react.activity`),ae=Symbol.for(`react.memo_cache_sentinel`),T=Symbol.iterator;function oe(e){return typeof e!=`object`||!e?null:(e=T&&e[T]||e[`@@iterator`],typeof e==`function`?e:null)}var se=Symbol.for(`react.client.reference`);function ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case ee:return`Suspense`;case te:return`SuspenseList`;case ie:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case C:return e.displayName||`Context`;case S:return(e._context.displayName||`Context`)+`.Consumer`;case w:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ne:return t=e.displayName||null,t===null?ce(e.type)||`Memo`:t;case re:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var le=Array.isArray,E=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue={pending:!1,data:null,method:null,action:null},de=[],fe=-1;function pe(e){return{current:e}}function me(e){0>fe||(e.current=de[fe],de[fe]=null,fe--)}function O(e,t){fe++,de[fe]=e.current,e.current=t}var he=pe(null),ge=pe(null),_e=pe(null),ve=pe(null);function ye(e,t){switch(O(_e,t),O(ge,e),O(he,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}me(he),O(he,e)}function be(){me(he),me(ge),me(_e)}function xe(e){e.memoizedState!==null&&O(ve,e);var t=he.current,n=Hd(t,e.type);t!==n&&(O(ge,e),O(he,n))}function Se(e){ge.current===e&&(me(he),me(ge)),ve.current===e&&(me(ve),Qf._currentValue=ue)}var Ce,we;function Te(e){if(Ce===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ce=t&&t[1]||``,we=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ce+e+we}var Ee=!1;function De(e,t){if(!e||Ee)return``;Ee=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ee=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Te(n):``}function Oe(e,t){switch(e.tag){case 26:case 27:case 5:return Te(e.type);case 16:return Te(`Lazy`);case 13:return e.child!==t&&t!==null?Te(`Suspense Fallback`):Te(`Suspense`);case 19:return Te(`SuspenseList`);case 0:case 15:return De(e.type,!1);case 11:return De(e.type.render,!1);case 1:return De(e.type,!0);case 31:return Te(`Activity`);default:return``}}function ke(e){try{var t=``,n=null;do t+=Oe(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ae=Object.prototype.hasOwnProperty,je=t.unstable_scheduleCallback,Me=t.unstable_cancelCallback,Ne=t.unstable_shouldYield,Pe=t.unstable_requestPaint,Fe=t.unstable_now,Ie=t.unstable_getCurrentPriorityLevel,Le=t.unstable_ImmediatePriority,Re=t.unstable_UserBlockingPriority,ze=t.unstable_NormalPriority,Be=t.unstable_LowPriority,Ve=t.unstable_IdlePriority,He=t.log,Ue=t.unstable_setDisableYieldValue,We=null,Ge=null;function Ke(e){if(typeof He==`function`&&Ue(e),Ge&&typeof Ge.setStrictMode==`function`)try{Ge.setStrictMode(We,e)}catch{}}var qe=Math.clz32?Math.clz32:Xe,Je=Math.log,Ye=Math.LN2;function Xe(e){return e>>>=0,e===0?32:31-(Je(e)/Ye|0)|0}var Ze=256,Qe=262144,$e=4194304;function et(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function tt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=et(n))):i=et(o):i=et(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=et(n))):i=et(o)):i=et(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function nt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function rt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function it(){var e=$e;return $e<<=1,!($e&62914560)&&($e=4194304),e}function at(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ot(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function st(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-qe(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-qe(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function lt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-qe(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ut(e,t){var n=t&-t;return n=n&42?1:dt(n),(n&(e.suspendedLanes|t))===0?n:0}function dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ft(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function pt(){var e=D.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function mt(e,t){var n=D.p;try{return D.p=e,t()}finally{D.p=n}}var ht=Math.random().toString(36).slice(2),gt=`__reactFiber$`+ht,_t=`__reactProps$`+ht,vt=`__reactContainer$`+ht,yt=`__reactEvents$`+ht,bt=`__reactListeners$`+ht,xt=`__reactHandles$`+ht,St=`__reactResources$`+ht,Ct=`__reactMarker$`+ht;function wt(e){delete e[gt],delete e[_t],delete e[yt],delete e[bt],delete e[xt]}function Tt(e){var t=e[gt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[vt]||n[gt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[gt])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function Et(e){if(e=e[gt]||e[vt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Dt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Ot(e){var t=e[St];return t||=e[St]={hoistableStyles:new Map,hoistableScripts:new Map},t}function kt(e){e[Ct]=!0}var At=new Set,jt={};function Mt(e,t){Nt(e,t),Nt(e+`Capture`,t)}function Nt(e,t){for(jt[e]=t,e=0;e<t.length;e++)At.add(t[e])}var Pt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Ft={},It={};function Lt(e){return Ae.call(It,e)?!0:Ae.call(Ft,e)?!1:Pt.test(e)?It[e]=!0:(Ft[e]=!0,!1)}function Rt(e,t,n){if(Lt(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function zt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Bt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Vt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Ht(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Ut(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Wt(e){if(!e._valueTracker){var t=Ht(e)?`checked`:`value`;e._valueTracker=Ut(e,t,``+e[t])}}function Gt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Ht(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Kt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var qt=/[\n"\\]/g;function Jt(e){return e.replace(qt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Yt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Vt(t)):e.value!==``+Vt(t)&&(e.value=``+Vt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Zt(e,o,Vt(n)):Zt(e,o,Vt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Vt(s):e.removeAttribute(`name`)}function Xt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Wt(e);return}n=n==null?``:``+Vt(n),t=t==null?n:``+Vt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Wt(e)}function Zt(e,t,n){t===`number`&&Kt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Qt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Vt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function $t(e,t,n){if(t!=null&&(t=``+Vt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Vt(n)}function en(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(le(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Vt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Wt(e)}function tn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var nn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function rn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||nn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function an(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&rn(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&rn(e,o,t[o])}function on(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var sn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),cn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ln(e){return cn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function un(){}var dn=null;function fn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var pn=null,mn=null;function hn(e){var t=Et(e);if(t&&(e=t.stateNode)){var n=e[_t]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Yt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Jt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[_t]||null;if(!a)throw Error(i(90));Yt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Gt(r)}break a;case`textarea`:$t(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Qt(e,!!n.multiple,t,!1)}}}var gn=!1;function _n(e,t,n){if(gn)return e(t,n);gn=!0;try{return e(t)}finally{if(gn=!1,(pn!==null||mn!==null)&&(xu(),pn&&(t=pn,e=mn,mn=pn=null,hn(t),e)))for(t=0;t<e.length;t++)hn(e[t])}}function vn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[_t]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var yn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),bn=!1;if(yn)try{var xn={};Object.defineProperty(xn,"passive",{get:function(){bn=!0}}),window.addEventListener(`test`,xn,xn),window.removeEventListener(`test`,xn,xn)}catch{bn=!1}var Sn=null,Cn=null,wn=null;function Tn(){if(wn)return wn;var e,t=Cn,n=t.length,r,i=`value`in Sn?Sn.value:Sn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return wn=i.slice(e,1<r?1-r:void 0)}function En(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Dn(){return!0}function On(){return!1}function kn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Dn:On,this.isPropagationStopped=On,this}return f(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Dn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Dn)},persist:function(){},isPersistent:Dn}),t}var An={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jn=kn(An),Mn=f({},An,{view:0,detail:0}),Nn=kn(Mn),Pn,Fn,In,Ln=f({},Mn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==In&&(In&&e.type===`mousemove`?(Pn=e.screenX-In.screenX,Fn=e.screenY-In.screenY):Fn=Pn=0,In=e),Pn)},movementY:function(e){return`movementY`in e?e.movementY:Fn}}),Rn=kn(Ln),zn=kn(f({},Ln,{dataTransfer:0})),Bn=kn(f({},Mn,{relatedTarget:0})),Vn=kn(f({},An,{animationName:0,elapsedTime:0,pseudoElement:0})),Hn=kn(f({},An,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Un=kn(f({},An,{data:0})),Wn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Gn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Kn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function qn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Kn[e])?!!t[e]:!1}function Jn(){return qn}var Yn=kn(f({},Mn,{key:function(e){if(e.key){var t=Wn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=En(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Gn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jn,charCode:function(e){return e.type===`keypress`?En(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?En(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Xn=kn(f({},Ln,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Zn=kn(f({},Mn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jn})),Qn=kn(f({},An,{propertyName:0,elapsedTime:0,pseudoElement:0})),$n=kn(f({},Ln,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),er=kn(f({},An,{newState:0,oldState:0})),tr=[9,13,27,32],nr=yn&&`CompositionEvent`in window,rr=null;yn&&`documentMode`in document&&(rr=document.documentMode);var ir=yn&&`TextEvent`in window&&!rr,ar=yn&&(!nr||rr&&8<rr&&11>=rr),or=` `,sr=!1;function cr(e,t){switch(e){case`keyup`:return tr.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function lr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var ur=!1;function dr(e,t){switch(e){case`compositionend`:return lr(t);case`keypress`:return t.which===32?(sr=!0,or):null;case`textInput`:return e=t.data,e===or&&sr?null:e;default:return null}}function fr(e,t){if(ur)return e===`compositionend`||!nr&&cr(e,t)?(e=Tn(),wn=Cn=Sn=null,ur=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return ar&&t.locale!==`ko`?null:t.data;default:return null}}var pr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function mr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!pr[e.type]:t===`textarea`}function hr(e,t,n,r){pn?mn?mn.push(r):mn=[r]:pn=r,t=Ed(t,`onChange`),0<t.length&&(n=new jn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var gr=null,_r=null;function vr(e){bd(e,0)}function yr(e){if(Gt(Dt(e)))return e}function br(e,t){if(e===`change`)return t}var xr=!1;if(yn){var Sr;if(yn){var Cr=`oninput`in document;if(!Cr){var wr=document.createElement(`div`);wr.setAttribute(`oninput`,`return;`),Cr=typeof wr.oninput==`function`}Sr=Cr}else Sr=!1;xr=Sr&&(!document.documentMode||9<document.documentMode)}function Tr(){gr&&(gr.detachEvent(`onpropertychange`,Er),_r=gr=null)}function Er(e){if(e.propertyName===`value`&&yr(_r)){var t=[];hr(t,_r,e,fn(e)),_n(vr,t)}}function Dr(e,t,n){e===`focusin`?(Tr(),gr=t,_r=n,gr.attachEvent(`onpropertychange`,Er)):e===`focusout`&&Tr()}function Or(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return yr(_r)}function kr(e,t){if(e===`click`)return yr(t)}function Ar(e,t){if(e===`input`||e===`change`)return yr(t)}function jr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Mr=typeof Object.is==`function`?Object.is:jr;function Nr(e,t){if(Mr(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ae.call(t,i)||!Mr(e[i],t[i]))return!1}return!0}function Pr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Fr(e,t){var n=Pr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Pr(n)}}function Ir(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ir(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Lr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Kt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Kt(e.document)}return t}function Rr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var zr=yn&&`documentMode`in document&&11>=document.documentMode,Br=null,Vr=null,Hr=null,Ur=!1;function Wr(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ur||Br==null||Br!==Kt(r)||(r=Br,`selectionStart`in r&&Rr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Hr&&Nr(Hr,r)||(Hr=r,r=Ed(Vr,`onSelect`),0<r.length&&(t=new jn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Br)))}function Gr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Kr={animationend:Gr(`Animation`,`AnimationEnd`),animationiteration:Gr(`Animation`,`AnimationIteration`),animationstart:Gr(`Animation`,`AnimationStart`),transitionrun:Gr(`Transition`,`TransitionRun`),transitionstart:Gr(`Transition`,`TransitionStart`),transitioncancel:Gr(`Transition`,`TransitionCancel`),transitionend:Gr(`Transition`,`TransitionEnd`)},qr={},Jr={};yn&&(Jr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Kr.animationend.animation,delete Kr.animationiteration.animation,delete Kr.animationstart.animation),`TransitionEvent`in window||delete Kr.transitionend.transition);function Yr(e){if(qr[e])return qr[e];if(!Kr[e])return e;var t=Kr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Jr)return qr[e]=t[n];return e}var k=Yr(`animationend`),Xr=Yr(`animationiteration`),Zr=Yr(`animationstart`),Qr=Yr(`transitionrun`),$r=Yr(`transitionstart`),ei=Yr(`transitioncancel`),ti=Yr(`transitionend`),ni=new Map,ri=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ri.push(`scrollEnd`);function ii(e,t){ni.set(e,t),Mt(t,[e])}var ai=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},oi=[],si=0,ci=0;function li(){for(var e=si,t=ci=si=0;t<e;){var n=oi[t];oi[t++]=null;var r=oi[t];oi[t++]=null;var i=oi[t];oi[t++]=null;var a=oi[t];if(oi[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&pi(n,i,a)}}function ui(e,t,n,r){oi[si++]=e,oi[si++]=t,oi[si++]=n,oi[si++]=r,ci|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function di(e,t,n,r){return ui(e,t,n,r),mi(e)}function fi(e,t){return ui(e,null,null,t),mi(e)}function pi(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-qe(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function mi(e){if(50<fu)throw fu=0,pu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var hi={};function gi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function _i(e,t,n,r){return new gi(e,t,n,r)}function vi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function yi(e,t){var n=e.alternate;return n===null?(n=_i(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function bi(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function xi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)vi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,he.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case ie:return e=_i(31,n,t,a),e.elementType=ie,e.lanes=o,e;case y:return Si(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=_i(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case ee:return e=_i(13,n,t,a),e.elementType=ee,e.lanes=o,e;case te:return e=_i(19,n,t,a),e.elementType=te,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case C:s=10;break a;case S:s=9;break a;case w:s=11;break a;case ne:s=14;break a;case re:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=_i(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function Si(e,t,n,r){return e=_i(7,e,r,t),e.lanes=n,e}function Ci(e,t,n){return e=_i(6,e,null,t),e.lanes=n,e}function wi(e){var t=_i(18,null,null,0);return t.stateNode=e,t}function A(e,t,n){return t=_i(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ti=new WeakMap;function Ei(e,t){if(typeof e==`object`&&e){var n=Ti.get(e);return n===void 0?(t={value:e,source:t,stack:ke(t)},Ti.set(e,t),t):n}return{value:e,source:t,stack:ke(t)}}var Di=[],Oi=0,j=null,ki=0,Ai=[],ji=0,Mi=null,Ni=1,Pi=``;function Fi(e,t){Di[Oi++]=ki,Di[Oi++]=j,j=e,ki=t}function Ii(e,t,n){Ai[ji++]=Ni,Ai[ji++]=Pi,Ai[ji++]=Mi,Mi=e;var r=Ni;e=Pi;var i=32-qe(r)-1;r&=~(1<<i),n+=1;var a=32-qe(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Ni=1<<32-qe(t)+i|n<<i|r,Pi=a+e}else Ni=1<<a|n<<i|r,Pi=e}function Li(e){e.return!==null&&(Fi(e,1),Ii(e,1,0))}function Ri(e){for(;e===j;)j=Di[--Oi],Di[Oi]=null,ki=Di[--Oi],Di[Oi]=null;for(;e===Mi;)Mi=Ai[--ji],Ai[ji]=null,Pi=Ai[--ji],Ai[ji]=null,Ni=Ai[--ji],Ai[ji]=null}function zi(e,t){Ai[ji++]=Ni,Ai[ji++]=Pi,Ai[ji++]=Mi,Ni=t.id,Pi=t.overflow,Mi=e}var Bi=null,M=null,N=!1,Vi=null,P=!1,Hi=Error(i(519));function Ui(e){throw Ji(Ei(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Hi}function Wi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[gt]=e,t[_t]=r,n){case`dialog`:Z(`cancel`,t),Z(`close`,t);break;case`iframe`:case`object`:case`embed`:Z(`load`,t);break;case`video`:case`audio`:for(n=0;n<vd.length;n++)Z(vd[n],t);break;case`source`:Z(`error`,t);break;case`img`:case`image`:case`link`:Z(`error`,t),Z(`load`,t);break;case`details`:Z(`toggle`,t);break;case`input`:Z(`invalid`,t),Xt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Z(`invalid`,t);break;case`textarea`:Z(`invalid`,t),en(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Z(`beforetoggle`,t),Z(`toggle`,t)),r.onScroll!=null&&Z(`scroll`,t),r.onScrollEnd!=null&&Z(`scrollend`,t),r.onClick!=null&&(t.onclick=un),t=!0):t=!1,t||Ui(e,!0)}function F(e){for(Bi=e.return;Bi;)switch(Bi.tag){case 5:case 31:case 13:P=!1;return;case 27:case 3:P=!0;return;default:Bi=Bi.return}}function Gi(e){if(e!==Bi)return!1;if(!N)return F(e),N=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&M&&Ui(e),F(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));M=uf(e)}else t===27?(t=M,Zd(e.type)?(e=lf,lf=null,M=e):M=t):M=Bi?cf(e.stateNode.nextSibling):null;return!0}function Ki(){M=Bi=null,N=!1}function qi(){var e=Vi;return e!==null&&(Ql===null?Ql=e:Ql.push.apply(Ql,e),Vi=null),e}function Ji(e){Vi===null?Vi=[e]:Vi.push(e)}var Yi=pe(null),Xi=null,Zi=null;function Qi(e,t,n){O(Yi,t._currentValue),t._currentValue=n}function $i(e){e._currentValue=Yi.current,me(Yi)}function ea(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function ta(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),ea(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ea(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function na(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Mr(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ve.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&ta(t,e,n,r),t.flags|=262144}function ra(e){for(e=e.firstContext;e!==null;){if(!Mr(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function ia(e){Xi=e,Zi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function aa(e){return sa(Xi,e)}function oa(e,t){return Xi===null&&ia(e),sa(e,t)}function sa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Zi===null){if(e===null)throw Error(i(308));Zi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Zi=Zi.next=t;return n}var ca=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},la=t.unstable_scheduleCallback,I=t.unstable_NormalPriority,L={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function ua(){return{controller:new ca,data:new Map,refCount:0}}function da(e){e.refCount--,e.refCount===0&&la(I,function(){e.controller.abort()})}var fa=null,pa=0,ma=0,ha=null;function ga(e,t){if(fa===null){var n=fa=[];pa=0,ma=fd(),ha={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return pa++,t.then(_a,_a),t}function _a(){if(--pa===0&&fa!==null){ha!==null&&(ha.status=`fulfilled`);var e=fa;fa=null,ma=0,ha=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function va(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var ya=E.S;E.S=function(e,t){tu=Fe(),typeof t==`object`&&t&&typeof t.then==`function`&&ga(e,t),ya!==null&&ya(e,t)};var ba=pe(null);function xa(){var e=ba.current;return e===null?G.pooledCache:e}function Sa(e,t){t===null?O(ba,ba.current):O(ba,t.pool)}function Ca(){var e=xa();return e===null?null:{parent:L._currentValue,pool:e}}var wa=Error(i(460)),Ta=Error(i(474)),Ea=Error(i(542)),Da={then:function(){}};function Oa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ka(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(un,un),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Na(e),e;default:if(typeof t.status==`string`)t.then(un,un);else{if(e=G,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Na(e),e}throw ja=t,wa}}function Aa(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ja=e,wa):e}}var ja=null;function Ma(){if(ja===null)throw Error(i(459));var e=ja;return ja=null,e}function Na(e){if(e===wa||e===Ea)throw Error(i(483))}var Pa=null,Fa=0;function Ia(e){var t=Fa;return Fa+=1,Pa===null&&(Pa=[]),ka(Pa,e,t)}function La(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Ra(e,t){throw t.$$typeof===m?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function za(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=yi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Ci(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===re&&Aa(i)===t.type)?(t=a(t,n.props),La(t,n),t.return=e,t):(t=xi(n.type,n.key,n.props,null,e.mode,r),La(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=A(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=Si(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Ci(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case g:return n=xi(t.type,t.key,t.props,null,e.mode,n),La(n,t),n.return=e,n;case v:return t=A(t,e.mode,n),t.return=e,t;case re:return t=Aa(t),f(e,t,n)}if(le(t)||oe(t))return t=Si(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Ia(t),n);if(t.$$typeof===C)return f(e,oa(e,t),n);Ra(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case g:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case re:return n=Aa(n),p(e,t,n,r)}if(le(n)||oe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Ia(n),r);if(n.$$typeof===C)return p(e,t,oa(e,n),r);Ra(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case g:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case re:return r=Aa(r),m(e,t,n,r,i)}if(le(r)||oe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Ia(r),i);if(r.$$typeof===C)return m(e,t,n,oa(t,r),i);Ra(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),N&&Fi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return N&&Fi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),N&&Fi(i,h),l}function _(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),N&&Fi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return N&&Fi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),N&&Fi(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case g:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===re&&Aa(l)===r.type){n(e,r.sibling),c=a(r,o.props),La(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=Si(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=xi(o.type,o.key,o.props,null,e.mode,c),La(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=A(o,e.mode,c),c.return=e,e=c}return s(e);case re:return o=Aa(o),b(e,r,o,c)}if(le(o))return h(e,r,o,c);if(oe(o)){if(l=oe(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),_(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Ia(o),c);if(o.$$typeof===C)return b(e,r,oa(e,o),c);Ra(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Ci(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{Fa=0;var i=b(e,t,n,r);return Pa=null,i}catch(t){if(t===wa||t===Ea)throw t;var a=_i(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ba=za(!0),Va=za(!1),Ha=!1;function Ua(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Wa(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ga(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ka(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,W&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=mi(e),pi(e,null,n),t}return ui(e,r,t,n),mi(e)}function qa(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}function Ja(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Ya=!1;function Xa(){if(Ya){var e=ha;if(e!==null)throw e}}function Za(e,t,n,r){Ya=!1;var i=e.updateQueue;Ha=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var p=s.lane&-536870913,m=p!==s.lane;if(m?(q&p)===p:(r&p)===p){p!==0&&p===ma&&(Ya=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var h=e,g=s;p=t;var _=n;switch(g.tag){case 1:if(h=g.payload,typeof h==`function`){d=h.call(_,d,p);break a}d=h;break a;case 3:h.flags=h.flags&-65537|128;case 0:if(h=g.payload,p=typeof h==`function`?h.call(_,d,p):h,p==null)break a;d=f({},d,p);break a;case 2:Ha=!0}}p=s.callback,p!==null&&(e.flags|=64,m&&(e.flags|=8192),m=i.callbacks,m===null?i.callbacks=[p]:m.push(p))}else m={lane:p,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=m,c=d):u=u.next=m,o|=p;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;m=s,s=m.next,m.next=null,i.lastBaseUpdate=m,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Kl|=o,e.lanes=o,e.memoizedState=d}}function Qa(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function $a(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)Qa(n[e],t)}var eo=pe(null),to=pe(0);function no(e,t){e=Gl,O(to,e),O(eo,t),Gl=e|t.baseLanes}function ro(){O(to,Gl),O(eo,eo.current)}function io(){Gl=to.current,me(eo),me(to)}var ao=pe(null),oo=null;function so(e){var t=e.alternate;O(po,po.current&1),O(ao,e),oo===null&&(t===null||eo.current!==null||t.memoizedState!==null)&&(oo=e)}function co(e){O(po,po.current),O(ao,e),oo===null&&(oo=e)}function lo(e){e.tag===22?(O(po,po.current),O(ao,e),oo===null&&(oo=e)):uo(e)}function uo(){O(po,po.current),O(ao,ao.current)}function fo(e){me(ao),oo===e&&(oo=null),me(po)}var po=pe(0);function mo(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ho=0,R=null,z=null,go=null,_o=!1,vo=!1,yo=!1,bo=0,xo=0,So=null,Co=0;function B(){throw Error(i(321))}function wo(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Mr(e[n],t[n]))return!1;return!0}function To(e,t,n,r,i,a){return ho=a,R=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,E.H=e===null||e.memoizedState===null?Hs:Us,yo=!1,a=n(r,i),yo=!1,vo&&(a=Do(t,n,r,i)),Eo(e),a}function Eo(e){E.H=Vs;var t=z!==null&&z.next!==null;if(ho=0,go=z=R=null,_o=!1,xo=0,So=null,t)throw Error(i(300));e===null||oc||(e=e.dependencies,e!==null&&ra(e)&&(oc=!0))}function Do(e,t,n,r){R=e;var a=0;do{if(vo&&(So=null),xo=0,vo=!1,25<=a)throw Error(i(301));if(a+=1,go=z=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}E.H=Ws,o=t(n,r)}while(vo);return o}function Oo(){var e=E.H,t=e.useState()[0];return t=typeof t.then==`function`?Fo(t):t,e=e.useState()[0],(z===null?null:z.memoizedState)!==e&&(R.flags|=1024),t}function ko(){var e=bo!==0;return bo=0,e}function Ao(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function jo(e){if(_o){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}_o=!1}ho=0,go=z=R=null,vo=!1,xo=bo=0,So=null}function Mo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return go===null?R.memoizedState=go=e:go=go.next=e,go}function No(){if(z===null){var e=R.alternate;e=e===null?null:e.memoizedState}else e=z.next;var t=go===null?R.memoizedState:go.next;if(t!==null)go=t,z=e;else{if(e===null)throw R.alternate===null?Error(i(467)):Error(i(310));z=e,e={memoizedState:z.memoizedState,baseState:z.baseState,baseQueue:z.baseQueue,queue:z.queue,next:null},go===null?R.memoizedState=go=e:go=go.next=e}return go}function Po(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Fo(e){var t=xo;return xo+=1,So===null&&(So=[]),e=ka(So,e,t),t=R,(go===null?t.memoizedState:go.next)===null&&(t=t.alternate,E.H=t===null||t.memoizedState===null?Hs:Us),e}function Io(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return Fo(e);if(e.$$typeof===C)return aa(e)}throw Error(i(438,String(e)))}function Lo(e){var t=null,n=R.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=R.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Po(),R.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ae;return t.index++,n}function Ro(e,t){return typeof t==`function`?t(e):t}function zo(e){return Bo(No(),z,e)}function Bo(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(ho&f)===f:(q&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ma&&(d=!0);else if((ho&p)===p){u=u.next,p===ma&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,R.lanes|=p,Kl|=p;f=u.action,yo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,R.lanes|=f,Kl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Mr(o,e.memoizedState)&&(oc=!0,d&&(n=ha,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Vo(e){var t=No(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Mr(o,t.memoizedState)||(oc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Ho(e,t,n){var r=R,a=No(),o=N;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Mr((z||a).memoizedState,n);if(s&&(a.memoizedState=n,oc=!0),a=a.queue,ps(Go.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||go!==null&&go.memoizedState.tag&1){if(r.flags|=2048,cs(9,{destroy:void 0},Wo.bind(null,r,a,n,t),null),G===null)throw Error(i(349));o||ho&127||Uo(r,t,n)}return n}function Uo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=R.updateQueue,t===null?(t=Po(),R.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Wo(e,t,n,r){t.value=n,t.getSnapshot=r,Ko(t)&&qo(e)}function Go(e,t,n){return n(function(){Ko(t)&&qo(e)})}function Ko(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Mr(e,n)}catch{return!0}}function qo(e){var t=fi(e,2);t!==null&&gu(t,e,2)}function Jo(e){var t=Mo();if(typeof e==`function`){var n=e;if(e=n(),yo){Ke(!0);try{n()}finally{Ke(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:e},t}function Yo(e,t,n,r){return e.baseState=n,Bo(e,z,typeof r==`function`?r:Ro)}function Xo(e,t,n,r,a){if(Rs(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};E.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Zo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Zo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=E.T,o={};E.T=o;try{var s=n(i,r),c=E.S;c!==null&&c(o,s),Qo(e,t,s)}catch(n){es(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),E.T=a}}else try{a=n(i,r),Qo(e,t,a)}catch(n){es(e,t,n)}}function Qo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){$o(e,t,n)},function(n){return es(e,t,n)}):$o(e,t,n)}function $o(e,t,n){t.status=`fulfilled`,t.value=n,ts(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Zo(e,n)))}function es(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,ts(t),t=t.next;while(t!==r)}e.action=null}function ts(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function ns(e,t){return t}function rs(e,t){if(N){var n=G.formState;if(n!==null){a:{var r=R;if(N){if(M){b:{for(var i=M,a=P;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){M=cf(i.nextSibling),r=i.data===`F!`;break a}}Ui(r)}r=!1}r&&(t=n[0])}}return n=Mo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ns,lastRenderedState:t},n.queue=r,n=Fs.bind(null,R,r),r.dispatch=n,r=Jo(!1),a=Ls.bind(null,R,!1,r.queue),r=Mo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Xo.bind(null,R,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function is(e){return as(No(),z,e)}function as(e,t,n){if(t=Bo(e,t,ns)[0],e=zo(Ro)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=Fo(t)}catch(e){throw e===wa?Ea:e}else r=t;t=No();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(R.flags|=2048,cs(9,{destroy:void 0},os.bind(null,i,n),null)),[r,a,e]}function os(e,t){e.action=t}function ss(e){var t=No(),n=z;if(n!==null)return as(t,n,e);No(),t=t.memoizedState,n=No();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function cs(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=R.updateQueue,t===null&&(t=Po(),R.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ls(){return No().memoizedState}function us(e,t,n,r){var i=Mo();R.flags|=e,i.memoizedState=cs(1|t,{destroy:void 0},n,r===void 0?null:r)}function ds(e,t,n,r){var i=No();r=r===void 0?null:r;var a=i.memoizedState.inst;z!==null&&r!==null&&wo(r,z.memoizedState.deps)?i.memoizedState=cs(t,a,n,r):(R.flags|=e,i.memoizedState=cs(1|t,a,n,r))}function fs(e,t){us(8390656,8,e,t)}function ps(e,t){ds(2048,8,e,t)}function ms(e){R.flags|=4;var t=R.updateQueue;if(t===null)t=Po(),R.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function hs(e){var t=No().memoizedState;return ms({ref:t,nextImpl:e}),function(){if(W&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function gs(e,t){return ds(4,2,e,t)}function _s(e,t){return ds(4,4,e,t)}function vs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function ys(e,t,n){n=n==null?null:n.concat([e]),ds(4,4,vs.bind(null,t,e),n)}function bs(){}function xs(e,t){var n=No();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&wo(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Ss(e,t){var n=No();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&wo(t,r[1]))return r[0];if(r=e(),yo){Ke(!0);try{e()}finally{Ke(!1)}}return n.memoizedState=[r,t],r}function Cs(e,t,n){return n===void 0||ho&1073741824&&!(q&261930)?e.memoizedState=t:(e.memoizedState=n,e=hu(),R.lanes|=e,Kl|=e,n)}function ws(e,t,n,r){return Mr(n,t)?n:eo.current===null?!(ho&42)||ho&1073741824&&!(q&261930)?(oc=!0,e.memoizedState=n):(e=hu(),R.lanes|=e,Kl|=e,t):(e=Cs(e,n,r),Mr(e,t)||(oc=!0),e)}function Ts(e,t,n,r,i){var a=D.p;D.p=a!==0&&8>a?a:8;var o=E.T,s={};E.T=s,Ls(e,!1,t,n);try{var c=i(),l=E.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Is(e,t,va(c,r),mu(e)):Is(e,t,r,mu(e))}catch(n){Is(e,t,{then:function(){},status:`rejected`,reason:n},mu())}finally{D.p=a,o!==null&&s.types!==null&&(o.types=s.types),E.T=o}}function Es(){}function Ds(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Os(e).queue;Ts(e,a,t,ue,n===null?Es:function(){return ks(e),n(r)})}function Os(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ue,baseState:ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:ue},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ro,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ks(e){var t=Os(e);t.next===null&&(t=e.alternate.memoizedState),Is(e,t.next.queue,{},mu())}function As(){return aa(Qf)}function js(){return No().memoizedState}function Ms(){return No().memoizedState}function Ns(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=mu();e=Ga(n);var r=Ka(t,e,n);r!==null&&(gu(r,t,n),qa(r,t,n)),t={cache:ua()},e.payload=t;return}t=t.return}}function Ps(e,t,n){var r=mu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Rs(e)?zs(t,n):(n=di(e,t,n,r),n!==null&&(gu(n,e,r),Bs(n,t,r)))}function Fs(e,t,n){Is(e,t,n,mu())}function Is(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Rs(e))zs(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Mr(s,o))return ui(e,t,i,0),G===null&&li(),!1}catch{}if(n=di(e,t,i,r),n!==null)return gu(n,e,r),Bs(n,t,r),!0}return!1}function Ls(e,t,n,r){if(r={lane:2,revertLane:fd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Rs(e)){if(t)throw Error(i(479))}else t=di(e,n,r,2),t!==null&&gu(t,e,2)}function Rs(e){var t=e.alternate;return e===R||t!==null&&t===R}function zs(e,t){vo=_o=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Bs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}var Vs={readContext:aa,use:Io,useCallback:B,useContext:B,useEffect:B,useImperativeHandle:B,useLayoutEffect:B,useInsertionEffect:B,useMemo:B,useReducer:B,useRef:B,useState:B,useDebugValue:B,useDeferredValue:B,useTransition:B,useSyncExternalStore:B,useId:B,useHostTransitionStatus:B,useFormState:B,useActionState:B,useOptimistic:B,useMemoCache:B,useCacheRefresh:B};Vs.useEffectEvent=B;var Hs={readContext:aa,use:Io,useCallback:function(e,t){return Mo().memoizedState=[e,t===void 0?null:t],e},useContext:aa,useEffect:fs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),us(4194308,4,vs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return us(4194308,4,e,t)},useInsertionEffect:function(e,t){us(4,2,e,t)},useMemo:function(e,t){var n=Mo();t=t===void 0?null:t;var r=e();if(yo){Ke(!0);try{e()}finally{Ke(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=Mo();if(n!==void 0){var i=n(t);if(yo){Ke(!0);try{n(t)}finally{Ke(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ps.bind(null,R,e),[r.memoizedState,e]},useRef:function(e){var t=Mo();return e={current:e},t.memoizedState=e},useState:function(e){e=Jo(e);var t=e.queue,n=Fs.bind(null,R,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:bs,useDeferredValue:function(e,t){return Cs(Mo(),e,t)},useTransition:function(){var e=Jo(!1);return e=Ts.bind(null,R,e.queue,!0,!1),Mo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=R,a=Mo();if(N){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),G===null)throw Error(i(349));q&127||Uo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,fs(Go.bind(null,r,o,e),[e]),r.flags|=2048,cs(9,{destroy:void 0},Wo.bind(null,r,o,n,t),null),n},useId:function(){var e=Mo(),t=G.identifierPrefix;if(N){var n=Pi,r=Ni;n=(r&~(1<<32-qe(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=bo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Co++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:As,useFormState:rs,useActionState:rs,useOptimistic:function(e){var t=Mo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Ls.bind(null,R,!0,n),n.dispatch=t,[e,t]},useMemoCache:Lo,useCacheRefresh:function(){return Mo().memoizedState=Ns.bind(null,R)},useEffectEvent:function(e){var t=Mo(),n={impl:e};return t.memoizedState=n,function(){if(W&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Us={readContext:aa,use:Io,useCallback:xs,useContext:aa,useEffect:ps,useImperativeHandle:ys,useInsertionEffect:gs,useLayoutEffect:_s,useMemo:Ss,useReducer:zo,useRef:ls,useState:function(){return zo(Ro)},useDebugValue:bs,useDeferredValue:function(e,t){return ws(No(),z.memoizedState,e,t)},useTransition:function(){var e=zo(Ro)[0],t=No().memoizedState;return[typeof e==`boolean`?e:Fo(e),t]},useSyncExternalStore:Ho,useId:js,useHostTransitionStatus:As,useFormState:is,useActionState:is,useOptimistic:function(e,t){return Yo(No(),z,e,t)},useMemoCache:Lo,useCacheRefresh:Ms};Us.useEffectEvent=hs;var Ws={readContext:aa,use:Io,useCallback:xs,useContext:aa,useEffect:ps,useImperativeHandle:ys,useInsertionEffect:gs,useLayoutEffect:_s,useMemo:Ss,useReducer:Vo,useRef:ls,useState:function(){return Vo(Ro)},useDebugValue:bs,useDeferredValue:function(e,t){var n=No();return z===null?Cs(n,e,t):ws(n,z.memoizedState,e,t)},useTransition:function(){var e=Vo(Ro)[0],t=No().memoizedState;return[typeof e==`boolean`?e:Fo(e),t]},useSyncExternalStore:Ho,useId:js,useHostTransitionStatus:As,useFormState:ss,useActionState:ss,useOptimistic:function(e,t){var n=No();return z===null?(n.baseState=e,[e,n.queue.dispatch]):Yo(n,z,e,t)},useMemoCache:Lo,useCacheRefresh:Ms};Ws.useEffectEvent=hs;function Gs(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:f({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ks={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=mu(),i=Ga(r);i.payload=t,n!=null&&(i.callback=n),t=Ka(e,i,r),t!==null&&(gu(t,e,r),qa(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=mu(),i=Ga(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ka(e,i,r),t!==null&&(gu(t,e,r),qa(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=mu(),r=Ga(n);r.tag=2,t!=null&&(r.callback=t),t=Ka(e,r,n),t!==null&&(gu(t,e,n),qa(t,e,n))}};function qs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Nr(n,r)||!Nr(i,a):!0}function Js(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ks.enqueueReplaceState(t,t.state,null)}function Ys(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=f({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Xs(e){ai(e)}function Zs(e){console.error(e)}function Qs(e){ai(e)}function $s(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function ec(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function tc(e,t,n){return n=Ga(n),n.tag=3,n.payload={element:null},n.callback=function(){$s(e,t)},n}function nc(e){return e=Ga(e),e.tag=3,e}function rc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){ec(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){ec(t,n,r),typeof i!=`function`&&(iu===null?iu=new Set([this]):iu.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function ic(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&na(t,n,a,!0),n=ao.current,n!==null){switch(n.tag){case 31:case 13:return oo===null?Ou():n.alternate===null&&Y===0&&(Y=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===Da?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Ku(e,r,a)),!1;case 22:return n.flags|=65536,r===Da?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Ku(e,r,a)),!1}throw Error(i(435,n.tag))}return Ku(e,r,a),Ou(),!1}if(N)return t=ao.current,t===null?(r!==Hi&&(t=Error(i(423),{cause:r}),Ji(Ei(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Ei(r,n),a=tc(e.stateNode,r,a),Ja(e,a),Y!==4&&(Y=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Hi&&(e=Error(i(422),{cause:r}),Ji(Ei(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Ei(o,n),Zl===null?Zl=[o]:Zl.push(o),Y!==4&&(Y=2),t===null)return!0;r=Ei(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=tc(n.stateNode,r,e),Ja(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(iu===null||!iu.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=nc(a),rc(a,e,n,r),Ja(n,a),!1}n=n.return}while(n!==null);return!1}var ac=Error(i(461)),oc=!1;function sc(e,t,n,r){t.child=e===null?Va(t,null,n,r):Ba(t,e.child,n,r)}function cc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return ia(t),r=To(e,t,n,o,a,i),s=ko(),e!==null&&!oc?(Ao(e,t,i),Mc(e,t,i)):(N&&s&&Li(t),t.flags|=1,sc(e,t,r,i),t.child)}function lc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!vi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,uc(e,t,a,r,i)):(e=xi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!Nc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Nr:n,n(o,r)&&e.ref===t.ref)return Mc(e,t,i)}return t.flags|=1,e=yi(a,r),e.ref=t.ref,e.return=t,t.child=e}function uc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Nr(a,r)&&e.ref===t.ref)if(oc=!1,t.pendingProps=r=a,Nc(e,i))e.flags&131072&&(oc=!0);else return t.lanes=e.lanes,Mc(e,t,i)}return vc(e,t,n,r,i)}function dc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return pc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Sa(t,a===null?null:a.cachePool),a===null?ro():no(t,a),lo(t);else return r=t.lanes=536870912,pc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Sa(t,null),ro(),uo(t)):(Sa(t,a.cachePool),no(t,a),uo(t),t.memoizedState=null);return sc(e,t,i,n),t.child}function fc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function pc(e,t,n,r,i){var a=xa();return a=a===null?null:{parent:L._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Sa(t,null),ro(),lo(t),e!==null&&na(e,t,r,!0),t.childLanes=i,null}function mc(e,t){return t=Dc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function hc(e,t,n){return Ba(t,e.child,null,n),e=mc(t,t.pendingProps),e.flags|=2,fo(t),t.memoizedState=null,e}function gc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(N){if(r.mode===`hidden`)return e=mc(t,r),t.lanes=536870912,fc(null,e);if(co(t),(e=M)?(e=rf(e,P),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mi===null?null:{id:Ni,overflow:Pi},retryLane:536870912,hydrationErrors:null},n=wi(e),n.return=t,t.child=n,Bi=t,M=null)):e=null,e===null)throw Ui(t);return t.lanes=536870912,null}return mc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(co(t),a)if(t.flags&256)t.flags&=-257,t=hc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(oc||na(e,t,n,!1),a=(n&e.childLanes)!==0,oc||a){if(r=G,r!==null&&(s=ut(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,fi(e,s),gu(r,e,s),ac;Ou(),t=hc(e,t,n)}else e=o.treeContext,M=cf(s.nextSibling),Bi=t,N=!0,Vi=null,P=!1,e!==null&&zi(t,e),t=mc(t,r),t.flags|=4096;return t}return e=yi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function _c(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function vc(e,t,n,r,i){return ia(t),n=To(e,t,n,r,void 0,i),r=ko(),e!==null&&!oc?(Ao(e,t,i),Mc(e,t,i)):(N&&r&&Li(t),t.flags|=1,sc(e,t,n,i),t.child)}function yc(e,t,n,r,i,a){return ia(t),t.updateQueue=null,n=Do(t,r,n,i),Eo(e),r=ko(),e!==null&&!oc?(Ao(e,t,a),Mc(e,t,a)):(N&&r&&Li(t),t.flags|=1,sc(e,t,n,a),t.child)}function bc(e,t,n,r,i){if(ia(t),t.stateNode===null){var a=hi,o=n.contextType;typeof o==`object`&&o&&(a=aa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ks,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ua(t),o=n.contextType,a.context=typeof o==`object`&&o?aa(o):hi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Gs(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Ks.enqueueReplaceState(a,a.state,null),Za(t,r,a,i),Xa(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=Ys(n,s);a.props=c;var l=a.context,u=n.contextType;o=hi,typeof u==`object`&&u&&(o=aa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Js(t,a,r,o),Ha=!1;var f=t.memoizedState;a.state=f,Za(t,r,a,i),Xa(),l=t.memoizedState,s||f!==l||Ha?(typeof d==`function`&&(Gs(t,n,d,r),l=t.memoizedState),(c=Ha||qs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Wa(e,t),o=t.memoizedProps,u=Ys(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=hi,typeof l==`object`&&l&&(c=aa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Js(t,a,r,c),Ha=!1,f=t.memoizedState,a.state=f,Za(t,r,a,i),Xa();var p=t.memoizedState;o!==d||f!==p||Ha||e!==null&&e.dependencies!==null&&ra(e.dependencies)?(typeof s==`function`&&(Gs(t,n,s,r),p=t.memoizedState),(u=Ha||qs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ra(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,_c(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ba(t,e.child,null,i),t.child=Ba(t,null,n,i)):sc(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Mc(e,t,i),e}function xc(e,t,n,r){return Ki(),t.flags|=256,sc(e,t,n,r),t.child}var Sc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Cc(e){return{baseLanes:e,cachePool:Ca()}}function wc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Yl),e}function Tc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(po.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(N){if(a?so(t):uo(t),(e=M)?(e=rf(e,P),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Mi===null?null:{id:Ni,overflow:Pi},retryLane:536870912,hydrationErrors:null},n=wi(e),n.return=t,t.child=n,Bi=t,M=null)):e=null,e===null)throw Ui(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(uo(t),a=t.mode,c=Dc({mode:`hidden`,children:c},a),r=Si(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=Cc(n),r.childLanes=wc(e,s,n),t.memoizedState=Sc,fc(null,r)):(so(t),Ec(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(so(t),t.flags&=-257,t=Oc(e,t,n)):t.memoizedState===null?(uo(t),c=r.fallback,a=t.mode,r=Dc({mode:`visible`,children:r.children},a),c=Si(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ba(t,e.child,null,n),r=t.child,r.memoizedState=Cc(n),r.childLanes=wc(e,s,n),t.memoizedState=Sc,t=fc(null,r)):(uo(t),t.child=e.child,t.flags|=128,t=null);else if(so(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Ji({value:r,source:null,stack:null}),t=Oc(e,t,n)}else if(oc||na(e,t,n,!1),s=(n&e.childLanes)!==0,oc||s){if(s=G,s!==null&&(r=ut(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,fi(e,r),gu(s,e,r),ac;af(c)||Ou(),t=Oc(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,M=cf(c.nextSibling),Bi=t,N=!0,Vi=null,P=!1,e!==null&&zi(t,e),t=Ec(t,r.children),t.flags|=4096);return t}return a?(uo(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=yi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=Si(c,a,n,null),c.flags|=2):c=yi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,fc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=Cc(n):(a=c.cachePool,a===null?a=Ca():(l=L._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=wc(e,s,n),t.memoizedState=Sc,fc(e.child,r)):(so(t),n=e.child,e=n.sibling,n=yi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function Ec(e,t){return t=Dc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Dc(e,t){return e=_i(22,e,null,t),e.lanes=0,e}function Oc(e,t,n){return Ba(t,e.child,null,n),e=Ec(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function kc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ea(e.return,t,n)}function Ac(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function jc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=po.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,O(po,o),sc(e,t,r,n),r=N?ki:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&kc(e,n,t);else if(e.tag===19)kc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&mo(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Ac(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&mo(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Ac(t,!0,n,null,a,r);break;case`together`:Ac(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Mc(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Kl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(na(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=yi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=yi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function Nc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&ra(e))):!0}function Pc(e,t,n){switch(t.tag){case 3:ye(t,t.stateNode.containerInfo),Qi(t,L,e.memoizedState.cache),Ki();break;case 27:case 5:xe(t);break;case 4:ye(t,t.stateNode.containerInfo);break;case 10:Qi(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,co(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(so(t),e=Mc(e,t,n),e===null?null:e.sibling):Tc(e,t,n):(so(t),t.flags|=128,null);so(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(na(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return jc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),O(po,po.current),r)break;return null;case 22:return t.lanes=0,dc(e,t,n,t.pendingProps);case 24:Qi(t,L,e.memoizedState.cache)}return Mc(e,t,n)}function Fc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)oc=!0;else{if(!Nc(e,n)&&!(t.flags&128))return oc=!1,Pc(e,t,n);oc=!!(e.flags&131072)}else oc=!1,N&&t.flags&1048576&&Ii(t,ki,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Aa(t.elementType),t.type=e,typeof e==`function`)vi(e)?(r=Ys(e,r),t.tag=1,t=bc(null,t,e,r,n)):(t.tag=0,t=vc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===w){t.tag=11,t=cc(null,t,e,r,n);break a}else if(a===ne){t.tag=14,t=lc(null,t,e,r,n);break a}}throw t=ce(e)||e,Error(i(306,t,``))}}return t;case 0:return vc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=Ys(r,t.pendingProps),bc(e,t,r,a,n);case 3:a:{if(ye(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Wa(e,t),Za(t,r,null,n);var s=t.memoizedState;if(r=s.cache,Qi(t,L,r),r!==o.cache&&ta(t,[L],n,!0),Xa(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=xc(e,t,r,n);break a}else if(r!==a){a=Ei(Error(i(424)),t),Ji(a),t=xc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(M=cf(e.firstChild),Bi=t,N=!0,Vi=null,P=!0,n=Va(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ki(),r===a){t=Mc(e,t,n);break a}sc(e,t,r,n)}t=t.child}return t;case 26:return _c(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:N||(n=t.type,e=t.pendingProps,r=Bd(_e.current).createElement(n),r[gt]=t,r[_t]=e,Pd(r,n,e),kt(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return xe(t),e===null&&N&&(r=t.stateNode=ff(t.type,t.pendingProps,_e.current),Bi=t,P=!0,a=M,Zd(t.type)?(lf=a,M=cf(r.firstChild)):M=a),sc(e,t,t.pendingProps.children,n),_c(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&N&&((a=r=M)&&(r=tf(r,t.type,t.pendingProps,P),r===null?a=!1:(t.stateNode=r,Bi=t,M=cf(r.firstChild),P=!1,a=!0)),a||Ui(t)),xe(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=To(e,t,Oo,null,null,n),Qf._currentValue=a),_c(e,t),sc(e,t,r,n),t.child;case 6:return e===null&&N&&((e=n=M)&&(n=nf(n,t.pendingProps,P),n===null?e=!1:(t.stateNode=n,Bi=t,M=null,e=!0)),e||Ui(t)),null;case 13:return Tc(e,t,n);case 4:return ye(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ba(t,null,r,n):sc(e,t,r,n),t.child;case 11:return cc(e,t,t.type,t.pendingProps,n);case 7:return sc(e,t,t.pendingProps,n),t.child;case 8:return sc(e,t,t.pendingProps.children,n),t.child;case 12:return sc(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,Qi(t,t.type,r.value),sc(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,ia(t),a=aa(a),r=r(a),t.flags|=1,sc(e,t,r,n),t.child;case 14:return lc(e,t,t.type,t.pendingProps,n);case 15:return uc(e,t,t.type,t.pendingProps,n);case 19:return jc(e,t,n);case 31:return gc(e,t,n);case 22:return dc(e,t,n,t.pendingProps);case 24:return ia(t),r=aa(L),e===null?(a=xa(),a===null&&(a=G,o=ua(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ua(t),Qi(t,L,a)):((e.lanes&n)!==0&&(Wa(e,t),Za(t,null,null,n),Xa()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,Qi(t,L,r),r!==a.cache&&ta(t,[L],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Qi(t,L,r))),sc(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Ic(e){e.flags|=4}function Lc(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(Tu())e.flags|=8192;else throw ja=Da,Ta}else e.flags&=-16777217}function Rc(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(Tu())e.flags|=8192;else throw ja=Da,Ta}function zc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:it(),e.lanes|=t,Xl|=t)}function Bc(e,t){if(!N)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function V(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function Vc(e,t,n){var r=t.pendingProps;switch(Ri(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return V(t),null;case 1:return V(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),$i(L),be(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Gi(t)?Ic(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,qi())),V(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Ic(t),o===null?(V(t),Lc(t,a,null,r,n)):(V(t),Rc(t,o))):o?o===e.memoizedState?(V(t),t.flags&=-16777217):(Ic(t),V(t),Rc(t,o)):(e=e.memoizedProps,e!==r&&Ic(t),V(t),Lc(t,a,e,r,n)),null;case 27:if(Se(t),n=_e.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Ic(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),null}e=he.current,Gi(t)?Wi(t,e):(e=ff(a,r,n),t.stateNode=e,Ic(t))}return V(t),null;case 5:if(Se(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Ic(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return V(t),null}if(o=he.current,Gi(t))Wi(t,o);else{var s=Bd(_e.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[gt]=t,o[_t]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Ic(t)}}return V(t),Lc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Ic(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=_e.current,Gi(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=Bi,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[gt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Ui(t,!0)}else e=Bd(e).createTextNode(r),e[gt]=t,t.stateNode=e}return V(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Gi(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[gt]=t}else Ki(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),e=!1}else n=qi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(fo(t),t):(fo(t),null);if(t.flags&128)throw Error(i(558))}return V(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Gi(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[gt]=t}else Ki(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;V(t),a=!1}else a=qi(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(fo(t),t):(fo(t),null)}return fo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),zc(t,t.updateQueue),V(t),null);case 4:return be(),e===null&&Sd(t.stateNode.containerInfo),V(t),null;case 10:return $i(t.type),V(t),null;case 19:if(me(po),r=t.memoizedState,r===null)return V(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)Bc(r,!1);else{if(Y!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=mo(e),o!==null){for(t.flags|=128,Bc(r,!1),e=o.updateQueue,t.updateQueue=e,zc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)bi(n,e),n=n.sibling;return O(po,po.current&1|2),N&&Fi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Fe()>nu&&(t.flags|=128,a=!0,Bc(r,!1),t.lanes=4194304)}else{if(!a)if(e=mo(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,zc(t,e),Bc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!N)return V(t),null}else 2*Fe()-r.renderingStartTime>nu&&n!==536870912&&(t.flags|=128,a=!0,Bc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(V(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Fe(),e.sibling=null,n=po.current,O(po,a?n&1|2:n&1),N&&Fi(t,r.treeForkCount),e);case 22:case 23:return fo(t),io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(V(t),t.subtreeFlags&6&&(t.flags|=8192)):V(t),n=t.updateQueue,n!==null&&zc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&me(ba),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),$i(L),V(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Hc(e,t){switch(Ri(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return $i(L),be(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Se(t),null;case 31:if(t.memoizedState!==null){if(fo(t),t.alternate===null)throw Error(i(340));Ki()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(fo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));Ki()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return me(po),null;case 4:return be(),null;case 10:return $i(t.type),null;case 22:case 23:return fo(t),io(),e!==null&&me(ba),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return $i(L),null;case 25:return null;default:return null}}function Uc(e,t){switch(Ri(t),t.tag){case 3:$i(L),be();break;case 26:case 27:case 5:Se(t);break;case 4:be();break;case 31:t.memoizedState!==null&&fo(t);break;case 13:fo(t);break;case 19:me(po);break;case 10:$i(t.type);break;case 22:case 23:fo(t),io(),e!==null&&me(ba);break;case 24:$i(L)}}function Wc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){X(t,t.return,e)}}function Gc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){X(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){X(t,t.return,e)}}function Kc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{$a(t,n)}catch(t){X(e,e.return,t)}}}function qc(e,t,n){n.props=Ys(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){X(e,t,n)}}function Jc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){X(e,t,n)}}function Yc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){X(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){X(e,t,n)}else n.current=null}function Xc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){X(e,e.return,t)}}function Zc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[_t]=t}catch(t){X(e,e.return,t)}}function Qc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function $c(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Qc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function el(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=un));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(el(e,t,n),e=e.sibling;e!==null;)el(e,t,n),e=e.sibling}function tl(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for(tl(e,t,n),e=e.sibling;e!==null;)tl(e,t,n),e=e.sibling}function nl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[gt]=e,t[_t]=n}catch(t){X(e,e.return,t)}}var rl=!1,H=!1,il=!1,al=typeof WeakSet==`function`?WeakSet:Set,ol=null;function sl(e,t){if(e=e.containerInfo,Rd=sp,e=Lr(e),Rr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,ol=t;ol!==null;)if(t=ol,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,ol=e;else for(;ol!==null;){switch(t=ol,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=Ys(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){X(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,ol=e;break}ol=t.return}}function cl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Sl(e,n),r&4&&Wc(5,n);break;case 1:if(Sl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){X(n,n.return,e)}else{var i=Ys(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){X(n,n.return,e)}}r&64&&Kc(n),r&512&&Jc(n,n.return);break;case 3:if(Sl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{$a(e,t)}catch(e){X(n,n.return,e)}}break;case 27:t===null&&r&4&&nl(n);case 26:case 5:Sl(e,n),t===null&&r&4&&Xc(n),r&512&&Jc(n,n.return);break;case 12:Sl(e,n);break;case 31:Sl(e,n),r&4&&pl(e,n);break;case 13:Sl(e,n),r&4&&ml(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Yu.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||rl,!r){t=t!==null&&t.memoizedState!==null||H,i=rl;var a=H;rl=r,(H=t)&&!a?wl(e,n,(n.subtreeFlags&8772)!=0):Sl(e,n),rl=i,H=a}break;case 30:break;default:Sl(e,n)}}function ll(e){var t=e.alternate;t!==null&&(e.alternate=null,ll(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&wt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var U=null,ul=!1;function dl(e,t,n){for(n=n.child;n!==null;)fl(e,t,n),n=n.sibling}function fl(e,t,n){if(Ge&&typeof Ge.onCommitFiberUnmount==`function`)try{Ge.onCommitFiberUnmount(We,n)}catch{}switch(n.tag){case 26:H||Yc(n,t),dl(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:H||Yc(n,t);var r=U,i=ul;Zd(n.type)&&(U=n.stateNode,ul=!1),dl(e,t,n),pf(n.stateNode),U=r,ul=i;break;case 5:H||Yc(n,t);case 6:if(r=U,i=ul,U=null,dl(e,t,n),U=r,ul=i,U!==null)if(ul)try{(U.nodeType===9?U.body:U.nodeName===`HTML`?U.ownerDocument.body:U).removeChild(n.stateNode)}catch(e){X(n,t,e)}else try{U.removeChild(n.stateNode)}catch(e){X(n,t,e)}break;case 18:U!==null&&(ul?(e=U,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(U,n.stateNode));break;case 4:r=U,i=ul,U=n.stateNode.containerInfo,ul=!0,dl(e,t,n),U=r,ul=i;break;case 0:case 11:case 14:case 15:Gc(2,n,t),H||Gc(4,n,t),dl(e,t,n);break;case 1:H||(Yc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&qc(n,t,r)),dl(e,t,n);break;case 21:dl(e,t,n);break;case 22:H=(r=H)||n.memoizedState!==null,dl(e,t,n),H=r;break;default:dl(e,t,n)}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){X(t,t.return,e)}}}function ml(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){X(t,t.return,e)}}function hl(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new al),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new al),t;default:throw Error(i(435,e.tag))}}function gl(e,t){var n=hl(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Xu.bind(null,e,t);t.then(r,r)}})}function _l(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){U=c.stateNode,ul=!1;break a}break;case 5:U=c.stateNode,ul=!1;break a;case 3:case 4:U=c.stateNode.containerInfo,ul=!0;break a}c=c.return}if(U===null)throw Error(i(160));fl(o,s,a),U=null,ul=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)yl(t,e),t=t.sibling}var vl=null;function yl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:_l(t,e),bl(e),r&4&&(Gc(3,e,e.return),Wc(3,e),Gc(5,e,e.return));break;case 1:_l(t,e),bl(e),r&512&&(H||n===null||Yc(n,n.return)),r&64&&rl&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=vl;if(_l(t,e),bl(e),r&512&&(H||n===null||Yc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[Ct]||o[gt]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[gt]=e,kt(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[gt]=e,kt(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&Zc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:_l(t,e),bl(e),r&512&&(H||n===null||Yc(n,n.return)),n!==null&&r&4&&Zc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(_l(t,e),bl(e),r&512&&(H||n===null||Yc(n,n.return)),e.flags&32){a=e.stateNode;try{tn(a,``)}catch(t){X(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Zc(e,a,n===null?a:n.memoizedProps)),r&1024&&(il=!0);break;case 6:if(_l(t,e),bl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){X(e,e.return,t)}}break;case 3:if(Bf=null,a=vl,vl=gf(t.containerInfo),_l(t,e),vl=a,bl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){X(e,e.return,t)}il&&(il=!1,xl(e));break;case 4:r=vl,vl=gf(e.stateNode.containerInfo),_l(t,e),bl(e),vl=r;break;case 12:_l(t,e),bl(e);break;case 31:_l(t,e),bl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,gl(e,r)));break;case 13:_l(t,e),bl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(eu=Fe()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,gl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=rl,d=H;if(rl=u||a,H=d||l,_l(t,e),H=d,rl=u,bl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||rl||H||Cl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){X(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){X(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){X(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,gl(e,n))));break;case 19:_l(t,e),bl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,gl(e,r)));break;case 30:break;case 21:break;default:_l(t,e),bl(e)}}function bl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Qc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;tl(e,$c(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(tn(o,``),n.flags&=-33),tl(e,$c(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;el(e,$c(e),s);break;default:throw Error(i(161))}}catch(t){X(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function xl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;xl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function Sl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)cl(e,t.alternate,t),t=t.sibling}function Cl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Gc(4,t,t.return),Cl(t);break;case 1:Yc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&qc(t,t.return,n),Cl(t);break;case 27:pf(t.stateNode);case 26:case 5:Yc(t,t.return),Cl(t);break;case 22:t.memoizedState===null&&Cl(t);break;case 30:Cl(t);break;default:Cl(t)}e=e.sibling}}function wl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:wl(i,a,n),Wc(4,a);break;case 1:if(wl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){X(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)Qa(c[i],s)}catch(e){X(r,r.return,e)}}n&&o&64&&Kc(a),Jc(a,a.return);break;case 27:nl(a);case 26:case 5:wl(i,a,n),n&&r===null&&o&4&&Xc(a),Jc(a,a.return);break;case 12:wl(i,a,n);break;case 31:wl(i,a,n),n&&o&4&&pl(i,a);break;case 13:wl(i,a,n),n&&o&4&&ml(i,a);break;case 22:a.memoizedState===null&&wl(i,a,n),Jc(a,a.return);break;case 30:break;default:wl(i,a,n)}t=t.sibling}}function Tl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&da(n))}function El(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&da(e))}function Dl(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Ol(e,t,n,r),t=t.sibling}function Ol(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:Dl(e,t,n,r),i&2048&&Wc(9,t);break;case 1:Dl(e,t,n,r);break;case 3:Dl(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&da(e)));break;case 12:if(i&2048){Dl(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){X(t,t.return,e)}}else Dl(e,t,n,r);break;case 31:Dl(e,t,n,r);break;case 13:Dl(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?Dl(e,t,n,r):(a._visibility|=2,kl(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?Dl(e,t,n,r):Al(e,t),i&2048&&Tl(o,t);break;case 24:Dl(e,t,n,r),i&2048&&El(t.alternate,t);break;default:Dl(e,t,n,r)}}function kl(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:kl(a,o,s,c,i),Wc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,kl(a,o,s,c,i)):u._visibility&2?kl(a,o,s,c,i):Al(a,o),i&&l&2048&&Tl(o.alternate,o);break;case 24:kl(a,o,s,c,i),i&&l&2048&&El(o.alternate,o);break;default:kl(a,o,s,c,i)}t=t.sibling}}function Al(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Al(n,r),i&2048&&Tl(r.alternate,r);break;case 24:Al(n,r),i&2048&&El(r.alternate,r);break;default:Al(n,r)}t=t.sibling}}var jl=8192;function Ml(e,t,n){if(e.subtreeFlags&jl)for(e=e.child;e!==null;)Nl(e,t,n),e=e.sibling}function Nl(e,t,n){switch(e.tag){case 26:Ml(e,t,n),e.flags&jl&&e.memoizedState!==null&&Gf(n,vl,e.memoizedState,e.memoizedProps);break;case 5:Ml(e,t,n);break;case 3:case 4:var r=vl;vl=gf(e.stateNode.containerInfo),Ml(e,t,n),vl=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=jl,jl=16777216,Ml(e,t,n),jl=r):Ml(e,t,n));break;default:Ml(e,t,n)}}function Pl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Fl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];ol=r,Rl(r,e)}Pl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Il(e),e=e.sibling}function Il(e){switch(e.tag){case 0:case 11:case 15:Fl(e),e.flags&2048&&Gc(9,e,e.return);break;case 3:Fl(e);break;case 12:Fl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Ll(e)):Fl(e);break;default:Fl(e)}}function Ll(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];ol=r,Rl(r,e)}Pl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Gc(8,t,t.return),Ll(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Ll(t));break;default:Ll(t)}e=e.sibling}}function Rl(e,t){for(;ol!==null;){var n=ol;switch(n.tag){case 0:case 11:case 15:Gc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:da(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,ol=r;else a:for(n=e;ol!==null;){r=ol;var i=r.sibling,a=r.return;if(ll(r),r===n){ol=null;break a}if(i!==null){i.return=a,ol=i;break a}ol=a}}}var zl={getCacheForType:function(e){var t=aa(L),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return aa(L).controller.signal}},Bl=typeof WeakMap==`function`?WeakMap:Map,W=0,G=null,K=null,q=0,J=0,Vl=null,Hl=!1,Ul=!1,Wl=!1,Gl=0,Y=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=0,Zl=null,Ql=null,$l=!1,eu=0,tu=0,nu=1/0,ru=null,iu=null,au=0,ou=null,su=null,cu=0,lu=0,uu=null,du=null,fu=0,pu=null;function mu(){return W&2&&q!==0?q&-q:E.T===null?pt():fd()}function hu(){if(Yl===0)if(!(q&536870912)||N){var e=Qe;Qe<<=1,!(Qe&3932160)&&(Qe=262144),Yl=e}else Yl=536870912;return e=ao.current,e!==null&&(e.flags|=32),Yl}function gu(e,t,n){(e===G&&(J===2||J===9)||e.cancelPendingCommit!==null)&&(Cu(e,0),bu(e,q,Yl,!1)),ot(e,n),(!(W&2)||e!==G)&&(e===G&&(!(W&2)&&(ql|=n),Y===4&&bu(e,q,Yl,!1)),id(e))}function _u(e,t,n){if(W&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||nt(e,t),a=r?ju(e,t):ku(e,t,!0),o=r;do{if(a===0){Ul&&!r&&bu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!yu(n)){a=ku(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Zl;var l=c.current.memoizedState.isDehydrated;if(l&&(Cu(c,s).flags|=256),s=ku(c,s,!1),s!==2){if(Wl&&!l){c.errorRecoveryDisabledLanes|=o,ql|=o,a=4;break a}o=Ql,Ql=a,o!==null&&(Ql===null?Ql=o:Ql.push.apply(Ql,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Cu(e,0),bu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:bu(r,t,Yl,!Hl);break a;case 2:Ql=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=eu+300-Fe(),10<a)){if(bu(r,t,Yl,!Hl),tt(r,0,!0)!==0)break a;cu=t,r.timeoutHandle=Kd(vu.bind(null,r,n,Ql,ru,$l,t,Yl,ql,Xl,Hl,o,`Throttled`,-0,0),a);break a}vu(r,n,Ql,ru,$l,t,Yl,ql,Xl,Hl,o,null,-0,0)}}break}while(1);id(e)}function vu(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:un},Nl(t,a,d);var m=(a&62914560)===a?eu-Fe():(a&4194048)===a?tu-Fe():0;if(m=qf(d,m),m!==null){cu=a,e.cancelPendingCommit=m(Ru.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),bu(e,a,o,!l);return}}Ru(e,t,a,n,r,i,o,s,c)}function yu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Mr(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function bu(e,t,n,r){t&=~Jl,t&=~ql,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-qe(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ct(e,n,t)}function xu(){return W&6?!0:(ad(0,!1),!1)}function Su(){if(K!==null){if(J===0)var e=K.return;else e=K,Zi=Xi=null,jo(e),Pa=null,Fa=0,e=K;for(;e!==null;)Uc(e.alternate,e),e=e.return;K=null}}function Cu(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),cu=0,Su(),G=e,K=n=yi(e.current,null),q=t,J=0,Vl=null,Hl=!1,Ul=nt(e,t),Wl=!1,Xl=Yl=Jl=ql=Kl=Y=0,Ql=Zl=null,$l=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-qe(r),a=1<<i;t|=e[i],r&=~a}return Gl=t,li(),n}function wu(e,t){R=null,E.H=Vs,t===wa||t===Ea?(t=Ma(),J=3):t===Ta?(t=Ma(),J=4):J=t===ac?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Vl=t,K===null&&(Y=1,$s(e,Ei(t,e.current)))}function Tu(){var e=ao.current;return e===null?!0:(q&4194048)===q?oo===null:(q&62914560)===q||q&536870912?e===oo:!1}function Eu(){var e=E.H;return E.H=Vs,e===null?Vs:e}function Du(){var e=E.A;return E.A=zl,e}function Ou(){Y=4,Hl||(q&4194048)!==q&&ao.current!==null||(Ul=!0),!(Kl&134217727)&&!(ql&134217727)||G===null||bu(G,q,Yl,!1)}function ku(e,t,n){var r=W;W|=2;var i=Eu(),a=Du();(G!==e||q!==t)&&(ru=null,Cu(e,t)),t=!1;var o=Y;a:do try{if(J!==0&&K!==null){var s=K,c=Vl;switch(J){case 8:Su(),o=6;break a;case 3:case 2:case 9:case 6:ao.current===null&&(t=!0);var l=J;if(J=0,Vl=null,Fu(e,s,c,l),n&&Ul){o=0;break a}break;default:l=J,J=0,Vl=null,Fu(e,s,c,l)}}Au(),o=Y;break}catch(t){wu(e,t)}while(1);return t&&e.shellSuspendCounter++,Zi=Xi=null,W=r,E.H=i,E.A=a,K===null&&(G=null,q=0,li()),o}function Au(){for(;K!==null;)Nu(K)}function ju(e,t){var n=W;W|=2;var r=Eu(),a=Du();G!==e||q!==t?(ru=null,nu=Fe()+500,Cu(e,t)):Ul=nt(e,t);a:do try{if(J!==0&&K!==null){t=K;var o=Vl;b:switch(J){case 1:J=0,Vl=null,Fu(e,t,o,1);break;case 2:case 9:if(Oa(o)){J=0,Vl=null,Pu(t);break}t=function(){J!==2&&J!==9||G!==e||(J=7),id(e)},o.then(t,t);break a;case 3:J=7;break a;case 4:J=5;break a;case 7:Oa(o)?(J=0,Vl=null,Pu(t)):(J=0,Vl=null,Fu(e,t,o,7));break;case 5:var s=null;switch(K.tag){case 26:s=K.memoizedState;case 5:case 27:var c=K;if(s?Wf(s):c.stateNode.complete){J=0,Vl=null;var l=c.sibling;if(l!==null)K=l;else{var u=c.return;u===null?K=null:(K=u,Iu(u))}break b}}J=0,Vl=null,Fu(e,t,o,5);break;case 6:J=0,Vl=null,Fu(e,t,o,6);break;case 8:Su(),Y=6;break a;default:throw Error(i(462))}}Mu();break}catch(t){wu(e,t)}while(1);return Zi=Xi=null,E.H=r,E.A=a,W=n,K===null?(G=null,q=0,li(),Y):0}function Mu(){for(;K!==null&&!Ne();)Nu(K)}function Nu(e){var t=Fc(e.alternate,e,Gl);e.memoizedProps=e.pendingProps,t===null?Iu(e):K=t}function Pu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=yc(n,t,t.pendingProps,t.type,void 0,q);break;case 11:t=yc(n,t,t.pendingProps,t.type.render,t.ref,q);break;case 5:jo(t);default:Uc(n,t),t=K=bi(t,Gl),t=Fc(n,t,Gl)}e.memoizedProps=e.pendingProps,t===null?Iu(e):K=t}function Fu(e,t,n,r){Zi=Xi=null,jo(t),Pa=null,Fa=0;var i=t.return;try{if(ic(e,i,t,n,q)){Y=1,$s(e,Ei(n,e.current)),K=null;return}}catch(t){if(i!==null)throw K=i,t;Y=1,$s(e,Ei(n,e.current)),K=null;return}t.flags&32768?(N||r===1?e=!0:Ul||q&536870912?e=!1:(Hl=e=!0,(r===2||r===9||r===3||r===6)&&(r=ao.current,r!==null&&r.tag===13&&(r.flags|=16384))),Lu(t,e)):Iu(t)}function Iu(e){var t=e;do{if(t.flags&32768){Lu(t,Hl);return}e=t.return;var n=Vc(t.alternate,t,Gl);if(n!==null){K=n;return}if(t=t.sibling,t!==null){K=t;return}K=t=e}while(t!==null);Y===0&&(Y=5)}function Lu(e,t){do{var n=Hc(e.alternate,e);if(n!==null){n.flags&=32767,K=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){K=e;return}K=e=n}while(e!==null);Y=6,K=null}function Ru(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Uu();while(au!==0);if(W&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=ci,st(e,n,o,s,c,l),e===G&&(K=G=null,q=0),su=t,ou=e,cu=n,lu=o,uu=a,du=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Zu(ze,function(){return Wu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=E.T,E.T=null,a=D.p,D.p=2,s=W,W|=4;try{sl(e,t,n)}finally{W=s,D.p=a,E.T=r}}au=1,zu(),Bu(),Vu()}}function zu(){if(au===1){au=0;var e=ou,t=su,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=W;W|=4;try{yl(t,e);var a=zd,o=Lr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Ir(s.ownerDocument.documentElement,s)){if(c!==null&&Rr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=Fr(s,h),v=Fr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{W=i,D.p=r,E.T=n}}e.current=t,au=2}}function Bu(){if(au===2){au=0;var e=ou,t=su,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=W;W|=4;try{cl(e,t.alternate,t)}finally{W=i,D.p=r,E.T=n}}au=3}}function Vu(){if(au===4||au===3){au=0,Pe();var e=ou,t=su,n=cu,r=du;t.subtreeFlags&10256||t.flags&10256?au=5:(au=0,su=ou=null,Hu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(iu=null),ft(n),t=t.stateNode,Ge&&typeof Ge.onCommitFiberRoot==`function`)try{Ge.onCommitFiberRoot(We,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=E.T,i=D.p,D.p=2,E.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{E.T=t,D.p=i}}cu&3&&Uu(),id(e),i=e.pendingLanes,n&261930&&i&42?e===pu?fu++:(fu=0,pu=e):fu=0,ad(0,!1)}}function Hu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,da(t)))}function Uu(){return zu(),Bu(),Vu(),Wu()}function Wu(){if(au!==5)return!1;var e=ou,t=lu;lu=0;var n=ft(cu),r=E.T,a=D.p;try{D.p=32>n?32:n,E.T=null,n=uu,uu=null;var o=ou,s=cu;if(au=0,su=ou=null,cu=0,W&6)throw Error(i(331));var c=W;if(W|=4,Il(o.current),Ol(o,o.current,s,n),W=c,ad(0,!1),Ge&&typeof Ge.onPostCommitFiberRoot==`function`)try{Ge.onPostCommitFiberRoot(We,o)}catch{}return!0}finally{D.p=a,E.T=r,Hu(e,t)}}function Gu(e,t,n){t=Ei(n,t),t=tc(e.stateNode,t,2),e=Ka(e,t,2),e!==null&&(ot(e,2),id(e))}function X(e,t,n){if(e.tag===3)Gu(e,e,n);else for(;t!==null;){if(t.tag===3){Gu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(iu===null||!iu.has(r))){e=Ei(n,e),n=nc(2),r=Ka(t,n,2),r!==null&&(rc(n,r,t,e),ot(r,2),id(r));break}}t=t.return}}function Ku(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new Bl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Wl=!0,i.add(n),e=qu.bind(null,e,t,n),t.then(e,e))}function qu(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,G===e&&(q&n)===n&&(Y===4||Y===3&&(q&62914560)===q&&300>Fe()-eu?!(W&2)&&Cu(e,0):Jl|=n,Xl===q&&(Xl=0)),id(e)}function Ju(e,t){t===0&&(t=it()),e=fi(e,t),e!==null&&(ot(e,t),id(e))}function Yu(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),Ju(e,n)}function Xu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),Ju(e,n)}function Zu(e,t){return je(e,t)}var Qu=null,$u=null,ed=!1,td=!1,nd=!1,rd=0;function id(e){e!==$u&&e.next===null&&($u===null?Qu=$u=e:$u=$u.next=e),td=!0,ed||(ed=!0,dd())}function ad(e,t){if(!nd&&td){nd=!0;do for(var n=!1,r=Qu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-qe(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ud(r,a))}else a=q,a=tt(r,r===G?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||nt(r,a)||(n=!0,ud(r,a));r=r.next}while(n);nd=!1}}function od(){sd()}function sd(){td=ed=!1;var e=0;rd!==0&&Gd()&&(e=rd);for(var t=Fe(),n=null,r=Qu;r!==null;){var i=r.next,a=cd(r,t);a===0?(r.next=null,n===null?Qu=i:n.next=i,i===null&&($u=n)):(n=r,(e!==0||a&3)&&(td=!0)),r=i}au!==0&&au!==5||ad(e,!1),rd!==0&&(rd=0)}function cd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-qe(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=rt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=G,n=q,n=tt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(J===2||J===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Me(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||nt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Me(r),ft(n)){case 2:case 8:n=Re;break;case 32:n=ze;break;case 268435456:n=Ve;break;default:n=ze}return r=ld.bind(null,e),n=je(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Me(r),e.callbackPriority=2,e.callbackNode=null,2}function ld(e,t){if(au!==0&&au!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Uu()&&e.callbackNode!==n)return null;var r=q;return r=tt(e,e===G?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(_u(e,r,t),cd(e,Fe()),e.callbackNode!=null&&e.callbackNode===n?ld.bind(null,e):null)}function ud(e,t){if(Uu())return null;_u(e,t,!0)}function dd(){Yd(function(){W&6?je(Le,od):sd()})}function fd(){if(rd===0){var e=ma;e===0&&(e=Ze,Ze<<=1,!(Ze&261888)&&(Ze=256)),rd=e}return rd}function pd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:ln(``+e)}function md(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function hd(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=pd((i[_t]||null).action),o=r.submitter;o&&(t=(t=o[_t]||null)?pd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new jn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(rd!==0){var e=o?md(i,o):new FormData(i);Ds(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?md(i,o):new FormData(i),Ds(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var gd=0;gd<ri.length;gd++){var _d=ri[gd];ii(_d.toLowerCase(),`on`+(_d[0].toUpperCase()+_d.slice(1)))}ii(k,`onAnimationEnd`),ii(Xr,`onAnimationIteration`),ii(Zr,`onAnimationStart`),ii(`dblclick`,`onDoubleClick`),ii(`focusin`,`onFocus`),ii(`focusout`,`onBlur`),ii(Qr,`onTransitionRun`),ii($r,`onTransitionStart`),ii(ei,`onTransitionCancel`),ii(ti,`onTransitionEnd`),Nt(`onMouseEnter`,[`mouseout`,`mouseover`]),Nt(`onMouseLeave`,[`mouseout`,`mouseover`]),Nt(`onPointerEnter`,[`pointerout`,`pointerover`]),Nt(`onPointerLeave`,[`pointerout`,`pointerover`]),Mt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Mt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Mt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Mt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Mt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Mt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var vd=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),yd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(vd));function bd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ai(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ai(e)}i.currentTarget=null,a=c}}}}function Z(e,t){var n=t[yt];n===void 0&&(n=t[yt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function xd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var Q=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[Q]){e[Q]=!0,At.forEach(function(t){t!==`selectionchange`&&(yd.has(t)||xd(t,!1,e),xd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Q]||(t[Q]=!0,xd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!bn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Tt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}_n(function(){var r=a,i=fn(n),s=[];a:{var c=ni.get(e);if(c!==void 0){var l=jn,u=e;switch(e){case`keypress`:if(En(n)===0)break a;case`keydown`:case`keyup`:l=Yn;break;case`focusin`:u=`focus`,l=Bn;break;case`focusout`:u=`blur`,l=Bn;break;case`beforeblur`:case`afterblur`:l=Bn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Rn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=zn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Zn;break;case k:case Xr:case Zr:l=Vn;break;case ti:l=Qn;break;case`scroll`:case`scrollend`:l=Nn;break;case`wheel`:l=$n;break;case`copy`:case`cut`:case`paste`:l=Hn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Xn;break;case`toggle`:case`beforetoggle`:l=er}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=vn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==dn&&(u=n.relatedTarget||n.fromElement)&&(Tt(u)||u[vt]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?Tt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Rn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Xn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:Dt(l),h=u==null?c:Dt(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,Tt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?Dt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=br;else if(mr(c))if(xr)v=Ar;else{v=Or;var y=Dr}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&on(r.elementType)&&(v=br):v=kr;if(v&&=v(e,r)){hr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Zt(c,`number`,c.value)}switch(y=r?Dt(r):window,e){case`focusin`:(mr(y)||y.contentEditable===`true`)&&(Br=y,Vr=r,Hr=null);break;case`focusout`:Hr=Vr=Br=null;break;case`mousedown`:Ur=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:Ur=!1,Wr(s,n,i);break;case`selectionchange`:if(zr)break;case`keydown`:case`keyup`:Wr(s,n,i)}var b;if(nr)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else ur?cr(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(ar&&n.locale!==`ko`&&(ur||x!==`onCompositionStart`?x===`onCompositionEnd`&&ur&&(b=Tn()):(Sn=i,Cn=`value`in Sn?Sn.value:Sn.textContent,ur=!0)),y=Ed(r,x),0<y.length&&(x=new Un(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=lr(n),b!==null&&(x.data=b)))),(b=ir?dr(e,n):fr(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Un(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),hd(s,e,r,n,i)}bd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=vn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=vn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=vn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=vn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||tn(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&tn(e,``+r);break;case`className`:zt(e,`class`,r);break;case`tabIndex`:zt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:zt(e,n,r);break;case`style`:an(e,r,o);break;case`data`:if(t!==`object`){zt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=ln(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=ln(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=un);break;case`onScroll`:r!=null&&Z(`scroll`,e);break;case`onScrollEnd`:r!=null&&Z(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=ln(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Z(`beforetoggle`,e),Z(`toggle`,e),Rt(e,`popover`,r);break;case`xlinkActuate`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Bt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Bt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Bt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Rt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=sn.get(n)||n,Rt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:an(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?tn(e,r):(typeof r==`number`||typeof r==`bigint`)&&tn(e,``+r);break;case`onScroll`:r!=null&&Z(`scroll`,e);break;case`onScrollEnd`:r!=null&&Z(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=un);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!jt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[_t]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Rt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Z(`error`,e),Z(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Z(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Xt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Z(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Qt(e,!!r,n,!0):Qt(e,!!r,t,!1);return;case`textarea`:for(s in Z(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}en(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Z(`beforetoggle`,e),Z(`toggle`,e),Z(`cancel`,e),Z(`close`,e);break;case`iframe`:case`object`:Z(`load`,e);break;case`video`:case`audio`:for(r=0;r<vd.length;r++)Z(vd[r],e);break;case`image`:Z(`error`,e),Z(`load`,e);break;case`details`:Z(`toggle`,e);break;case`embed`:case`source`:case`link`:Z(`error`,e),Z(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(on(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Yt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Qt(e,!!n,n?[]:``,!1):Qt(e,!!n,t,!0)):Qt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}$t(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(on(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Ct]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),wt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[Ct])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);wt(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=D.d;D.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=xu();return e||t}function yf(e){var t=Et(e);t!==null&&t.tag===5&&t.type===`form`?ks(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Jt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),kt(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Jt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Jt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Jt(n.imageSizes)+`"]`)):i+=`[href="`+Jt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=f({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),kt(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Jt(r)+`"][href="`+Jt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=f({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),kt(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=Ot(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=f({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);kt(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=Ot(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=f({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),kt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=Ot(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=f({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),kt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=_e.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=Ot(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=Ot(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=Ot(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+Jt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return f({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),kt(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Jt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Jt(n.href)+`"]`);if(r)return t.instance=r,kt(r),r;var a=f({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),kt(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,kt(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),kt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,kt(a),a):(r=n,(a=mf.get(o))&&(r=f({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),kt(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Ct]||a[gt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,kt(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),kt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:C,Provider:null,Consumer:null,_currentValue:ue,_currentValue2:ue,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=at(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=at(0),this.hiddenUpdates=at(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=_i(3,null,null,t),e.current=a,a.stateNode=e,t=ua(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ua(a),e}function tp(e){return e?(e=hi,e):hi}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=Ga(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ka(e,r,t),n!==null&&(gu(n,e,t),qa(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=fi(e,67108864);t!==null&&gu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=mu();t=dt(t);var n=fi(e,t);n!==null&&gu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=2,up(e,t,n,r)}finally{D.p=a,E.T=i}}function lp(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=8,up(e,t,n,r)}finally{D.p=a,E.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=Et(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=et(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-qe(o);s.entanglements[1]|=c,o&=~c}id(a),!(W&6)&&(nu=Fe()+500,ad(0,!1))}}break;case 31:case 13:s=fi(a,2),s!==null&&gu(s,a,2),xu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=fn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=Tt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ie()){case Le:return 2;case Re:return 8;case ze:case Be:return 32;case Ve:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Et(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=Tt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,mt(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,mt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);dn=r,n.target.dispatchEvent(r),dn=null}else return t=Et(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=Et(n);a!==null&&(e.splice(t,3),t-=3,Ds(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[_t]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[_t]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,mu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),xu(),t[vt]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=pt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.7`)throw Error(i(527,Lp,`19.2.7`));D.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=u(t),e=e===null?null:d(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.7`,rendererPackageName:`react-dom`,currentDispatcherRef:E,reconcilerVersion:`19.2.7`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{We=zp.inject(Rp),Ge=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Xs,s=Zs,c=Qs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[vt]=t.current,Sd(e),new Fp(t)}})),y=s(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=v()})),b=`modulepreload`,x=function(e){return`/`+e},S={},C=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,new URL(`../../../src/node/plugins/importAnalysisBuild.ts`,import.meta.url)).href}r=o(t.map(t=>{if(t=x(t,n),t=s(t),t in S)return;S[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:b,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},w=u(p(),1),ee=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,te=/^[\\/]{2}/;function ne(e,t){return t+e.replace(/\\/g,`/`)}var re=`popstate`;function ie(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function ae(e={}){function t(e,t){let n=t.state?.masked,{pathname:r,search:i,hash:a}=n||e.location;return le(``,{pathname:r,search:i,hash:a},t.state&&t.state.usr||null,t.state&&t.state.key||`default`,n?{pathname:e.location.pathname,search:e.location.search,hash:e.location.hash}:void 0)}function n(e,t){return typeof t==`string`?t:E(t)}return ue(t,n,null,e)}function T(e,t){if(e===!1||e==null)throw Error(t)}function oe(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function se(){return Math.random().toString(36).substring(2,10)}function ce(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function le(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?D(t):t,state:n,key:t&&t.key||r||se(),mask:i}}function E({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function D(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function ue(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=ie(e)?e:le(h.location,e,t);n&&n(r,e),l=u()+1;let d=ce(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=ie(e)?e:le(h.location,e,t);n&&n(r,e),l=u();let i=ce(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return de(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(re,d),c=e,()=>{i.removeEventListener(re,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function de(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),T(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:E(t);return i=i.replace(/ $/,`%20`),!n&&te.test(i)&&(i=r+i),new URL(i,r)}function fe(e,t,n=`/`){return pe(e,t,n,!1)}function pe(e,t,n,r,i){let a=Me((typeof t==`string`?D(t):t).pathname||`/`,n);if(a==null)return null;let o=i??O(e),s=null,c=je(a);for(let e=0;s==null&&e<o.length;++e)s=De(o[e],c,r);return s}function me(e,t){let{route:n,pathname:r,params:i}=e;return{id:n.id,pathname:r,params:i,data:t[n.id],loaderData:t[n.id],handle:n.handle}}function O(e){let t=he(e);return _e(t),t}function he(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;T(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Be([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(T(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),he(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:Te(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=Ae(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of ge(e.path))a(e,t,!0,n)}),t}function ge(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=ge(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function _e(e){e.sort((e,t)=>e.score===t.score?Ee(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var ve=/^:[\w-]+$/,ye=3,be=2,xe=1,Se=10,Ce=-2,we=e=>e===`*`;function Te(e,t){let n=e.split(`/`),r=n.length;return n.some(we)&&(r+=Ce),t&&(r+=be),n.filter(e=>!we(e)).reduce((e,t)=>e+(ve.test(t)?ye:t===``?xe:Se),r)}function Ee(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function De(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?ke(u,l,s.matcher,s.compiledParams):Oe(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=Oe({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Be([a,d.pathname]),pathnameBase:He(Be([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Be([a,d.pathnameBase]))}return o}function Oe(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=Ae(e.path,e.caseSensitive,e.end);return ke(e,t,n,r)}function ke(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let i=s[r];return n&&!i?e[t]=void 0:e[t]=(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function Ae(e,t=!1,n=!0){oe(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function je(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return oe(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function Me(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Ne(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?D(e):e,a;return n?(n=ze(n),a=n.startsWith(`/`)?Pe(n.substring(1),`/`):Pe(n,t)):a=t,{pathname:a,search:Ue(r),hash:We(i)}}function Pe(e,t){let n=Ve(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Fe(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Ie(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Le(e){let t=Ie(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Re(e,t,n,r=!1){let i;typeof e==`string`?i=D(e):(i={...e},T(!i.pathname||!i.pathname.includes(`?`),Fe(`?`,`pathname`,`search`,i)),T(!i.pathname||!i.pathname.includes(`#`),Fe(`#`,`pathname`,`hash`,i)),T(!i.search||!i.search.includes(`#`),Fe(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Ne(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var ze=e=>e.replace(/[\\/]{2,}/g,`/`),Be=e=>ze(e.join(`/`)),Ve=e=>e.replace(/\/+$/,``),He=e=>Ve(e).replace(/^\/*/,`/`),Ue=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,We=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,Ge=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Ke(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function qe(e){return Be(e.map(e=>e.route.path).filter(Boolean))||`/`}var Je=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Ye(e,t){let n=e;if(typeof n!=`string`||!ee.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Je)try{let e=new URL(window.location.href),r=te.test(n)?new URL(ne(n,e.protocol)):new URL(n),a=Me(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{oe(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var Xe=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(Xe);var Ze=[`GET`,...Xe];new Set(Ze);var Qe=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function $e(e){try{return Qe.includes(new URL(e).protocol)}catch{return!1}}var et=w.createContext(null);et.displayName=`DataRouter`;var tt=w.createContext(null);tt.displayName=`DataRouterState`;var nt=w.createContext(!1);function rt(){return w.useContext(nt)}var it=w.createContext({isTransitioning:!1});it.displayName=`ViewTransition`;var at=w.createContext(new Map);at.displayName=`Fetchers`;var ot=w.createContext(null);ot.displayName=`Await`;var st=w.createContext(null);st.displayName=`Navigation`;var ct=w.createContext(null);ct.displayName=`Location`;var lt=w.createContext({outlet:null,matches:[],isDataRoute:!1});lt.displayName=`Route`;var ut=w.createContext(null);ut.displayName=`RouteError`;var dt=`REACT_ROUTER_ERROR`,ft=`REDIRECT`,pt=`ROUTE_ERROR_RESPONSE`;function mt(e){if(e.startsWith(`${dt}:${ft}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function ht(e){if(e.startsWith(`${dt}:${pt}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new Ge(t.status,t.statusText,t.data)}catch{}}function gt(e,{relative:t}={}){T(_t(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=w.useContext(st),{hash:i,pathname:a,search:o}=wt(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Be([n,a])),r.createHref({pathname:s,search:o,hash:i})}function _t(){return w.useContext(ct)!=null}function vt(){return T(_t(),`useLocation() may be used only in the context of a <Router> component.`),w.useContext(ct).location}var yt=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function bt(e){w.useContext(st).static||w.useLayoutEffect(e)}function xt(){let{isDataRoute:e}=w.useContext(lt);return e?Ut():St()}function St(){T(_t(),`useNavigate() may be used only in the context of a <Router> component.`);let e=w.useContext(et),{basename:t,navigator:n}=w.useContext(st),{matches:r}=w.useContext(lt),{pathname:i}=vt(),a=JSON.stringify(Le(r)),o=w.useRef(!1);return bt(()=>{o.current=!0}),w.useCallback((r,s={})=>{if(oe(o.current,yt),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Re(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Be([t,c.pathname])),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}w.createContext(null);function Ct(){let{matches:e}=w.useContext(lt);return e[e.length-1]?.params??{}}function wt(e,{relative:t}={}){let{matches:n}=w.useContext(lt),{pathname:r}=vt(),i=JSON.stringify(Le(n));return w.useMemo(()=>Re(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function Tt(e,t){return Et(e,t)}function Et(e,t,n){T(_t(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=w.useContext(st),{matches:i}=w.useContext(lt),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Gt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=vt(),d;if(t){let e=typeof t==`string`?D(t):t;T(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):fe(e,{pathname:p});oe(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),oe(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=Nt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Be([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Be([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?w.createElement(ct.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function Dt(){let e=Ht(),t=Ke(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=w.createElement(w.Fragment,null,w.createElement(`p`,null,`💿 Hey developer 👋`),w.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,w.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,w.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),w.createElement(w.Fragment,null,w.createElement(`h2`,null,`Unexpected Application Error!`),w.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?w.createElement(`pre`,{style:i},n):null,o)}var Ot=w.createElement(Dt,null),kt=class extends w.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=ht(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:w.createElement(lt.Provider,{value:this.props.routeContext},w.createElement(ut.Provider,{value:e,children:this.props.component}));return this.context?w.createElement(jt,{error:e},t):t}};kt.contextType=nt;var At=new WeakMap;function jt({children:e,error:t}){let{basename:n}=w.useContext(st);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=mt(t.digest);if(e){let r=At.get(t);if(r)throw r;let i=Ye(e.location,n),a=i.absoluteURL||i.to;if($e(a))throw Error(`Invalid redirect location`);if(Je&&!At.get(t))if(i.isExternal||e.reloadDocument)window.location.href=a;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(i.to,{replace:e.replace}));throw At.set(t,n),n}return w.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${a}`})}}return e}function Mt({routeContext:e,match:t,children:n}){let r=w.useContext(et);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),w.createElement(lt.Provider,{value:e},n)}function Nt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);T(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:qe(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||Ot,o&&(s<0&&c===0?(Gt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?w.createElement(n.route.Component,null):n.route.element?n.route.element:e,w.createElement(Mt,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?w.createElement(kt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function Pt(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Ft(e){let t=w.useContext(et);return T(t,Pt(e)),t}function It(e){let t=w.useContext(tt);return T(t,Pt(e)),t}function Lt(e){let t=w.useContext(lt);return T(t,Pt(e)),t}function Rt(e){let t=Lt(e),n=t.matches[t.matches.length-1];return T(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function zt(){return Rt(`useRouteId`)}function Bt(){let e=It(`useNavigation`);return w.useMemo(()=>{let{matches:t,historyAction:n,...r}=e.navigation;return r},[e.navigation])}function Vt(){let{matches:e,loaderData:t}=It(`useMatches`);return w.useMemo(()=>e.map(e=>me(e,t)),[e,t])}function Ht(){let e=w.useContext(ut),t=It(`useRouteError`),n=Rt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function Ut(){let{router:e}=Ft(`useNavigate`),t=Rt(`useNavigate`),n=w.useRef(!1);return bt(()=>{n.current=!0}),w.useCallback(async(r,i={})=>{oe(n.current,yt),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Wt={};function Gt(e,t,n){!t&&!Wt[e]&&(Wt[e]=!0,oe(!1,n))}w.memo(Kt);function Kt({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return Et(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function qt(e){T(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Jt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){T(!_t(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=w.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=D(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=w.useMemo(()=>{let e=Me(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return oe(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:w.createElement(st.Provider,{value:c},w.createElement(ct.Provider,{children:t,value:h}))}function Yt({children:e,location:t}){return Tt(Xt(e),t)}w.Component;function Xt(e,t=[]){let n=[];return w.Children.forEach(e,(e,r)=>{if(!w.isValidElement(e))return;let i=[...t,r];if(e.type===w.Fragment){n.push.apply(n,Xt(e.props.children,i));return}T(e.type===qt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),T(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=Xt(e.props.children,i)),n.push(a)}),n}var Zt=`get`,Qt=`application/x-www-form-urlencoded`;function $t(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function en(e){return $t(e)&&e.tagName.toLowerCase()===`button`}function tn(e){return $t(e)&&e.tagName.toLowerCase()===`form`}function nn(e){return $t(e)&&e.tagName.toLowerCase()===`input`}function rn(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function an(e,t){return e.button===0&&(!t||t===`_self`)&&!rn(e)}var on=null;function sn(){if(on===null)try{new FormData(document.createElement(`form`),0),on=!1}catch{on=!0}return on}var cn=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function ln(e){return e!=null&&!cn.has(e)?(oe(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Qt}"`),null):e}function un(e,t){let n,r,i,a,o;if(tn(e)){let o=e.getAttribute(`action`);r=o?Me(o,t):null,n=e.getAttribute(`method`)||Zt,i=ln(e.getAttribute(`enctype`))||Qt,a=new FormData(e)}else if(en(e)||nn(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?Me(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Zt,i=ln(e.getAttribute(`formenctype`))||ln(o.getAttribute(`enctype`))||Qt,a=new FormData(o,e),!sn()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if($t(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Zt,r=null,i=Qt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var dn={"&":`\\u0026`,">":`\\u003e`,"<":`\\u003c`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},fn=/[&><\u2028\u2029]/g;function pn(e){return e.replace(fn,e=>dn[e])}function mn(e,t){if(e===!1||e==null)throw Error(t)}function hn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return n?i.pathname.endsWith(`/`)?i.pathname=`${i.pathname}_.${r}`:i.pathname=`${i.pathname}.${r}`:i.pathname===`/`?i.pathname=`_root.${r}`:t&&Me(i.pathname,t)===`/`?i.pathname=`${Ve(t)}/_root.${r}`:i.pathname=`${Ve(i.pathname)}.${r}`,i}async function gn(e,t){if(e.id in t)return t[e.id];try{let n=await C(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function _n(e){return e!=null&&typeof e.page==`string`}function vn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function yn(e,t,n){return wn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await gn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(vn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function bn(e,t,n,r,i,a){let o=(e,t)=>n[t]?e.route.id!==n[t].route.id:!0,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function xn(e,t,{includeHydrateFallback:n}={}){return Sn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function Sn(e){return[...new Set(e)]}function Cn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function wn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!_n(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(Cn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function Tn(){let e=w.useContext(et);return mn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function En(){let e=w.useContext(tt);return mn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var Dn=w.createContext(void 0);Dn.displayName=`FrameworkContext`;function On(){let e=w.useContext(Dn);return mn(e,`You must render this element inside a <HydratedRouter> element`),e}function kn(e,t){let n=w.useContext(Dn),[r,i]=w.useState(!1),[a,o]=w.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=w.useRef(null);w.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),w.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:An(s,p),onBlur:An(c,m),onMouseEnter:An(l,p),onMouseLeave:An(u,m),onTouchStart:An(d,p)}]:[a,f,{}]:[!1,f,{}]}function An(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function jn({page:e,...t}){let n=rt(),{nonce:r}=On(),{router:i}=Tn(),a=w.useMemo(()=>fe(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?w.createElement(Nn,{page:e,matches:a,...t}):w.createElement(Pn,{page:e,matches:a,...t})):null}function Mn(e){let{manifest:t,routeModules:n}=On(),[r,i]=w.useState([]);return w.useEffect(()=>{let r=!1;return yn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function Nn({page:e,matches:t,...n}){let r=vt(),{future:i}=On(),{basename:a}=Tn(),o=w.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=hn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return w.createElement(w.Fragment,null,o.map(e=>w.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function Pn({page:e,matches:t,...n}){let r=vt(),{future:i,manifest:a,routeModules:o}=On(),{basename:s}=Tn(),{loaderData:c,matches:l}=En(),u=w.useMemo(()=>bn(e,t,l,a,r,`data`),[e,t,l,a,r]),d=w.useMemo(()=>bn(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=w.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=hn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=w.useMemo(()=>xn(d,a),[d,a]),m=Mn(d);return w.createElement(w.Fragment,null,f.map(e=>w.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>w.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>w.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Fn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}w.Component;var In=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{In&&(window.__reactRouterVersion=`7.18.0`)}catch{}function Ln({basename:e,children:t,useTransitions:n,window:r}){let i=w.useRef();i.current??=ae({window:r,v5Compat:!0});let a=i.current,[o,s]=w.useState({action:a.action,location:a.location}),c=w.useCallback(e=>{n===!1?s(e):w.startTransition(()=>s(e))},[n]);return w.useLayoutEffect(()=>a.listen(c),[a,c]),w.createElement(Jt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}function Rn({basename:e,children:t,history:n,useTransitions:r}){let[i,a]=w.useState({action:n.action,location:n.location}),o=w.useCallback(e=>{r===!1?a(e):w.startTransition(()=>a(e))},[r]);return w.useLayoutEffect(()=>n.listen(o),[n,o]),w.createElement(Jt,{basename:e,children:t,location:i.location,navigationType:i.action,navigator:n,useTransitions:r})}Rn.displayName=`unstable_HistoryRouter`;var zn=w.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:_}=w.useContext(st),v=typeof l==`string`&&ee.test(l),y=Ye(l,h);l=y.to;let b=gt(l,{relative:r}),x=vt(),S=null;if(o){let e=Re(o,[],x.mask?x.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Be([h,e.pathname])),S=g.createHref(e)}let[C,te,ne]=kn(n,p),re=Kn(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:_});function ie(t){e&&e(t),t.defaultPrevented||re(t)}let ae=!(y.isExternal||i),T=w.createElement(`a`,{...p,...ne,href:(ae?S:void 0)||y.absoluteURL||b,onClick:ae?ie:e,ref:Fn(m,te),target:c,"data-discover":!v&&t===`render`?`true`:void 0});return C&&!v?w.createElement(w.Fragment,null,T,w.createElement(jn,{page:b})):T});zn.displayName=`Link`;var Bn=w.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=wt(a,{relative:c.relative}),d=vt(),f=w.useContext(tt),{navigator:p,basename:m}=w.useContext(st),h=f!=null&&nr(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,v=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),v=v?v.toLowerCase():null,g=g.toLowerCase()),v&&m&&(v=Me(v,m)||v);let y=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,b=_===g||!r&&_.startsWith(g)&&_.charAt(y)===`/`,x=v!=null&&(v===g||!r&&v.startsWith(g)&&v.charAt(g.length)===`/`),S={isActive:b,isPending:x,isTransitioning:h},C=b?e:void 0,ee;ee=typeof n==`function`?n(S):[n,b?`active`:null,x?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let te=typeof i==`function`?i(S):i;return w.createElement(zn,{...c,"aria-current":C,className:ee,ref:l,style:te,to:a,viewTransition:o},typeof s==`function`?s(S):s)});Bn.displayName=`NavLink`;var Vn=w.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Zt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=w.useContext(st),g=Yn(),_=Xn(s,{relative:l}),v=o.toLowerCase()===`get`?`get`:`post`,y=typeof s==`string`&&ee.test(s);return w.createElement(`form`,{ref:m,method:v,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?w.startTransition(()=>p()):p()},...p,"data-discover":!y&&e===`render`?`true`:void 0})});Vn.displayName=`Form`;function Hn({getKey:e,storageKey:t,...n}){let r=w.useContext(Dn),{basename:i}=w.useContext(st),a=vt(),o=Vt();er({getKey:e,storageKey:t});let s=w.useMemo(()=>{if(!r||!e)return null;let t=$n(a,o,i,e);return t===a.key?null:t},[]);if(!r||r.isSpaMode)return null;let c=((e,t)=>{if(!window.history.state||!window.history.state.key){let e=Math.random().toString(32).slice(2);window.history.replaceState({key:e},``)}try{let n=JSON.parse(sessionStorage.getItem(e)||`{}`)[t||window.history.state.key];typeof n==`number`&&window.scrollTo(0,n)}catch(t){console.error(t),sessionStorage.removeItem(e)}}).toString();return n.nonce==null&&r?.nonce&&(n.nonce=r.nonce),w.createElement(`script`,{...n,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:`(${c})(${pn(JSON.stringify(t||Zn))}, ${pn(JSON.stringify(s))})`}})}Hn.displayName=`ScrollRestoration`;function Un(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Wn(e){let t=w.useContext(et);return T(t,Un(e)),t}function Gn(e){let t=w.useContext(tt);return T(t,Un(e)),t}function Kn(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=xt(),d=vt(),f=wt(e,{relative:o});return w.useCallback(p=>{if(an(p,t)){p.preventDefault();let t=n===void 0?E(d)===E(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?w.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var qn=0,Jn=()=>`__${String(++qn)}__`;function Yn(){let{router:e}=Wn(`useSubmit`),{basename:t}=w.useContext(st),n=zt(),r=e.fetch,i=e.navigate;return w.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=un(e,t);a.navigate===!1?await r(a.fetcherKey||Jn(),n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync}):await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function Xn(e,{relative:t}={}){let{basename:n}=w.useContext(st),r=w.useContext(lt);T(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...wt(e||`.`,{relative:t})},o=vt();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Be([n,a.pathname])),E(a)}var Zn=`react-router-scroll-positions`,Qn={};function $n(e,t,n,r){let i=null;return r&&(i=r(n===`/`?e:{...e,pathname:Me(e.pathname,n)||e.pathname},t)),i??=e.key,i}function er({getKey:e,storageKey:t}={}){let{router:n}=Wn(`useScrollRestoration`),{restoreScrollPosition:r,preventScrollReset:i}=Gn(`useScrollRestoration`),{basename:a}=w.useContext(st),o=vt(),s=Vt(),c=Bt();w.useEffect(()=>(window.history.scrollRestoration=`manual`,()=>{window.history.scrollRestoration=`auto`}),[]),tr(w.useCallback(()=>{if(c.state===`idle`){let t=$n(o,s,a,e);Qn[t]=window.scrollY}try{sessionStorage.setItem(t||Zn,JSON.stringify(Qn))}catch(e){oe(!1,`Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`)}window.history.scrollRestoration=`auto`},[c.state,e,a,o,s,t])),typeof document<`u`&&(w.useLayoutEffect(()=>{try{let e=sessionStorage.getItem(t||Zn);e&&(Qn=JSON.parse(e))}catch{}},[t]),w.useLayoutEffect(()=>{let t=n?.enableScrollRestoration(Qn,()=>window.scrollY,e?(t,n)=>$n(t,n,a,e):void 0);return()=>t&&t()},[n,a,e]),w.useLayoutEffect(()=>{if(r!==!1){if(typeof r==`number`){window.scrollTo(0,r);return}try{if(o.hash){let e=document.getElementById(decodeURIComponent(o.hash.slice(1)));if(e){e.scrollIntoView();return}}}catch{oe(!1,`"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`)}i!==!0&&window.scrollTo(0,0)}},[o,r,i]))}function tr(e,t){let{capture:n}=t||{};w.useEffect(()=>{let t=n==null?void 0:{capture:n};return window.addEventListener(`pagehide`,e,t),()=>{window.removeEventListener(`pagehide`,e,t)}},[e,n])}function nr(e,{relative:t}={}){let n=w.useContext(it);T(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Wn(`useViewTransitionState`),i=wt(e,{relative:t});if(!n.isTransitioning)return!1;let a=Me(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=Me(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Oe(i.pathname,o)!=null||Oe(i.pathname,a)!=null}var rr=s((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),ir=s(((e,t)=>{t.exports=rr()})),ar=(0,w.createContext)({});function or(e){let t=(0,w.useRef)(null);return t.current===null&&(t.current=e()),t.current}var sr=typeof window<`u`?w.useLayoutEffect:w.useEffect,cr=(0,w.createContext)(null);function lr(e,t){e.indexOf(t)===-1&&e.push(t)}function ur(e,t){let n=e.indexOf(t);n>-1&&e.splice(n,1)}var dr=(e,t,n)=>n>t?t:n<e?e:n,fr={},pr=e=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),mr=e=>typeof e==`object`&&!!e,hr=e=>/^0[^.\s]+$/u.test(e);function gr(e){let t;return()=>(t===void 0&&(t=e()),t)}var _r=e=>e,vr=(...e)=>e.reduce((e,t)=>n=>t(e(n))),yr=(e,t,n)=>{let r=t-e;return r?(n-e)/r:1},br=class{constructor(){this.subscriptions=[]}add(e){return lr(this.subscriptions,e),()=>ur(this.subscriptions,e)}notify(e,t,n){let r=this.subscriptions.length;if(r)if(r===1)this.subscriptions[0](e,t,n);else for(let i=0;i<r;i++){let r=this.subscriptions[i];r&&r(e,t,n)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}},xr=e=>e*1e3,Sr=e=>e/1e3,Cr=(e,t)=>t?1e3/t*e:0,wr=(e,t,n)=>(((1-3*n+3*t)*e+(3*n-6*t))*e+3*t)*e,Tr=1e-7,Er=12;function Dr(e,t,n,r,i){let a,o,s=0;do o=t+(n-t)/2,a=wr(o,r,i)-e,a>0?n=o:t=o;while(Math.abs(a)>Tr&&++s<Er);return o}function Or(e,t,n,r){if(e===t&&n===r)return _r;let i=t=>Dr(t,0,1,e,n);return e=>e===0||e===1?e:wr(i(e),t,r)}var kr=e=>t=>t<=.5?e(2*t)/2:(2-e(2*(1-t)))/2,Ar=e=>t=>1-e(1-t),jr=Or(.33,1.53,.69,.99),Mr=Ar(jr),Nr=kr(Mr),Pr=e=>e>=1?1:(e*=2)<1?.5*Mr(e):.5*(2-2**(-10*(e-1))),Fr=e=>1-Math.sin(Math.acos(e)),Ir=Ar(Fr),Lr=kr(Fr),Rr=Or(.42,0,1,1),zr=Or(0,0,.58,1),Br=Or(.42,0,.58,1),Vr=e=>Array.isArray(e)&&typeof e[0]==`number`,Hr=e=>Array.isArray(e)&&typeof e[0]!=`number`,Ur={linear:_r,easeIn:Rr,easeInOut:Br,easeOut:zr,circIn:Fr,circInOut:Lr,circOut:Ir,backIn:Mr,backInOut:Nr,backOut:jr,anticipate:Pr},Wr=e=>typeof e==`string`,Gr=e=>{if(Vr(e)){e.length;let[t,n,r,i]=e;return Or(t,n,r,i)}else if(Wr(e))return Ur[e],`${e}`,Ur[e];return e},Kr=[`setup`,`read`,`resolveKeyframes`,`preUpdate`,`update`,`preRender`,`render`,`postRender`];function qr(e){let t=new Set,n=new Set,r=!1,i=!1,a=new WeakSet,o={delta:0,timestamp:0,isProcessing:!1};function s(t){a.has(t)&&(c.schedule(t),e()),t(o)}let c={schedule:(e,i=!1,o=!1)=>{let s=o&&r?t:n;return i&&a.add(e),s.add(e),e},cancel:e=>{n.delete(e),a.delete(e)},process:e=>{if(o=e,r){i=!0;return}r=!0;let a=t;t=n,n=a,t.forEach(s),t.clear(),r=!1,i&&(i=!1,c.process(e))}};return c}var Jr=40;function Yr(e,t){let n=!1,r=!0,i={delta:0,timestamp:0,isProcessing:!1},a=()=>n=!0,o=Kr.reduce((e,t)=>(e[t]=qr(a),e),{}),{setup:s,read:c,resolveKeyframes:l,preUpdate:u,update:d,preRender:f,render:p,postRender:m}=o,h=()=>{let a=fr.useManualTiming,o=a?i.timestamp:performance.now();n=!1,a||(i.delta=r?1e3/60:Math.max(Math.min(o-i.timestamp,Jr),1)),i.timestamp=o,i.isProcessing=!0,s.process(i),c.process(i),l.process(i),u.process(i),d.process(i),f.process(i),p.process(i),m.process(i),i.isProcessing=!1,n&&t&&(r=!1,e(h))},g=()=>{n=!0,r=!0,i.isProcessing||e(h)};return{schedule:Kr.reduce((e,t)=>{let r=o[t];return e[t]=(e,t=!1,i=!1)=>(n||g(),r.schedule(e,t,i)),e},{}),cancel:e=>{for(let t=0;t<Kr.length;t++)o[Kr[t]].cancel(e)},state:i,steps:o}}var{schedule:k,cancel:Xr,state:Zr,steps:Qr}=Yr(typeof requestAnimationFrame<`u`?requestAnimationFrame:_r,!0),$r;function ei(){$r=void 0}var ti={now:()=>($r===void 0&&ti.set(Zr.isProcessing||fr.useManualTiming?Zr.timestamp:performance.now()),$r),set:e=>{$r=e,queueMicrotask(ei)}},ni=e=>t=>typeof t==`string`&&t.startsWith(e),ri=ni(`--`),ii=ni(`var(--`),ai=e=>ii(e)?oi.test(e.split(`/*`)[0].trim()):!1,oi=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;function si(e){return typeof e==`string`?e.split(`/*`)[0].includes(`var(--`):!1}var ci={test:e=>typeof e==`number`,parse:parseFloat,transform:e=>e},li={...ci,transform:e=>dr(0,1,e)},ui={...ci,default:1},di=e=>Math.round(e*1e5)/1e5,fi=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function pi(e){return e==null}var mi=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,hi=(e,t)=>n=>!!(typeof n==`string`&&mi.test(n)&&n.startsWith(e)||t&&!pi(n)&&Object.prototype.hasOwnProperty.call(n,t)),gi=(e,t,n)=>r=>{if(typeof r!=`string`)return r;let[i,a,o,s]=r.match(fi);return{[e]:parseFloat(i),[t]:parseFloat(a),[n]:parseFloat(o),alpha:s===void 0?1:parseFloat(s)}},_i=e=>dr(0,255,e),vi={...ci,transform:e=>Math.round(_i(e))},yi={test:hi(`rgb`,`red`),parse:gi(`red`,`green`,`blue`),transform:({red:e,green:t,blue:n,alpha:r=1})=>`rgba(`+vi.transform(e)+`, `+vi.transform(t)+`, `+vi.transform(n)+`, `+di(li.transform(r))+`)`};function bi(e){let t=``,n=``,r=``,i=``;return e.length>5?(t=e.substring(1,3),n=e.substring(3,5),r=e.substring(5,7),i=e.substring(7,9)):(t=e.substring(1,2),n=e.substring(2,3),r=e.substring(3,4),i=e.substring(4,5),t+=t,n+=n,r+=r,i+=i),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(r,16),alpha:i?parseInt(i,16)/255:1}}var xi={test:hi(`#`),parse:bi,transform:yi.transform},Si=e=>({test:t=>typeof t==`string`&&t.endsWith(e)&&t.split(` `).length===1,parse:parseFloat,transform:t=>`${t}${e}`}),Ci=Si(`deg`),wi=Si(`%`),A=Si(`px`),Ti=Si(`vh`),Ei=Si(`vw`),Di={...wi,parse:e=>wi.parse(e)/100,transform:e=>wi.transform(e*100)},Oi={test:hi(`hsl`,`hue`),parse:gi(`hue`,`saturation`,`lightness`),transform:({hue:e,saturation:t,lightness:n,alpha:r=1})=>`hsla(`+Math.round(e)+`, `+wi.transform(di(t))+`, `+wi.transform(di(n))+`, `+di(li.transform(r))+`)`},j={test:e=>yi.test(e)||xi.test(e)||Oi.test(e),parse:e=>yi.test(e)?yi.parse(e):Oi.test(e)?Oi.parse(e):xi.parse(e),transform:e=>typeof e==`string`?e:e.hasOwnProperty(`red`)?yi.transform(e):Oi.transform(e),getAnimatableNone:e=>{let t=j.parse(e);return t.alpha=0,j.transform(t)}},ki=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function Ai(e){return isNaN(e)&&typeof e==`string`&&(e.match(fi)?.length||0)+(e.match(ki)?.length||0)>0}var ji=`number`,Mi=`color`,Ni=`var`,Pi=`var(`,Fi="${}",Ii=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Li(e){let t=e.toString(),n=[],r={color:[],number:[],var:[]},i=[],a=0;return{values:n,split:t.replace(Ii,e=>(j.test(e)?(r.color.push(a),i.push(Mi),n.push(j.parse(e))):e.startsWith(Pi)?(r.var.push(a),i.push(Ni),n.push(e)):(r.number.push(a),i.push(ji),n.push(parseFloat(e))),++a,Fi)).split(Fi),indexes:r,types:i}}function Ri(e){return Li(e).values}function zi({split:e,types:t}){let n=e.length;return r=>{let i=``;for(let a=0;a<n;a++)if(i+=e[a],r[a]!==void 0){let e=t[a];e===ji?i+=di(r[a]):e===Mi?i+=j.transform(r[a]):i+=r[a]}return i}}function Bi(e){return zi(Li(e))}var M=e=>typeof e==`number`?0:j.test(e)?j.getAnimatableNone(e):e,N=(e,t)=>typeof e==`number`?t?.trim().endsWith(`/`)?e:0:M(e);function Vi(e){let t=Li(e);return zi(t)(t.values.map((e,n)=>N(e,t.split[n])))}var P={test:Ai,parse:Ri,createTransformer:Bi,getAnimatableNone:Vi};function Hi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*(2/3-n)*6:e}function Ui({hue:e,saturation:t,lightness:n,alpha:r}){e/=360,t/=100,n/=100;let i=0,a=0,o=0;if(!t)i=a=o=n;else{let r=n<.5?n*(1+t):n+t-n*t,s=2*n-r;i=Hi(s,r,e+1/3),a=Hi(s,r,e),o=Hi(s,r,e-1/3)}return{red:Math.round(i*255),green:Math.round(a*255),blue:Math.round(o*255),alpha:r}}function Wi(e,t){return n=>n>0?t:e}var F=(e,t,n)=>e+(t-e)*n,Gi=(e,t,n)=>{let r=e*e,i=n*(t*t-r)+r;return i<0?0:Math.sqrt(i)},Ki=[xi,yi,Oi],qi=e=>Ki.find(t=>t.test(e));function Ji(e){let t=qi(e);if(`${e}`,!t)return!1;let n=t.parse(e);return t===Oi&&(n=Ui(n)),n}var Yi=(e,t)=>{let n=Ji(e),r=Ji(t);if(!n||!r)return Wi(e,t);let i={...n};return e=>(i.red=Gi(n.red,r.red,e),i.green=Gi(n.green,r.green,e),i.blue=Gi(n.blue,r.blue,e),i.alpha=F(n.alpha,r.alpha,e),yi.transform(i))},Xi=new Set([`none`,`hidden`]);function Zi(e,t){return Xi.has(e)?n=>n<=0?e:t:n=>n>=1?t:e}function Qi(e,t){return n=>F(e,t,n)}function $i(e){return typeof e==`number`?Qi:typeof e==`string`?ai(e)?Wi:j.test(e)?Yi:ra:Array.isArray(e)?ea:typeof e==`object`?j.test(e)?Yi:ta:Wi}function ea(e,t){let n=[...e],r=n.length,i=e.map((e,n)=>$i(e)(e,t[n]));return e=>{for(let t=0;t<r;t++)n[t]=i[t](e);return n}}function ta(e,t){let n={...e,...t},r={};for(let i in n)e[i]!==void 0&&t[i]!==void 0&&(r[i]=$i(e[i])(e[i],t[i]));return e=>{for(let t in r)n[t]=r[t](e);return n}}function na(e,t){let n=[],r={color:0,var:0,number:0};for(let i=0;i<t.values.length;i++){let a=t.types[i],o=e.indexes[a][r[a]];n[i]=e.values[o]??0,r[a]++}return n}var ra=(e,t)=>{let n=P.createTransformer(t),r=Li(e),i=Li(t);return r.indexes.var.length===i.indexes.var.length&&r.indexes.color.length===i.indexes.color.length&&r.indexes.number.length>=i.indexes.number.length?Xi.has(e)&&!i.values.length||Xi.has(t)&&!r.values.length?Zi(e,t):vr(ea(na(r,i),i.values),n):(`${e}${t}`,Wi(e,t))};function ia(e,t,n){return typeof e==`number`&&typeof t==`number`&&typeof n==`number`?F(e,t,n):$i(e)(e,t)}var aa=e=>{let t=({timestamp:t})=>e(t);return{start:(e=!0)=>k.update(t,e),stop:()=>Xr(t),now:()=>Zr.isProcessing?Zr.timestamp:ti.now()}},oa=(e,t,n=10)=>{let r=``,i=Math.max(Math.round(t/n),2);for(let t=0;t<i;t++)r+=Math.round(e(t/(i-1))*1e4)/1e4+`, `;return`linear(${r.substring(0,r.length-2)})`},sa=2e4;function ca(e){let t=0,n=e.next(t);for(;!n.done&&t<2e4;)t+=50,n=e.next(t);return t>=2e4?1/0:t}function la(e,t=100,n){let r=n({...e,keyframes:[0,t]}),i=Math.min(ca(r),sa);return{type:`keyframes`,ease:e=>r.next(i*e).value/t,duration:Sr(i)}}var I={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1};function L(e,t){return e*Math.sqrt(1-t*t)}var ua=12;function da(e,t,n){let r=n;for(let n=1;n<ua;n++)r-=e(r)/t(r);return r}var fa=.001;function pa({duration:e=I.duration,bounce:t=I.bounce,velocity:n=I.velocity,mass:r=I.mass}){let i,a;I.maxDuration;let o=1-t;o=dr(I.minDamping,I.maxDamping,o),e=dr(I.minDuration,I.maxDuration,Sr(e)),o<1?(i=t=>{let r=t*o,i=r*e,a=r-n,s=L(t,o),c=Math.exp(-i);return fa-a/s*c},a=t=>{let r=t*o*e,a=r*n+n,s=o**2*t**2*e,c=Math.exp(-r),l=L(t**2,o);return(-i(t)+fa>0?-1:1)*((a-s)*c)/l}):(i=t=>-.001+Math.exp(-t*e)*((t-n)*e+1),a=t=>Math.exp(-t*e)*((n-t)*(e*e)));let s=5/e,c=da(i,a,s);if(e=xr(e),isNaN(c))return{stiffness:I.stiffness,damping:I.damping,duration:e};{let t=c**2*r;return{stiffness:t,damping:o*2*Math.sqrt(r*t),duration:e}}}var ma=[`duration`,`bounce`],ha=[`stiffness`,`damping`,`mass`];function ga(e,t){return t.some(t=>e[t]!==void 0)}function _a(e){let t={velocity:I.velocity,stiffness:I.stiffness,damping:I.damping,mass:I.mass,isResolvedFromDuration:!1,...e};if(!ga(e,ha)&&ga(e,ma))if(t.velocity=0,e.visualDuration){let n=e.visualDuration,r=2*Math.PI/(n*1.2),i=r*r,a=2*dr(.05,1,1-(e.bounce||0))*Math.sqrt(i);t={...t,mass:I.mass,stiffness:i,damping:a}}else{let n=pa({...e,velocity:0});t={...t,...n,mass:I.mass},t.isResolvedFromDuration=!0}return t}function va(e=I.visualDuration,t=I.bounce){let n=typeof e==`object`?e:{visualDuration:e,keyframes:[0,1],bounce:t},{restSpeed:r,restDelta:i}=n,a=n.keyframes[0],o=n.keyframes[n.keyframes.length-1],s={done:!1,value:a},{stiffness:c,damping:l,mass:u,duration:d,velocity:f,isResolvedFromDuration:p}=_a({...n,velocity:-Sr(n.velocity||0)}),m=f||0,h=l/(2*Math.sqrt(c*u)),g=o-a,_=Sr(Math.sqrt(c/u)),v=Math.abs(g)<5;r||=v?I.restSpeed.granular:I.restSpeed.default,i||=v?I.restDelta.granular:I.restDelta.default;let y,b,x,S,C,w;if(h<1)x=L(_,h),S=(m+h*_*g)/x,y=e=>o-Math.exp(-h*_*e)*(S*Math.sin(x*e)+g*Math.cos(x*e)),C=h*_*S+g*x,w=h*_*g-S*x,b=e=>Math.exp(-h*_*e)*(C*Math.sin(x*e)+w*Math.cos(x*e));else if(h===1){y=e=>o-Math.exp(-_*e)*(g+(m+_*g)*e);let e=m+_*g;b=t=>Math.exp(-_*t)*(_*e*t-m)}else{let e=_*Math.sqrt(h*h-1);y=t=>{let n=Math.exp(-h*_*t),r=Math.min(e*t,300);return o-n*((m+h*_*g)*Math.sinh(r)+e*g*Math.cosh(r))/e};let t=(m+h*_*g)/e,n=h*_*t-g*e,r=h*_*g-t*e;b=t=>{let i=Math.exp(-h*_*t),a=Math.min(e*t,300);return i*(n*Math.sinh(a)+r*Math.cosh(a))}}let ee={calculatedDuration:p&&d||null,velocity:e=>xr(b(e)),next:e=>{if(!p&&h<1){let t=Math.exp(-h*_*e),n=Math.sin(x*e),a=Math.cos(x*e),c=o-t*(S*n+g*a),l=xr(t*(C*n+w*a));return s.done=Math.abs(l)<=r&&Math.abs(o-c)<=i,s.value=s.done?o:c,s}let t=y(e);if(p)s.done=e>=d;else{let n=xr(b(e));s.done=Math.abs(n)<=r&&Math.abs(o-t)<=i}return s.value=s.done?o:t,s},toString:()=>{let e=Math.min(ca(ee),sa),t=oa(t=>ee.next(e*t).value,e,30);return e+`ms `+t},toTransition:()=>{}};return ee}va.applyToOptions=e=>{let t=la(e,100,va);return e.ease=t.ease,e.duration=xr(t.duration),e.type=`keyframes`,e};var ya=5;function ba(e,t,n){let r=Math.max(t-ya,0);return Cr(n-e(r),t-r)}function xa({keyframes:e,velocity:t=0,power:n=.8,timeConstant:r=325,bounceDamping:i=10,bounceStiffness:a=500,modifyTarget:o,min:s,max:c,restDelta:l=.5,restSpeed:u}){let d=e[0],f={done:!1,value:d},p=e=>s!==void 0&&e<s||c!==void 0&&e>c,m=e=>s===void 0?c:c===void 0||Math.abs(s-e)<Math.abs(c-e)?s:c,h=n*t,g=d+h,_=o===void 0?g:o(g);_!==g&&(h=_-d);let v=e=>-h*Math.exp(-e/r),y=e=>_+v(e),b=e=>{let t=v(e),n=y(e);f.done=Math.abs(t)<=l,f.value=f.done?_:n},x,S,C=e=>{p(f.value)&&(x=e,S=va({keyframes:[f.value,m(f.value)],velocity:ba(y,e,f.value),damping:i,stiffness:a,restDelta:l,restSpeed:u}))};return C(0),{calculatedDuration:null,next:e=>{let t=!1;return!S&&x===void 0&&(t=!0,b(e),C(e)),x!==void 0&&e>=x?S.next(e-x):(!t&&b(e),f)}}}function Sa(e,t,n){let r=[],i=n||fr.mix||ia,a=e.length-1;for(let n=0;n<a;n++){let a=i(e[n],e[n+1]);t&&(a=vr(Array.isArray(t)?t[n]||_r:t,a)),r.push(a)}return r}function Ca(e,t,{clamp:n=!0,ease:r,mixer:i}={}){let a=e.length;if(t.length,a===1)return()=>t[0];if(a===2&&t[0]===t[1])return()=>t[1];let o=e[0]===e[1];e[0]>e[a-1]&&(e=[...e].reverse(),t=[...t].reverse());let s=Sa(t,r,i),c=s.length,l=n=>{if(o&&n<e[0])return t[0];let r=0;if(c>1)for(;r<e.length-2&&!(n<e[r+1]);r++);let i=yr(e[r],e[r+1],n);return s[r](i)};return n?t=>l(dr(e[0],e[a-1],t)):l}function wa(e,t){let n=e[e.length-1];for(let r=1;r<=t;r++){let i=yr(0,t,r);e.push(F(n,1,i))}}function Ta(e){let t=[0];return wa(t,e.length-1),t}function Ea(e,t){return e.map(e=>e*t)}function Da(e,t){return e.map(()=>t||Br).splice(0,e.length-1)}function Oa({duration:e=300,keyframes:t,times:n,ease:r=`easeInOut`}){let i=Hr(r)?r.map(Gr):Gr(r),a={done:!1,value:t[0]},o=Ca(Ea(n&&n.length===t.length?n:Ta(t),e),t,{ease:Array.isArray(i)?i:Da(t,i)});return{calculatedDuration:e,next:t=>(a.value=o(t),a.done=t>=e,a)}}var ka=e=>e!==null;function Aa(e,{repeat:t,repeatType:n=`loop`},r,i=1){let a=e.filter(ka),o=i<0||t&&n!==`loop`&&t%2==1?0:a.length-1;return!o||r===void 0?a[o]:r}var ja={decay:xa,inertia:xa,tween:Oa,keyframes:Oa,spring:va};function Ma(e){typeof e.type==`string`&&(e.type=ja[e.type])}var Na=class{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(e=>{this.resolve=e})}notifyFinished(){this.resolve()}then(e,t){return this.finished.then(e,t)}},Pa=e=>e/100,Fa=class extends Na{constructor(e){super(),this.state=`idle`,this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.delayState={done:!1,value:void 0},this.stop=()=>{let{motionValue:e}=this.options;e&&e.updatedAt!==ti.now()&&this.tick(ti.now()),this.isStopped=!0,this.state!==`idle`&&(this.teardown(),this.options.onStop?.())},this.options=e,this.initAnimation(),this.play(),e.autoplay===!1&&this.pause()}initAnimation(){let{options:e}=this;Ma(e);let{type:t=Oa,repeat:n=0,repeatDelay:r=0,repeatType:i,velocity:a=0}=e,{keyframes:o}=e,s=t||Oa;s!==Oa&&typeof o[0]!=`number`&&(this.mixKeyframes=vr(Pa,ia(o[0],o[1])),o=[0,100]);let c=s({...e,keyframes:o});i===`mirror`&&(this.mirroredGenerator=s({...e,keyframes:[...o].reverse(),velocity:-a})),c.calculatedDuration===null&&(c.calculatedDuration=ca(c));let{calculatedDuration:l}=c;this.calculatedDuration=l,this.resolvedDuration=l+r,this.totalDuration=this.resolvedDuration*(n+1)-r,this.generator=c}updateTime(e){let t=Math.round(e-this.startTime)*this.playbackSpeed;this.holdTime===null?this.currentTime=t:this.currentTime=this.holdTime}tick(e,t=!1){let{generator:n,totalDuration:r,mixKeyframes:i,mirroredGenerator:a,resolvedDuration:o,calculatedDuration:s}=this;if(this.startTime===null)return n.next(0);let{delay:c=0,keyframes:l,repeat:u,repeatType:d,repeatDelay:f,type:p,onUpdate:m,finalKeyframe:h}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,e):this.speed<0&&(this.startTime=Math.min(e-r/this.speed,this.startTime)),t?this.currentTime=e:this.updateTime(e);let g=this.currentTime-c*(this.playbackSpeed>=0?1:-1),_=this.playbackSpeed>=0?g<0:g>r;this.currentTime=Math.max(g,0),this.state===`finished`&&this.holdTime===null&&(this.currentTime=r);let v=this.currentTime,y=n;if(u){let e=Math.min(this.currentTime,r)/o,t=Math.floor(e),n=e%1;!n&&e>=1&&(n=1),n===1&&t--,t=Math.min(t,u+1),t%2&&(d===`reverse`?(n=1-n,f&&(n-=f/o)):d===`mirror`&&(y=a)),v=dr(0,1,n)*o}let b;_?(this.delayState.value=l[0],b=this.delayState):b=y.next(v),i&&!_&&(b.value=i(b.value));let{done:x}=b;!_&&s!==null&&(x=this.playbackSpeed>=0?this.currentTime>=r:this.currentTime<=0);let S=this.holdTime===null&&(this.state===`finished`||this.state===`running`&&x);return S&&p!==xa&&(b.value=Aa(l,this.options,h,this.speed)),m&&m(b.value),S&&this.finish(),b}then(e,t){return this.finished.then(e,t)}get duration(){return Sr(this.calculatedDuration)}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+Sr(e)}get time(){return Sr(this.currentTime)}set time(e){e=xr(e),this.currentTime=e,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=e:this.driver&&(this.startTime=this.driver.now()-e/this.playbackSpeed),this.driver?this.driver.start(!1):(this.startTime=0,this.state=`paused`,this.holdTime=e,this.tick(e))}getGeneratorVelocity(){let e=this.currentTime;if(e<=0)return this.options.velocity||0;if(this.generator.velocity)return this.generator.velocity(e);let t=this.generator.next(e).value;return ba(e=>this.generator.next(e).value,e,t)}get speed(){return this.playbackSpeed}set speed(e){let t=this.playbackSpeed!==e;t&&this.driver&&this.updateTime(ti.now()),this.playbackSpeed=e,t&&this.driver&&(this.time=Sr(this.currentTime))}play(){if(this.isStopped)return;let{driver:e=aa,startTime:t}=this.options;this.driver||=e(e=>this.tick(e)),this.options.onPlay?.();let n=this.driver.now();this.state===`finished`?(this.updateFinished(),this.startTime=n):this.holdTime===null?this.startTime||=t??n:this.startTime=n-this.holdTime,this.state===`finished`&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state=`running`,this.driver.start()}pause(){this.state=`paused`,this.updateTime(ti.now()),this.holdTime=this.currentTime}complete(){this.state!==`running`&&this.play(),this.state=`finished`,this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state=`finished`,this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state=`idle`,this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&=(this.driver.stop(),void 0)}sample(e){return this.startTime=0,this.tick(e,!0)}attachTimeline(e){return this.options.allowFlatten&&(this.options.type=`keyframes`,this.options.ease=`linear`,this.initAnimation()),this.driver?.stop(),e.observe(this)}};function Ia(e){for(let t=1;t<e.length;t++)e[t]??(e[t]=e[t-1])}var La=e=>e*180/Math.PI,Ra=e=>Ba(La(Math.atan2(e[1],e[0]))),za={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:e=>(Math.abs(e[0])+Math.abs(e[3]))/2,rotate:Ra,rotateZ:Ra,skewX:e=>La(Math.atan(e[1])),skewY:e=>La(Math.atan(e[2])),skew:e=>(Math.abs(e[1])+Math.abs(e[2]))/2},Ba=e=>(e%=360,e<0&&(e+=360),e),Va=Ra,Ha=e=>Math.sqrt(e[0]*e[0]+e[1]*e[1]),Ua=e=>Math.sqrt(e[4]*e[4]+e[5]*e[5]),Wa={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Ha,scaleY:Ua,scale:e=>(Ha(e)+Ua(e))/2,rotateX:e=>Ba(La(Math.atan2(e[6],e[5]))),rotateY:e=>Ba(La(Math.atan2(-e[2],e[0]))),rotateZ:Va,rotate:Va,skewX:e=>La(Math.atan(e[4])),skewY:e=>La(Math.atan(e[1])),skew:e=>(Math.abs(e[1])+Math.abs(e[4]))/2};function Ga(e){return+!!e.includes(`scale`)}function Ka(e,t){if(!e||e===`none`)return Ga(t);let n=e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u),r,i;if(n)r=Wa,i=n;else{let t=e.match(/^matrix\(([-\d.e\s,]+)\)$/u);r=za,i=t}if(!i)return Ga(t);let a=r[t],o=i[1].split(`,`).map(Ja);return typeof a==`function`?a(o):o[a]}var qa=(e,t)=>{let{transform:n=`none`}=getComputedStyle(e);return Ka(n,t)};function Ja(e){return parseFloat(e.trim())}var Ya=[`transformPerspective`,`x`,`y`,`z`,`translateX`,`translateY`,`translateZ`,`scale`,`scaleX`,`scaleY`,`rotate`,`rotateX`,`rotateY`,`rotateZ`,`skew`,`skewX`,`skewY`],Xa=new Set([...Ya,`pathRotation`]),Za=e=>e===ci||e===A,Qa=new Set([`x`,`y`,`z`]),$a=Ya.filter(e=>!Qa.has(e));function eo(e){let t=[];return $a.forEach(n=>{let r=e.getValue(n);r!==void 0&&(t.push([n,r.get()]),r.set(+!!n.startsWith(`scale`)))}),t}var to={width:({x:e},{paddingLeft:t=`0`,paddingRight:n=`0`,boxSizing:r})=>{let i=e.max-e.min;return r===`border-box`?i:i-parseFloat(t)-parseFloat(n)},height:({y:e},{paddingTop:t=`0`,paddingBottom:n=`0`,boxSizing:r})=>{let i=e.max-e.min;return r===`border-box`?i:i-parseFloat(t)-parseFloat(n)},top:(e,{top:t})=>parseFloat(t),left:(e,{left:t})=>parseFloat(t),bottom:({y:e},{top:t})=>parseFloat(t)+(e.max-e.min),right:({x:e},{left:t})=>parseFloat(t)+(e.max-e.min),x:(e,{transform:t})=>Ka(t,`x`),y:(e,{transform:t})=>Ka(t,`y`)};to.translateX=to.x,to.translateY=to.y;var no=new Set,ro=!1,io=!1,ao=!1;function oo(){if(io){let e=Array.from(no).filter(e=>e.needsMeasurement),t=new Set(e.map(e=>e.element)),n=new Map;t.forEach(e=>{let t=eo(e);t.length&&(n.set(e,t),e.render())}),e.forEach(e=>e.measureInitialState()),t.forEach(e=>{e.render();let t=n.get(e);t&&t.forEach(([t,n])=>{e.getValue(t)?.set(n)})}),e.forEach(e=>e.measureEndState()),e.forEach(e=>{e.suspendedScrollY!==void 0&&window.scrollTo(0,e.suspendedScrollY)})}io=!1,ro=!1,no.forEach(e=>e.complete(ao)),no.clear()}function so(){no.forEach(e=>{e.readKeyframes(),e.needsMeasurement&&(io=!0)})}function co(){ao=!0,so(),oo(),ao=!1}var lo=class{constructor(e,t,n,r,i,a=!1){this.state=`pending`,this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...e],this.onComplete=t,this.name=n,this.motionValue=r,this.element=i,this.isAsync=a}scheduleResolve(){this.state=`scheduled`,this.isAsync?(no.add(this),ro||(ro=!0,k.read(so),k.resolveKeyframes(oo))):(this.readKeyframes(),this.complete())}readKeyframes(){let{unresolvedKeyframes:e,name:t,element:n,motionValue:r}=this;if(e[0]===null){let i=r?.get(),a=e[e.length-1];if(i!==void 0)e[0]=i;else if(n&&t){let r=n.readValue(t,a);r!=null&&(e[0]=r)}e[0]===void 0&&(e[0]=a),r&&i===void 0&&r.set(e[0])}Ia(e)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(e=!1){this.state=`complete`,this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,e),no.delete(this)}cancel(){this.state===`scheduled`&&(no.delete(this),this.state=`pending`)}resume(){this.state===`pending`&&this.scheduleResolve()}},uo=e=>e.startsWith(`--`);function fo(e,t,n){uo(t)?e.style.setProperty(t,n):e.style[t]=n}var po={};function mo(e,t){let n=gr(e);return()=>po[t]??n()}var ho=mo(()=>window.ScrollTimeline!==void 0,`scrollTimeline`),R=mo(()=>{try{document.createElement(`div`).animate({opacity:0},{easing:`linear(0, 1)`})}catch{return!1}return!0},`linearEasing`),z=([e,t,n,r])=>`cubic-bezier(${e}, ${t}, ${n}, ${r})`,go={linear:`linear`,ease:`ease`,easeIn:`ease-in`,easeOut:`ease-out`,easeInOut:`ease-in-out`,circIn:z([0,.65,.55,1]),circOut:z([.55,0,1,.45]),backIn:z([.31,.01,.66,-.59]),backOut:z([.33,1.53,.69,.99])};function _o(e,t){if(e)return typeof e==`function`?R()?oa(e,t):`ease-out`:Vr(e)?z(e):Array.isArray(e)?e.map(e=>_o(e,t)||go.easeOut):go[e]}function vo(e,t,n,{delay:r=0,duration:i=300,repeat:a=0,repeatType:o=`loop`,ease:s=`easeOut`,times:c}={},l=void 0){let u={[t]:n};c&&(u.offset=c);let d=_o(s,i);Array.isArray(d)&&(u.easing=d);let f={delay:r,duration:i,easing:Array.isArray(d)?`linear`:d,fill:`both`,iterations:a+1,direction:o===`reverse`?`alternate`:`normal`};return l&&(f.pseudoElement=l),e.animate(u,f)}function yo(e){return typeof e==`function`&&`applyToOptions`in e}function bo({type:e,...t}){return yo(e)&&R()?e.applyToOptions(t):(t.duration??=300,t.ease??=`easeOut`,t)}var xo=class extends Na{constructor(e){if(super(),this.finishedTime=null,this.isStopped=!1,this.manualStartTime=null,!e)return;let{element:t,name:n,keyframes:r,pseudoElement:i,allowFlatten:a=!1,finalKeyframe:o,onComplete:s}=e;this.isPseudoElement=!!i,this.allowFlatten=a,this.options=e,e.type;let c=bo(e);this.animation=vo(t,n,r,c,i),c.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!i){let e=Aa(r,this.options,o,this.speed);this.updateMotionValue&&this.updateMotionValue(e),fo(t,n,e),this.animation.cancel()}s?.(),this.notifyFinished()}}play(){this.isStopped||(this.manualStartTime=null,this.animation.play(),this.state===`finished`&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;let{state:e}=this;e===`idle`||e===`finished`||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){let e=this.options?.element;!this.isPseudoElement&&e?.isConnected&&this.animation.commitStyles?.()}get duration(){let e=this.animation.effect?.getComputedTiming?.().duration||0;return Sr(Number(e))}get iterationDuration(){let{delay:e=0}=this.options||{};return this.duration+Sr(e)}get time(){return Sr(Number(this.animation.currentTime)||0)}set time(e){let t=this.finishedTime!==null;this.manualStartTime=null,this.finishedTime=null,this.animation.currentTime=xr(e),t&&this.animation.pause()}get speed(){return this.animation.playbackRate}set speed(e){e<0&&(this.finishedTime=null),this.animation.playbackRate=e}get state(){return this.finishedTime===null?this.animation.playState:`finished`}get startTime(){return this.manualStartTime??Number(this.animation.startTime)}set startTime(e){this.manualStartTime=this.animation.startTime=e}attachTimeline({timeline:e,rangeStart:t,rangeEnd:n,observe:r}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:`linear`}),this.animation.onfinish=null,e&&ho()?(this.animation.timeline=e,t&&(this.animation.rangeStart=t),n&&(this.animation.rangeEnd=n),_r):r(this)}},So={anticipate:Pr,backInOut:Nr,circInOut:Lr};function Co(e){return e in So}function B(e){typeof e.ease==`string`&&Co(e.ease)&&(e.ease=So[e.ease])}var wo=10,To=class extends xo{constructor(e){B(e),Ma(e),super(e),e.startTime!==void 0&&e.autoplay!==!1&&(this.startTime=e.startTime),this.options=e}updateMotionValue(e){let{motionValue:t,onUpdate:n,onComplete:r,element:i,...a}=this.options;if(!t)return;if(e!==void 0){t.set(e);return}let o=new Fa({...a,autoplay:!1}),s=Math.max(wo,ti.now()-this.startTime),c=dr(0,wo,s-wo),l=o.sample(s).value,{name:u}=this.options;i&&u&&fo(i,u,l),t.setWithVelocity(o.sample(Math.max(0,s-c)).value,l,c),o.stop()}},Eo=(e,t)=>t===`zIndex`?!1:!!(typeof e==`number`||Array.isArray(e)||typeof e==`string`&&(P.test(e)||e===`0`)&&!e.startsWith(`url(`));function Do(e){let t=e[0];if(e.length===1)return!0;for(let n=0;n<e.length;n++)if(e[n]!==t)return!0}function Oo(e,t,n,r){let i=e[0];if(i===null)return!1;if(t===`display`||t===`visibility`)return!0;let a=e[e.length-1],o=Eo(i,t),s=Eo(a,t);return`${t}${i}${a}${o?a:i}`,!o||!s?!1:Do(e)||(n===`spring`||yo(n))&&r}function ko(e){e.duration=0,e.type=`keyframes`}var Ao=new Set([`opacity`,`clipPath`,`filter`,`transform`]),jo=/^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;function Mo(e){for(let t=0;t<e.length;t++)if(typeof e[t]==`string`&&jo.test(e[t]))return!0;return!1}var No=new Set([`color`,`backgroundColor`,`outlineColor`,`fill`,`stroke`,`borderColor`,`borderTopColor`,`borderRightColor`,`borderBottomColor`,`borderLeftColor`]),Po=gr(()=>Object.hasOwnProperty.call(Element.prototype,`animate`));function Fo(e){let{motionValue:t,name:n,repeatDelay:r,repeatType:i,damping:a,type:o,keyframes:s}=e;if(!(t?.owner?.current instanceof HTMLElement))return!1;let{onUpdate:c,transformTemplate:l}=t.owner.getProps();return Po()&&n&&(Ao.has(n)||No.has(n)&&Mo(s))&&(n!==`transform`||!l)&&!c&&!r&&i!==`mirror`&&a!==0&&o!==`inertia`}var Io=40,Lo=class extends Na{constructor({autoplay:e=!0,delay:t=0,type:n=`keyframes`,repeat:r=0,repeatDelay:i=0,repeatType:a=`loop`,keyframes:o,name:s,motionValue:c,element:l,...u}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=ti.now();let d={autoplay:e,delay:t,type:n,repeat:r,repeatDelay:i,repeatType:a,name:s,motionValue:c,element:l,...u},f=l?.KeyframeResolver||lo;this.keyframeResolver=new f(o,(e,t,n)=>this.onKeyframesResolved(e,t,d,!n),s,c,l),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(e,t,n,r){this.keyframeResolver=void 0;let{name:i,type:a,velocity:o,delay:s,isHandoff:c,onUpdate:l}=n;this.resolvedAt=ti.now();let u=!0;Oo(e,i,a,o)||(u=!1,(fr.instantAnimations||!s)&&l?.(Aa(e,n,t)),e[0]=e[e.length-1],ko(n),n.repeat=0);let d={startTime:r?this.resolvedAt&&this.resolvedAt-this.createdAt>Io?this.resolvedAt:this.createdAt:void 0,finalKeyframe:t,...n,keyframes:e},f=u&&!c&&Fo(d),p=d.motionValue?.owner?.current,m;if(f)try{m=new To({...d,element:p})}catch{m=new Fa(d)}else m=new Fa(d);m.finished.then(()=>{this.notifyFinished()}).catch(_r),this.pendingTimeline&&=(this.stopTimeline=m.attachTimeline(this.pendingTimeline),void 0),this._animation=m}get finished(){return this._animation?this.animation.finished:this._finished}then(e,t){return this.finished.finally(e).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),co()),this._animation}get duration(){return this.animation.duration}get iterationDuration(){return this.animation.iterationDuration}get time(){return this.animation.time}set time(e){this.animation.time=e}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(e){this.animation.speed=e}get startTime(){return this.animation.startTime}attachTimeline(e){return this._animation?this.stopTimeline=this.animation.attachTimeline(e):this.pendingTimeline=e,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}};function Ro(e,t){if(e?.inherit&&t){let{inherit:n,...r}=e;return{...t,...r}}return e}function zo(e,t){let n=e?.[t]??e?.default??e;return n===e?n:Ro(n,e)}var Bo={type:`spring`,stiffness:500,damping:25,restSpeed:10},Vo=e=>({type:`spring`,stiffness:550,damping:e===0?2*Math.sqrt(550):30,restSpeed:10}),Ho={type:`keyframes`,duration:.8},Uo={type:`keyframes`,ease:[.25,.1,.35,1],duration:.3},Wo=(e,{keyframes:t})=>t.length>2?Ho:Xa.has(e)?e.startsWith(`scale`)?Vo(t[1]):Bo:Uo,Go=new Set([`when`,`delay`,`delayChildren`,`staggerChildren`,`staggerDirection`,`repeat`,`repeatType`,`repeatDelay`,`from`,`elapsed`]);function Ko(e){for(let t in e)if(!Go.has(t))return!0;return!1}var qo=(e,t,n,r={},i,a)=>o=>{let s=zo(r,e)||{},c=s.delay||r.delay||0,{elapsed:l=0}=r;l-=xr(c);let u={keyframes:Array.isArray(n)?n:[null,n],ease:`easeOut`,velocity:t.getVelocity(),...s,delay:-l,onUpdate:e=>{t.set(e),s.onUpdate&&s.onUpdate(e)},onComplete:()=>{o(),s.onComplete&&s.onComplete()},name:e,motionValue:t,element:a?void 0:i};Ko(s)||Object.assign(u,Wo(e,u)),u.duration&&=xr(u.duration),u.repeatDelay&&=xr(u.repeatDelay),u.from!==void 0&&(u.keyframes[0]=u.from);let d=!1;if((u.type===!1||u.duration===0&&!u.repeatDelay)&&(ko(u),u.delay===0&&(d=!0)),(fr.instantAnimations||fr.skipAnimations||i?.shouldSkipAnimations||s.skipAnimations)&&(d=!0,ko(u),u.delay=0),u.allowFlatten=!s.type&&!s.ease,d&&!a&&t.get()!==void 0){let e=Aa(u.keyframes,s);if(e!==void 0){k.update(()=>{u.onUpdate(e),u.onComplete()});return}}return s.isSync?new Fa(u):new Lo(u)};function Jo(e){return e.replace(/([A-Z])/g,e=>`-${e.toLowerCase()}`)}var Yo=`data-`+Jo(`framerAppearId`),{schedule:Xo,cancel:Zo}=Yr(queueMicrotask,!1),Qo={x:!1,y:!1};function $o(){return Qo.x||Qo.y}function es(e){return e===`x`||e===`y`?Qo[e]?null:(Qo[e]=!0,()=>{Qo[e]=!1}):Qo.x||Qo.y?null:(Qo.x=Qo.y=!0,()=>{Qo.x=Qo.y=!1})}function ts(e,t,n){if(e==null)return[];if(e instanceof EventTarget)return[e];if(typeof e==`string`){let r=document;t&&(r=t.current);let i=n?.[e]??r.querySelectorAll(e);return i?Array.from(i):[]}return Array.from(e).filter(e=>e!=null)}function ns(e,t){let n=ts(e),r=new AbortController;return[n,{passive:!0,...t,signal:r.signal},()=>r.abort()]}function rs(e){return!(e.pointerType===`touch`||$o())}function is(e,t,n={}){let[r,i,a]=ns(e,n);return r.forEach(e=>{let n=!1,r=!1,a,o=()=>{e.removeEventListener(`pointerleave`,u)},s=e=>{a&&=(a(e),void 0),o()},c=e=>{n=!1,window.removeEventListener(`pointerup`,c),window.removeEventListener(`pointercancel`,c),r&&(r=!1,s(e))},l=()=>{n=!0,window.addEventListener(`pointerup`,c,i),window.addEventListener(`pointercancel`,c,i)},u=e=>{if(e.pointerType!==`touch`){if(n){r=!0;return}s(e)}};e.addEventListener(`pointerenter`,n=>{if(!rs(n))return;r=!1;let o=t(e,n);typeof o==`function`&&(a=o,e.addEventListener(`pointerleave`,u,i))},i),e.addEventListener(`pointerdown`,l,i)}),a}function as(e){return mr(e)&&`offsetHeight`in e&&!(`ownerSVGElement`in e)}var os=(e,t)=>t?e===t?!0:os(e,t.parentElement):!1,ss=e=>e.pointerType===`mouse`?typeof e.button!=`number`||e.button<=0:e.isPrimary!==!1,cs=new Set([`BUTTON`,`INPUT`,`SELECT`,`TEXTAREA`,`A`]);function ls(e){return cs.has(e.tagName)||e.isContentEditable===!0}var us=new Set([`INPUT`,`SELECT`,`TEXTAREA`]);function ds(e){return us.has(e.tagName)||e.isContentEditable===!0}var fs=new WeakSet;function ps(e){return t=>{t.key===`Enter`&&e(t)}}function ms(e,t){e.dispatchEvent(new PointerEvent(`pointer`+t,{isPrimary:!0,bubbles:!0}))}var hs=(e,t)=>{let n=e.currentTarget;if(!n)return;let r=ps(()=>{if(fs.has(n))return;ms(n,`down`);let e=ps(()=>{ms(n,`up`)});n.addEventListener(`keyup`,e,t),n.addEventListener(`blur`,()=>ms(n,`cancel`),t)});n.addEventListener(`keydown`,r,t),n.addEventListener(`blur`,()=>n.removeEventListener(`keydown`,r),t)};function gs(e){return ss(e)&&!$o()}var _s=new WeakSet;function vs(e,t,n={}){let[r,i,a]=ns(e,n),o=e=>{let r=e.currentTarget;if(!gs(e)||_s.has(e))return;fs.add(r),n.stopPropagation&&_s.add(e);let a=t(r,e),o={...i,capture:!0},s=(e,t)=>{window.removeEventListener(`pointerup`,c,o),window.removeEventListener(`pointercancel`,l,o),fs.has(r)&&fs.delete(r),gs(e)&&typeof a==`function`&&a(e,{success:t})},c=e=>{s(e,r===window||r===document||n.useGlobalTarget||os(r,e.target))},l=e=>{s(e,!1)};window.addEventListener(`pointerup`,c,o),window.addEventListener(`pointercancel`,l,o)};return r.forEach(e=>{(n.useGlobalTarget?window:e).addEventListener(`pointerdown`,o,i),as(e)&&(e.addEventListener(`focus`,e=>hs(e,i)),!ls(e)&&!e.hasAttribute(`tabindex`)&&(e.tabIndex=0))}),a}function ys(e){return mr(e)&&`ownerSVGElement`in e}var bs=new WeakMap,xs,Ss=(e,t,n)=>(r,i)=>i&&i[0]?i[0][e+`Size`]:ys(r)&&`getBBox`in r?r.getBBox()[t]:r[n],Cs=Ss(`inline`,`width`,`offsetWidth`),ws=Ss(`block`,`height`,`offsetHeight`);function Ts({target:e,borderBoxSize:t}){bs.get(e)?.forEach(n=>{n(e,{get width(){return Cs(e,t)},get height(){return ws(e,t)}})})}function Es(e){e.forEach(Ts)}function Ds(){typeof ResizeObserver>`u`||(xs=new ResizeObserver(Es))}function Os(e,t){xs||Ds();let n=ts(e);return n.forEach(e=>{let n=bs.get(e);n||(n=new Set,bs.set(e,n)),n.add(t),xs?.observe(e)}),()=>{n.forEach(e=>{let n=bs.get(e);n?.delete(t),n?.size||xs?.unobserve(e)})}}var ks=new Set,As;function js(){As=()=>{let e={get width(){return window.innerWidth},get height(){return window.innerHeight}};ks.forEach(t=>t(e))},window.addEventListener(`resize`,As)}function Ms(e){return ks.add(e),As||js(),()=>{ks.delete(e),!ks.size&&typeof As==`function`&&(window.removeEventListener(`resize`,As),As=void 0)}}function Ns(e,t){return typeof e==`function`?Ms(e):Os(e,t)}var Ps=e=>!!(e&&e.getVelocity);function Fs(e){return!!(Ps(e)&&e.add)}function Is(e,t){let n=e.getValue(`willChange`);if(Fs(n))return n.add(t);if(!n&&fr.WillChange){let n=new fr.WillChange(`auto`);e.addValue(`willChange`,n),n.add(t)}}var Ls=class{constructor(e){this.isMounted=!1,this.node=e}update(){}};function Rs({top:e,left:t,right:n,bottom:r}){return{x:{min:t,max:n},y:{min:e,max:r}}}function zs({x:e,y:t}){return{top:t.min,right:e.max,bottom:t.max,left:e.min}}function Bs(e,t){if(!t)return e;let n=t({x:e.left,y:e.top}),r=t({x:e.right,y:e.bottom});return{top:n.y,left:n.x,bottom:r.y,right:r.x}}function Vs(e){return e===void 0||e===1}function Hs({scale:e,scaleX:t,scaleY:n}){return!Vs(e)||!Vs(t)||!Vs(n)}function Us(e){return Hs(e)||Ws(e)||e.z||e.rotate||e.rotateX||e.rotateY||e.skewX||e.skewY}function Ws(e){return Gs(e.x)||Gs(e.y)}function Gs(e){return e&&e!==`0%`}function Ks(e,t,n){return n+t*(e-n)}function qs(e,t,n,r,i){return i!==void 0&&(e=Ks(e,i,r)),Ks(e,n,r)+t}function Js(e,t=0,n=1,r,i){e.min=qs(e.min,t,n,r,i),e.max=qs(e.max,t,n,r,i)}function Ys(e,{x:t,y:n}){Js(e.x,t.translate,t.scale,t.originPoint),Js(e.y,n.translate,n.scale,n.originPoint)}var Xs=.999999999999,Zs=1.0000000000001;function Qs(e,t,n,r=!1){let i=n.length;if(!i)return;t.x=t.y=1;let a,o;for(let s=0;s<i;s++){a=n[s],o=a.projectionDelta;let{visualElement:i}=a.options;i&&i.props.style&&i.props.style.display===`contents`||(r&&a.options.layoutScroll&&a.scroll&&a!==a.root&&($s(e.x,-a.scroll.offset.x),$s(e.y,-a.scroll.offset.y)),o&&(t.x*=o.x.scale,t.y*=o.y.scale,Ys(e,o)),r&&Us(a.latestValues)&&nc(e,a.latestValues,a.layout?.layoutBox))}t.x<Zs&&t.x>Xs&&(t.x=1),t.y<Zs&&t.y>Xs&&(t.y=1)}function $s(e,t){e.min+=t,e.max+=t}function ec(e,t,n,r,i=.5){Js(e,t,n,F(e.min,e.max,i),r)}function tc(e,t){return typeof e==`string`?parseFloat(e)/100*(t.max-t.min):e}function nc(e,t,n){let r=n??e;ec(e.x,tc(t.x,r.x),t.scaleX,t.scale,t.originX),ec(e.y,tc(t.y,r.y),t.scaleY,t.scale,t.originY)}function rc(e,t){return Rs(Bs(e.getBoundingClientRect(),t))}function ic(e,t,n){let r=rc(e,n),{scroll:i}=t;return i&&($s(r.x,i.offset.x),$s(r.y,i.offset.y)),r}var ac=new Set([`width`,`height`,`top`,`left`,`right`,`bottom`,...Ya]),oc={test:e=>e===`auto`,parse:e=>e},sc=e=>t=>t.test(e),cc=[ci,A,wi,Ci,Ei,Ti,oc],lc=e=>cc.find(sc(e)),uc=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function dc(e){let t=uc.exec(e);if(!t)return[,];let[,n,r,i]=t;return[`--${n??r}`,i]}function fc(e,t,n=1){`${e}`;let[r,i]=dc(e);if(!r)return;let a=window.getComputedStyle(t).getPropertyValue(r);if(a){let e=a.trim();return pr(e)?parseFloat(e):e}return ai(i)?fc(i,t,n+1):i}function pc(e){return typeof e==`number`?e===0:e===null?!0:e===`none`||e===`0`||hr(e)}var mc=new Set([`brightness`,`contrast`,`saturate`,`opacity`]);function hc(e){let[t,n]=e.slice(0,-1).split(`(`);if(t===`drop-shadow`)return e;let[r]=n.match(fi)||[];if(!r)return e;let i=n.replace(r,``),a=+!!mc.has(t);return r!==n&&(a*=100),t+`(`+a+i+`)`}var gc=/\b([a-z-]*)\(.*?\)/gu,_c={...P,getAnimatableNone:e=>{let t=e.match(gc);return t?t.map(hc).join(` `):e}},vc={...P,getAnimatableNone:e=>{let t=P.parse(e);return P.createTransformer(e)(t.map(e=>typeof e==`number`?0:typeof e==`object`?{...e,alpha:1}:e))}},yc={...ci,transform:Math.round},bc={borderWidth:A,borderTopWidth:A,borderRightWidth:A,borderBottomWidth:A,borderLeftWidth:A,borderRadius:A,borderTopLeftRadius:A,borderTopRightRadius:A,borderBottomRightRadius:A,borderBottomLeftRadius:A,width:A,maxWidth:A,height:A,maxHeight:A,top:A,right:A,bottom:A,left:A,inset:A,insetBlock:A,insetBlockStart:A,insetBlockEnd:A,insetInline:A,insetInlineStart:A,insetInlineEnd:A,padding:A,paddingTop:A,paddingRight:A,paddingBottom:A,paddingLeft:A,paddingBlock:A,paddingBlockStart:A,paddingBlockEnd:A,paddingInline:A,paddingInlineStart:A,paddingInlineEnd:A,margin:A,marginTop:A,marginRight:A,marginBottom:A,marginLeft:A,marginBlock:A,marginBlockStart:A,marginBlockEnd:A,marginInline:A,marginInlineStart:A,marginInlineEnd:A,fontSize:A,backgroundPositionX:A,backgroundPositionY:A,rotate:Ci,pathRotation:Ci,rotateX:Ci,rotateY:Ci,rotateZ:Ci,scale:ui,scaleX:ui,scaleY:ui,scaleZ:ui,skew:Ci,skewX:Ci,skewY:Ci,distance:A,translateX:A,translateY:A,translateZ:A,x:A,y:A,z:A,perspective:A,transformPerspective:A,opacity:li,originX:Di,originY:Di,originZ:A,zIndex:yc,fillOpacity:li,strokeOpacity:li,numOctaves:yc},xc={...bc,color:j,backgroundColor:j,outlineColor:j,fill:j,stroke:j,borderColor:j,borderTopColor:j,borderRightColor:j,borderBottomColor:j,borderLeftColor:j,filter:_c,WebkitFilter:_c,mask:vc,WebkitMask:vc},Sc=e=>xc[e],Cc=new Set([_c,vc]);function wc(e,t){let n=Sc(e);return Cc.has(n)||(n=P),n.getAnimatableNone?n.getAnimatableNone(t):void 0}var Tc=new Set([`auto`,`none`,`0`]);function Ec(e,t,n){let r=0,i;for(;r<e.length&&!i;){let t=e[r];typeof t==`string`&&!Tc.has(t)&&Li(t).values.length&&(i=e[r]),r++}if(i&&n)for(let r of t)e[r]=wc(n,i)}var Dc=class extends lo{constructor(e,t,n,r,i){super(e,t,n,r,i,!0)}readKeyframes(){let{unresolvedKeyframes:e,element:t,name:n}=this;if(!t||!t.current)return;super.readKeyframes();for(let n=0;n<e.length;n++){let r=e[n];if(typeof r==`string`&&(r=r.trim(),ai(r))){let i=fc(r,t.current);i!==void 0&&(e[n]=i),n===e.length-1&&(this.finalKeyframe=r)}}if(this.resolveNoneKeyframes(),!ac.has(n)||e.length!==2)return;let[r,i]=e,a=lc(r),o=lc(i);if(si(r)!==si(i)&&to[n]){this.needsMeasurement=!0;return}if(a!==o)if(Za(a)&&Za(o))for(let t=0;t<e.length;t++){let n=e[t];typeof n==`string`&&(e[t]=parseFloat(n))}else to[n]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){let{unresolvedKeyframes:e,name:t}=this,n=[];for(let t=0;t<e.length;t++)(e[t]===null||pc(e[t]))&&n.push(t);n.length&&Ec(e,n,t)}measureInitialState(){let{element:e,unresolvedKeyframes:t,name:n}=this;if(!e||!e.current)return;n===`height`&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=to[n](e.measureViewportBox(),window.getComputedStyle(e.current)),t[0]=this.measuredOrigin;let r=t[t.length-1];r!==void 0&&e.getValue(n,r).jump(r,!1)}measureEndState(){let{element:e,name:t,unresolvedKeyframes:n}=this;if(!e||!e.current)return;let r=e.getValue(t);r&&r.jump(this.measuredOrigin,!1);let i=n.length-1,a=n[i];n[i]=to[t](e.measureViewportBox(),window.getComputedStyle(e.current)),a!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=a),this.removedTransforms?.length&&this.removedTransforms.forEach(([t,n])=>{e.getValue(t).set(n)}),this.resolveNoneKeyframes()}},Oc=()=>({translate:0,scale:1,origin:0,originPoint:0}),kc=()=>({x:Oc(),y:Oc()}),Ac=()=>({min:0,max:0}),jc=()=>({x:Ac(),y:Ac()}),Mc=30,Nc=e=>!isNaN(parseFloat(e)),Pc={current:void 0},Fc=class{constructor(e,t={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=e=>{let t=ti.now();if(this.updatedAt!==t&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(e),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(let e of this.dependents)e.dirty()},this.hasAnimated=!1,this.setCurrent(e),this.owner=t.owner}setCurrent(e){this.current=e,this.updatedAt=ti.now(),this.canTrackVelocity===null&&e!==void 0&&(this.canTrackVelocity=Nc(this.current))}setPrevFrameValue(e=this.current){this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt}onChange(e){return this.on(`change`,e)}on(e,t){this.events[e]||(this.events[e]=new br);let n=this.events[e].add(t);return e===`change`?()=>{n(),k.read(()=>{this.events.change.getSize()||this.stop()})}:n}clearListeners(){for(let e in this.events)this.events[e].clear()}attach(e,t){this.passiveEffect=e,this.stopPassiveEffect=t}set(e){this.passiveEffect?this.passiveEffect(e,this.updateAndNotify):this.updateAndNotify(e)}setWithVelocity(e,t,n){this.set(t),this.prev=void 0,this.prevFrameValue=e,this.prevUpdatedAt=this.updatedAt-n}jump(e,t=!0){this.updateAndNotify(e),this.prev=e,this.prevUpdatedAt=this.prevFrameValue=void 0,t&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(e){this.dependents||=new Set,this.dependents.add(e)}removeDependent(e){this.dependents&&this.dependents.delete(e)}get(){return Pc.current&&Pc.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){let e=ti.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||e-this.updatedAt>Mc)return 0;let t=Math.min(this.updatedAt-this.prevUpdatedAt,Mc);return Cr(parseFloat(this.current)-parseFloat(this.prevFrameValue),t)}start(e){return this.stop(),new Promise(t=>{this.hasAnimated=!0,this.animation=e(t),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}};function Ic(e,t){return new Fc(e,t)}var Lc=[...cc,j,P],Rc=e=>Lc.find(sc(e)),zc=new WeakMap;function Bc(e){return typeof e==`object`&&!!e&&typeof e.start==`function`}function V(e){return typeof e==`string`||Array.isArray(e)}var Vc=[`animate`,`whileInView`,`whileFocus`,`whileHover`,`whileTap`,`whileDrag`,`exit`],Hc=[`initial`,...Vc];function Uc(e){return Bc(e.animate)||Hc.some(t=>V(e[t]))}function Wc(e){return!!(Uc(e)||e.variants)}function Gc(e,t,n){for(let r in t){let i=t[r],a=n[r];if(Ps(i))e.addValue(r,i);else if(Ps(a))e.addValue(r,Ic(i,{owner:e}));else if(a!==i)if(e.hasValue(r)){let t=e.getValue(r);t.liveStyle===!0?t.jump(i):t.hasAnimated||t.set(i)}else{let t=e.getStaticValue(r);e.addValue(r,Ic(t===void 0?i:t,{owner:e}))}}for(let r in n)t[r]===void 0&&e.removeValue(r);return t}var Kc={current:null},qc={current:!1},Jc=typeof window<`u`;function Yc(){if(qc.current=!0,Jc)if(window.matchMedia){let e=window.matchMedia(`(prefers-reduced-motion)`),t=()=>Kc.current=e.matches;e.addEventListener(`change`,t),t()}else Kc.current=!1}function Xc(e){let t=[{},{}];return e?.values.forEach((e,n)=>{t[0][n]=e.get(),t[1][n]=e.getVelocity()}),t}function Zc(e,t,n,r){if(typeof t==`function`){let[i,a]=Xc(r);t=t(n===void 0?e.custom:n,i,a)}if(typeof t==`string`&&(t=e.variants&&e.variants[t]),typeof t==`function`){let[i,a]=Xc(r);t=t(n===void 0?e.custom:n,i,a)}return t}var Qc=[`AnimationStart`,`AnimationComplete`,`Update`,`BeforeLayoutMeasure`,`LayoutMeasure`,`LayoutAnimationStart`,`LayoutAnimationComplete`],$c={};function el(e){$c=e}function tl(){return $c}var nl=class{scrapeMotionValuesFromProps(e,t,n){return{}}constructor({parent:e,props:t,presenceContext:n,reducedMotionConfig:r,skipAnimations:i,blockInitialAnimation:a,visualState:o},s={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.shouldSkipAnimations=!1,this.values=new Map,this.KeyframeResolver=lo,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.hasBeenMounted=!1,this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify(`Update`,this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{let e=ti.now();this.renderScheduledAt<e&&(this.renderScheduledAt=e,k.render(this.render,!1,!0))};let{latestValues:c,renderState:l}=o;this.latestValues=c,this.baseTarget={...c},this.initialValues=t.initial?{...c}:{},this.renderState=l,this.parent=e,this.props=t,this.presenceContext=n,this.depth=e?e.depth+1:0,this.reducedMotionConfig=r,this.skipAnimationsConfig=i,this.options=s,this.blockInitialAnimation=!!a,this.isControllingVariants=Uc(t),this.isVariantNode=Wc(t),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(e&&e.current);let{willChange:u,...d}=this.scrapeMotionValuesFromProps(t,{},this);for(let e in d){let t=d[e];c[e]!==void 0&&Ps(t)&&t.set(c[e])}}mount(e){if(this.hasBeenMounted)for(let e in this.initialValues)this.values.get(e)?.jump(this.initialValues[e]),this.latestValues[e]=this.initialValues[e];this.current=e,zc.set(e,this),this.projection&&!this.projection.instance&&this.projection.mount(e),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((e,t)=>this.bindToMotionValue(t,e)),this.reducedMotionConfig===`never`?this.shouldReduceMotion=!1:this.reducedMotionConfig===`always`?this.shouldReduceMotion=!0:(qc.current||Yc(),this.shouldReduceMotion=Kc.current),this.shouldSkipAnimations=this.skipAnimationsConfig??!1,this.parent?.addChild(this),this.update(this.props,this.presenceContext),this.hasBeenMounted=!0}unmount(){this.projection&&this.projection.unmount(),Xr(this.notifyUpdate),Xr(this.render),this.valueSubscriptions.forEach(e=>e()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(let e in this.events)this.events[e].clear();for(let e in this.features){let t=this.features[e];t&&(t.unmount(),t.isMounted=!1)}this.current=null}addChild(e){this.children.add(e),this.enteringChildren??=new Set,this.enteringChildren.add(e)}removeChild(e){this.children.delete(e),this.enteringChildren&&this.enteringChildren.delete(e)}bindToMotionValue(e,t){if(this.valueSubscriptions.has(e)&&this.valueSubscriptions.get(e)(),t.accelerate&&Ao.has(e)&&this.current instanceof HTMLElement){let{factory:n,keyframes:r,times:i,ease:a,duration:o}=t.accelerate,s=new xo({element:this.current,name:e,keyframes:r,times:i,ease:a,duration:xr(o)}),c=n(s);this.valueSubscriptions.set(e,()=>{c(),s.cancel()});return}let n=Xa.has(e);n&&this.onBindTransform&&this.onBindTransform();let r=t.on(`change`,t=>{this.latestValues[e]=t,this.props.onUpdate&&k.preRender(this.notifyUpdate),n&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()}),i;typeof window<`u`&&window.MotionCheckAppearSync&&(i=window.MotionCheckAppearSync(this,e,t)),this.valueSubscriptions.set(e,()=>{r(),i&&i()})}sortNodePosition(e){return!this.current||!this.sortInstanceNodePosition||this.type!==e.type?0:this.sortInstanceNodePosition(this.current,e.current)}updateFeatures(){let e=`animation`;for(e in $c){let t=$c[e];if(!t)continue;let{isEnabled:n,Feature:r}=t;if(!this.features[e]&&r&&n(this.props)&&(this.features[e]=new r(this)),this.features[e]){let t=this.features[e];t.isMounted?t.update():(t.mount(),t.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):jc()}getStaticValue(e){return this.latestValues[e]}setStaticValue(e,t){this.latestValues[e]=t}update(e,t){(e.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=e,this.prevPresenceContext=this.presenceContext,this.presenceContext=t;for(let t=0;t<Qc.length;t++){let n=Qc[t];this.propEventSubscriptions[n]&&(this.propEventSubscriptions[n](),delete this.propEventSubscriptions[n]);let r=e[`on`+n];r&&(this.propEventSubscriptions[n]=this.on(n,r))}this.prevMotionValues=Gc(this,this.scrapeMotionValuesFromProps(e,this.prevProps||{},this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(e){return this.props.variants?this.props.variants[e]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(e){let t=this.getClosestVariantNode();if(t)return t.variantChildren&&t.variantChildren.add(e),()=>t.variantChildren.delete(e)}addValue(e,t){let n=this.values.get(e);t!==n&&(n&&this.removeValue(e),this.bindToMotionValue(e,t),this.values.set(e,t),this.latestValues[e]=t.get())}removeValue(e){this.values.delete(e);let t=this.valueSubscriptions.get(e);t&&(t(),this.valueSubscriptions.delete(e)),delete this.latestValues[e],this.removeValueFromRenderState(e,this.renderState)}hasValue(e){return this.values.has(e)}getValue(e,t){if(this.props.values&&this.props.values[e])return this.props.values[e];let n=this.values.get(e);return n===void 0&&t!==void 0&&(n=Ic(t===null?void 0:t,{owner:this}),this.addValue(e,n)),n}readValue(e,t){let n=this.latestValues[e]!==void 0||!this.current?this.latestValues[e]:this.getBaseTargetFromProps(this.props,e)??this.readValueFromInstance(this.current,e,this.options);return n!=null&&(typeof n==`string`&&(pr(n)||hr(n))?n=parseFloat(n):!Rc(n)&&P.test(t)&&(n=wc(e,t)),this.setBaseTarget(e,Ps(n)?n.get():n)),Ps(n)?n.get():n}setBaseTarget(e,t){this.baseTarget[e]=t}getBaseTarget(e){let{initial:t}=this.props,n;if(typeof t==`string`||typeof t==`object`){let r=Zc(this.props,t,this.presenceContext?.custom);r&&(n=r[e])}if(t&&n!==void 0)return n;let r=this.getBaseTargetFromProps(this.props,e);return r!==void 0&&!Ps(r)?r:this.initialValues[e]!==void 0&&n===void 0?void 0:this.baseTarget[e]}on(e,t){return this.events[e]||(this.events[e]=new br),this.events[e].add(t)}notify(e,...t){this.events[e]&&this.events[e].notify(...t)}scheduleRenderMicrotask(){Xo.render(this.render)}},rl=class extends nl{constructor(){super(...arguments),this.KeyframeResolver=Dc}sortInstanceNodePosition(e,t){return e.compareDocumentPosition(t)&2?1:-1}getBaseTargetFromProps(e,t){let n=e.style;return n?n[t]:void 0}removeValueFromRenderState(e,{vars:t,style:n}){delete t[e],delete n[e]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);let{children:e}=this.props;Ps(e)&&(this.childSubscription=e.on(`change`,e=>{this.current&&(this.current.textContent=`${e}`)}))}},H=(e,t)=>t&&typeof e==`number`?t.transform(e):e,il={x:`translateX`,y:`translateY`,z:`translateZ`,transformPerspective:`perspective`},al=Ya.length;function ol(e,t,n){let r=``,i=!0;for(let a=0;a<al;a++){let o=Ya[a],s=e[o];if(s===void 0)continue;let c=!0;if(typeof s==`number`)c=s===+!!o.startsWith(`scale`);else{let e=parseFloat(s);c=o.startsWith(`scale`)?e===1:e===0}if(!c||n){let e=H(s,bc[o]);if(!c){i=!1;let t=il[o]||o;r+=`${t}(${e}) `}n&&(t[o]=e)}}let a=e.pathRotation;return a&&(i=!1,r+=`rotate(${H(a,bc.pathRotation)}) `),r=r.trim(),n?r=n(t,i?``:r):i&&(r=`none`),r}function sl(e,t,n){let{style:r,vars:i,transformOrigin:a}=e,o=!1,s=!1;for(let e in t){let n=t[e];if(Xa.has(e)){o=!0;continue}else if(ri(e)){i[e]=n;continue}else{let t=H(n,bc[e]);e.startsWith(`origin`)?(s=!0,a[e]=t):r[e]=t}}if(t.transform||(o||n?r.transform=ol(t,e.transform,n):r.transform&&=`none`),s){let{originX:e=`50%`,originY:t=`50%`,originZ:n=0}=a;r.transformOrigin=`${e} ${t} ${n}`}}function cl(e,{style:t,vars:n},r,i){let a=e.style,o;for(o in t)a[o]=t[o];for(o in i?.applyProjectionStyles(a,r),n)a.setProperty(o,n[o])}function ll(e,t){return t.max===t.min?0:e/(t.max-t.min)*100}var U={correct:(e,t)=>{if(!t.target)return e;if(typeof e==`string`)if(A.test(e))e=parseFloat(e);else return e;return`${ll(e,t.target.x)}% ${ll(e,t.target.y)}%`}},ul={correct:(e,{treeScale:t,projectionDelta:n})=>{let r=e,i=P.parse(e);if(i.length>5)return r;let a=P.createTransformer(e),o=typeof i[0]==`number`?0:1,s=n.x.scale*t.x,c=n.y.scale*t.y;i[0+o]/=s,i[1+o]/=c;let l=F(s,c,.5);return typeof i[2+o]==`number`&&(i[2+o]/=l),typeof i[3+o]==`number`&&(i[3+o]/=l),a(i)}},dl={borderRadius:{...U,applyTo:[`borderTopLeftRadius`,`borderTopRightRadius`,`borderBottomLeftRadius`,`borderBottomRightRadius`]},borderTopLeftRadius:U,borderTopRightRadius:U,borderBottomLeftRadius:U,borderBottomRightRadius:U,boxShadow:ul};function fl(e,{layout:t,layoutId:n}){return Xa.has(e)||e.startsWith(`origin`)||(t||n!==void 0)&&(!!dl[e]||e===`opacity`)}function pl(e,t,n){let r=e.style,i=t?.style,a={};if(!r)return a;for(let t in r)(Ps(r[t])||i&&Ps(i[t])||fl(t,e)||n?.getValue(t)?.liveStyle!==void 0)&&(a[t]=r[t]);return a}function ml(e){return window.getComputedStyle(e)}var hl=class extends rl{constructor(){super(...arguments),this.type=`html`,this.renderInstance=cl}readValueFromInstance(e,t){if(Xa.has(t))return this.projection?.isProjecting?Ga(t):qa(e,t);{let n=ml(e),r=(ri(t)?n.getPropertyValue(t):n[t])||0;return typeof r==`string`?r.trim():r}}measureInstanceViewportBox(e,{transformPagePoint:t}){return rc(e,t)}build(e,t,n){sl(e,t,n.transformTemplate)}scrapeMotionValuesFromProps(e,t,n){return pl(e,t,n)}},gl={offset:`stroke-dashoffset`,array:`stroke-dasharray`},_l={offset:`strokeDashoffset`,array:`strokeDasharray`};function vl(e,t,n=1,r=0,i=!0){e.pathLength=1;let a=i?gl:_l;e[a.offset]=`${-r}`,e[a.array]=`${t} ${n}`}var yl=[`offsetDistance`,`offsetPath`,`offsetRotate`,`offsetAnchor`];function bl(e,{attrX:t,attrY:n,attrScale:r,pathLength:i,pathSpacing:a=1,pathOffset:o=0,...s},c,l,u){if(sl(e,s,l),c){e.style.viewBox&&(e.attrs.viewBox=e.style.viewBox);return}e.attrs=e.style,e.style={};let{attrs:d,style:f}=e;d.transform&&(f.transform=d.transform,delete d.transform),(f.transform||d.transformOrigin)&&(f.transformOrigin=d.transformOrigin??`50% 50%`,delete d.transformOrigin),f.transform&&(f.transformBox=u?.transformBox??`fill-box`,delete d.transformBox);for(let e of yl)d[e]!==void 0&&(f[e]=d[e],delete d[e]);t!==void 0&&(d.x=t),n!==void 0&&(d.y=n),r!==void 0&&(d.scale=r),i!==void 0&&vl(d,i,a,o,!1)}var xl=new Set([`baseFrequency`,`diffuseConstant`,`kernelMatrix`,`kernelUnitLength`,`keySplines`,`keyTimes`,`limitingConeAngle`,`markerHeight`,`markerWidth`,`numOctaves`,`targetX`,`targetY`,`surfaceScale`,`specularConstant`,`specularExponent`,`stdDeviation`,`tableValues`,`viewBox`,`gradientTransform`,`pathLength`,`startOffset`,`textLength`,`lengthAdjust`]),Sl=e=>typeof e==`string`&&e.toLowerCase()===`svg`;function Cl(e,t,n,r){cl(e,t,void 0,r);for(let n in t.attrs)e.setAttribute(xl.has(n)?n:Jo(n),t.attrs[n])}function wl(e,t,n){let r=pl(e,t,n);for(let n in e)if(Ps(e[n])||Ps(t[n])){let t=Ya.indexOf(n)===-1?n:`attr`+n.charAt(0).toUpperCase()+n.substring(1);r[t]=e[n]}return r}var Tl=class extends rl{constructor(){super(...arguments),this.type=`svg`,this.isSVGTag=!1,this.measureInstanceViewportBox=jc}getBaseTargetFromProps(e,t){return e[t]}readValueFromInstance(e,t){if(Xa.has(t)){let e=Sc(t);return e&&e.default||0}return t=xl.has(t)?t:Jo(t),e.getAttribute(t)}scrapeMotionValuesFromProps(e,t,n){return wl(e,t,n)}build(e,t,n){bl(e,t,this.isSVGTag,n.transformTemplate,n.style)}renderInstance(e,t,n,r){Cl(e,t,n,r)}mount(e){this.isSVGTag=Sl(e.tagName),super.mount(e)}};function El(e,t,n){let r=e.getProps();return Zc(r,t,n===void 0?r.custom:n,e)}var Dl=e=>Array.isArray(e);function Ol(e,t,n){e.hasValue(t)?e.getValue(t).set(n):e.addValue(t,Ic(n))}function kl(e){return Dl(e)?e[e.length-1]||0:e}function Al(e,t){let{transitionEnd:n={},transition:r={},...i}=El(e,t)||{};i={...i,...n};for(let t in i)Ol(e,t,kl(i[t]))}function jl(e){return e.props[Yo]}function Ml({protectedKeys:e,needsAnimating:t},n){let r=e.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,r}function Nl(e,t,{delay:n=0,transitionOverride:r,type:i}={}){let{transition:a,transitionEnd:o,...s}=t,c=e.getDefaultTransition();a=a?Ro(a,c):c;let l=a?.reduceMotion,u=a?.skipAnimations;r&&(a=r);let d=[],f=i&&e.animationState&&e.animationState.getState()[i],p=a?.path;p&&p.animateVisualElement(e,s,a,n,d);for(let t in s){let r=e.getValue(t,e.latestValues[t]??null),i=s[t];if(i===void 0||f&&Ml(f,t))continue;let o={delay:n,...zo(a||{},t)};u&&(o.skipAnimations=!0);let c=r.get();if(c!==void 0&&!r.isAnimating()&&!Array.isArray(i)&&i===c&&!o.velocity){k.update(()=>r.set(i));continue}let p=!1;if(window.MotionHandoffAnimation){let n=jl(e);if(n){let e=window.MotionHandoffAnimation(n,t,k);e!==null&&(o.startTime=e,p=!0)}}Is(e,t);let m=l??e.shouldReduceMotion;r.start(qo(t,r,i,m&&ac.has(t)?{type:!1}:o,e,p));let h=r.animation;h&&d.push(h)}if(o){let t=()=>k.update(()=>{o&&Al(e,o)});d.length?Promise.all(d).then(t):t()}return d}function Pl(e,t,n,r=0,i=1){let a=Array.from(e).sort((e,t)=>e.sortNodePosition(t)).indexOf(t),o=e.size,s=(o-1)*r;return typeof n==`function`?n(a,o):i===1?a*r:s-a*r}function Fl(e,t,n={}){let r=El(e,t,n.type===`exit`?e.presenceContext?.custom:void 0),{transition:i=e.getDefaultTransition()||{}}=r||{};n.transitionOverride&&(i=n.transitionOverride);let a=r?()=>Promise.all(Nl(e,r,n)):()=>Promise.resolve(),o=e.variantChildren&&e.variantChildren.size?(r=0)=>{let{delayChildren:a=0,staggerChildren:o,staggerDirection:s}=i;return Il(e,t,r,a,o,s,n)}:()=>Promise.resolve(),{when:s}=i;if(s){let[e,t]=s===`beforeChildren`?[a,o]:[o,a];return e().then(()=>t())}else return Promise.all([a(),o(n.delay)])}function Il(e,t,n=0,r=0,i=0,a=1,o){let s=[];for(let c of e.variantChildren)c.notify(`AnimationStart`,t),s.push(Fl(c,t,{...o,delay:n+(typeof r==`function`?0:r)+Pl(e.variantChildren,c,r,i,a)}).then(()=>c.notify(`AnimationComplete`,t)));return Promise.all(s)}function Ll(e,t,n={}){e.notify(`AnimationStart`,t);let r;if(Array.isArray(t)){let i=t.map(t=>Fl(e,t,n));r=Promise.all(i)}else if(typeof t==`string`)r=Fl(e,t,n);else{let i=typeof t==`function`?El(e,t,n.custom):t;r=Promise.all(Nl(e,i,n))}return r.then(()=>{e.notify(`AnimationComplete`,t)})}var Rl=Hc.length;function zl(e){if(!e)return;if(!e.isControllingVariants){let t=e.parent&&zl(e.parent)||{};return e.props.initial!==void 0&&(t.initial=e.props.initial),t}let t={};for(let n=0;n<Rl;n++){let r=Hc[n],i=e.props[r];(V(i)||i===!1)&&(t[r]=i)}return t}function Bl(e,t){if(!Array.isArray(t))return!1;let n=t.length;if(n!==e.length)return!1;for(let r=0;r<n;r++)if(t[r]!==e[r])return!1;return!0}var W=[...Vc].reverse(),G=Vc.length;function K(e){return t=>Promise.all(t.map(({animation:t,options:n})=>Ll(e,t,n)))}function q(e){let t=K(e),n=Hl(),r=!0,i=!1,a=t=>(n,r)=>{let i=El(e,r,t===`exit`?e.presenceContext?.custom:void 0);if(i){let{transition:e,transitionEnd:t,...r}=i;n={...n,...r,...t}}return n};function o(n){t=n(e)}function s(o){let{props:s}=e,c=zl(e.parent)||{},l=[],u=new Set,d={},f=1/0;for(let t=0;t<G;t++){let p=W[t],m=n[p],h=s[p]===void 0?c[p]:s[p],g=V(h),_=p===o?m.isActive:null;_===!1&&(f=t);let v=h===c[p]&&h!==s[p]&&g;if(v&&(r||i)&&e.manuallyAnimateOnMount&&(v=!1),m.protectedKeys={...d},!m.isActive&&_===null||!h&&!m.prevProp||Bc(h)||typeof h==`boolean`)continue;if(p===`exit`&&m.isActive&&_!==!0){m.prevResolvedValues&&(d={...d,...m.prevResolvedValues});continue}let y=J(m.prevProp,h),b=y||p===o&&m.isActive&&!v&&g||t>f&&g,x=!1,S=Array.isArray(h)?h:[h],C=S.reduce(a(p),{});_===!1&&(C={});let{prevResolvedValues:w={}}=m,ee={...w,...C},te=t=>{b=!0,u.has(t)&&(x=!0,u.delete(t)),m.needsAnimating[t]=!0;let n=e.getValue(t);n&&(n.liveStyle=!1)};for(let e in ee){let t=C[e],n=w[e];if(d.hasOwnProperty(e))continue;let r=!1;r=Dl(t)&&Dl(n)?!Bl(t,n)||y:t!==n,r?t==null?u.add(e):te(e):t!==void 0&&u.has(e)?te(e):m.protectedKeys[e]=!0}m.prevProp=h,m.prevResolvedValues=C,m.isActive&&(d={...d,...C}),(r||i)&&e.blockInitialAnimation&&(b=!1);let ne=v&&y;b&&(!ne||x)&&l.push(...S.map(t=>{let n={type:p};if(typeof t==`string`&&(r||i)&&!ne&&e.manuallyAnimateOnMount&&e.parent){let{parent:r}=e,i=El(r,t);if(r.enteringChildren&&i){let{delayChildren:t}=i.transition||{};n.delay=Pl(r.enteringChildren,e,t)}}return{animation:t,options:n}}))}if(u.size){let t={};if(typeof s.initial!=`boolean`){let n=El(e,Array.isArray(s.initial)?s.initial[0]:s.initial);n&&n.transition&&(t.transition=n.transition)}u.forEach(n=>{let r=e.getBaseTarget(n),i=e.getValue(n);i&&(i.liveStyle=!0),t[n]=r??null}),l.push({animation:t})}let p=!!l.length;return r&&(s.initial===!1||s.initial===s.animate)&&!e.manuallyAnimateOnMount&&(p=!1),r=!1,i=!1,p?t(l):Promise.resolve()}function c(t,r){if(n[t].isActive===r)return Promise.resolve();e.variantChildren?.forEach(e=>e.animationState?.setActive(t,r)),n[t].isActive=r;let i=s(t);for(let e in n)n[e].protectedKeys={};return i}return{animateChanges:s,setActive:c,setAnimateFunction:o,getState:()=>n,reset:()=>{n=Hl(),i=!0}}}function J(e,t){return typeof t==`string`?t!==e:Array.isArray(t)?!Bl(t,e):!1}function Vl(e=!1){return{isActive:e,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function Hl(){return{animate:Vl(!0),whileInView:Vl(),whileHover:Vl(),whileTap:Vl(),whileDrag:Vl(),whileFocus:Vl(),exit:Vl()}}var Ul=.9999,Wl=1.0001,Gl=-.01,Y=.01;function Kl(e){return e.max-e.min}function ql(e,t,n){return Math.abs(e-t)<=n}function Jl(e,t,n,r=.5){e.origin=r,e.originPoint=F(t.min,t.max,e.origin),e.scale=Kl(n)/Kl(t),e.translate=F(n.min,n.max,e.origin)-e.originPoint,(e.scale>=Ul&&e.scale<=Wl||isNaN(e.scale))&&(e.scale=1),(e.translate>=Gl&&e.translate<=Y||isNaN(e.translate))&&(e.translate=0)}function Yl(e,t,n,r){Jl(e.x,t.x,n.x,r?r.originX:void 0),Jl(e.y,t.y,n.y,r?r.originY:void 0)}function Xl(e,t,n,r=0){e.min=(r?F(n.min,n.max,r):n.min)+t.min,e.max=e.min+Kl(t)}function Zl(e,t,n,r){Xl(e.x,t.x,n.x,r?.x),Xl(e.y,t.y,n.y,r?.y)}function Ql(e,t,n,r=0){let i=r?F(n.min,n.max,r):n.min;e.min=t.min-i,e.max=e.min+Kl(t)}function $l(e,t,n,r){Ql(e.x,t.x,n.x,r?.x),Ql(e.y,t.y,n.y,r?.y)}function eu(e){return[e(`x`),e(`y`)]}function tu(e,t,n,r={passive:!0}){return e.addEventListener(t,n,r),()=>e.removeEventListener(t,n,r)}function nu(e){return Ps(e)?e.get():e}function ru(e,t,n){let r=Ps(e)?e:Ic(e);return r.start(qo(``,r,t,n)),r.animation}var iu={value:null,addProjectionMetrics:null};function au(e,t){let n=ti.now(),r=({timestamp:i})=>{let a=i-n;a>=t&&(Xr(r),e(a-t))};return k.setup(r,!0),()=>Xr(r)}function ou(e){return ys(e)&&e.tagName===`svg`}var su=[`borderTopLeftRadius`,`borderTopRightRadius`,`borderBottomLeftRadius`,`borderBottomRightRadius`],cu=su.length,lu=e=>typeof e==`string`?parseFloat(e):e,uu=e=>typeof e==`number`||A.test(e);function du(e,t,n,r,i,a){i?(e.opacity=F(0,n.opacity??1,pu(r)),e.opacityExit=F(t.opacity??1,0,mu(r))):a&&(e.opacity=F(t.opacity??1,n.opacity??1,r));for(let i=0;i<cu;i++){let a=su[i],o=fu(t,a),s=fu(n,a);o===void 0&&s===void 0||(o||=0,s||=0,o===0||s===0||uu(o)===uu(s)?(e[a]=Math.max(F(lu(o),lu(s),r),0),(wi.test(s)||wi.test(o))&&(e[a]+=`%`)):e[a]=s)}(t.rotate||n.rotate)&&(e.rotate=F(t.rotate||0,n.rotate||0,r))}function fu(e,t){return e[t]===void 0?e.borderRadius:e[t]}var pu=hu(0,.5,Ir),mu=hu(.5,.95,_r);function hu(e,t,n){return r=>r<e?0:r>t?1:n(yr(e,t,r))}function gu(e,t){e.min=t.min,e.max=t.max}function _u(e,t){gu(e.x,t.x),gu(e.y,t.y)}function vu(e,t){e.translate=t.translate,e.scale=t.scale,e.originPoint=t.originPoint,e.origin=t.origin}function yu(e,t,n,r,i){return e-=t,e=Ks(e,1/n,r),i!==void 0&&(e=Ks(e,1/i,r)),e}function bu(e,t=0,n=1,r=.5,i,a=e,o=e){if(wi.test(t)&&(t=parseFloat(t),t=F(o.min,o.max,t/100)-o.min),typeof t!=`number`)return;let s=F(a.min,a.max,r);e===a&&(s-=t),e.min=yu(e.min,t,n,s,i),e.max=yu(e.max,t,n,s,i)}function xu(e,t,[n,r,i],a,o){bu(e,t[n],t[r],t[i],t.scale,a,o)}var Su=[`x`,`scaleX`,`originX`],Cu=[`y`,`scaleY`,`originY`];function wu(e,t,n,r){xu(e.x,t,Su,n?n.x:void 0,r?r.x:void 0),xu(e.y,t,Cu,n?n.y:void 0,r?r.y:void 0)}function Tu(e){return e.translate===0&&e.scale===1}function Eu(e){return Tu(e.x)&&Tu(e.y)}function Du(e,t){return e.min===t.min&&e.max===t.max}function Ou(e,t){return Du(e.x,t.x)&&Du(e.y,t.y)}function ku(e,t){return Math.round(e.min)===Math.round(t.min)&&Math.round(e.max)===Math.round(t.max)}function Au(e,t){return ku(e.x,t.x)&&ku(e.y,t.y)}function ju(e){return Kl(e.x)/Kl(e.y)}function Mu(e,t){return e.translate===t.translate&&e.scale===t.scale&&e.originPoint===t.originPoint}var Nu=class{constructor(){this.members=[]}add(e){lr(this.members,e);for(let t=this.members.length-1;t>=0;t--){let n=this.members[t];if(n===e||n===this.lead||n===this.prevLead)continue;let r=n.instance;(!r||r.isConnected===!1)&&!n.snapshot&&(ur(this.members,n),n.unmount())}e.scheduleRender()}remove(e){if(ur(this.members,e),e===this.prevLead&&(this.prevLead=void 0),e===this.lead){let e=this.members[this.members.length-1];e&&this.promote(e)}}relegate(e){for(let t=this.members.indexOf(e)-1;t>=0;t--){let e=this.members[t];if(e.isPresent!==!1&&e.instance?.isConnected!==!1)return this.promote(e),!0}return!1}promote(e,t){let n=this.lead;if(e!==n&&(this.prevLead=n,this.lead=e,e.show(),n)){n.updateSnapshot(),e.scheduleRender();let{layoutDependency:r}=n.options,{layoutDependency:i}=e.options;(r===void 0||r!==i)&&(e.resumeFrom=n,t&&(n.preserveOpacity=!0),n.snapshot&&(e.snapshot=n.snapshot,e.snapshot.latestValues=n.animationValues||n.latestValues),e.root?.isUpdating&&(e.isLayoutDirty=!0)),e.options.crossfade===!1&&n.hide()}}exitAnimationComplete(){this.members.forEach(e=>{e.options.onExitComplete?.(),e.resumingFrom?.options.onExitComplete?.()})}scheduleRender(){this.members.forEach(e=>e.instance&&e.scheduleRender(!1))}removeLeadSnapshot(){this.lead?.snapshot&&(this.lead.snapshot=void 0)}};function Pu(e,t,n){let r=``,i=e.x.translate/t.x,a=e.y.translate/t.y,o=n?.z||0;if((i||a||o)&&(r=`translate3d(${i}px, ${a}px, ${o}px) `),(t.x!==1||t.y!==1)&&(r+=`scale(${1/t.x}, ${1/t.y}) `),n){let{transformPerspective:e,rotate:t,pathRotation:i,rotateX:a,rotateY:o,skewX:s,skewY:c}=n;e&&(r=`perspective(${e}px) ${r}`),t&&(r+=`rotate(${t}deg) `),i&&(r+=`rotate(${i}deg) `),a&&(r+=`rotateX(${a}deg) `),o&&(r+=`rotateY(${o}deg) `),s&&(r+=`skewX(${s}deg) `),c&&(r+=`skewY(${c}deg) `)}let s=e.x.scale*t.x,c=e.y.scale*t.y;return(s!==1||c!==1)&&(r+=`scale(${s}, ${c})`),r||`none`}var Fu=(e,t)=>e.depth-t.depth,Iu=class{constructor(){this.children=[],this.isDirty=!1}add(e){lr(this.children,e),this.isDirty=!0}remove(e){ur(this.children,e),this.isDirty=!0}forEach(e){this.isDirty&&this.children.sort(Fu),this.isDirty=!1,this.children.forEach(e)}},Lu={hasAnimatedSinceResize:!0,hasEverUpdated:!1},Ru={nodes:0,calculatedTargetDeltas:0,calculatedProjections:0},zu=[``,`X`,`Y`,`Z`],Bu=1e3,Vu=0;function Hu(e,t,n,r){let{latestValues:i}=t;i[e]&&(n[e]=i[e],t.setStaticValue(e,0),r&&(r[e]=0))}function Uu(e){if(e.hasCheckedOptimisedAppear=!0,e.root===e)return;let{visualElement:t}=e.options;if(!t)return;let n=jl(t);if(window.MotionHasOptimisedAnimation(n,`transform`)){let{layout:t,layoutId:r}=e.options;window.MotionCancelOptimisedAnimation(n,`transform`,k,!(t||r))}let{parent:r}=e;r&&!r.hasCheckedOptimisedAppear&&Uu(r)}function Wu({attachResizeListener:e,defaultParent:t,measureScroll:n,checkIsScrollRoot:r,resetTransform:i}){return class{constructor(e={},n=t?.()){this.id=Vu++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.layoutVersion=0,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,iu.value&&(Ru.nodes=Ru.calculatedTargetDeltas=Ru.calculatedProjections=0),this.nodes.forEach(Ku),this.nodes.forEach(td),this.nodes.forEach(nd),this.nodes.forEach(qu),iu.addProjectionMetrics&&iu.addProjectionMetrics(Ru)},this.resolvedRelativeTargetAt=0,this.linkedParentVersion=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=e,this.root=n?n.root||n:this,this.path=n?[...n.path,n]:[],this.parent=n,this.depth=n?n.depth+1:0;for(let e=0;e<this.path.length;e++)this.path[e].shouldResetTransform=!0;this.root===this&&(this.nodes=new Iu)}addEventListener(e,t){return this.eventHandlers.has(e)||this.eventHandlers.set(e,new br),this.eventHandlers.get(e).add(t)}notifyListeners(e,...t){let n=this.eventHandlers.get(e);n&&n.notify(...t)}hasListeners(e){return this.eventHandlers.has(e)}mount(t){if(this.instance)return;this.isSVG=ys(t)&&!ou(t),this.instance=t;let{layoutId:n,layout:r,visualElement:i}=this.options;if(i&&!i.current&&i.mount(t),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(r||n)&&(this.isLayoutDirty=!0),e){let n,r=0,i=()=>this.root.updateBlockedByResize=!1;k.read(()=>{r=window.innerWidth}),e(t,()=>{let e=window.innerWidth;e!==r&&(r=e,this.root.updateBlockedByResize=!0,n&&n(),n=au(i,250),Lu.hasAnimatedSinceResize&&(Lu.hasAnimatedSinceResize=!1,this.nodes.forEach(ed)))})}n&&this.root.registerSharedNode(n,this),this.options.animate!==!1&&i&&(n||r)&&this.addEventListener(`didUpdate`,({delta:e,hasLayoutChanged:t,hasRelativeLayoutChanged:n,layout:r})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}let a=this.options.transition||i.getDefaultTransition()||ld,{onLayoutAnimationStart:o,onLayoutAnimationComplete:s}=i.getProps(),c=!this.targetLayout||!Au(this.targetLayout,r),l=!t&&n;if(this.options.layoutRoot||this.resumeFrom||l||t&&(c||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);let t={...zo(a,`layout`),onPlay:o,onComplete:s};(i.shouldReduceMotion||this.options.layoutRoot)&&(t.delay=0,t.type=!1),this.startAnimation(t),this.setAnimationOrigin(e,l,t.path)}else t||ed(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=r})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);let e=this.getStack();e&&e.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Xr(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(rd),this.animationId++)}getTransformTemplate(){let{visualElement:e}=this.options;return e&&e.getProps().transformTemplate}willUpdate(e=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&Uu(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let e=0;e<this.path.length;e++){let t=this.path[e];t.shouldResetTransform=!0,(typeof t.latestValues.x==`string`||typeof t.latestValues.y==`string`)&&(t.isLayoutDirty=!0),t.updateScroll(`snapshot`),t.options.layoutRoot&&t.willUpdate(!1)}let{layoutId:t,layout:n}=this.options;if(t===void 0&&!n)return;let r=this.getTransformTemplate();this.prevTransformTemplateValue=r?r(this.latestValues,``):void 0,this.updateSnapshot(),e&&this.notifyListeners(`willUpdate`)}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){let e=this.updateBlockedByResize;this.unblockUpdate(),this.updateBlockedByResize=!1,this.clearAllSnapshots(),e&&this.nodes.forEach(Xu),this.nodes.forEach(Yu);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(Zu);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(Qu),this.nodes.forEach($u),this.nodes.forEach(Gu),this.nodes.forEach(X)):this.nodes.forEach(Zu),this.clearAllSnapshots();let e=ti.now();Zr.delta=dr(0,1e3/60,e-Zr.timestamp),Zr.timestamp=e,Zr.isProcessing=!0,Qr.update.process(Zr),Qr.preRender.process(Zr),Qr.render.process(Zr),Zr.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Xo.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(Ju),this.sharedNodes.forEach(id)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,k.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){k.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Kl(this.snapshot.measuredBox.x)&&!Kl(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let e=0;e<this.path.length;e++)this.path[e].updateScroll();let e=this.layout;this.layout=this.measure(!1),this.layoutVersion++,this.layoutCorrected||=jc(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners(`measure`,this.layout.layoutBox);let{visualElement:t}=this.options;t&&t.notify(`LayoutMeasure`,this.layout.layoutBox,e?e.layoutBox:void 0)}updateScroll(e=`measure`){let t=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===e&&(t=!1),t&&this.instance){let t=r(this.instance);this.scroll={animationId:this.root.animationId,phase:e,isRoot:t,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:t}}}resetTransform(){if(!i)return;let e=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,t=this.projectionDelta&&!Eu(this.projectionDelta),n=this.getTransformTemplate(),r=n?n(this.latestValues,``):void 0,a=r!==this.prevTransformTemplateValue;e&&this.instance&&(t||Us(this.latestValues)||a)&&(i(this.instance,r),this.shouldResetTransform=!1,this.scheduleRender())}measure(e=!0){let t=this.measurePageBox(),n=this.removeElementScroll(t);return e&&(n=this.removeTransform(n)),pd(n),{animationId:this.root.animationId,measuredBox:t,layoutBox:n,latestValues:{},source:this.id}}measurePageBox(){let{visualElement:e}=this.options;if(!e)return jc();let t=e.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(hd))){let{scroll:e}=this.root;e&&($s(t.x,e.offset.x),$s(t.y,e.offset.y))}return t}removeElementScroll(e){let t=jc();if(_u(t,e),this.scroll?.wasRoot)return t;for(let n=0;n<this.path.length;n++){let r=this.path[n],{scroll:i,options:a}=r;r!==this.root&&i&&a.layoutScroll&&(i.wasRoot&&_u(t,e),$s(t.x,i.offset.x),$s(t.y,i.offset.y))}return t}applyTransform(e,t=!1,n){let r=n||jc();_u(r,e);for(let e=0;e<this.path.length;e++){let n=this.path[e];!t&&n.options.layoutScroll&&n.scroll&&n!==n.root&&($s(r.x,-n.scroll.offset.x),$s(r.y,-n.scroll.offset.y)),Us(n.latestValues)&&nc(r,n.latestValues,n.layout?.layoutBox)}return Us(this.latestValues)&&nc(r,this.latestValues,this.layout?.layoutBox),r}removeTransform(e){let t=jc();_u(t,e);for(let e=0;e<this.path.length;e++){let n=this.path[e];if(!Us(n.latestValues))continue;let r;n.instance&&(Hs(n.latestValues)&&n.updateSnapshot(),r=jc(),_u(r,n.measurePageBox())),wu(t,n.latestValues,n.snapshot?.layoutBox,r)}return Us(this.latestValues)&&wu(t,this.latestValues),t}setTargetDelta(e){this.targetDelta=e,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(e){this.options={...this.options,...e,crossfade:e.crossfade===void 0?!0:e.crossfade}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Zr.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(e=!1){let t=this.getLead();this.isProjectionDirty||=t.isProjectionDirty,this.isTransformDirty||=t.isTransformDirty,this.isSharedProjectionDirty||=t.isSharedProjectionDirty;let n=!!this.resumingFrom||this!==t;if(!(e||n&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;let{layout:r,layoutId:i}=this.options;if(!this.layout||!(r||i))return;this.resolvedRelativeTargetAt=Zr.timestamp;let a=this.getClosestProjectingParent();a&&this.linkedParentVersion!==a.layoutVersion&&!a.options.layoutRoot&&this.removeRelativeTarget(),!this.targetDelta&&!this.relativeTarget&&(this.options.layoutAnchor!==!1&&a&&a.layout?this.createRelativeTarget(a,this.layout.layoutBox,a.layout.layoutBox):this.removeRelativeTarget()),!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=jc(),this.targetWithTransforms=jc()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),Zl(this.target,this.relativeTarget,this.relativeParent.target,this.options.layoutAnchor||void 0)):this.targetDelta?(this.resumingFrom?this.applyTransform(this.layout.layoutBox,!1,this.target):_u(this.target,this.layout.layoutBox),Ys(this.target,this.targetDelta)):_u(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget&&(this.attemptToResolveRelativeTarget=!1,this.options.layoutAnchor!==!1&&a&&!!a.resumingFrom==!!this.resumingFrom&&!a.options.layoutScroll&&a.target&&this.animationProgress!==1?this.createRelativeTarget(a,this.target,a.target):this.relativeParent=this.relativeTarget=void 0),iu.value&&Ru.calculatedTargetDeltas++)}getClosestProjectingParent(){if(!(!this.parent||Hs(this.parent.latestValues)||Ws(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}createRelativeTarget(e,t,n){this.relativeParent=e,this.linkedParentVersion=e.layoutVersion,this.forceRelativeParentToResolveTarget(),this.relativeTarget=jc(),this.relativeTargetOrigin=jc(),$l(this.relativeTargetOrigin,t,n,this.options.layoutAnchor||void 0),_u(this.relativeTarget,this.relativeTargetOrigin)}removeRelativeTarget(){this.relativeParent=this.relativeTarget=void 0}calcProjection(){let e=this.getLead(),t=!!this.resumingFrom||this!==e,n=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(n=!1),t&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(n=!1),this.resolvedRelativeTargetAt===Zr.timestamp&&(n=!1),n)return;let{layout:r,layoutId:i}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(r||i))return;_u(this.layoutCorrected,this.layout.layoutBox);let a=this.treeScale.x,o=this.treeScale.y;Qs(this.layoutCorrected,this.treeScale,this.path,t),e.layout&&!e.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(e.target=e.layout.layoutBox,e.targetWithTransforms=jc());let{target:s}=e;if(!s){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(vu(this.prevProjectionDelta.x,this.projectionDelta.x),vu(this.prevProjectionDelta.y,this.projectionDelta.y)),Yl(this.projectionDelta,this.layoutCorrected,s,this.latestValues),(this.treeScale.x!==a||this.treeScale.y!==o||!Mu(this.projectionDelta.x,this.prevProjectionDelta.x)||!Mu(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners(`projectionUpdate`,s)),iu.value&&Ru.calculatedProjections++}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(e=!0){if(this.options.visualElement?.scheduleRender(),e){let e=this.getStack();e&&e.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=kc(),this.projectionDelta=kc(),this.projectionDeltaWithTransform=kc()}setAnimationOrigin(e,t=!1,n){let r=this.snapshot,i=r?r.latestValues:{},a={...this.latestValues},o=kc();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!t;let s=jc(),c=(r?r.source:void 0)!==(this.layout?this.layout.source:void 0),l=this.getStack(),u=!l||l.members.length<=1,d=!!(c&&!u&&this.options.crossfade===!0&&!this.path.some(cd));this.animationProgress=0;let f,p=n?.interpolateProjection(e);this.mixTargetDelta=t=>{let n=t/1e3,r=p?.(n);r?(o.x.translate=r.x,o.x.scale=F(e.x.scale,1,n),o.x.origin=e.x.origin,o.x.originPoint=e.x.originPoint,o.y.translate=r.y,o.y.scale=F(e.y.scale,1,n),o.y.origin=e.y.origin,o.y.originPoint=e.y.originPoint):(ad(o.x,e.x,n),ad(o.y,e.y,n)),this.setTargetDelta(o),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&($l(s,this.layout.layoutBox,this.relativeParent.layout.layoutBox,this.options.layoutAnchor||void 0),sd(this.relativeTarget,this.relativeTargetOrigin,s,n),f&&Ou(this.relativeTarget,f)&&(this.isProjectionDirty=!1),f||=jc(),_u(f,this.relativeTarget)),c&&(this.animationValues=a,du(a,i,this.latestValues,n,d,u)),r&&r.rotate!==void 0&&(this.animationValues||=a,this.animationValues.pathRotation=r.rotate),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=n},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(e){this.notifyListeners(`animationStart`),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&=(Xr(this.pendingAnimation),void 0),this.pendingAnimation=k.update(()=>{Lu.hasAnimatedSinceResize=!0,this.motionValue||=Ic(0),this.motionValue.jump(0,!1),this.currentAnimation=ru(this.motionValue,[0,1e3],{...e,velocity:0,isSync:!0,onUpdate:t=>{this.mixTargetDelta(t),e.onUpdate&&e.onUpdate(t)},onComplete:()=>{e.onComplete&&e.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);let e=this.getStack();e&&e.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners(`animationComplete`)}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(Bu),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){let e=this.getLead(),{targetWithTransforms:t,target:n,layout:r,latestValues:i}=e;if(!(!t||!n||!r)){if(this!==e&&this.layout&&r&&md(this.options.animationType,this.layout.layoutBox,r.layoutBox)){n=this.target||jc();let t=Kl(this.layout.layoutBox.x);n.x.min=e.target.x.min,n.x.max=n.x.min+t;let r=Kl(this.layout.layoutBox.y);n.y.min=e.target.y.min,n.y.max=n.y.min+r}_u(t,n),nc(t,i),Yl(this.projectionDeltaWithTransform,this.layoutCorrected,t,i)}}registerSharedNode(e,t){this.sharedNodes.has(e)||this.sharedNodes.set(e,new Nu),this.sharedNodes.get(e).add(t);let n=t.options.initialPromotionConfig;t.promote({transition:n?n.transition:void 0,preserveFollowOpacity:n&&n.shouldPreserveFollowOpacity?n.shouldPreserveFollowOpacity(t):void 0})}isLead(){let e=this.getStack();return e?e.lead===this:!0}getLead(){let{layoutId:e}=this.options;return e&&this.getStack()?.lead||this}getPrevLead(){let{layoutId:e}=this.options;return e?this.getStack()?.prevLead:void 0}getStack(){let{layoutId:e}=this.options;if(e)return this.root.sharedNodes.get(e)}promote({needsReset:e,transition:t,preserveFollowOpacity:n}={}){let r=this.getStack();r&&r.promote(this,n),e&&(this.projectionDelta=void 0,this.needsReset=!0),t&&this.setOptions({transition:t})}relegate(){let e=this.getStack();return e?e.relegate(this):!1}resetSkewAndRotation(){let{visualElement:e}=this.options;if(!e)return;let t=!1,{latestValues:n}=e;if((n.z||n.rotate||n.rotateX||n.rotateY||n.rotateZ||n.skewX||n.skewY)&&(t=!0),!t)return;let r={};n.z&&Hu(`z`,e,r,this.animationValues);for(let t=0;t<zu.length;t++)Hu(`rotate${zu[t]}`,e,r,this.animationValues),Hu(`skew${zu[t]}`,e,r,this.animationValues);e.render();for(let t in r)e.setStaticValue(t,r[t]),this.animationValues&&(this.animationValues[t]=r[t]);e.scheduleRender()}applyProjectionStyles(e,t){if(!this.instance||this.isSVG)return;if(!this.isVisible){e.visibility=`hidden`;return}let n=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,e.visibility=``,e.opacity=``,e.pointerEvents=nu(t?.pointerEvents)||``,e.transform=n?n(this.latestValues,``):`none`;return}let r=this.getLead();if(!this.projectionDelta||!this.layout||!r.target){this.options.layoutId&&(e.opacity=this.latestValues.opacity===void 0?1:this.latestValues.opacity,e.pointerEvents=nu(t?.pointerEvents)||``),this.hasProjected&&!Us(this.latestValues)&&(e.transform=n?n({},``):`none`,this.hasProjected=!1);return}e.visibility=``;let i=r.animationValues||r.latestValues;this.applyTransformsToTarget();let a=Pu(this.projectionDeltaWithTransform,this.treeScale,i);n&&(a=n(i,a)),e.transform=a;let{x:o,y:s}=this.projectionDelta;e.transformOrigin=`${o.origin*100}% ${s.origin*100}% 0`,r.animationValues?e.opacity=r===this?i.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:i.opacityExit:e.opacity=r===this?i.opacity===void 0?``:i.opacity:i.opacityExit===void 0?0:i.opacityExit;for(let t in dl){if(i[t]===void 0)continue;let{correct:n,applyTo:o,isCSSVariable:s}=dl[t],c=a===`none`?i[t]:n(i[t],r);if(o){let t=o.length;for(let n=0;n<t;n++)e[o[n]]=c}else s?this.options.visualElement.renderState.vars[t]=c:e[t]=c}this.options.layoutId&&(e.pointerEvents=r===this?nu(t?.pointerEvents)||``:`none`)}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(e=>e.currentAnimation?.stop()),this.root.nodes.forEach(Yu),this.root.sharedNodes.clear()}}}function Gu(e){e.updateLayout()}function X(e){let t=e.resumeFrom?.snapshot||e.snapshot;if(e.isLead()&&e.layout&&t&&e.hasListeners(`didUpdate`)){let{layoutBox:n,measuredBox:r}=e.layout,{animationType:i}=e.options,a=t.source!==e.layout.source;if(i===`size`)eu(e=>{let r=a?t.measuredBox[e]:t.layoutBox[e],i=Kl(r);r.min=n[e].min,r.max=r.min+i});else if(i===`x`||i===`y`){let e=i===`x`?`y`:`x`;gu(a?t.measuredBox[e]:t.layoutBox[e],n[e])}else md(i,t.layoutBox,n)&&eu(r=>{let i=a?t.measuredBox[r]:t.layoutBox[r],o=Kl(n[r]);i.max=i.min+o,e.relativeTarget&&!e.currentAnimation&&(e.isProjectionDirty=!0,e.relativeTarget[r].max=e.relativeTarget[r].min+o)});let o=kc();Yl(o,n,t.layoutBox);let s=kc();a?Yl(s,e.applyTransform(r,!0),t.measuredBox):Yl(s,n,t.layoutBox);let c=!Eu(o),l=!1;if(!e.resumeFrom){let r=e.getClosestProjectingParent();if(r&&!r.resumeFrom){let{snapshot:i,layout:a}=r;if(i&&a){let o=e.options.layoutAnchor||void 0,s=jc();$l(s,t.layoutBox,i.layoutBox,o);let c=jc();$l(c,n,a.layoutBox,o),Au(s,c)||(l=!0),r.options.layoutRoot&&(e.relativeTarget=c,e.relativeTargetOrigin=s,e.relativeParent=r)}}}e.notifyListeners(`didUpdate`,{layout:n,snapshot:t,delta:s,layoutDelta:o,hasLayoutChanged:c,hasRelativeLayoutChanged:l})}else if(e.isLead()){let{onExitComplete:t}=e.options;t&&t()}e.options.transition=void 0}function Ku(e){iu.value&&Ru.nodes++,e.parent&&(e.isProjecting()||(e.isProjectionDirty=e.parent.isProjectionDirty),e.isSharedProjectionDirty||=!!(e.isProjectionDirty||e.parent.isProjectionDirty||e.parent.isSharedProjectionDirty),e.isTransformDirty||=e.parent.isTransformDirty)}function qu(e){e.isProjectionDirty=e.isSharedProjectionDirty=e.isTransformDirty=!1}function Ju(e){e.clearSnapshot()}function Yu(e){e.clearMeasurements()}function Xu(e){e.isLayoutDirty=!0,e.updateLayout()}function Zu(e){e.isLayoutDirty=!1}function Qu(e){e.isAnimationBlocked&&e.layout&&!e.isLayoutDirty&&(e.snapshot=e.layout,e.isLayoutDirty=!0)}function $u(e){let{visualElement:t}=e.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify(`BeforeLayoutMeasure`),e.resetTransform()}function ed(e){e.finishAnimation(),e.targetDelta=e.relativeTarget=e.target=void 0,e.isProjectionDirty=!0}function td(e){e.resolveTargetDelta()}function nd(e){e.calcProjection()}function rd(e){e.resetSkewAndRotation()}function id(e){e.removeLeadSnapshot()}function ad(e,t,n){e.translate=F(t.translate,0,n),e.scale=F(t.scale,1,n),e.origin=t.origin,e.originPoint=t.originPoint}function od(e,t,n,r){e.min=F(t.min,n.min,r),e.max=F(t.max,n.max,r)}function sd(e,t,n,r){od(e.x,t.x,n.x,r),od(e.y,t.y,n.y,r)}function cd(e){return e.animationValues&&e.animationValues.opacityExit!==void 0}var ld={duration:.45,ease:[.4,0,.1,1]},ud=e=>typeof navigator<`u`&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(e),dd=ud(`applewebkit/`)&&!ud(`chrome/`)?Math.round:_r;function fd(e){e.min=dd(e.min),e.max=dd(e.max)}function pd(e){fd(e.x),fd(e.y)}function md(e,t,n){return e===`position`||e===`preserve-aspect`&&!ql(ju(t),ju(n),.2)}function hd(e){return e!==e.root&&e.scroll?.wasRoot}var gd=Wu({attachResizeListener:(e,t)=>tu(e,`resize`,t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body?.scrollLeft||0,y:document.documentElement.scrollTop||document.body?.scrollTop||0}),checkIsScrollRoot:()=>!0}),_d={current:void 0},vd=Wu({measureScroll:e=>({x:e.scrollLeft,y:e.scrollTop}),defaultParent:()=>{if(!_d.current){let e=new gd({});e.mount(window),e.setOptions({layoutScroll:!0}),_d.current=e}return _d.current},resetTransform:(e,t)=>{e.style.transform=t===void 0?`none`:t},checkIsScrollRoot:e=>window.getComputedStyle(e).position===`fixed`}),yd=(0,w.createContext)({transformPagePoint:e=>e,isStatic:!1,reducedMotion:`never`});function bd(e,t){if(typeof e==`function`)return e(t);e!=null&&(e.current=t)}function Z(...e){return t=>{let n=!1,r=e.map(e=>{let r=bd(e,t);return!n&&typeof r==`function`&&(n=!0),r});if(n)return()=>{for(let t=0;t<r.length;t++){let n=r[t];typeof n==`function`?n():bd(e[t],null)}}}}function xd(...e){return w.useCallback(Z(...e),e)}var Q=ir(),Sd=class extends w.Component{getSnapshotBeforeUpdate(e){let t=this.props.childRef.current;if(as(t)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){let e=t.offsetParent,n=as(e)&&e.offsetWidth||0,r=as(e)&&e.offsetHeight||0,i=getComputedStyle(t),a=this.props.sizeRef.current;a.height=parseFloat(i.height),a.width=parseFloat(i.width),a.top=t.offsetTop,a.left=t.offsetLeft,a.right=n-a.width-a.left,a.bottom=r-a.height-a.top,a.direction=i.direction}return null}componentDidUpdate(){}render(){return this.props.children}};function Cd({children:e,isPresent:t,anchorX:n,anchorY:r,root:i,pop:a}){let o=(0,w.useId)(),s=(0,w.useRef)(null),c=(0,w.useRef)({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:`ltr`}),{nonce:l}=(0,w.useContext)(yd),u=xd(s,e.props?.ref??e?.ref);return(0,w.useInsertionEffect)(()=>{let{width:e,height:u,top:d,left:f,right:p,bottom:m,direction:h}=c.current;if(t||a===!1||!s.current||!e||!u)return;let g=h===`rtl`,_=n===`left`?g?`right: ${p}`:`left: ${f}`:g?`left: ${f}`:`right: ${p}`,v=r===`bottom`?`bottom: ${m}`:`top: ${d}`;s.current.dataset.motionPopId=o;let y=document.createElement(`style`);l&&(y.nonce=l);let b=i??document.head;return b.appendChild(y),y.sheet&&y.sheet.insertRule(`
          [data-motion-pop-id="${o}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${u}px !important;
            ${_}px !important;
            ${v}px !important;
          }
        `),()=>{s.current?.removeAttribute(`data-motion-pop-id`),b.contains(y)&&b.removeChild(y)}},[t]),(0,Q.jsx)(Sd,{isPresent:t,childRef:s,sizeRef:c,pop:a,children:a===!1?e:w.cloneElement(e,{ref:u})})}var wd=({children:e,initial:t,isPresent:n,onExitComplete:r,custom:i,presenceAffectsLayout:a,mode:o,anchorX:s,anchorY:c,root:l})=>{let u=or(Td),d=(0,w.useId)(),f=(0,w.useRef)(n),p=(0,w.useRef)(r);sr(()=>{f.current=n,p.current=r});let m=!0,h=(0,w.useMemo)(()=>(m=!1,{id:d,initial:t,isPresent:n,custom:i,onExitComplete:e=>{u.set(e,!0);for(let e of u.values())if(!e)return;r&&r()},register:e=>(u.set(e,!1),()=>{u.delete(e),!f.current&&!u.size&&p.current?.()})}),[n,u,r]);return a&&m&&(h={...h}),(0,w.useMemo)(()=>{u.forEach((e,t)=>u.set(t,!1))},[n]),w.useEffect(()=>{!n&&!u.size&&r&&r()},[n]),e=(0,Q.jsx)(Cd,{pop:o===`popLayout`,isPresent:n,anchorX:s,anchorY:c,root:l,children:e}),(0,Q.jsx)(cr.Provider,{value:h,children:e})};function Td(){return new Map}function Ed(e=!0){let t=(0,w.useContext)(cr);if(t===null)return[!0,null];let{isPresent:n,onExitComplete:r,register:i}=t,a=(0,w.useId)();(0,w.useEffect)(()=>{if(e)return i(a)},[e]);let o=(0,w.useCallback)(()=>e&&r&&r(a),[a,r,e]);return!n&&r?[!1,o]:[!0]}var Dd=e=>e.key||``;function Od(e){let t=[];return w.Children.forEach(e,e=>{(0,w.isValidElement)(e)&&t.push(e)}),t}var kd=({children:e,custom:t,initial:n=!0,onExitComplete:r,presenceAffectsLayout:i=!0,mode:a=`sync`,propagate:o=!1,anchorX:s=`left`,anchorY:c=`top`,root:l})=>{let[u,d]=Ed(o),f=(0,w.useMemo)(()=>Od(e),[e]),p=o&&!u?[]:f.map(Dd),m=(0,w.useRef)(!0),h=(0,w.useRef)(f),g=or(()=>new Map),_=(0,w.useRef)(new Set),[v,y]=(0,w.useState)(f),[b,x]=(0,w.useState)(f);sr(()=>{m.current=!1,h.current=f;for(let e=0;e<b.length;e++){let t=Dd(b[e]);p.includes(t)?(g.delete(t),_.current.delete(t)):g.get(t)!==!0&&g.set(t,!1)}},[b,p.length,p.join(`-`)]);let S=[];if(f!==v){let e=[...f];for(let t=0;t<b.length;t++){let n=b[t],r=Dd(n);p.includes(r)||(e.splice(t,0,n),S.push(n))}return a===`wait`&&S.length&&(e=S),x(Od(e)),y(f),null}let{forceRender:C}=(0,w.useContext)(ar);return(0,Q.jsx)(Q.Fragment,{children:b.map(e=>{let v=Dd(e),y=o&&!u?!1:f===b||p.includes(v);return(0,Q.jsx)(wd,{isPresent:y,initial:!m.current||n?void 0:!1,custom:t,presenceAffectsLayout:i,mode:a,root:l,onExitComplete:y?void 0:()=>{if(_.current.has(v))return;if(g.has(v))_.current.add(v),g.set(v,!0);else return;let e=!0;g.forEach(t=>{t||(e=!1)}),e&&(C?.(),x(h.current),o&&d?.(),r&&r())},anchorX:s,anchorY:c,children:e},v)})})},Ad=[`animate`,`circle`,`defs`,`desc`,`ellipse`,`g`,`image`,`line`,`filter`,`marker`,`mask`,`metadata`,`path`,`pattern`,`polygon`,`polyline`,`rect`,`stop`,`switch`,`symbol`,`svg`,`text`,`tspan`,`use`,`view`];function jd(e){return typeof e!=`string`||e.includes(`-`)?!1:!!(Ad.indexOf(e)>-1||/[A-Z]/u.test(e))}var Md=(e,t)=>t.isSVG??jd(e)?new Tl(t):new hl(t,{allowProjection:e!==w.Fragment}),$=(0,w.createContext)({strict:!1}),Nd=(0,w.createContext)({});function Pd(e,t){if(Uc(e)){let{initial:t,animate:n}=e;return{initial:t===!1||V(t)?t:void 0,animate:V(n)?n:void 0}}return e.inherit===!1?{}:t}function Fd(e){let{initial:t,animate:n}=Pd(e,(0,w.useContext)(Nd));return(0,w.useMemo)(()=>({initial:t,animate:n}),[Id(t),Id(n)])}function Id(e){return Array.isArray(e)?e.join(` `):e}var Ld=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function Rd(e,t,n){for(let r in t)!Ps(t[r])&&!fl(r,n)&&(e[r]=t[r])}function zd({transformTemplate:e},t){return(0,w.useMemo)(()=>{let n=Ld();return sl(n,t,e),Object.assign({},n.vars,n.style)},[t])}function Bd(e,t){let n=e.style||{},r={};return Rd(r,n,e),Object.assign(r,zd(e,t)),r}function Vd(e,t){let n={},r=Bd(e,t);return e.drag&&e.dragListener!==!1&&(n.draggable=!1,r.userSelect=r.WebkitUserSelect=r.WebkitTouchCallout=`none`,r.touchAction=e.drag===!0?`none`:`pan-${e.drag===`x`?`y`:`x`}`),e.tabIndex===void 0&&(e.onTap||e.onTapStart||e.whileTap)&&(n.tabIndex=0),n.style=r,n}var Hd=()=>({...Ld(),attrs:{}});function Ud(e,t,n,r){let i=(0,w.useMemo)(()=>{let n=Hd();return bl(n,t,Sl(r),e.transformTemplate,e.style),{...n.attrs,style:{...n.style}}},[t]);if(e.style){let t={};Rd(t,e.style,e),i.style={...t,...i.style}}return i}var Wd=new Set(`animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.propagate.ignoreStrict.viewport`.split(`.`));function Gd(e){return e.startsWith(`while`)||e.startsWith(`drag`)&&e!==`draggable`||e.startsWith(`layout`)||e.startsWith(`onTap`)||e.startsWith(`onPan`)||e.startsWith(`onLayout`)||Wd.has(e)}var Kd=c({default:()=>qd}),qd,Jd=o((()=>{throw qd={},Error(`Could not resolve "@emotion/is-prop-valid" imported by "framer-motion". Is it installed?`)})),Yd=e=>!Gd(e);function Xd(e){typeof e==`function`&&(Yd=t=>t.startsWith(`on`)?!Gd(t):e(t))}try{Xd((Jd(),d(Kd)).default)}catch{}function Zd(e,t,n){let r={};for(let i in e)i===`values`&&typeof e.values==`object`||Ps(e[i])||(Yd(i)||n===!0&&Gd(i)||!t&&!Gd(i)||e.draggable&&i.startsWith(`onDrag`))&&(r[i]=e[i]);return r}function Qd(e,t,n,{latestValues:r},i,a=!1,o){let s=(o??jd(e)?Ud:Vd)(t,r,i,e),c=Zd(t,typeof e==`string`,a),l=e===w.Fragment?{}:{...c,...s,ref:n},{children:u}=t,d=(0,w.useMemo)(()=>Ps(u)?u.get():u,[u]);return(0,w.createElement)(e,{...l,children:d})}function $d({scrapeMotionValuesFromProps:e,createRenderState:t},n,r,i){return{latestValues:ef(n,r,i,e),renderState:t()}}function ef(e,t,n,r){let i={},a=r(e,{});for(let e in a)i[e]=nu(a[e]);let{initial:o,animate:s}=e,c=Uc(e),l=Wc(e);t&&l&&!c&&e.inherit!==!1&&(o===void 0&&(o=t.initial),s===void 0&&(s=t.animate));let u=n?n.initial===!1:!1;u||=o===!1;let d=u?s:o;if(d&&typeof d!=`boolean`&&!Bc(d)){let t=Array.isArray(d)?d:[d];for(let n=0;n<t.length;n++){let r=Zc(e,t[n]);if(r){let{transitionEnd:e,transition:t,...n}=r;for(let e in n){let t=n[e];if(Array.isArray(t)){let e=u?t.length-1:0;t=t[e]}t!==null&&(i[e]=t)}for(let t in e)i[t]=e[t]}}}return i}var tf=e=>(t,n)=>{let r=(0,w.useContext)(Nd),i=(0,w.useContext)(cr),a=()=>$d(e,t,r,i);return n?a():or(a)},nf=tf({scrapeMotionValuesFromProps:pl,createRenderState:Ld}),rf=tf({scrapeMotionValuesFromProps:wl,createRenderState:Hd}),af={animation:[`animate`,`variants`,`whileHover`,`whileTap`,`exit`,`whileInView`,`whileFocus`,`whileDrag`],exit:[`exit`],drag:[`drag`,`dragControls`],focus:[`whileFocus`],hover:[`whileHover`,`onHoverStart`,`onHoverEnd`],tap:[`whileTap`,`onTap`,`onTapStart`,`onTapCancel`],pan:[`onPan`,`onPanStart`,`onPanSessionStart`,`onPanEnd`],inView:[`whileInView`,`onViewportEnter`,`onViewportLeave`],layout:[`layout`,`layoutId`]},of=!1;function sf(){if(of)return;let e={};for(let t in af)e[t]={isEnabled:e=>af[t].some(t=>!!e[t])};el(e),of=!0}function cf(){return sf(),tl()}function lf(e){let t=cf();for(let n in e)t[n]={...t[n],...e[n]};el(t)}var uf=Symbol.for(`motionComponentSymbol`);function df(e,t,n){let r=(0,w.useRef)(n);(0,w.useInsertionEffect)(()=>{r.current=n});let i=(0,w.useRef)(null);return(0,w.useCallback)(n=>{n&&e.onMount?.(n),t&&(n?t.mount(n):t.unmount());let a=r.current;if(typeof a==`function`)if(n){let e=a(n);typeof e==`function`&&(i.current=e)}else i.current?(i.current(),i.current=null):a(n);else a&&(a.current=n)},[t])}var ff=(0,w.createContext)({});function pf(e){return e&&typeof e==`object`&&Object.prototype.hasOwnProperty.call(e,`current`)}function mf(e,t,n,r,i,a){let{visualElement:o}=(0,w.useContext)(Nd),s=(0,w.useContext)($),c=(0,w.useContext)(cr),l=(0,w.useContext)(yd),u=l.reducedMotion,d=l.skipAnimations,f=(0,w.useRef)(null),p=(0,w.useRef)(!1);r||=s.renderer,!f.current&&r&&(f.current=r(e,{visualState:t,parent:o,props:n,presenceContext:c,blockInitialAnimation:c?c.initial===!1:!1,reducedMotionConfig:u,skipAnimations:d,isSVG:a}),p.current&&f.current&&(f.current.manuallyAnimateOnMount=!0));let m=f.current,h=(0,w.useContext)(ff);m&&!m.projection&&i&&(m.type===`html`||m.type===`svg`)&&hf(f.current,n,i,h);let g=(0,w.useRef)(!1);(0,w.useInsertionEffect)(()=>{m&&g.current&&m.update(n,c)});let _=n[Yo],v=(0,w.useRef)(!!_&&typeof window<`u`&&!window.MotionHandoffIsComplete?.(_)&&window.MotionHasOptimisedAnimation?.(_));return sr(()=>{p.current=!0,m&&(g.current=!0,window.MotionIsMounted=!0,m.updateFeatures(),m.scheduleRenderMicrotask(),v.current&&m.animationState&&m.animationState.animateChanges())}),(0,w.useEffect)(()=>{m&&(!v.current&&m.animationState&&m.animationState.animateChanges(),v.current&&=(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(_)}),!1),m.enteringChildren=void 0)}),m}function hf(e,t,n,r){let{layoutId:i,layout:a,drag:o,dragConstraints:s,layoutScroll:c,layoutRoot:l,layoutAnchor:u,layoutCrossfade:d}=t;e.projection=new n(e.latestValues,t[`data-framer-portal-id`]?void 0:gf(e.parent)),e.projection.setOptions({layoutId:i,layout:a,alwaysMeasureLayout:!!o||s&&pf(s),visualElement:e,animationType:typeof a==`string`?a:`both`,initialPromotionConfig:r,crossfade:d,layoutScroll:c,layoutRoot:l,layoutAnchor:u})}function gf(e){if(e)return e.options.allowProjection===!1?gf(e.parent):e.projection}function _f(e,{forwardMotionProps:t=!1,type:n}={},r,i){r&&lf(r);let a=n?n===`svg`:jd(e),o=a?rf:nf;function s(n,s){let c,l={...(0,w.useContext)(yd),...n,layoutId:vf(n)},{isStatic:u}=l,d=Fd(n),f=o(n,u);if(!u&&typeof window<`u`){yf(l,r);let t=bf(l);c=t.MeasureLayout,d.visualElement=mf(e,f,l,i,t.ProjectionNode,a)}return(0,Q.jsxs)(Nd.Provider,{value:d,children:[c&&d.visualElement?(0,Q.jsx)(c,{visualElement:d.visualElement,...l}):null,Qd(e,n,df(f,d.visualElement,s),f,u,t,a)]})}s.displayName=`motion.${typeof e==`string`?e:`create(${e.displayName??e.name??``})`}`;let c=(0,w.forwardRef)(s);return c[uf]=e,c}function vf({layoutId:e}){let t=(0,w.useContext)(ar).id;return t&&e!==void 0?t+`-`+e:e}function yf(e,t){(0,w.useContext)($).strict}function bf(e){let{drag:t,layout:n}=cf();if(!t&&!n)return{};let r={...t,...n};return{MeasureLayout:t?.isEnabled(e)||n?.isEnabled(e)?r.MeasureLayout:void 0,ProjectionNode:r.ProjectionNode}}function xf(e,t){if(typeof Proxy>`u`)return _f;let n=new Map,r=(n,r)=>_f(n,r,e,t);return new Proxy((e,t)=>r(e,t),{get:(i,a)=>a===`create`?r:(n.has(a)||n.set(a,_f(a,void 0,e,t)),n.get(a))})}var Sf=class extends Ls{constructor(e){super(e),e.animationState||=q(e)}updateAnimationControlsSubscription(){let{animate:e}=this.node.getProps();Bc(e)&&(this.unmountControls=e.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){let{animate:e}=this.node.getProps(),{animate:t}=this.node.prevProps||{};e!==t&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}},Cf=0,wf={animation:{Feature:Sf},exit:{Feature:class extends Ls{constructor(){super(...arguments),this.id=Cf++,this.isExitComplete=!1}update(){if(!this.node.presenceContext)return;let{isPresent:e,onExitComplete:t}=this.node.presenceContext,{isPresent:n}=this.node.prevPresenceContext||{};if(!this.node.animationState||e===n)return;if(e&&n===!1){if(this.isExitComplete){let{initial:e,custom:t}=this.node.getProps();if(typeof e==`string`||typeof e==`object`&&e&&!Array.isArray(e)){let n=El(this.node,e,t);if(n){let{transition:e,transitionEnd:t,...r}=n;for(let e in r)this.node.getValue(e)?.jump(r[e])}}this.node.animationState.reset(),this.node.animationState.animateChanges()}else this.node.animationState.setActive(`exit`,!1);this.isExitComplete=!1;return}let r=this.node.animationState.setActive(`exit`,!e);t&&!e&&r.then(()=>{this.isExitComplete=!0,t(this.id)})}mount(){let{register:e,onExitComplete:t}=this.node.presenceContext||{};t&&t(this.id),e&&(this.unmount=e(this.id))}unmount(){}}}};function Tf(e){return{point:{x:e.pageX,y:e.pageY}}}var Ef=e=>t=>ss(t)&&e(t,Tf(t));function Df(e,t,n,r){return tu(e,t,Ef(n),r)}var Of=({current:e})=>e?e.ownerDocument.defaultView:null,kf=(e,t)=>Math.abs(e-t);function Af(e,t){let n=kf(e.x,t.x),r=kf(e.y,t.y);return Math.sqrt(n**2+r**2)}var jf=new Set([`auto`,`scroll`]),Mf=class{constructor(e,t,{transformPagePoint:n,contextWindow:r=window,dragSnapToOrigin:i=!1,distanceThreshold:a=3,element:o}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.lastRawMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.scrollPositions=new Map,this.removeScrollListeners=null,this.onElementScroll=e=>{this.handleScroll(e.target)},this.onWindowScroll=()=>{this.handleScroll(window)},this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;this.lastRawMoveEventInfo&&(this.lastMoveEventInfo=Nf(this.lastRawMoveEventInfo,this.transformPagePoint));let e=Ff(this.lastMoveEventInfo,this.history),t=this.startEvent!==null,n=Af(e.offset,{x:0,y:0})>=this.distanceThreshold;if(!t&&!n)return;let{point:r}=e,{timestamp:i}=Zr;this.history.push({...r,timestamp:i});let{onStart:a,onMove:o}=this.handlers;t||(a&&a(this.lastMoveEvent,e),this.startEvent=this.lastMoveEvent),o&&o(this.lastMoveEvent,e)},this.handlePointerMove=(e,t)=>{this.lastMoveEvent=e,this.lastRawMoveEventInfo=t,this.lastMoveEventInfo=Nf(t,this.transformPagePoint),k.update(this.updatePoint,!0)},this.handlePointerUp=(e,t)=>{this.end();let{onEnd:n,onSessionEnd:r,resumeAnimation:i}=this.handlers;if((this.dragSnapToOrigin||!this.startEvent)&&i&&i(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;let a=Ff(e.type===`pointercancel`?this.lastMoveEventInfo:Nf(t,this.transformPagePoint),this.history);this.startEvent&&n&&n(e,a),r&&r(e,a)},!ss(e))return;this.dragSnapToOrigin=i,this.handlers=t,this.transformPagePoint=n,this.distanceThreshold=a,this.contextWindow=r||window;let s=Nf(Tf(e),this.transformPagePoint),{point:c}=s,{timestamp:l}=Zr;this.history=[{...c,timestamp:l}];let{onSessionStart:u}=t;u&&u(e,Ff(s,this.history));let d={passive:!0,capture:!0};this.removeListeners=vr(Df(this.contextWindow,`pointermove`,this.handlePointerMove,d),Df(this.contextWindow,`pointerup`,this.handlePointerUp,d),Df(this.contextWindow,`pointercancel`,this.handlePointerUp,d)),o&&this.startScrollTracking(o)}startScrollTracking(e){let t=e.parentElement;for(;t;){let e=getComputedStyle(t);(jf.has(e.overflowX)||jf.has(e.overflowY))&&this.scrollPositions.set(t,{x:t.scrollLeft,y:t.scrollTop}),t=t.parentElement}this.scrollPositions.set(window,{x:window.scrollX,y:window.scrollY}),window.addEventListener(`scroll`,this.onElementScroll,{capture:!0}),window.addEventListener(`scroll`,this.onWindowScroll),this.removeScrollListeners=()=>{window.removeEventListener(`scroll`,this.onElementScroll,{capture:!0}),window.removeEventListener(`scroll`,this.onWindowScroll)}}handleScroll(e){let t=this.scrollPositions.get(e);if(!t)return;let n=e===window,r=n?{x:window.scrollX,y:window.scrollY}:{x:e.scrollLeft,y:e.scrollTop},i={x:r.x-t.x,y:r.y-t.y};i.x===0&&i.y===0||(n?this.lastMoveEventInfo&&(this.lastMoveEventInfo.point.x+=i.x,this.lastMoveEventInfo.point.y+=i.y):this.history.length>0&&(this.history[0].x-=i.x,this.history[0].y-=i.y),this.scrollPositions.set(e,r),k.update(this.updatePoint,!0))}updateHandlers(e){this.handlers=e}end(){this.removeListeners&&this.removeListeners(),this.removeScrollListeners&&this.removeScrollListeners(),this.scrollPositions.clear(),Xr(this.updatePoint)}};function Nf(e,t){return t?{point:t(e.point)}:e}function Pf(e,t){return{x:e.x-t.x,y:e.y-t.y}}function Ff({point:e},t){return{point:e,delta:Pf(e,Lf(t)),offset:Pf(e,If(t)),velocity:Rf(t,.1)}}function If(e){return e[0]}function Lf(e){return e[e.length-1]}function Rf(e,t){if(e.length<2)return{x:0,y:0};let n=e.length-1,r=null,i=Lf(e);for(;n>=0&&(r=e[n],!(i.timestamp-r.timestamp>xr(t)));)n--;if(!r)return{x:0,y:0};r===e[0]&&e.length>2&&i.timestamp-r.timestamp>xr(t)*2&&(r=e[1]);let a=Sr(i.timestamp-r.timestamp);if(a===0)return{x:0,y:0};let o={x:(i.x-r.x)/a,y:(i.y-r.y)/a};return o.x===1/0&&(o.x=0),o.y===1/0&&(o.y=0),o}function zf(e,{min:t,max:n},r){return t!==void 0&&e<t?e=r?F(t,e,r.min):Math.max(e,t):n!==void 0&&e>n&&(e=r?F(n,e,r.max):Math.min(e,n)),e}function Bf(e,t,n){return{min:t===void 0?void 0:e.min+t,max:n===void 0?void 0:e.max+n-(e.max-e.min)}}function Vf(e,{top:t,left:n,bottom:r,right:i}){return{x:Bf(e.x,n,i),y:Bf(e.y,t,r)}}function Hf(e,t){let n=t.min-e.min,r=t.max-e.max;return t.max-t.min<e.max-e.min&&([n,r]=[r,n]),{min:n,max:r}}function Uf(e,t){return{x:Hf(e.x,t.x),y:Hf(e.y,t.y)}}function Wf(e,t){let n=.5,r=Kl(e),i=Kl(t);return i>r?n=yr(t.min,t.max-r,e.min):r>i&&(n=yr(e.min,e.max-i,t.min)),dr(0,1,n)}function Gf(e,t){let n={};return t.min!==void 0&&(n.min=t.min-e.min),t.max!==void 0&&(n.max=t.max-e.min),n}var Kf=.35;function qf(e=Kf){return e===!1?e=0:e===!0&&(e=Kf),{x:Jf(e,`left`,`right`),y:Jf(e,`top`,`bottom`)}}function Jf(e,t,n){return{min:Yf(e,t),max:Yf(e,n)}}function Yf(e,t){return typeof e==`number`?e:e[t]||0}var Xf=new WeakMap,Zf=class{constructor(e){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=jc(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=e}start(e,{snapToCursor:t=!1,distanceThreshold:n}={}){let{presenceContext:r}=this.visualElement;if(r&&r.isPresent===!1)return;let i=e=>{t&&this.snapToCursor(Tf(e).point),this.stopAnimation()},a=(e,t)=>{let{drag:n,dragPropagation:r,onDragStart:i}=this.getProps();if(n&&!r&&(this.openDragLock&&this.openDragLock(),this.openDragLock=es(n),!this.openDragLock))return;this.latestPointerEvent=e,this.latestPanInfo=t,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),eu(e=>{let t=this.getAxisMotionValue(e).get()||0;if(wi.test(t)){let{projection:n}=this.visualElement;if(n&&n.layout){let r=n.layout.layoutBox[e];r&&(t=Kl(r)*(parseFloat(t)/100))}}this.originPoint[e]=t}),i&&k.update(()=>i(e,t),!1,!0),Is(this.visualElement,`transform`);let{animationState:a}=this.visualElement;a&&a.setActive(`whileDrag`,!0)},o=(e,t)=>{this.latestPointerEvent=e,this.latestPanInfo=t;let{dragPropagation:n,dragDirectionLock:r,onDirectionLock:i,onDrag:a}=this.getProps();if(!n&&!this.openDragLock)return;let{offset:o}=t;if(r&&this.currentDirection===null){this.currentDirection=tp(o),this.currentDirection!==null&&i&&i(this.currentDirection);return}this.updateAxis(`x`,t.point,o),this.updateAxis(`y`,t.point,o),this.visualElement.render(),a&&k.update(()=>a(e,t),!1,!0)},s=(e,t)=>{this.latestPointerEvent=e,this.latestPanInfo=t,this.stop(e,t),this.latestPointerEvent=null,this.latestPanInfo=null},c=()=>{let{dragSnapToOrigin:e}=this.getProps();(e||this.constraints)&&this.startAnimation({x:0,y:0})},{dragSnapToOrigin:l}=this.getProps();this.panSession=new Mf(e,{onSessionStart:i,onStart:a,onMove:o,onSessionEnd:s,resumeAnimation:c},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:l,distanceThreshold:n,contextWindow:Of(this.visualElement),element:this.visualElement.current})}stop(e,t){let n=e||this.latestPointerEvent,r=t||this.latestPanInfo,i=this.isDragging;if(this.cancel(),!i||!r||!n)return;let{velocity:a}=r;this.startAnimation(a);let{onDragEnd:o}=this.getProps();o&&k.postRender(()=>o(n,r))}cancel(){this.isDragging=!1;let{projection:e,animationState:t}=this.visualElement;e&&(e.isAnimationBlocked=!1),this.endPanSession();let{dragPropagation:n}=this.getProps();!n&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),t&&t.setActive(`whileDrag`,!1)}endPanSession(){this.panSession&&this.panSession.end(),this.panSession=void 0}updateAxis(e,t,n){let{drag:r}=this.getProps();if(!n||!ep(e,r,this.currentDirection))return;let i=this.getAxisMotionValue(e),a=this.originPoint[e]+n[e];this.constraints&&this.constraints[e]&&(a=zf(a,this.constraints[e],this.elastic[e])),i.set(a)}resolveConstraints(){let{dragConstraints:e,dragElastic:t}=this.getProps(),n=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,r=this.constraints;e&&pf(e)?this.constraints||=this.resolveRefConstraints():e&&n?this.constraints=Vf(n.layoutBox,e):this.constraints=!1,this.elastic=qf(t),r!==this.constraints&&!pf(e)&&n&&this.constraints&&!this.hasMutatedConstraints&&eu(e=>{this.constraints!==!1&&this.getAxisMotionValue(e)&&(this.constraints[e]=Gf(n.layoutBox[e],this.constraints[e]))})}resolveRefConstraints(){let{dragConstraints:e,onMeasureDragConstraints:t}=this.getProps();if(!e||!pf(e))return!1;let n=e.current,{projection:r}=this.visualElement;if(!r||!r.layout)return!1;r.root&&(r.root.scroll=void 0,r.root.updateScroll());let i=ic(n,r.root,this.visualElement.getTransformPagePoint()),a=Uf(r.layout.layoutBox,i);if(t){let e=t(zs(a));this.hasMutatedConstraints=!!e,e&&(a=Rs(e))}return a}startAnimation(e){let{drag:t,dragMomentum:n,dragElastic:r,dragTransition:i,dragSnapToOrigin:a,onDragTransitionEnd:o}=this.getProps(),s=this.constraints||{},c=eu(o=>{if(!ep(o,t,this.currentDirection))return;let c=s&&s[o]||{};(a===!0||a===o)&&(c={min:0,max:0});let l=r?200:1e6,u=r?40:1e7,d={type:`inertia`,velocity:n?e[o]:0,bounceStiffness:l,bounceDamping:u,timeConstant:750,restDelta:1,restSpeed:10,...i,...c};return this.startAxisValueAnimation(o,d)});return Promise.all(c).then(o)}startAxisValueAnimation(e,t){let n=this.getAxisMotionValue(e);return Is(this.visualElement,e),n.start(qo(e,n,0,t,this.visualElement,!1))}stopAnimation(){eu(e=>this.getAxisMotionValue(e).stop())}getAxisMotionValue(e){let t=`_drag${e.toUpperCase()}`;return this.visualElement.getProps()[t]||this.visualElement.getValue(e,this.visualElement.latestValues[e]??0)}snapToCursor(e){eu(t=>{let{drag:n}=this.getProps();if(!ep(t,n,this.currentDirection))return;let{projection:r}=this.visualElement,i=this.getAxisMotionValue(t);if(r&&r.layout){let{min:n,max:a}=r.layout.layoutBox[t],o=i.get()||0;i.set(e[t]-F(n,a,.5)+o)}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;let{drag:e,dragConstraints:t}=this.getProps(),{projection:n}=this.visualElement;if(!pf(t)||!n||!this.constraints)return;this.stopAnimation();let r={x:0,y:0};eu(e=>{let t=this.getAxisMotionValue(e);if(t&&this.constraints!==!1){let n=t.get();r[e]=Wf({min:n,max:n},this.constraints[e])}});let{transformTemplate:i}=this.visualElement.getProps();this.visualElement.current.style.transform=i?i({},``):`none`,n.root&&n.root.updateScroll(),n.updateLayout(),this.constraints=!1,this.resolveConstraints(),eu(t=>{if(!ep(t,e,null))return;let n=this.getAxisMotionValue(t),{min:i,max:a}=this.constraints[t];n.set(F(i,a,r[t]))}),this.visualElement.render()}addListeners(){if(!this.visualElement.current)return;Xf.set(this.visualElement,this);let e=this.visualElement.current,t=Df(e,`pointerdown`,t=>{let{drag:n,dragListener:r=!0}=this.getProps(),i=t.target,a=i!==e&&ds(i);n&&r&&!a&&this.start(t)}),n,r=()=>{let{dragConstraints:t}=this.getProps();pf(t)&&t.current&&(this.constraints=this.resolveRefConstraints(),n||=$f(e,t.current,()=>this.scalePositionWithinConstraints()))},{projection:i}=this.visualElement,a=i.addEventListener(`measure`,r);i&&!i.layout&&(i.root&&i.root.updateScroll(),i.updateLayout()),k.read(r);let o=tu(window,`resize`,()=>this.scalePositionWithinConstraints()),s=i.addEventListener(`didUpdate`,(({delta:e,hasLayoutChanged:t})=>{this.isDragging&&t&&(eu(t=>{let n=this.getAxisMotionValue(t);n&&(this.originPoint[t]+=e[t].translate,n.set(n.get()+e[t].translate))}),this.visualElement.render())}));return()=>{o(),t(),a(),s&&s(),n&&n()}}getProps(){let e=this.visualElement.getProps(),{drag:t=!1,dragDirectionLock:n=!1,dragPropagation:r=!1,dragConstraints:i=!1,dragElastic:a=Kf,dragMomentum:o=!0}=e;return{...e,drag:t,dragDirectionLock:n,dragPropagation:r,dragConstraints:i,dragElastic:a,dragMomentum:o}}};function Qf(e){let t=!0;return()=>{if(t){t=!1;return}e()}}function $f(e,t,n){let r=Ns(e,Qf(n)),i=Ns(t,Qf(n));return()=>{r(),i()}}function ep(e,t,n){return(t===!0||t===e)&&(n===null||n===e)}function tp(e,t=10){let n=null;return Math.abs(e.y)>t?n=`y`:Math.abs(e.x)>t&&(n=`x`),n}var np=class extends Ls{constructor(e){super(e),this.removeGroupControls=_r,this.removeListeners=_r,this.controls=new Zf(e)}mount(){let{dragControls:e}=this.node.getProps();e&&(this.removeGroupControls=e.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||_r}update(){let{dragControls:e}=this.node.getProps(),{dragControls:t}=this.node.prevProps||{};e!==t&&(this.removeGroupControls(),e&&(this.removeGroupControls=e.subscribe(this.controls)))}unmount(){this.removeGroupControls(),this.removeListeners(),this.controls.isDragging||this.controls.endPanSession()}},rp=e=>(t,n)=>{e&&k.update(()=>e(t,n),!1,!0)},ip=class extends Ls{constructor(){super(...arguments),this.removePointerDownListener=_r}onPointerDown(e){this.session=new Mf(e,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:Of(this.node)})}createPanHandlers(){let{onPanSessionStart:e,onPanStart:t,onPan:n,onPanEnd:r}=this.node.getProps();return{onSessionStart:rp(e),onStart:rp(t),onMove:rp(n),onEnd:(e,t)=>{delete this.session,r&&k.postRender(()=>r(e,t))}}}mount(){this.removePointerDownListener=Df(this.node.current,`pointerdown`,e=>this.onPointerDown(e))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}},ap=!1,op=class extends w.Component{componentDidMount(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:n,layoutId:r}=this.props,{projection:i}=e;i&&(t.group&&t.group.add(i),n&&n.register&&r&&n.register(i),ap&&i.root.didUpdate(),i.addEventListener(`animationComplete`,()=>{this.safeToRemove()}),i.setOptions({...i.options,layoutDependency:this.props.layoutDependency,onExitComplete:()=>this.safeToRemove()})),Lu.hasEverUpdated=!0}getSnapshotBeforeUpdate(e){let{layoutDependency:t,visualElement:n,drag:r,isPresent:i}=this.props,{projection:a}=n;return a?(a.isPresent=i,e.layoutDependency!==t&&a.setOptions({...a.options,layoutDependency:t}),ap=!0,r||e.layoutDependency!==t||t===void 0||e.isPresent!==i?a.willUpdate():this.safeToRemove(),e.isPresent!==i&&(i?a.promote():a.relegate()||k.postRender(()=>{let e=a.getStack();(!e||!e.members.length)&&this.safeToRemove()})),null):null}componentDidUpdate(){let{visualElement:e,layoutAnchor:t}=this.props,{projection:n}=e;n&&(n.options.layoutAnchor=t,n.root.didUpdate(),Xo.postRender(()=>{!n.currentAnimation&&n.isLead()&&this.safeToRemove()}))}componentWillUnmount(){let{visualElement:e,layoutGroup:t,switchLayoutGroup:n}=this.props,{projection:r}=e;ap=!0,r&&(r.scheduleCheckAfterUnmount(),t&&t.group&&t.group.remove(r),n&&n.deregister&&n.deregister(r))}safeToRemove(){let{safeToRemove:e}=this.props;e&&e()}render(){return null}};function sp(e){let[t,n]=Ed(),r=(0,w.useContext)(ar);return(0,Q.jsx)(op,{...e,layoutGroup:r,switchLayoutGroup:(0,w.useContext)(ff),isPresent:t,safeToRemove:n})}var cp={pan:{Feature:ip},drag:{Feature:np,ProjectionNode:vd,MeasureLayout:sp}};function lp(e,t,n){let{props:r}=e;e.animationState&&r.whileHover&&e.animationState.setActive(`whileHover`,n===`Start`);let i=r[`onHover`+n];i&&k.postRender(()=>i(t,Tf(t)))}var up=class extends Ls{mount(){let{current:e}=this.node;e&&(this.unmount=is(e,(e,t)=>(lp(this.node,t,`Start`),e=>lp(this.node,e,`End`))))}unmount(){}},dp=class extends Ls{constructor(){super(...arguments),this.isActive=!1}onFocus(){let e=!1;try{e=this.node.current.matches(`:focus-visible`)}catch{e=!0}!e||!this.node.animationState||(this.node.animationState.setActive(`whileFocus`,!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive(`whileFocus`,!1),this.isActive=!1)}mount(){this.unmount=vr(tu(this.node.current,`focus`,()=>this.onFocus()),tu(this.node.current,`blur`,()=>this.onBlur()))}unmount(){}};function fp(e,t,n){let{props:r}=e;if(e.current instanceof HTMLButtonElement&&e.current.disabled)return;e.animationState&&r.whileTap&&e.animationState.setActive(`whileTap`,n===`Start`);let i=r[`onTap`+(n===`End`?``:n)];i&&k.postRender(()=>i(t,Tf(t)))}var pp=class extends Ls{mount(){let{current:e}=this.node;if(!e)return;let{globalTapTarget:t,propagate:n}=this.node.props;this.unmount=vs(e,(e,t)=>(fp(this.node,t,`Start`),(e,{success:t})=>fp(this.node,e,t?`End`:`Cancel`)),{useGlobalTarget:t,stopPropagation:n?.tap===!1})}unmount(){}},mp=new WeakMap,hp=new WeakMap,gp=e=>{let t=mp.get(e.target);t&&t(e)},_p=e=>{e.forEach(gp)};function vp({root:e,...t}){let n=e||document;hp.has(n)||hp.set(n,{});let r=hp.get(n),i=JSON.stringify(t);return r[i]||(r[i]=new IntersectionObserver(_p,{root:e,...t})),r[i]}function yp(e,t,n){let r=vp(t);return mp.set(e,n),r.observe(e),()=>{mp.delete(e),r.unobserve(e)}}var bp={some:0,all:1},xp=class extends Ls{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.stopObserver?.();let{viewport:e={}}=this.node.getProps(),{root:t,margin:n,amount:r=`some`,once:i}=e,a={root:t?t.current:void 0,rootMargin:n,threshold:typeof r==`number`?r:bp[r]},o=e=>{let{isIntersecting:t}=e;if(this.isInView===t||(this.isInView=t,i&&!t&&this.hasEnteredView))return;t&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive(`whileInView`,t);let{onViewportEnter:n,onViewportLeave:r}=this.node.getProps(),a=t?n:r;a&&a(e)};this.stopObserver=yp(this.node.current,a,o)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>`u`)return;let{props:e,prevProps:t}=this.node;[`amount`,`margin`,`root`].some(Sp(e,t))&&this.startObserver()}unmount(){this.stopObserver?.(),this.hasEnteredView=!1,this.isInView=!1}};function Sp({viewport:e={}},{viewport:t={}}={}){return n=>e[n]!==t[n]}var Cp={inView:{Feature:xp},tap:{Feature:pp},focus:{Feature:dp},hover:{Feature:up}},wp={layout:{ProjectionNode:vd,MeasureLayout:sp}},Tp=xf({...wf,...Cp,...cp,...wp},Md),Ep=u(y(),1);function Dp({children:e}){return(0,Q.jsx)(Tp.div,{initial:{opacity:0,y:10},animate:{opacity:1,y:0},exit:{opacity:0,y:-10},transition:{duration:.25,ease:`easeOut`},children:e})}function Op(e){let t={h1:`h1`,h2:`h2`,li:`li`,p:`p`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`AI Chatbot Platform`}),`
`,(0,Q.jsx)(t.p,{children:`This project helps users practice technical interviews using AI.`}),`
`,(0,Q.jsx)(t.h2,{children:`Features`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`AI-powered feedback`}),`
`,(0,Q.jsx)(t.li,{children:`Interview simulation`}),`
`,(0,Q.jsx)(t.li,{children:`Performance tracking`}),`
`]})]})}function kp(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Op,{...e})}):Op(e)}var Ap={id:`ai-chatbot`,title:`AI Chatbot Platform`,description:`AI-powered interview tool`,tech:[`React`,`Node`,`OpenAI`],github:`https://github.com/princekrazy/kuvo_rides`,live:`https://github.com/princekrazy/kuvo_rides`,content:kp};function jp(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`Uber Clone Frontend`}),`
`,(0,Q.jsxs)(t.p,{children:[`A modern ride-hailing frontend built with `,(0,Q.jsx)(t.strong,{children:`React`}),` and `,(0,Q.jsx)(t.strong,{children:`MapLibre GL`}),`, designed to simulate a production-grade Uber-like system with real-time driver-rider interaction, persistent ride state, and live geolocation tracking.`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`This project demonstrates a full ride-hailing experience including:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Real-time map rendering`}),`
`,(0,Q.jsx)(t.li,{children:`Live driver tracking`}),`
`,(0,Q.jsx)(t.li,{children:`Ride lifecycle management`}),`
`,(0,Q.jsx)(t.li,{children:`Persistent session recovery`}),`
`,(0,Q.jsx)(t.li,{children:`Role-based flows (Rider & Driver)`}),`
`,(0,Q.jsx)(t.li,{children:`Payment integration`}),`
`]}),`
`,(0,Q.jsxs)(t.p,{children:[`It focuses heavily on `,(0,Q.jsx)(t.strong,{children:`real-time frontend architecture`}),` and `,(0,Q.jsx)(t.strong,{children:`state synchronization challenges`}),`.`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Why MapLibre?`}),`
`,(0,Q.jsxs)(t.p,{children:[`Instead of proprietary mapping solutions, this project uses `,(0,Q.jsx)(t.strong,{children:`MapLibre GL`}),`.`]}),`
`,(0,Q.jsx)(t.h3,{children:`Benefits`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Fully open source`}),`
`,(0,Q.jsx)(t.li,{children:`No vendor lock-in`}),`
`,(0,Q.jsx)(t.li,{children:`High-performance vector rendering`}),`
`,(0,Q.jsx)(t.li,{children:`Production-ready mapping engine`}),`
`,(0,Q.jsx)(t.li,{children:`Strong community support`}),`
`]}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-js`,children:`import maplibregl from "maplibre-gl";
`})}),`
`,(0,Q.jsx)(t.p,{children:`Rider Experience\r
Authentication`}),`
`,(0,Q.jsx)(t.p,{children:`Riders can:`}),`
`,(0,Q.jsx)(t.p,{children:`Register\r
Login\r
Maintain persistent sessions\r
Ride Request Flow\r
Rider logs in\r
Current location is detected automatically\r
Location permission is requested\r
Rider selects destination on map\r
Route is calculated and displayed\r
ETA is shown\r
Ride price is calculated\r
Ride request is submitted\r
Driver Matching`}),`
`,(0,Q.jsx)(t.p,{children:`After requesting a ride:`}),`
`,(0,Q.jsx)(t.p,{children:`Rider enters waiting state\r
Available drivers receive request\r
Driver can accept ride\r
Rider is automatically assigned\r
Live Driver Tracking`}),`
`,(0,Q.jsx)(t.p,{children:`When a driver accepts:`}),`
`,(0,Q.jsx)(t.p,{children:`Driver info is displayed\r
Driver marker appears on map\r
Marker updates in real time\r
Rider sees live movement toward pickup point\r
Ride Completion`}),`
`,(0,Q.jsx)(t.p,{children:`When trip ends:`}),`
`,(0,Q.jsx)(t.p,{children:`Completion notification is shown\r
Ride state resets\r
Rider can request a new ride\r
Driver Experience\r
Authentication`}),`
`,(0,Q.jsx)(t.p,{children:`Drivers can:`}),`
`,(0,Q.jsx)(t.p,{children:`Register\r
Login\r
Update profile\r
Ride Discovery`}),`
`,(0,Q.jsx)(t.p,{children:`Drivers can view incoming ride requests including:`}),`
`,(0,Q.jsx)(t.p,{children:`Pickup route\r
Destination route\r
Distance\r
Ride details\r
Ride Acceptance`}),`
`,(0,Q.jsx)(t.p,{children:`After accepting a ride:`}),`
`,(0,Q.jsx)(t.p,{children:`Driver is assigned exclusively to that ride\r
Other requests are blocked\r
Live location sharing begins\r
Ride Completion\r
Ride is marked completed\r
Commission is deducted\r
Wallet balance updates\r
Driver Wallet Logic`}),`
`,(0,Q.jsx)(t.p,{children:`Drivers start with:`}),`
`,(0,Q.jsx)(t.p,{children:`20`}),`
`,(0,Q.jsx)(t.p,{children:`If balance drops below 0:`}),`
`,(0,Q.jsx)(t.p,{children:`Cannot accept rides\r
Warning displayed\r
Must top up to continue\r
Persistent Ride State`}),`
`,(0,Q.jsx)(t.p,{children:`To prevent issues from refreshes or crashes:`}),`
`,(0,Q.jsx)(t.p,{children:`The app uses Local Storage persistence.`}),`
`,(0,Q.jsx)(t.p,{children:`Stored state includes:\r
Active ride\r
Ride status\r
Driver assignment\r
Rider assignment\r
Benefits:\r
Resume rides after refresh\r
Prevent duplicate ride creation\r
Prevent multiple ride acceptance\r
Improve reliability during network drops\r
Real-Time Features\r
Live Driver Location Updates\r
Driver coordinates sent continuously via backend\r
Frontend listens via WebSockets\r
Map updates instantly\r
Smooth animated movement\r
Route Visualization`}),`
`,(0,Q.jsx)(t.p,{children:`Dynamic rendering of:`}),`
`,(0,Q.jsx)(t.p,{children:`Pickup route\r
Destination route\r
Driver-to-rider route`}),`
`,(0,Q.jsx)(t.p,{children:`This ensures full transparency during rides.`}),`
`,(0,Q.jsx)(t.p,{children:`Tech Stack\r
React\r
JavaScript\r
MapLibre GL\r
REST APIs\r
WebSockets\r
Local Storage\r
PayPal Integration\r
Key Challenges Solved\r
Real-Time Synchronization`}),`
`,(0,Q.jsx)(t.p,{children:`Ensures accurate driver movement with minimal delay.`}),`
`,(0,Q.jsx)(t.p,{children:`Session Recovery`}),`
`,(0,Q.jsx)(t.p,{children:`Restores ride state after refresh or disconnect.`}),`
`,(0,Q.jsx)(t.p,{children:`Ride Integrity\r
Prevents multiple active rides per user\r
Prevents drivers accepting multiple rides\r
Geolocation Handling\r
Permissions management\r
GPS tracking\r
Route calculation\r
Dynamic map rendering\r
‍ Skills Demonstrated\r
React architecture\r
Real-time systems\r
Mapping & geolocation\r
WebSocket integration\r
State persistence\r
Payment systems\r
UX flow design\r
Scalable frontend architecture\r
Live Demo\r
Frontend`}),`
`,(0,Q.jsx)(t.p,{children:`https://princekrazy.github.io/kuvo_rides/`}),`
`,(0,Q.jsx)(t.p,{children:`Backend API`}),`
`,(0,Q.jsx)(t.p,{children:`https://kuvo-api.onrender.com/api`}),`
`,(0,Q.jsx)(t.p,{children:`What Recruiters Can Test\r
Rider Flow\r
Register / login\r
Enable location\r
Select destination\r
View route + ETA + fare\r
Request ride\r
Track driver in real time\r
Receive completion event\r
Driver Flow\r
Register / login\r
View ride requests\r
Preview routes\r
Accept ride\r
Share live location\r
Complete ride\r
View wallet updates\r
Note`}),`
`,(0,Q.jsx)(t.p,{children:`For best experience:`}),`
`,(0,Q.jsx)(t.p,{children:`Open rider and driver flows in separate browsers or devices to observe real-time synchronization.`}),`
`,(0,Q.jsx)(t.p,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`This project demonstrates production-level frontend engineering involving:`}),`
`,(0,Q.jsx)(t.p,{children:`Real-time data flow\r
Map-based UI systems\r
Persistent application state\r
Multi-role architecture\r
Complex UI state synchronization`})]})}function Mp(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(jp,{...e})}):jp(e)}var Np={id:`uber-clone-frontend`,title:`Uber Clone Frontend`,description:`A real-time ride-hailing frontend using React, MapLibre GL, WebSockets, and persistent ride state management.`,tech:[`React`,`JavaScript`,`MapLibre GL`,`WebSockets`,`REST APIs`,`Local Storage`,`PayPal API`],github:`https://github.com/princekrazy/kuvo_rides`,live:`https://princekrazy.github.io/kuvo_rides/`,api:`https://kuvo-api.onrender.com/api`,featured:!0,content:Mp};function Pp(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`Uber Clone Backend API`}),`
`,(0,Q.jsxs)(t.p,{children:[`A production-style backend service built with `,(0,Q.jsx)(t.strong,{children:`Laravel`}),` that powers a real-time ride-hailing platform. The API manages rider and driver authentication, ride dispatching, payment processing, live driver tracking, and ride lifecycle management.`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`The backend provides the core business logic behind the ride-hailing application by combining:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`RESTful APIs`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time WebSocket communication`}),`
`,(0,Q.jsx)(t.li,{children:`Authentication & authorization`}),`
`,(0,Q.jsx)(t.li,{children:`Ride dispatch workflows`}),`
`,(0,Q.jsx)(t.li,{children:`PayPal payment processing`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`The architecture was designed to support responsive rider and driver experiences while maintaining ride integrity and real-time synchronization.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Key Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Real-Time Driver Tracking`}),`
`,(0,Q.jsxs)(t.p,{children:[`The backend uses `,(0,Q.jsx)(t.strong,{children:`Laravel Reverb`}),` to broadcast driver GPS updates through WebSockets.`]}),`
`,(0,Q.jsx)(t.p,{children:`Instead of continuously polling the server, rider applications subscribe to live events and receive location updates instantly.`}),`
`,(0,Q.jsx)(t.h3,{children:`Benefits`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Live driver movement`}),`
`,(0,Q.jsx)(t.li,{children:`Lower latency`}),`
`,(0,Q.jsx)(t.li,{children:`Reduced polling overhead`}),`
`,(0,Q.jsx)(t.li,{children:`Better scalability`}),`
`,(0,Q.jsx)(t.li,{children:`Improved user experience`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Ride Lifecycle Management`}),`
`,(0,Q.jsx)(t.p,{children:`The API manages every stage of a ride:`}),`
`,(0,Q.jsxs)(t.ol,{children:[`
`,(0,Q.jsx)(t.li,{children:`Rider creates ride request`}),`
`,(0,Q.jsx)(t.li,{children:`Nearby drivers receive request`}),`
`,(0,Q.jsx)(t.li,{children:`Driver previews ride`}),`
`,(0,Q.jsx)(t.li,{children:`Driver accepts ride`}),`
`,(0,Q.jsx)(t.li,{children:`Rider receives driver information`}),`
`,(0,Q.jsx)(t.li,{children:`Driver location updates continuously`}),`
`,(0,Q.jsx)(t.li,{children:`Driver completes trip`}),`
`,(0,Q.jsx)(t.li,{children:`Ride status finalized`}),`
`,(0,Q.jsx)(t.li,{children:`Driver commission deducted`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Authentication`}),`
`,(0,Q.jsx)(t.p,{children:`Separate authentication flows exist for:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Riders`}),`
`,(0,Q.jsx)(t.li,{children:`Drivers`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Registration`}),`
`,(0,Q.jsx)(t.li,{children:`Login`}),`
`,(0,Q.jsx)(t.li,{children:`Protected routes`}),`
`,(0,Q.jsx)(t.li,{children:`Driver profile management`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`PayPal Integration`}),`
`,(0,Q.jsx)(t.p,{children:`Secure payments are handled using the PayPal REST API.`}),`
`,(0,Q.jsx)(t.p,{children:`Workflow:`}),`
`,(0,Q.jsxs)(t.ol,{children:[`
`,(0,Q.jsx)(t.li,{children:`Create PayPal order`}),`
`,(0,Q.jsx)(t.li,{children:`Redirect customer`}),`
`,(0,Q.jsx)(t.li,{children:`Capture payment`}),`
`,(0,Q.jsx)(t.li,{children:`Confirm transaction`}),`
`,(0,Q.jsx)(t.li,{children:`Continue ride workflow`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Driver Wallet System`}),`
`,(0,Q.jsx)(t.p,{children:`Each driver maintains an internal wallet.`}),`
`,(0,Q.jsx)(t.p,{children:`Business rules:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsxs)(t.li,{children:[`Initial balance of `,(0,Q.jsx)(t.strong,{children:`20`})]}),`
`,(0,Q.jsx)(t.li,{children:`Commission deducted after each completed ride`}),`
`,(0,Q.jsx)(t.li,{children:`Drivers with negative balances cannot accept rides`}),`
`,(0,Q.jsx)(t.li,{children:`Clear feedback when balance restrictions apply`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`This models commission-based ride-hailing platforms.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Laravel`}),`
`,(0,Q.jsx)(t.li,{children:`PHP`}),`
`,(0,Q.jsx)(t.li,{children:`Laravel Reverb`}),`
`,(0,Q.jsx)(t.li,{children:`WebSockets`}),`
`,(0,Q.jsx)(t.li,{children:`REST APIs`}),`
`,(0,Q.jsx)(t.li,{children:`MySQL`}),`
`,(0,Q.jsx)(t.li,{children:`PayPal REST API`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`API Endpoints`}),`
`,(0,Q.jsx)(t.h2,{children:`Authentication`}),`
`,(0,Q.jsxs)(t.p,{children:[`| Method | Endpoint          |\r
| ------ | ----------------- |\r
| POST   | `,(0,Q.jsx)(t.code,{children:`/driverregister`}),` |\r
| POST   | `,(0,Q.jsx)(t.code,{children:`/driverlogin`}),`    |\r
| POST   | `,(0,Q.jsx)(t.code,{children:`/userregister`}),`   |\r
| POST   | `,(0,Q.jsx)(t.code,{children:`/userlogin`}),`      |`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Ride Management`}),`
`,(0,Q.jsxs)(t.p,{children:[`| Method | Endpoint           |\r
| ------ | ------------------ |\r
| POST   | `,(0,Q.jsx)(t.code,{children:`/createride`}),`      |\r
| GET    | `,(0,Q.jsx)(t.code,{children:`/getriderequests`}),` |\r
| POST   | `,(0,Q.jsx)(t.code,{children:`/driveraccept`}),`    |\r
| POST   | `,(0,Q.jsx)(t.code,{children:`/drivercomplete`}),`  |`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Driver`}),`
`,(0,Q.jsxs)(t.p,{children:[`| Method | Endpoint                |\r
| ------ | ----------------------- |\r
| GET    | `,(0,Q.jsx)(t.code,{children:`/getdriverdetails`}),`     |\r
| POST   | `,(0,Q.jsx)(t.code,{children:`/updatedriverinfo`}),`     |\r
| POST   | `,(0,Q.jsx)(t.code,{children:`/updatedriverlocation`}),` |`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Rider`}),`
`,(0,Q.jsxs)(t.p,{children:[`| Method | Endpoint           |\r
| ------ | ------------------ |\r
| GET    | `,(0,Q.jsx)(t.code,{children:`/getriderdetails`}),` |`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Payments`}),`
`,(0,Q.jsxs)(t.p,{children:[`| Method | Endpoint              |\r
| ------ | --------------------- |\r
| POST   | `,(0,Q.jsx)(t.code,{children:`/createpaypalorder`}),`  |\r
| POST   | `,(0,Q.jsx)(t.code,{children:`/capturepaypalorder`}),` |`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Running the Project`}),`
`,(0,Q.jsx)(t.h2,{children:`Install dependencies`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`composer install
`})}),`
`,(0,Q.jsx)(t.h2,{children:`Configure environment`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`cp .env.example .env\r
php artisan key:generate
`})}),`
`,(0,Q.jsx)(t.p,{children:`Update your database and PayPal credentials.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Run migrations`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`php artisan migrate
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Start the application`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`concurrently "php artisan serve" "php artisan reverb:start"
`})}),`
`,(0,Q.jsx)(t.p,{children:`This starts:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Laravel API`}),`
`,(0,Q.jsx)(t.li,{children:`Laravel Reverb WebSocket server`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Architecture Highlights`}),`
`,(0,Q.jsx)(t.h2,{children:`Real-Time Communication`}),`
`,(0,Q.jsx)(t.p,{children:`Driver GPS coordinates are broadcast through WebSockets using Laravel Reverb.`}),`
`,(0,Q.jsx)(t.p,{children:`This enables rider applications to receive live driver updates without polling.`}),`
`,(0,Q.jsx)(t.p,{children:`Benefits include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Lower latency`}),`
`,(0,Q.jsx)(t.li,{children:`Reduced server load`}),`
`,(0,Q.jsx)(t.li,{children:`Better scalability`}),`
`,(0,Q.jsx)(t.li,{children:`Smooth map updates`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Ride State Management`}),`
`,(0,Q.jsx)(t.p,{children:`Business rules ensure:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Drivers cannot accept multiple rides simultaneously`}),`
`,(0,Q.jsx)(t.li,{children:`Riders cannot create duplicate active rides`}),`
`,(0,Q.jsx)(t.li,{children:`Ride completion remains consistent`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Future Improvements`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Driver availability zones`}),`
`,(0,Q.jsx)(t.li,{children:`Surge pricing`}),`
`,(0,Q.jsx)(t.li,{children:`Ride analytics`}),`
`,(0,Q.jsx)(t.li,{children:`Push notifications`}),`
`,(0,Q.jsx)(t.li,{children:`Driver ratings`}),`
`,(0,Q.jsx)(t.li,{children:`Multi-payment provider support`}),`
`,(0,Q.jsx)(t.li,{children:`Background GPS optimization`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Skills Demonstrated`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Laravel development`}),`
`,(0,Q.jsx)(t.li,{children:`REST API architecture`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time systems`}),`
`,(0,Q.jsx)(t.li,{children:`WebSocket integration`}),`
`,(0,Q.jsx)(t.li,{children:`Authentication & authorization`}),`
`,(0,Q.jsx)(t.li,{children:`Payment gateway integration`}),`
`,(0,Q.jsx)(t.li,{children:`Business rule implementation`}),`
`,(0,Q.jsx)(t.li,{children:`Geolocation workflows`}),`
`,(0,Q.jsx)(t.li,{children:`Backend architecture`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Live API`}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Production API`})}),`
`,(0,Q.jsx)(t.p,{children:`https://kuvo-api.onrender.com/api`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Deployment`}),`
`,(0,Q.jsxs)(t.p,{children:[`Hosted on `,(0,Q.jsx)(t.strong,{children:`Render`}),` providing:`]}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`REST API`}),`
`,(0,Q.jsx)(t.li,{children:`Authentication services`}),`
`,(0,Q.jsx)(t.li,{children:`Ride management`}),`
`,(0,Q.jsx)(t.li,{children:`Wallet processing`}),`
`,(0,Q.jsx)(t.li,{children:`PayPal integration`}),`
`,(0,Q.jsx)(t.li,{children:`Laravel Reverb WebSocket services`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Architecture`}),`
`,(0,Q.jsx)(t.p,{children:`The production deployment separates:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`HTTP API`}),`
`,(0,Q.jsx)(t.li,{children:`WebSocket communication`}),`
`,(0,Q.jsx)(t.li,{children:`Payment processing`}),`
`,(0,Q.jsx)(t.li,{children:`Driver location broadcasting`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`This enables riders to receive near real-time location updates while maintaining responsive API performance.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Related Project`}),`
`,(0,Q.jsxs)(t.p,{children:[`This backend powers the `,(0,Q.jsx)(t.strong,{children:`Uber Clone Frontend`}),`, which consumes these APIs to provide riders and drivers with a complete real-time ride-hailing experience.`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`This project demonstrates production-ready backend engineering involving:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Laravel application architecture`}),`
`,(0,Q.jsx)(t.li,{children:`RESTful API design`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time communication`}),`
`,(0,Q.jsx)(t.li,{children:`Payment processing`}),`
`,(0,Q.jsx)(t.li,{children:`Authentication systems`}),`
`,(0,Q.jsx)(t.li,{children:`Ride dispatch workflows`}),`
`,(0,Q.jsx)(t.li,{children:`Business logic implementation`}),`
`,(0,Q.jsx)(t.li,{children:`Scalable backend design`}),`
`]}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{})})]})}function Fp(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Pp,{...e})}):Pp(e)}var Ip={id:`uber-clone-backend`,title:`Uber Clone Backend API`,description:`A Laravel backend powering a real-time ride-hailing platform with WebSockets, PayPal integration, authentication, and ride lifecycle management.`,tech:[`Laravel`,`PHP`,`Laravel Reverb`,`WebSockets`,`REST API`,`MySQL`,`PayPal API`],github:`https://github.com/princekrazy/kuvo_api`,live:`https://kuvo-api.onrender.com/api`,featured:!0,content:Fp};function Lp(e){let t={h1:`h1`,p:`p`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`Weather App`}),`
`,(0,Q.jsx)(t.p,{children:`Displays real-time weather using OpenWeather API.`})]})}function Rp(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Lp,{...e})}):Lp(e)}var zp={id:`weather`,title:`Weather App`,description:`Forecast app`,tech:[`React`,`API`],github:`...`,content:Rp};function Bp(e){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`AmericaBound`}),`
`,(0,Q.jsx)(t.p,{children:`A lightweight, filterable university discovery platform designed to help international students find affordable and accessible U.S. universities.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`AmericaBound was created from a personal challenge:`}),`
`,(0,Q.jsx)(t.p,{children:`Finding affordable universities in the U.S. as an international student is difficult due to:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Fragmented tuition data`}),`
`,(0,Q.jsx)(t.li,{children:`Inconsistent admission systems`}),`
`,(0,Q.jsx)(t.li,{children:`Lack of proper filtering tools`}),`
`,(0,Q.jsx)(t.li,{children:`Slow, bloated existing platforms`}),`
`]}),`
`,(0,Q.jsxs)(t.p,{children:[`This project centralizes key decision-making data into a `,(0,Q.jsx)(t.strong,{children:`fast, simple, and mobile-friendly interface`}),`.`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`The Problem`}),`
`,(0,Q.jsx)(t.p,{children:`International students face several challenges:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Tuition information is scattered or unclear`}),`
`,(0,Q.jsx)(t.li,{children:`Admission cycles vary widely across universities`}),`
`,(0,Q.jsx)(t.li,{children:`No easy way to filter by affordability or acceptance rate`}),`
`,(0,Q.jsx)(t.li,{children:`Existing platforms are heavy and slow`}),`
`,(0,Q.jsx)(t.li,{children:`Poor optimization for low-end devices`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`This makes university research overwhelming and inefficient.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`The Solution`}),`
`,(0,Q.jsx)(t.p,{children:`AmericaBound focuses only on essential decision-making data:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Tuition (international pricing)`}),`
`,(0,Q.jsx)(t.li,{children:`Acceptance rate`}),`
`,(0,Q.jsx)(t.li,{children:`State location`}),`
`,(0,Q.jsx)(t.li,{children:`Rolling admissions`}),`
`,(0,Q.jsx)(t.li,{children:`CSS financial aid indicator`}),`
`]}),`
`,(0,Q.jsx)(t.h3,{children:`Example Data Structure`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-json`,children:`{\r
  "id": 1047,\r
  "university_name": "SUNY Fredonia",\r
  "logo": "fredonia",\r
  "state": "New York",\r
  "international_price": 21000,\r
  "CSS": "no",\r
  "acceptance_rate": 84,\r
  "rolling_admission": "yes"\r
}
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Key Features`}),`
`,(0,Q.jsx)(t.h2,{children:`University Discovery`}),`
`,(0,Q.jsx)(t.p,{children:`Browse a curated list of U.S. universities with simplified decision data.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Smart Filtering`}),`
`,(0,Q.jsx)(t.p,{children:`Users can filter by:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Budget (international tuition)`}),`
`,(0,Q.jsx)(t.li,{children:`Acceptance rate`}),`
`,(0,Q.jsx)(t.li,{children:`State`}),`
`,(0,Q.jsx)(t.li,{children:`Admission type (rolling vs fixed)`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Shortlisting System`}),`
`,(0,Q.jsx)(t.p,{children:`Users can save universities they are interested in.`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Stored in Local Storage`}),`
`,(0,Q.jsx)(t.li,{children:`Persistent across sessions`}),`
`,(0,Q.jsx)(t.li,{children:`No login required`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Lightweight Design Philosophy`}),`
`,(0,Q.jsx)(t.p,{children:`The application was built with accessibility in mind:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Optimized for low-end devices`}),`
`,(0,Q.jsx)(t.li,{children:`Fast load times on slow networks`}),`
`,(0,Q.jsx)(t.li,{children:`No backend dependency`}),`
`,(0,Q.jsx)(t.li,{children:`Works without authentication`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`React`}),`
`,(0,Q.jsx)(t.li,{children:`JavaScript (ES6+)`}),`
`,(0,Q.jsx)(t.li,{children:`Local Storage`}),`
`,(0,Q.jsx)(t.li,{children:`Static JSON dataset`}),`
`,(0,Q.jsx)(t.li,{children:`Responsive CSS`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Design Philosophy`}),`
`,(0,Q.jsxs)(t.p,{children:[`This project prioritizes `,(0,Q.jsx)(t.strong,{children:`accessibility over complexity`}),`.`]}),`
`,(0,Q.jsx)(t.p,{children:`Many international students face:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Limited device performance`}),`
`,(0,Q.jsx)(t.li,{children:`Expensive or unstable internet`}),`
`,(0,Q.jsx)(t.li,{children:`High data costs`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Evolution of the Project`}),`
`,(0,Q.jsxs)(t.p,{children:[`Originally built as a `,(0,Q.jsx)(t.strong,{children:`React Native mobile app`}),` and published on the Google Play Store.`]}),`
`,(0,Q.jsx)(t.p,{children:`However:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Platform restrictions limited reach`}),`
`,(0,Q.jsx)(t.li,{children:`Distribution barriers reduced accessibility`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`So the project was rebuilt as a:`}),`
`,(0,Q.jsxs)(t.blockquote,{children:[`
`,(0,Q.jsx)(t.p,{children:`Web-first application`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Now it is accessible on any device without installation.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Impact`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`200+ downloads (mobile version)`}),`
`,(0,Q.jsx)(t.li,{children:`4,500+ web visits`}),`
`,(0,Q.jsx)(t.li,{children:`Used by international students researching abroad`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Even though simple, it solves a real-world accessibility problem.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What I Learned`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Designing for low-bandwidth environments`}),`
`,(0,Q.jsx)(t.li,{children:`Building effective filtering systems`}),`
`,(0,Q.jsx)(t.li,{children:`Structuring real-world datasets`}),`
`,(0,Q.jsx)(t.li,{children:`UX tradeoffs between mobile vs web`}),`
`,(0,Q.jsx)(t.li,{children:`Iterating based on deployment constraints`}),`
`,(0,Q.jsx)(t.li,{children:`Accessibility-focused product design`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Future Improvements`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Scholarship & GPA-based filtering`}),`
`,(0,Q.jsx)(t.li,{children:`University comparison tool`}),`
`,(0,Q.jsx)(t.li,{children:`Backend CMS for dynamic updates`}),`
`,(0,Q.jsx)(t.li,{children:`Personalized recommendations`}),`
`,(0,Q.jsx)(t.li,{children:`Multi-country expansion`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Why This Project Matters`}),`
`,(0,Q.jsx)(t.p,{children:`AmericaBound is not just a technical project.`}),`
`,(0,Q.jsx)(t.p,{children:`It is a response to a real problem:`}),`
`,(0,Q.jsxs)(t.blockquote,{children:[`
`,(0,Q.jsx)(t.p,{children:`International students struggling to access clear, structured, and reliable university information.`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`The goal is to make education research:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`simpler`}),`
`,(0,Q.jsx)(t.li,{children:`faster`}),`
`,(0,Q.jsx)(t.li,{children:`more transparent`}),`
`,(0,Q.jsx)(t.li,{children:`more accessible globally`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Live Site`}),`
`,(0,Q.jsx)(t.p,{children:`https://americabound.org`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`This project demonstrates:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`React frontend development`}),`
`,(0,Q.jsx)(t.li,{children:`Data filtering systems`}),`
`,(0,Q.jsx)(t.li,{children:`UX design for constrained environments`}),`
`,(0,Q.jsx)(t.li,{children:`Local storage persistence`}),`
`,(0,Q.jsx)(t.li,{children:`Product thinking beyond code`}),`
`]})]})}function Vp(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Bp,{...e})}):Bp(e)}var Hp={id:`americabound`,title:`AmericaBound`,description:`A lightweight, filterable university discovery platform for international students to find affordable U.S. universities.`,tech:[`React`,`JavaScript`,`Local Storage`,`CSS`,`Data Filtering`,`UX Design`],github:`https://github.com/princekrazy/americaboundsite`,live:`https://americabound.org`,featured:!0,content:Vp};function Up(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`Shona AI Translator (Frontend)`}),`
`,(0,Q.jsxs)(t.p,{children:[`A modern AI-powered language translation frontend built with `,(0,Q.jsx)(t.strong,{children:`Next.js`}),`, designed to translate English text into `,(0,Q.jsx)(t.strong,{children:`Shona`}),` using a FastAPI backend.`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Live Demo`}),`
`,(0,Q.jsx)(t.p,{children:`https://shona-frontend.vercel.app/`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`This application provides a clean, chat-style interface for interacting with an AI translation system.`}),`
`,(0,Q.jsx)(t.p,{children:`It focuses on:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Simple user experience`}),`
`,(0,Q.jsx)(t.li,{children:`Fast real-time translation`}),`
`,(0,Q.jsx)(t.li,{children:`Clean conversational UI`}),`
`,(0,Q.jsx)(t.li,{children:`Seamless backend communication`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Chat-Style Translation UI`}),`
`,(0,Q.jsx)(t.p,{children:`Users interact with the translator like a chat system:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Input English text`}),`
`,(0,Q.jsx)(t.li,{children:`Receive Shona translation instantly`}),`
`,(0,Q.jsx)(t.li,{children:`Clean conversational layout`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Real-Time API Communication`}),`
`,(0,Q.jsx)(t.p,{children:`The frontend communicates directly with a FastAPI backend to generate translations.`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Low-latency requests`}),`
`,(0,Q.jsx)(t.li,{children:`Instant response rendering`}),`
`,(0,Q.jsx)(t.li,{children:`Efficient fetch handling`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Translation History Sidebar`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Stores previous translations`}),`
`,(0,Q.jsx)(t.li,{children:`Allows users to revisit past queries`}),`
`,(0,Q.jsx)(t.li,{children:`Improves usability for repeated translations`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Copy to Clipboard`}),`
`,(0,Q.jsx)(t.p,{children:`Users can easily copy translated text with one click.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Responsive Design`}),`
`,(0,Q.jsx)(t.p,{children:`Optimized for:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Mobile devices`}),`
`,(0,Q.jsx)(t.li,{children:`Tablets`}),`
`,(0,Q.jsx)(t.li,{children:`Desktop screens`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Ensures smooth experience across all platforms.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Next.js (React framework)`}),`
`,(0,Q.jsx)(t.li,{children:`JavaScript (ES6+)`}),`
`,(0,Q.jsx)(t.li,{children:`Tailwind CSS`}),`
`,(0,Q.jsx)(t.li,{children:`Fetch API`}),`
`,(0,Q.jsx)(t.li,{children:`REST API integration`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Backend Integration`}),`
`,(0,Q.jsxs)(t.p,{children:[`This frontend connects to a `,(0,Q.jsx)(t.strong,{children:`FastAPI backend`}),`:`]}),`
`,(0,Q.jsx)(t.p,{children:`https://shona-translation-ai-4p67.onrender.com`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`API Endpoints`}),`
`,(0,Q.jsx)(t.h3,{children:`Translate Text`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`POST /translate
`})}),`
`,(0,Q.jsx)(t.h3,{children:`Fetch History`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`GET /history
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`️ Environment Configuration`}),`
`,(0,Q.jsx)(t.p,{children:`Update API base URL depending on environment:`}),`
`,(0,Q.jsx)(t.h3,{children:`Local Development`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`http://127.0.0.1:8000
`})}),`
`,(0,Q.jsx)(t.h3,{children:`Production`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`https://shona-translation-ai-4p67.onrender.com
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Running Locally`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`npm install\r
npm run dev
`})}),`
`,(0,Q.jsx)(t.p,{children:`App runs at:`}),`
`,(0,Q.jsx)(t.p,{children:`http://localhost:3000`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Build for Production`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`npm run build\r
npm run start
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What This Project Demonstrates`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Frontend API integration`}),`
`,(0,Q.jsx)(t.li,{children:`Chat-style UI design`}),`
`,(0,Q.jsx)(t.li,{children:`State management for conversation history`}),`
`,(0,Q.jsx)(t.li,{children:`Backend communication patterns`}),`
`,(0,Q.jsx)(t.li,{children:`UX-focused interface design`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time data rendering`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Key Strengths`}),`
`,(0,Q.jsx)(t.p,{children:`This project highlights:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Clean conversational UI design`}),`
`,(0,Q.jsx)(t.li,{children:`Fast API communication`}),`
`,(0,Q.jsx)(t.li,{children:`Practical AI integration`}),`
`,(0,Q.jsx)(t.li,{children:`Simple but effective UX patterns`}),`
`,(0,Q.jsx)(t.li,{children:`Real-world language processing application`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Impact`}),`
`,(0,Q.jsx)(t.p,{children:`This project demonstrates how AI tools can be used to:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Bridge language barriers`}),`
`,(0,Q.jsx)(t.li,{children:`Support underrepresented languages like Shona`}),`
`,(0,Q.jsx)(t.li,{children:`Provide accessible translation tools through the web`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`Shona AI Translator is a lightweight, AI-powered frontend that demonstrates:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Next.js development`}),`
`,(0,Q.jsx)(t.li,{children:`API integration`}),`
`,(0,Q.jsx)(t.li,{children:`Chat-based UI design`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time translation workflows`}),`
`,(0,Q.jsx)(t.li,{children:`Practical AI application in language tools`}),`
`]})]})}function Wp(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Up,{...e})}):Up(e)}var Gp={id:`shona-ai-translator`,title:`Shona AI Translator (Frontend)`,description:`A modern AI-powered translation frontend built with Next.js that translates English into Shona using a FastAPI backend.`,tech:[`Next.js`,`React`,`JavaScript`,`Tailwind CSS`,`Fetch API`,`UX Design`],github:`https://github.com/princekrazy/shona-frontend`,live:`https://shona-frontend.vercel.app/`,featured:!0,content:Wp};function Kp(e){let t={br:`br`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`Shona AI Translator (Backend)`}),`
`,(0,Q.jsx)(t.p,{children:`A FastAPI backend that powers an AI-based translation system converting English to Shona.`}),`
`,(0,Q.jsx)(t.p,{children:`It handles translation requests, stores user history, and provides a clean REST API for frontend integration.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Live API`}),`
`,(0,Q.jsx)(t.p,{children:`https://shona-translation-ai-4p67.onrender.com`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`REST API for Translation`}),`
`,(0,Q.jsx)(t.p,{children:`Provides a simple endpoint for translating text from English to Shona.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Translation History Storage`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsxs)(t.li,{children:[`Stores translations in `,(0,Q.jsx)(t.strong,{children:`SQLite`})]}),`
`,(0,Q.jsx)(t.li,{children:`Keeps record of all user requests`}),`
`,(0,Q.jsx)(t.li,{children:`Enables history retrieval for frontend UI`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Clean Modular Architecture`}),`
`,(0,Q.jsx)(t.p,{children:`The backend is structured for scalability and maintainability.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`CORS Enabled`}),`
`,(0,Q.jsx)(t.p,{children:`Allows secure communication with frontend applications.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Lightweight & Fast`}),`
`,(0,Q.jsx)(t.p,{children:`Built to be minimal, fast, and easy to deploy.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`FastAPI`}),`
`,(0,Q.jsx)(t.li,{children:`Python`}),`
`,(0,Q.jsx)(t.li,{children:`SQLAlchemy`}),`
`,(0,Q.jsx)(t.li,{children:`SQLite`}),`
`,(0,Q.jsx)(t.li,{children:`deep-translator (Google Translate wrapper)`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`API Endpoints`}),`
`,(0,Q.jsx)(t.h2,{children:`Translate Text`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`POST /translate
`})}),`
`,(0,Q.jsx)(t.h3,{children:`Request`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-json`,children:`{\r
  "text": "Hello, how are you?"\r
}
`})}),`
`,(0,Q.jsx)(t.h3,{children:`Response`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-json`,children:`{\r
  "id": 1,\r
  "original": "Hello, how are you?",\r
  "translation": "Mhoroi, makadini"\r
}
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Get History`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`GET /history
`})}),`
`,(0,Q.jsx)(t.p,{children:`Returns a list of previously translated texts.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Architecture`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`Frontend (Next.js)\r
        ↓\r
FastAPI Backend\r
        ↓\r
Translation Service (deep-translator / Google Translate)\r
        ↓\r
SQLite Database
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Run Locally`}),`
`,(0,Q.jsx)(t.h2,{children:`1. Create virtual environment`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`python -m venv venv\r
venv\\Scripts\\activate   # Windows
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`2. Install dependencies`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`pip install -r requirements.txt
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`3. Start server`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`uvicorn main:app --reload
`})}),`
`,(0,Q.jsx)(t.p,{children:`Server runs at:`}),`
`,(0,Q.jsx)(t.p,{children:`http://127.0.0.1:8000`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Requirements`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`fastapi\r
uvicorn\r
sqlalchemy\r
pydantic\r
deep-translator
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`CORS Configuration`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-python`,children:`CORSMiddleware(\r
    allow_origins=["*"]\r
)
`})}),`
`,(0,Q.jsx)(t.p,{children:`This enables frontend access during development and production.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What This Project Demonstrates`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Backend API development with FastAPI`}),`
`,(0,Q.jsx)(t.li,{children:`RESTful architecture design`}),`
`,(0,Q.jsx)(t.li,{children:`Database integration (SQLite)`}),`
`,(0,Q.jsx)(t.li,{children:`External API integration (translation service)`}),`
`,(0,Q.jsx)(t.li,{children:`CORS configuration for frontend apps`}),`
`,(0,Q.jsx)(t.li,{children:`Clean backend structuring`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`System Flow`}),`
`,(0,Q.jsxs)(t.ol,{children:[`
`,(0,Q.jsx)(t.li,{children:`Frontend sends text input`}),`
`,(0,Q.jsx)(t.li,{children:`FastAPI receives request`}),`
`,(0,Q.jsx)(t.li,{children:`Text is translated via deep-translator`}),`
`,(0,Q.jsx)(t.li,{children:`Result is stored in SQLite`}),`
`,(0,Q.jsx)(t.li,{children:`Response is returned to frontend`}),`
`,(0,Q.jsx)(t.li,{children:`History can be fetched anytime`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Purpose`}),`
`,(0,Q.jsx)(t.p,{children:`This backend was built to support a practical AI translation tool aimed at:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Improving access to African language tools`}),`
`,(0,Q.jsx)(t.li,{children:`Demonstrating real-world AI integration`}),`
`,(0,Q.jsx)(t.li,{children:`Supporting frontend-backend full-stack architecture`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Author`}),`
`,(0,Q.jsxs)(t.p,{children:[`Prince (you)`,(0,Q.jsx)(t.br,{}),`
`,`Full Stack Developer | AI Enthusiast`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`This backend demonstrates:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`API design with FastAPI`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time request handling`}),`
`,(0,Q.jsx)(t.li,{children:`Database persistence`}),`
`,(0,Q.jsx)(t.li,{children:`External service integration`}),`
`,(0,Q.jsx)(t.li,{children:`Full-stack system architecture`}),`
`]})]})}function qp(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Kp,{...e})}):Kp(e)}var Jp={id:`shona-ai-translator-backend`,title:`Shona AI Translator (Backend)`,description:`A FastAPI backend powering an AI-based English → Shona translation system with SQLite storage and REST API architecture.`,tech:[`FastAPI`,`Python`,`SQLAlchemy`,`SQLite`,`REST API`,`CORS`,`Deep Translator`],github:`https://github.com/princekrazy/shona-translation-ai`,live:`https://shona-translation-ai-4p67.onrender.com`,featured:!1,content:qp};function Yp(e){let t={code:`code`,h1:`h1`,h2:`h2`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`Vault Manager Desktop`}),`
`,(0,Q.jsxs)(t.p,{children:[`A desktop cash vault management application built with `,(0,Q.jsx)(t.strong,{children:`React, Tauri, Rust, and SQLite`}),`.`]}),`
`,(0,Q.jsx)(t.p,{children:`Vault Manager is designed for secure offline financial tracking, including deposits, withdrawals, ledger management, and automated reporting.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`This application runs entirely on the user's machine with no internet dependency.`}),`
`,(0,Q.jsx)(t.p,{children:`It provides a complete system for:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Cash tracking`}),`
`,(0,Q.jsx)(t.li,{children:`Transaction logging`}),`
`,(0,Q.jsx)(t.li,{children:`Balance calculation`}),`
`,(0,Q.jsx)(t.li,{children:`Report generation`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Deposits`}),`
`,(0,Q.jsx)(t.p,{children:`Users can record incoming cash:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Depositor name`}),`
`,(0,Q.jsx)(t.li,{children:`Amount`}),`
`,(0,Q.jsx)(t.li,{children:`Notes`}),`
`,(0,Q.jsx)(t.li,{children:`Manual date selection`}),`
`,(0,Q.jsx)(t.li,{children:`Auto-suggestions from previous entries`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Withdrawals`}),`
`,(0,Q.jsx)(t.p,{children:`Users can record outgoing cash:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Recipient name`}),`
`,(0,Q.jsx)(t.li,{children:`Amount`}),`
`,(0,Q.jsx)(t.li,{children:`Notes`}),`
`,(0,Q.jsx)(t.li,{children:`Manual date selection`}),`
`,(0,Q.jsx)(t.li,{children:`Auto-suggestions from previous entries`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Ledger System`}),`
`,(0,Q.jsx)(t.p,{children:`A full transaction history view:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`View all transactions`}),`
`,(0,Q.jsx)(t.li,{children:`Edit entries`}),`
`,(0,Q.jsx)(t.li,{children:`Delete entries`}),`
`,(0,Q.jsx)(t.li,{children:`Sort by newest first`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Filtering System`}),`
`,(0,Q.jsx)(t.p,{children:`Advanced filtering options:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Filter by name`}),`
`,(0,Q.jsx)(t.li,{children:`Minimum amount`}),`
`,(0,Q.jsx)(t.li,{children:`Maximum amount`}),`
`,(0,Q.jsx)(t.li,{children:`Start date`}),`
`,(0,Q.jsx)(t.li,{children:`End date`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Balance Dashboard`}),`
`,(0,Q.jsx)(t.p,{children:`Automatically calculates:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Total Deposits`}),`
`,(0,Q.jsx)(t.li,{children:`Total Withdrawals`}),`
`,(0,Q.jsx)(t.li,{children:`Net Balance`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Formula:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`Net Balance = Total Deposits - Total Withdrawals
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Reporting`}),`
`,(0,Q.jsx)(t.p,{children:`Export financial data:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Excel export (SheetJS)`}),`
`,(0,Q.jsx)(t.li,{children:`PDF export (jsPDF)`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Offline-First Design`}),`
`,(0,Q.jsx)(t.p,{children:`Vault Manager operates completely offline:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`No internet required`}),`
`,(0,Q.jsx)(t.li,{children:`No cloud storage`}),`
`,(0,Q.jsx)(t.li,{children:`No external servers`}),`
`,(0,Q.jsx)(t.li,{children:`Fully local SQLite database`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsx)(t.h2,{children:`Frontend`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`React`}),`
`,(0,Q.jsx)(t.li,{children:`Vite`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Desktop Framework`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Tauri`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Backend Layer`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Rust`}),`
`,(0,Q.jsx)(t.li,{children:`rusqlite`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Database`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`SQLite`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Reporting`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`SheetJS (Excel export)`}),`
`,(0,Q.jsx)(t.li,{children:`jsPDF (PDF export)`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Project Structure`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`VaultManager/\r
│\r
├── src/\r
│   ├── pages/\r
│   │   ├── DepositPage.jsx\r
│   │   ├── WithdrawalPage.jsx\r
│   │   └── LedgerPage.jsx\r
│   │\r
│   ├── components/\r
│   │   └── BalanceCard.jsx\r
│   │\r
│   └── App.jsx\r
│\r
├── src-tauri/\r
│   ├── src/\r
│   │   ├── main.rs\r
│   │   └── db.rs\r
│   │\r
│   ├── Cargo.toml\r
│   └── tauri.conf.json\r
│\r
└── package.json
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Database Schema`}),`
`,(0,Q.jsx)(t.h2,{children:`Transactions Table`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-sql`,children:`CREATE TABLE transactions (\r
    id INTEGER PRIMARY KEY AUTOINCREMENT,\r
    type TEXT NOT NULL,\r
    name TEXT NOT NULL,\r
    amount REAL NOT NULL,\r
    note TEXT,\r
    transaction_date TEXT NOT NULL\r
);
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Example Transaction`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-json`,children:`{\r
  "id": 1,\r
  "type": "deposit",\r
  "name": "John Doe",\r
  "amount": 500.0,\r
  "note": "Cash deposit",\r
  "transaction_date": "2026-06-23"\r
}
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`️ Available Operations`}),`
`,(0,Q.jsx)(t.h2,{children:`Add Deposit`}),`
`,(0,Q.jsx)(t.p,{children:`Stores:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Type`}),`
`,(0,Q.jsx)(t.li,{children:`Name`}),`
`,(0,Q.jsx)(t.li,{children:`Amount`}),`
`,(0,Q.jsx)(t.li,{children:`Note`}),`
`,(0,Q.jsx)(t.li,{children:`Transaction date`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Add Withdrawal`}),`
`,(0,Q.jsx)(t.p,{children:`Stores:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Type`}),`
`,(0,Q.jsx)(t.li,{children:`Name`}),`
`,(0,Q.jsx)(t.li,{children:`Amount`}),`
`,(0,Q.jsx)(t.li,{children:`Note`}),`
`,(0,Q.jsx)(t.li,{children:`Transaction date`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`️ Edit Transaction`}),`
`,(0,Q.jsx)(t.p,{children:`Allows updates to:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Name`}),`
`,(0,Q.jsx)(t.li,{children:`Amount`}),`
`,(0,Q.jsx)(t.li,{children:`Note`}),`
`,(0,Q.jsx)(t.li,{children:`Date`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Delete Transaction`}),`
`,(0,Q.jsx)(t.p,{children:`Removes entries permanently from the ledger.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Architecture`}),`
`,(0,Q.jsx)(t.p,{children:`Vault Manager is built with a hybrid desktop architecture:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`React UI\r
   ↓\r
Tauri Bridge\r
   ↓\r
Rust Backend (db logic)\r
   ↓\r
SQLite Local Database
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Data Storage`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`All data is stored locally in SQLite`}),`
`,(0,Q.jsx)(t.li,{children:`No cloud sync`}),`
`,(0,Q.jsx)(t.li,{children:`No external communication`}),`
`,(0,Q.jsx)(t.li,{children:`Fully offline-first system`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Development Setup`}),`
`,(0,Q.jsx)(t.h2,{children:`Prerequisites`}),`
`,(0,Q.jsx)(t.p,{children:`Install:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Node.js`}),`
`,(0,Q.jsx)(t.li,{children:`Rust`}),`
`,(0,Q.jsx)(t.li,{children:`Microsoft C++ Build Tools`}),`
`,(0,Q.jsx)(t.li,{children:`Tauri CLI`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Install dependencies`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`npm install
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Run development app`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`npm run tauri dev
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Build production app`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`npm run tauri build
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Output locations`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`src-tauri/target/release/\r
src-tauri/target/release/bundle/
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Future Enhancements`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`PIN protection`}),`
`,(0,Q.jsx)(t.li,{children:`Multi-user support`}),`
`,(0,Q.jsx)(t.li,{children:`Audit logs`}),`
`,(0,Q.jsx)(t.li,{children:`Automatic backups`}),`
`,(0,Q.jsx)(t.li,{children:`Monthly reports`}),`
`,(0,Q.jsx)(t.li,{children:`Analytics dashboard`}),`
`,(0,Q.jsx)(t.li,{children:`Search improvements`}),`
`,(0,Q.jsx)(t.li,{children:`Multi-vault system`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What This Project Demonstrates`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Desktop application development`}),`
`,(0,Q.jsx)(t.li,{children:`Full-stack Rust + React integration`}),`
`,(0,Q.jsx)(t.li,{children:`Offline-first architecture`}),`
`,(0,Q.jsx)(t.li,{children:`Local database design`}),`
`,(0,Q.jsx)(t.li,{children:`Financial data modeling`}),`
`,(0,Q.jsx)(t.li,{children:`Cross-platform desktop engineering`}),`
`,(0,Q.jsx)(t.li,{children:`Secure data handling patterns`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`Vault Manager Desktop demonstrates a production-grade offline financial system with:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Desktop app architecture (Tauri)`}),`
`,(0,Q.jsx)(t.li,{children:`Rust backend logic`}),`
`,(0,Q.jsx)(t.li,{children:`Local SQLite persistence`}),`
`,(0,Q.jsx)(t.li,{children:`React UI system`}),`
`,(0,Q.jsx)(t.li,{children:`Reporting & export capabilities`}),`
`]})]})}function Xp(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Yp,{...e})}):Yp(e)}var Zp={id:`vault-manager-desktop`,title:`Vault Manager Desktop`,description:`A cross-platform desktop cash vault management system built with React, Tauri, Rust, and SQLite for offline financial tracking and reporting.`,tech:[`React`,`Vite`,`Tauri`,`Rust`,`SQLite`,`Rusqlite`,`SheetJS`,`jsPDF`],github:`https://github.com/princekrazy/bankapp`,live:null,featured:!0,content:Xp};function Qp(e){let t={code:`code`,h1:`h1`,h2:`h2`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`Vault App`}),`
`,(0,Q.jsxs)(t.p,{children:[`A personal offline-first vault management and transaction ledger application built with `,(0,Q.jsx)(t.strong,{children:`React, Vite, and IndexedDB`}),`.`]}),`
`,(0,Q.jsxs)(t.p,{children:[`It is designed as a `,(0,Q.jsx)(t.strong,{children:`Progressive Web App (PWA)`}),` that runs seamlessly on iPad, Android, and desktop devices without requiring a backend.`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`Vault App provides a lightweight, fully offline financial tracking system with:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Transaction ledger management`}),`
`,(0,Q.jsx)(t.li,{children:`Deposit & withdrawal tracking`}),`
`,(0,Q.jsx)(t.li,{children:`Filtering & search system`}),`
`,(0,Q.jsx)(t.li,{children:`Exportable financial reports`}),`
`,(0,Q.jsx)(t.li,{children:`PWA installability`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Ledger System`}),`
`,(0,Q.jsx)(t.p,{children:`A unified ledger for all transactions:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`View all deposits and withdrawals`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time balance calculation`}),`
`,(0,Q.jsx)(t.li,{children:`Separate tracking of income and expenses`}),`
`,(0,Q.jsxs)(t.li,{children:[`Structured transaction records including:`,`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Name`}),`
`,(0,Q.jsx)(t.li,{children:`Amount`}),`
`,(0,Q.jsx)(t.li,{children:`Note`}),`
`,(0,Q.jsx)(t.li,{children:`Date`}),`
`]}),`
`]}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Deposit & Withdrawal System`}),`
`,(0,Q.jsx)(t.p,{children:`Users can quickly add financial entries:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Instant form submission`}),`
`,(0,Q.jsx)(t.li,{children:`Smart name autocomplete suggestions`}),`
`,(0,Q.jsx)(t.li,{children:`Optimized for speed and simplicity`}),`
`,(0,Q.jsx)(t.li,{children:`Minimal interaction required`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Filtering System`}),`
`,(0,Q.jsx)(t.p,{children:`Advanced filtering capabilities:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Search by name (case-insensitive)`}),`
`,(0,Q.jsx)(t.li,{children:`Search by note (case-insensitive)`}),`
`,(0,Q.jsxs)(t.li,{children:[`Filter by:`,`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Minimum amount`}),`
`,(0,Q.jsx)(t.li,{children:`Maximum amount`}),`
`,(0,Q.jsx)(t.li,{children:`Date range`}),`
`]}),`
`]}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Filters apply consistently across:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`UI ledger view`}),`
`,(0,Q.jsx)(t.li,{children:`Exported Excel files`}),`
`,(0,Q.jsx)(t.li,{children:`Exported PDF reports`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`️ Edit Transactions`}),`
`,(0,Q.jsx)(t.p,{children:`Users can:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Edit any existing transaction`}),`
`,(0,Q.jsx)(t.li,{children:`Fix mistakes without deleting records`}),`
`,(0,Q.jsx)(t.li,{children:`See instant updates in the ledger`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Export System`}),`
`,(0,Q.jsx)(t.p,{children:`Export financial data into professional formats:`}),`
`,(0,Q.jsx)(t.h2,{children:`Supported formats`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Excel (.xlsx with styling)`}),`
`,(0,Q.jsx)(t.li,{children:`PDF (table-based layout)`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Export includes:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Table headers (formatted)`}),`
`,(0,Q.jsx)(t.li,{children:`Clean structured rows`}),`
`,(0,Q.jsx)(t.li,{children:`Filtered dataset only`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Progressive Web App (PWA)`}),`
`,(0,Q.jsx)(t.p,{children:`Vault App runs as a fully installable PWA:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Install on iPad, iPhone, Android, and desktop`}),`
`,(0,Q.jsx)(t.li,{children:`Offline functionality via IndexedDB`}),`
`,(0,Q.jsx)(t.li,{children:`Native app-like experience`}),`
`,(0,Q.jsx)(t.li,{children:`No App Store or Play Store required`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`React`}),`
`,(0,Q.jsx)(t.li,{children:`Vite`}),`
`,(0,Q.jsx)(t.li,{children:`IndexedDB (Dexie)`}),`
`,(0,Q.jsx)(t.li,{children:`XLSX`}),`
`,(0,Q.jsx)(t.li,{children:`jsPDF + autoTable`}),`
`,(0,Q.jsx)(t.li,{children:`vite-plugin-pwa`}),`
`,(0,Q.jsx)(t.li,{children:`GitHub Pages`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Storage System`}),`
`,(0,Q.jsxs)(t.p,{children:[`All data is stored locally using `,(0,Q.jsx)(t.strong,{children:`IndexedDB`}),`:`]}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`No backend required`}),`
`,(0,Q.jsx)(t.li,{children:`No cloud storage`}),`
`,(0,Q.jsx)(t.li,{children:`Fully offline-first architecture`}),`
`,(0,Q.jsx)(t.li,{children:`Fast local reads/writes`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Deployment`}),`
`,(0,Q.jsx)(t.p,{children:`Hosted on GitHub Pages:`}),`
`,(0,Q.jsx)(t.p,{children:`https://princekrazy.github.io/vault-app/`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`️ Development Setup`}),`
`,(0,Q.jsx)(t.h2,{children:`1. Clone repository`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`git clone https://github.com/princekrazy/vault-app.git\r
cd vault-app
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`2. Install dependencies`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`npm install
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`3. Run locally`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`npm run dev
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`4. Build production version`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`npm run build
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`5. Deploy to GitHub Pages`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-bash`,children:`npm run deploy
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Install as App (PWA)`}),`
`,(0,Q.jsx)(t.h2,{children:`iOS (iPad / iPhone)`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Open in Safari`}),`
`,(0,Q.jsx)(t.li,{children:`Tap Share button`}),`
`,(0,Q.jsxs)(t.li,{children:[`Select `,(0,Q.jsx)(t.strong,{children:`Add to Home Screen`})]}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Android`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Open in Chrome`}),`
`,(0,Q.jsxs)(t.li,{children:[`Tap `,(0,Q.jsx)(t.strong,{children:`Install App`})]}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Project Structure`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`src/\r
├── pages/\r
│   ├── Ledger.jsx\r
│   ├── Deposit.jsx\r
│   ├── Withdraw.jsx\r
│\r
├── db/\r
│   └── transactions.js\r
│\r
├── utils/\r
│   ├── exportExcel.js\r
│   ├── exportPDF.js\r
│\r
├── App.jsx\r
└── main.jsx
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Privacy`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`No backend`}),`
`,(0,Q.jsx)(t.li,{children:`No tracking`}),`
`,(0,Q.jsx)(t.li,{children:`No external database`}),`
`,(0,Q.jsx)(t.li,{children:`Fully offline-capable`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`All user data stays on the device.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What This Project Demonstrates`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Progressive Web App development`}),`
`,(0,Q.jsx)(t.li,{children:`Offline-first architecture design`}),`
`,(0,Q.jsx)(t.li,{children:`IndexedDB data persistence`}),`
`,(0,Q.jsx)(t.li,{children:`Financial ledger system design`}),`
`,(0,Q.jsx)(t.li,{children:`Export systems (Excel & PDF)`}),`
`,(0,Q.jsx)(t.li,{children:`Mobile-first UX engineering`}),`
`,(0,Q.jsx)(t.li,{children:`Performance optimization for low-resource devices`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`Vault App demonstrates a production-quality offline financial system featuring:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`React + Vite frontend architecture`}),`
`,(0,Q.jsx)(t.li,{children:`IndexedDB local storage`}),`
`,(0,Q.jsx)(t.li,{children:`PWA installability`}),`
`,(0,Q.jsx)(t.li,{children:`Exportable financial reports`}),`
`,(0,Q.jsx)(t.li,{children:`Fully backendless design`}),`
`]})]})}function $p(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Qp,{...e})}):Qp(e)}var em={id:`vault-app`,title:`Vault App`,description:`An offline-first Progressive Web App for personal finance tracking using React, IndexedDB, and exportable reports (Excel/PDF).`,tech:[`React`,`Vite`,`IndexedDB`,`Dexie`,`PWA`,`jsPDF`,`XLSX`,`GitHub Pages`],github:`https://github.com/princekrazy/vault-app`,live:`https://princekrazy.github.io/vault-app/`,featured:!0,content:$p};function tm(e){let t={blockquote:`blockquote`,h1:`h1`,h2:`h2`,hr:`hr`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`The Empty Library`}),`
`,(0,Q.jsx)(t.p,{children:`An interactive React-based simulation game that explores the real-world consequences of book banning in schools.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`The Empty Library is an interactive decision-based simulation where the player acts as a school administrator making choices about whether to ban or keep challenged books.`}),`
`,(0,Q.jsx)(t.p,{children:`Each decision influences:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`School environment`}),`
`,(0,Q.jsx)(t.li,{children:`Community reaction`}),`
`,(0,Q.jsx)(t.li,{children:`Narrative outcome`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`The goal is to simulate how policy decisions can have unintended consequences.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Motivation`}),`
`,(0,Q.jsx)(t.p,{children:`This project was originally created as a classroom assignment focused on raising awareness about book banning in schools.`}),`
`,(0,Q.jsx)(t.p,{children:`Instead of writing a traditional essay, I chose to:`}),`
`,(0,Q.jsxs)(t.blockquote,{children:[`
`,(0,Q.jsx)(t.p,{children:`Build an interactive simulation using React.`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`The goal was to communicate the topic in a more engaging and experiential way.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Core Idea`}),`
`,(0,Q.jsx)(t.p,{children:`Rather than explaining book banning through text, the project allows users to:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Make decisions`}),`
`,(0,Q.jsx)(t.li,{children:`Experience consequences`}),`
`,(0,Q.jsx)(t.li,{children:`Observe system-wide effects`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`This transforms an abstract topic into an interactive system.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Built With`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`React (functional components + hooks)`}),`
`,(0,Q.jsx)(t.li,{children:`JavaScript (ES6+)`}),`
`,(0,Q.jsx)(t.li,{children:`CSS (custom styling)`}),`
`,(0,Q.jsx)(t.li,{children:`GitHub Pages (deployment)`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Interactive Decision System`}),`
`,(0,Q.jsx)(t.p,{children:`Players choose whether to:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Ban books`}),`
`,(0,Q.jsx)(t.li,{children:`Keep books`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Each decision affects the simulation outcome.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Book System`}),`
`,(0,Q.jsx)(t.p,{children:`Each book includes:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Themes / tags`}),`
`,(0,Q.jsx)(t.li,{children:`Challenge reasons`}),`
`,(0,Q.jsx)(t.li,{children:`Narrative consequences`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`️ Dynamic Rule System`}),`
`,(0,Q.jsx)(t.p,{children:`Game logic evolves based on decisions:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Banning certain categories affects others`}),`
`,(0,Q.jsx)(t.li,{children:`System responses adapt over time`}),`
`,(0,Q.jsx)(t.li,{children:`Decisions have cumulative impact`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Escalating Consequences`}),`
`,(0,Q.jsx)(t.p,{children:`Player actions can trigger:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Parent complaints`}),`
`,(0,Q.jsx)(t.li,{children:`Community backlash`}),`
`,(0,Q.jsx)(t.li,{children:`School instability`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Multiple Endings`}),`
`,(0,Q.jsx)(t.p,{children:`Different outcomes based on decisions:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`“Empty Library”`}),` → over-banning outcome`]}),`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`“Empty School”`}),` → community collapse`]}),`
`,(0,Q.jsx)(t.li,{children:`Balanced or neutral outcomes depending on choices`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Difficulty Modes`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Short simulation mode`}),`
`,(0,Q.jsx)(t.li,{children:`Full extended simulation mode`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Impact`}),`
`,(0,Q.jsx)(t.p,{children:`Although originally a classroom assignment, the project expanded beyond its initial scope:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`~15 classroom users initially`}),`
`,(0,Q.jsx)(t.li,{children:`Used in academic discussions and seminars`}),`
`,(0,Q.jsx)(t.li,{children:`100+ total users through sharing`}),`
`,(0,Q.jsx)(t.li,{children:`Referenced in educational conversations about book banning`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`My professor even used the simulation in discussions about policy and censorship.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What I Learned`}),`
`,(0,Q.jsx)(t.p,{children:`This project helped me understand:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`How to translate abstract ideas into interactive systems`}),`
`,(0,Q.jsx)(t.li,{children:`State-driven storytelling in React`}),`
`,(0,Q.jsx)(t.li,{children:`Designing meaningful consequence systems`}),`
`,(0,Q.jsx)(t.li,{children:`UX design for decision-based games`}),`
`,(0,Q.jsx)(t.li,{children:`Balancing simplicity with narrative depth`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Future Improvements`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`More branching endings based on decision patterns`}),`
`,(0,Q.jsx)(t.li,{children:`Expanded book dataset`}),`
`,(0,Q.jsx)(t.li,{children:`Improved animations and transitions`}),`
`,(0,Q.jsx)(t.li,{children:`Enhanced UI immersion`}),`
`,(0,Q.jsx)(t.li,{children:`Data visualization of player choices`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Reflection`}),`
`,(0,Q.jsx)(t.p,{children:`The project started as a simple assignment but evolved into something more meaningful.`}),`
`,(0,Q.jsx)(t.p,{children:`It demonstrated that:`}),`
`,(0,Q.jsxs)(t.blockquote,{children:[`
`,(0,Q.jsx)(t.p,{children:`Small technical projects can have real educational and social impact when they connect with real-world issues.`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Live Demo`}),`
`,(0,Q.jsx)(t.p,{children:`https://princekrazy.github.io/TheEmptyLibrary/`}),`
`,(0,Q.jsx)(t.p,{children:`Play the interactive simulation directly in your browser — no installation required.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`The Empty Library demonstrates:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Interactive simulation design`}),`
`,(0,Q.jsx)(t.li,{children:`React-based state systems`}),`
`,(0,Q.jsx)(t.li,{children:`Narrative-driven UX`}),`
`,(0,Q.jsx)(t.li,{children:`Educational game development`}),`
`,(0,Q.jsx)(t.li,{children:`Social issue storytelling through code`}),`
`]})]})}function nm(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(tm,{...e})}):tm(e)}var rm={id:`the-empty-library`,title:`The Empty Library`,description:`An interactive React simulation game exploring the real-world consequences of book banning in schools through decision-based gameplay.`,tech:[`React`,`JavaScript`,`CSS`,`State Management`,`Game Design`,`UX Design`,`GitHub Pages`],github:`https://github.com/princekrazy/TheEmptyLibrary`,live:`https://princekrazy.github.io/TheEmptyLibrary/`,featured:!0,content:nm};function im(e){let t={code:`code`,h1:`h1`,h2:`h2`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`Emoji Sweeper`}),`
`,(0,Q.jsx)(t.p,{children:`A Visual Studio Code extension that removes emoji characters from source code quickly and efficiently.`}),`
`,(0,Q.jsx)(t.p,{children:`It helps clean copied code, enforce formatting standards, and prepare files for production environments.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`Emoji Sweeper provides a simple set of commands to remove emojis from:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Entire files`}),`
`,(0,Q.jsx)(t.li,{children:`Selected text`}),`
`,(0,Q.jsx)(t.li,{children:`Specific line ranges`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`It is designed to be fast, lightweight, and developer-friendly.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Remove Emojis from Whole File`}),`
`,(0,Q.jsx)(t.p,{children:`Cleans the entire active file in one command:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`Remove Emojis: Whole File
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`️ Remove Emojis from Selection`}),`
`,(0,Q.jsx)(t.p,{children:`Only cleans highlighted code:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`Remove Emojis: Selection
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Remove Emojis from Line Range`}),`
`,(0,Q.jsx)(t.p,{children:`Target specific sections of a file:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`Remove Emojis: Line Range
`})}),`
`,(0,Q.jsx)(t.p,{children:`Users specify start and end line numbers.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Lightweight & Fast`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Minimal performance overhead`}),`
`,(0,Q.jsx)(t.li,{children:`Instant text transformation`}),`
`,(0,Q.jsx)(t.li,{children:`No external dependencies`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Built With`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`TypeScript`}),`
`,(0,Q.jsx)(t.li,{children:`Node.js`}),`
`,(0,Q.jsx)(t.li,{children:`Visual Studio Code Extension API`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Project Structure`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`src/\r
│\r
├── commands/\r
│   ├── cleanWholeFile.ts\r
│   ├── cleanSelection.ts\r
│   └── cleanLineRange.ts\r
│\r
├── emojiCleaner.ts\r
│\r
└── extension.ts
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Installation`}),`
`,(0,Q.jsx)(t.h2,{children:`Marketplace Install`}),`
`,(0,Q.jsx)(t.p,{children:`Install directly from the Visual Studio Code Marketplace.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Manual Install (.vsix)`}),`
`,(0,Q.jsxs)(t.ol,{children:[`
`,(0,Q.jsxs)(t.li,{children:[`Download the latest `,(0,Q.jsx)(t.code,{children:`.vsix`}),` file`]}),`
`,(0,Q.jsx)(t.li,{children:`Open Visual Studio Code`}),`
`,(0,Q.jsx)(t.li,{children:`Open Command Palette:`}),`
`]}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`Ctrl + Shift + P
`})}),`
`,(0,Q.jsxs)(t.ol,{start:`4`,children:[`
`,(0,Q.jsx)(t.li,{children:`Run:`}),`
`]}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`Extensions: Install from VSIX...
`})}),`
`,(0,Q.jsxs)(t.ol,{start:`5`,children:[`
`,(0,Q.jsx)(t.li,{children:`Select the downloaded file`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Why I Built This`}),`
`,(0,Q.jsxs)(t.p,{children:[`This project was created to learn the `,(0,Q.jsx)(t.strong,{children:`Visual Studio Code Extension API`}),` while building a practical developer utility.`]}),`
`,(0,Q.jsx)(t.p,{children:`It demonstrates:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Command registration`}),`
`,(0,Q.jsx)(t.li,{children:`Editor text manipulation`}),`
`,(0,Q.jsx)(t.li,{children:`Workspace editing`}),`
`,(0,Q.jsx)(t.li,{children:`User input handling`}),`
`,(0,Q.jsx)(t.li,{children:`TypeScript extension development`}),`
`,(0,Q.jsx)(t.li,{children:`Packaging and publishing extensions`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Use Cases`}),`
`,(0,Q.jsx)(t.p,{children:`Emoji Sweeper is useful when:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Cleaning copied code from documentation or chat tools`}),`
`,(0,Q.jsx)(t.li,{children:`Preparing production-ready files`}),`
`,(0,Q.jsx)(t.li,{children:`Enforcing coding standards`}),`
`,(0,Q.jsx)(t.li,{children:`Removing non-standard characters from codebases`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What I Learned`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`VS Code extension architecture`}),`
`,(0,Q.jsx)(t.li,{children:`Working with the editor API`}),`
`,(0,Q.jsx)(t.li,{children:`Command palette integration`}),`
`,(0,Q.jsx)(t.li,{children:`Text manipulation at scale`}),`
`,(0,Q.jsx)(t.li,{children:`TypeScript-based tooling development`}),`
`,(0,Q.jsx)(t.li,{children:`Packaging extensions for distribution`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Contributing`}),`
`,(0,Q.jsx)(t.p,{children:`Contributions, issues, and suggestions are welcome.`}),`
`,(0,Q.jsx)(t.p,{children:`Developers can improve:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Cleaner regex patterns`}),`
`,(0,Q.jsx)(t.li,{children:`Performance optimizations`}),`
`,(0,Q.jsx)(t.li,{children:`New command types`}),`
`,(0,Q.jsx)(t.li,{children:`UI enhancements`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`License`}),`
`,(0,Q.jsx)(t.p,{children:`MIT License — free to use and modify.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Author`}),`
`,(0,Q.jsx)(t.p,{children:`Prince Kuvenga`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`Emoji Sweeper demonstrates:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`VS Code extension development`}),`
`,(0,Q.jsx)(t.li,{children:`Developer tooling design`}),`
`,(0,Q.jsx)(t.li,{children:`Text processing and editor APIs`}),`
`,(0,Q.jsx)(t.li,{children:`TypeScript engineering`}),`
`,(0,Q.jsx)(t.li,{children:`Practical productivity-focused software`}),`
`]})]})}function am(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(im,{...e})}):im(e)}var om={id:`emoji-sweeper`,title:`Emoji Sweeper (VS Code Extension)`,description:`A Visual Studio Code extension that removes emojis from source code across files, selections, or line ranges for clean production-ready code.`,tech:[`TypeScript`,`Node.js`,`VS Code Extension API`,`Command Palette Integration`,`Text Editor Manipulation`],github:`https://github.com/princekrazy/emoji-cleaner`,live:`https://marketplace.visualstudio.com/items?itemName=princekrazy.emoji-sweeper&ssr=false#review-details`,featured:!0,content:am};function sm(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`PrinceBoard`}),`
`,(0,Q.jsxs)(t.p,{children:[`A modern Kanban-style task management platform inspired by tools like `,(0,Q.jsx)(t.strong,{children:`Linear`}),`, `,(0,Q.jsx)(t.strong,{children:`Asana`}),`, and `,(0,Q.jsx)(t.strong,{children:`Notion`}),`.`]}),`
`,(0,Q.jsx)(t.p,{children:`PrinceBoard helps individuals and teams organize work through drag-and-drop boards, task assignments, labels, comments, and activity tracking while providing secure cloud persistence through Supabase.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Live Demo`}),`
`,(0,Q.jsx)(t.p,{children:`https://princeboard-tau.vercel.app/`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`PrinceBoard is a full-stack project management application built to explore how modern collaboration platforms manage tasks, users, and workflows.`}),`
`,(0,Q.jsx)(t.p,{children:`The application combines a responsive React frontend with Supabase authentication, PostgreSQL storage, and Row Level Security to provide each user with an isolated workspace.`}),`
`,(0,Q.jsx)(t.p,{children:`Rather than simply displaying task cards, PrinceBoard focuses on solving real engineering problems including authentication, authorization, drag-and-drop state synchronization, relational database design, and scalable content management.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Kanban Board`}),`
`,(0,Q.jsx)(t.p,{children:`Organize work visually using an interactive Kanban board.`}),`
`,(0,Q.jsx)(t.p,{children:`Default workflow:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`To Do`}),`
`,(0,Q.jsx)(t.li,{children:`In Progress`}),`
`,(0,Q.jsx)(t.li,{children:`In Review`}),`
`,(0,Q.jsx)(t.li,{children:`Done`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Drag-and-drop task movement`}),`
`,(0,Q.jsx)(t.li,{children:`Persistent task status`}),`
`,(0,Q.jsx)(t.li,{children:`Smooth animations`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time UI updates`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Guest Authentication`}),`
`,(0,Q.jsx)(t.p,{children:`Users can begin using the application immediately.`}),`
`,(0,Q.jsx)(t.p,{children:`Features:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Anonymous authentication`}),`
`,(0,Q.jsx)(t.li,{children:`Automatic workspace creation`}),`
`,(0,Q.jsx)(t.li,{children:`Persistent sessions`}),`
`,(0,Q.jsx)(t.li,{children:`Secure cloud storage`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Supabase Authentication handles account creation without requiring email or password registration.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Row Level Security`}),`
`,(0,Q.jsx)(t.p,{children:`Every user receives an isolated workspace.`}),`
`,(0,Q.jsx)(t.p,{children:`Supabase Row Level Security (RLS) policies ensure:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Users only access their own tasks`}),`
`,(0,Q.jsx)(t.li,{children:`Private workspaces remain secure`}),`
`,(0,Q.jsx)(t.li,{children:`Database-level authorization enforcement`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Task Management`}),`
`,(0,Q.jsx)(t.p,{children:`Each task supports:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Title`}),`
`,(0,Q.jsx)(t.li,{children:`Description`}),`
`,(0,Q.jsx)(t.li,{children:`Priority`}),`
`,(0,Q.jsx)(t.li,{children:`Due date`}),`
`,(0,Q.jsx)(t.li,{children:`Status`}),`
`,(0,Q.jsx)(t.li,{children:`Labels`}),`
`,(0,Q.jsx)(t.li,{children:`Assigned members`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Changes persist automatically through Supabase.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Team Management`}),`
`,(0,Q.jsx)(t.p,{children:`Create collaborative workspaces by adding team members.`}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Member creation`}),`
`,(0,Q.jsx)(t.li,{children:`Avatar color customization`}),`
`,(0,Q.jsx)(t.li,{children:`Task assignments`}),`
`,(0,Q.jsx)(t.li,{children:`Assigned user display on cards`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Labels`}),`
`,(0,Q.jsx)(t.p,{children:`Tasks can be categorized using customizable labels.`}),`
`,(0,Q.jsx)(t.p,{children:`Examples:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Bug`}),`
`,(0,Q.jsx)(t.li,{children:`Feature`}),`
`,(0,Q.jsx)(t.li,{children:`Backend`}),`
`,(0,Q.jsx)(t.li,{children:`UI`}),`
`,(0,Q.jsx)(t.li,{children:`Design`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Labels support:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Multiple assignments`}),`
`,(0,Q.jsx)(t.li,{children:`Color coding`}),`
`,(0,Q.jsx)(t.li,{children:`Task filtering`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Comments`}),`
`,(0,Q.jsx)(t.p,{children:`Each task includes its own discussion thread.`}),`
`,(0,Q.jsx)(t.p,{children:`Users can:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Add comments`}),`
`,(0,Q.jsx)(t.li,{children:`View conversation history`}),`
`,(0,Q.jsx)(t.li,{children:`Track collaboration within individual tasks`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Activity Timeline`}),`
`,(0,Q.jsx)(t.p,{children:`Task history is recorded automatically.`}),`
`,(0,Q.jsx)(t.p,{children:`Examples include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Task created`}),`
`,(0,Q.jsx)(t.li,{children:`Status changed`}),`
`,(0,Q.jsx)(t.li,{children:`Member assigned`}),`
`,(0,Q.jsx)(t.li,{children:`Comment added`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Providing a complete audit trail of project activity.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsx)(t.p,{children:`Frontend`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`React`}),`
`,(0,Q.jsx)(t.li,{children:`TypeScript`}),`
`,(0,Q.jsx)(t.li,{children:`Vite`}),`
`,(0,Q.jsx)(t.li,{children:`Tailwind CSS`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Backend`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Supabase`}),`
`,(0,Q.jsx)(t.li,{children:`PostgreSQL`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Libraries`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`React Router`}),`
`,(0,Q.jsx)(t.li,{children:`dnd-kit`}),`
`,(0,Q.jsx)(t.li,{children:`Zustand (if used)`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Architecture`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`React Frontend\r
       │\r
       ▼\r
React Router\r
       │\r
       ▼\r
Supabase Authentication\r
       │\r
       ▼\r
PostgreSQL Database\r
       │\r
       ▼\r
Row Level Security
`})}),`
`,(0,Q.jsx)(t.p,{children:`The architecture separates presentation, authentication, and persistence while keeping business logic modular and scalable.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`️ Database Design`}),`
`,(0,Q.jsx)(t.p,{children:`PrinceBoard uses a relational PostgreSQL database.`}),`
`,(0,Q.jsx)(t.p,{children:`Core entities include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Users`}),`
`,(0,Q.jsx)(t.li,{children:`Tasks`}),`
`,(0,Q.jsx)(t.li,{children:`Labels`}),`
`,(0,Q.jsx)(t.li,{children:`Team Members`}),`
`,(0,Q.jsx)(t.li,{children:`Comments`}),`
`,(0,Q.jsx)(t.li,{children:`Activity History`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Relationships are maintained through linking tables, enabling many-to-many associations such as task labels and task assignees.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Challenges Solved`}),`
`,(0,Q.jsx)(t.p,{children:`Developing PrinceBoard involved solving several common problems found in collaborative software.`}),`
`,(0,Q.jsx)(t.h3,{children:`Drag-and-Drop Synchronization`}),`
`,(0,Q.jsx)(t.p,{children:`Ensured task movement remained synchronized between UI state and persistent database storage.`}),`
`,(0,Q.jsx)(t.h3,{children:`Secure Multi-Tenant Data`}),`
`,(0,Q.jsx)(t.p,{children:`Implemented Row Level Security to isolate user workspaces and prevent unauthorized data access.`}),`
`,(0,Q.jsx)(t.h3,{children:`Relational Data Modeling`}),`
`,(0,Q.jsx)(t.p,{children:`Designed database relationships supporting labels, assignees, comments, and activity logs while maintaining data consistency.`}),`
`,(0,Q.jsx)(t.h3,{children:`Guest Authentication`}),`
`,(0,Q.jsx)(t.p,{children:`Created a frictionless onboarding experience using anonymous authentication while preserving persistent workspaces.`}),`
`,(0,Q.jsx)(t.h3,{children:`Scalable Content Management`}),`
`,(0,Q.jsx)(t.p,{children:`Separated project metadata and content to simplify future expansion and maintenance.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What This Project Demonstrates`}),`
`,(0,Q.jsx)(t.p,{children:`PrinceBoard showcases experience in:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Full-stack web development`}),`
`,(0,Q.jsx)(t.li,{children:`Authentication systems`}),`
`,(0,Q.jsx)(t.li,{children:`Authorization with Row Level Security`}),`
`,(0,Q.jsx)(t.li,{children:`PostgreSQL relational database design`}),`
`,(0,Q.jsx)(t.li,{children:`Modern React architecture`}),`
`,(0,Q.jsx)(t.li,{children:`Drag-and-drop interfaces`}),`
`,(0,Q.jsx)(t.li,{children:`State management`}),`
`,(0,Q.jsx)(t.li,{children:`CRUD application design`}),`
`,(0,Q.jsx)(t.li,{children:`Team collaboration workflows`}),`
`,(0,Q.jsx)(t.li,{children:`Responsive UI development`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Future Improvements`}),`
`,(0,Q.jsx)(t.p,{children:`Potential enhancements include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Real-time collaboration`}),`
`,(0,Q.jsx)(t.li,{children:`Live notifications`}),`
`,(0,Q.jsx)(t.li,{children:`File attachments`}),`
`,(0,Q.jsx)(t.li,{children:`Workspace invitations`}),`
`,(0,Q.jsx)(t.li,{children:`Calendar view`}),`
`,(0,Q.jsx)(t.li,{children:`Sprint planning`}),`
`,(0,Q.jsx)(t.li,{children:`Markdown task descriptions`}),`
`,(0,Q.jsx)(t.li,{children:`Search across projects`}),`
`,(0,Q.jsx)(t.li,{children:`Dashboard analytics`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Why This Project Matters`}),`
`,(0,Q.jsx)(t.p,{children:`Modern software teams depend on project management platforms to coordinate work efficiently.`}),`
`,(0,Q.jsx)(t.p,{children:`PrinceBoard explores the engineering concepts behind those platforms by implementing authentication, authorization, relational data modeling, and intuitive task management workflows within a production-style application.`}),`
`,(0,Q.jsx)(t.p,{children:`The project demonstrates the ability to design software that is not only functional but also scalable, maintainable, and user-focused.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Key Skills Demonstrated`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`React`}),`
`,(0,Q.jsx)(t.li,{children:`TypeScript`}),`
`,(0,Q.jsx)(t.li,{children:`PostgreSQL`}),`
`,(0,Q.jsx)(t.li,{children:`Supabase`}),`
`,(0,Q.jsx)(t.li,{children:`Authentication`}),`
`,(0,Q.jsx)(t.li,{children:`Row Level Security`}),`
`,(0,Q.jsx)(t.li,{children:`Database Design`}),`
`,(0,Q.jsx)(t.li,{children:`State Management`}),`
`,(0,Q.jsx)(t.li,{children:`Drag-and-Drop Interfaces`}),`
`,(0,Q.jsx)(t.li,{children:`Full-Stack Architecture`}),`
`,(0,Q.jsx)(t.li,{children:`Responsive Design`}),`
`,(0,Q.jsx)(t.li,{children:`CRUD Systems`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`PrinceBoard is a full-stack Kanban project management platform that combines modern React development with secure cloud persistence, relational database design, and collaborative workflows.`}),`
`,(0,Q.jsx)(t.p,{children:`The project demonstrates the engineering principles behind production project management tools while showcasing scalable frontend and backend architecture.`})]})}function cm(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(sm,{...e})}):sm(e)}var lm={id:`princeboard`,title:`PrinceBoard`,description:`A modern Kanban-style project management platform with drag-and-drop task management, team collaboration, and Supabase-powered authentication and persistence.`,tech:[`React`,`TypeScript`,`Vite`,`Tailwind CSS`,`Supabase`,`PostgreSQL`,`Row Level Security`,`React Router`,`dnd-kit`],github:`https://github.com/princekrazy/princeboard`,live:`https://princeboard-tau.vercel.app/`,featured:!0,content:cm};function um(e){let t={code:`code`,h1:`h1`,h2:`h2`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`PrinceBoard Mobile`}),`
`,(0,Q.jsxs)(t.p,{children:[`A modern Kanban-style task management application built with `,(0,Q.jsx)(t.strong,{children:`React Native`}),`, `,(0,Q.jsx)(t.strong,{children:`Expo`}),`, `,(0,Q.jsx)(t.strong,{children:`TypeScript`}),`, and `,(0,Q.jsx)(t.strong,{children:`Supabase`}),`.`]}),`
`,(0,Q.jsx)(t.p,{children:`PrinceBoard Mobile brings the core PrinceBoard project management experience to Android, allowing users to organize tasks, manage teams, and track project activity from anywhere.`}),`
`,(0,Q.jsx)(t.p,{children:`The application focuses on solving real-world mobile development challenges including authentication, database synchronization, relational data modeling, mobile navigation, and secure cloud persistence.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Download`}),`
`,(0,Q.jsx)(t.p,{children:`The latest Android APK is available through the project's release distribution.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsxs)(t.p,{children:[`PrinceBoard Mobile is a mobile-first project management application inspired by tools like `,(0,Q.jsx)(t.strong,{children:`Linear`}),`, `,(0,Q.jsx)(t.strong,{children:`Asana`}),`, and `,(0,Q.jsx)(t.strong,{children:`Notion`}),`.`]}),`
`,(0,Q.jsx)(t.p,{children:`The goal was to create a complete task management experience optimized for mobile devices while maintaining the same secure backend architecture as the web platform.`}),`
`,(0,Q.jsx)(t.p,{children:`Users can create and organize tasks, assign team members, categorize work with labels, communicate through comments, and monitor project activity through a centralized timeline.`}),`
`,(0,Q.jsx)(t.p,{children:`The application uses Supabase as a backend service, providing authentication, PostgreSQL storage, and Row Level Security to ensure every user's workspace remains private.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Kanban Board`}),`
`,(0,Q.jsx)(t.p,{children:`Manage projects visually through a structured Kanban workflow.`}),`
`,(0,Q.jsx)(t.p,{children:`Default columns:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`To Do`}),`
`,(0,Q.jsx)(t.li,{children:`In Progress`}),`
`,(0,Q.jsx)(t.li,{children:`In Review`}),`
`,(0,Q.jsx)(t.li,{children:`Done`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Move tasks between columns`}),`
`,(0,Q.jsx)(t.li,{children:`Persistent task status`}),`
`,(0,Q.jsx)(t.li,{children:`Pull-to-refresh support`}),`
`,(0,Q.jsx)(t.li,{children:`Mobile optimized interactions`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Task Management`}),`
`,(0,Q.jsx)(t.p,{children:`Each task contains important project information.`}),`
`,(0,Q.jsx)(t.p,{children:`Users can:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Create tasks`}),`
`,(0,Q.jsx)(t.li,{children:`Update task status`}),`
`,(0,Q.jsx)(t.li,{children:`Delete tasks`}),`
`,(0,Q.jsx)(t.li,{children:`Add descriptions`}),`
`,(0,Q.jsx)(t.li,{children:`Set priority levels`}),`
`,(0,Q.jsx)(t.li,{children:`Assign due dates`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Priority levels include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Low`}),`
`,(0,Q.jsx)(t.li,{children:`Normal`}),`
`,(0,Q.jsx)(t.li,{children:`High`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Native mobile components are used for features such as date selection to provide a familiar Android experience.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Due Date Tracking`}),`
`,(0,Q.jsx)(t.p,{children:`PrinceBoard Mobile provides visual task deadlines.`}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Overdue task detection`}),`
`,(0,Q.jsx)(t.li,{children:`Upcoming deadline indicators`}),`
`,(0,Q.jsx)(t.li,{children:`Due dates displayed directly on task cards`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`This helps users quickly identify important deadlines while managing projects.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Team Management`}),`
`,(0,Q.jsx)(t.p,{children:`Create and manage project collaborators.`}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Create team members`}),`
`,(0,Q.jsx)(t.li,{children:`Delete team members`}),`
`,(0,Q.jsx)(t.li,{children:`Assign multiple members to tasks`}),`
`,(0,Q.jsx)(t.li,{children:`Display assigned users through avatars`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Labels`}),`
`,(0,Q.jsx)(t.p,{children:`Tasks can be organized using customizable labels.`}),`
`,(0,Q.jsx)(t.p,{children:`Examples:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Bug`}),`
`,(0,Q.jsx)(t.li,{children:`Feature`}),`
`,(0,Q.jsx)(t.li,{children:`Backend`}),`
`,(0,Q.jsx)(t.li,{children:`UI`}),`
`,(0,Q.jsx)(t.li,{children:`Design`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Label functionality includes:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Creating custom labels`}),`
`,(0,Q.jsx)(t.li,{children:`Removing labels`}),`
`,(0,Q.jsx)(t.li,{children:`Assigning multiple labels to tasks`}),`
`,(0,Q.jsx)(t.li,{children:`Color-coded categorization`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Comments`}),`
`,(0,Q.jsx)(t.p,{children:`Every task includes a discussion area.`}),`
`,(0,Q.jsx)(t.p,{children:`Users can:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Add comments`}),`
`,(0,Q.jsx)(t.li,{children:`View previous discussions`}),`
`,(0,Q.jsx)(t.li,{children:`Track conversations chronologically`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`This allows collaboration directly within individual tasks.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Activity Timeline`}),`
`,(0,Q.jsx)(t.p,{children:`The application automatically records important task events.`}),`
`,(0,Q.jsx)(t.p,{children:`Examples:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Task created`}),`
`,(0,Q.jsx)(t.li,{children:`Task status changed`}),`
`,(0,Q.jsx)(t.li,{children:`Members assigned`}),`
`,(0,Q.jsx)(t.li,{children:`Labels updated`}),`
`,(0,Q.jsx)(t.li,{children:`Comments added`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`The activity timeline provides visibility into project changes over time.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Search and Filtering`}),`
`,(0,Q.jsx)(t.p,{children:`Users can quickly find relevant tasks.`}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Search tasks by title`}),`
`,(0,Q.jsx)(t.li,{children:`Filter by priority`}),`
`,(0,Q.jsx)(t.li,{children:`Filter by labels`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Authentication & Security`}),`
`,(0,Q.jsx)(t.p,{children:`PrinceBoard Mobile uses Supabase Authentication with anonymous guest accounts.`}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Instant guest onboarding`}),`
`,(0,Q.jsx)(t.li,{children:`Persistent user sessions`}),`
`,(0,Q.jsx)(t.li,{children:`Secure cloud storage`}),`
`,(0,Q.jsx)(t.li,{children:`User-specific data access`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Supabase Row Level Security policies ensure users can only access their own workspace data.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsx)(t.h2,{children:`Mobile Frontend`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`React Native`}),`
`,(0,Q.jsx)(t.li,{children:`Expo`}),`
`,(0,Q.jsx)(t.li,{children:`TypeScript`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Backend`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Supabase`}),`
`,(0,Q.jsx)(t.li,{children:`PostgreSQL`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`State Management`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Zustand`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Navigation`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`React Navigation`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Application Architecture`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`React Native Application\r
          │\r
          ▼\r
React Navigation\r
          │\r
          ▼\r
Zustand State Management\r
          │\r
          ▼\r
Supabase Authentication\r
          │\r
          ▼\r
PostgreSQL Database\r
          │\r
          ▼\r
Row Level Security
`})})]})}function dm(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(um,{...e})}):um(e)}var fm={id:`princeboard-mobile`,title:`PrinceBoard Mobile`,description:`A modern Kanban-style mobile task management application built with React Native, Expo, TypeScript, and Supabase. Manage projects, tasks, teams, labels, comments, and activity tracking from anywhere.`,tech:[`React Native`,`Expo`,`TypeScript`,`Supabase`,`PostgreSQL`,`Row Level Security`,`Zustand`,`React Navigation`],github:`https://github.com/princekrazy/princeboardmobileapp`,live:`https://github.com/princekrazy/princeboardmobileapp/releases/tag/production`,featured:!0,content:dm};function pm(e){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`Past Paper Helper`}),`
`,(0,Q.jsx)(t.p,{children:`A Chrome extension that instantly links Cambridge IGCSE/CAIE Question Papers (QP) to their corresponding Mark Schemes (MS), removing the need for manual searching.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Why I Built This`}),`
`,(0,Q.jsx)(t.p,{children:`While preparing for Cambridge IGCSE exams, I frequently practiced past papers online.`}),`
`,(0,Q.jsx)(t.p,{children:`A repetitive frustration was switching between:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Question Paper (QP)`}),`
`,(0,Q.jsx)(t.li,{children:`Mark Scheme (MS)`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Even though the URL structure is predictable, I had to manually modify or search for the correct file every time.`}),`
`,(0,Q.jsx)(t.p,{children:`This extension automates that process with a single click or shortcut.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`QP ⇄ MS Toggle`}),`
`,(0,Q.jsx)(t.p,{children:`Automatically detects the current page:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`If viewing a Question Paper → opens Mark Scheme`}),`
`,(0,Q.jsx)(t.li,{children:`If viewing a Mark Scheme → opens Question Paper`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Floating Action Button`}),`
`,(0,Q.jsx)(t.p,{children:`A lightweight UI button appears on supported pages:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Open Mark Scheme`}),`
`,(0,Q.jsx)(t.li,{children:`Open Question Paper`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Designed to stay unobtrusive while studying.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`️ Keyboard Shortcut`}),`
`,(0,Q.jsx)(t.p,{children:`Fast switching without clicking:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`Ctrl + Shift + S
`})}),`
`,(0,Q.jsx)(t.p,{children:`Enables split-study workflow instantly.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Toast Notifications`}),`
`,(0,Q.jsx)(t.p,{children:`Non-intrusive feedback system:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`“Opening Mark Scheme…”`}),`
`,(0,Q.jsx)(t.li,{children:`“Split Mode ON/OFF”`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Provides clarity without interrupting workflow.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`️ How It Works`}),`
`,(0,Q.jsx)(t.p,{children:`The extension uses a simple URL transformation rule:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`qp → ms
`})}),`
`,(0,Q.jsx)(t.h3,{children:`Example`}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Question Paper:`})}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`.../0620_w25_qp_11.pdf
`})}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Mark Scheme:`})}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`.../0620_w25_ms_11.pdf
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.p,{children:`The extension:`}),`
`,(0,Q.jsxs)(t.ol,{children:[`
`,(0,Q.jsx)(t.li,{children:`Detects current URL`}),`
`,(0,Q.jsx)(t.li,{children:`Identifies paper type (QP or MS)`}),`
`,(0,Q.jsx)(t.li,{children:`Generates corresponding link`}),`
`,(0,Q.jsx)(t.li,{children:`Opens target automatically`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`JavaScript (Vanilla)`}),`
`,(0,Q.jsx)(t.li,{children:`Chrome Extensions API (Manifest V3)`}),`
`,(0,Q.jsx)(t.li,{children:`Content Scripts`}),`
`,(0,Q.jsx)(t.li,{children:`DOM Manipulation`}),`
`,(0,Q.jsx)(t.li,{children:`Keyboard Event Handling`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Project Structure`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{children:`past-paper-helper/\r
│\r
├── manifest.json\r
├── content.js\r
└── icons/\r
    ├── icon16.png\r
    ├── icon48.png\r
    └── icon128.png
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Installation (Developer Mode)`}),`
`,(0,Q.jsxs)(t.ol,{children:[`
`,(0,Q.jsx)(t.li,{children:`Clone the repository`}),`
`,(0,Q.jsxs)(t.li,{children:[`Open Chrome → `,(0,Q.jsx)(t.code,{children:`chrome://extensions`})]}),`
`,(0,Q.jsxs)(t.li,{children:[`Enable `,(0,Q.jsx)(t.strong,{children:`Developer Mode`})]}),`
`,(0,Q.jsxs)(t.li,{children:[`Click `,(0,Q.jsx)(t.strong,{children:`Load unpacked`})]}),`
`,(0,Q.jsx)(t.li,{children:`Select project folder`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What I Learned`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Chrome Extension architecture (Manifest V3)`}),`
`,(0,Q.jsx)(t.li,{children:`Content script injection`}),`
`,(0,Q.jsx)(t.li,{children:`DOM manipulation in restricted environments`}),`
`,(0,Q.jsx)(t.li,{children:`Keyboard shortcut handling`}),`
`,(0,Q.jsx)(t.li,{children:`URL parsing and transformation logic`}),`
`,(0,Q.jsx)(t.li,{children:`Building small utility tools with high real-world impact`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Motivation`}),`
`,(0,Q.jsx)(t.p,{children:`Small friction points in daily workflows add up.`}),`
`,(0,Q.jsx)(t.p,{children:`This project was built to eliminate one repetitive step in student study workflows and improve efficiency when practicing past papers.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Future Improvements`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Auto-detect exam boards (CAIE / Edexcel / IB)`}),`
`,(0,Q.jsx)(t.li,{children:`Study session tracking`}),`
`,(0,Q.jsx)(t.li,{children:`Mistake logging system`}),`
`,(0,Q.jsx)(t.li,{children:`Mobile companion version`}),`
`,(0,Q.jsx)(t.li,{children:`Split-screen tab grouping mode`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`License`}),`
`,(0,Q.jsx)(t.p,{children:`MIT License — free to use and modify.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`Past Paper Helper demonstrates:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Chrome extension development (Manifest V3)`}),`
`,(0,Q.jsx)(t.li,{children:`Browser automation workflows`}),`
`,(0,Q.jsx)(t.li,{children:`URL transformation logic`}),`
`,(0,Q.jsx)(t.li,{children:`Productivity-focused tool design`}),`
`,(0,Q.jsx)(t.li,{children:`Lightweight UX engineering`}),`
`]})]})}function mm(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(pm,{...e})}):pm(e)}var hm={id:`past-paper-helper`,title:`Past Paper Helper (Chrome Extension)`,description:`A Chrome extension that instantly links Cambridge IGCSE/CAIE Question Papers to their corresponding Mark Schemes, removing manual searching.`,tech:[`JavaScript`,`Chrome Extensions API`,`Manifest V3`,`Content Scripts`,`DOM Manipulation`,`Keyboard Shortcuts`],github:`https://github.com/princekrazy/past-paper-helper`,live:`https://chromewebstore.google.com/detail/past-paper-helper/ciaejkddcmcalbcpfloaldcnbolgpeol`,featured:!0,content:mm};function gm(e){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`NeuroRun: Gesture Runner`}),`
`,(0,Q.jsx)(t.p,{children:`An AI-powered endless runner where your webcam becomes the controller. Instead of using a keyboard, players control the game through real-time hand gestures detected with computer vision.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Live Demo`}),`
`,(0,Q.jsx)(t.p,{children:`https://princekrazy.itch.io/dino-ai-game`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsxs)(t.p,{children:[`NeuroRun is an experimental game that combines `,(0,Q.jsx)(t.strong,{children:`computer vision`}),`, `,(0,Q.jsx)(t.strong,{children:`machine learning`}),`, and `,(0,Q.jsx)(t.strong,{children:`game development`}),` to create a touchless gaming experience.`]}),`
`,(0,Q.jsx)(t.p,{children:`Using a webcam, the application detects hand gestures in real time and maps them directly to player actions inside the game.`}),`
`,(0,Q.jsx)(t.p,{children:`The result is a complete AI interaction loop where physical movement controls gameplay without requiring a keyboard or controller.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`The Idea`}),`
`,(0,Q.jsx)(t.p,{children:`Traditional games rely on physical controllers.`}),`
`,(0,Q.jsx)(t.p,{children:`NeuroRun explores an alternative interaction model by allowing players to control an endless runner using only hand gestures.`}),`
`,(0,Q.jsx)(t.p,{children:`The webcam continuously tracks the player's hand and translates recognized gestures into game actions with minimal latency.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Real-Time Hand Tracking`}),`
`,(0,Q.jsxs)(t.p,{children:[`The application captures live webcam footage and detects hand landmarks using `,(0,Q.jsx)(t.strong,{children:`MediaPipe`}),`.`]}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Continuous hand detection`}),`
`,(0,Q.jsx)(t.li,{children:`21 landmark tracking`}),`
`,(0,Q.jsx)(t.li,{children:`Low-latency processing`}),`
`,(0,Q.jsx)(t.li,{children:`Live gesture recognition`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`AI Gesture Recognition`}),`
`,(0,Q.jsx)(t.p,{children:`Recognized gestures are mapped directly to gameplay.`}),`
`,(0,Q.jsx)(t.p,{children:`| Gesture   | Action |\r
| --------- | ------ |\r
| Open Hand | Jump   |\r
| Fist      | Duck   |`}),`
`,(0,Q.jsx)(t.p,{children:`The gesture detection system includes smoothing techniques to improve reliability and reduce accidental inputs.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Endless Runner Gameplay`}),`
`,(0,Q.jsx)(t.p,{children:`The game includes:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Physics-based jumping`}),`
`,(0,Q.jsx)(t.li,{children:`Ducking mechanics`}),`
`,(0,Q.jsx)(t.li,{children:`Procedural obstacle generation`}),`
`,(0,Q.jsx)(t.li,{children:`Increasing difficulty`}),`
`,(0,Q.jsx)(t.li,{children:`Instant restart after collision`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Score Tracking`}),`
`,(0,Q.jsx)(t.p,{children:`Players can track:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Current score`}),`
`,(0,Q.jsx)(t.li,{children:`High score`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Scores update continuously during gameplay.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Python`}),`
`,(0,Q.jsx)(t.li,{children:`Pygame`}),`
`,(0,Q.jsx)(t.li,{children:`OpenCV`}),`
`,(0,Q.jsx)(t.li,{children:`MediaPipe`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`️ System Architecture`}),`
`,(0,Q.jsx)(t.p,{children:`The gameplay is driven by a real-time processing pipeline:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`Webcam\r
    ↓\r
OpenCV Frame Capture\r
    ↓\r
MediaPipe Hand Detection\r
    ↓\r
Gesture Classification\r
    ↓\r
Pygame Game Loop\r
    ↓\r
Player Movement
`})}),`
`,(0,Q.jsx)(t.p,{children:`Each frame passes through this pipeline, enabling smooth interaction between computer vision and gameplay.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`How It Works`}),`
`,(0,Q.jsxs)(t.ol,{children:[`
`,(0,Q.jsx)(t.li,{children:`Webcam captures live video.`}),`
`,(0,Q.jsx)(t.li,{children:`OpenCV processes incoming frames.`}),`
`,(0,Q.jsx)(t.li,{children:`MediaPipe detects 21 hand landmarks.`}),`
`,(0,Q.jsx)(t.li,{children:`Finger positions are analyzed.`}),`
`,(0,Q.jsx)(t.li,{children:`Gestures are classified.`}),`
`,(0,Q.jsx)(t.li,{children:`The Pygame loop updates the player's movement instantly.`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`This creates a continuous AI-powered interaction loop:`}),`
`,(0,Q.jsxs)(t.blockquote,{children:[`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Camera → Computer Vision → Gesture Recognition → Game Action`})}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Challenges Solved`}),`
`,(0,Q.jsx)(t.p,{children:`Building a gesture-controlled game introduced several technical challenges:`}),`
`,(0,Q.jsx)(t.h3,{children:`Gesture Noise Reduction`}),`
`,(0,Q.jsx)(t.p,{children:`Implemented buffering and smoothing techniques to reduce false gesture detections.`}),`
`,(0,Q.jsx)(t.h3,{children:`Real-Time Processing`}),`
`,(0,Q.jsx)(t.p,{children:`Balanced AI inference with rendering speed to maintain responsive gameplay.`}),`
`,(0,Q.jsx)(t.h3,{children:`Synchronizing Systems`}),`
`,(0,Q.jsx)(t.p,{children:`Coordinated webcam processing, gesture recognition, and the Pygame loop to minimize latency.`}),`
`,(0,Q.jsx)(t.h3,{children:`Performance Optimization`}),`
`,(0,Q.jsx)(t.p,{children:`Optimized frame processing to keep gameplay fluid while continuously analyzing webcam input.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What This Project Demonstrates`}),`
`,(0,Q.jsx)(t.p,{children:`This project showcases practical experience in:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Computer Vision`}),`
`,(0,Q.jsx)(t.li,{children:`Human-Computer Interaction (HCI)`}),`
`,(0,Q.jsx)(t.li,{children:`Machine Learning integration`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time systems`}),`
`,(0,Q.jsx)(t.li,{children:`Event-driven programming`}),`
`,(0,Q.jsx)(t.li,{children:`Game development`}),`
`,(0,Q.jsx)(t.li,{children:`AI-assisted input systems`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Why This Project Matters`}),`
`,(0,Q.jsx)(t.p,{children:`NeuroRun demonstrates how AI can move beyond traditional applications like chatbots and image classification.`}),`
`,(0,Q.jsxs)(t.p,{children:[`Instead, it explores `,(0,Q.jsx)(t.strong,{children:`new interaction paradigms`}),`, transforming a webcam into an intuitive game controller.`]}),`
`,(0,Q.jsx)(t.p,{children:`The project highlights how computer vision can create more natural and engaging user experiences while showcasing the integration of AI with real-time software systems.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Key Skills Demonstrated`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Computer Vision`}),`
`,(0,Q.jsx)(t.li,{children:`MediaPipe integration`}),`
`,(0,Q.jsx)(t.li,{children:`OpenCV image processing`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time application development`}),`
`,(0,Q.jsx)(t.li,{children:`Game loop architecture`}),`
`,(0,Q.jsx)(t.li,{children:`Human-computer interaction`}),`
`,(0,Q.jsx)(t.li,{children:`AI-powered interaction systems`}),`
`,(0,Q.jsx)(t.li,{children:`Performance optimization`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Live Demo`}),`
`,(0,Q.jsx)(t.p,{children:`https://princekrazy.itch.io/dino-ai-game`}),`
`,(0,Q.jsx)(t.p,{children:`Play directly in your browser using your webcam.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`NeuroRun is an AI-powered gesture-controlled game that combines computer vision, machine learning, and game development into a seamless real-time interactive experience.`}),`
`,(0,Q.jsx)(t.p,{children:`It demonstrates the design of responsive AI systems capable of transforming natural human gestures into meaningful software interactions.`})]})}function _m(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(gm,{...e})}):gm(e)}var vm={id:`neurorun`,title:`NeuroRun: Gesture Runner`,description:`An AI-powered endless runner controlled entirely by hand gestures using MediaPipe, OpenCV, and Pygame.`,tech:[`Python`,`Pygame`,`OpenCV`,`MediaPipe`,`Computer Vision`,`Machine Learning`,`Game Development`],github:`https://github.com/princekrazy/ai-dino-game`,live:`https://princekrazy.itch.io/dino-ai-game`,featured:!0,content:_m};function ym(e){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`EyeScroll`}),`
`,(0,Q.jsx)(t.p,{children:`Hands-free smartphone navigation powered by real-time eye tracking, MediaPipe, and Android Accessibility Services.`}),`
`,(0,Q.jsx)(t.p,{children:`EyeScroll is an Android application that enables users to navigate mobile devices using eye gestures instead of touch. By combining on-device computer vision with Android's Accessibility API, the application provides a low-latency, privacy-focused accessibility solution that works across other Android applications.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`Traditional mobile interaction relies almost entirely on touch input, which can present accessibility challenges for users with limited mobility.`}),`
`,(0,Q.jsx)(t.p,{children:`EyeScroll explores an alternative interaction model by transforming eye movements into navigation commands. Using the device's front-facing camera, the application detects intentional left and right eye winks and translates them into scrolling gestures that are dispatched through Android's Accessibility Service.`}),`
`,(0,Q.jsx)(t.p,{children:`All processing occurs directly on the device, ensuring user privacy while maintaining responsive performance.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`️ Real-Time Eye Tracking`}),`
`,(0,Q.jsxs)(t.p,{children:[`The application continuously analyzes frames captured from the front-facing camera using `,(0,Q.jsx)(t.strong,{children:`CameraX`}),` and `,(0,Q.jsx)(t.strong,{children:`MediaPipe Face Landmarker`}),`.`]}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Continuous facial landmark detection`}),`
`,(0,Q.jsx)(t.li,{children:`Independent tracking of both eyes`}),`
`,(0,Q.jsx)(t.li,{children:`Low-latency image analysis`}),`
`,(0,Q.jsx)(t.li,{children:`Fully on-device processing`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`No images or video are uploaded or stored.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Wink-Based Gesture Recognition`}),`
`,(0,Q.jsx)(t.p,{children:`Eye gestures are mapped directly to navigation commands.`}),`
`,(0,Q.jsx)(t.p,{children:`| Gesture        | Action      |\r
| -------------- | ----------- |\r
| Left Eye Wink  | Scroll Up   |\r
| Right Eye Wink | Scroll Down |`}),`
`,(0,Q.jsx)(t.p,{children:`A cooldown system helps distinguish intentional gestures from natural blinking, reducing false positives.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Cross-Application Navigation`}),`
`,(0,Q.jsx)(t.p,{children:`Unlike applications limited to their own interface, EyeScroll operates across other Android apps by integrating with the Android Accessibility Service.`}),`
`,(0,Q.jsx)(t.p,{children:`Users can navigate supported applications without physically touching the screen.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Floating Tracking Overlay`}),`
`,(0,Q.jsx)(t.p,{children:`A lightweight overlay provides real-time visual feedback while tracking is active.`}),`
`,(0,Q.jsx)(t.p,{children:`It displays:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Tracking status`}),`
`,(0,Q.jsx)(t.li,{children:`Camera activity`}),`
`,(0,Q.jsx)(t.li,{children:`Eye detection state`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Privacy-Focused Design`}),`
`,(0,Q.jsx)(t.p,{children:`All computer vision processing occurs locally on the user's device.`}),`
`,(0,Q.jsx)(t.p,{children:`Benefits include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`No cloud processing`}),`
`,(0,Q.jsx)(t.li,{children:`No image uploads`}),`
`,(0,Q.jsx)(t.li,{children:`Reduced latency`}),`
`,(0,Q.jsx)(t.li,{children:`Improved user privacy`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Kotlin`}),`
`,(0,Q.jsx)(t.li,{children:`Android SDK`}),`
`,(0,Q.jsx)(t.li,{children:`Jetpack Compose`}),`
`,(0,Q.jsx)(t.li,{children:`CameraX`}),`
`,(0,Q.jsx)(t.li,{children:`MediaPipe Face Landmarker`}),`
`,(0,Q.jsx)(t.li,{children:`Android Accessibility Services`}),`
`,(0,Q.jsx)(t.li,{children:`Foreground Services`}),`
`,(0,Q.jsx)(t.li,{children:`Overlay Windows`}),`
`,(0,Q.jsx)(t.li,{children:`Android Lifecycle Components`}),`
`,(0,Q.jsx)(t.li,{children:`Gradle`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Architecture`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`                 CameraX\r
                    │\r
                    ▼\r
        MediaPipe Face Landmarker\r
                    │\r
                    ▼\r
          Wink Detection Algorithm\r
                    │\r
          ┌─────────┴─────────┐\r
          ▼                   ▼\r
    Left Eye Wink       Right Eye Wink\r
          │                   │\r
          ▼                   ▼\r
     Scroll Up          Scroll Down\r
                    │\r
                    ▼\r
 Android Accessibility Service
`})}),`
`,(0,Q.jsx)(t.p,{children:`The architecture separates computer vision, gesture recognition, and accessibility actions into independent modules, improving maintainability and scalability.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`️ How It Works`}),`
`,(0,Q.jsxs)(t.ol,{children:[`
`,(0,Q.jsx)(t.li,{children:`CameraX streams frames from the front-facing camera.`}),`
`,(0,Q.jsx)(t.li,{children:`MediaPipe detects facial landmarks in real time.`}),`
`,(0,Q.jsx)(t.li,{children:`Eye Aspect Ratio (EAR) is calculated independently for each eye.`}),`
`,(0,Q.jsx)(t.li,{children:`A wink detection algorithm identifies intentional gestures.`}),`
`,(0,Q.jsx)(t.li,{children:`The Accessibility Service dispatches scroll actions to the operating system.`}),`
`,(0,Q.jsx)(t.li,{children:`Users can navigate supported applications hands-free.`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`This creates a continuous interaction pipeline:`}),`
`,(0,Q.jsxs)(t.blockquote,{children:[`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Camera → Face Detection → Eye Tracking → Gesture Recognition → Accessibility Action`})}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Project Structure`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`app/\r
├── accessibility/\r
│   └── EyeScrollService\r
├── camera/\r
│   ├── CameraController\r
│   ├── CameraAnalyzer\r
│   └── ServiceLifecycleOwner\r
├── service/\r
│   ├── EyeTrackingService\r
│   └── OverlayManager\r
├── vision/\r
│   ├── FaceLandmarkerHelper\r
│   └── WinkDetector\r
├── ui/\r
└── viewmodel/
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Permissions`}),`
`,(0,Q.jsx)(t.p,{children:`EyeScroll requires several Android system permissions to provide continuous hands-free interaction:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Camera`}),`
`,(0,Q.jsx)(t.li,{children:`Accessibility Service`}),`
`,(0,Q.jsx)(t.li,{children:`Display Over Other Apps`}),`
`,(0,Q.jsx)(t.li,{children:`Foreground Service`}),`
`,(0,Q.jsx)(t.li,{children:`Notifications (Android 13+)`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`These permissions enable background camera processing and interaction with other applications while respecting Android's security model.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Challenges Solved`}),`
`,(0,Q.jsx)(t.p,{children:`Developing EyeScroll required overcoming several Android platform challenges:`}),`
`,(0,Q.jsx)(t.h3,{children:`Camera Access from a Foreground Service`}),`
`,(0,Q.jsx)(t.p,{children:`Configured CameraX to maintain reliable camera access while the application runs in the background.`}),`
`,(0,Q.jsx)(t.h3,{children:`Real-Time Face Tracking`}),`
`,(0,Q.jsx)(t.p,{children:`Integrated MediaPipe's asynchronous facial landmark detection into a continuous processing pipeline.`}),`
`,(0,Q.jsx)(t.h3,{children:`Stable Wink Recognition`}),`
`,(0,Q.jsx)(t.p,{children:`Implemented Eye Aspect Ratio calculations with cooldown logic to minimize false gesture detection caused by normal blinking.`}),`
`,(0,Q.jsx)(t.h3,{children:`Accessibility Integration`}),`
`,(0,Q.jsx)(t.p,{children:`Connected gesture recognition with Android Accessibility Services to generate reliable scrolling actions across third-party applications.`}),`
`,(0,Q.jsx)(t.h3,{children:`Overlay & System Permissions`}),`
`,(0,Q.jsx)(t.p,{children:`Managed overlay windows, accessibility permissions, and Android background execution requirements to ensure smooth operation across Android versions.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What This Project Demonstrates`}),`
`,(0,Q.jsx)(t.p,{children:`EyeScroll showcases experience in:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Android application development`}),`
`,(0,Q.jsx)(t.li,{children:`Computer vision`}),`
`,(0,Q.jsx)(t.li,{children:`Human-computer interaction`}),`
`,(0,Q.jsx)(t.li,{children:`Accessibility engineering`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time event processing`}),`
`,(0,Q.jsx)(t.li,{children:`Machine learning integration`}),`
`,(0,Q.jsx)(t.li,{children:`CameraX image analysis`}),`
`,(0,Q.jsx)(t.li,{children:`Mobile system services`}),`
`,(0,Q.jsx)(t.li,{children:`Performance optimization`}),`
`,(0,Q.jsx)(t.li,{children:`Privacy-focused AI design`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Future Improvements`}),`
`,(0,Q.jsx)(t.p,{children:`Potential enhancements include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Horizontal scrolling`}),`
`,(0,Q.jsx)(t.li,{children:`Cursor control using gaze estimation`}),`
`,(0,Q.jsx)(t.li,{children:`Adjustable gesture sensitivity`}),`
`,(0,Q.jsx)(t.li,{children:`Calibration wizard`}),`
`,(0,Q.jsx)(t.li,{children:`Multiple gesture profiles`}),`
`,(0,Q.jsx)(t.li,{children:`Head pose tracking`}),`
`,(0,Q.jsx)(t.li,{children:`Performance optimizations`}),`
`,(0,Q.jsx)(t.li,{children:`Additional accessibility customization options`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Why This Project Matters`}),`
`,(0,Q.jsx)(t.p,{children:`EyeScroll demonstrates how on-device machine learning can improve accessibility without compromising user privacy.`}),`
`,(0,Q.jsx)(t.p,{children:`Rather than relying on cloud-based AI services, the application performs all computer vision processing locally, reducing latency while ensuring sensitive visual data never leaves the user's device.`}),`
`,(0,Q.jsx)(t.p,{children:`The project also highlights how Android system services, computer vision, and accessibility technologies can be combined to create more inclusive mobile experiences.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Key Skills Demonstrated`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Android Development`}),`
`,(0,Q.jsx)(t.li,{children:`Kotlin`}),`
`,(0,Q.jsx)(t.li,{children:`Jetpack Compose`}),`
`,(0,Q.jsx)(t.li,{children:`Computer Vision`}),`
`,(0,Q.jsx)(t.li,{children:`MediaPipe Integration`}),`
`,(0,Q.jsx)(t.li,{children:`CameraX`}),`
`,(0,Q.jsx)(t.li,{children:`Accessibility Services`}),`
`,(0,Q.jsx)(t.li,{children:`Human-Computer Interaction (HCI)`}),`
`,(0,Q.jsx)(t.li,{children:`Real-Time Systems`}),`
`,(0,Q.jsx)(t.li,{children:`Mobile AI`}),`
`,(0,Q.jsx)(t.li,{children:`Privacy-Focused Machine Learning`}),`
`,(0,Q.jsx)(t.li,{children:`Software Architecture`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`EyeScroll is an AI-powered Android accessibility application that transforms eye gestures into navigation commands through real-time computer vision.`}),`
`,(0,Q.jsx)(t.p,{children:`By integrating CameraX, MediaPipe, and Android Accessibility Services, the project demonstrates the design of responsive, privacy-first interaction systems that expand how users can interact with mobile devices.`})]})}function bm(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(ym,{...e})}):ym(e)}var xm={id:`eyescroll`,title:`EyeScroll`,description:`A hands-free Android accessibility application that uses real-time eye tracking and MediaPipe to control scrolling across apps using eye gestures.`,tech:[`Kotlin`,`Android`,`Jetpack Compose`,`CameraX`,`MediaPipe`,`Computer Vision`,`Accessibility Services`,`Machine Learning`],github:`https://github.com/princekrazy/eyescroll`,live:`https://github.com/princekrazy/eyescroll/releases/tag/production`,featured:!0,content:bm};function Sm(e){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`FocusScroll`}),`
`,(0,Q.jsx)(t.p,{children:`A distraction-free Android application that blocks Instagram Reels and YouTube Shorts while preserving access to messaging, profiles, search, subscriptions, and regular videos.`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll is an Android application designed to reduce mindless short-form content consumption without completely blocking social media applications. Using Android Accessibility Services, FocusScroll analyzes the accessibility hierarchy of Instagram and YouTube and identifies when the user enters short-form video content.`}),`
`,(0,Q.jsx)(t.p,{children:`When a Reel or Short is detected, FocusScroll automatically navigates back to the previous screen.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`Social media applications provide useful communication and information tools, but their short-form video feeds are designed around continuous consumption.`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll explores a middle ground between completely blocking social media and allowing unrestricted access.`}),`
`,(0,Q.jsx)(t.p,{children:`The application allows users to continue using useful functionality such as:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Instagram Direct Messages`}),`
`,(0,Q.jsx)(t.li,{children:`Instagram profiles`}),`
`,(0,Q.jsx)(t.li,{children:`Instagram posts`}),`
`,(0,Q.jsx)(t.li,{children:`YouTube search`}),`
`,(0,Q.jsx)(t.li,{children:`YouTube subscriptions`}),`
`,(0,Q.jsx)(t.li,{children:`Individual YouTube videos`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`While specifically blocking:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Instagram Reels`}),`
`,(0,Q.jsx)(t.li,{children:`YouTube Shorts`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Rather than modifying or replacing the original applications, FocusScroll operates alongside them using Android's Accessibility Service API.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Instagram Reel Blocking`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll detects when Instagram displays a Reel by analyzing accessibility content descriptions exposed by the application.`}),`
`,(0,Q.jsx)(t.p,{children:`Instagram Reel playback screens currently expose descriptions following a pattern similar to:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`Reel by username. Double tap to play or pause.
`})}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll searches the accessibility hierarchy for this pattern rather than relying on a specific username or hardcoded Reel.`}),`
`,(0,Q.jsx)(t.p,{children:`When detected, the service automatically navigates back.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`YouTube Shorts Blocking`}),`
`,(0,Q.jsx)(t.p,{children:`YouTube Shorts are detected using accessibility information exposed by the Shorts interface.`}),`
`,(0,Q.jsx)(t.p,{children:`A Shorts screen currently contains a button with a content description similar to:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`Remix
`})}),`
`,(0,Q.jsxs)(t.p,{children:[`FocusScroll recursively searches the accessibility hierarchy for an Android button whose content description matches `,(0,Q.jsx)(t.code,{children:`Remix`}),`.`]}),`
`,(0,Q.jsxs)(t.p,{children:[`This approach is more specific than simply searching for the word `,(0,Q.jsx)(t.code,{children:`Shorts`}),`, since `,(0,Q.jsx)(t.code,{children:`Shorts`}),` can also appear in normal YouTube navigation.`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Preserving Useful Content`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll is intentionally selective.`}),`
`,(0,Q.jsx)(t.p,{children:`It does not attempt to block the entire Instagram or YouTube application.`}),`
`,(0,Q.jsx)(t.p,{children:`Users can still:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Send and receive Instagram messages`}),`
`,(0,Q.jsx)(t.li,{children:`View profiles`}),`
`,(0,Q.jsx)(t.li,{children:`View regular posts`}),`
`,(0,Q.jsx)(t.li,{children:`Search YouTube`}),`
`,(0,Q.jsx)(t.li,{children:`Browse subscriptions`}),`
`,(0,Q.jsx)(t.li,{children:`Watch individual YouTube videos`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`The objective is to remove the infinite short-form feed while preserving intentional use of the platforms.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Kotlin`}),`
`,(0,Q.jsx)(t.li,{children:`Android SDK`}),`
`,(0,Q.jsx)(t.li,{children:`Jetpack Compose`}),`
`,(0,Q.jsx)(t.li,{children:`Material 3`}),`
`,(0,Q.jsx)(t.li,{children:`Android Accessibility Services`}),`
`,(0,Q.jsx)(t.li,{children:`AccessibilityNodeInfo`}),`
`,(0,Q.jsx)(t.li,{children:`Gradle`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`No backend, database, authentication system, or cloud service is required.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Architecture`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`                    Android System\r
                          │\r
                          ▼\r
               Accessibility Events\r
                          │\r
                          ▼\r
              FocusScrollAccessibilityService\r
                          │\r
              ┌───────────┴───────────┐\r
              │                       │\r
              ▼                       ▼\r
        Instagram                 YouTube\r
              │                       │\r
              ▼                       ▼\r
       Accessibility Tree      Accessibility Tree\r
              │                       │\r
              ▼                       ▼\r
       Reel Detection           Shorts Detection\r
              │                       │\r
              └───────────┬───────────┘\r
                          │\r
                    Content Detected\r
                          │\r
                          ▼\r
                 GLOBAL_ACTION_BACK\r
                          │\r
                          ▼\r
                   Previous Screen
`})}),`
`,(0,Q.jsx)(t.p,{children:`The application separates platform detection from content detection, allowing Instagram and YouTube to use different detection strategies while sharing the same accessibility service.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`How It Works`}),`
`,(0,Q.jsx)(t.h2,{children:`1. Accessibility Service Receives Events`}),`
`,(0,Q.jsx)(t.p,{children:`The Android system sends accessibility events whenever the UI changes, including events related to:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Window changes`}),`
`,(0,Q.jsx)(t.li,{children:`Content changes`}),`
`,(0,Q.jsx)(t.li,{children:`Scrolling`}),`
`]}),`
`,(0,Q.jsxs)(t.p,{children:[`FocusScroll listens for these events through its `,(0,Q.jsx)(t.code,{children:`AccessibilityService`}),`.`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`2. Identify the Active Application`}),`
`,(0,Q.jsx)(t.p,{children:`The service checks the package name associated with the current accessibility event.`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll currently monitors:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`com.instagram.android\r
com.google.android.youtube
`})}),`
`,(0,Q.jsx)(t.p,{children:`Other applications are ignored.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`3. Retrieve the Accessibility Tree`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll accesses the currently visible UI through:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-kotlin`,children:`rootInActiveWindow
`})}),`
`,(0,Q.jsx)(t.p,{children:`This produces an accessibility node hierarchy representing elements currently exposed by the application.`}),`
`,(0,Q.jsx)(t.p,{children:`Each node can contain information such as:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Class name`}),`
`,(0,Q.jsx)(t.li,{children:`Text`}),`
`,(0,Q.jsx)(t.li,{children:`Content description`}),`
`,(0,Q.jsx)(t.li,{children:`View ID`}),`
`,(0,Q.jsx)(t.li,{children:`Clickable state`}),`
`,(0,Q.jsx)(t.li,{children:`Scrollable state`}),`
`,(0,Q.jsx)(t.li,{children:`Child nodes`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`4. Detect Instagram Reels`}),`
`,(0,Q.jsx)(t.p,{children:`For Instagram, FocusScroll recursively traverses the accessibility hierarchy looking for a content description that:`}),`
`,(0,Q.jsxs)(t.ol,{children:[`
`,(0,Q.jsxs)(t.li,{children:[`Starts with `,(0,Q.jsx)(t.code,{children:`Reel by`})]}),`
`,(0,Q.jsxs)(t.li,{children:[`Contains `,(0,Q.jsx)(t.code,{children:`Double tap to play or pause`})]}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Conceptually:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-kotlin`,children:`if (\r
    description.startsWith("Reel by ", ignoreCase = true) &&\r
    description.contains(\r
        "Double tap to play or pause",\r
        ignoreCase = true\r
    )\r
) {\r
    return true\r
}
`})}),`
`,(0,Q.jsx)(t.p,{children:`This allows the detector to work across different Reel creators without depending on a specific account.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`5. Detect YouTube Shorts`}),`
`,(0,Q.jsxs)(t.p,{children:[`For YouTube, FocusScroll searches for an accessibility button whose content description is `,(0,Q.jsx)(t.code,{children:`Remix`}),`.`]}),`
`,(0,Q.jsx)(t.p,{children:`Conceptually:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-kotlin`,children:`if (\r
    node.className?.toString() == "android.widget.Button" &&\r
    description.equals("Remix", ignoreCase = true)\r
) {\r
    return true\r
}
`})}),`
`,(0,Q.jsx)(t.p,{children:`The detector recursively checks child nodes because the relevant button can exist deep inside the accessibility hierarchy.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`6. Block the Content`}),`
`,(0,Q.jsx)(t.p,{children:`When short-form content is detected, FocusScroll uses Android's global accessibility action:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-kotlin`,children:`performGlobalAction(GLOBAL_ACTION_BACK)
`})}),`
`,(0,Q.jsx)(t.p,{children:`This returns the user to the previous screen instead of allowing the short-form feed to continue.`}),`
`,(0,Q.jsx)(t.p,{children:`A short cooldown prevents repeated accessibility events from triggering multiple back actions in rapid succession.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Detection Pipeline`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`Accessibility Event\r
        │\r
        ▼\r
Identify Package\r
        │\r
        ├───────────────┐\r
        ▼               ▼\r
   Instagram         YouTube\r
        │               │\r
        ▼               ▼\r
 Search for          Search for\r
 "Reel by..."        "Remix" Button\r
        │               │\r
        └───────┬───────┘\r
                ▼\r
          Content Found?\r
             /       \\\r
           No         Yes\r
           │           │\r
           ▼           ▼\r
       Do Nothing   Go Back
`})}),`
`,(0,Q.jsx)(t.p,{children:`This creates a lightweight detection pipeline without requiring computer vision, screen recording, or a backend.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Accessibility Service`}),`
`,(0,Q.jsxs)(t.p,{children:[`The core of FocusScroll is an Android `,(0,Q.jsx)(t.code,{children:`AccessibilityService`}),`.`]}),`
`,(0,Q.jsx)(t.p,{children:`The service is configured to receive events including:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`TYPE_WINDOW_STATE_CHANGED\r
TYPE_WINDOW_CONTENT_CHANGED\r
TYPE_VIEW_SCROLLED
`})}),`
`,(0,Q.jsx)(t.p,{children:`It also enables access to the window's accessibility hierarchy so that FocusScroll can inspect the UI structure exposed by Instagram and YouTube.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Why Accessibility Services?`}),`
`,(0,Q.jsx)(t.p,{children:`Android Accessibility Services provide applications with a system-level interface for observing and interacting with accessible UI elements.`}),`
`,(0,Q.jsx)(t.p,{children:`For FocusScroll, this makes it possible to:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Detect UI changes in third-party applications`}),`
`,(0,Q.jsx)(t.li,{children:`Inspect accessibility nodes`}),`
`,(0,Q.jsx)(t.li,{children:`Read content descriptions`}),`
`,(0,Q.jsx)(t.li,{children:`Identify specific UI components`}),`
`,(0,Q.jsx)(t.li,{children:`Perform global navigation actions`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`This allows FocusScroll to work without modifying Instagram or YouTube themselves.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Challenges Solved`}),`
`,(0,Q.jsx)(t.h2,{children:`Avoiding False Positives on YouTube`}),`
`,(0,Q.jsxs)(t.p,{children:[`An early detection approach searched the entire YouTube screen for the word `,(0,Q.jsx)(t.code,{children:`Shorts`}),`.`]}),`
`,(0,Q.jsxs)(t.p,{children:[`This produced false positives because `,(0,Q.jsx)(t.code,{children:`Shorts`}),` also appears in YouTube's normal navigation.`]}),`
`,(0,Q.jsxs)(t.p,{children:[`The solution was to identify a more specific UI characteristic of the Shorts interface: the `,(0,Q.jsx)(t.code,{children:`Remix`}),` accessibility button.`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Identifying Instagram Reels`}),`
`,(0,Q.jsx)(t.p,{children:`Instagram does not expose the same accessibility signals as YouTube.`}),`
`,(0,Q.jsxs)(t.p,{children:[`Instead of looking for a `,(0,Q.jsx)(t.code,{children:`Remix`}),` button, FocusScroll analyzes accessibility descriptions associated with Reel playback.`]}),`
`,(0,Q.jsx)(t.p,{children:`The pattern:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`Reel by [username]. Double tap to play or pause.
`})}),`
`,(0,Q.jsx)(t.p,{children:`provided a more reliable signal for identifying Reel screens.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Handling Frequent Accessibility Events`}),`
`,(0,Q.jsx)(t.p,{children:`Accessibility services can receive many events for a single UI transition.`}),`
`,(0,Q.jsx)(t.p,{children:`Without protection, the service could repeatedly execute the back action.`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll therefore implements a cooldown between blocking actions to prevent repeated triggers.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Recursive Accessibility Tree Traversal`}),`
`,(0,Q.jsx)(t.p,{children:`The relevant UI element may not exist at the root of the accessibility hierarchy.`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll recursively traverses child nodes to locate detection signals regardless of their depth within the UI tree.`}),`
`,(0,Q.jsx)(t.p,{children:`This makes the detectors less dependent on a fixed UI hierarchy.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Privacy`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll does not use a backend or upload accessibility information to a server.`}),`
`,(0,Q.jsx)(t.p,{children:`The detection process occurs locally on the Android device.`}),`
`,(0,Q.jsx)(t.p,{children:`The application does not require:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`User accounts`}),`
`,(0,Q.jsx)(t.li,{children:`Cloud processing`}),`
`,(0,Q.jsx)(t.li,{children:`A database`}),`
`,(0,Q.jsx)(t.li,{children:`API keys`}),`
`,(0,Q.jsx)(t.li,{children:`External servers`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`The Accessibility Service is used specifically to detect supported short-form content and navigate away from it.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Project Structure`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`app/\r
├── src/\r
│   └── main/\r
│       ├── java/\r
│       │   └── com/example/focusscroll/\r
│       │       ├── MainActivity.kt\r
│       │       └── FocusScrollAccessibilityService.kt\r
│       │\r
│       ├── res/\r
│       │   ├── drawable/\r
│       │   ├── mipmap/\r
│       │   ├── values/\r
│       │   └── xml/\r
│       │       └── accessibility_service_config.xml\r
│       │\r
│       └── AndroidManifest.xml\r
│\r
└── build.gradle.kts
`})}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Permissions`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll requires Android Accessibility Service access.`}),`
`,(0,Q.jsx)(t.p,{children:`This permission allows the application to inspect accessibility information exposed by supported applications and perform global navigation actions.`}),`
`,(0,Q.jsx)(t.p,{children:`The application does not require camera, location, storage, or notification permissions for its core functionality.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Current Limitations`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll is currently an MVP.`}),`
`,(0,Q.jsx)(t.p,{children:`Because detection relies on accessibility information exposed by third-party applications, changes to Instagram or YouTube's UI may require updates to the detection logic.`}),`
`,(0,Q.jsx)(t.p,{children:`Current scope:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Instagram Reels are blocked.`}),`
`,(0,Q.jsx)(t.li,{children:`YouTube Shorts are blocked.`}),`
`,(0,Q.jsx)(t.li,{children:`Instagram Explore is not currently blocked.`}),`
`,(0,Q.jsx)(t.li,{children:`Instagram infinite scrolling is not currently limited.`}),`
`,(0,Q.jsx)(t.li,{children:`YouTube recommendation feeds are not currently blocked.`}),`
`,(0,Q.jsx)(t.li,{children:`Detection depends on accessibility information exposed by the current versions of Instagram and YouTube.`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Future Improvements`}),`
`,(0,Q.jsx)(t.p,{children:`Potential improvements include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Block Instagram Explore`}),`
`,(0,Q.jsx)(t.li,{children:`Limit Instagram feed scrolling`}),`
`,(0,Q.jsx)(t.li,{children:`Block YouTube Shorts shelves`}),`
`,(0,Q.jsx)(t.li,{children:`Reduce YouTube recommendation rabbit holes`}),`
`,(0,Q.jsx)(t.li,{children:`Configurable blocking rules`}),`
`,(0,Q.jsx)(t.li,{children:`Usage statistics`}),`
`,(0,Q.jsx)(t.li,{children:`Customizable cooldown periods`}),`
`,(0,Q.jsx)(t.li,{children:`Improved detection across application updates`}),`
`,(0,Q.jsx)(t.li,{children:`Settings dashboard`}),`
`,(0,Q.jsx)(t.li,{children:`Temporary bypass option`}),`
`,(0,Q.jsx)(t.li,{children:`Focus modes and schedules`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What This Project Demonstrates`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll showcases experience in:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Android development`}),`
`,(0,Q.jsx)(t.li,{children:`Kotlin`}),`
`,(0,Q.jsx)(t.li,{children:`Jetpack Compose`}),`
`,(0,Q.jsx)(t.li,{children:`Android Accessibility APIs`}),`
`,(0,Q.jsx)(t.li,{children:`Accessibility engineering`}),`
`,(0,Q.jsx)(t.li,{children:`UI hierarchy analysis`}),`
`,(0,Q.jsx)(t.li,{children:`Event-driven programming`}),`
`,(0,Q.jsx)(t.li,{children:`Recursive tree traversal`}),`
`,(0,Q.jsx)(t.li,{children:`Cross-application interaction`}),`
`,(0,Q.jsx)(t.li,{children:`Mobile system services`}),`
`,(0,Q.jsx)(t.li,{children:`Debugging third-party UI behavior`}),`
`,(0,Q.jsx)(t.li,{children:`Privacy-focused application design`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Why This Project Matters`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll demonstrates a practical approach to solving a modern software problem without requiring control over the underlying platforms.`}),`
`,(0,Q.jsx)(t.p,{children:`Instead of building another social media application, the project works at the system level to change how existing applications are used.`}),`
`,(0,Q.jsx)(t.p,{children:`The most interesting part of the project is the detection problem: Instagram and YouTube expose different accessibility structures, requiring platform-specific heuristics rather than a single generic solution.`}),`
`,(0,Q.jsx)(t.p,{children:`The project also demonstrates how Android system APIs can be combined with application-level logic to create tools that change user behavior while preserving access to useful functionality.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Key Skills Demonstrated`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Android Development`}),`
`,(0,Q.jsx)(t.li,{children:`Kotlin`}),`
`,(0,Q.jsx)(t.li,{children:`Jetpack Compose`}),`
`,(0,Q.jsx)(t.li,{children:`Accessibility Services`}),`
`,(0,Q.jsx)(t.li,{children:`AccessibilityNodeInfo`}),`
`,(0,Q.jsx)(t.li,{children:`UI Hierarchy Analysis`}),`
`,(0,Q.jsx)(t.li,{children:`Event-Driven Systems`}),`
`,(0,Q.jsx)(t.li,{children:`Recursive Algorithms`}),`
`,(0,Q.jsx)(t.li,{children:`Mobile Application Development`}),`
`,(0,Q.jsx)(t.li,{children:`Debugging`}),`
`,(0,Q.jsx)(t.li,{children:`System-Level Android APIs`}),`
`,(0,Q.jsx)(t.li,{children:`Privacy-Focused Engineering`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll is an Android productivity application that blocks Instagram Reels and YouTube Shorts while preserving access to useful social media functionality.`}),`
`,(0,Q.jsx)(t.p,{children:`By combining Kotlin, Jetpack Compose, and Android Accessibility Services, the project demonstrates how system-level Android APIs can be used to selectively control third-party application experiences.`}),`
`,(0,Q.jsx)(t.p,{children:`The core pipeline is:`}),`
`,(0,Q.jsxs)(t.blockquote,{children:[`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Accessibility Event → UI Hierarchy → Content Detection → Global Navigation Action`})}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`FocusScroll turns that pipeline into a practical tool for more intentional social media use.`})]})}function Cm(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Sm,{...e})}):Sm(e)}var wm={id:`focusscroll`,title:`FocusScroll`,description:`An Android productivity application that uses Accessibility Services to detect and block Instagram Reels and YouTube Shorts while preserving access to useful social media features.`,tech:[`Kotlin`,`Android`,`Jetpack Compose`,`Accessibility Services`,`AccessibilityNodeInfo`,`Android SDK`],github:`https://github.com/princekrazy/FocusScroll`,live:`https://github.com/princekrazy/FocusScroll/releases`,featured:!0,content:Cm};function Tm(e){let t={code:`code`,h1:`h1`,h2:`h2`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`TV Match Alert`}),`
`,(0,Q.jsxs)(t.p,{children:[`An Android TV application built with `,(0,Q.jsx)(t.strong,{children:`Kotlin`}),`, `,(0,Q.jsx)(t.strong,{children:`Jetpack Compose`}),`, and `,(0,Q.jsx)(t.strong,{children:`Socket.IO`}),` that keeps football fans informed without interrupting their viewing experience.`]}),`
`,(0,Q.jsx)(t.p,{children:`TV Match Alert allows users to follow their favorite Premier League teams and receive small overlay notifications whenever a selected match begins or resumes after halftime—even while watching Netflix, YouTube, or external HDMI sources.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`TV Match Alert was designed to solve a common problem for football fans: missing kickoff while watching other content on their television.`}),`
`,(0,Q.jsx)(t.p,{children:`Rather than requiring users to constantly check scores or switch between apps, the application displays lightweight overlay notifications directly over the current screen whenever an important match event occurs.`}),`
`,(0,Q.jsx)(t.p,{children:`The Android TV client communicates with a custom Node.js backend through Socket.IO to receive real-time notifications while maintaining a simple and responsive user experience.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Team Selection`}),`
`,(0,Q.jsx)(t.p,{children:`Users can choose the Premier League clubs they wish to follow.`}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Team selection interface`}),`
`,(0,Q.jsx)(t.li,{children:`Local persistence`}),`
`,(0,Q.jsx)(t.li,{children:`Quick updates to followed teams`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Real-Time Notifications`}),`
`,(0,Q.jsx)(t.p,{children:`Receive notifications when important match events occur.`}),`
`,(0,Q.jsx)(t.p,{children:`Current supported events:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Match kickoff`}),`
`,(0,Q.jsx)(t.li,{children:`Second-half kickoff`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Notifications appear as small overlay cards that automatically disappear after five seconds.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Overlay System`}),`
`,(0,Q.jsx)(t.p,{children:`Unlike standard Android notifications, TV Match Alert displays notifications over virtually any content.`}),`
`,(0,Q.jsx)(t.p,{children:`Supported scenarios include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Netflix`}),`
`,(0,Q.jsx)(t.li,{children:`YouTube`}),`
`,(0,Q.jsx)(t.li,{children:`Disney+`}),`
`,(0,Q.jsx)(t.li,{children:`HDMI inputs`}),`
`,(0,Q.jsx)(t.li,{children:`Live TV`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`The overlay remains unobtrusive while ensuring users never miss important match events.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Background Tracking`}),`
`,(0,Q.jsx)(t.p,{children:`The application continues listening for match events even when running in the background.`}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Foreground service`}),`
`,(0,Q.jsx)(t.li,{children:`Automatic Socket.IO reconnection`}),`
`,(0,Q.jsx)(t.li,{children:`Lightweight background processing`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsx)(t.h2,{children:`Mobile`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Kotlin`}),`
`,(0,Q.jsx)(t.li,{children:`Jetpack Compose`}),`
`,(0,Q.jsx)(t.li,{children:`Material 3`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Communication`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Socket.IO`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Android APIs`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Foreground Services`}),`
`,(0,Q.jsx)(t.li,{children:`WindowManager Overlay API`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Application Architecture`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`Android TV Application\r
          │\r
          ▼\r
Socket.IO Client\r
          │\r
          ▼\r
TV Match Alert Backend\r
          │\r
          ▼\r
Football Data API
`})}),`
`,(0,Q.jsx)(t.p,{children:`The architecture separates the Android client from backend scheduling logic, allowing the television application to remain lightweight while receiving live notifications.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`User Flow`}),`
`,(0,Q.jsxs)(t.ol,{children:[`
`,(0,Q.jsx)(t.li,{children:`Select teams to follow.`}),`
`,(0,Q.jsx)(t.li,{children:`Team selections are stored locally.`}),`
`,(0,Q.jsx)(t.li,{children:`The application connects to the backend using Socket.IO.`}),`
`,(0,Q.jsx)(t.li,{children:`When a scheduled match event occurs, an overlay notification appears.`}),`
`,(0,Q.jsx)(t.li,{children:`The notification automatically dismisses after five seconds.`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Challenges Solved`}),`
`,(0,Q.jsx)(t.h2,{children:`Android TV Development`}),`
`,(0,Q.jsx)(t.p,{children:`Designed a television-focused interface using Jetpack Compose while following Android TV interaction patterns.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Overlay Notifications`}),`
`,(0,Q.jsx)(t.p,{children:`Implemented system overlays capable of appearing above streaming applications and HDMI sources using Android's WindowManager APIs.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Real-Time Communication`}),`
`,(0,Q.jsx)(t.p,{children:`Integrated Socket.IO to receive low-latency notifications without repeatedly polling the backend.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Background Execution`}),`
`,(0,Q.jsx)(t.p,{children:`Maintained a persistent connection using Android foreground services while minimizing resource usage.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What This Project Demonstrates`}),`
`,(0,Q.jsx)(t.p,{children:`TV Match Alert showcases experience with:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Android TV development`}),`
`,(0,Q.jsx)(t.li,{children:`Kotlin`}),`
`,(0,Q.jsx)(t.li,{children:`Jetpack Compose`}),`
`,(0,Q.jsx)(t.li,{children:`Socket.IO`}),`
`,(0,Q.jsx)(t.li,{children:`Foreground Services`}),`
`,(0,Q.jsx)(t.li,{children:`Overlay window management`}),`
`,(0,Q.jsx)(t.li,{children:`Mobile networking`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time applications`}),`
`,(0,Q.jsx)(t.li,{children:`Client-server architecture`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Future Improvements`}),`
`,(0,Q.jsx)(t.p,{children:`Planned enhancements include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Goal notifications`}),`
`,(0,Q.jsx)(t.li,{children:`Red card notifications`}),`
`,(0,Q.jsx)(t.li,{children:`Penalty notifications`}),`
`,(0,Q.jsx)(t.li,{children:`Multiple competitions`}),`
`,(0,Q.jsx)(t.li,{children:`Live score overlays`}),`
`,(0,Q.jsx)(t.li,{children:`Match countdowns`}),`
`,(0,Q.jsx)(t.li,{children:`Automatic startup after TV boot`}),`
`,(0,Q.jsx)(t.li,{children:`LG webOS support`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Why This Project Matters`}),`
`,(0,Q.jsx)(t.p,{children:`Television applications often have limited multitasking capabilities, making it easy for users to miss live sporting events.`}),`
`,(0,Q.jsx)(t.p,{children:`TV Match Alert demonstrates how Android TV APIs, real-time communication, and backend scheduling can be combined to create a seamless second-screen experience without interrupting entertainment.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Key Skills Demonstrated`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Kotlin`}),`
`,(0,Q.jsx)(t.li,{children:`Jetpack Compose`}),`
`,(0,Q.jsx)(t.li,{children:`Android TV`}),`
`,(0,Q.jsx)(t.li,{children:`Material 3`}),`
`,(0,Q.jsx)(t.li,{children:`Socket.IO`}),`
`,(0,Q.jsx)(t.li,{children:`Foreground Services`}),`
`,(0,Q.jsx)(t.li,{children:`WindowManager`}),`
`,(0,Q.jsx)(t.li,{children:`Real-Time Networking`}),`
`,(0,Q.jsx)(t.li,{children:`Mobile Architecture`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`TV Match Alert is an Android TV application that delivers real-time football notifications directly over streaming apps and HDMI inputs using overlay technology and Socket.IO communication.`}),`
`,(0,Q.jsx)(t.p,{children:`The project demonstrates Android TV development, real-time networking, and user-focused application design.`})]})}function Em(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Tm,{...e})}):Tm(e)}var Dm={id:`tv-match-alert`,title:`TV Match Alert`,description:`An Android TV application built with Kotlin and Jetpack Compose that displays real-time overlay notifications when selected football matches begin or resume after halftime, allowing fans to keep watching other content without missing kickoff.`,tech:[`Kotlin`,`Jetpack Compose`,`Android TV`,`Material 3`,`Socket.IO`,`Foreground Services`,`WindowManager Overlay API`],github:`https://github.com/princekrazy/TV-Match-Alert-App`,live:`https://github.com/princekrazy/TV-Match-Alert-App/releases/tag/production`,featured:!0,content:Em};function Om(e){let t={code:`code`,h1:`h1`,h2:`h2`,hr:`hr`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`TV Match Alert Backend`}),`
`,(0,Q.jsx)(t.p,{children:`A Node.js backend responsible for scheduling football match notifications and delivering them to connected Android TV devices in real time.`}),`
`,(0,Q.jsx)(t.p,{children:`Rather than continuously polling live matches, the backend minimizes API usage by retrieving fixtures once each day and scheduling notifications locally.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`The TV Match Alert Backend powers the Android TV application by coordinating football match schedules and delivering real-time notifications through Socket.IO.`}),`
`,(0,Q.jsx)(t.p,{children:`The system was designed with API efficiency as a primary objective, ensuring the application remains compatible with free API usage limits while still providing timely notifications.`}),`
`,(0,Q.jsx)(t.p,{children:`Instead of checking every match continuously, the backend intelligently schedules notifications based on each day's fixtures.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Daily Fixture Scheduling`}),`
`,(0,Q.jsx)(t.p,{children:`Each day the backend:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Retrieves today's fixtures`}),`
`,(0,Q.jsx)(t.li,{children:`Identifies watched teams`}),`
`,(0,Q.jsx)(t.li,{children:`Creates notification schedules`}),`
`,(0,Q.jsx)(t.li,{children:`Avoids unnecessary API requests`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Real-Time Communication`}),`
`,(0,Q.jsx)(t.p,{children:`Connected Android TV devices receive notifications instantly using Socket.IO.`}),`
`,(0,Q.jsx)(t.p,{children:`Supported events include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Match kickoff`}),`
`,(0,Q.jsx)(t.li,{children:`Second-half kickoff`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Smart Team Tracking`}),`
`,(0,Q.jsx)(t.p,{children:`The backend only tracks fixtures involving teams selected by connected users.`}),`
`,(0,Q.jsx)(t.p,{children:`Benefits include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Reduced API usage`}),`
`,(0,Q.jsx)(t.li,{children:`Lower server workload`}),`
`,(0,Q.jsx)(t.li,{children:`Faster scheduling`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Multi-Device Support`}),`
`,(0,Q.jsx)(t.p,{children:`Multiple Android TV devices can connect simultaneously.`}),`
`,(0,Q.jsx)(t.p,{children:`Each client receives notifications relevant to its selected teams.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsx)(t.h2,{children:`Backend`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Node.js`}),`
`,(0,Q.jsx)(t.li,{children:`Express`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Communication`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Socket.IO`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Scheduling`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`node-cron`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Data`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Axios`}),`
`,(0,Q.jsx)(t.li,{children:`API-Football`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`System Architecture`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`Android TV\r
      │\r
      │ Socket.IO\r
      ▼\r
Node.js Backend\r
      │\r
      ▼\r
Football API
`})}),`
`,(0,Q.jsx)(t.p,{children:`The backend acts as an event scheduler between football data providers and connected Android TV clients.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Notification Workflow`}),`
`,(0,Q.jsxs)(t.ol,{children:[`
`,(0,Q.jsx)(t.li,{children:`Android TV connects to the backend.`}),`
`,(0,Q.jsx)(t.li,{children:`User selects favorite teams.`}),`
`,(0,Q.jsx)(t.li,{children:`Team subscriptions are stored in memory.`}),`
`,(0,Q.jsx)(t.li,{children:`A daily scheduler retrieves fixtures.`}),`
`,(0,Q.jsx)(t.li,{children:`Matches involving selected teams are scheduled.`}),`
`,(0,Q.jsx)(t.li,{children:`Kickoff notifications are emitted.`}),`
`,(0,Q.jsx)(t.li,{children:`After approximately one hour, the backend checks match status every two minutes.`}),`
`,(0,Q.jsx)(t.li,{children:`When the second half begins, another notification is sent.`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`API Optimization Strategy`}),`
`,(0,Q.jsx)(t.p,{children:`A major engineering objective was minimizing Football API usage.`}),`
`,(0,Q.jsx)(t.p,{children:`Instead of continuously polling:`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`00:00\r
│\r
├── Retrieve today's fixtures\r
│\r
├── Any watched teams playing?\r
│       │\r
│       ├── No → Stop\r
│       │\r
│       └── Yes\r
│\r
├── Schedule kickoff timers\r
│\r
├── Send kickoff notification\r
│\r
└── After 60 minutes\r
        │\r
        └── Check every 2 minutes until second half begins
`})}),`
`,(0,Q.jsx)(t.p,{children:`This scheduling strategy dramatically reduces unnecessary API requests while maintaining accurate notifications.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Challenges Solved`}),`
`,(0,Q.jsx)(t.h2,{children:`API Rate Limits`}),`
`,(0,Q.jsx)(t.p,{children:`Designed an event scheduling system that remains within free-tier Football API limits.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Real-Time Event Delivery`}),`
`,(0,Q.jsx)(t.p,{children:`Implemented Socket.IO communication between the backend and Android TV clients.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Job Scheduling`}),`
`,(0,Q.jsx)(t.p,{children:`Used node-cron and JavaScript timers to coordinate notifications throughout the day.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Scalability`}),`
`,(0,Q.jsx)(t.p,{children:`Separated scheduling logic from client communication, making it easier to support additional users and competitions in the future.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Deployment`}),`
`,(0,Q.jsx)(t.p,{children:`The backend is designed as a long-running Node.js service.`}),`
`,(0,Q.jsx)(t.p,{children:`Compatible deployment platforms include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Render`}),`
`,(0,Q.jsx)(t.li,{children:`Railway`}),`
`,(0,Q.jsx)(t.li,{children:`Fly.io`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`What This Project Demonstrates`}),`
`,(0,Q.jsx)(t.p,{children:`The backend showcases experience with:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Node.js`}),`
`,(0,Q.jsx)(t.li,{children:`Express`}),`
`,(0,Q.jsx)(t.li,{children:`Socket.IO`}),`
`,(0,Q.jsx)(t.li,{children:`API integration`}),`
`,(0,Q.jsx)(t.li,{children:`Cron scheduling`}),`
`,(0,Q.jsx)(t.li,{children:`Event-driven architecture`}),`
`,(0,Q.jsx)(t.li,{children:`Backend optimization`}),`
`,(0,Q.jsx)(t.li,{children:`Real-time systems`}),`
`,(0,Q.jsx)(t.li,{children:`Server deployment`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Future Improvements`}),`
`,(0,Q.jsx)(t.p,{children:`Potential enhancements include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Database-backed subscriptions`}),`
`,(0,Q.jsx)(t.li,{children:`User authentication`}),`
`,(0,Q.jsx)(t.li,{children:`Redis job scheduling`}),`
`,(0,Q.jsx)(t.li,{children:`Goal notifications`}),`
`,(0,Q.jsx)(t.li,{children:`Match postponement detection`}),`
`,(0,Q.jsx)(t.li,{children:`Push notifications`}),`
`,(0,Q.jsx)(t.li,{children:`Multiple competitions`}),`
`,(0,Q.jsx)(t.li,{children:`Administrative dashboard`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Why This Project Matters`}),`
`,(0,Q.jsx)(t.p,{children:`Building real-time applications often requires balancing responsiveness with external API limitations.`}),`
`,(0,Q.jsx)(t.p,{children:`This project demonstrates how intelligent scheduling, event-driven communication, and efficient backend architecture can provide timely notifications while minimizing infrastructure costs.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Key Skills Demonstrated`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Node.js`}),`
`,(0,Q.jsx)(t.li,{children:`Express`}),`
`,(0,Q.jsx)(t.li,{children:`Socket.IO`}),`
`,(0,Q.jsx)(t.li,{children:`Axios`}),`
`,(0,Q.jsx)(t.li,{children:`node-cron`}),`
`,(0,Q.jsx)(t.li,{children:`REST API Integration`}),`
`,(0,Q.jsx)(t.li,{children:`Event-Driven Systems`}),`
`,(0,Q.jsx)(t.li,{children:`Scheduling Algorithms`}),`
`,(0,Q.jsx)(t.li,{children:`Backend Architecture`}),`
`,(0,Q.jsx)(t.li,{children:`Deployment`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Summary`}),`
`,(0,Q.jsx)(t.p,{children:`TV Match Alert Backend is a real-time Node.js notification server that intelligently schedules football match events and delivers them to Android TV devices using Socket.IO while minimizing external API usage through efficient scheduling techniques.`})]})}function km(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Om,{...e})}):Om(e)}var Am={id:`tv-match-alert-backend`,title:`TV Match Alert Backend`,description:`A Node.js backend that schedules football match notifications and delivers real-time updates to Android TV devices using Socket.IO while minimizing external API usage through intelligent scheduling.`,tech:[`Node.js`,`Express`,`Socket.IO`,`Axios`,`node-cron`,`API-Football`],github:`https://github.com/princekrazy/TV-Match-Alert-Backend`,live:`https://tv-match-alert-backend.onrender.com`,featured:!0,content:km};function jm(e){let t={code:`code`,h1:`h1`,h2:`h2`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`Yoohoo`}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Real videos. Real people.`})}),`
`,(0,Q.jsx)(t.p,{children:`An AI-powered video-sharing platform designed to promote authentic human-made content by analyzing uploaded videos for potential AI generation before publication.`}),`
`,(0,Q.jsx)(t.p,{children:`Yoohoo combines a modern web interface with NVIDIA's synthetic video detection technology, a Python backend, cloud storage, and PostgreSQL persistence to create a video-sharing experience centered around content authenticity.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Live Demo`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`Frontend:`}),` https://frontend-six-fawn-29.vercel.app/`]}),`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`Backend API:`}),` https://yoohoo-backend.onrender.com`]}),`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`Health Check:`}),` https://yoohoo-backend.onrender.com/health`]}),`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`GitHub:`}),` https://github.com/princekrazy/yoohoo`]}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`As AI-generated video becomes increasingly accessible, distinguishing authentic human-created content from synthetic media is becoming more challenging.`}),`
`,(0,Q.jsx)(t.p,{children:`Yoohoo explores a different approach to video sharing: analyze content before it reaches the public feed.`}),`
`,(0,Q.jsx)(t.p,{children:`Users can upload videos, provide metadata, and submit their content for automated analysis. The backend processes the video using OpenCV and NVIDIA's Synthetic Video Detector, calculates a detection probability, and applies a configurable threshold to determine whether the upload can proceed.`}),`
`,(0,Q.jsx)(t.p,{children:`Videos that pass the configured threshold are stored in Supabase Storage, with their metadata and analysis results persisted in PostgreSQL.`}),`
`,(0,Q.jsx)(t.p,{children:`Videos that exceed the threshold are rejected and users receive feedback explaining the result.`}),`
`,(0,Q.jsx)(t.p,{children:`The goal is to create a platform where content authenticity is an important part of the publishing workflow.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Video Uploads`}),`
`,(0,Q.jsx)(t.p,{children:`Users can submit videos through a modern upload interface.`}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Video file selection`}),`
`,(0,Q.jsx)(t.li,{children:`Title and metadata submission`}),`
`,(0,Q.jsx)(t.li,{children:`File validation`}),`
`,(0,Q.jsx)(t.li,{children:`Upload feedback`}),`
`,(0,Q.jsx)(t.li,{children:`Analysis status indicators`}),`
`,(0,Q.jsx)(t.li,{children:`Rejection feedback`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`AI-Powered Video Detection`}),`
`,(0,Q.jsx)(t.p,{children:`Yoohoo integrates NVIDIA's Synthetic Video Detector to analyze uploaded video content.`}),`
`,(0,Q.jsx)(t.p,{children:`The backend uses OpenCV to inspect videos and prepare them for analysis.`}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Video inspection`}),`
`,(0,Q.jsx)(t.li,{children:`Frame sampling`}),`
`,(0,Q.jsx)(t.li,{children:`NVIDIA detector integration`}),`
`,(0,Q.jsx)(t.li,{children:`Detection probability extraction`}),`
`,(0,Q.jsx)(t.li,{children:`Analysis result aggregation`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`This allows the platform to evaluate potentially synthetic content before publication.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Automated Review Decisions`}),`
`,(0,Q.jsx)(t.p,{children:`Yoohoo applies a configurable detection threshold to determine whether an uploaded video passes the automated review process.`}),`
`,(0,Q.jsx)(t.p,{children:`Current configuration:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsxs)(t.li,{children:[`Detection threshold: `,(0,Q.jsx)(t.code,{children:`0.30`})]}),`
`,(0,Q.jsx)(t.li,{children:`Mean detection probability used for evaluation`}),`
`,(0,Q.jsx)(t.li,{children:`Videos exceeding the threshold are rejected`}),`
`,(0,Q.jsx)(t.li,{children:`Videos passing the threshold proceed to storage and publication`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`The threshold provides a straightforward way to control the platform's acceptance criteria.`}),`
`,(0,Q.jsx)(t.p,{children:`Because AI detection is probabilistic, these decisions should be treated as automated screening rather than definitive proof of a video's origin.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Video Discovery`}),`
`,(0,Q.jsx)(t.p,{children:`Approved videos become available through the community feed.`}),`
`,(0,Q.jsx)(t.p,{children:`Features include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Browse approved videos`}),`
`,(0,Q.jsx)(t.li,{children:`Discover community content`}),`
`,(0,Q.jsx)(t.li,{children:`View published video metadata`}),`
`,(0,Q.jsx)(t.li,{children:`Access content that has passed automated screening`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Cloud Video Storage`}),`
`,(0,Q.jsx)(t.p,{children:`Approved video files are stored using Supabase Storage.`}),`
`,(0,Q.jsx)(t.p,{children:`The backend manages the upload process to ensure videos are stored only after passing the configured analysis threshold.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Database Persistence`}),`
`,(0,Q.jsx)(t.p,{children:`Yoohoo uses PostgreSQL through Supabase to maintain video records and analysis information.`}),`
`,(0,Q.jsx)(t.p,{children:`Stored information includes:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Video metadata`}),`
`,(0,Q.jsx)(t.li,{children:`Storage references`}),`
`,(0,Q.jsx)(t.li,{children:`Analysis results`}),`
`,(0,Q.jsx)(t.li,{children:`Publication status`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`This separates video file storage from structured application data.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h2,{children:`Responsive Interface`}),`
`,(0,Q.jsx)(t.p,{children:`The frontend is built with Next.js, TypeScript, and Tailwind CSS.`}),`
`,(0,Q.jsx)(t.p,{children:`The interface focuses on:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Modern video-sharing layouts`}),`
`,(0,Q.jsx)(t.li,{children:`Responsive components`}),`
`,(0,Q.jsx)(t.li,{children:`Upload progress and status feedback`}),`
`,(0,Q.jsx)(t.li,{children:`Clean navigation`}),`
`,(0,Q.jsx)(t.li,{children:`Community video discovery`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Tech Stack`}),`
`,(0,Q.jsx)(t.h2,{children:`Frontend`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Next.js`}),`
`,(0,Q.jsx)(t.li,{children:`React`}),`
`,(0,Q.jsx)(t.li,{children:`TypeScript`}),`
`,(0,Q.jsx)(t.li,{children:`Tailwind CSS`}),`
`,(0,Q.jsx)(t.li,{children:`Lucide React`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Backend`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Python`}),`
`,(0,Q.jsx)(t.li,{children:`FastAPI`}),`
`,(0,Q.jsx)(t.li,{children:`OpenCV`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`AI Integration`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`NVIDIA Synthetic Video Detector`}),`
`,(0,Q.jsx)(t.li,{children:`NVIDIA NIM`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Database & Storage`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Supabase`}),`
`,(0,Q.jsx)(t.li,{children:`PostgreSQL`}),`
`,(0,Q.jsx)(t.li,{children:`Supabase Storage`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Deployment`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Vercel`}),`
`,(0,Q.jsx)(t.li,{children:`Render`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`System Architecture`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`              User\r
                |\r
                v\r
         Next.js Frontend\r
                |\r
                | HTTP Requests\r
                v\r
          FastAPI Backend\r
                |\r
        +-------+-------+\r
        |       |       |\r
        v       v       v\r
      OpenCV  NVIDIA  Validation\r
              Detector\r
        |       |\r
        +-------+\r
                |\r
                v\r
        Detection Analysis\r
                |\r
                v\r
       Configurable Threshold\r
                |\r
          +-----+-----+\r
          |           |\r
          v           v\r
       Approved    Rejected\r
          |\r
          v\r
    Supabase Storage\r
          |\r
          v\r
    Supabase PostgreSQL\r
          |\r
          v\r
      Community Feed
`})})]})}function Mm(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(jm,{...e})}):jm(e)}var Nm={id:`yoohoo`,title:`Yoohoo`,description:`An AI-powered video-sharing platform designed to promote authentic human-made content. Integrates NVIDIA's synthetic video detector with a FastAPI backend to analyze uploaded videos, apply configurable detection thresholds, and manage approved content through Supabase storage and PostgreSQL.`,tech:[`Next.js`,`React`,`TypeScript`,`Tailwind CSS`,`Python`,`FastAPI`,`OpenCV`,`NVIDIA AI`,`Synthetic Video Detection`,`Supabase`,`PostgreSQL`,`Supabase Storage`,`Vercel`,`Render`],github:`https://github.com/princekrazy/yoohoo`,live:`https://frontend-six-fawn-29.vercel.app/`,featured:!0,content:Mm};function Pm(e){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e.components};return(0,Q.jsxs)(Q.Fragment,{children:[(0,Q.jsx)(t.h1,{children:`FitDesk`}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Personal Training Studio Management System`})}),`
`,(0,Q.jsx)(t.p,{children:`FitDesk is a full-stack application designed to simplify the daily operations of personal training studios. It brings client management, trainer administration, session scheduling, program enrollments, memberships, and financial tracking into one centralized platform.`}),`
`,(0,Q.jsx)(t.p,{children:`Built with Next.js, TypeScript, Supabase, and PostgreSQL, FitDesk combines a responsive administrative interface with a relational database designed to maintain data consistency and enforce business rules.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Overview`}),`
`,(0,Q.jsx)(t.p,{children:`Personal training studios manage several interconnected operations, from maintaining client records and coordinating trainers to scheduling sessions and processing payments.`}),`
`,(0,Q.jsx)(t.p,{children:`Managing these activities through disconnected spreadsheets and manual processes can make it difficult to maintain accurate records and track studio operations.`}),`
`,(0,Q.jsx)(t.p,{children:`FitDesk addresses this by providing a centralized management platform backed by a structured relational database.`}),`
`,(0,Q.jsx)(t.p,{children:`The application allows administrators to manage studio operations through a unified dashboard while maintaining relationships between clients, trainers, services, sessions, memberships, programs, and financial records.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Live Demo`}),`
`,(0,Q.jsxs)(t.p,{children:[(0,Q.jsx)(t.strong,{children:`Application:`}),` https://fit-desk-demo.vercel.app/`]}),`
`,(0,Q.jsxs)(t.p,{children:[(0,Q.jsx)(t.strong,{children:`Demo Access:`}),` A demonstration account is required to access the application.`]}),`
`,(0,Q.jsx)(t.p,{children:`DemoCredentials: email | nano@fitdesk.com | password | password`}),`
`,(0,Q.jsx)(t.h1,{children:`Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Dashboard & Studio Analytics`}),`
`,(0,Q.jsx)(t.p,{children:`Provides an overview of studio operations through centralized dashboard metrics.`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Total registered clients.`}),`
`,(0,Q.jsx)(t.li,{children:`Active trainers.`}),`
`,(0,Q.jsx)(t.li,{children:`Sessions scheduled for the current day.`}),`
`,(0,Q.jsx)(t.li,{children:`Outstanding invoices.`}),`
`,(0,Q.jsx)(t.li,{children:`Active memberships.`}),`
`,(0,Q.jsx)(t.li,{children:`Revenue collected.`}),`
`,(0,Q.jsx)(t.li,{children:`Upcoming training sessions.`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Dashboard statistics are retrieved from the underlying database.`}),`
`,(0,Q.jsx)(t.h2,{children:`Client Management`}),`
`,(0,Q.jsx)(t.p,{children:`Centralizes client records and their associated information.`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Create, view, update, and delete client records.`}),`
`,(0,Q.jsx)(t.li,{children:`Search and manage client information.`}),`
`,(0,Q.jsx)(t.li,{children:`Maintain client contact information.`}),`
`,(0,Q.jsx)(t.li,{children:`Connect clients to memberships, enrollments, sessions, and invoices.`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Trainer Management`}),`
`,(0,Q.jsx)(t.p,{children:`Provides tools for managing studio trainers and their professional information.`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Maintain trainer profiles.`}),`
`,(0,Q.jsx)(t.li,{children:`Manage trainer specialities.`}),`
`,(0,Q.jsx)(t.li,{children:`Track trainer availability.`}),`
`,(0,Q.jsx)(t.li,{children:`Associate trainers with scheduled sessions.`}),`
`,(0,Q.jsx)(t.li,{children:`Manage trainer information independently from client records.`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Services & Programs`}),`
`,(0,Q.jsx)(t.p,{children:`Supports the management of training services and structured fitness programs.`}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Services:`})}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`One-on-one training.`}),`
`,(0,Q.jsx)(t.li,{children:`Group classes.`}),`
`,(0,Q.jsx)(t.li,{children:`Fitness assessments.`}),`
`,(0,Q.jsx)(t.li,{children:`Service pricing and duration.`}),`
`,(0,Q.jsx)(t.li,{children:`Service capacity and availability.`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Programs:`})}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Create and manage training programs.`}),`
`,(0,Q.jsx)(t.li,{children:`Define program descriptions and durations.`}),`
`,(0,Q.jsx)(t.li,{children:`Set program pricing.`}),`
`,(0,Q.jsx)(t.li,{children:`Activate or deactivate programs.`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Session Scheduling & Attendance`}),`
`,(0,Q.jsx)(t.p,{children:`Manages the studio's training schedule and client bookings.`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Schedule sessions with trainers and services.`}),`
`,(0,Q.jsx)(t.li,{children:`Assign clients to sessions.`}),`
`,(0,Q.jsx)(t.li,{children:`Track booking and attendance statuses.`}),`
`,(0,Q.jsx)(t.li,{children:`Update session information.`}),`
`,(0,Q.jsx)(t.li,{children:`Enforce trainer scheduling restrictions.`}),`
`,(0,Q.jsx)(t.li,{children:`Prevent overlapping scheduled sessions.`}),`
`,(0,Q.jsx)(t.li,{children:`Enforce service capacity limits.`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Enrollments & Memberships`}),`
`,(0,Q.jsx)(t.p,{children:`Tracks client participation in programs and membership subscriptions.`}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Enrollments:`})}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Associate clients with training programs.`}),`
`,(0,Q.jsx)(t.li,{children:`Track enrollment and program dates.`}),`
`,(0,Q.jsx)(t.li,{children:`Manage active, completed, and cancelled enrollments.`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Memberships:`})}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Manage membership tiers.`}),`
`,(0,Q.jsx)(t.li,{children:`Track membership start and end dates.`}),`
`,(0,Q.jsx)(t.li,{children:`Support automatic renewal settings.`}),`
`,(0,Q.jsx)(t.li,{children:`Track active, expired, and cancelled memberships.`}),`
`]}),`
`,(0,Q.jsx)(t.h2,{children:`Invoice & Payment Management`}),`
`,(0,Q.jsx)(t.p,{children:`Provides financial record management for studio operations.`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Create and manage client invoices.`}),`
`,(0,Q.jsx)(t.li,{children:`Add multiple line items to invoices.`}),`
`,(0,Q.jsx)(t.li,{children:`Associate line items with services, programs, or sessions.`}),`
`,(0,Q.jsx)(t.li,{children:`Record multiple payments against an invoice.`}),`
`,(0,Q.jsx)(t.li,{children:`Track payment methods and statuses.`}),`
`,(0,Q.jsx)(t.li,{children:`Monitor outstanding balances.`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Database triggers automatically recalculate invoice totals when line items change and update invoice statuses based on completed payments.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Database Design`}),`
`,(0,Q.jsx)(t.p,{children:`FitDesk uses a relational PostgreSQL database designed around the relationships between the studio's operational and financial entities.`}),`
`,(0,Q.jsx)(t.p,{children:`The database contains 16 primary application tables:`}),`
`,(0,Q.jsx)(t.p,{children:`| Domain               | Tables                                                             |\r
| -------------------- | ------------------------------------------------------------------ |\r
| Authentication       | profiles                                                           |\r
| Clients              | clients, client_phone_numbers                                      |\r
| Trainers             | trainers, specialities, trainer_specialities, trainer_availability |\r
| Studio Operations    | services, programs, sessions, session_clients                      |\r
| Client Participation | enrollments, memberships                                           |\r
| Financial Management | invoices, invoice_line_items, payments                             |`}),`
`,(0,Q.jsx)(t.h2,{children:`Relational Modeling`}),`
`,(0,Q.jsx)(t.p,{children:`The database uses primary keys, foreign keys, unique constraints, and check constraints to maintain data integrity.`}),`
`,(0,Q.jsx)(t.p,{children:`Junction tables represent many-to-many relationships, including:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.code,{children:`session_clients`}),`: Connects clients with training sessions.`]}),`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.code,{children:`trainer_specialities`}),`: Connects trainers with their specialities.`]}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Foreign key relationships ensure that related records remain consistent and prevent invalid references.`}),`
`,(0,Q.jsx)(t.h2,{children:`Database Constraints`}),`
`,(0,Q.jsx)(t.p,{children:`Business rules are enforced at the database level rather than relying exclusively on frontend validation.`}),`
`,(0,Q.jsx)(t.p,{children:`Examples include:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Session end times must be later than start times.`}),`
`,(0,Q.jsx)(t.li,{children:`Enrollment dates must satisfy valid date relationships.`}),`
`,(0,Q.jsx)(t.li,{children:`Membership dates must be consistent.`}),`
`,(0,Q.jsx)(t.li,{children:`Invoice quantities and prices must be nonnegative.`}),`
`,(0,Q.jsx)(t.li,{children:`Scheduled sessions cannot overlap for the same trainer.`}),`
`,(0,Q.jsx)(t.li,{children:`Session bookings cannot exceed service capacity.`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Database Features`}),`
`,(0,Q.jsx)(t.h2,{children:`Automated Database Triggers`}),`
`,(0,Q.jsx)(t.p,{children:`FitDesk uses PostgreSQL triggers to automate important operations.`}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Invoice total recalculation`})}),`
`,(0,Q.jsx)(t.p,{children:`Whenever invoice line items are inserted, updated, or deleted, a trigger recalculates the invoice total.`}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Payment status management`})}),`
`,(0,Q.jsx)(t.p,{children:`Payment-related triggers recalculate invoice payment status based on completed payment amounts.`}),`
`,(0,Q.jsx)(t.p,{children:(0,Q.jsx)(t.strong,{children:`Session capacity enforcement`})}),`
`,(0,Q.jsx)(t.p,{children:`Database logic prevents bookings from exceeding the capacity of the associated service.`}),`
`,(0,Q.jsx)(t.p,{children:`These mechanisms help keep important business rules consistent regardless of how records are modified.`}),`
`,(0,Q.jsx)(t.h2,{children:`Row-Level Security`}),`
`,(0,Q.jsx)(t.p,{children:`Row-Level Security (RLS) policies protect database records based on authenticated users and their roles.`}),`
`,(0,Q.jsx)(t.p,{children:`The application supports three main roles:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`Admin:`}),` Manages studio operations.`]}),`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`Trainer:`}),` Accesses relevant trainer information and assigned sessions.`]}),`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`Client:`}),` Accesses their own records and associated information.`]}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`Supabase Auth manages authentication, while PostgreSQL RLS policies control access to protected data.`}),`
`,(0,Q.jsx)(t.h2,{children:`Database Views`}),`
`,(0,Q.jsxs)(t.p,{children:[`FitDesk includes a database view called `,(0,Q.jsx)(t.code,{children:`v_session_details`}),`.`]}),`
`,(0,Q.jsx)(t.p,{children:`The view combines session records with associated service information, including:`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Trainer and service references.`}),`
`,(0,Q.jsx)(t.li,{children:`Service name and type.`}),`
`,(0,Q.jsx)(t.li,{children:`Duration and pricing.`}),`
`,(0,Q.jsx)(t.li,{children:`Session start and end times.`}),`
`,(0,Q.jsx)(t.li,{children:`Session status and notes.`}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`This simplifies retrieval of related information for the application.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`SQL Query Development`}),`
`,(0,Q.jsx)(t.p,{children:`The project demonstrates several relational database querying techniques.`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`Joins:`}),` Retrieve related information across clients, trainers, services, and sessions.`]}),`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`Outer Joins:`}),` Include records even when optional related information is unavailable.`]}),`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`GROUP BY and HAVING:`}),` Aggregate data and filter groups based on calculated values.`]}),`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`Subqueries:`}),` Retrieve records based on conditions involving other queries.`]}),`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`Set Operations:`}),` Combine results from multiple queries.`]}),`
`,(0,Q.jsxs)(t.li,{children:[(0,Q.jsx)(t.strong,{children:`Views:`}),` Simplify commonly used queries through reusable database views.`]}),`
`]}),`
`,(0,Q.jsx)(t.p,{children:`These queries support operational reporting and demonstrate more advanced SQL capabilities beyond basic CRUD operations.`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`System Architecture`}),`
`,(0,Q.jsx)(t.p,{children:`FitDesk uses a full-stack architecture with a Next.js frontend connected to Supabase services and a PostgreSQL database.`}),`
`,(0,Q.jsx)(t.pre,{children:(0,Q.jsx)(t.code,{className:`language-text`,children:`              Studio Staff\r
                   |\r
                   v\r
          Next.js Frontend\r
           React + TypeScript\r
                   |\r
                   v\r
              Supabase\r
          +--------+--------+\r
          |                 |\r
          v                 v\r
      Supabase Auth    Data Access\r
                            |\r
                            v\r
                       PostgreSQL\r
                            |\r
            +---------------+---------------+\r
            |               |               |\r
            v               v               v\r
       Relational       Constraints       Triggers\r
        Tables          and RLS          and Views\r
            |\r
            v\r
      Studio Operations
`})}),`
`,(0,Q.jsx)(t.h2,{children:`Technology Stack`}),`
`,(0,Q.jsx)(t.p,{children:`| Layer            | Technologies                      |\r
| ---------------- | --------------------------------- |\r
| Frontend         | Next.js, React, TypeScript        |\r
| Styling          | Tailwind CSS                      |\r
| Backend Services | Supabase                          |\r
| Database         | PostgreSQL                        |\r
| Authentication   | Supabase Auth                     |\r
| Authorization    | PostgreSQL Row-Level Security     |\r
| Database Logic   | SQL, Constraints, Triggers, Views |\r
| Deployment       | Vercel                            |`}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Engineering Highlights`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Designed and implemented a relational database containing 16 application tables.`}),`
`,(0,Q.jsx)(t.li,{children:`Built a multi-page Next.js application connected to Supabase PostgreSQL.`}),`
`,(0,Q.jsx)(t.li,{children:`Integrated frontend forms and management interfaces with database operations.`}),`
`,(0,Q.jsx)(t.li,{children:`Implemented authentication and role-based data access using Supabase Auth and RLS.`}),`
`,(0,Q.jsx)(t.li,{children:`Used database triggers to automate invoice calculations and payment status updates.`}),`
`,(0,Q.jsx)(t.li,{children:`Enforced business rules using PostgreSQL constraints.`}),`
`,(0,Q.jsx)(t.li,{children:`Developed SQL queries using joins, aggregation, subqueries, set operations, and views.`}),`
`,(0,Q.jsx)(t.li,{children:`Deployed the application through Vercel.`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Future Improvements`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:`Introduce a dedicated client portal for booking sessions and managing memberships.`}),`
`,(0,Q.jsx)(t.li,{children:`Add recurring session scheduling and a calendar-based booking interface.`}),`
`,(0,Q.jsx)(t.li,{children:`Expand financial management with refunds, discounts, and automated billing.`}),`
`,(0,Q.jsx)(t.li,{children:`Implement audit logs to track important changes to studio records.`}),`
`,(0,Q.jsx)(t.li,{children:`Introduce automated integration and database testing.`}),`
`,(0,Q.jsx)(t.li,{children:`Improve deployment workflows for collaborative development.`}),`
`]}),`
`,(0,Q.jsx)(t.hr,{}),`
`,(0,Q.jsx)(t.h1,{children:`Project Links`}),`
`,(0,Q.jsxs)(t.ul,{children:[`
`,(0,Q.jsx)(t.li,{children:(0,Q.jsx)(t.a,{href:`https://github.com/princekrazy/FitDesk-demo`,children:`GitHub Repository`})}),`
`]})]})}function Fm(e={}){let{wrapper:t}=e.components||{};return t?(0,Q.jsx)(t,{...e,children:(0,Q.jsx)(Pm,{...e})}):Pm(e)}var Im={id:`fitdesk`,title:`FitDesk`,description:`A full-stack fitness studio management platform built to centralize client management, trainer scheduling, memberships, program enrollments, invoicing, and payments. Features a Next.js frontend integrated with Supabase PostgreSQL, authentication, Row-Level Security, database triggers, and relational data management.`,tech:[`Next.js`,`React`,`TypeScript`,`Tailwind CSS`,`Supabase`,`PostgreSQL`,`Supabase Auth`,`Row-Level Security`,`SQL`,`Vercel`],github:`https://github.com/princekrazy/FitDesk-demo`,live:`https://fit-desk-demo.vercel.app/`,demoCredentials:{email:`nano@fitdesk.com`,password:`password`},featured:!0,content:Fm},Lm={"ai-chatbot":Ap,princeboard:lm,focusscroll:wm,"princeboard-mobile":fm,fitdesk:Im,weather:zp,"uber-clone-frontend":Np,"uber-clone-backend":Ip,americabound:Hp,"shona-ai-translator":Gp,"shona-ai-translator-backend":Jp,"vault-app":em,"vault-manager-desktop":Zp,"the-empty-library":rm,"emoji-sweeper":om,"past-paper-helper":hm,neurorun:vm,eyescroll:xm,"tv-match-alert":Dm,"tv-match-alert-backend":Am,yoohoo:Nm},Rm=[Nm,xm,Dm,vm,Hp,Np,lm,Im],zm=[Gp,wm,Ip,Am,Jp,fm,Zp,em,rm,om,hm];function Bm(e){return Lm[e]}function Vm({project:e}){return(0,Q.jsxs)(`div`,{className:`border rounded-lg p-4 hover:shadow-md transition`,children:[(0,Q.jsxs)(zn,{to:`/projects/${e.id}`,className:`block`,children:[(0,Q.jsx)(`h3`,{className:`text-xl font-bold hover:underline`,children:e.title}),(0,Q.jsx)(`p`,{className:`text-gray-600 text-sm mt-1`,children:e.description}),(0,Q.jsx)(`div`,{className:`flex gap-2 mt-2 flex-wrap`,children:e.tech.map(e=>(0,Q.jsx)(`span`,{className:`text-xs bg-gray-200 text-black px-2 py-1 rounded`,children:e},e))})]}),(0,Q.jsxs)(`div`,{className:`flex gap-4 mt-3 text-sm`,children:[e.github&&(0,Q.jsx)(`a`,{href:e.github,target:`_blank`,rel:`noreferrer`,className:`text-blue-600`,children:`GitHub`}),e.live&&(0,Q.jsx)(`a`,{href:e.live,target:`_blank`,rel:`noreferrer`,className:`text-green-600`,children:`Live`})]})]})}function Hm(){return(0,Q.jsxs)(`section`,{children:[(0,Q.jsx)(`h2`,{className:`text-2xl font-bold mb-4 bg-white text-black dark:bg-black dark:text-white`,children:`Featured Projects`}),(0,Q.jsx)(`div`,{className:`grid md:grid-cols-2 gap-4`,children:Rm.map(e=>(0,Q.jsx)(Vm,{project:e},e.id))})]})}function Um(){return(0,Q.jsxs)(`section`,{className:`mt-10 bg-white text-black dark:bg-black dark:text-white`,children:[(0,Q.jsx)(`h2`,{className:`text-2xl font-bold mb-4`,children:`Other Projects`}),(0,Q.jsx)(`div`,{className:`space-y-3`,children:zm.map(e=>(0,Q.jsx)(Vm,{project:e},e.id))})]})}function Wm(){return localStorage.getItem(`theme`)||`light`}function Gm(e){localStorage.setItem(`theme`,e),e===`dark`?document.documentElement.classList.add(`dark`):document.documentElement.classList.remove(`dark`)}function Km(){let[e,t]=(0,w.useState)(`light`);(0,w.useEffect)(()=>{let e=Wm();t(e),Gm(e)},[]);function n(){let n=e===`light`?`dark`:`light`;t(n),Gm(n)}return(0,Q.jsx)(`button`,{onClick:n,className:`px-3 py-1 border rounded font-bold`,children:e===`light`?`Dark Mode`:`Light Mode`})}function qm(){return{main:[{label:`Home`,path:`/`},{label:`Featured Projects`,path:`/#featured`},{label:`Other Projects`,path:`/#other`},{label:`Experience`,path:`/#experience`},{label:`Skills`,path:`/#skills`},{label:`Contact Me`,path:`/#contact`},{label:`About Me`,path:`/#about`},{label:`Download Resume`,path:`/#contact`},{label:`Filter Projects By Technologies`,path:`/projects`}],projects:[...Rm.map(e=>({label:e.title,path:`/projects/${e.id}`,featured:!0})),...zm.map(e=>({label:e.title,path:`/projects/${e.id}`,featured:!1}))]}}function Jm(){let e=qm();return xt(),(0,Q.jsxs)(`aside`,{className:`w-64 p-4 border-r min-h-screen bg-white text-black dark:bg-black dark:text-white`,children:[(0,Q.jsx)(`div`,{className:`mb-4 font-bold`,children:`Menu`}),(0,Q.jsx)(`nav`,{className:`flex flex-col gap-2 mb-6`,children:e.main.map(e=>e.path.includes(`#`)?(0,Q.jsx)(`a`,{href:e.path,onClick:t=>{t.preventDefault();let n=e.path.split(`#`)[1];document.getElementById(n)?.scrollIntoView({behavior:`smooth`}),window.history.pushState(null,``,e.path)},children:e.label},e.path):(0,Q.jsx)(zn,{to:e.path,children:e.label},e.path))}),(0,Q.jsx)(`div`,{className:`text-sm font-semibold mb-2`,children:`Projects`}),(0,Q.jsx)(`nav`,{className:`flex flex-col gap-1`,children:e.projects.map(e=>(0,Q.jsx)(zn,{to:e.path,className:`text-sm text-gray-600 hover:text-black`,children:e.label},e.path))})]})}function Ym({children:e}){return(0,Q.jsxs)(`div`,{className:`min-h-screen bg-white dark:bg-black dark:text-white flex flex-col`,children:[(0,Q.jsxs)(`header`,{className:`grid grid-cols-3 items-center p-4 border-b font-bold`,children:[(0,Q.jsx)(`div`,{children:`SOFTWARE ENGINEER`}),(0,Q.jsx)(`h1`,{className:`justify-self-center font-bold text-3xl`,children:`PRINCE KUVENGA`}),(0,Q.jsx)(`div`,{className:`justify-self-end`,children:(0,Q.jsx)(Km,{})})]}),(0,Q.jsxs)(`div`,{className:`flex flex-1`,children:[(0,Q.jsx)(`aside`,{className:`w-64 border-r p-4 sticky top-0 h-screen`,children:(0,Q.jsx)(Jm,{})}),(0,Q.jsx)(`main`,{className:`flex-1 p-6`,children:e})]})]})}var Xm=[{company:`St. Edward's University`,role:`Sports Program Supervisor`,period:`Jan 2026 – Present`,location:`Austin, Texas, United States`,type:`Part-time`,description:`Supervise club sports events and facility operations while ensuring participant safety and responding to incidents when needed. Developed strong leadership, decision-making, communication, and risk management skills in fast-paced environments.`,highlights:[`Supervise club sports competitions, practices, and events.`,`Coordinate facility operations and ensure participant safety.`,`Provide first aid and respond to incidents when needed.`,`Develop leadership, decision-making, and crisis management skills.`]},{company:`Global Origin, LLC`,role:`Game Development & Software Development Intern`,period:`Jun 2026 – Aug 2026`,location:`Remote`,type:`Internship`,description:`Tested and debugged mobile applications while collaborating with developers to identify defects, validate fixes, and improve application reliability. Worked with Kotlin and React Native while performing functional, regression, and validation testing throughout the development lifecycle.`,highlights:[`Tested mobile applications to identify functional defects, usability issues, and edge cases.`,`Debugged and resolved software issues using Kotlin and React Native.`,`Executed functional, regression, and validation testing to verify fixes.`,`Documented and communicated software defects to support efficient issue resolution.`]},{company:`Swan Valley Group`,role:`IT & Software Engineer Intern`,period:`May 2025 – Aug 2025`,location:`Harare, Zimbabwe`,type:`Internship`,description:`Developed internal web applications and automation tools that streamlined business operations and reduced manual effort. Built Python scripts and Excel dashboards while supporting IT systems, workflow automation, and technical troubleshooting.`,highlights:[`Developed internal web applications to streamline business operations.`,`Built Python automation scripts for processing and analyzing operational data.`,`Created interactive Excel dashboards and reports to support data-driven decisions.`,`Supported workflow automation for manufacturing and factory processes.`,`Diagnosed and resolved hardware, software, and network issues for end users.`]},{company:`SoftClans Technologies Limited`,role:`Software Engineer Intern`,period:`Jan 2025 – May 2025`,location:`Nairobi, Kenya`,type:`Internship`,description:`Developed real-world software solutions using Laravel and Sencha Ext JS while collaborating with developers and clients to understand requirements and plan features. Contributed to a government software system by building a multilingual API that enabled users to switch the application's interface between languages.`,highlights:[`Developed software using Laravel and Sencha Ext JS.`,`Built a multilingual API for a government software application.`,`Collaborated with developers and clients during requirements gathering and project planning.`,`Gained hands-on experience with API development and system integration.`]}];function Zm(){return(0,Q.jsxs)(`section`,{className:`mt-16`,children:[(0,Q.jsx)(`h2`,{className:`text-3xl font-bold mb-8`,children:`Experience`}),(0,Q.jsx)(`div`,{className:`space-y-8`,children:Xm.map(e=>(0,Q.jsxs)(`div`,{className:`border rounded-xl p-6 bg-white dark:bg-neutral-900`,children:[(0,Q.jsxs)(`div`,{className:`flex justify-between flex-wrap gap-2`,children:[(0,Q.jsxs)(`div`,{children:[(0,Q.jsx)(`h3`,{className:`text-xl font-semibold`,children:e.role}),(0,Q.jsx)(`p`,{className:`font-medium`,children:e.company})]}),(0,Q.jsxs)(`div`,{className:`text-sm text-gray-500 dark:text-gray-400 text-right`,children:[(0,Q.jsx)(`p`,{children:e.period}),(0,Q.jsx)(`p`,{children:e.location}),(0,Q.jsx)(`p`,{children:e.type})]})]}),(0,Q.jsx)(`p`,{className:`mt-4 text-gray-700 dark:text-gray-300`,children:e.description}),(0,Q.jsx)(`ul`,{className:`mt-4 list-disc list-inside space-y-1`,children:e.highlights.map(e=>(0,Q.jsx)(`li`,{children:e},e))})]},`${e.company}-${e.role}`))})]})}var Qm={Frontend:[`React`,`Next.js`,`React Native`,`TypeScript`,`Tauri`],Backend:[`Node.js`,`Laravel`,`FastAPI`,`REST APIs`,`Express.js`],Languages:[`Java`,`Python`,`Rust`,`TypeScript`,`Javascript`,`C++`,`Kotlin`,`PHP`],Tools:[`MySQL`,`PostgreSQL`,`Redis`,`Docker`,`AWS`,`Linux`,`Github`]};function $m(){return(0,Q.jsxs)(`section`,{className:`mt-16`,children:[(0,Q.jsx)(`h2`,{className:`text-3xl font-bold mb-8`,children:`Skills`}),(0,Q.jsx)(`div`,{className:`grid gap-6 md:grid-cols-2`,children:Object.entries(Qm).map(([e,t])=>(0,Q.jsxs)(`div`,{className:`rounded-xl border p-6 bg-white dark:bg-neutral-900`,children:[(0,Q.jsx)(`h3`,{className:`text-xl font-semibold mb-4`,children:e}),(0,Q.jsx)(`div`,{className:`flex flex-wrap gap-2`,children:t.map(e=>(0,Q.jsx)(`span`,{className:`rounded-full bg-gray-200 dark:bg-gray-700 px-3 py-1 text-sm font-medium text-black dark:text-white`,children:e},e))})]},e))})]})}var eh={color:void 0,size:void 0,className:void 0,style:void 0,attr:void 0},th=w.createContext&&w.createContext(eh),nh=[`attr`,`size`,`title`];function rh(e,t){if(e==null)return{};var n,r,i=ih(e,t);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(e);for(r=0;r<a.length;r++)n=a[r],t.indexOf(n)===-1&&{}.propertyIsEnumerable.call(e,n)&&(i[n]=e[n])}return i}function ih(e,t){if(e==null)return{};var n={};for(var r in e)if({}.hasOwnProperty.call(e,r)){if(t.indexOf(r)!==-1)continue;n[r]=e[r]}return n}function ah(){return ah=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var n=arguments[t];for(var r in n)({}).hasOwnProperty.call(n,r)&&(e[r]=n[r])}return e},ah.apply(null,arguments)}function oh(e,t){var n=Object.keys(e);if(Object.getOwnPropertySymbols){var r=Object.getOwnPropertySymbols(e);t&&(r=r.filter(function(t){return Object.getOwnPropertyDescriptor(e,t).enumerable})),n.push.apply(n,r)}return n}function sh(e){for(var t=1;t<arguments.length;t++){var n=arguments[t]==null?{}:arguments[t];t%2?oh(Object(n),!0).forEach(function(t){ch(e,t,n[t])}):Object.getOwnPropertyDescriptors?Object.defineProperties(e,Object.getOwnPropertyDescriptors(n)):oh(Object(n)).forEach(function(t){Object.defineProperty(e,t,Object.getOwnPropertyDescriptor(n,t))})}return e}function ch(e,t,n){return(t=lh(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function lh(e){var t=uh(e,`string`);return typeof t==`symbol`?t:t+``}function uh(e,t){if(typeof e!=`object`||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var r=n.call(e,t||`default`);if(typeof r!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function dh(e){return e&&e.map((e,t)=>w.createElement(e.tag,sh({key:t},e.attr),dh(e.child)))}function fh(e){return t=>w.createElement(ph,ah({attr:sh({},e.attr)},t),dh(e.child))}function ph(e){var t=t=>{var n=e.attr,r=e.size,i=e.title,a=rh(e,nh),o=r||t.size||`1em`,s;return t.className&&(s=t.className),e.className&&(s=(s?s+` `:``)+e.className),w.createElement(`svg`,ah({stroke:`currentColor`,fill:`currentColor`,strokeWidth:`0`},t.attr,n,a,{className:s,style:sh(sh({color:e.color||t.color},t.style),e.style),height:o,width:o,xmlns:`http://www.w3.org/2000/svg`}),i&&w.createElement(`title`,null,i),e.children)};return th===void 0?t(eh):w.createElement(th.Consumer,null,e=>t(e))}function mh(e){return fh({tag:`svg`,attr:{viewBox:`0 0 448 512`},child:[{tag:`path`,attr:{d:`M416 32H31.9C14.3 32 0 46.5 0 64.3v383.4C0 465.5 14.3 480 31.9 480H416c17.6 0 32-14.5 32-32.3V64.3c0-17.8-14.4-32.3-32-32.3zM135.4 416H69V202.2h66.5V416zm-33.2-243c-21.3 0-38.5-17.3-38.5-38.5S80.9 96 102.2 96c21.2 0 38.5 17.3 38.5 38.5 0 21.3-17.2 38.5-38.5 38.5zm282.1 243h-66.4V312c0-24.8-.5-56.7-34.5-56.7-34.6 0-39.9 27-39.9 54.9V416h-66.4V202.2h63.7v29.2h.9c8.9-16.8 30.6-34.5 62.9-34.5 67.2 0 79.7 44.3 79.7 101.9V416z`},child:[]}]})(e)}function hh(e){return fh({tag:`svg`,attr:{viewBox:`0 0 496 512`},child:[{tag:`path`,attr:{d:`M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z`},child:[]}]})(e)}function gh(e){return fh({tag:`svg`,attr:{viewBox:`0 0 512 512`},child:[{tag:`path`,attr:{d:`M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z`},child:[]}]})(e)}function _h(e){return fh({tag:`svg`,attr:{viewBox:`0 0 512 512`},child:[{tag:`path`,attr:{d:`M216 0h80c13.3 0 24 10.7 24 24v168h87.7c17.8 0 26.7 21.5 14.1 34.1L269.7 378.3c-7.5 7.5-19.8 7.5-27.3 0L90.1 226.1c-12.6-12.6-3.7-34.1 14.1-34.1H192V24c0-13.3 10.7-24 24-24zm296 376v112c0 13.3-10.7 24-24 24H24c-13.3 0-24-10.7-24-24V376c0-13.3 10.7-24 24-24h146.7l49 49c20.1 20.1 52.5 20.1 72.6 0l49-49H488c13.3 0 24 10.7 24 24zm-124 88c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20zm64 0c0-11-9-20-20-20s-20 9-20 20 9 20 20 20 20-9 20-20z`},child:[]}]})(e)}function vh(){return(0,Q.jsxs)(`section`,{id:`contact`,className:`mt-16`,children:[(0,Q.jsx)(`h2`,{className:`text-3xl font-bold mb-4`,children:`Contact`}),(0,Q.jsx)(`p`,{className:`text-gray-600 dark:text-gray-400 mb-8`,children:`I'm always open to discussing new opportunities and interesting projects.`}),(0,Q.jsxs)(`div`,{className:`flex gap-6`,children:[(0,Q.jsx)(`a`,{href:`mailto:kuvengaprince@gmail.com`,"aria-label":`Email`,className:`rounded-full border p-4 transition hover:scale-110 hover:bg-gray-100 dark:hover:bg-neutral-800`,children:(0,Q.jsx)(gh,{size:28})}),(0,Q.jsx)(`a`,{href:`https://github.com/princekrazy`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`GitHub`,className:`rounded-full border p-4 transition hover:scale-110 hover:bg-gray-100 dark:hover:bg-neutral-800`,children:(0,Q.jsx)(hh,{size:28})}),(0,Q.jsx)(`a`,{href:`https://www.linkedin.com/in/prince-kuvenga`,target:`_blank`,rel:`noopener noreferrer`,"aria-label":`LinkedIn`,className:`rounded-full border p-4 transition hover:scale-110 hover:bg-gray-100 dark:hover:bg-neutral-800`,children:(0,Q.jsx)(mh,{size:28})}),(0,Q.jsxs)(`a`,{href:`/Prince_Kuvenga_Resume.pdf`,download:`Prince_Kuvenga_Resume.pdf`,className:`inline-flex items-center gap-2 rounded-lg bg-black px-4 py-2 font-medium text-white transition hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200`,children:[(0,Q.jsx)(_h,{size:28}),`Download Resume`]})]})]})}function yh(){return(0,Q.jsxs)(`section`,{id:`about`,className:`mt-16`,children:[(0,Q.jsx)(`h2`,{className:`text-3xl font-bold mb-6`,children:`About Me`}),(0,Q.jsxs)(`div`,{className:`space-y-4 text-gray-700 dark:text-gray-300 leading-relaxed`,children:[(0,Q.jsx)(`p`,{children:`I’m from Zimbabwe and currently an international student at St. Edward’s University, where I’m majoring in Computer Science and set to graduate in 2029.`}),(0,Q.jsx)(`p`,{children:`My journey into tech started long before university driven by a childhood curiosity about the world around me. I was fascinated by the idea that everything I interacted with, from apps on my phone to the games I played, was built by someone no smarter than me. That realization made software feel less like something distant and more like something I could actively create.`}),(0,Q.jsx)(`p`,{children:`Outside of coding, I enjoy hiking and playing video games. Both reflect how I like to explore different worlds one in nature and the other in interactive digital spaces.`}),(0,Q.jsx)(`p`,{children:`When it comes to software development, I care less about using flashy tools or writing overly complex code, and more about how well a system is designed to solve real problems. To me, good engineering is about clarity, intention, and building solutions that actually work for the people who use them.`})]})]})}function bh(){return(0,Q.jsx)(Dp,{children:(0,Q.jsx)(Ym,{children:(0,Q.jsxs)(`div`,{className:`max-w-4xl mx-auto p-6 bg-white text-black dark:bg-black dark:text-white`,children:[(0,Q.jsxs)(`section`,{className:`mb-10`,children:[(0,Q.jsx)(`header`,{className:`flex justify-between  border-b`,children:(0,Q.jsx)(`h1`,{className:`text-4xl font-bold`,children:`My Portfolio`})}),(0,Q.jsx)(`p`,{className:`text-gray-600 mt-2`,children:`Full-stack developer building scalable web applications with React, Laravel, and modern APIs.`})]}),(0,Q.jsx)(`section`,{id:`contact`,children:(0,Q.jsx)(vh,{})}),(0,Q.jsx)(`section`,{id:`featured`,className:`mt-10`,children:(0,Q.jsx)(Hm,{})}),(0,Q.jsx)(`section`,{id:`other`,className:`mt-12`,children:(0,Q.jsx)(Um,{})}),(0,Q.jsx)(`section`,{id:`experience`,children:(0,Q.jsx)(Zm,{})}),(0,Q.jsx)(`section`,{id:`skills`,children:(0,Q.jsx)($m,{})}),(0,Q.jsx)(`section`,{id:`about`,children:(0,Q.jsx)(yh,{})})]})})})}function xh(){let{id:e}=Ct(),t=Bm(e);if(console.log(`Route ID:`,e),!t)return(0,Q.jsx)(Ym,{children:(0,Q.jsx)(`div`,{className:`p-6`,children:`Project not found`})});let n=t.content;return(0,Q.jsx)(Ym,{children:(0,Q.jsxs)(`div`,{className:`max-w-3xl mx-auto p-6`,children:[(0,Q.jsx)(`h1`,{className:`text-3xl font-bold`,children:t.title}),(0,Q.jsx)(`p`,{className:`text-gray-600 dark:text-gray-300 mb-4`,children:t.description}),(0,Q.jsxs)(`div`,{className:`flex gap-4 mb-6 text-blue-500`,children:[t.github&&(0,Q.jsx)(`a`,{href:t.github,children:`GitHub`}),t.live&&(0,Q.jsx)(`a`,{href:t.live,children:`Live`})]}),(0,Q.jsx)(`article`,{className:`prose dark:prose-invert max-w-none`,children:(0,Q.jsx)(n,{})})]})})}function Sh({tags:e,active:t,setActive:n}){return(0,Q.jsxs)(`div`,{className:`flex gap-2 flex-wrap mb-4 bg-white text-black dark:bg-black dark:text-white`,children:[(0,Q.jsx)(`button`,{onClick:()=>n(`all`),className:`px-3 py-1 border rounded ${t===`all`?`bg-black text-white`:``}`,children:`All`}),e.map(e=>(0,Q.jsx)(`button`,{onClick:()=>n(e),className:`px-3 py-1 border rounded ${t===e?`bg-black text-white`:``}`,children:e},e))]})}function Ch(){let e=[...Rm,...zm],t=[...new Set(e.flatMap(e=>e.tech))],[n,r]=(0,w.useState)(`all`),i=n===`all`?e:e.filter(e=>e.tech.includes(n));return(0,Q.jsx)(Ym,{children:(0,Q.jsxs)(`div`,{className:`max-w-4xl mx-auto p-6`,children:[(0,Q.jsx)(`h1`,{className:`text-3xl font-bold mb-4`,children:`Filter by Technologies`}),(0,Q.jsx)(Sh,{tags:t,active:n,setActive:r}),(0,Q.jsx)(`div`,{className:`grid gap-3 mt-4`,children:i.map(e=>(0,Q.jsx)(zn,{to:`/projects/${e.id}`,className:`border p-3 rounded hover:bg-gray-50`,children:e.title},e.id))})]})})}function wh(){let e=vt();return(0,Q.jsx)(kd,{mode:`wait`,children:(0,Q.jsxs)(Yt,{location:e,children:[(0,Q.jsx)(qt,{path:`/`,element:(0,Q.jsx)(bh,{})}),(0,Q.jsx)(qt,{path:`/projects`,element:(0,Q.jsx)(Ch,{})}),(0,Q.jsx)(qt,{path:`/projects/:id`,element:(0,Q.jsx)(xh,{})}),(0,Q.jsx)(qt,{path:`*`,element:(0,Q.jsx)(bh,{})})]},e.pathname)})}Ep.createRoot(document.getElementById(`root`)).render((0,Q.jsx)(Ln,{basename:`/`,children:(0,Q.jsx)(wh,{})}));